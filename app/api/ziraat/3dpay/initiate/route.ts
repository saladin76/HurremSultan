import { frozenPaymentRoute } from "@/lib/donations/payment-routing";
import { donationFieldEmpty, donationWhereAll } from "@/lib/donations/mongo-null";
import { withDonationToken } from "@/lib/donations/access-token-link";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";
import { getUsdBaseRatesForServer } from "@/lib/exchange/rates-service";
import { convertAmountBetween } from "@/lib/exchange/convert";
import { isTurkishCardLikely } from "@/lib/donations/charge-currency";
import { decryptCard } from "@/lib/card-crypto";
import { paymentPublicOrigin } from "@/lib/payment-public-origin";
import { isValidLocale } from "@/lib/locales";
import { formatZiraatAmount, ziraatChargeCurrency, ziraatConfig, ZIRAAT_CURRENCY_CODES, ziraatFormFields } from "@/lib/ziraat";

export const runtime = "nodejs";

type InitiateBody = {
  donationId: string;
  locale?: string;
  cardLast4?: string;
  /** The donor's own saved card: the server fills pan/expiry; the browser still appends cv2. */
  savedCardId?: string;
};

/**
 * POST /api/ziraat/3dpay/initiate  { donationId, locale?, savedCardId?, cardLast4? }
 *
 * Signs the Nestpay 3D Pay form for one order (`lib/ziraat.ts`). The browser
 * posts it to the bank with the card fields added; the bank answers on
 * `/api/ziraat/3dpay/callback`. Refuses while the rail has no env values.
 */
export async function POST(req: NextRequest) {
  try {
    const config = ziraatConfig();
    if (!config) return NextResponse.json({ error: "Ziraat is not configured on server" }, { status: 503 });

    const session = await getServerSession(authOptions);
    const body = (await req.json().catch(() => ({}))) as Partial<InitiateBody>;
    const donationId = String(body.donationId || "").trim();
    if (!/^[a-f0-9]{24}$/i.test(donationId)) return NextResponse.json({ error: "donationId is required" }, { status: 400 });

    const donation = await prisma.donation.findUnique({ where: { id: donationId } });
    if (!donation) return NextResponse.json({ error: "Donation not found" }, { status: 404 });
    if (session?.user?.id && donation.donorId !== session.user.id) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const frozenRoute = frozenPaymentRoute(donation.providerRaw);
    if (donation.subscriptionId || !frozenRoute || frozenRoute.gateway !== "ZIRAAT") {
      return NextResponse.json({ error: "This payment attempt belongs to another gateway", code: "PAYMENT_GATEWAY_LOCKED" }, { status: 409 });
    }
    const locale = isValidLocale(String(body.locale ?? donation.locale ?? "").toLowerCase()) ? String(body.locale ?? donation.locale).toLowerCase() : "en";
    const returnToResult = () =>
      NextResponse.json({ actionUrl: `${paymentPublicOrigin(req.url)}${withDonationToken(`/${locale}/success/${donation.id}`, donation.accessToken)}`, method: "GET", fields: {} });
    if (donation.paidAt || ["Processing", "PendingConfirmation"].includes(donation.providerTxnResult ?? "")) return returnToResult();
    if (donation.status === "FAILED") return NextResponse.json({ error: "Donation has already failed" }, { status: 400 });

    // Lira stays lira, euro stays euro, the rest in dollars; a card that looks Turkish in lira (checklist 37, 38).
    const chargeCurrency = ziraatChargeCurrency(donation.currency, config.currencies, isTurkishCardLikely(frozenRoute));
    const chargeAmount = chargeCurrency === String(donation.currency).toUpperCase()
      ? donation.totalAmount
      : convertAmountBetween(donation.totalAmount, donation.currency, chargeCurrency, await getUsdBaseRatesForServer());
    const amount = formatZiraatAmount(chargeAmount);
    if (amount === "0.00") return NextResponse.json({ error: "Invalid amount" }, { status: 400 });

    const origin = paymentPublicOrigin(req.url);
    const callback = `${origin}/api/ziraat/3dpay/callback?donationId=${encodeURIComponent(donation.id)}&locale=${encodeURIComponent(locale)}`;
    const orderId = donation.id;
    const fields = ziraatFormFields({ config, orderId, amount, currency: chargeCurrency, okUrl: callback, failUrl: callback, locale, rnd: crypto.randomBytes(12).toString("hex") });

    let savedCardLast4: string | null = null;
    const savedCardId = body.savedCardId?.trim();
    if (savedCardId) {
      if (!session?.user?.id) return NextResponse.json({ error: "Authentication required for saved cards" }, { status: 401 });
      const card = await prisma.creditCard.findUnique({ where: { id: savedCardId }, select: { userId: true, cardNumber: true, expiryDate: true } });
      if (!card || card.userId !== session.user.id) return NextResponse.json({ error: "Saved card not found" }, { status: 404 });
      let pan: string;
      try {
        pan = decryptCard(card.cardNumber).replace(/\D/g, "");
      } catch {
        return NextResponse.json({ error: "Failed to decrypt saved card" }, { status: 500 });
      }
      const [month = "", year = ""] = String(card.expiryDate || "").split("/");
      savedCardLast4 = pan.slice(-4);
      fields.pan = pan;
      fields.Ecom_Payment_Card_ExpDate_Month = month.padStart(2, "0").slice(-2);
      fields.Ecom_Payment_Card_ExpDate_Year = year.slice(-2);
    }

    const last4 = savedCardLast4 ?? body.cardLast4 ?? "";
    const claimed = await prisma.donation.updateMany({
      where: donationWhereAll(
        { id: donation.id, status: { not: "FAILED" } },
        donationFieldEmpty("paidAt"),
        { OR: [{ providerTxnResult: { isSet: false } }, { providerTxnResult: null }, { providerTxnResult: { notIn: ["Processing", "PendingConfirmation"] } }] },
      ),
      data: {
        locale,
        provider: "ZIRAAT",
        providerTxnResult: "Processing",
        providerOrderId: orderId,
        providerTxnType: "Auth",
        /* What we asked the bank to charge; the callback compares the amount
           against it instead of re-running the FX conversion. Keys match PayFor's
           snapshot so receipts read the TRY charge the same way. */
        providerRaw: {
          ...(typeof donation.providerRaw === "object" && donation.providerRaw ? (donation.providerRaw as Record<string, unknown>) : {}),
          ...(/^\d{4}$/.test(last4) ? { cardSummary: { last4 } } : {}),
          ziraatRequest: {
            clientId: config.clientId,
            orderId,
            purchAmount: amount,
            currency: ZIRAAT_CURRENCY_CODES[chargeCurrency],
            chargeCurrency,
            originalAmount: donation.totalAmount,
            originalCurrency: donation.currency,
            conversionRate: chargeAmount / donation.totalAmount,
            createdAt: new Date().toISOString(),
          },
        } as Prisma.InputJsonValue,
      },
    });
    if (claimed.count !== 1) return returnToResult();

    // Never log `fields`: on the saved-card path it carries a PAN.
    console.log("[Ziraat INITIATE]", { orderId, amount, chargeCurrency, cardSource: fields.pan ? "saved" : "browser" });
    return NextResponse.json({ actionUrl: config.gatewayUrl, fields });
  } catch (error) {
    console.error("Ziraat initiate error:", error);
    return NextResponse.json({ error: "Failed to initiate payment" }, { status: 500 });
  }
}
