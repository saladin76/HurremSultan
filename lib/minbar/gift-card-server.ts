import "server-only";
import { LOCALE_MESSAGES } from "@/i18n/locale-messages";
import { GIFT_CARD_LANGS, type GiftCard } from "@/lib/donations/gift-order";
import { getSiteIdentity } from "@/lib/site-pages/service";
import { siteOrigin } from "@/lib/site-config";
import { pickGiftCardTexts, type GiftCardTextMessages } from "./gift-card-texts";

type CardLang = NonNullable<GiftCard["lang"]>;

/** The card's words in every language a card can be written in (a few keys each). */
export function giftCardTextsByLang(): Partial<Record<CardLang, GiftCardTextMessages>> {
  const out: Partial<Record<CardLang, GiftCardTextMessages>> = {};
  for (const lang of GIFT_CARD_LANGS) {
    const page = (LOCALE_MESSAGES as Record<string, Record<string, unknown>>)[lang]?.giftPage as Record<string, unknown> | undefined;
    if (page) out[lang] = pickGiftCardTexts(page);
  }
  return out;
}

/** The foundation's phone (WhatsApp first) and website for the back of the card, from the dashboard. */
export async function giftCardContact(): Promise<string> {
  const identity = await getSiteIdentity().catch(() => null);
  const phone = identity ? (identity.contact.whatsappDisplay || identity.contact.phone).trim() : "";
  const host = new URL(siteOrigin()).hostname.replace(/^www\./, "");
  return [phone, host].filter(Boolean).join(" · ");
}
