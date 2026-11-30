import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArabicOnly } from "@/components/site/arabic-only";
import { NewsTabs } from "@/components/pages/news-tabs";
import { StayInformed } from "@/components/site/stay-informed";

export const metadata: Metadata = { title: "أنشطتنا", description: "أخبار الميدان، والمدونة، وتقارير الأثر من وقف حُرّم سلطان." };

export default async function NewsPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ tab?: string }> }) {
  setRequestLocale((await params).locale);
  const tab = { news: 0, blog: 1, reports: 2 }[(await searchParams).tab ?? "news"] ?? 0;
  return (
    <ArabicOnly>
      <section className="container pt-9 md:pt-16">
        <span className="font-bold text-pink">أنشطتنا</span>
        <h1 className="mt-3 text-[clamp(44px,6vw,80px)] font-extrabold leading-none">من الميدان<span className="text-green">.. إليك</span></h1>
        <NewsTabs initial={tab} />
      </section>
      <StayInformed />
    </ArabicOnly>
  );
}
