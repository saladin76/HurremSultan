import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArabicOnly } from "@/components/site/arabic-only";
import { Checkout } from "@/components/pages/checkout";

export const metadata: Metadata = { title: "سلّة العطاء", robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return <ArabicOnly><Checkout /></ArabicOnly>;
}
