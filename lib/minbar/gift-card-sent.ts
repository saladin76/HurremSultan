import "server-only";
import { prisma } from "@/lib/prisma";
import { giftCertificateToken, giftCertificateTokenMatches } from "@/lib/donations/gift-certificate-token";
import { waqfGiftScope } from "@/lib/donations/waqf-gift-scope";
import { waqfGiftTitle } from "@/lib/donations/waqf-gift-delivery";
import { GIFT_CARD_LANGS, parseGiftOrder, type GiftCard } from "@/lib/donations/gift-order";
import { donationCampaignTitle } from "@/lib/templates/donation-projects";
import { miaPath } from "./routes";
import { giftCardContact } from "./gift-card-server";

export type GiftKind = "p" | "w";
type CardLang = NonNullable<GiftCard["lang"]>;

/** A sent gift, as its card shows it. Amount is formatted in the card's language, or null when hidden. */
export type SentGiftCard = {
  kind: GiftKind; card: GiftCard; cardLang: CardLang; recipient: string; giverName: string | null; message: string; giftName: string;
  amount: string | null; contact: string; waiting: boolean; projectPath: string; certificatePath: string; cardPath: string;
};

/** A stored card, validated again; an older gift without one opens with the default card. */
function storedCard(raw: unknown): GiftCard {
  const parsed = parseGiftOrder({ recipientName: "x", channels: [], card: raw });
  return parsed.ok && parsed.gift?.card ? parsed.gift.card : { occasion: "none", theme: "dome", accent: 0, font: "naskh", signature: null, anonymous: false };
}

/**
 * Loads a paid gift by its line and the gift's own token (the certificate's). Null when the token
 * does not match, the line is not a gift or the donation is not paid. The page language is used
 * for an older card that has none of its own.
 */
export async function loadSentGiftCard(kind: GiftKind, id: string, token: string, pageLocale: string): Promise<SentGiftCard | null> {
  if (!/^[a-f\d]{24}$/i.test(id) || !token) return null;
  const select = { id: true, donationId: true, giftRecipientName: true, giftMessage: true, giftShowAmount: true, giftCard: true, giftSendAt: true, amount: true,
    donation: { select: { paidAt: true, accessToken: true, currency: true, donor: { select: { name: true } } } } } as const;
  const fallbackLang: CardLang = (GIFT_CARD_LANGS as readonly string[]).includes(pageLocale) ? (pageLocale as CardLang) : "ar";
  const query = "?giftToken=" + encodeURIComponent(token);

  let base: { line: { donationId: string; giftRecipientName: string | null; giftMessage: string | null; giftShowAmount: boolean; giftCard: unknown; giftSendAt: Date | null; amount: number; donation: { paidAt: Date | null; currency: string; donor: { name: string | null } | null } }; title: (lang: string) => string; projectPath: (lang: string) => string; certificatePath: string; cardPath: string } | null = null;
  if (kind === "p") {
    const line = await prisma.donationItem.findUnique({ where: { id }, select: { ...select, campaign: { select: { title: true, slug: true, translations: { select: { locale: true, title: true } } } } } });
    if (line && giftCertificateTokenMatches(giftCertificateToken(line.id, line.donationId, line.donation.accessToken), token))
      base = { line, title: (lang) => donationCampaignTitle(line.campaign, lang), projectPath: (lang) => (line.campaign.slug ? miaPath("projectDetail", lang, line.campaign.slug) : miaPath("projects", lang)),
        certificatePath: `/api/gifts/${line.id}/certificate${query}`, cardPath: `/api/gifts/${line.id}/card${query}` };
  } else {
    const line = await prisma.donationWaqfItem.findUnique({ where: { id }, select: { ...select, unit: true, count: true } });
    if (line && giftCertificateTokenMatches(giftCertificateToken(waqfGiftScope(line.id), line.donationId, line.donation.accessToken), token))
      base = { line, title: (lang) => waqfGiftTitle(lang, line.unit, line.count), projectPath: (lang) => miaPath("waqf", lang),
        certificatePath: `/api/gifts/waqf/${line.id}/certificate${query}`, cardPath: `/api/gifts/waqf/${line.id}/card${query}` };
  }
  if (!base || !base.line.giftRecipientName || !base.line.donation.paidAt) return null;
  const { line } = base;
  const card = storedCard(line.giftCard);
  const cardLang = card.lang ?? fallbackLang;
  const amount = line.giftShowAmount
    ? new Intl.NumberFormat(cardLang + "-u-nu-latn", { style: "currency", currency: line.donation.currency || "USD", maximumFractionDigits: 2 }).format(line.amount)
    : null;
  const contact = await giftCardContact();
  return {
    kind, card, contact, cardLang, recipient: line.giftRecipientName ?? "", message: line.giftMessage ?? "", giftName: base.title(cardLang), amount,
    giverName: card.anonymous ? null : card.signature || (line.donation.donor?.name ?? "").trim() || null,
    waiting: Boolean(line.giftSendAt && line.giftSendAt.getTime() > Date.now()),
    projectPath: base.projectPath(cardLang), certificatePath: base.certificatePath, cardPath: base.cardPath,
  };
}
