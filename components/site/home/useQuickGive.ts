"use client";

import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { addToCart } from "@/lib/minbar/cart";
import type { LocalAmount } from "@/lib/minbar/donation-amount";
import { flyToCart } from "@/lib/minbar/cart-feedback";
import { miaPath } from "@/lib/minbar/routes";
import type { MinbarProject } from "@/lib/minbar/projects";
import { useDonationAmount } from "@/hooks/useDonationAmount";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";
import { useProjectPricing } from "@/hooks/useProjectPricing";
import { useShareWording } from "@/hooks/useShareWording";

/** Fallback card amounts (USD) when a campaign sets none, as on `ProjectDonateCard`. */
const QUICK_AMOUNTS = [100, 300, 500, 700];

export interface QuickGiveOption {
  label: string;
  /** What a cart line stores for this choice. */
  given: { usd: number; local?: LocalAmount };
  shareCount?: number;
}

/**
 * The amount choices of a home card and the one-time "give" action, with the
 * same pricing rules as the project page: an admin's per-currency presets stay
 * exact, a shares campaign offers share counts, and the $1 floor applies.
 * One-time only (checklist items 60 and 86): a monthly gift is a reminder, set
 * at checkout.
 */
export function useQuickGive(project: MinbarProject, count = 3) {
  const locale = useLocale();
  const router = useRouter();
  const { formatNumber } = useMinbarMoney();
  const { fromLocal, fromChip, labelOf, tooSmall } = useDonationAmount();
  const { countLabel } = useShareWording(project.shares);
  const { chips, sharePrice } = useProjectPricing(project, QUICK_AMOUNTS, { card: true });

  const options: QuickGiveOption[] = project.shares
    ? project.shares.cardCounts.slice(0, count).map((n) => ({ label: countLabel(n, formatNumber(n)), given: fromChip(sharePrice, n), shareCount: n }))
    : chips.slice(0, count).map((chip) => ({ label: chip.label, given: fromChip(chip) }));

  /** A typed figure, in the visitor's own currency (not offered for shares campaigns). */
  const custom = (value: number): QuickGiveOption => ({ label: labelOf(fromLocal(value)), given: fromLocal(value) });

  /** False when the amount is missing or under the floor; the caller then asks for one. */
  const give = (option: QuickGiveOption | null, intent: "donate" | "cart", origin: HTMLElement | null): boolean => {
    if (!option || !(option.given.usd > 0)) return false;
    if (tooSmall(option.given.usd, option.given.local, { shares: Boolean(project.shares) })) return false;
    addToCart({
      projectId: project.slug,
      title: project.title,
      typeKey: "project",
      freqKey: "once",
      amount: option.given.usd,
      currency: "USD",
      ...(option.given.local ? { local: option.given.local } : {}),
      ...(option.shareCount ? { shareCount: option.shareCount } : {}),
    });
    if (intent === "donate") router.push(miaPath("cart", locale));
    else flyToCart(origin);
    return true;
  };

  return { options, custom, give, canTypeAmount: !project.shares };
}
