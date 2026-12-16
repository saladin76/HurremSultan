import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import StartFundraiserPage from "@/components/site/fundraisers/StartFundraiserPage";

interface Props {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ project?: string | string[] }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Fundraiser" });
  return { title: t("startTitle"), robots: { index: false, follow: false } };
}

export default async function Page({ params, searchParams }: Props) {
  const { locale } = await params;
  const raw = (await searchParams).project;
  return <StartFundraiserPage locale={locale} projectSlug={Array.isArray(raw) ? raw[0] : raw} />;
}
