import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArabicOnly } from "@/components/site/arabic-only";
import { GiftPage } from "@/components/pages/gift";

export const metadata: Metadata = { title: "أهدِ عطاءً", description: "تبرّع باسم من تحب في مناسبته، وتصله بطاقة باسمه." };

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return <ArabicOnly><GiftPage /></ArabicOnly>;
}
