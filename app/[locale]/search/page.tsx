import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { ArabicOnly } from "@/components/site/arabic-only";
import { SearchPage } from "@/components/pages/search";

export const metadata: Metadata = { title: "البحث", robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return <ArabicOnly><Suspense><SearchPage /></Suspense></ArabicOnly>;
}
