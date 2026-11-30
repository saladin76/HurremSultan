"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { formatMoney } from "@/lib/utils";

export function ZakatMini() {
  const t = useTranslations("home");
  const locale = useLocale();
  const [cash, setCash] = useState("10000");
  const [gold, setGold] = useState("0");
  const z = Math.max(0, (Number(cash) || 0) + (Number(gold) || 0)) * 0.025;
  const field = "h-[50px] rounded-[14px] border border-green-line bg-white px-3.5 text-[17px]";
  return (
    <div className="grid grid-cols-1 items-end gap-x-8 gap-y-3.5 rounded-[28px] bg-green-mint p-6 md:grid-cols-2 md:p-10">
      <h2 className="text-[clamp(28px,3vw,36px)] font-bold text-green md:col-span-2">{t("zakatTitle")}</h2>
      <p className="text-ink-body md:col-span-2">{t("zakatSub")}</p>
      <label className="flex flex-col gap-1.5 text-[15px]">{t("cash")}<input type="number" min={0} value={cash} onChange={(e) => setCash(e.target.value)} className={field} /></label>
      <label className="flex flex-col gap-1.5 text-[15px]">{t("gold")}<input type="number" min={0} value={gold} onChange={(e) => setGold(e.target.value)} className={field} /></label>
      <div className="mt-1 flex items-center justify-between rounded-[18px] bg-white px-5 py-4"><span>{t("yourZakat")}</span><b className="font-display text-4xl text-green">{formatMoney(z, locale)}</b></div>
      <Link href={`/zakat?amount=${Math.round(z)}`} className="grid h-[54px] place-items-center rounded-full bg-green text-[17px] font-bold text-white hover:bg-green-dark">{t("payZakat")}</Link>
      <span className="text-[13px] text-ink-mute md:col-span-2">{t("nisab")}</span>
    </div>
  );
}
