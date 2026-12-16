import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { prisma } from "@/lib/prisma";
import { SUPPORTED_LOCALES } from "@/lib/locales";
import { requireLoginOrigin } from "@/lib/auth/donor-login-request";
import { miaPath } from "@/lib/minbar/routes";
import { donationCampaignTitle } from "@/lib/templates/donation-projects";

export const runtime = "nodejs";
const ID = /^[a-f\d]{24}$/i;
const NO_STORE = { "Cache-Control": "private, no-store" } as const;

/**
 * The donor's saved projects ("المفضلة", checklist 110).
 * GET ?campaignId=… → `{ on }` for one project's heart; GET ?locale=… → the list.
 */
export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const one = request.nextUrl.searchParams.get("campaignId");
  if (one) {
    if (!ID.test(one)) return NextResponse.json({ on: false }, { headers: NO_STORE });
    const row = await prisma.favoriteProject.findUnique({ where: { userId_campaignId: { userId, campaignId: one } }, select: { id: true } });
    return NextResponse.json({ on: Boolean(row) }, { headers: NO_STORE });
  }
  const asked = request.nextUrl.searchParams.get("locale") ?? "ar";
  const locale = (SUPPORTED_LOCALES as readonly string[]).includes(asked) ? asked : "ar";
  const rows = await prisma.favoriteProject.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 100, select: { campaignId: true } });
  const campaigns = rows.length ? await prisma.campaign.findMany({
    where: { id: { in: rows.map((r) => r.campaignId) } },
    select: { id: true, title: true, slug: true, images: true, translations: { select: { locale: true, title: true } } },
  }) : [];
  const byId = new Map(campaigns.map((c) => [c.id, c]));
  const favorites = rows.flatMap((r) => {
    const c = byId.get(r.campaignId);
    return c ? [{ campaignId: c.id, title: donationCampaignTitle(c, locale), image: c.images?.[0] ?? null, href: c.slug ? miaPath("projectDetail", locale, c.slug) : miaPath("projects", locale) }] : [];
  });
  return NextResponse.json({ favorites }, { headers: NO_STORE });
}

/** POST `{ campaignId, on }`: save or remove a project. From this site only. */
export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const blocked = requireLoginOrigin(request);
  if (blocked) return blocked;
  const body = (await request.json().catch(() => null)) as { campaignId?: unknown; on?: unknown } | null;
  const campaignId = typeof body?.campaignId === "string" ? body.campaignId : "";
  if (!ID.test(campaignId) || typeof body?.on !== "boolean") return NextResponse.json({ error: "INVALID" }, { status: 400 });
  if (body.on) {
    const exists = await prisma.campaign.count({ where: { id: campaignId } });
    if (!exists) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
    await prisma.favoriteProject.upsert({ where: { userId_campaignId: { userId, campaignId } }, create: { userId, campaignId }, update: {} });
  } else {
    await prisma.favoriteProject.deleteMany({ where: { userId, campaignId } });
  }
  return NextResponse.json({ on: body.on }, { headers: NO_STORE });
}
