"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { useCart } from "@/lib/store/cart";
import { pctOf, type Project } from "@/lib/data/projects";
import { AmountChip } from "@/components/ui/segmented";
import { Progress } from "@/components/ui/progress";
import { formatMoney } from "@/lib/utils";

export function DonateBox({ p, initialAmount }: { p: Project; initialAmount?: number }) {
  const router = useRouter();
  const add = useCart((s) => s.add);
  const amounts = p.amounts.length >= 4 ? p.amounts.slice(0, 4) : [...p.amounts, p.amounts[p.amounts.length - 1] * 2];
  const startIdx = initialAmount ? amounts.indexOf(initialAmount) : 1;
  const [amt, setAmt] = useState(startIdx >= 0 ? startIdx : 1);
  const [other, setOther] = useState(initialAmount && startIdx < 0 ? String(initialAmount) : "");
  const [remind, setRemind] = useState(false);
  const [gift, setGift] = useState(false);
  const [giftTo, setGiftTo] = useState("");
  const [added, setAdded] = useState(false);
  const v = Number(other) > 0 ? Number(other) : amounts[amt];
  const pct = pctOf(p);
  const her = p.category === "#هي_السند";
  const item = { slug: p.slug, title: p.title, img: p.img, amount: v, remind, kind: p.type, giftTo: gift && giftTo ? giftTo : undefined };
  const covers = p.unitPrice
    ? `بـ ${formatMoney(v, "ar")} توفّر ${Math.floor(v / p.unitPrice)} ${p.unitLabel}`
    : p.goal
      ? `بـ ${formatMoney(v, "ar")} تساهم بـ ${((v / p.goal) * 100).toFixed(v / p.goal < 0.01 ? 2 : 1)}% من تكلفة المشروع`
      : `بـ ${formatMoney(v, "ar")} تصل إلى أسرة في ${p.where}`;

  return (
    <aside id="donate" className="flex w-full flex-col gap-4 rounded-[28px] bg-white p-6 shadow-lift md:p-7 lg:sticky lg:top-24 lg:max-w-[420px]">
      {p.goal ? (
        <>
          <div className="flex items-baseline justify-between"><b className="font-display text-[40px] text-green">{formatMoney(p.raised ?? 0, "ar")}</b><span className="text-ink-mute">من {formatMoney(p.goal, "ar")}</span></div>
          <Progress value={pct} tone={her ? "pink" : "green"} className="h-2.5" />
          <div className="flex justify-between text-sm text-ink-mute"><span>{pct}% من الهدف</span>{p.donors ? <span>{p.donors} متبرعًا</span> : <span>{p.type}</span>}</div>
        </>
      ) : (
        <div className="flex flex-col gap-1"><b className="font-display text-[30px] text-green">{p.note}</b><span className="text-sm text-ink-mute">{p.where}</span></div>
      )}
      <div className="grid grid-cols-2 gap-2.5">
        {amounts.map((a, i) => <AmountChip key={a + "-" + i} className="h-[54px] text-lg" active={i === amt && !other} onClick={() => { setAmt(i); setOther(""); }}>{formatMoney(a, "ar")}</AmountChip>)}
      </div>
      <input inputMode="numeric" aria-label="مبلغ آخر" placeholder="مبلغ آخر ($)" value={other} onChange={(e) => setOther(e.target.value.replace(/\D/g, ""))} className="field" />
      <div className="rounded-[14px] bg-green-mint px-3.5 py-3 text-[15px] text-green">{covers}</div>
      <label className="flex items-center gap-2 text-[15px]"><input type="checkbox" checked={remind} onChange={(e) => setRemind(e.target.checked)} className="h-4 w-4 accent-green" />ذكّرني بهذا التبرع كل شهر <span className="text-ink-mute">(دون خصم تلقائي)</span></label>
      <label className="flex items-center gap-2 text-[15px]"><input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} className="h-4 w-4 accent-green" />أهدِ هذا التبرع لشخص عزيز</label>
      {gift && <input aria-label="اسم المُهدى إليه" placeholder="اسم المُهدى إليه" value={giftTo} onChange={(e) => setGiftTo(e.target.value)} className="field" />}
      <button type="button" onClick={() => { add(item); router.push("/cart"); }} className="h-[58px] rounded-full bg-green text-lg font-bold text-white hover:bg-green-dark">تبرّع بـ {formatMoney(v, "ar")}</button>
      <button type="button" onClick={() => { add(item); setAdded(true); }} className="h-[50px] rounded-full border border-green bg-white font-bold text-green">{added ? "✓ أُضيف للسلة" : "أضف للسلة"}</button>
      <div className="flex flex-col gap-1.5 border-t border-ivory-rule pt-3.5 text-sm text-ink-body"><span>✓ دفع آمن 3D Secure</span><span>✓ إيصال فوري بالبريد</span><span>✓ تقارير دورية عن أعمال الوقف</span></div>

      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-ivory-line bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <span className="flex-1 text-sm"><b className="block font-display text-lg leading-tight">{formatMoney(v, "ar")}</b>{remind ? "مع تذكير شهري" : "مرة واحدة"}</span>
        <button type="button" onClick={() => { add(item); router.push("/cart"); }} className="h-12 rounded-full bg-green px-7 font-bold text-white">تبرّع الآن</button>
      </div>
    </aside>
  );
}
