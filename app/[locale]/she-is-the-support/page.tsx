import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArabicOnly } from "@/components/site/arabic-only";
import { HiSanadPage } from "@/components/pages/hisanad";

export const metadata: Metadata = { title: "#هي_السند — حملة نساء الإحسان", description: "النازحة، والمعيلة، والعروس، وأم الأيتام: أربعة مشاريع قائمة. اختر قصتها وكن سندها." };

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return <ArabicOnly><HiSanadPage /></ArabicOnly>;
}
