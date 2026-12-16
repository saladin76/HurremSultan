import "server-only";
import { createTranslator } from "next-intl";
import GiftCardView from "@/components/minbar/gift/GiftCardView";
import { LOCALE_MESSAGES } from "@/i18n/locale-messages";
import { qrSvgPath } from "@/lib/qr-svg";
import { giftCardDir, giftCardKicker, giftCardLabels } from "./gift-card-texts";
import type { SentGiftCard } from "./gift-card-sent";

/** The printed card's size, in CSS pixels: a 3:4 card, about 111 × 148 mm. */
export const GIFT_CARD_PRINT = { width: 420, height: 560 } as const;

type Translate = (key: string, values?: Record<string, string | number>) => string;

function fontFaces(): string {
  const faces: string[] = [];
  const arabic = "U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F, U+066A-066D";
  for (const [family, folder] of [["Thmanyah Serif Display", "thmanyahserifdisplay"], ["Thmanyah Sans", "thmanyahsans"]] as const)
    for (const [weight, name] of [[400, "Regular"], [700, "Bold"], [900, "Black"]] as const)
      faces.push(`@font-face{font-family:"${family}";font-weight:${weight};src:url(/fonts/thmanyah/${folder}/woff2/${folder}-${name}.woff2) format("woff2");unicode-range:${arabic}}`);
  for (const weight of [400, 500, 700])
    faces.push(`@font-face{font-family:"Barlow";font-weight:${weight};src:url(/fonts/barlow/barlow-latin-${weight}-normal.woff2) format("woff2");unicode-range:U+0000-00FF,U+2000-206F,U+20AC,U+20BA}`,
      `@font-face{font-family:"Barlow";font-weight:${weight};src:url(/fonts/barlow/barlow-latin-ext-${weight}-normal.woff2) format("woff2");unicode-range:U+0100-024F,U+1E00-1EFF}`);
  return faces.join("\n");
}

/**
 * A sent gift's card as a standalone page: front and back, each one printed page of the card's
 * size. No draft marks: this is the final card. `assetBase` is the site's origin; the logo, seal
 * and fonts load from it.
 */
export async function renderGiftCardHtml(gift: SentGiftCard, assetBase: string, sides: Array<"front" | "back"> = ["front", "back"]): Promise<string> {
  const { renderToStaticMarkup } = await import("react-dom/server");
  const lang = gift.cardLang;
  const giftPage = (LOCALE_MESSAGES as Record<string, Record<string, unknown>>)[lang]?.giftPage ?? {};
  const ct = createTranslator({ locale: lang, messages: { giftPage } as never, namespace: "giftPage" as never }) as unknown as Translate;
  const head = gift.card.headline || ct(`occasions.${gift.card.occasion}.head`);
  const qr = qrSvgPath(assetBase.replace(/\/$/, "") + gift.projectPath);
  const { width, height } = GIFT_CARD_PRINT;
  const body = sides.map((side) => `<section class="sheet">${renderToStaticMarkup(
    <GiftCardView height={height} card={gift.card} head={head} to={gift.recipient} message={gift.message} giftName={gift.giftName} sign={gift.giverName ?? ct("anonymousName")}
      kicker={giftCardKicker(ct, gift.card.occasion)} side={side} showValue={Boolean(gift.amount)} dir={giftCardDir(lang)} qr={qr} contact={gift.contact}
      labels={giftCardLabels(ct, { waqf: gift.kind === "w", amount: gift.amount ?? "", number: false })} />,
  )}</section>`).join("");
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${giftCardDir(lang)}">
<head>
<meta charset="utf-8">
<base href="${assetBase.replace(/\/$/, "")}/">
<style>
${fontFaces()}
@page { size: ${width}px ${height}px; margin: 0; }
html, body { margin: 0; padding: 0; background: #fff; }
body { font-family: "Thmanyah Sans", Barlow, "IBM Plex Sans Arabic", system-ui, sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.sheet { width: ${width}px; height: ${height}px; overflow: hidden; break-after: page; }
.sheet:last-child { break-after: auto; }
.sheet > div { border-radius: 0 !important; }
</style>
</head>
<body>${body}</body>
</html>`;
}
