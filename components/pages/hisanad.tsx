"use client";

import Image from "next/image";
import { useState } from "react";
import { Link, useRouter } from "@/i18n/navigation";
import { useCart } from "@/lib/store/cart";
import { IMG, NISA } from "@/lib/data/images";
import { cn, formatMoney } from "@/lib/utils";

const fmt = (x: number) => formatMoney(x, "ar");
const WHERE = "غزة وفلسطين · اليمن · السودان · سوريا";
type Persona = { who: string; short: string; img: string; slug: string; title: string; tag?: string; desc: string; phase: string; where: string; priority?: string; raised?: number; goal?: number; goalNote?: string; zakat?: boolean; amts: [number, string][]; note: string };
const PERSONAS: Persona[] = [
  { who: "النازحة", short: "مشروع المأوى", img: IMG.tents, slug: "a-woman-a-future", title: "مشروع المأوى", desc: "خيام، ومواد إيواء وعزل، وإصلاحات أساسية للبيوت المتضررة، أو حلول إيواء مناسبة حسب البلد وخطة الميدان.", phase: "المرحلة الحالية: إيواء 50 أسرة نازحة", where: WHERE,
    amts: [[100, "بطانيات وفرش وعزل ومواد إيواء أساسية"], [275, "سهم في خيمة أو مواد عزل، مع بطانيات وفرش"], [1000, "مساهمة كبيرة في عدة عناصر لمأوى أكثر أمانًا"]], note: "هذه أسهم مساهمة، لا أسعار ثابتة لخيمة أو وحدة سكنية كاملة." },
  { who: "المعيلة", short: "مشروع سند الأسرة", img: IMG.women, slug: "a-woman-a-future", title: "مشروع سند الأسرة", desc: "سلال غذائية وملابس وبطانيات واحتياجات منزلية أساسية، بحسب تقييم احتياج كل أسرة.", phase: "المرحلة الحالية: 500 أرملة وامرأة معيلة وأسرهن", where: WHERE,
    amts: [[100, "غذاء أو ملابس أو بطانيات حسب احتياج الأسرة"], [275, "سلة مجمّعة من الغذاء والملابس والاحتياجات الأساسية لأسرة"], [1000, "دعم أوسع للاحتياجات الأولى لعدة أسر"]], note: "تُجمع التبرعات وتُوجَّه للاحتياجات ذات الأولوية المعتمدة." },
  { who: "العروس", short: "تجهيز العرائس", img: NISA, slug: "bridal-support", title: "مشروع دعم تجهيز العرائس", tag: "جهازُ فتاةٍ.. أساسُ بيتٍ جديد", desc: "جهاز منزلي كامل لفتيات مقبلات على الزواج: أدوات المطبخ والمائدة، والمفروشات والأغطية والمناشف، وأساسيات البيت من مكواة ومكنسة وسجاد.", phase: "20 عروسًا على مرحلتين، والمرحلة الحالية 10 عرائس", where: "هطاي · تركيا، بالتعاون مع ولاية هطاي", priority: "الأولوية: المتضررات من الزلزال، ثم اليتيمات، ثم ذوات الدخل المحدود", raised: 6451, goal: 18739, goalNote: "هدف المشروع كاملًا",
    amts: [[100, "مساهمة في جهاز عروس"], [200, "مساهمة في جهاز عروس"], [400, "مساهمة في جهاز عروس"], [800, "مساهمة كبيرة في جهاز عروس"]], note: "تُجمع المساهمات في صندوق المشروع لتجهيز الحزم كاملة." },
  { who: "أم الأيتام", short: "كفالة أسر الأرامل", img: IMG.family, slug: "uyghur-widows", title: "كفالة أسر أرامل الإيغور وأيتامهن", desc: "دعم نقدي لمدة عام يعين الأسرة على الطعام والسكن واحتياجات الأطفال، والأسرة تختار حاجتها الأشد، حفظًا لكرامتها.", phase: "المرحلة الأولى: 10 أسر لعام كامل · الهدف الكامل 30 أسرة", where: "الأولوية لأسر بلا معيل وفيها يتيم على الأقل", raised: 2835, goal: 27470, goalNote: "هدف المرحلة الأولى (100,000 ريال قطري)", zakat: true,
    amts: [[690, "ثلاثة أشهر من الكفالة (2,500 ر.ق)"], [1370, "ستة أشهر من الكفالة (5,000 ر.ق)"], [2750, "كفالة أسرة لعام كامل (10,000 ر.ق)"]], note: "تبدأ سنة الكفالة عند اكتمالها وبدء الصرف." },
];
const PROMISES = [["يبقى حيث اخترت", "تبرعك يبقى في المشروع الذي اخترته."], ["نتحقق قبل أن نعطي", "يُتحقق من استحقاق كل أسرة وفق معايير المشروع."], ["كرامتها أولًا", "نحمي خصوصيتها، ولا ننشر ما يمسّ كرامتها."], ["تقرير ختامي", "يصلك تقرير بما تحقق عند اكتمال كل مرحلة."]];

