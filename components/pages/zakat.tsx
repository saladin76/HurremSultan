"use client";

import Image from "next/image";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Link, useRouter } from "@/i18n/navigation";
import { useCart } from "@/lib/store/cart";
import { IMG, NISA } from "@/lib/data/images";
import { NISAB_USD, ORG } from "@/lib/data/site";
import { Faq } from "@/components/ui/accordion";
import { cn, formatMoney } from "@/lib/utils";

const fmt = (x: number) => formatMoney(x, "ar");
const QUESTIONS = [
  ["كم لديك من نقد ومدخرات؟", "في البيت والبنك والمحافظ الإلكترونية، بأي عملة."],
  ["وكم قيمة ذهبك اليوم؟", "الذهب المدّخر. أما ما يُلبس للزينة ففيه خلاف، نوضحه في الأسئلة."],
  ["وفضة؟", "بقيمتها في السوق اليوم."],
  ["أسهم أو بضاعة للتجارة؟", "القيمة السوقية لما تنوي بيعه أو المتاجرة به."],
  ["أموال لك عند الناس؟", "ديون يُرجى سدادها لك."],
  ["وما عليك من ديون حالّة؟", "تُخصم من مالك قبل الحساب."],
];
const COUNTRIES = ["فلسطين", "السودان", "اليمن", "سوريا", "أفريقيا"];
const COLORS = ["#00745A", "#009879", "#215292", "#18787f", "#5d7378"];
const HER = [0, 10, 25, 50];
const RING: [string, string, boolean][] = [
  ["الفقراء", "من لا يجد ما يكفيه أصلًا.", true], ["المساكين", "من يجد بعض كفايته ولا تتم.", true], ["العاملون عليها", "القائمون على جمعها وتوزيعها.", false],
  ["المؤلفة قلوبهم", "من يُرجى تأليف قلبه.", false], ["في الرقاب", "فكّ الرقاب وفداء الأسرى.", false], ["الغارمون", "من أثقلته ديون في غير معصية.", true],
  ["في سبيل الله", "على تفصيل عند الفقهاء.", false], ["ابن السبيل", "المسافر المنقطع عن ماله، ومنه النازح.", true],
];
const MONTHS = ["محرّم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"];
const SUGG = [100, 250, 500, 1000, 2500];
const FAQ = [
  { q: "متى تجب الزكاة؟", a: "إذا بلغ صافي مالك النصاب وحال عليه حول هجري كامل." },
  { q: "هل في ذهب الزينة زكاة؟", a: "فيها خلاف بين العلماء، ويجيبك فريقنا عن حالتك عبر واتساب." },
  { q: "هل يُقتطع من زكاتي شيء؟", a: "تُعلن سياسة الوقف في مصرف «العاملين عليها» في صفحة حقوق المتبرع." },
  { q: "هل أحصل على إيصال زكاة؟", a: "نعم، إيصال فوري بالبريد لكل جزء وزّعته." },
];

