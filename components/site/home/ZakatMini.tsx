"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useLocale } from "next-intl";
import { addToCart } from "@/lib/minbar/cart";
import { miaPath } from "@/lib/minbar/routes";
import { useDonationAmount } from "@/hooks/useDonationAmount";
import { decimalAmount } from "@/lib/minbar/numeric-input";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";

export interface ZakatMiniLabels {
  title: string;
  sub: string;
  cash: string;
  gold: string;
  result: string;
  pay: string;
  full: string;
  nisab: string;
}

/**
 * The design's mini zakat calculator (`components/home/zakat-mini.tsx`): cash plus gold
 * and silver, times 2.5%, in the visitor's currency. "Pay" puts that figure in the cart as a
 * zakat gift to the category bound to the zakat page; with no such category it opens the
 * full calculator, where the nisab check and the split into several lines live.
 */
export default function ZakatMini({ labels, href, zakatCategory }: { labels: ZakatMiniLabels; href: string; zakatCategory: { id: string; name: string } | null }) {
  const locale = useLocale();
  const router = useRouter();
  const { formatLocal, symbol } = useMinbarMoney();
  const { fromLocal, tooSmall } = useDonationAmount();
  const [cash, setCash] = useState("");
  const [gold, setGold] = useState("");
  const total = (Number(cash) || 0) + (Number(gold) || 0);
  const zakat = Math.round(total * 0.025 * 100) / 100;
  const pay = () => {
    const given = fromLocal(zakat);
    if (!zakatCategory || !(given.usd > 0) || tooSmall(given.usd, given.local)) {
      router.push(href);
      return;
    }
    addToCart({
      categoryId: zakatCategory.id,
      title: zakatCategory.name,
      typeKey: "zakat",
      freqKey: "once",
      amount: given.usd,
      currency: "USD",
      ...(given.local ? { local: given.local } : {}),
    });
    router.push(miaPath("cart", locale));
  };
  const input = "h-[54px] w-full min-w-0 rounded-2xl border border-field bg-white px-4 text-[17px]";

  return (
    <section className="site-container mt-14 md:mt-[104px]" aria-labelledby="home-zakat-title">
      <div className="grid grid-cols-1 gap-6 rounded-[28px] bg-gold-cream p-6 md:grid-cols-[1fr_1.2fr] md:items-center md:p-11">
        <div className="flex flex-col gap-2">
          <h2 id="home-zakat-title" className="font-display text-[clamp(30px,3.6vw,44px)] font-bold text-gold-ink">{labels.title}</h2>
          <p className="text-[17px] leading-[1.8] text-ink-body">{labels.sub}</p>
          <p className="text-sm text-ink-mute">{labels.nisab}</p>
        </div>
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-[15px] font-medium">
              <span>{labels.cash} <span className="text-ink-mute">({symbol})</span></span>
              <input inputMode="decimal" className={input} value={cash} onChange={(e) => setCash(decimalAmount(e.target.value))} dir="ltr" />
            </label>
            <label className="flex flex-col gap-1.5 text-[15px] font-medium">
              <span>{labels.gold} <span className="text-ink-mute">({symbol})</span></span>
              <input inputMode="decimal" className={input} value={gold} onChange={(e) => setGold(decimalAmount(e.target.value))} dir="ltr" />
            </label>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-5 py-4">
            <span className="text-[17px]">{labels.result}: <b className="text-[24px] text-green" aria-live="polite">{formatLocal(zakat)}</b></span>
            <span className="flex flex-wrap gap-2">
              <button type="button" onClick={pay} className="h-[48px] rounded-full bg-green px-6 font-bold text-white hover:bg-green-dark">{labels.pay}</button>
              <Link href={href} className="inline-grid h-[48px] place-items-center rounded-full border border-green px-5 text-green">{labels.full}</Link>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
