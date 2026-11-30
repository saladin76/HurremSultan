import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArabicOnly } from "@/components/site/arabic-only";
import { VolunteerForm } from "@/components/pages/volunteer-form";
import { ORG } from "@/lib/data/site";

export const metadata: Metadata = { title: "ما يمكنك فعله", description: "تبرّع، تطوّع، كوني سفيرة لحملة #هي_السند، أو أهدِ عطاءً باسم من تحب." };

export default async function InvolvedPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const door = "flex min-h-[220px] flex-col gap-2.5 rounded-[26px] p-7";
  return (
    <ArabicOnly>
      <section className="container pt-9 md:pt-16">
        <span className="font-bold text-pink">ما يمكنك فعله</span>
        <h1 className="mt-3 text-[clamp(44px,6vw,80px)] font-extrabold leading-none">لكلٍّ منّا<br /><span className="text-green">بابٌ إلى الخير</span></h1>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link href="/projects" className={`${door} bg-green text-white`}><b className="font-display text-[40px] leading-none">تبرّع</b><span className="leading-[1.7] opacity-90">صدقة، زكاة، وقف، أو كفالة.</span><span className="mt-auto font-bold">المشاريع ←</span></Link>
          <a href="#volunteer" className={`${door} bg-white`}><b className="font-display text-[40px] leading-none text-blue">تطوّع</b><span className="leading-[1.7] text-ink-body">بوقتك ومهارتك، في الميدان أو من بيتك.</span><span className="mt-auto font-bold text-blue">قدّم طلبك ←</span></a>
          <Link href="/she-is-the-support#ambassador" className={`${door} bg-pink-blush`}><b className="font-display text-[40px] leading-none text-pink">كوني سفيرة</b><span className="leading-[1.7] text-pink-ink">صفحة باسمك لحملة #هي_السند.</span><span className="mt-auto font-bold text-pink-deep">ابدئي ←</span></Link>
          <Link href="/gift" className={`${door} bg-gold-cream`}><b className="font-display text-[40px] leading-none text-gold-ink">أهدِ عطاءً</b><span className="leading-[1.7] text-[#6b5510]">تبرّع باسم من تحب، وتصله بطاقة.</span><span className="mt-auto font-bold text-gold-ink">صمّم البطاقة ←</span></Link>
        </div>
      </section>

      <section id="volunteer" className="section container scroll-mt-24">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="flex flex-col gap-3.5 lg:sticky lg:top-24">
            <span className="font-bold text-blue">التطوع</span>
            <h2 className="text-[clamp(34px,4.4vw,54px)] font-bold leading-[1.05]">وقتك أيضًا<br />صدقة</h2>
            <p className="text-[17px] leading-[1.85] text-ink-body">اختر المجال الذي يناسبك، وأخبرنا كيف تحب أن تشارك: متطوعًا فاعلًا في الأنشطة، أو ممثلًا للوقف في مدينتك.</p>
            <div className="rounded-[20px] bg-blue-soft p-[18px] leading-[1.7]">يمكنك إرفاق صحيفة السوابق وإثبات السكن (اختياري) بصيغة JPG أو PNG أو PDF حتى 1 ميغابايت.</div>
          </div>
          <VolunteerForm />
        </div>
      </section>

      <section className="section container">
        <div className="grid grid-cols-1 items-center gap-7 rounded-[32px] bg-navy p-[clamp(22px,4vw,48px)] text-white lg:grid-cols-[1fr_1.2fr]">
          <div><span className="font-bold text-gold-soft">ابقَ على اطلاع</span><h2 className="mt-1.5 text-[clamp(30px,3.6vw,44px)] font-bold">أخبار الميدان، حيث تكون</h2><p className="mt-2 leading-[1.8] text-navy-soft">قنوات للأخبار والتقارير، ورسالة واحدة حين يصل عطاؤك.</p></div>
          <div className="grid grid-cols-2 gap-2.5">
            {[["واتساب", "قناة الوقف", ORG.whatsappLink], ["تيليجرام", "التقارير أولًا بأول", "https://t.me/"], ["إنستغرام", "صور وقصص", "https://instagram.com/"], ["يوتيوب", "تقارير الأثر", "https://youtube.com/"]].map((c) => (
              <a key={c[0]} href={c[2]} target="_blank" rel="noreferrer" className="rounded-[18px] border border-white/15 bg-white/[.08] p-4 hover:bg-white/15"><b className="font-display text-xl">{c[0]}</b><div className="text-xs text-navy-mute">{c[1]}</div></a>
            ))}
          </div>
        </div>
      </section>
    </ArabicOnly>
  );
}