export function HiSanadPage() {
  const router = useRouter();
  const add = useCart((s) => s.add);
  const [ti, setTi] = useState(0);
  const [a, setA] = useState(1);
  const [other, setOther] = useState("");
  const [asZakat, setAsZakat] = useState(false);
  const cur = PERSONAS[ti];
  const ai = Math.min(a, cur.amts.length - 1);
  const v = Number(other) > 0 ? Number(other) : cur.amts[ai][0];
  const pct = cur.goal ? Math.round(((cur.raised ?? 0) / cur.goal) * 100) : 0;

  return (
    <>
      <section className="relative overflow-hidden bg-pink-blush">
        <svg aria-hidden viewBox="0 0 1440 640" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d="M0 560 C 360 430, 760 640, 1440 470" fill="none" stroke="#C764A6" strokeOpacity=".35" strokeWidth="2.5" />
          <path d="M0 600 C 420 480, 900 660, 1440 520" fill="none" stroke="#009879" strokeOpacity=".3" strokeWidth="2.5" />
        </svg>
        <div className="container relative grid grid-cols-1 items-center gap-10 pb-16 pt-10 md:pb-[88px] md:pt-[72px] lg:grid-cols-[1.05fr_1fr]">
          <div className="flex flex-col gap-5">
            <span className="flex items-center gap-2.5 font-bold text-pink-deep"><Image src={NISA} alt="" width={44} height={44} className="h-11 w-auto" />حملة نساء الإحسان · وقف حُرّم سلطان</span>
            <h1 className="text-[clamp(76px,10vw,120px)] font-extrabold leading-[.9] text-pink">هي<br /><span className="text-ink">السند</span></h1>
            <p className="font-display text-[clamp(24px,2.6vw,32px)] leading-[1.3]">حين تفقد المرأة بيتها،<br />تفقد أكثر من أربعة جدران.</p>
            <p className="max-w-[520px] text-lg leading-[1.8] text-pink-ink">نازحةٌ تبحث عن سقف، وأرملةٌ تعيل أطفالها، وعروسٌ تبدأ بيتها، وأمٌّ لأيتام. هي التي تسند بيتًا كاملًا.. فكن سندها.</p>
            <div className="flex flex-wrap gap-3">
              <a href="#who" className="rounded-full bg-pink px-8 py-4 text-[17px] font-bold text-white">قِف معها اليوم</a>
              <a href="#ambassador" className="rounded-full bg-white px-7 py-4 text-[17px] font-bold text-pink-deep">كوني سفيرة الحملة</a>
            </div>
          </div>
          <div className="relative mx-auto h-[360px] w-full max-w-[520px] md:h-[520px]">
            <div className="absolute left-[6%] top-0 aspect-square w-[66%] overflow-hidden rounded-full border-[10px] border-white shadow-[0_20px_50px_rgba(155,63,125,.25)]"><Image src={IMG.women} alt="" fill sizes="360px" className="object-cover" priority /></div>
            <div className="absolute bottom-0 right-[2%] aspect-square w-[56%] overflow-hidden rounded-full border-[10px] border-white shadow-[0_20px_50px_rgba(155,63,125,.25)]"><Image src={IMG.family} alt="" fill sizes="300px" className="object-cover" /></div>
            <div className="absolute bottom-[8%] left-0 aspect-square w-[32%] overflow-hidden rounded-full border-8 border-white shadow-[0_20px_50px_rgba(155,63,125,.2)]"><Image src={IMG.sudan} alt="" fill sizes="170px" className="object-cover object-[72%_50%]" /></div>
            <span className="absolute right-0 top-10 rounded-full bg-white px-5 py-2.5 font-display text-2xl font-bold text-pink shadow-card">#هي_السند</span>
          </div>
        </div>
      </section>

      <section id="who" className="container mt-14 scroll-mt-24 md:mt-24">
        <div className="mb-8 text-center">
          <h2 className="text-[clamp(36px,4.6vw,54px)] font-bold leading-[1.05]">لمن تكون سندًا اليوم؟</h2>
          <p className="mt-2.5 text-[17px] text-ink-body">أربع نساء، وأربعة مشاريع قائمة. اختر قصتها، ويبقى تبرعك في المشروع الذي اخترته.</p>
        </div>
        <div className="mb-5 grid grid-cols-4 gap-2 md:gap-4">
          {PERSONAS.map((p, i) => (
            <button key={p.who} type="button" onClick={() => { setTi(i); setA(1); setAsZakat(false); setOther(""); }}
              className={cn("flex flex-col items-center gap-0.5 rounded-3xl px-1 py-3 md:px-2.5 md:py-[22px]", i === ti ? "border-2 border-pink bg-pink-blush shadow-[0_12px_30px_rgba(199,100,166,.22)]" : "border border-ivory-line bg-white")}>
              <span className={cn("relative mb-1.5 block h-16 w-16 overflow-hidden rounded-full border-4 md:h-[110px] md:w-[110px]", i === ti ? "border-pink" : "border-white")}><Image src={p.img} alt="" fill sizes="110px" className="object-cover" /></span>
              <span className="font-display text-sm text-pink-deep md:text-lg">هي</span>
              <b className="text-center font-display text-lg md:-mt-1.5 leading-none md:text-3xl">{p.who}</b>
              <span className="hidden text-[13px] text-ink-mute sm:block">{p.short}</span>
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-8 rounded-[32px] bg-white p-6 md:p-9 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col gap-3.5">
            <span className="font-bold text-pink">هي {cur.who}.. وأنت سندها</span>
            <h3 className="text-[clamp(30px,3.4vw,40px)] font-bold leading-[1.1]">{cur.title}</h3>
            {cur.tag && <span className="font-display text-2xl text-green">«{cur.tag}»</span>}
            <p className="text-[17px] leading-[1.85] text-ink-body">{cur.desc}</p>
            <div className="flex flex-col gap-2 text-[15px]">
              {[cur.phase, cur.where, cur.priority].filter(Boolean).map((x) => <span key={x} className="flex gap-2.5"><b className="text-pink">●</b>{x}</span>)}
            </div>
            {cur.goal && (
              <div className="flex flex-col gap-2 rounded-[18px] bg-ivory px-[18px] py-4">
                <div className="flex justify-between text-[15px]"><span><b className="font-display text-2xl">{fmt(cur.raised ?? 0)}</b> من {fmt(cur.goal)}</span><b className="text-pink-deep">{pct}%</b></div>
                <div className="h-[9px] rounded-full bg-pink-blush"><div className="h-full rounded-full bg-pink" style={{ width: `${pct}%` }} /></div>
                <span className="text-xs text-ink-mute">{cur.goalNote}</span>
              </div>
            )}
            <Link href={`/project/${cur.slug}`} className="self-start text-sm font-bold text-green">صفحة المشروع كاملة ←</Link>
          </div>
          <div className="flex flex-col gap-3 rounded-3xl bg-[#FBF4F8] p-5 md:p-6">
            <b className="font-display text-2xl">ماذا يصنع عطاؤك؟</b>
            {cur.amts.map(([val, d], i) => (
              <button key={val} type="button" onClick={() => { setA(i); setOther(""); }} className={cn("flex items-center gap-3.5 rounded-2xl px-3.5 py-3 text-start", i === ai && !other ? "border-2 border-pink bg-white" : "border border-[#F0D9E7] bg-white/60")}>
                <b className="min-w-[84px] font-display text-[26px]">{fmt(val)}</b><span className="text-sm leading-normal">{d}</span>
              </button>
            ))}
            <input inputMode="numeric" aria-label="مبلغ آخر" placeholder="أو أي مبلغ تختاره ($)" value={other} onChange={(e) => setOther(e.target.value.replace(/\D/g, ""))} className="h-[52px] rounded-[14px] border border-pink-line bg-white px-3.5" />
            {cur.zakat && <label className="flex items-center gap-2.5 text-[15px]"><input type="checkbox" checked={asZakat} onChange={() => setAsZakat(!asZakat)} className="h-5 w-5 accent-green" />هذا من زكاتي (تقبل الكفالة الزكاة)</label>}
            <span className="text-xs text-ink-mute">{cur.note}</span>
            <button type="button" onClick={() => { add({ slug: cur.slug, title: `#هي_السند · ${cur.title}`, img: cur.img === NISA ? IMG.family : cur.img, amount: v, kind: asZakat ? "زكاة" : "#هي_السند" }); router.push("/cart"); }} className="h-[58px] rounded-full bg-pink text-lg font-bold text-white hover:bg-pink-deep">
              كن سندها · {fmt(v)}{asZakat ? " زكاةً" : ""}
            </button>
          </div>
        </div>
      </section>

      <section className="container mt-14 md:mt-24">
        <h2 className="mb-5 text-[clamp(32px,3.6vw,44px)] font-bold">عهدنا معك</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map((p, i) => (
            <div key={p[0]} className="flex flex-col gap-2 rounded-3xl bg-white p-6"><b className="font-display text-[40px] leading-none text-pink">0{i + 1}</b><b className="font-display text-[22px]">{p[0]}</b><span className="text-[15px] leading-[1.7] text-ink-body">{p[1]}</span></div>
          ))}
        </div>
      </section>

      <section className="container mt-14 md:mt-24">
        <div className="relative flex flex-col gap-7 overflow-hidden rounded-[36px] bg-navy p-6 text-white md:p-[52px]">
          <svg aria-hidden viewBox="0 0 1200 300" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-40 w-full"><path d="M0 240 C 300 120, 700 300, 1200 160" fill="none" stroke="#C764A6" strokeOpacity=".4" strokeWidth="2.5" /></svg>
          <div className="relative"><span className="font-bold text-gold-soft">نساء صنعن الأثر</span><h2 className="mt-1.5 text-[clamp(32px,3.8vw,46px)] font-bold">هي السند.. منذ قرون</h2></div>
          <div className="relative grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {[["859", "فاطمة الفهرية", "بنت بميراثها جامع القرويين في فاس، فصار منارة علم بقيت بعدها قرونًا.", "/blog/fatima-al-fihri", "اقرأ في المدونة ←"], ["1552", "حُرّم سلطان", "أوقفت تكية تُطعم فقراء القدس قرب المسجد الأقصى، وما زالت تعمل حتى اليوم.", "/waqf", "قصة وقفنا ←"], ["1923", "رحمة اليونسية", "أسست «دينية بوتري» لتعليم الفتيات في إندونيسيا، وغيّرت تعليمهن الشرعي.", "/blog/rahmah-el-yunusiyah", "اقرأ في المدونة ←"]].map((x) => (
              <Link key={x[0]} href={x[3]} className="flex flex-col gap-2.5 rounded-3xl border border-white/15 bg-white/[.07] p-6 hover:bg-white/10">
                <b className="font-display text-[56px] leading-none text-gold-soft">{x[0]}</b><b className="font-display text-2xl">{x[1]}</b>
                <span className="text-[15px] leading-[1.75] text-navy-soft">{x[2]}</span><span className="mt-auto text-sm text-pink-blush">{x[4]}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="ambassador" className="container mt-14 scroll-mt-24 md:mt-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-3.5">
            <span className="font-bold text-pink">سفيرات #هي_السند</span>
            <h2 className="text-[clamp(36px,4.2vw,50px)] font-bold leading-[1.05]">صوتك يصل حيث لا تصل يدك</h2>
            <p className="text-[17px] leading-[1.85] text-ink-body">أنشئي صفحتك في الحملة، واختاري لها مشروعًا وهدفًا، وشاركيها مع عائلتك وصديقاتك. كل تبرع عبر صفحتك يُحسب لكِ، وتتابعين أثره خطوة بخطوة.</p>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/account?tab=fundraise" className="rounded-full bg-pink px-7 py-4 font-bold text-white">أنشئي صفحتك</Link>
              <Link href="/waqf" className="rounded-full border border-pink px-6 py-4 text-pink-deep">أو ابدئي دائرة وقف</Link>
            </div>
          </div>
          <div className="flex flex-col gap-4 rounded-[28px] bg-white p-6 shadow-[0_16px_50px_rgba(23,62,72,.08)]">
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-pink font-display text-2xl font-extrabold text-white">م</span>
              <div className="flex-1"><b className="font-display text-[22px]">صفحة مريم</b><div className="text-[13px] text-ink-mute">لمشروع سند الأسرة · مثال توضيحي</div></div>
              <span className="rounded-full bg-pink-blush px-3 py-1.5 text-[13px] font-bold text-pink-deep">#هي_السند</span>
            </div>
            <p className="rounded-2xl bg-ivory p-4 text-[15px] leading-[1.75] text-ink-body">«جمعتُ هنا لأمهاتٍ يعلن بيوتهن وحدهن. سهمكِ معي يصنع فرقًا.»</p>
            <div className="flex justify-between text-sm"><span><b className="font-display text-[22px]">{formatMoney(1450, "ar")}</b> من {formatMoney(2500, "ar")}</span><span className="text-ink-mute">23 متبرعًا</span></div>
            <div className="h-2 rounded-full bg-pink-blush"><div className="h-full w-[58%] rounded-full bg-pink" /></div>
            <div className="flex gap-2"><span className="flex-1 rounded-full bg-pink py-3 text-center font-bold text-white">تبرع عبر صفحتها</span><span className="flex-1 rounded-full bg-ivory py-3 text-center">مشاركة</span></div>
          </div>
        </div>
      </section>
    </>
  );
}
