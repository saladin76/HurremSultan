import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { requireAdminOrDashboardPermission } from "@/lib/dashboard/api-auth";
import { auditActorFromDashboardSession, writeAuditLog } from "@/lib/audit-log";
import { ambassadorsSchema } from "@/lib/site-pages/ambassadors";
import { readAmbassadorsDocument, saveAmbassadorsDocument, SitePageConflict, SitePageInvalid } from "@/lib/site-pages/service";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store" };

const ERRORS: Record<string, string> = {
  "invalid-photo": "الصورة يجب أن تكون مرفوعة من لوحة التحكم",
  "duplicate-id": "سفير مكرر في القائمة. أعد تحميل الصفحة.",
  "published-needs-name-and-photo": "السفير المنشور يحتاج اسمًا وصورة",
};

/** Dashboard → site page content → Ihsan ambassadors. */
export async function GET() {
  const session = await getServerSession(authOptions), denied = requireAdminOrDashboardPermission(session, "siteContent");
  if (denied) return denied;
  try {
    return NextResponse.json(await readAmbassadorsDocument(), { headers });
  } catch (error) {
    console.error("GET /api/admin/site-ambassadors:", error);
    return NextResponse.json({ error: "تعذر تحميل السفراء" }, { status: 503, headers });
  }
}

export async function PUT(request: NextRequest) {
  const session = await getServerSession(authOptions), denied = requireAdminOrDashboardPermission(session, "siteContent");
  if (denied) return denied;
  const body = z.object({ revision: z.string().uuid().nullable(), ambassadors: ambassadorsSchema }).strict().safeParse(await request.json().catch(() => null));
  if (!body.success) {
    const issue = body.error.issues[0];
    return NextResponse.json({ error: ERRORS[issue?.message ?? ""] ?? "بيانات غير صالحة", path: issue?.path.slice(1).join(".") }, { status: 400, headers });
  }
  try {
    const saved = await saveAmbassadorsDocument(body.data.ambassadors, body.data.revision);
    await writeAuditLog({
      ...auditActorFromDashboardSession(session!), stream: "TEAM", action: "site-ambassadors.update", entityType: "SitePageContent", entityId: "ambassadors",
      messageAr: "تحديث سفراء الإحسان", messageEn: "Updated the Ihsan ambassadors",
      metadata: { total: saved.ambassadors.length, published: saved.ambassadors.filter((a) => a.published).length },
    });
    return NextResponse.json(saved, { headers });
  } catch (error) {
    if (error instanceof SitePageConflict) return NextResponse.json({ error: "تغيّرت البيانات لدى مسؤول آخر. أعد تحميلها قبل الحفظ." }, { status: 409, headers });
    if (error instanceof SitePageInvalid) return NextResponse.json({ error: ERRORS[error.message] ?? "بيانات غير صالحة" }, { status: 400, headers });
    return NextResponse.json({ error: "تعذر حفظ السفراء" }, { status: 503, headers });
  }
}
