import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { prisma } from "@/lib/prisma";
import { requireLoginOrigin } from "@/lib/auth/donor-login-request";
import { FUNDRAISER_CODE, parseFundraiserInput } from "@/lib/fundraisers";

export const runtime = "nodejs";
const NO_STORE = { "Cache-Control": "private, no-store" } as const;

type Ctx = { params: Promise<{ code: string }> };

/**
 * PATCH `{ displayName, title?, message?, goalUSD? }` edits the page;
 * PATCH `{ active: boolean }` alone pauses or reopens it. Owner only.
 */
export async function PATCH(request: NextRequest, { params }: Ctx) {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const blocked = requireLoginOrigin(request);
  if (blocked) return blocked;
  const code = (await params).code.toLowerCase();
  if (!FUNDRAISER_CODE.test(code)) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const row = await prisma.referral.findUnique({ where: { code }, select: { id: true, ownerId: true } });
  if (!row || row.ownerId !== userId) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (body && Object.keys(body).length === 1 && typeof body.active === "boolean") {
    await prisma.referral.update({ where: { id: row.id }, data: { active: body.active } });
    return NextResponse.json({ ok: true, active: body.active }, { headers: NO_STORE });
  }
  const parsed = parseFundraiserInput(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  await prisma.referral.update({ where: { id: row.id }, data: { ...parsed.value, name: `صفحة شخصية: ${parsed.value.displayName}` } });
  return NextResponse.json({ ok: true }, { headers: NO_STORE });
}
