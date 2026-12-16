import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import FundraiserPage, { loadFundraiser } from "@/components/site/fundraisers/FundraiserPage";

interface Props { params: Promise<{ locale: string; code: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, code } = await params;
  const t = await getTranslations({ locale, namespace: "Fundraiser" });
  const data = await loadFundraiser(code, locale).catch(() => null);
  if (!data) return { robots: { index: false, follow: false } };
  const title = data.page.title || t("pageTitle", { name: data.page.displayName, project: data.project.title });
  // A donor's own page: shareable, but not something search engines should list.
  return buildPageMetadata(locale, { title, description: data.page.message || data.project.text.slice(0, 160), path: `/f/${data.page.code}`, image: data.project.image ?? undefined, robots: { index: false, follow: true } });
}

export default async function Page({ params }: Props) {
  const { locale, code } = await params;
  return <FundraiserPage locale={locale} code={code} />;
}
