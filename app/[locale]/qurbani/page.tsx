import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArabicOnly } from "@/components/site/arabic-only";
import { QurbaniPage } from "@/components/pages/qurbani";

export const metadata: Metadata = { title: "الأضاحي", description: "وكّلنا بأضحيتك: سهم بقرة يجمع حتى سبعة أسماء، أو شاة كاملة، في البلد الذي تختاره." };

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return <ArabicOnly><QurbaniPage /></ArabicOnly>;
}
