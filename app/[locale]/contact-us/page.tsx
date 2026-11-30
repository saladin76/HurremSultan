import type { Metadata } from "next";
import { BANKS_LOCALE } from "@/lib/locales";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArabicOnly } from "@/components/site/arabic-only";
import { ContactForm } from "@/components/pages/contact-form";
import { ORG } from "@/lib/data/site";

export const metadata: Metadata = { title: "تواصل معنا", description: "واتساب، هاتف، بريد، وعنوان وقف حُرّم سلطان في الفاتح، إسطنبول." };

const MAPS = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Topkapı Mah. Pazar Tekkesi Sk. No:17 Fatih İstanbul");

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const ch = "flex flex-col gap-1.5 rounded-[22px] bg-white p-5";
  return (
    <ArabicOnly>
      <section className="container pt-9 md:pt-16">
        <span className="font-bold text-pink">تواصل معنا</span>
        <h1 className="mt-3 text-[clamp(42px,5.6vw,76px)] font-extrabold leading-none">نسمعك<span className="text-green">.. ونجيبك</span></h1>
        <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          <a href={ORG.whatsappLink} className="flex flex-col gap-1.5 rounded-[22px] bg-green p-5 text-white"><b className="font-display text-2xl">واتساب</b><span dir="ltr" className="self-start text-lg">{ORG.whatsapp}</span><span className="text-[13px] opacity-85">الأسرع للأسئلة والإيصالات</span></a>
          <a href="tel:+902125251953" className={ch}><b className="font-display text-2xl">الهاتف</b><span dir="ltr" className="self-start text-lg">{ORG.phone}</span><span className="text-[13px] text-ink-mute">في أوقات الدوام الرسمي</span></a>
          <a href={`mailto:${ORG.email}`} className={ch}><b className="font-display text-2xl">البريد</b><span className="text-[17px]">{ORG.email}</span><span className="text-[13px] text-ink-mute">للشراكات والتقارير</span></a>
          <div className={ch}><b className="font-display text-2xl">العنوان</b><span className="text-[15px] leading-[1.7]">Topkapı Mah. Pazar Tekkesi Sk. No:17<br />34093 الفاتح / إسطنبول</span></div>
        </div>
      </section>

      <section className="section container">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.2fr_1fr]">
          <ContactForm />
          <div className="flex flex-col gap-3.5">
            <div className="relative min-h-[260px] flex-1 overflow-hidden rounded-[28px] bg-green-mint">
              <svg aria-hidden viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
                <path d="M-20 80 C 80 60, 160 140, 420 100" fill="none" stroke="#fff" strokeWidth="14" />
                <path d="M120 -20 C 140 80, 100 200, 160 320" fill="none" stroke="#fff" strokeWidth="10" />
                <path d="M-20 220 C 120 200, 260 260, 420 210" fill="none" stroke="#fff" strokeWidth="8" />
                <path d="M300 -20 C 280 100, 320 200, 290 320" fill="none" stroke="#CFE3DD" strokeWidth="6" />
              </svg>
              <div className="absolute left-1/2 top-[46%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5">
                <span className="whitespace-nowrap rounded-[14px] bg-white px-3 py-2 text-sm font-bold shadow-card">وقف حُرّم سلطان · الفاتح</span>
                <svg width="34" height="34" viewBox="0 0 24 24" fill="#C764A6" aria-hidden><path d="M12 22s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12z" /><circle cx="12" cy="10" r="2.6" fill="#fff" /></svg>
              </div>
              <a href={MAPS} target="_blank" rel="noreferrer" className="absolute bottom-3.5 right-3.5 rounded-full bg-navy px-[18px] py-2.5 text-sm font-bold text-white">افتح في الخرائط</a>
            </div>
            <div className="flex flex-wrap items-center gap-2 rounded-[22px] bg-white p-[18px]">
              <span className="me-auto text-sm text-ink-mute">تابعنا</span>
              {["X", "فيسبوك", "إنستغرام", "يوتيوب"].map((s) => <span key={s} className="rounded-full bg-ivory px-3.5 py-2 text-sm">{s}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <h2 className="mb-[18px] text-[clamp(28px,3.4vw,40px)] font-bold">قبل أن تكتب</h2>
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
          <div className="rounded-[20px] bg-white p-5"><b className="font-display text-xl">أين إيصالي؟</b><p className="mt-1.5 text-[15px] leading-[1.7] text-ink-body">يصلك فورًا بالبريد، وتجده في <Link href="/account" className="font-bold text-green">حسابك</Link>.</p></div>
          <div className="rounded-[20px] bg-white p-5"><b className="font-display text-xl">حوّلت بنكيًا</b><p className="mt-1.5 text-[15px] leading-[1.7] text-ink-body">أرسل صورة التحويل على واتساب.{locale === BANKS_LOCALE && <> <Link href="/bank-accounts" className="font-bold text-green">الحسابات</Link></>}</p></div>
          <div className="rounded-[20px] bg-white p-5"><b className="font-display text-xl">سؤال عن الزكاة</b><p className="mt-1.5 text-[15px] leading-[1.7] text-ink-body">اقرأ <Link href="/zakat" className="font-bold text-green">أسئلة الزكاة</Link> أو راسلنا.</p></div>
        </div>
      </section>
    </ArabicOnly>
  );
}
