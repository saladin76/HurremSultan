import "server-only";
import { NextRequest, NextResponse } from "next/server";
import { htmlToPdf, htmlToPng } from "@/lib/certificates/pdf";
import { pdfErrorResponse } from "@/lib/certificates/http";
import { paymentPublicOrigin } from "@/lib/payment-public-origin";
import { loadSentGiftCard, type GiftKind } from "./gift-card-sent";
import { GIFT_CARD_PRINT, renderGiftCardHtml } from "./gift-card-render";

const HEADERS = { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer", "X-Content-Type-Options": "nosniff" } as const;

/**
 * A sent gift's card as a file (checklist item 80): `format=png` is one side at three times the
 * card's size (1260 × 1680), `format=pdf` both sides, one printed page each. Reached with the
 * gift's own token, like its certificate; never before the gift's time has come.
 */
export async function giftCardFileResponse(request: NextRequest, kind: GiftKind, id: string): Promise<NextResponse> {
  const query = request.nextUrl.searchParams;
  const gift = await loadSentGiftCard(kind, id, query.get("giftToken") ?? "", query.get("locale") ?? "ar");
  if (!gift || gift.waiting) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const origin = paymentPublicOrigin(request.url);
  try {
    if (query.get("format") === "pdf") {
      const pdf = await htmlToPdf(await renderGiftCardHtml(gift, origin), { landscape: false });
      return new NextResponse(new Uint8Array(pdf), { headers: { ...HEADERS, "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="gift-card.pdf"` } });
    }
    const side = query.get("side") === "back" ? "back" : "front";
    const png = await htmlToPng(await renderGiftCardHtml(gift, origin, [side]), { ...GIFT_CARD_PRINT, scale: 3 });
    return new NextResponse(new Uint8Array(png), { headers: { ...HEADERS, "Content-Type": "image/png", "Content-Disposition": `attachment; filename="gift-card-${side}.png"` } });
  } catch (error) {
    return pdfErrorResponse(error);
  }
}
