import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { requireAdminOrDashboardPermission } from "@/lib/dashboard/api-auth";
import { auditActorFromDashboardSession, writeAuditLog } from "@/lib/audit-log";
import { boardSchema } from "@/lib/site-pages/board";
import { readBoardDocument, saveBoardDocument, SitePageConflict, SitePageInvalid } from "@/lib/site-pages/service";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store" };

const ERRORS: Record<string, string> = {
  "invalid-photo": "الصورة يجب أن تكون مرفوعة من لوحة التحكم",
  "duplicate-id": "عضو مكرر في القائمة. أعد تحميل الصفحة.",
  "published-needs-name-and-photo": "العضو المنشور يحتاج اسمًا بالعربية وصورة",
};

/** Dashboard → site page content → board and management. */
export async function GET() {
  const session = await getServerSession(authOptions), denied = requireAdminOrDashboardPermission(session, "siteContent");
  if (denied) return denied;
  try {
    return NextResponse.json(await readBoardDocument(), { headers });
  } catch (error) {
    console.error("GET /api/admin/site-board:", error);
    return NextResponse.json({ error: "تعذر تحميل أعضاء مجلس الأمناء" }, { status: 503, headers });
  }
}

export async function PUT(request: NextRequest) {
  const session = await getServerSession(authOptions), denied = requireAdminOrDashboardPermission(session, "siteContent");
  if (denied) return denied;
  const body = z.object({ revision: z.string().uuid().nullable(), members: boardSchema }).strict().safeParse(await request.json().catch(() => null));
  if (!body.success) {
    const issue = body.error.issues[0];
    return NextResponse.json({ error: ERRORS[issue?.message ?? ""] ?? "بيانات غير صالحة", path: issue?.path.slice(1).join(".") }, { status: 400, headers });
  }
  try {
    const saved = await saveBoardDocument(body.data.members, body.data.revision);
    await writeAuditLog({
      ...auditActorFromDashboardSession(session!), stream: "TEAM", action: "site-board.update", entityType: "SitePageContent", entityId: "board",
      messageAr: "تحديث مجلس الأمناء والإدارة التنفيذية", messageEn: "Updated the board and management",
      metadata: { total: saved.members.length, published: saved.members.filter((m) => m.published).length },
    });
    return NextResponse.json(saved, { headers });
  } catch (error) {
    if (error instanceof SitePageConflict) return NextResponse.json({ error: "تغيّرت البيانات لدى مسؤول آخر. أعد تحميلها قبل الحفظ." }, { status: 409, headers });
    if (error instanceof SitePageInvalid) return NextResponse.json({ error: ERRORS[error.message] ?? "بيانات غير صالحة" }, { status: 400, headers });
    return NextResponse.json({ error: "تعذر حفظ أعضاء مجلس الأمناء" }, { status: 503, headers });
  }
}
