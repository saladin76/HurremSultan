"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { useCart } from "@/lib/store/cart";
import { IMG, MARK, NISA } from "@/lib/data/images";
import { cn, formatMoney } from "@/lib/utils";

const OCC = [["عيد", "#00745A", "#009879", "كل عام وأنت بخير. أهديتك عطاءً يبقى أجره لك."], ["مولود جديد", "#C764A6", "#d98cbd", "مبارك القادم الجديد. جعلنا أول هديته صدقةً تبارك عمره."], ["زواج", "#C9A227", "#d9b84c", "بارك الله لكما وعليكما. هديتنا بيتٌ آخر يُفرح."], ["شفاء", "#215292", "#3f72b8", "شفاك الله وعافاك. داووا مرضاكم بالصدقة."], ["ذكرى", "#173E48", "#2c5d6a", "رحمه الله وجعل هذا العطاء في ميزانه."], ["شكر", "#18787f", "#2aa0a8", "شكرًا لأنك كنت سندًا. هذا العطاء لأجلك."]];
const PROJ = [["سُقيا الماء", "سهم في بئر", "solar-well-6", IMG.water], ["مائدة إطعام", "سلة أو وجبات", "gaza-food", IMG.food], ["كفالة يتيم", "شهر من الكفالة", "gaza-orphans", IMG.family], ["#هي_السند", "سند أسرة تعيلها امرأة", "a-woman-a-future", IMG.women]];
const AMTS = [25, 50, 100, 250];
const CHANS = ["واتساب", "البريد", "أطبعها بنفسي"];

