"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { formatIban, type MinbarBank } from "@/lib/minbar/banks";
import { cn } from "@/lib/utils";

/** Badge colours from the design, per currency. Any other currency gets the neutral one. */
const BADGE: Record<string, string> = {
  TRY: "bg-lira-soft text-lira",
  USD: "bg-green-mint text-green",
  EUR: "bg-blue-soft text-blue",
};
const LABEL_KEYS: Record<string, "currencyTRY" | "currencyUSD" | "currencyEUR"> = {
  TRY: "currencyTRY",
  USD: "currencyUSD",
  EUR: "currencyEUR",
};

/**
 * The account list with its currency filter (design `components/pages/bank-list.tsx`).
 * Accounts come from the dashboard (`BankAccount` rows published to this locale).
 */
export default function BankList({ banks }: { banks: readonly MinbarBank[] }) {
  const t = useTranslations("sitePages.bank");
  const accounts = banks.flatMap((bank) =>
    bank.currencies.map((account) => ({ key: `${bank.id}-${account.code}-${account.iban}`, bank: bank.name, swift: bank.swift || "—", code: account.code.toUpperCase(), iban: account.iban })),
  );
  const currencies = ["all", ...Array.from(new Set(accounts.map((a) => a.code)))];
  const [currency, setCurrency] = useState("all");
  const [copied, setCopied] = useState("");
  const shown = accounts.filter((a) => currency === "all" || a.code === currency);

  if (!accounts.length) return <p className="mt-7 rounded-3xl bg-white p-10 text-center text-ink-mute">{t("empty")}</p>;

  const label = (code: string) => (code === "all" ? t("all") : LABEL_KEYS[code] ? t(LABEL_KEYS[code]) : code);

  return (
    <>
      <div className="mt-7 flex flex-wrap gap-2">
        {currencies.map((code) => (
          <button key={code} type="button" onClick={() => setCurrency(code)} aria-pressed={code === currency} className={cn("h-11 rounded-full px-5 text-[15px]", code === currency ? "bg-navy font-bold text-white" : "border border-ivory-line bg-white")}>
            {label(code)}
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-col gap-3">
        {shown.map((a) => (
          <div key={a.key} className="flex flex-wrap items-center gap-4 rounded-3xl bg-white p-[clamp(14px,2vw,22px)]">
            <span className={cn("grid h-16 w-16 place-items-center rounded-[18px] font-display text-lg font-extrabold", BADGE[a.code] ?? "bg-ivory text-ink")}>{a.code === "TRY" ? "TL" : a.code}</span>
            <span className="flex min-w-0 flex-[1_1_240px] flex-col gap-1">
              <b className="font-display text-[22px]">{a.bank}</b>
              <span dir="ltr" className="self-start font-mono text-[clamp(14px,1.6vw,18px)] tracking-wide">{formatIban(a.iban)}</span>
              <span className="text-[13px] text-ink-mute">SWIFT: {a.swift}</span>
            </span>
            <button
              type="button"
              onClick={() => {
                void navigator.clipboard?.writeText(a.iban.replace(/\s/g, ""));
                setCopied(a.key);
              }}
              className={cn("h-12 rounded-full px-[22px] text-[15px] font-bold", copied === a.key ? "bg-green text-white" : "border-[1.5px] border-green bg-white text-green")}
            >
              {copied === a.key ? t("copied") : t("copy")}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
