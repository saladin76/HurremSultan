import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { requireAdminOrDashboardPermission } from "@/lib/dashboard/api-auth";
import { auditActorFromDashboardSession, writeAuditLog } from "@/lib/audit-log";
import { DEFAULT_SITE_IDENTITY, siteIdentitySchema } from "@/lib/site-pages/identity";
import { readSiteIdentityDocument, saveSiteIdentityDocument, SitePageConflict, SitePageInvalid } from "@/lib/site-pages/service";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store" };

const FIELD_ERRORS: Record<string, string> = {
  "invalid-email": "البريد الإلكتروني غير صالح",
  "invalid-whatsapp": "اكتب رقم واتساب بالأرقام فقط مع رمز الدولة",
  "invalid-url": "الروابط يجب أن تبدأ بـ https://",
  "invalid-year": "اكتب سنة التأسيس بأربعة أرقام",
  "invalid-number": "اكتب الأرقام بالأرقام فقط، دون فواصل أو رموز",
  "invalid-price": "اكتب السعر رقمًا موجبًا، بنقطة للكسور (مثل 98.5)",
  "invalid-date": "اختر تاريخًا صحيحًا",
};

/** Dashboard → site identity: contact, social, legal and media details. */
export async function GET() {
  const session = await getServerSession(authOptions), denied = requireAdminOrDashboardPermission(session, "siteContent");
  if (denied) return denied;
  try {
    return NextResponse.json({ ...(await readSiteIdentityDocument()), defaults: DEFAULT_SITE_IDENTITY }, { headers });
  } catch {
    return NextResponse.json({ error: "تعذر تحميل بيانات المؤسسة" }, { status: 503, headers });
  }
}

export async function PUT(request: NextRequest) {
  const session = await getServerSession(authOptions), denied = requireAdminOrDashboardPermission(session, "siteContent");
  if (denied) return denied;
  const body = z.object({ revision: z.string().uuid().nullable(), identity: siteIdentitySchema }).strict().safeParse(await request.json().catch(() => null));
  if (!body.success) {
    const message = body.error.issues[0]?.message ?? "";
    return NextResponse.json({ error: FIELD_ERRORS[message] ?? "بيانات غير صالحة", path: body.error.issues[0]?.path.slice(1).join(".") }, { status: 400, headers });
  }
  try {
    const saved = await saveSiteIdentityDocument(body.data.identity, body.data.revision);
    await writeAuditLog({
      ...auditActorFromDashboardSession(session!), stream: "TEAM", action: "site-identity.update", entityType: "SitePageContent", entityId: "identity",
      messageAr: "تحديث بيانات المؤسسة (التواصل والحسابات والبيانات الرسمية)", messageEn: "Updated the foundation's contact, social and legal details",
      metadata: { social: Object.values(saved.identity.social).filter(Boolean).length },
    });
    return NextResponse.json(saved, { headers });
  } catch (error) {
    if (error instanceof SitePageConflict) return NextResponse.json({ error: "تغيّرت البيانات لدى مسؤول آخر. أعد تحميلها قبل الحفظ." }, { status: 409, headers });
    if (error instanceof SitePageInvalid) return NextResponse.json({ error: FIELD_ERRORS[error.message] ?? "بيانات غير صالحة" }, { status: 400, headers });
    return NextResponse.json({ error: "تعذر حفظ بيانات المؤسسة" }, { status: 503, headers });
  }
}
