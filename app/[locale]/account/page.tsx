import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { ArabicOnly } from "@/components/site/arabic-only";
import { AccountPage } from "@/components/pages/account";

export const metadata: Metadata = { title: "حسابي", robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return <ArabicOnly><Suspense><AccountPage /></Suspense></ArabicOnly>;
}
