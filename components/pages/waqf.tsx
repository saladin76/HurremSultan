"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Link, useRouter } from "@/i18n/navigation";
import { useCart } from "@/lib/store/cart";
import { IMG, NISA } from "@/lib/data/images";
import { Faq } from "@/components/ui/accordion";
import { cn, formatMoney } from "@/lib/utils";

const PRICE = 50;
const NODES = [
  { y: "1552", l: "تكية خاصكي سلطان · القدس", h: "وقفٌ يُطعم القدس منذ خمسة قرون", d: "أنشأت حُرّم سلطان، زوجة السلطان سليمان القانوني، تكيةً لإطعام الفقراء قرب باب المجلس في المسجد الأقصى، وحبست عليها أراضي يُنفق من ريعها. وما زالت تقدّم الطعام لأهل القدس حتى اليوم.", c: "#C9A227" },
  { y: "2022", l: "وقف حُرّم سلطان · إسطنبول", h: "الاسم يعود.. والروح نفسها", d: "سُجّل وقفنا لدى المديرية العامة للأوقاف في تركيا (رقم السجل 7071، الجريدة الرسمية 16.10.2022)، ليكمل ما بدأته صاحبة الاسم: عطاءٌ يبقى.", c: "#00745A" },
  { y: "اليوم", l: "أنتَ.. وأنتِ", h: "دورك في السلسلة", d: "سهمٌ واحد يكفي لتكون جزءًا من وقفٍ يعيش بعدك: بئر، مسجد، مصحف، مائدة، أو مقعد علم.", c: "#C764A6" },
  { y: "∞", l: "أجرٌ لا ينقطع", h: "إلى ما شاء الله", d: "«إذا مات الإنسان انقطع عنه عمله إلا من ثلاثة: إلا من صدقة جارية، أو علم يُنتفع به، أو ولد صالح يدعو له» رواه مسلم.", c: "#215292" },
];
const POS = [[92, 46], [64, 62], [36, 34], [8, 52]];
const ICONS: Record<string, string> = {
  water: "M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z",
  mosque: "M4 21V11a8 8 0 0 1 16 0v10M2 21h20M12 3v2M9 21v-5a3 3 0 0 1 6 0v5",
  book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 5v16M8 7h7",
  bowl: "M3 11h18a9 9 0 0 1-18 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4",
  edu: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5",
};
const TYPES = [["سُقيا", "بئر ماء", "water", "سُقيا الماء"], ["بيت لله", "مسجد", "mosque", "بيتٍ لله"], ["مصحف", "قرآن يُتلى", "book", "مصاحف تُتلى"], ["مائدة", "إطعام", "bowl", "مائدة إطعام"], ["علم", "تعليم", "edu", "مقعد علم"]];
const SHARES = [1, 2, 5, 10];
const WHO = ["عنّي", "عن والديّ", "عن روح", "إهداء"];
const MEMBERS = ["م", "س", "ف", "ن", "ر", "ه", "ع", "", "", "", "", ""];
const LEDGER = [
  ["01", "بئر ارتوازية بالطاقة الشمسية.. السادسة", IMG.water, "أفريقيا", "قيد الجمع", 40],
  ["02", "توزيع المصاحف.. أنِر القلوب", IMG.mosque, "عدة دول", "قيد الجمع", 82],
  ["03", "مجمّع مسجد ومدرسة وبئر", IMG.wells, "توغو", "قيد الجمع", 0],
  ["04", "آبار أفريقيا (1–5)", IMG.wells, "أفريقيا", "يعمل", 100],
  ["05", "مائدة الوقف", IMG.food, "يُحدَّد", "قيد الإعداد", 0],
] as const;
const FAQ = [
  { q: "هل يمكنني الوقف عن والديّ أو عن روح متوفى؟", a: "نعم، اختر «عن والديّ» أو «عن روح» واكتب الاسم، ويظهر على لوحتك." },
  { q: "هل يمكنني أن أوقف كل شهر؟", a: "نعم. اختر «مع تذكير شهري» فنذكّرك كل شهر لتضيف سهمًا جديدًا إن شئت. لا يُخصم شيء من بطاقتك تلقائيًا، وتستطيع إيقاف التذكير متى شئت." },
  { q: "هل تُخرج الزكاة وقفًا؟", a: "الأصل أن تُصرف الزكاة لمستحقيها لا أن تُحبس. لزكاتك استخدم صفحة الزكاة." },
  { q: "متى يبدأ التنفيذ؟", a: "عند اكتمال أسهم المشروع أو وفق خطته المعلنة. وننشر تقارير دورية عن أعمال الوقف." },
];
const shareWord = (k: number) => (k === 1 ? "سهم" : k === 2 ? "سهمان" : k <= 10 ? `${k} أسهم` : `${k} سهمًا`);

