import type { Metadata } from "next";
import { headers } from "next/headers";
import { setRequestLocale } from "next-intl/server";
import { ArabicOnly } from "@/components/site/arabic-only";
import { Checkout } from "@/components/pages/checkout";

export const metadata: Metadata = { title: "سلّة العطاء", robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  // Visitor country from the edge (Vercel). Stage 1 of Turkish-card detection, with the +90 phone check.
  const country = (await headers()).get("x-vercel-ip-country") ?? "";
  return <ArabicOnly><Checkout country={country} /></ArabicOnly>;
}
