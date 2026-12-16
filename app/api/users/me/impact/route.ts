import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { prisma } from "@/lib/prisma";
import { SUPPORTED_LOCALES } from "@/lib/locales";
import { listNews } from "@/lib/minbar/posts";
import { miaPath } from "@/lib/minbar/routes";
import { donationCampaignTitle } from "@/lib/templates/donation-projects";

export const runtime = "nodejs";

/**
 * GET /api/users/me/impact?locale=ar ("أثر تبرعي", checklist 107): the projects the signed-in donor
 * gave to (paid donations only), how many times and when last, and the foundation's latest news.
 * No per-project report is promised; the page explains how donations are spent in general.
 */
export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const asked = request.nextUrl.searchParams.get("locale") ?? "ar";
  const locale = (SUPPORTED_LOCALES as readonly string[]).includes(asked) ? asked : "ar";

  const [lines, news] = await Promise.all([
    prisma.donationItem.findMany({
      where: { donation: { donorId: userId, paidAt: { not: null } } },
      orderBy: { id: "desc" }, take: 500,
      select: { campaignId: true, donation: { select: { paidAt: true } }, campaign: { select: { title: true, slug: true, images: true, translations: { select: { locale: true, title: true } } } } },
    }),
    listNews(locale, 3).catch(() => []),
  ]);
  const projects = new Map<string, { title: string; href: string; image: string | null; times: number; lastAt: string }>();
  for (const line of lines) {
    if (!line.campaignId) continue;
    const at = line.donation.paidAt?.toISOString() ?? "";
    const seen = projects.get(line.campaignId);
    if (seen) { seen.times += 1; if (at > seen.lastAt) seen.lastAt = at; continue; }
    projects.set(line.campaignId, {
      title: donationCampaignTitle(line.campaign, locale), image: line.campaign.images?.[0] ?? null, times: 1, lastAt: at,
      href: line.campaign.slug ? miaPath("projectDetail", locale, line.campaign.slug) : miaPath("projects", locale),
    });
  }
  return NextResponse.json({
    projects: [...projects.values()].sort((a, b) => b.lastAt.localeCompare(a.lastAt)).slice(0, 24),
    news: news.map((n) => ({ title: n.title, excerpt: n.excerpt, cover: n.cover, createdAt: n.createdAt, href: `${miaPath("blog", locale)}/${encodeURIComponent(n.slug)}` })),
  }, { headers: { "Cache-Control": "private, no-store" } });
}
