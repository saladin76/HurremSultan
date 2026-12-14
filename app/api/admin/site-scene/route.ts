import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { requireAdminOrDashboardPermission } from "@/lib/dashboard/api-auth";
import { auditActorFromDashboardSession, writeAuditLog } from "@/lib/audit-log";
import { prisma } from "@/lib/prisma";
import { giveSceneSchema, SCENE_ITEMS } from "@/lib/site-pages/give-scene";
import { readGiveSceneDocument, saveGiveSceneDocument, SitePageConflict, SitePageInvalid } from "@/lib/site-pages/service";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store" };

const ERRORS: Record<string, string> = {
  "invalid-campaign": "المشروع المختار غير صالح",
  "invalid-amount": "المبلغ يجب أن يكون رقمًا صحيحًا بين 0 و100000",
  "item-needs-amount": "العنصر المرتبط بمشروع يحتاج مبلغًا لا يقل عن 1$",
  "unknown-campaign": "أحد المشاريع المختارة لم يعد موجودًا",
};

/** Dashboard → site page content → "ابنِ عطاءك بيدك" scene. */
export async function GET() {
  const session = await getServerSession(authOptions), denied = requireAdminOrDashboardPermission(session, "siteContent");
  if (denied) return denied;
  try {
    const [doc, campaigns] = await Promise.all([
      readGiveSceneDocument(),
      prisma.campaign.findMany({ where: { isActive: true }, orderBy: { createdAt: "desc" }, take: 500, select: { id: true, title: true, slug: true } }),
    ]);
    return NextResponse.json({ ...doc, campaigns }, { headers });
  } catch (error) {
    console.error("GET /api/admin/site-scene:", error);
    return NextResponse.json({ error: "تعذر تحميل إعدادات المشهد" }, { status: 503, headers });
  }
}

export async function PUT(request: NextRequest) {
  const session = await getServerSession(authOptions), denied = requireAdminOrDashboardPermission(session, "siteContent");
  if (denied) return denied;
  const body = z.object({ revision: z.string().uuid().nullable(), scene: giveSceneSchema }).strict().safeParse(await request.json().catch(() => null));
  if (!body.success) {
    const issue = body.error.issues[0];
    return NextResponse.json({ error: ERRORS[issue?.message ?? ""] ?? "بيانات غير صالحة", path: issue?.path.slice(1).join(".") }, { status: 400, headers });
  }
  const ids = [...new Set(SCENE_ITEMS.map((id) => body.data.scene[id].campaignId).filter(Boolean))];
  try {
    if (ids.length && (await prisma.campaign.count({ where: { id: { in: ids } } })) !== ids.length) {
      return NextResponse.json({ error: ERRORS["unknown-campaign"] }, { status: 400, headers });
    }
    const saved = await saveGiveSceneDocument(body.data.scene, body.data.revision);
    await writeAuditLog({
      ...auditActorFromDashboardSession(session!), stream: "TEAM", action: "site-scene.update", entityType: "SitePageContent", entityId: "giveScene",
      messageAr: "تحديث مشهد «ابنِ عطاءك بيدك»", messageEn: "Updated the build-your-giving scene",
      metadata: { tied: SCENE_ITEMS.filter((id) => saved.scene[id].campaignId).length },
    });
    return NextResponse.json(saved, { headers });
  } catch (error) {
    if (error instanceof SitePageConflict) return NextResponse.json({ error: "تغيّرت البيانات لدى مسؤول آخر. أعد تحميلها قبل الحفظ." }, { status: 409, headers });
    if (error instanceof SitePageInvalid) return NextResponse.json({ error: ERRORS[error.message] ?? "بيانات غير صالحة" }, { status: 400, headers });
    return NextResponse.json({ error: "تعذر حفظ المشهد" }, { status: 503, headers });
  }
}
