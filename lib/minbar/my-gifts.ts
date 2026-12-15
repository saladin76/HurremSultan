import "server-only";
import { prisma } from "@/lib/prisma";
import { giftCertificateToken } from "@/lib/donations/gift-certificate-token";
import { waqfGiftScope } from "@/lib/donations/waqf-gift-scope";
import { waqfGiftTitle } from "@/lib/donations/waqf-gift-delivery";
import { donationCampaignTitle } from "@/lib/templates/donation-projects";

export type MyGift = {
  id: string; kind: "p" | "w"; recipient: string; title: string; amount: number; currency: string; paidAt: string;
  /** "scheduled" until its time, then "sent" once delivered, else "ready" (opened by link). */
  status: "scheduled" | "sent" | "ready"; sendAt: string | null;
  openUrl: string; certificateUrl: string; cardUrl: string;
};

const PAID = { paidAt: { not: null } } as const;

/** The gifts a donor gave (project and waqf lines in someone else's name), newest first, with their links. */
export async function listMyGifts(userId: string, locale: string, limit = 50): Promise<MyGift[]> {
  const gift = { giftRecipientName: { not: null }, donation: { donorId: userId, ...PAID } } as const;
  const common = { id: true, donationId: true, giftRecipientName: true, giftSendAt: true, giftDeliveredAt: true, amount: true, donation: { select: { paidAt: true, accessToken: true, currency: true } } } as const;
  const [items, waqf] = await Promise.all([
    prisma.donationItem.findMany({ where: gift, orderBy: { id: "desc" }, take: limit, select: { ...common, campaign: { select: { title: true, slug: true, translations: { select: { locale: true, title: true } } } } } }),
    prisma.donationWaqfItem.findMany({ where: gift, orderBy: { id: "desc" }, take: limit, select: { ...common, unit: true, count: true } }),
  ]);
  const now = Date.now();
  const row = (kind: "p" | "w", line: (typeof items)[number] | (typeof waqf)[number], title: string, token: string | null): MyGift | null => {
    if (!token || !line.donation.paidAt) return null;
    const t = encodeURIComponent(token), base = kind === "p" ? `/api/gifts/${line.id}` : `/api/gifts/waqf/${line.id}`;
    const scheduled = line.giftSendAt && line.giftSendAt.getTime() > now;
    return {
      id: line.id, kind, recipient: line.giftRecipientName ?? "", title, amount: line.amount, currency: line.donation.currency || "USD", paidAt: line.donation.paidAt.toISOString(),
      status: scheduled ? "scheduled" : line.giftDeliveredAt ? "sent" : "ready", sendAt: line.giftSendAt?.toISOString() ?? null,
      openUrl: `/${locale}/gift/open/${kind}/${line.id}?t=${t}`, certificateUrl: `${base}/certificate?giftToken=${t}`, cardUrl: `${base}/card?giftToken=${t}&locale=${encodeURIComponent(locale)}`,
    };
  };
  return [
    ...items.map((l) => row("p", l, donationCampaignTitle(l.campaign, locale), giftCertificateToken(l.id, l.donationId, l.donation.accessToken))),
    ...waqf.map((l) => row("w", l, waqfGiftTitle(locale, l.unit, l.count), giftCertificateToken(waqfGiftScope(l.id), l.donationId, l.donation.accessToken))),
  ].filter((g): g is MyGift => g !== null).sort((a, b) => b.paidAt.localeCompare(a.paidAt)).slice(0, limit);
}