export function ZakatPage() {
  const sp = useSearchParams();
  const router = useRouter();
  const add = useCart((s) => s.add);
  const [step, setStep] = useState(0);
  const [vals, setVals] = useState<string[]>(["12000", "0", "0", "0", "0", "0"]);
  const [pay, setPay] = useState(sp.get("amount") ?? "300");
  const [her, setHer] = useState(1);
  const [al, setAl] = useState([40, 20, 20, 10, 10]);
  const [cat, setCat] = useState(0);
  const [month, setMonth] = useState(8);
  const [chan, setChan] = useState(0);
  const [contact, setContact] = useState("");
  const [reminded, setReminded] = useState(false);

  const v = vals.map((x) => Number(x) || 0);
  const sumA = v.slice(0, 5).reduce((a, b) => a + b, 0), sumD = v[5], net = Math.max(0, sumA - sumD);
  const z = net >= NISAB_USD ? net * 0.025 : 0;
  const asking = step < 6;
  const herP = HER[her], payN = Number(pay) || 0, rest = (payN * (100 - herP)) / 100;

  const bump = (i: number, d: number) => {
    const a = al.slice();
    a[i] = Math.max(0, Math.min(100, a[i] + d));
    let diff = a.reduce((s, x) => s + x, 0) - 100;
    for (let k = a.length - 1; k >= 0 && diff !== 0; k--) {
      if (k === i) continue;
      const t = Math.max(0, Math.min(100, a[k] - diff));
      diff -= a[k] - t;
      a[k] = t;
    }
    setAl(a);
  };
  const rows = [
    ...(herP ? [{ name: "#هي_السند · أسر تعيلها امرأة", pct: herP, amt: (payN * herP) / 100, color: "#C764A6", minus: () => setHer(Math.max(0, her - 1)), plus: () => setHer(Math.min(3, her + 1)) }] : []),
    ...COUNTRIES.map((n, i) => ({ name: n, pct: al[i], amt: (rest * al[i]) / 100, color: COLORS[i], minus: () => bump(i, -10), plus: () => bump(i, 10) })),
  ];
  const segs = [...(herP ? [{ c: "#C764A6", w: herP }] : []), ...COUNTRIES.map((_, i) => ({ c: COLORS[i], w: (al[i] * (100 - herP)) / 100 }))];
  const give = () => {
    rows.filter((r) => r.amt > 0).forEach((r) => add({ slug: `zakat-${r.name}`, title: `زكاة · ${r.name}`, img: r.color === "#C764A6" ? IMG.women : IMG.zakat, amount: Math.round(r.amt), kind: "زكاة" }));
    router.push("/cart");
  };
  const setVal = (x: string) => setVals((a) => a.map((y, i) => (i === step ? x : y)));

  return (
    <>
      <section className="container grid grid-cols-1 items-center gap-10 pb-10 pt-10 md:pt-[72px] lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="flex flex-col gap-5">
          <span className="text-[17px] font-bold text-pink">الزكاة</span>
          <h1 className="text-[clamp(56px,7.4vw,84px)] font-extrabold leading-[.98]">واحدٌ<br />من <span className="text-pink">أربعين</span></h1>
          <p className="max-w-[520px] text-[clamp(17px,1.6vw,20px)] leading-[1.8] text-ink-body">من كل أربعين في مالك، واحدٌ ليس لك. هو حقٌّ لغيرك أودعه الله عندك، والزكاة أن تردّه إليه.</p>
          <p className="font-display text-2xl text-green">﴿وَفِي أَمْوَالِهِمْ حَقٌّ لِّلسَّائِلِ وَالْمَحْرُومِ﴾ <span className="font-sans text-sm text-ink-mute">الذاريات · 19</span></p>
          <div className="mt-1.5 flex flex-wrap gap-3">
            <a href="#ask" className="rounded-full bg-green px-8 py-4 text-[17px] font-bold text-white">احسبها معي</a>
            <a href="#give" className="rounded-full border-[1.5px] border-green px-7 py-4 text-[17px] font-bold text-green">أعرف مبلغي</a>
          </div>
        </div>
        <div className="flex flex-col gap-5 rounded-[32px] bg-white p-6 shadow-[0_16px_50px_rgba(23,62,72,.08)] md:p-9">
          <div className="grid grid-cols-8 gap-1.5 md:gap-2.5">
            {Array.from({ length: 40 }, (_, i) => (
              <span key={i} className={cn("grid aspect-square place-items-center rounded-[10px] font-display font-extrabold", i === 39 ? "bg-pink text-[11px] text-white shadow-[0_6px_18px_rgba(199,100,166,.4)] md:text-[15px]" : "bg-green-mint")}>{i === 39 ? (z > 0 ? fmt(z) : "1") : ""}</span>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[15px]">
            <span className="flex items-center gap-2"><span className="h-3.5 w-3.5 rounded bg-green-mint" />39 يبقى لك ويبارَك فيه</span>
            <span className="flex items-center gap-2 font-bold text-pink-deep"><span className="h-3.5 w-3.5 rounded bg-pink" />1 حقُّ غيرك · 2.5%</span>
          </div>
        </div>
      </section>

      <section id="give" className="container mt-14 grid scroll-mt-24 grid-cols-1 items-start gap-10 md:mt-24 lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col gap-4">
          <span className="font-bold text-pink">وزّع زكاتك</span>
          <h2 className="text-[clamp(38px,4.4vw,52px)] font-bold leading-[1.05]">أنت تقرر<br />أين تصل</h2>
          <p className="text-[17px] leading-[1.85] text-ink-body">قسّم زكاتك بين البلاد كما تحب، أو اتركها لنا نوجهها حيث الحاجة أشد. وكل جزء يصلك إيصاله وتقريره.</p>
          <label className="mt-2 flex flex-col gap-2 text-[15px]">مبلغ الزكاة · اختر أو اكتب المبلغ
            <span className="flex items-center gap-2.5 rounded-[20px] border border-field bg-white px-5">
              <input type="number" min={0} value={pay} onChange={(e) => setPay(e.target.value)} className="h-[72px] min-w-0 flex-1 bg-transparent font-display text-4xl font-extrabold outline-none" />
              <b className="font-display text-[28px] text-ink-mute">$</b>
            </span>
          </label>
          <div className="flex flex-wrap gap-2">
            {SUGG.map((x) => <button key={x} type="button" onClick={() => setPay(String(x))} className={cn("h-[46px] rounded-full px-[18px] font-display text-base font-bold", Number(pay) === x ? "bg-green text-white" : "border border-field bg-white")}>{fmt(x)}</button>)}
          </div>
          <div className="flex flex-col gap-3 rounded-3xl bg-pink-blush p-[22px]">
            <div className="flex items-center gap-3"><Image src={NISA} alt="" width={52} height={52} className="h-[52px] w-auto" /><div className="flex-1"><b className="font-display text-2xl text-pink-deep">#هي_السند</b><div className="text-sm leading-relaxed">خصّص جزءًا من زكاتك لأسرٍ تعيلها امرأة</div></div></div>
            <div className="flex gap-2">
              {["لا", "10%", "25%", "50%"].map((l, i) => <button key={l} type="button" onClick={() => setHer(i)} className={cn("h-11 flex-1 rounded-full text-[15px]", i === her ? "bg-pink font-bold text-white" : "border border-pink-line bg-white text-pink-deep")}>{l}</button>)}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3.5 rounded-[32px] bg-white p-6 shadow-[0_16px_50px_rgba(23,62,72,.08)] md:p-8">
          <div className="flex h-[22px] overflow-hidden rounded-full bg-ivory-rule">{segs.map((s, i) => <span key={i} style={{ background: s.c, width: `${s.w}%` }} className="transition-all" />)}</div>
          {rows.map((r) => (
            <div key={r.name} className="flex items-center gap-2.5 border-b border-[#F1EDE4] py-1.5 md:gap-3">
              <span className="h-3 w-3 shrink-0 rounded" style={{ background: r.color }} />
              <b className="min-w-0 flex-1 text-[15px] md:text-[17px]">{r.name}</b>
              <span className="w-[72px] text-left text-sm text-ink-mute md:w-[84px] md:text-[15px]">{fmt(r.amt)}</span>
              <button type="button" aria-label={`أنقص ${r.name}`} onClick={r.minus} className="h-[38px] w-[38px] rounded-xl border border-field bg-white text-xl">−</button>
              <b className="w-[46px] text-center font-display text-[22px]">{r.pct}%</b>
              <button type="button" aria-label={`زد ${r.name}`} onClick={r.plus} className="h-[38px] w-[38px] rounded-xl bg-green-mint text-xl text-green">+</button>
            </div>
          ))}
          <button type="button" onClick={() => { setAl([20, 20, 20, 20, 20]); setHer(0); }} className="self-start text-sm font-bold text-green">وزّعها بالتساوي</button>
          <button type="button" onClick={give} disabled={payN <= 0} className="h-[62px] rounded-full bg-green text-[19px] font-bold text-white hover:bg-green-dark disabled:opacity-50">أخرج {fmt(payN)} زكاةً</button>
          <span className="text-center text-[13px] text-ink-mute">دفع آمن 3D Secure · إيصال زكاة لكل جزء · <Link href="/bank-accounts" className="underline">تحويل بنكي متاح</Link></span>
        </div>
      </section>

      <section className="container mt-20 grid grid-cols-1 items-center gap-10 md:mt-[110px] lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div className="relative mx-auto aspect-square w-full max-w-[520px]">
          <div className="absolute inset-[12%] rounded-full border-2 border-dashed border-[#CFE3DD]" />
          <div className="absolute left-1/2 top-1/2 flex h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-green text-white shadow-[0_14px_40px_rgba(0,116,90,.3)]">
            <b className="font-display text-[clamp(20px,4vw,30px)]">زكاتك</b><span className="text-[11px] text-green-mint md:text-[13px]">ثمانية أبواب</span>
          </div>
          {RING.map((r, i) => {
            const a = (i / 8) * 2 * Math.PI - Math.PI / 2, x = 50 + 42 * Math.cos(a), y = 50 + 42 * Math.sin(a), on = i === cat;
            return (
              <button key={r[0]} type="button" onClick={() => setCat(i)} style={{ left: `${x}%`, top: `${y}%` }}
                className={cn("absolute grid aspect-square w-[22%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full p-1.5 font-display text-[clamp(12px,2.6vw,18px)] leading-tight",
                  on ? "bg-pink text-white shadow-[0_10px_26px_rgba(199,100,166,.35)]" : r[2] ? "border-2 border-green bg-white text-green" : "border border-ivory-line bg-white")}>
                {r[0]}
              </button>
            );
          })}
        </div>
        <div className="flex flex-col gap-4">
          <span className="font-bold text-pink">مصارف الزكاة</span>
          <h2 className="text-[clamp(34px,4vw,48px)] font-bold leading-[1.1]">ثمانية أبواب.. لا تاسع لها</h2>
          <p className="font-display text-xl leading-[1.9] text-green">﴿إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِي الرِّقَابِ وَالْغَارِمِينَ وَفِي سَبِيلِ اللَّهِ وَابْنِ السَّبِيلِ﴾ <span className="font-sans text-[13px] text-ink-mute">التوبة · 60</span></p>
          <div className="flex flex-col gap-2 rounded-[22px] border-r-4 border-pink bg-white p-6">
            <b className="font-display text-[28px]">{RING[cat][0]}</b>
            <span className="leading-[1.8] text-ink-body">{RING[cat][1]}</span>
            {RING[cat][2] && <span className="text-[13px] font-bold text-pink-deep">● من مصارف عمل الوقف</span>}
          </div>
        </div>
      </section>

      <section className="container mt-20 md:mt-[110px]">
        <div className="grid grid-cols-1 items-center gap-8 rounded-[36px] bg-green-mint p-6 md:p-[52px] lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <div className="flex flex-col gap-3.5">
            <span className="font-bold text-green">ذكّرني بحولي</span>
            <h2 className="text-[clamp(32px,3.8vw,46px)] font-bold leading-[1.08]">لا تنسَ موعد زكاتك.. نحن نتذكره عنك</h2>
            <p className="text-[17px] leading-[1.8] text-ink-body">اختر الشهر الهجري الذي تُخرج فيه زكاتك كل عام، ونرسل لك تذكيرًا قبله بأسبوع، ومعه حاسبتك محفوظة.</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); if (contact.trim()) setReminded(true); }} className="flex flex-col gap-4 rounded-[28px] bg-white p-5 md:p-7">
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {MONTHS.map((m, i) => <button key={m} type="button" onClick={() => setMonth(i)} className={cn("h-11 rounded-xl text-sm", i === month ? "bg-green font-bold text-white" : "border border-ivory-line bg-white")}>{m}</button>)}
            </div>
            <div className="flex gap-2">
              {["واتساب", "البريد"].map((c, i) => <button key={c} type="button" onClick={() => setChan(i)} className={cn("h-10 rounded-full px-5 text-sm", i === chan ? "bg-navy text-white" : "border border-field bg-white")}>{c}</button>)}
            </div>
            <div className="flex gap-2.5">
              <input aria-label="رقمك أو بريدك" type={chan ? "email" : "tel"} value={contact} onChange={(e) => setContact(e.target.value)} placeholder={chan ? "بريدك الإلكتروني" : "رقم واتساب"} className="field h-[54px] min-w-0 flex-1" />
              <button className="h-[54px] rounded-2xl bg-navy px-6 font-bold text-white">ذكّرني</button>
            </div>
            <span className="text-sm text-green">{reminded ? `✓ سجّلنا تذكيرك: كل عام قبل ${MONTHS[month]} بأسبوع.` : `سنذكّرك كل عام قبل ${MONTHS[month]} بأسبوع.`}</span>
          </form>
        </div>
      </section>

      <section id="ask" className="container mt-20 scroll-mt-24 md:mt-[110px]">
        <div className="relative grid grid-cols-1 gap-10 overflow-hidden rounded-[36px] bg-navy p-6 text-white md:grid-cols-[1fr_260px] md:p-14">
          <svg aria-hidden viewBox="0 0 400 400" className="pointer-events-none absolute -left-24 -top-24 h-[400px] w-[400px] opacity-20"><circle cx="200" cy="200" r="160" fill="none" stroke="#C764A6" strokeWidth="2" /><circle cx="200" cy="200" r="110" fill="none" stroke="#E3D3A0" strokeWidth="2" /></svg>
          <div className="relative flex flex-col gap-6">
            <div className="flex gap-2">{Array.from({ length: 7 }, (_, i) => <span key={i} className={cn("h-1.5 rounded-full transition-all", i === step ? "w-[42px] bg-pink" : i < step ? "w-[18px] bg-gold-soft" : "w-[18px] bg-white/20")} />)}</div>
            {asking ? (
              <>
                <span className="font-bold text-gold-soft">سؤال {step + 1} من 6</span>
                <h2 className="text-[clamp(34px,4.4vw,52px)] font-bold leading-[1.1]">{QUESTIONS[step][0]}</h2>
                <p className="max-w-[620px] text-[17px] leading-[1.7] text-navy-soft">{QUESTIONS[step][1]}</p>
                <div className="flex max-w-[620px] items-center gap-3">
                  <input type="number" min={0} aria-label={QUESTIONS[step][0]} value={vals[step]} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => e.key === "Enter" && setStep(step + 1)} className="h-[72px] min-w-0 flex-1 rounded-[20px] px-6 font-display text-[34px] font-extrabold text-ink outline-none" />
                  <span className="font-display text-3xl text-navy-soft">$</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <button type="button" onClick={() => setStep(step + 1)} className="h-14 rounded-full bg-white px-9 text-[17px] font-bold text-ink">التالي ←</button>
                  <button type="button" onClick={() => { setVal("0"); setStep(step + 1); }} className="h-14 rounded-full border border-[#3d6470] px-6 text-green-mint">لا أملك هذا</button>
                  {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="h-14 px-4 text-[15px] text-navy-mute">رجوع</button>}
                </div>
              </>
            ) : (
              <>
                <span className="font-bold text-gold-soft">{net >= NISAB_USD ? "✓ بلغ مالك النصاب" : "مالك لم يبلغ النصاب، ولا زكاة عليك هذا العام"}</span>
                <h2 className="text-[clamp(30px,3.4vw,40px)] font-bold leading-[1.15]">زكاتك هذا العام</h2>
                <b className="font-display text-[clamp(72px,10vw,120px)] leading-[.9]">{fmt(z)}</b>
                <div className="flex flex-wrap gap-x-6 gap-y-1 text-[15px] text-navy-soft"><span>تملك {fmt(sumA)}</span><span>عليك {fmt(sumD)}</span><span>الصافي {fmt(net)}</span></div>
                <div className="flex flex-wrap gap-2.5">
                  <a href="#give" onClick={() => setPay(String(Math.round(z)))} className="grid h-14 place-items-center rounded-full bg-pink px-8 text-[17px] font-bold">وزّعها الآن ←</a>
                  <button type="button" onClick={() => setStep(0)} className="h-14 rounded-full border border-[#3d6470] px-5 text-green-mint">أعد الحساب</button>
                </div>
              </>
            )}
          </div>
          <div className="relative flex flex-row items-center gap-4 md:flex-col md:gap-3">
            <span className="hidden text-sm text-navy-soft md:block">مالك مقابل النصاب</span>
            <div className="relative h-[120px] w-16 shrink-0 overflow-hidden rounded-[60px] border border-white/15 bg-white/10 md:h-[340px] md:w-[120px]">
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-green to-green-mid transition-[height] duration-500" style={{ height: `${Math.min(100, (net / NISAB_USD) * 65)}%` }} />
              <div className="absolute inset-x-0 top-[35%] border-t-2 border-dashed border-gold-soft" />
            </div>
            <span className="text-[13px] text-gold-soft md:text-center">— خط النصاب<br /><span className="text-navy-mute">85 غ ذهب · {fmt(NISAB_USD)}<br />(قيمة تجريبية)</span></span>
          </div>
        </div>
      </section>

      <section className="container mt-20 grid grid-cols-1 gap-5 md:mt-[110px] lg:grid-cols-2">
        <div className="flex flex-col gap-4 rounded-[28px] bg-white p-6 md:p-[34px]">
          <h2 className="text-4xl font-bold">أسئلة الناس</h2>
          <Faq items={FAQ} />
        </div>
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-3 rounded-[28px] bg-pink p-6 text-white md:p-[34px]">
            <h2 className="text-4xl font-bold">سؤالك ليس هنا؟</h2>
            <p className="leading-[1.8]">ذهب للزينة، أسهم، مال مشترك.. اكتب لنا ويجيبك فريقنا.</p>
            <a href={ORG.whatsappLink} className="self-start rounded-full bg-white px-6 py-3.5 font-bold text-pink-deep">واتساب · <span dir="ltr">{ORG.whatsapp}</span></a>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[["زكاة الفطر", "قبل صلاة العيد", "/project/zakat-palestine"], ["الكفارات", "اليمين والفدية", "/projects?cat=الإغاثة"], ["تطهير المال", "الفوائد البنكية", "/projects"]].map((x) => (
              <Link key={x[0]} href={x[2]} className="rounded-[20px] bg-white p-[18px]"><b className="font-display text-xl">{x[0]}</b><div className="text-[13px] text-ink-mute">{x[1]}</div></Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
