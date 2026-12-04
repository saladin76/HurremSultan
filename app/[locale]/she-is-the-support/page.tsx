import { buildManagedPageMetadata } from "@/lib/content-editor/page-seo";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { getCategoryPageByTemplate } from "@/lib/minbar/category-page";
import { getArticle } from "@/lib/minbar/posts";
import { slugFor } from "@/lib/minbar/routes";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import SheIsTheSupportPage, { type HerArticleSlugs } from "@/components/site/she-is-the-support/SheIsTheSupportPage";
import type { Persona } from "@/components/site/she-is-the-support/Personas";

interface Props {
  params: Promise<{ locale: string }>;
}

/** The page's own namespaces, on top of the shell bundle. */
const NAMESPACES = ["sitePages"] as const;

/** Blog posts the "women who made an impact" cards link to, when they are published. */
const BLOG_SLUGS = { fatima: "fatima-al-fihri", rahmah: "rahmah-el-yunusiyah" } as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sitePages.sheIsTheSupport" });
  return buildManagedPageMetadata("sheIsTheSupport", locale, {
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: `/${slugFor("sheIsTheSupport", locale)}`,
  });
}

/**
 * #هي_السند, built from the approved design (see `components/site/she-is-the-support`).
 *
 * The four personas are the first four campaigns of the category bound to this page
 * (dashboard: category → "site page" = sheIsTheSupport); each persona's label and short
 * line are that category's info cards, by position.
 */
export default async function SheIsTheSupport({ params }: Props) {
  const { locale } = await params;
  const [category, fatima, rahmah] = await Promise.all([
    getCategoryPageByTemplate("sheIsTheSupport", locale),
    getArticle(BLOG_SLUGS.fatima, locale),
    getArticle(BLOG_SLUGS.rahmah, locale),
  ]);

  const personas: Persona[] = (category?.projects ?? []).slice(0, 4).map((project, i) => {
    const card = category?.cards[i];
    return {
      project,
      label: card?.title.trim() || project.title,
      short: card?.body.trim() || project.regionLabel || "",
    };
  });
  const articles: HerArticleSlugs = { fatima: fatima?.slug ?? null, rahmah: rahmah?.slug ?? null };

  return (
    <MinbarMessages locale={locale} namespaces={NAMESPACES}>
      <SheIsTheSupportPage locale={locale} personas={personas} articles={articles} />
    </MinbarMessages>
  );
}
