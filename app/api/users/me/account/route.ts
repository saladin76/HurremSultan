import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { writeAuditLog } from "@/lib/audit-log";
import { closeAccount } from "@/lib/users/close-account";
import { requireLoginOrigin } from "@/lib/auth/donor-login-request";

export const runtime = "nodejs";

/**
 * DELETE /api/users/me/account  body `{ confirm: true }` (checklist 111).
 *
 * The signed-in donor closes their own account: their personal data is removed at once, their
 * donations and receipts are kept for the legal retention period without their name. Refused
 * while a monthly plan is live (it would keep charging a card nobody can manage). Only from this
 * site (a JSON body and a matching Origin), never from a link or a form elsewhere.
 */
export async function DELETE(request: NextRequest) {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const blocked = requireLoginOrigin(request);
  if (blocked) return blocked;
  if (!request.headers.get("content-type")?.includes("application/json")) return NextResponse.json({ error: "CONFIRMATION_REQUIRED" }, { status: 400 });
  const body = (await request.json().catch(() => null)) as { confirm?: unknown } | null;
  if (body?.confirm !== true) return NextResponse.json({ error: "CONFIRMATION_REQUIRED" }, { status: 400 });

  const closed = await closeAccount(userId);
  if (!closed.ok) {
    const status = closed.error === "NOT_FOUND" ? 404 : 409;
    return NextResponse.json({ error: closed.error }, { status });
  }
  await writeAuditLog({
    actorId: userId, actorName: null, actorRole: "DONOR", action: "USER_SELF_DELETE",
    messageAr: `أغلق متبرع حسابه بنفسه (أُخفيت بياناته الشخصية وبقيت سجلاته المالية: ${closed.donationsKept} تبرع)`,
    messageEn: `A donor closed their own account; ${closed.donationsKept} donation record(s) kept`,
    entityType: "User", entityId: userId, metadata: { donationsKept: closed.donationsKept },
  });
  return NextResponse.json({ closed: true, donationsKept: closed.donationsKept }, { headers: { "Cache-Control": "no-store" } });
}
