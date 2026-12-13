import type { MinbarRoute } from "@/lib/minbar/routes";

/**
 * The public pages whose copy and images admins edit at `/dashboard/site-pages`.
 *
 * A page's text is the i18n namespace `sitePages.<key>` (all 8 locales). The
 * database stores only what an admin changed (`SitePageContent`), and every
 * string it does not hold falls back to the message files, so a page with no
 * row looks exactly like the design. Images are not per language: each page
 * names its image slots here, with the design's photo as the default.
 *
 * Add a page here when it is rebuilt from the design (docs/DESIGN_PORT_AUDIT.md).
 */
export type SitePageKey =
  | "about"
  | "bank"
  | "contact"
  | "search"
  | "qurbani"
  | "getInvolved"
  | "waqf"
  | "sheIsTheSupport";

export type SitePageDefinition = {
  key: SitePageKey;
  /** Dashboard label (Arabic; shown through `dt`). */
  title: string;
  /** The public route, for the preview link. */
  route: MinbarRoute;
  /** Image slot → default image (a path under `public/`). */
  images: Record<string, string>;
};

export const SITE_PAGES: readonly SitePageDefinition[] = [
  { key: "about", title: "من نحن", route: "about", images: { hero: "/site/ph-women.jpg" } },
  {
    key: "sheIsTheSupport",
    title: "#هي_السند",
    route: "sheIsTheSupport",
    images: { heroMain: "/site/ph-women.jpg", heroSecond: "/site/ph-family.jpg", heroThird: "/site/ph-sudan.jpg" },
  },
  { key: "waqf", title: "الوقف", route: "waqf", images: {} },
  { key: "qurbani", title: "الأضاحي", route: "qurbani", images: {} },
  { key: "getInvolved", title: "شارك معنا", route: "getInvolved", images: {} },
  { key: "contact", title: "تواصل معنا", route: "contact", images: {} },
  { key: "bank", title: "الحسابات البنكية", route: "bankAccounts", images: {} },
  { key: "search", title: "البحث", route: "home", images: {} },
];

/** Image slot labels for the dashboard (Arabic; shown through `dt`). */
export const SITE_PAGE_IMAGE_LABELS: Record<string, string> = {
  hero: "صورة الواجهة",
  heroMain: "الصورة الكبرى في الواجهة",
  heroSecond: "الصورة الثانية في الواجهة",
  heroThird: "الصورة الصغيرة في الواجهة",
};

/** The `SitePageContent` row that holds the site identity (contact, social, legal). */
export const SITE_IDENTITY_KEY = "identity";

export function sitePageDefinition(key: string): SitePageDefinition | null {
  return SITE_PAGES.find((page) => page.key === key) ?? null;
}

/** The public path of a page, for the dashboard's preview link. */
export function sitePagePreviewPath(page: SitePageDefinition, locale: string, slugFor: (route: MinbarRoute, locale: string) => string): string {
  if (page.key === "search") return `/${locale}/search`;
  const slug = slugFor(page.route, locale);
  return slug ? `/${locale}/${slug}` : `/${locale}`;
}