export function GiftPage() {
  const router = useRouter();
  const add = useCart((s) => s.add);
  const [o, setO] = useState(0);
  const [p, setP] = useState(0);
  const [a, setA] = useState(1);
  const [c, setC] = useState(0);
  const [to, setTo] = useState("");
  const [from, setFrom] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [show, setShow] = useState(true);
  const occ = OCC[o];
  const text = msg ?? occ[3];

  return (
    <>
      <section className="container pt-9 md:pt-16">
        <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-2">
          <div><span className="font-bold text-pink">أهدِ عطاءً</span><h1 className="mt-3 text-[clamp(42px,5.6vw,76px)] font-extrabold leading-none">هديةٌ<br /><span className="text-green">لا تُنسى</span></h1></div>
          <p className="text-[17px] leading-[1.85] text-ink-body">تبرّع باسم من تحب في مناسبته، وتصله بطاقة باسمه تخبره أن عطاءً وصل لأجله. يمكنك إظهار المبلغ أو إخفاؤه.</p>
        </div>
      </section>
      <section className="container mt-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col gap-[22px]">
            <div><b className="font-display text-2xl">المناسبة</b>
              <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {OCC.map((x, i) => <button key={x[0]} type="button" onClick={() => { setO(i); setMsg(null); }} style={i === o ? { background: x[1] } : undefined} className={cn("h-[46px] rounded-[14px] text-[15px]", i === o ? "font-bold text-white" : "border border-ivory-line bg-white")}>{x[0]}</button>)}
              </div>
            </div>
            <div><b className="font-display text-2xl">العطاء</b>
              <div className="mt-2.5 grid grid-cols-2 gap-2 md:grid-cols-4">
                {PROJ.map((x, i) => <button key={x[0]} type="button" onClick={() => setP(i)} className={cn("flex flex-col items-start gap-0.5 rounded-2xl px-3.5 py-3 text-start", i === p ? "border-2 border-green bg-green-mint text-green" : "border border-ivory-line bg-white")}><b className="font-display text-lg">{x[0]}</b><span className="text-xs opacity-80">{x[1]}</span></button>)}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {AMTS.map((v, i) => <button key={v} type="button" onClick={() => setA(i)} className={cn("h-11 rounded-full px-5 font-display text-base font-bold", i === a ? "bg-navy text-white" : "border border-field bg-white")}>{formatMoney(v, "ar")}</button>)}
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="label">باسم (المُهدى إليه)<input value={to} onChange={(e) => setTo(e.target.value)} placeholder="مثلًا: أمي" className="field" /></label>
              <label className="label">من<input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="اسمك" className="field" /></label>
            </div>
            <label className="label">رسالتك<textarea rows={3} value={text} onChange={(e) => setMsg(e.target.value)} className="rounded-2xl border border-field p-3.5 leading-[1.7] outline-none focus:border-green" /></label>
            <label className="flex items-center gap-2.5 text-[15px]"><input type="checkbox" checked={show} onChange={() => setShow(!show)} className="h-5 w-5 accent-pink" />أظهر المبلغ على البطاقة</label>
            <div><b className="font-display text-xl">كيف تصله؟</b>
              <div className="mt-2 flex flex-wrap gap-2">{CHANS.map((l, i) => <button key={l} type="button" onClick={() => setC(i)} className={cn("h-[42px] rounded-full px-[18px] text-sm", i === c ? "bg-pink font-bold text-white" : "border border-pink-line bg-white text-pink-deep")}>{l}</button>)}</div>
              <div className="mt-3 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <label className="label">{c === 0 ? "رقم واتساب المُهدى إليه" : c === 1 ? "بريده الإلكتروني" : "بريدك لاستلام ملف الطباعة"}<input dir="ltr" type={c === 0 ? "tel" : "email"} className="field" /></label>
                <label className="label">موعد الإرسال<select className="field"><option>الآن</option><option>في يوم المناسبة</option><option>تاريخ أختاره</option></select></label>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3.5 lg:sticky lg:top-24">
            <div className="relative flex min-h-[480px] flex-col overflow-hidden rounded-[30px] p-[26px] shadow-[0_24px_60px_rgba(23,62,72,.18)]" style={{ background: `linear-gradient(160deg,${occ[2]},${occ[1]})` }}>
              <svg aria-hidden viewBox="0 0 400 480" preserveAspectRatio="none" className="absolute inset-0 h-full w-full"><path d="M0 380 C 120 300, 260 460, 400 330" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="2.5" /><circle cx="340" cy="90" r="120" fill="none" stroke="#fff" strokeOpacity=".15" strokeWidth="2" /></svg>
              <div className="relative flex items-center justify-between">
                <span className="flex gap-1.5 rounded-[14px] bg-white px-2 py-1.5"><Image src={MARK} alt="" width={34} height={34} className="h-[34px] w-auto" /><Image src={NISA} alt="" width={34} height={34} className="h-[34px] w-auto" /></span>
                <span className="font-display text-xl text-white">{occ[0]}</span>
              </div>
              <div className="relative mt-auto flex flex-col gap-2.5">
                <span className="font-display text-xl text-white/80">إلى</span>
                <b className="font-display text-[clamp(36px,4.4vw,52px)] leading-none text-white">{to || "الاسم"}</b>
                <span className="leading-[1.8] text-white">{text}</span>
                <div className="flex flex-col rounded-[18px] bg-white/95 px-4 py-3"><span className="text-[13px] text-ink-mute">أُهدي باسمك</span><b className="font-display text-[22px]">{PROJ[p][0]}{show ? ` · ${formatMoney(AMTS[a], "ar")}` : ""}</b></div>
                <span className="font-display text-lg text-white/85">مع المحبة، {from || "اسمك"}</span>
              </div>
            </div>
            <button type="button" onClick={() => { add({ slug: PROJ[p][2], title: `هدية · ${PROJ[p][0]}`, img: PROJ[p][3], amount: AMTS[a], kind: "صدقة", giftTo: `إلى ${to || "من تحب"} · ${occ[0]}` }); router.push("/cart"); }} className="h-[60px] rounded-full bg-green text-lg font-bold text-white hover:bg-green-dark">أهدِ {formatMoney(AMTS[a], "ar")} وأرسل البطاقة</button>
            <span className="text-center text-[13px] text-ink-mute">يصلك أنت إيصال التبرع، ويصله هو البطاقة فقط.</span>
          </div>
        </div>
      </section>
    </>
  );
}
