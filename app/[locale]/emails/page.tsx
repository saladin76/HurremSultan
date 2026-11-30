import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArabicOnly } from "@/components/site/arabic-only";
import { EmailPreviews } from "@/components/pages/email-previews";

export const metadata: Metadata = { title: "قوالب البريد التلقائي", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return <ArabicOnly><EmailPreviews /></ArabicOnly>;
}
