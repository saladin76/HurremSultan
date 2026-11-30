"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useCart } from "@/lib/store/cart";
import { IMG } from "@/lib/data/images";
import { AmountChip } from "@/components/ui/segmented";
import { formatMoney } from "@/lib/utils";

const A = [10, 25, 50];

export function FeaturedDonate({ raised, goal }: { raised: number; goal: number }) {
  const t = useTranslations("home");
  const c = useTranslations("common");
  const locale = useLocale();
  const router = useRouter();
  const add = useCart((s) => s.add);
  const [amt, setAmt] = useState(1);
  const [other, setOther] = useState("");
  const [added, setAdded] = useState(false);
  const v = Number(other) > 0 ? Number(other) : A[amt];
  const pct = Math.round((raised / goal) * 100);
  const item = { slug: "quran-distribution", title: "توزيع المصاحف.. أنِر القلوب", img: IMG.mosque, amount: v, kind: "صدقة جارية" };
  return (
    <div className="flex flex-col gap-4 p-6 md:p-11">
      <span className="text-[15px] font-bold text-pink">{t("featuredKicker")}</span>
      <h2 className="text-[clamp(30px,3.4vw,40px)] font-bold leading-[1.15] text-green">{t("featuredTitle")}</h2>
      <p className="text-[17px] leading-[1.8] text-ink-body">{t("featuredText")}</p>
      <div className="flex justify-between text-[15px]">
        <span><b className="text-[22px]">{formatMoney(raised, locale)}</b> {c("raised")}</span>
        <span className="text-ink-mute">{c("of")} {formatMoney(goal, locale)} · {pct}%</span>
      </div>
      <div className="h-2.5 rounded-full bg-green-mint"><div className="h-full rounded-full bg-gradient-to-l from-green to-green-mid" style={{ width: `${pct}%` }} /></div>
      <div className="mt-1.5 grid grid-cols-4 gap-2.5">
        {A.map((x, i) => <AmountChip key={x} active={i === amt && !other} onClick={() => { setAmt(i); setOther(""); }}>{formatMoney(x, locale)}</AmountChip>)}
        <input inputMode="numeric" aria-label={c("otherAmount")} placeholder={c("otherAmount")} value={other} onChange={(e) => setOther(e.target.value.replace(/\D/g, ""))} className="h-[52px] min-w-0 rounded-2xl border border-field px-3.5 text-base" />
      </div>
      <span className="text-sm text-green">{t("featuredImpact", { amount: formatMoney(v, locale), count: Math.floor(v / 5) })}</span>
      <div className="flex gap-2.5">
        <button type="button" onClick={() => { add(item); router.push("/cart"); }} className="h-[54px] flex-1 rounded-full bg-green text-[17px] font-bold text-white hover:bg-green-dark">{c("donateNow")}</button>
        <button type="button" onClick={() => { add(item); setAdded(true); }} className="h-[54px] rounded-full border border-green bg-white px-5 text-base text-green">{added ? "✓" : c("addToCart")}</button>
      </div>
    </div>
  );
}
