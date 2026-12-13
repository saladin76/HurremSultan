import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { requireAdminOrDashboardPermission } from "@/lib/dashboard/api-auth";
import { auditActorFromDashboardSession, writeAuditLog } from "@/lib/audit-log";
import { SUPPORTED_LOCALES } from "@/lib/locales";
import { sitePageDefinition } from "@/lib/site-pages/registry";
import { flattenTree } from "@/lib/site-pages/tree";
import {
  readSitePageDocument,
  saveSitePageDocument,
  sitePageDefaults,
  SitePageConflict,
  SitePageInvalid,
} from "@/lib/site-pages/service";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store" };
type Context = { params: Promise<{ key: string }> };

const REASONS: Record<string, string> = {
  "too-long": "النص أطول من المسموح",
  arguments: "يجب أن يحتفظ النص بالمتغيرات نفسها بين الأقواس {…} كما في النص الأصلي",
  tags: "يجب أن يحتفظ النص بوسوم التنسيق نفسها كما في النص الأصلي",
  braces: "الأقواس {…} غير متوازنة في النص",
  syntax: "صيغة النص غير صالحة",
};

/** Dashboard → site pages: one page's admin text and images, with the defaults to edit against. */
export async function GET(_request: NextRequest, { params }: Context) {
  const session = await getServerSession(authOptions), denied = requireAdminOrDashboardPermission(session, "siteContent");
  if (denied) return denied;
  const page = sitePageDefinition((await params).key);
  if (!page) return NextResponse.json({ error: "الصفحة غير موجودة" }, { status: 404, headers });
  try {
    const document = await readSitePageDocument(page.key);
    const defaults = Object.fromEntries(SUPPORTED_LOCALES.map((locale) => [locale, flattenTree(sitePageDefaults(page.key, locale))]));
    return NextResponse.json({ key: page.key, ...document, defaults, imageDefaults: page.images }, { headers });
  } catch {
    return NextResponse.json({ error: "تعذر تحميل محتوى الصفحة" }, { status: 503, headers });
  }
}

const bodySchema = z.object({
  revision: z.string().uuid().nullable(),
  content: z.object({
    text: z.record(z.string(), z.unknown()),
    images: z.record(z.string(), z.string().max(2000)),
  }).strict(),
}).strict();

export async function PUT(request: NextRequest, { params }: Context) {
  const session = await getServerSession(authOptions), denied = requireAdminOrDashboardPermission(session, "siteContent");
  if (denied) return denied;
  const page = sitePageDefinition((await params).key);
  if (!page) return NextResponse.json({ error: "الصفحة غير موجودة" }, { status: 404, headers });
  const body = bodySchema.safeParse(await request.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: "بيانات غير صالحة" }, { status: 400, headers });
  try {
    const saved = await saveSitePageDocument(page.key, body.data.content as never, body.data.revision);
    const strings = Object.values(saved.content.text).reduce((sum, tree) => sum + flattenTree(tree).length, 0);
    await writeAuditLog({
      ...auditActorFromDashboardSession(session!), stream: "TEAM", action: "site-pages.update", entityType: "SitePageContent", entityId: page.key,
      messageAr: `تحديث محتوى صفحة «${page.title}»`, messageEn: `Updated the content of the ${page.key} page`,
      metadata: { strings, images: Object.keys(saved.content.images).length, locales: Object.keys(saved.content.text) },
    });
    return NextResponse.json(saved, { headers });
  } catch (error) {
    if (error instanceof SitePageConflict) return NextResponse.json({ error: "تغيّر المحتوى لدى مسؤول آخر. أعد تحميله قبل الحفظ." }, { status: 409, headers });
    if (error instanceof SitePageInvalid) {
      const { locale, path, reason } = error.detail ?? {};
      const message = error.message === "invalid-image" ? "رابط الصورة غير مقبول. ارفع الصورة من هنا أو استخدم صورة من الموقع." : REASONS[reason ?? ""] ?? "النص غير صالح";
      return NextResponse.json({ error: message, locale, path }, { status: 400, headers });
    }
    return NextResponse.json({ error: "تعذر حفظ محتوى الصفحة" }, { status: 503, headers });
  }
}