export function WaqfPage() {
  const router = useRouter();
  const add = useCart((s) => s.add);
  const [node, setNode] = useState(2);
  const [t, setT] = useState(3);
  const [f, setF] = useState(0);
  const [s, setS] = useState(1);
  const [w, setW] = useState(1);
  const [name, setName] = useState("");
  // Hijri date is formatted on the client only: server and browser ICU data can differ (hydration mismatch).
  const [hijri, setHijri] = useState("");
  useEffect(() => { setHijri(new Intl.DateTimeFormat("ar-SA-u-ca-islamic", { day: "numeric", month: "long", year: "numeric" }).format(new Date())); }, []);
  const n = SHARES[s], total = n * PRICE, remind = f === 1;
  const nm = name || "الاسم";
  const who = [`عن ${nm}`, `عن والدَي ${nm}`, `عن روح ${nm}`, `هديةً إلى ${nm}`][w];
  const cur = NODES[node];

  const submit = () => {
    add({ slug: `waqf-${TYPES[t][2]}`, title: `وقف ${TYPES[t][3]} · ${shareWord(n)}`, img: [IMG.water, IMG.mosque, IMG.mosque, IMG.food, IMG.mosque][t], amount: total, remind, kind: "وقف", giftTo: name ? who : undefined });
    router.push("/cart");
  };

  return (
    <>
      <section className="container pt-10 md:pt-[76px]">
        <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-[1.2fr_1fr] md:gap-12">
          <h1 className="text-[clamp(56px,8vw,92px)] font-extrabold leading-[.95]">الوقف<br /><span className="text-green">لا يشيخ</span></h1>
          <p className="text-[clamp(17px,1.6vw,20px)] leading-[1.8] text-ink-body">صدقةٌ يبقى أصلها ويجري نفعها، فيُكتب أجرها لصاحبها ما دام الناس ينتفعون بها. هكذا بدأ اسمنا قبل خمسة قرون، وهكذا يبدأ وقفك اليوم.</p>
        </div>
        {/* timeline: a curve on desktop, a vertical line on mobile */}
        <div className="relative mt-10 hidden h-[250px] md:block md:mt-14">
          <svg aria-hidden viewBox="0 0 1200 250" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <path d="M1200 150 C 1000 60, 820 220, 600 130 S 200 40, 0 120" fill="none" stroke="#00745A" strokeWidth="3" />
            <path d="M1200 160 C 1000 80, 820 240, 600 150 S 200 60, 0 140" fill="none" stroke="#C764A6" strokeOpacity=".45" strokeWidth="2" />
          </svg>
          {NODES.map((x, i) => (
            <button key={x.y} type="button" onClick={() => setNode(i)} style={{ right: `${POS[i][0]}%`, top: `${POS[i][1]}%`, borderColor: i === node ? x.c : undefined }}
              className={cn("absolute flex translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-[22px] px-[18px] py-3", i === node ? "border-2 bg-white shadow-[0_10px_30px_rgba(23,62,72,.12)]" : "border border-ivory-line bg-ivory")}>
              <b className="font-display leading-none" style={{ color: x.c, fontSize: i === node ? 52 : 34 }}>{x.y}</b>
              <span className="whitespace-nowrap text-sm text-ink-body">{x.l}</span>
            </button>
          ))}
        </div>
        <div className="relative mt-8 flex flex-col gap-3 border-r-[3px] border-green pr-5 md:hidden">
          {NODES.map((x, i) => (
            <button key={x.y} type="button" onClick={() => setNode(i)} className={cn("flex items-center gap-3 rounded-2xl px-4 py-3 text-start", i === node ? "bg-white shadow-card" : "bg-transparent")}>
              <b className="font-display text-3xl leading-none" style={{ color: x.c }}>{x.y}</b><span className="text-sm text-ink-body">{x.l}</span>
            </button>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-1 items-center gap-4 rounded-[26px] bg-white p-6 md:grid-cols-[auto_1fr_auto] md:gap-7 md:px-8 md:py-7">
          <b className="font-display text-[54px] leading-none" style={{ color: cur.c }}>{cur.y}</b>
          <div className="flex flex-col gap-1.5"><b className="font-display text-2xl">{cur.h}</b><span className="leading-[1.8] text-ink-body">{cur.d}</span></div>
          <a href="#build" className="rounded-full bg-green px-7 py-4 text-center font-bold text-white">صمّم وقفك</a>
        </div>
      </section>

      <section id="build" className="container mt-20 scroll-mt-24 md:mt-[110px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div><span className="font-bold text-pink">صمّم وقفك</span><h2 className="mt-1.5 text-[clamp(36px,4.4vw,52px)] font-bold leading-[1.05]">ثلاث خطوات..<br />ولوحةٌ تحمل نيّتك</h2></div>
          <p className="max-w-[380px] leading-[1.8] text-ink-body">في الأوقاف القديمة كانت تُنقش على كل سبيل ومسجد لوحةٌ تذكر الواقف. لوحتك تتشكّل هنا وأنت تختار.</p>
        </div>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col gap-8">
            <div>
              <div className="mb-3.5 flex items-baseline gap-2.5"><b className="font-display text-3xl text-pink">١</b><h3 className="text-[26px] font-bold">ماذا توقف؟</h3></div>
              <div className="grid grid-cols-5 gap-2 md:gap-2.5">
                {TYPES.map((x, i) => (
                  <button key={x[0]} type="button" onClick={() => setT(i)} className={cn("flex flex-col items-center gap-1.5 rounded-[20px] px-1 py-3 md:px-2 md:py-[18px]", i === t ? "bg-green text-white shadow-[0_10px_24px_rgba(0,116,90,.25)]" : "border border-ivory-line bg-white")}>
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={ICONS[x[2]]} /></svg>
                    <b className="font-display text-[16px] md:text-[19px]">{x[0]}</b>
                    <span className="hidden text-xs opacity-80 sm:block">{x[1]}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-3.5 flex items-baseline gap-2.5"><b className="font-display text-3xl text-pink">٢</b><h3 className="text-[26px] font-bold">كيف؟</h3></div>
              <div className="mb-3 grid grid-cols-2 gap-2.5">
                {[["مرة واحدة", "وقفٌ تُتمّه الآن"], ["مع تذكير شهري", "نذكّرك كل شهر، دون خصم تلقائي"]].map((x, i) => (
                  <button key={x[0]} type="button" onClick={() => setF(i)} className={cn("flex flex-col items-start gap-0.5 rounded-[18px] px-[18px] py-3.5 text-start", i === f ? "border-2 border-green bg-green-mint text-green" : "border border-ivory-line bg-white")}>
                    <b className="font-display text-[21px]">{x[0]}</b><span className="text-[13px] opacity-85">{x[1]}</span>
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {SHARES.map((k, i) => (
                  <button key={k} type="button" onClick={() => setS(i)} className={cn("h-[46px] rounded-full px-3 text-[15px] md:px-[18px]", i === s ? "bg-navy font-bold text-white" : "border border-field bg-white")}>{shareWord(k)}</button>
                ))}
                <span className="ms-auto text-sm text-ink-mute">السهم {formatMoney(PRICE, "ar")}</span>
              </div>
            </div>
            <div>
              <div className="mb-3.5 flex items-baseline gap-2.5"><b className="font-display text-3xl text-pink">٣</b><h3 className="text-[26px] font-bold">عن مَن؟</h3></div>
              <div className="mb-2.5 flex flex-wrap gap-2">
                {WHO.map((x, i) => (
                  <button key={x} type="button" onClick={() => setW(i)} className={cn("h-[42px] rounded-full px-4 text-sm", i === w ? "border-2 border-pink bg-pink-blush font-bold text-pink-deep" : "border border-ivory-line bg-white")}>{x}</button>
                ))}
              </div>
              <input aria-label="الاسم على اللوحة" placeholder="الاسم كما يُنقش على اللوحة" value={name} onChange={(e) => setName(e.target.value)} className="field h-14 text-[17px]" />
            </div>
          </div>
          <div className="flex flex-col gap-4 lg:sticky lg:top-24">
            <div className="rounded-[28px] bg-[linear-gradient(135deg,#ECE8DE,#F8F6F0_45%,#E4DCCB)] p-4 shadow-[inset_0_1px_0_#fff,0_12px_30px_rgba(23,62,72,.08)]">
              <div className="flex flex-col items-center gap-2.5 rounded-[18px] border-[1.5px] border-[#CFC6B2] px-7 py-9 text-center">
                <span className="font-display text-xl text-[#7d7462]">بسم الله الرحمن الرحيم</span>
                <div className="h-[1.5px] w-[60px] bg-gold" />
                <span className="font-display text-[22px] text-[#5e5646]">{(n === 1 ? "سهمٌ" : n === 2 ? "سهمان" : `${n} أسهم`) + " في"}</span>
                <b className="font-display text-[clamp(34px,4vw,44px)] leading-[1.1] text-green [text-shadow:0_1px_0_rgba(255,255,255,.8)]">{TYPES[t][3]}</b>
                <span className="font-display text-[22px] text-[#5e5646]">وقفٌ لله تعالى</span>
                <span className="font-display text-[30px] [text-shadow:0_1px_0_rgba(255,255,255,.8)]">{who}</span>
                <div className="h-[1.5px] w-[60px] bg-gold" />
                <span className="font-display text-lg text-[#7d7462]">تقبّل الله · {hijri}</span>
              </div>
            </div>
            <div className="flex flex-col gap-3 rounded-3xl bg-white p-[22px] shadow-card">
              <div className="flex items-baseline justify-between"><span className="text-ink-mute">الإجمالي</span><b className="font-display text-[44px] text-green">{formatMoney(total, "ar")}</b></div>
              {remind && <div className="flex justify-between gap-3 rounded-xl bg-green-mint px-3.5 py-2.5 text-sm"><span>إن أضفت مثله كل شهر، يصبح وقفك بعد عام</span><b className="shrink-0">{formatMoney(total * 12, "ar")} · {shareWord(n * 12)}</b></div>}
              <button type="button" onClick={submit} className="h-[60px] rounded-full bg-green text-lg font-bold text-white hover:bg-green-dark">أوقِف {formatMoney(total, "ar")}</button>
              <span className="text-center text-[13px] text-ink-mute">تصلك صورة اللوحة بالبريد مع شهادة الوقف</span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mt-20 overflow-hidden bg-pink-blush md:mt-[110px]">
        <div className="container grid grid-cols-1 items-center gap-12 py-14 md:grid-cols-2 md:py-20">
          <div className="relative mx-auto aspect-square w-full max-w-[440px]">
            <svg viewBox="0 0 440 440" className="absolute inset-0" role="img" aria-label="دائرة وقف مكتملة بنسبة 62%">
              <circle cx="220" cy="220" r="170" fill="none" stroke="#fff" strokeWidth="26" />
              <circle cx="220" cy="220" r="170" fill="none" stroke="#C764A6" strokeWidth="26" strokeLinecap="round" strokeDasharray="662 1068" transform="rotate(-90 220 220)" />
            </svg>
            {MEMBERS.map((c, i) => {
              const a = (i / 12) * 2 * Math.PI - Math.PI / 2, x = 50 + 38.6 * Math.cos(a), y = 50 + 38.6 * Math.sin(a);
              return <span key={i} style={{ left: `${x}%`, top: `${y}%` }} className={cn("absolute grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-display text-base font-extrabold sm:h-[46px] sm:w-[46px] sm:text-lg", c ? "border-[3px] border-pink-blush bg-pink text-white" : "border-2 border-dashed border-pink-line bg-white text-pink")}>{c || "+"}</span>;
            })}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <b className="font-display text-[clamp(44px,8vw,64px)] leading-none text-pink-deep">62%</b>
              <span className="text-[15px]">7 من 12 أوقفن</span>
              <span className="text-[13px] text-ink-mute">بئر ماء · مثال</span>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <Image src={NISA} alt="نساء الإحسان" width={80} height={80} className="h-20 w-auto self-start" />
            <span className="font-bold text-pink-deep">أوقِفن معًا · #هي_السند</span>
            <h2 className="text-[clamp(34px,4.2vw,50px)] font-bold leading-[1.05]">دائرةُ وقف.. تجمع العائلة على أصلٍ واحد</h2>
            <p className="text-[17px] leading-[1.85]">ابدئي دائرة باسم والدتك أو جدّتك، وادعي أخواتك وصديقاتك. كل واحدة تُسهم بما تستطيع، وتكتمل الدائرة بئرًا أو مصحفًا أو مائدة، ويُنقش عليه اسم من اجتمعتنّ لأجلها.</p>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/account?tab=fundraise" className="rounded-full bg-pink px-7 py-4 font-bold text-white">ابدئي دائرة وقف</Link>
              <Link href="/account?tab=fundraise" className="rounded-full border border-pink px-6 py-4 text-pink-deep">انضمي بدعوة</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container mt-20 md:mt-[110px]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div><span className="font-bold text-pink">سجلّ الأوقاف</span><h2 className="mt-1.5 text-[clamp(34px,4vw,48px)] font-bold">أوقافٌ تعمل الآن</h2></div>
        </div>
        <div className="overflow-hidden rounded-[26px] border border-ivory-line bg-white">
          <div className="hidden grid-cols-[70px_1.6fr_1fr_1fr_1.2fr] bg-ivory px-6 py-3.5 text-sm text-ink-mute md:grid"><span>رقم</span><span>الوقف</span><span>المكان</span><span>الحال</span><span>التقدّم</span></div>
          {LEDGER.map((l) => (
            <div key={l[0]} className="grid grid-cols-[48px_1fr] items-center gap-x-3 gap-y-2 border-t border-ivory-rule px-5 py-4 first:border-0 md:grid-cols-[70px_1.6fr_1fr_1fr_1.2fr] md:px-6">
              <b className="row-span-3 font-display text-[26px] text-gold md:row-span-1">{l[0]}</b>
              <span className="flex items-center gap-3"><Image src={l[2]} alt="" width={56} height={44} className="h-11 w-14 rounded-[10px] object-cover" /><b className="font-display text-[19px]">{l[1]}</b></span>
              <span className="text-ink-body">{l[3]}</span>
              <span className={cn("justify-self-start rounded-full px-3 py-1 text-[13px] font-bold", l[4] === "يعمل" ? "bg-green-mint text-green" : l[4] === "قيد الجمع" ? "bg-pink-blush text-pink-deep" : "bg-ivory-rule text-ink-mute")}>{l[4]}</span>
              <span className="col-start-2 flex items-center gap-2.5 md:col-start-auto">
                <span className="h-[7px] flex-1 rounded-full bg-ivory-rule"><span className="block h-full rounded-full" style={{ width: `${l[5]}%`, background: l[5] === 100 ? "#00745A" : "#C764A6" }} /></span>
                <span className="w-12 text-sm text-ink-mute">{l[5]}%</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="container mt-20 grid grid-cols-1 gap-8 md:mt-[110px] md:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-3.5">
          <h2 className="text-[clamp(32px,3.6vw,44px)] font-bold leading-[1.1]">قبل أن توقف</h2>
          <p className="leading-[1.8] text-ink-body">الوقف تطوّع يبقى أصله، والزكاة فريضة تُصرف كلها لمستحقيها. لإخراج زكاتك <Link href="/zakat" className="font-bold text-green">انتقل لصفحة الزكاة</Link>.</p>
        </div>
        <Faq items={FAQ} />
      </section>
    </>
  );
}
