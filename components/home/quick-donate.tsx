"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useCart } from "@/lib/store/cart";
import { IMG } from "@/lib/data/images";
import { Segmented } from "@/components/ui/segmented";
import { cn, formatMoney } from "@/lib/utils";
import { TRY_PER_USD } from "@/lib/locales";

const FUND_SLUGS = ["where-most-needed", "yemen-relief", "gaza-water", "gaza-orphans", "zakat-palestine"];

export function QuickDonate() {
  const t = useTranslations("home");
  const c = useTranslations("common");
  const locale = useLocale();
  const router = useRouter();
  const add = useCart((s) => s.add);
  const tr = locale === "tr";
  const AMOUNTS = tr ? [1000, 2500, 5000, 10000] : [25, 50, 100, 250];
  const funds = t.raw("funds") as string[];
  const [fund, setFund] = useState(0);
  const [amt, setAmt] = useState(1);
  const [other, setOther] = useState("");
  const [monthly, setMonthly] = useState(false);
  const value = Number(other) > 0 ? Number(other) : AMOUNTS[amt];
  const money = formatMoney(value, locale, tr ? "TRY" : "USD");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        add({ slug: FUND_SLUGS[fund], title: funds[fund], img: IMG.food, amount: tr ? Math.round(value / TRY_PER_USD) : value, monthly, kind: fund === 4 ? "زكاة" : "صدقة" });
        router.push("/cart");
      }}
      className="mx-auto mt-5 flex max-w-[1140px] flex-wrap items-center gap-3.5 rounded-3xl bg-white p-4 shadow-[0_4px_24px_rgba(23,62,72,.07)] md:px-6"
    >
      <div className="flex flex-col leading-tight">
        <b className="font-display text-[26px] text-blue">{t("quick")}</b>
        <span className="text-[13px] text-ink-mute">{t("quickSub")}</span>
      </div>
      <select aria-label={t("project")} value={fund} onChange={(e) => setFund(Number(e.target.value))} className="h-[50px] min-w-[200px] flex-1 rounded-[14px] border border-field bg-white px-3.5 text-base md:flex-none">
        {funds.map((f, i) => <option key={f} value={i}>{f}</option>)}
      </select>
      <div className="grid w-full grid-cols-4 gap-2 sm:flex sm:w-auto">
        {AMOUNTS.map((v, i) => (
          <button key={v} type="button" onClick={() => { setAmt(i); setOther(""); }} className={cn("h-[50px] rounded-[14px] px-3 text-base sm:w-auto sm:min-w-16", i === amt && !other ? "border-2 border-blue bg-blue-soft font-bold text-blue" : "border border-field bg-white text-ink")}>
            {formatMoney(v, locale, tr ? "TRY" : "USD")}
          </button>
        ))}
      </div>
      <input inputMode="numeric" aria-label={c("otherAmount")} placeholder={c("otherAmount")} value={other} onChange={(e) => setOther(e.target.value.replace(/\D/g, ""))} className="h-[50px] w-full rounded-[14px] border border-field px-3 text-[15px] sm:w-[120px]" />
      <Segmented className="w-full sm:w-auto" value={monthly ? 1 : 0} onChange={(v) => setMonthly(v === 1)} options={[{ value: 0, label: c("once") }, { value: 1, label: c("monthly") }]} />
      <button type="submit" className="h-[52px] w-full rounded-full bg-blue px-6 text-base font-bold text-white hover:bg-blue/90 sm:w-auto sm:ms-auto">
        {monthly ? t("giveWithMonthly", { amount: money }) : t("giveWith", { amount: money })}
      </button>
    </form>
  );
}
