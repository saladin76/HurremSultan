"use client";

import { useEffect, useState } from "react";
import { Link, useRouter } from "@/i18n/navigation";
import { useCart } from "@/lib/store/cart";
import { IMG } from "@/lib/data/images";
import { QURBANI } from "@/lib/data/site";
import { Faq } from "@/components/ui/accordion";
import { cn, formatMoney } from "@/lib/utils";

const KINDS = ["واجبة", "نافلة", "نذر", "عقيقة", "شكر"];
const ANIMALS = [["سهم بقرة", "سُبع بقرة · حتى 7 أسماء", 7, QURBANI.prices.cowShare], ["شاة", "أضحية كاملة عن واحد", 1, QURBANI.prices.sheep]] as const;
const LANDS = ["حيث الحاجة أشد", "فلسطين", "اليمن", "السودان", "أفريقيا"];
const FAQ = [
  { q: "متى تُذبح الأضحية؟", a: "بعد صلاة عيد الأضحى وفي أيام التشريق، وفق الضوابط الشرعية." },
  { q: "هل يُذكر اسمي؟", a: "نعم، تُقرأ أسماء أصحاب الأسهم عند الذبح." },
  { q: "ما الفرق بين الواجبة والنافلة؟", a: "الواجبة على من تجب عليه، والنافلة تطوّع زائد عليها." },
  { q: "متى يصلني الإشعار؟", a: "رسالة على واتساب أو SMS عند الذبح، ثم صور التوزيع." },
];

function useCountdown(target: string) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  if (now === null) return ["—", "—", "—", "—"];
  const d = Math.max(0, new Date(target).getTime() - now) / 1000;
  return [Math.floor(d / 86400), Math.floor((d % 86400) / 3600), Math.floor((d % 3600) / 60), Math.floor(d % 60)].map(String);
}

function slice(i: number, n: number) {
  if (n === 1) return "M120 8 A112 112 0 1 1 119.9 8 Z";
  const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2, R = 112, c = 120;
  return `M120 120 L${c + R * Math.cos(a0)} ${c + R * Math.sin(a0)} A112 112 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${c + R * Math.cos(a1)} ${c + R * Math.sin(a1)} Z`;
}

