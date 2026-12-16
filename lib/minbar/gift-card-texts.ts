/**
 * The words printed on a gift card, in the card's own language (checklist item 79): the gift page
 * previews them live, the recipient's page and the printed card render them. The server hands the
 * browser only these keys of `giftPage`, for each language a card can be written in.
 */
import { localeDirection } from "../locales";
import type { GiftCard } from "../donations/gift-order";

export const GIFT_CARD_TEXT_KEYS = [
  "occasions", "cardKicker", "memoryKicker", "cardTo", "cardFrom", "cardWishes", "aboutGift", "valueLine", "backNote", "backNoteWaqf",
  "backNumber", "recipientFallback", "andOthers", "anonymousName", "logoAlt", "sealAlt", "qrNote", "draftMark",
] as const;

export type GiftCardTextMessages = Record<string, unknown>;

/** Only the card's keys of a locale's `giftPage` messages. */
export function pickGiftCardTexts(giftPage: Record<string, unknown> | undefined): GiftCardTextMessages {
  const out: GiftCardTextMessages = {};
  for (const key of GIFT_CARD_TEXT_KEYS) if (giftPage && key in giftPage) out[key] = giftPage[key];
  return out;
}

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** The card's labels; `number` is the line under the seal on the back (empty on a sent card). */
export function giftCardLabels(ct: Translate, o: { waqf: boolean; amount: string; number: boolean }) {
  return {
    to: ct("cardTo"), from: ct("cardFrom"), wishes: ct("cardWishes"), about: ct("aboutGift"), value: ct("valueLine", { amount: o.amount }),
    backNote: o.waqf ? ct("backNoteWaqf") : ct("backNote"), number: o.number ? ct("backNumber") : "", logo: ct("logoAlt"), seal: ct("sealAlt"), qr: ct("qrNote"),
  };
}

export const giftCardKicker = (ct: Translate, occasion: GiftCard["occasion"]) => (occasion === "memory" ? ct("memoryKicker") : ct("cardKicker"));
export const giftCardDir = (lang: string) => (localeDirection(lang)) as "rtl" | "ltr";
