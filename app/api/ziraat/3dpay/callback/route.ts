import { after, NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { withDonationToken } from "@/lib/donations/access-token";
import { paymentPublicOrigin } from "@/lib/payment-public-origin";
import { isValidLocale } from "@/lib/locales";
import { sendDonationFailedConversions } from "@/lib/tracking/donation-conversion-server";
import { dispatchDonationPaid, dispatchEvent } from "@/lib/events/dispatch";
import { isZiraatCurrencyRefusal, mergeZiraatProviderRaw, redactZiraatResponse, verifyZiraatResponse, ziraatResult } from "@/lib/ziraat";

export const runtime = "nodejs";

/**
 * POST /api/ziraat/3dpay/callback?donationId=…&locale=…
 *
 * The bank posts the 3D Pay result here, approved or not (okUrl and failUrl
 * are both this route). Nothing changes unless the bank's `HASH` verifies
 * with the store key and the order id and amount are the ones we signed.
 * A forged post leaves the donation untouched and shows the failure page.
 */
export async function POST(req: NextRequest) {
  const origin = paymentPublicOrigin(req.url);
  // The bank posts here; follow the result page with GET, never replay its POST.
  const redirect = (path: string) => NextResponse.redirect(new URL(path, origin), 303);
  const { searchParams } = new URL(req.url);
  const donationId = searchParams.get("donationId") || "";
  const requestedLocale = (searchParams.get("locale") || "en").toLowerCase();
  const locale = isValidLocale(requestedLocale) ? requestedLocale : "en";
  const failed = (extra = "") => redirect(`/${locale}/donation-failed?donationId=${encodeURIComponent(donationId)}${extra}`);
  if (!/^[a-f0-9]{24}$/i.test(donationId)) return redirect(`/${locale}/donation-failed`);

  const raw = Object.fromEntries((await req.formData()).entries()) as Record<string, unknown>;
  console.log("[Ziraat CALLBACK] Bank response:", JSON.stringify(redactZiraatResponse(raw)));
  const result = ziraatResult(raw);

  try {
    const outcome = await prisma.$transaction(async (tx) => {
      const donation = await tx.donation.findUnique({ where: { id: donationId }, include: { items: true, categoryItems: true } });
      if (!donation) return { ok: false as const, reason: "not_found" as const };
      // Already settled: send the donor to the receipt, but never hand an unverified
      // poster the guest access token (the success page asks for it instead).
      if (donation.paidAt !== null) return { ok: true as const, accessToken: null, already: true };

      const genuine = verifyZiraatResponse(raw, process.env.ZIRAAT_STORE_KEY?.trim())
        && (result.orderId === donation.id || (!!donation.providerOrderId && result.orderId === donation.providerOrderId));
      if (!genuine) {
        console.error("[Ziraat CALLBACK] callback not authenticated; donation left unchanged", { donationId, procReturnCode: result.procReturnCode });
        return { ok: false as const, reason: "unverified" as const };
      }

      const snapshot = typeof donation.providerRaw === "object" && donation.providerRaw
        ? ((donation.providerRaw as Record<string, unknown>).ziraatRequest as { purchAmount?: string } | undefined)
        : undefined;
      const expected = Number(snapshot?.purchAmount);
      const returned = Number(result.amount);
      const amountMismatch = Number.isFinite(expected) && Number.isFinite(returned) && result.amount !== "" && expected !== returned;

      const common = {
        provider: "ZIRAAT",
        providerProcReturnCode: result.procReturnCode || null,
        providerTxnResult: result.approved && !amountMismatch ? "Success" : "Failed",
        providerAuthCode: result.authCode || null,
        providerHostRefNum: result.hostRefNum || null,
        providerRaw: mergeZiraatProviderRaw(donation.providerRaw, raw) as Prisma.InputJsonValue,
      };

      if (amountMismatch || !result.approved) {
        await tx.donation.update({
          where: { id: donation.id },
          data: {
            ...common,
            status: "FAILED",
            providerErrorMessage: amountMismatch
              ? `Amount mismatch (expected ${expected}, got ${returned})`
              : result.errorMessage || `Payment failed (mdStatus ${result.mdStatus || "?"})`,
          },
        });
        return { ok: false as const, reason: "failed" as const, currencyRefused: !amountMismatch && isZiraatCurrencyRefusal(result) };
      }

      await tx.donation.update({ where: { id: donation.id }, data: { ...common, status: "PAID", paidAt: new Date(), providerErrorMessage: null } });
      for (const item of donation.items) {
        await tx.campaign.update({ where: { id: item.campaignId }, data: { currentAmount: { increment: item.amountUSD ?? item.amount } } });
      }
      for (const item of donation.categoryItems) {
        await tx.category.update({ where: { id: item.categoryId }, data: { currentAmount: { increment: item.amountUSD ?? item.amount } } });
      }
      return { ok: true as const, accessToken: donation.accessToken, already: false };
    });

    if (outcome.ok) {
      if (!outcome.already) after(() => dispatchDonationPaid(donationId));
      return redirect(withDonationToken(`/${locale}/success/${donationId}`, outcome.accessToken));
    }
    if (outcome.reason === "failed") {
      after(async () => {
        await Promise.allSettled([dispatchEvent("DONATION_FAILED", { donationId }), sendDonationFailedConversions(donationId)]);
      });
      return failed(outcome.currencyRefused ? "&reason=currency" : "");
    }
    return failed();
  } catch (error) {
    console.error("[Ziraat CALLBACK] error:", error);
    return failed();
  }
}
