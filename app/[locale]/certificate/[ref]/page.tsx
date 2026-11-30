import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArabicOnly } from "@/components/site/arabic-only";
import { Certificate } from "@/components/pages/documents";

export const metadata: Metadata = { title: "شهادة تبرّع", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ locale: string; ref: string }> }) {
  const { locale, ref } = await params;
  setRequestLocale(locale);
  return <ArabicOnly><Certificate refId={decodeURIComponent(ref)} /></ArabicOnly>;
}
