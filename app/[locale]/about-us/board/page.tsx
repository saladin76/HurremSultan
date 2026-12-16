import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import { slugFor } from "@/lib/minbar/routes";
import BoardPage from "@/components/site/board/BoardPage";

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Board" });
  return buildPageMetadata(locale, { title: t("title"), description: t("lead"), path: `/${slugFor("about", locale)}/board` });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  return <BoardPage locale={locale} />;
}
