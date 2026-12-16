import { prisma } from "@/lib/prisma";
import { FUNDRAISER_CODE } from "./fundraiser-input";

/**
 * Personal fundraising pages (checklist 70, demo page 7): a signed-in donor
 * starts a page for one project under their own name and shares it. The page's
 * code is an ordinary referral code, so every donation that arrives through its
 * link (`?ref=<code>`, 30-day cookie) is counted for it by the existing
 * referral tracking — no second attribution system.
 */

export { FUNDRAISER_LIMITS, FUNDRAISER_CODE, newFundraiserCode, parseFundraiserInput, type FundraiserInput, type FundraiserInputError } from "./fundraiser-input";

export type FundraiserStats = { raisedUSD: number; donors: number };

/** Paid donations that came through each code. */
export async function fundraiserStats(referralIds: string[]): Promise<Map<string, FundraiserStats>> {
  const out = new Map<string, FundraiserStats>();
  if (!referralIds.length) return out;
  const rows = await prisma.donation.groupBy({
    by: ["referralId"],
    where: { referralId: { in: referralIds }, status: "PAID" },
    _sum: { amountUSD: true },
    _count: { _all: true },
  });
  for (const r of rows) {
    if (!r.referralId) continue;
    out.set(r.referralId, { raisedUSD: Math.round((r._sum.amountUSD ?? 0) * 100) / 100, donors: r._count._all });
  }
  return out;
}

export type PublicFundraiser = {
  id: string;
  code: string;
  campaignId: string;
  displayName: string;
  title: string | null;
  message: string | null;
  goalUSD: number | null;
  raisedUSD: number;
  donors: number;
  createdAt: string;
};

/** An active personal page by its code, or null (unknown, paused, or a team code). */
export async function getPublicFundraiser(code: string): Promise<PublicFundraiser | null> {
  const c = code.trim().toLowerCase();
  if (!FUNDRAISER_CODE.test(c)) return null;
  const row = await prisma.referral.findUnique({
    where: { code: c },
    select: { id: true, code: true, ownerId: true, campaignId: true, displayName: true, title: true, message: true, goalUSD: true, active: true, createdAt: true },
  });
  if (!row || !row.ownerId || !row.campaignId || !row.active || !row.displayName) return null;
  const stats = (await fundraiserStats([row.id])).get(row.id) ?? { raisedUSD: 0, donors: 0 };
  return {
    id: row.id,
    code: row.code,
    campaignId: row.campaignId,
    displayName: row.displayName,
    title: row.title,
    message: row.message,
    goalUSD: row.goalUSD,
    raisedUSD: stats.raisedUSD,
    donors: stats.donors,
    createdAt: row.createdAt.toISOString(),
  };
}
