import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { requireAdminOrDashboardPermission } from "@/lib/dashboard/api-auth";
import { auditActorFromDashboardSession, writeAuditLog } from "@/lib/audit-log";
import { sectorsSchema } from "@/lib/site-pages/sectors";
import { readSectorsDocument, saveSectorsDocument, SitePageConflict, SitePageInvalid } from "@/lib/site-pages/service";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store" };

const ERRORS: Record<string, string> = {
  "invalid-photo": "الصورة يجب أن تكون مرفوعة من لوحة التحكم",
  "duplicate-id": "قطاع مكرر في القائمة. أعد تحميل الصفحة.",
  "published-needs-title-and-category": "القطاع المنشور يحتاج عنوانًا بالعربية وتصنيفًا واحدًا على الأقل",
};

/** Dashboard → site page content → our sectors. */
export async function GET() {
  const session = await getServerSession(authOptions), denied = requireAdminOrDashboardPermission(session, "siteContent");
  if (denied) return denied;
  try {
    return NextResponse.json(await readSectorsDocument(), { headers });
  } catch (error) {
    console.error("GET /api/admin/site-sectors:", error);
    return NextResponse.json({ error: "تعذر تحميل القطاعات" }, { status: 503, headers });
  }
}

export async function PUT(request: NextRequest) {
  const session = await getServerSession(authOptions), denied = requireAdminOrDashboardPermission(session, "siteContent");
  if (denied) return denied;
  const body = z.object({ revision: z.string().uuid().nullable(), sectors: sectorsSchema }).strict().safeParse(await request.json().catch(() => null));
  if (!body.success) {
    const issue = body.error.issues[0];
    return NextResponse.json({ error: ERRORS[issue?.message ?? ""] ?? "بيانات غير صالحة", path: issue?.path.slice(1).join(".") }, { status: 400, headers });
  }
  try {
    const saved = await saveSectorsDocument(body.data.sectors, body.data.revision);
    await writeAuditLog({
      ...auditActorFromDashboardSession(session!), stream: "TEAM", action: "site-sectors.update", entityType: "SitePageContent", entityId: "sectors",
      messageAr: "تحديث قطاعات عملنا", messageEn: "Updated our sectors",
      metadata: { total: saved.sectors.length, published: saved.sectors.filter((m) => m.published).length },
    });
    return NextResponse.json(saved, { headers });
  } catch (error) {
    if (error instanceof SitePageConflict) return NextResponse.json({ error: "تغيّرت البيانات لدى مسؤول آخر. أعد تحميلها قبل الحفظ." }, { status: 409, headers });
    if (error instanceof SitePageInvalid) return NextResponse.json({ error: ERRORS[error.message] ?? "بيانات غير صالحة" }, { status: 400, headers });
    return NextResponse.json({ error: "تعذر حفظ القطاعات" }, { status: 503, headers });
  }
}
