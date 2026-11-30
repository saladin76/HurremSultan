import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArabicOnly } from "@/components/site/arabic-only";
import { GivingDoors } from "@/components/site/doors";
import { ProjectsBrowser } from "@/components/pages/projects-browser";

export const metadata: Metadata = { title: "مشاريعنا" };

export default async function ProjectsPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ q?: string; cat?: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const sp = await searchParams;
  return (
    <ArabicOnly>
      <section className="container pt-9 md:pt-16">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="font-bold text-pink">مشاريعنا</span>
            <h1 className="mt-3 text-[clamp(44px,6vw,80px)] font-extrabold leading-none">أين تحب أن<br /><span className="text-green">يصل عطاؤك؟</span></h1>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/zakat" className="rounded-full border border-ivory-line bg-white px-5 py-3 font-bold">الزكاة ←</Link>
            <Link href="/waqf" className="rounded-full border border-ivory-line bg-white px-5 py-3 font-bold">الأوقاف ←</Link>
          </div>
        </div>
        <ProjectsBrowser initialQuery={sp.q} initialCat={sp.cat} />
      </section>
      <GivingDoors />
    </ArabicOnly>
  );
}
