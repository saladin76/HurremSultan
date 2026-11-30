import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { ArabicOnly } from "@/components/site/arabic-only";
import { ZakatPage } from "@/components/pages/zakat";

export const metadata: Metadata = { title: "الزكاة — واحدٌ من أربعين", description: "احسب زكاتك في ست أسئلة، ووزّعها بين البلاد كما تحب، وخصّص جزءًا لأسرٍ تعيلها امرأة." };

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return <ArabicOnly><Suspense><ZakatPage /></Suspense></ArabicOnly>;
}
