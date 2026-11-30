import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArabicOnly } from "@/components/site/arabic-only";
import { WaqfPage } from "@/components/pages/waqf";

export const metadata: Metadata = { title: "الأوقاف — الوقف لا يشيخ", description: "صمّم وقفك في ثلاث خطوات: سقيا، مسجد، مصحف، مائدة أو علم، ولوحةٌ تحمل اسمك أو اسم من تحب." };

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return <ArabicOnly><WaqfPage /></ArabicOnly>;
}
