import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArabicOnly } from "@/components/site/arabic-only";
import { Receipt } from "@/components/pages/documents";

export const metadata: Metadata = { title: "إيصال تبرع", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ locale: string; ref: string }> }) {
  const { locale, ref } = await params;
  setRequestLocale(locale);
  return <ArabicOnly><Receipt refId={decodeURIComponent(ref)} /></ArabicOnly>;
}
