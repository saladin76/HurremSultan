import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { prisma } from "@/lib/prisma";
import { requireLoginOrigin } from "@/lib/auth/donor-login-request";
import { SUPPORTED_LOCALES } from "@/lib/locales";
import { miaPath } from "@/lib/minbar/routes";
import { donationCampaignTitle } from "@/lib/templates/donation-projects";
import { FUNDRAISER_LIMITS, fundraiserStats, newFundraiserCode, parseFundraiserInput } from "@/lib/fundraisers";

export const runtime = "nodejs";
const ID = /^[a-f\d]{24}$/i;
const NO_STORE = { "Cache-Control": "private, no-store" } as const;

/** GET ?locale=… → the signed-in donor's personal fundraising pages, with totals. */
export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const asked = request.nextUrl.searchParams.get("locale") ?? "ar";
  const locale = (SUPPORTED_LOCALES as readonly string[]).includes(asked) ? asked : "ar";
  const rows = await prisma.referral.findMany({
    where: { ownerId: userId },
    orderBy: { createdAt: "desc" },
    take: FUNDRAISER_LIMITS.perUser,
    select: { id: true, code: true, campaignId: true, displayName: true, title: true, message: true, goalUSD: true, active: true, createdAt: true },
  });
  const campaignIds = [...new Set(rows.map((r) => r.campaignId).filter((x): x is string => Boolean(x)))];
  const [campaigns, stats] = await Promise.all([
    campaignIds.length
      ? prisma.campaign.findMany({ where: { id: { in: campaignIds } }, select: { id: true, title: true, slug: true, images: true, translations: { select: { locale: true, title: true } } } })
      : Promise.resolve([]),
    fundraiserStats(rows.map((r) => r.id)),
  ]);
  const byId = new Map(campaigns.map((c) => [c.id, c]));
  const fundraisers = rows.map((r) => {
    const c = r.campaignId ? byId.get(r.campaignId) : undefined;
    const s = stats.get(r.id) ?? { raisedUSD: 0, donors: 0 };
    return {
      code: r.code,
      displayName: r.displayName ?? "",
      title: r.title,
      message: r.message,
      goalUSD: r.goalUSD,
      active: r.active,
      createdAt: r.createdAt.toISOString(),
      raisedUSD: s.raisedUSD,
      donors: s.donors,
      project: c ? { title: donationCampaignTitle(c, locale), image: c.images?.[0] ?? null, href: c.slug ? miaPath("projectDetail", locale, c.slug) : null } : null,
      href: `/${locale}/f/${r.code}`,
    };
  });
  return NextResponse.json({ fundraisers }, { headers: NO_STORE });
}

/**
 * POST `{ campaignId, displayName, title?, message?, goalUSD? }` → `{ code }`.
 * One page per donor per project: asking again returns the page they already have.
 */
export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const blocked = requireLoginOrigin(request);
  if (blocked) return blocked;
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const campaignId = typeof body?.campaignId === "string" ? body.campaignId : "";
  if (!ID.test(campaignId)) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const parsed = parseFundraiserInput(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const campaign = await prisma.campaign.findFirst({ where: { id: campaignId, isActive: true }, select: { id: true } });
  if (!campaign) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });

  const existing = await prisma.referral.findFirst({ where: { ownerId: userId, campaignId }, select: { code: true } });
  if (existing) return NextResponse.json({ code: existing.code, existing: true }, { headers: NO_STORE });

  const count = await prisma.referral.count({ where: { ownerId: userId } });
  if (count >= FUNDRAISER_LIMITS.perUser) return NextResponse.json({ error: "LIMIT" }, { status: 409 });

  for (let attempt = 0; attempt < 5; attempt++) {
    const code = newFundraiserCode();
    try {
      await prisma.referral.create({
        data: {
          code,
          name: `صفحة شخصية: ${parsed.value.displayName}`,
          cookieExpiryDays: 30,
          ownerId: userId,
          campaignId,
          ...parsed.value,
          active: true,
        },
      });
      return NextResponse.json({ code }, { status: 201, headers: NO_STORE });
    } catch (error) {
      const unique = typeof error === "object" && error !== null && (error as { code?: string }).code === "P2002";
      if (!unique) throw error;
    }
  }
  return NextResponse.json({ error: "RETRY" }, { status: 503 });
}
