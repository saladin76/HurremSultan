import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { resolveNewCardPaymentRoute } from "@/lib/donations/payment-routing-server";
import { getUsdBaseRatesForServer } from "@/lib/exchange/rates-service";
import { convertAmountBetween, normalizeCurrencyCode } from "@/lib/exchange/convert";
import { chargeCurrencyFor, isTurkishCardLikely } from "@/lib/donations/charge-currency";
import { albarakaChargeCurrency } from "@/lib/albaraka";
import { ziraatConfig } from "@/lib/ziraat";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store" };
/**
 * Preview only: which gateway a new card goes to, and what the card will be
 * charged when that is not the currency on screen (checklist 39). The order
 * writer repeats the decision and freezes it before charging.
 */
export async function POST(request: NextRequest) {
 const body = await request.json().catch(() => null);
 if (!body || typeof body.currency !== "string" || !/^[A-Z]{3}$/.test(body.currency) || body.phone != null && (typeof body.phone !== "string" || body.phone.length > 80) || body.amount != null && (typeof body.amount !== "number" || !Number.isFinite(body.amount) || body.amount <= 0)) return NextResponse.json({ error: "Invalid payment preview" }, { status: 400, headers });
 try {
  const session = await getServerSession(authOptions);
  const route = await resolveNewCardPaymentRoute(request.headers, { method: "CARD", type: "ONE_TIME", currency: body.currency, phone: body.phone, userId: session?.user?.id });
  const display = normalizeCurrencyCode(body.currency);
  const chargeCurrency = route ? chargeCurrencyFor({ gateway: route.gateway, currency: display, turkishCard: isTurkishCardLikely(route), albarakaPolicy: albarakaChargeCurrency(), ziraatAccepted: ziraatConfig()?.currencies ?? ["TRY"] }) : display;
  const charge = route && body.amount && chargeCurrency !== display
   ? { currency: chargeCurrency, amount: convertAmountBetween(body.amount, display, chargeCurrency, await getUsdBaseRatesForServer()), originalAmount: body.amount, originalCurrency: display }
   : null;
  // `quote.amountTRY` kept for an open page from before this release.
  const quote = charge?.currency === "TRY" ? { amountTRY: charge.amount, originalAmount: body.amount, originalCurrency: display } : null;
  return NextResponse.json({ gateway: route?.gateway, charge, quote }, { headers });
 } catch { return NextResponse.json({ error: "Payment preview unavailable" }, { status: 503, headers }); }
}
