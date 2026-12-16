"use client";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { ResolvedGateway } from "@/lib/payment-gateway";
import { formatMoney } from "@/lib/minbar/money";

type Charge = { currency: string; amount: number };

/**
 * "Your card will be charged X, about Y at today's rate" (checklist 39), shown
 * before paying whenever the gateway charges another currency than the one on
 * screen: lira for PayFor and for a card that looks Turkish, dollars for most
 * currencies at Ziraat (lib/donations/charge-currency.ts). The server works it
 * out (POST /api/payments/route); nothing shows when no conversion happens.
 */
export function PaymentCurrencyNotice({ gateway, currency, amount, phone = "" }: { gateway: ResolvedGateway; currency: string; amount: number; phone?: string }) {
 const t = useTranslations("DonationDialog"), locale = useLocale();
 const enabled = gateway !== "STRIPE" && amount > 0;
 const key = JSON.stringify([gateway, currency, amount, phone]);
 const [quote, setQuote] = useState<{ key: string; charge: Charge | null } | null>(null);
 useEffect(() => {
  if (!enabled) return;
  const controller = new AbortController();
  const timer = setTimeout(() => {
   void fetch("/api/payments/route", { method: "POST", headers: { "Content-Type": "application/json" }, signal: controller.signal, body: JSON.stringify({ currency, amount, phone }) }).then(async response => {
    const result = await response.json();
    if (!response.ok || controller.signal.aborted) return;
    const charge = result.charge && typeof result.charge.amount === "number" && typeof result.charge.currency === "string" ? { currency: result.charge.currency, amount: result.charge.amount } : null;
    setQuote({ key, charge });
   }).catch(() => undefined);
  }, 250);
  return () => { clearTimeout(timer); controller.abort(); };
 }, [enabled, key, currency, amount, phone]);
 const charge = enabled && quote?.key === key ? quote.charge : null;
 if (!charge) return null;
 const money = (value: number, code: string) => formatMoney(value, code, locale, { maximumFractionDigits: 2 });
 return (
  <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm leading-6 text-amber-950">
   {t("chargeLine", { amount: money(charge.amount, charge.currency), original: money(amount, currency) })}
   <span className="block text-xs text-amber-900/80">{t("chargeNote")}</span>
  </p>
 );
}
