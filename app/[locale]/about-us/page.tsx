import type { Metadata } from "next";
import Image from "next/image";
import { BANKS_LOCALE } from "@/lib/locales";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArabicOnly } from "@/components/site/arabic-only";
import { Faq } from "@/components/ui/accordion";
import { IMG, NISA } from "@/lib/data/images";

export const metadata: Metadata = { title: "من نحن", description: "وقف حُرّم سلطان وقفٌ تركي يُبرز دور المرأة في العمل الإنساني، ويبني قدراتها، ويُحيي ثقافة الوقف النسائي." };

const GOALS = ["زيادة مشاركة المرأة في العمل الاجتماعي الخيري", "إعداد قيادات نسائية بارزة في العمل الإنساني وإبرازها", "بناء شراكات استراتيجية بكل أنواعها", "تنفيذ مشاريع إنسانية تقودها نساء", "إشراك المرأة في برامج المشاريع والمساعدات الاجتماعية", "نشر ثقافة الوقف النسائي"];
const RIGHTS: [string, string][] = [
  ["التواصل الشفاف", "لك أن تسأل في أي وقت عن أنشطة الوقف ومشاريعه وبنيته المالية، وتتلقى جوابًا صادقًا ودقيقًا."],
  ["أن تعرف من نحن", "لك أن تطّلع على رسالة الوقف ورؤيته ومجلس إدارته، وتعرف من يديره."],
  ["التقارير والمتابعة", "لك أن تتلقى تقارير دورية مكتوبة ومصورة عن تقدّم المشاريع التي دعمتها."],
  ["توجيه تبرعك", "لك أن تختار المشروع الذي تدعمه، ويُصرف تبرعك كاملًا في الغرض الذي اخترته دون تحويله لأي صندوق آخر."],
  ["معرفة الإجراءات", "لك أن تعرف كيف يسير العمل، والإجراءات القانونية والرسمية المتبعة، وكيف تصل المساعدات في البلدان المستهدفة."],
  ["الخصوصية وحماية البيانات", "بياناتك محمية بمعايير أمان عالية، ولا تُشارك مع طرف ثالث أو تُستخدم لغرض آخر دون إذنك الصريح."],
];
const RINGS = [["العالم", "#F7F5F0", "#5d7378"], ["المدينة", "#E3F2EF", "#18787f"], ["الحي", "#CFE8E1", "#00745A"], ["العائلة", "#F6E6F0", "#9B3F7D"], ["الأسرة", "#C764A6", "#fff"]];

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <ArabicOnly>
      <section className="relative overflow-hidden bg-pink-blush">
        <svg aria-hidden viewBox="0 0 1440 520" preserveAspectRatio="none" className="absolute inset-0 h-full w-full"><path d="M0 450 C 360 330, 760 520, 1440 380" fill="none" stroke="#C764A6" strokeOpacity=".35" strokeWidth="2.5" /><path d="M0 490 C 420 380, 900 540, 1440 420" fill="none" stroke="#009879" strokeOpacity=".3" strokeWidth="2.5" /></svg>
        <div className="container relative grid grid-cols-1 items-center gap-10 pb-12 pt-10 md:grid-cols-[1.1fr_1fr] md:pb-[72px] md:pt-20">
          <div className="flex flex-col gap-4">
            <span className="font-bold text-pink-deep">من نحن · رحمة للإنسانية</span>
            <h1 className="text-[clamp(46px,6.5vw,88px)] font-extrabold leading-[.98]">نُعيد للمرأة<br /><span className="text-pink">مكانها</span> في العطاء</h1>
            <p className="max-w-[560px] text-[clamp(16px,1.5vw,19px)] leading-[1.85] text-pink-ink">وقف حُرّم سلطان وقفٌ تركي يُبرز دور المرأة في العمل الإنساني، ويبني قدراتها، ويُحيي ثقافة الوقف النسائي التي تركتها لنا نساءٌ سبقننا بالخير.</p>
            <div className="flex flex-wrap gap-2.5">
              <a href="https://youtu.be/6S6Yjo4rDTs" target="_blank" rel="noreferrer" className="flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 font-bold text-pink-deep"><svg width="18" height="18" viewBox="0 0 24 24" fill="#C764A6" aria-hidden><path d="M7 5v14l12-7z" /></svg>من هي حُرّم سلطان؟</a>
              <Link href="/projects" className="rounded-full bg-pink px-6 py-3.5 font-bold text-white">مشاريعنا</Link>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative aspect-square w-[min(100%,440px)]">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-pink-line" />
              <div className="absolute inset-[12%] overflow-hidden rounded-full border-[10px] border-white shadow-[0_20px_50px_rgba(155,63,125,.2)]"><Image src={IMG.women} alt="" fill sizes="440px" className="object-cover" priority /></div>
              <span className="absolute bottom-[4%] right-0 flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-card"><Image src={NISA} alt="" width={44} height={44} className="h-11 w-auto" /><b className="font-display text-lg text-pink">#هي_السند</b></span>
            </div>
          </div>
        </div>
      </section>

      <section id="vision" className="section container scroll-mt-24">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="flex flex-col gap-2.5 rounded-[28px] bg-navy p-7 text-white md:p-9">
            <span className="font-bold text-gold-soft">رؤيتنا</span>
            <p className="font-display text-[clamp(30px,3.6vw,46px)] leading-[1.15]">«تعزيز دور المرأة في تنمية المجتمع، وإبرازه»</p>
            <div className="my-2.5 h-[3px] w-[60px] bg-pink" />
            <span className="font-bold text-gold-soft">رسالتنا</span>
            <p className="text-[17px] leading-[1.85] text-navy-soft">تقوية دور المرأة في الخدمة الاجتماعية، من خلال نساءٍ رائدات يكنّ قدوةً لغيرهن.</p>
          </div>
          <div className="flex flex-col gap-3.5 rounded-3xl bg-white p-6 md:p-7">
            <b className="font-display text-[26px]">قيمنا</b>
            <div className="flex flex-wrap gap-2">{["الريادة", "الشراكة", "التطوير", "الابتكار", "الجودة"].map((v) => <span key={v} className="rounded-full bg-green-mint px-4 py-2 font-bold text-green">{v}</span>)}</div>
          </div>
          <div className="flex flex-col gap-2.5 rounded-3xl bg-white p-6 md:p-7">
            <b className="font-display text-[26px]">أهدافنا</b>
            {GOALS.map((g, i) => <div key={g} className="flex items-baseline gap-3 text-[15px] leading-relaxed"><b className="min-w-[26px] font-display text-xl text-pink">0{i + 1}</b><span>{g}</span></div>)}
          </div>
        </div>
      </section>

      <section className="section container grid grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-3.5">
          <span className="font-bold text-pink">لماذا المرأة؟</span>
          <h2 className="text-[clamp(34px,4.2vw,52px)] font-bold leading-[1.08]">لأنها في قلب كل شبكةٍ اجتماعية</h2>
          <p className="text-[17px] leading-[1.85] text-ink-body">أمًّا وزوجةً وأختًا، تقف المرأة في مركز العلاقات من حولها، فترى الحاجة قبل غيرها وتعرف طريقها إليها. نستثمر هذا الموقع لنصل بالخير من البيت إلى العالم.</p>
          <div className="mt-1.5 grid grid-cols-2 gap-3">
            {[["عاطفة وتضحية", "حسٌّ إنساني صادق"], ["مبادرة ومثابرة", "التزامٌ لا يفتر"], ["ملاحظة دقيقة", "تقرأ الحاجة وتفهمها"], ["حلول مبدعة", "وإدارة أكثر من مهمة"]].map((x) => (
              <div key={x[0]} className="rounded-3xl bg-white p-[18px]"><b className="font-display text-xl">{x[0]}</b><div className="mt-1 text-[13px] text-ink-mute">{x[1]}</div></div>
            ))}
          </div>
        </div>
        <div className="flex justify-center">
          <div className="relative aspect-square w-[min(100%,480px)]">
            {RINGS.map((g, i) => (
              <div key={g[0]} className="absolute flex justify-center rounded-full border border-navy/10" style={{ inset: `${i * 10}%`, background: g[1] }}>
                <span className="font-display font-extrabold" style={{ marginTop: i === 4 ? "42%" : "3.2%", fontSize: i === 4 ? 22 : 17, color: g[2] }}>{g[0]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="grid grid-cols-1 items-center gap-6 rounded-[32px] bg-green-mint p-6 md:grid-cols-[1.3fr_1fr] md:p-12">
          <div className="flex flex-col gap-3"><span className="font-bold text-green">قدوتنا</span><h2 className="text-[clamp(30px,3.6vw,44px)] font-bold leading-[1.1]">من خديجة.. إلى حُرّم سلطان</h2><p className="leading-[1.85] text-ink-body">قدوتنا الأولى أم المؤمنين خديجة بنت خويلد رضي الله عنها، التي آزرت النبي ﷺ وبذلت مالها ونفسها في نصرة المظلومين، وتبعتها أم المؤمنين عائشة رضي الله عنها، ونساءٌ كثيرات بعدهن. ومن هذا الأثر استلهمنا اسم حُرّم سلطان وأوقافها.</p></div>
          <Link href="/waqf" className="flex items-center gap-4 rounded-3xl bg-white p-6"><b className="font-display text-[clamp(48px,6vw,72px)] leading-none text-gold">1552</b><span className="flex flex-col gap-1"><b className="font-display text-[22px]">تكية خاصكي سلطان في القدس</b><span className="text-sm text-ink-mute">وقفٌ يُطعم الفقراء منذ خمسة قرون · قصة اسمنا ←</span></span></Link>
        </div>
      </section>

      <section id="rights" className="section container scroll-mt-24">
        <h2 className="text-[clamp(32px,4vw,46px)] font-bold">حقوقك كمتبرع</h2>
        <div className="mb-6 mt-2.5 h-1 w-14 rounded bg-pink" />
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <Faq items={RIGHTS.slice(0, 3).map(([q, a], i) => ({ q: `0${i + 1} · ${q}`, a }))} />
          <Faq defaultOpen={-1} items={RIGHTS.slice(3).map(([q, a], i) => ({ q: `0${i + 4} · ${q}`, a }))} />
        </div>
      </section>

      <section className="section container grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="flex flex-col gap-2.5 rounded-3xl border-2 border-gold-soft bg-white p-6 md:p-7"><span className="text-sm font-bold text-gold-ink">التسجيل الرسمي</span><b className="font-display text-[52px] leading-none">7071</b><span className="text-[15px] leading-[1.75] text-ink-body">رقم السجل المركزي لدى المديرية العامة للأوقاف في تركيا. أُعلن في الجريدة الرسمية بتاريخ 16.10.2022، العدد 31985.</span></div>
        <div className="flex flex-col gap-2.5 rounded-3xl bg-white p-6 md:p-7"><span className="text-sm font-bold text-green">الوثائق</span><b className="font-display text-[26px]">كتالوج وقف حُرّم سلطان</b><span className="text-[15px] text-ink-body">تعريف بالوقف ومشاريعه.</span><a href="https://hurremsultanvakfi.org" target="_blank" rel="noreferrer" className="mt-auto self-start rounded-full bg-green px-5 py-2.5 font-bold text-white">عرض الكتالوج</a></div>
        <div className="flex flex-col gap-2.5 rounded-3xl bg-white p-6 md:p-7"><span className="text-sm font-bold text-blue">الشفافية</span><b className="font-display text-[26px]">حساباتنا وتقاريرنا</b><span className="text-[15px] text-ink-body">الحسابات البنكية الرسمية، وتقارير الأنشطة والأثر.</span><div className="mt-auto flex flex-wrap gap-2">{locale === BANKS_LOCALE && <Link href="/bank-accounts" className="rounded-full bg-blue-soft px-4 py-2 font-bold text-blue">الحسابات البنكية</Link>}<Link href="/news?tab=reports" className="rounded-full bg-blue-soft px-4 py-2 font-bold text-blue">التقارير</Link></div></div>
      </section>
    </ArabicOnly>
  );
}
