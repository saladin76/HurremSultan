import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { BANKS_LOCALE } from "@/lib/locales";
import { Link } from "@/i18n/navigation";
import { ArabicOnly } from "@/components/site/arabic-only";
import { BankList } from "@/components/pages/bank-list";
import { ORG } from "@/lib/data/site";

export const metadata: Metadata = { title: "حساباتنا البنكية", description: "حسابات وقف حُرّم سلطان الرسمية بالليرة التركية والدولار واليورو." };

export default async function BanksPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== BANKS_LOCALE) notFound();
  setRequestLocale(locale);
  return (
    <ArabicOnly>
      <section className="container pt-9 md:pt-16">
        <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-2">
          <div><span className="font-bold text-pink">حساباتنا البنكية</span><h1 className="mt-3 text-[clamp(42px,5.6vw,76px)] font-extrabold leading-none">حوّل عطاءك<br /><span className="text-green">مباشرة</span></h1></div>
          <p className="text-[17px] leading-[1.85] text-ink-body">كل الحسابات باسم <b dir="ltr">{ORG.accountHolder}</b>. بعد التحويل أرسل صورة الإيصال على واتساب، واكتب في الوصف نوع التبرع (زكاة، صدقة، وقف) واسم المشروع.</p>
        </div>
        <BankList />
      </section>
      <section className="section container">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="flex flex-col gap-2 rounded-[26px] bg-green-mint p-[26px]"><b className="font-display text-[26px] text-green">١. حوّل</b><span className="leading-[1.8] text-ink-body">اختر الحساب بعملتك، وانسخ رقم IBAN.</span></div>
          <div className="flex flex-col gap-2 rounded-[26px] bg-green-mint p-[26px]"><b className="font-display text-[26px] text-green">٢. اكتب النية</b><span className="leading-[1.8] text-ink-body">في وصف التحويل: زكاة / صدقة / وقف + اسم المشروع.</span></div>
          <div className="flex flex-col gap-2 rounded-[26px] bg-green-mint p-[26px]"><b className="font-display text-[26px] text-green">٣. أرسل الإيصال</b><span className="leading-[1.8] text-ink-body">على واتساب، ويصلك إيصال الوقف الرسمي.</span><a href={ORG.whatsappLink} dir="ltr" className="self-start rounded-full bg-green px-5 py-2.5 font-bold text-white">{ORG.whatsapp}</a></div>
        </div>
        <p className="mt-4 text-[13px] text-ink-mute">تفضّل الدفع بالبطاقة؟ <Link href="/cart" className="font-bold text-green">تبرّع عبر الموقع ←</Link></p>
      </section>
    </ArabicOnly>
  );
}