export function QurbaniPage() {
  const router = useRouter();
  const add = useCart((s) => s.add);
  const [k, setK] = useState(0);
  const [an, setAn] = useState(0);
  const [ld, setLd] = useState(0);
  const [names, setNames] = useState<string[]>(["عبدالله", "مريم", "أم أحمد"]);
  const [draft, setDraft] = useState("");
  const cd = useCountdown(QURBANI.eid);
  const max = ANIMALS[an][2], price = ANIMALS[an][3];
  const filled = Math.max(1, names.length);
  const addName = () => { const t = draft.trim(); if (t && names.length < max) { setNames([...names, t]); setDraft(""); } };

  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <svg aria-hidden viewBox="0 0 1440 520" preserveAspectRatio="none" className="absolute inset-0 h-full w-full"><path d="M0 440 C 360 320, 760 520, 1440 370" fill="none" stroke="#E3D3A0" strokeOpacity=".3" strokeWidth="2.5" /><path d="M0 480 C 420 380, 900 540, 1440 410" fill="none" stroke="#C764A6" strokeOpacity=".3" strokeWidth="2.5" /></svg>
        <div className="container relative grid grid-cols-1 items-center gap-10 pb-14 pt-10 md:pb-20 md:pt-20 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-4">
            <span className="font-bold text-gold-soft">الأضاحي · عيد الأضحى 1448</span>
            <h1 className="text-[clamp(46px,6.4vw,88px)] font-extrabold leading-[.98]">أضحيتك<br /><span className="text-gold-soft">باسمك</span>.. وفرحتهم</h1>
            <p className="max-w-[560px] text-[clamp(16px,1.5vw,19px)] leading-[1.85] text-navy-soft">توكّلنا عنك، ويُذكر اسمك عند الذبح، وتصلك رسالة حين تُذبح أضحيتك، ثم صور توزيعها على من ينتظرون العيد.</p>
            <div className="flex flex-wrap gap-2.5">
              <a href="#pick" className="rounded-full bg-gold-soft px-7 py-4 font-bold text-ink">وكّلنا بأضحيتك</a>
              <Link href="/blog/qurbani-2026-report" className="rounded-full border border-[#3d6470] px-6 py-4">تقرير أضاحي 2026</Link>
            </div>
          </div>
          <div className="flex flex-col gap-3.5 rounded-[28px] border border-white/15 bg-white/[.06] p-6">
            <span className="text-navy-soft">يبقى على يوم النحر</span>
            <div className="grid grid-cols-4 gap-2.5">
              {["يوم", "ساعة", "دقيقة", "ثانية"].map((u, i) => <div key={u} className="rounded-[18px] bg-white py-3.5 text-center text-ink"><b className="font-display text-[clamp(30px,4vw,44px)] leading-none">{cd[i]}</b><div className="text-xs text-ink-mute">{u}</div></div>)}
            </div>
            <span className="text-[13px] text-navy-mute">10 ذو الحجة 1448 (تقريبي، حسب رؤية الهلال) · آخر موعد للتوكيل {QURBANI.deadline}</span>
          </div>
        </div>
      </section>

      <section id="pick" className="section container scroll-mt-24">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
          <div><span className="font-bold text-pink">وكّلنا</span><h2 className="mt-1.5 text-[clamp(34px,4.4vw,54px)] font-bold leading-[1.05]">سبعة أسماء<br />على أضحيةٍ واحدة</h2></div>
          <p className="max-w-[420px] leading-[1.8] text-ink-body">البقرة تجزئ عن سبعة. اجمع أهلك على أضحية واحدة، واكتب أسماءهم، ويُذكر كل اسمٍ عند الذبح.</p>
        </div>
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-6">
            <div><b className="font-display text-[22px]">النوع</b><div className="mt-2.5 flex flex-wrap gap-2">{KINDS.map((l, i) => <button key={l} type="button" onClick={() => setK(i)} className={cn("h-[42px] rounded-full px-[18px] text-[15px]", i === k ? "bg-navy font-bold text-white" : "border border-ivory-line bg-white")}>{l}</button>)}</div></div>
            <div><b className="font-display text-[22px]">الأضحية</b>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                {ANIMALS.map((a, i) => <button key={a[0]} type="button" onClick={() => { setAn(i); setNames(names.slice(0, a[2])); }} className={cn("flex flex-col items-start gap-0.5 rounded-[20px] px-[18px] py-4 text-start", i === an ? "border-2 border-gold bg-gold-cream text-gold-ink" : "border border-ivory-line bg-white")}><b className="font-display text-2xl">{a[0]}</b><span className="text-[13px] opacity-85">{a[1]} · {formatMoney(a[3], "ar")}</span></button>)}
              </div>
            </div>
            <div><b className="font-display text-[22px]">البلد</b><div className="mt-2.5 flex flex-wrap gap-2">{LANDS.map((l, i) => <button key={l} type="button" onClick={() => setLd(i)} className={cn("h-[42px] rounded-full px-[18px] text-[15px]", i === ld ? "bg-green font-bold text-white" : "border border-ivory-line bg-white")}>{l}</button>)}</div></div>
            <div><b className="font-display text-[22px]">{max === 1 ? "عن مَن؟" : `أسماء أصحاب الأسهم (${names.length}/${max})`}</b>
              <div className="mt-2.5 flex gap-2">
                <input aria-label="اسم صاحب السهم" value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addName(); } }} placeholder="اسم صاحب السهم" className="field min-w-0 flex-1" />
                <button type="button" onClick={addName} disabled={names.length >= max} className="h-[52px] rounded-2xl bg-navy px-5 font-bold text-white disabled:opacity-40">أضف</button>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">{names.map((t, i) => <span key={t + i} className="flex items-center gap-1.5 rounded-full bg-gold-cream py-1.5 pe-1.5 ps-3.5 text-gold-ink">{t}<button type="button" aria-label="حذف" onClick={() => setNames(names.filter((_, j) => j !== i))} className="grid h-6 w-6 place-items-center rounded-full bg-white text-xs">✕</button></span>)}</div>
            </div>
          </div>
          <div className="flex flex-col gap-4 rounded-[30px] bg-white p-6 shadow-[0_16px_50px_rgba(23,62,72,.08)] md:p-7 lg:sticky lg:top-24">
            <div className="flex items-center justify-between"><b className="font-display text-[26px]">وكالتك</b><span className="rounded-full bg-gold-cream px-3 py-1 text-[13px] font-bold text-gold-ink">{KINDS[k]}</span></div>
            <div className="flex justify-center">
              <div className="relative h-[240px] w-[240px]">
                <svg viewBox="0 0 240 240" className="h-full w-full" role="img" aria-label={`${names.length} من ${max}`}>
                  {Array.from({ length: max }, (_, i) => <path key={i} d={slice(i, max)} fill={i < names.length ? "#C9A227" : "#EEE9DF"} stroke="#fff" strokeWidth="3" />)}
                  <circle cx="120" cy="120" r="64" fill="#fff" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center"><b className="font-display text-[44px] leading-none">{names.length}</b><span className="text-[13px] text-ink-mute">من {max}{max === 1 ? " اسم" : " أسماء"}</span></div>
              </div>
            </div>
            <p className="text-[15px] leading-[1.8] text-ink-body">أوكّل وقف حُرّم سلطان في ذبح {ANIMALS[an][0]} {KINDS[k]} في {LANDS[ld]}، وتوزيع لحمها على المستحقين، عن: <b className="text-ink">{names.length ? names.join("، ") : "—"}</b>.</p>
            <div className="flex items-baseline justify-between"><span>{max === 1 ? "شاة" : "أسهم"}</span><b className="font-display text-[30px]">{formatMoney(price, "ar")} × {filled} = {formatMoney(price * filled, "ar")}</b></div>
            <button type="button" disabled={names.length === 0} onClick={() => { add({ slug: "qurbani", title: `أضحية ${KINDS[k]} · ${ANIMALS[an][0]} · ${LANDS[ld]}`, img: IMG.food, amount: price, qty: filled, kind: "أضاحي", giftTo: names.join("، ") }); router.push("/cart"); }} className="h-[58px] rounded-full bg-gold-ink text-lg font-bold text-white disabled:opacity-50">وكّلنا وادفع</button>
            <span className="text-center text-[13px] text-ink-mute">تصلك رسالة عند الذبح، ثم صور التوزيع.</span>
          </div>
        </div>
      </section>

      <section className="section container">
        <h2 className="text-[clamp(32px,4vw,46px)] font-bold">رحلة أضحيتك</h2>
        <div className="mb-6 mt-2.5 h-1 w-14 rounded bg-gold" />
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {[["التوكيل", "تختار وتكتب الأسماء، ويصلك إيصال الوكالة."], ["يوم النحر", "تُذبح بعد صلاة العيد، ويُذكر اسمك."], ["رسالة الذبح", "على واتساب أو SMS تخبرك أن أضحيتك ذُبحت."], ["التوزيع", "صور التوزيع وتقرير بعد العيد."]].map((s, i) => (
            <div key={s[0]} className="flex flex-col gap-1.5 rounded-[22px] bg-white p-[22px]"><b className="font-display text-4xl text-gold">0{i + 1}</b><b className="font-display text-xl">{s[0]}</b><span className="text-sm leading-[1.7] text-ink-body">{s[1]}</span></div>
          ))}
        </div>
      </section>

      <section className="section container"><Faq items={FAQ} className="lg:grid lg:grid-cols-2 lg:items-start" /></section>
    </>
  );
}
