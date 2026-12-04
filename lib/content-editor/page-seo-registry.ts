import { slugFor, type MinbarRoute } from "../minbar/routes";
export const MANAGED_SEO_PAGES = [
  {
    "key": "home",
    "label": "الصفحة الرئيسية",
    "route": null,
    "namespace": "homepage",
    "titleKeys": [],
    "descriptionKey": "",
    "seoTitle": "seo.title"
  },
  {
    "key": "blog",
    "label": "المدونة",
    "route": "blog",
    "namespace": "cart",
    "titleKeys": [],
    "descriptionKey": "",
    "seoTitle": "seo.blog.title"
  },
  {
    "key": "bankAccounts",
    "label": "الحسابات البنكية",
    "route": "bankAccounts",
    "namespace": "sitePages.bank",
    "titleKeys": [
      "metaTitle"
    ],
    "descriptionKey": "metaDescription",
    "seoTitle": "t(\"metaTitle\")"
  },
  {
    "key": "legacyCampaigns",
    "label": "قائمة المشاريع السابقة",
    "route": null,
    "namespace": "cart",
    "titleKeys": [],
    "descriptionKey": "",
    "seoTitle": "seo.campaigns.title"
  },
  {
    "key": "volunteer",
    "label": "التطوع",
    "route": "volunteer",
    "namespace": "volunteer",
    "titleKeys": [
      "heroTitle"
    ],
    "descriptionKey": "heroSubtitle",
    "seoTitle": "t(\"heroTitle\")"
  },
  {
    "key": "zakatCalculator",
    "label": "حاسبة الزكاة",
    "route": "zakatCalculator",
    "namespace": "zakat",
    "titleKeys": [
      "calcTitle"
    ],
    "descriptionKey": "calcLead",
    "seoTitle": "t(\"calcTitle\")"
  },
  {
    "key": "partner",
    "label": "الشراكة",
    "route": "partner",
    "namespace": "partner",
    "titleKeys": [
      "heroTitle"
    ],
    "descriptionKey": "metaDescription",
    "seoTitle": "t(\"heroTitle\")"
  },
  {
    "key": "terms",
    "label": "الشروط",
    "route": "terms",
    "namespace": "legal",
    "titleKeys": [
      "termsTitle"
    ],
    "descriptionKey": "termsUsageP",
    "seoTitle": "t(\"termsTitle\")"
  },
  {
    "key": "accessibility",
    "label": "إمكانية الوصول",
    "route": "accessibility",
    "namespace": "legal",
    "titleKeys": [
      "a11yTitle"
    ],
    "descriptionKey": "a11yCommitP",
    "seoTitle": "t(\"a11yTitle\")"
  },
  {
    "key": "recurring",
    "label": "التبرع المتكرر",
    "route": "recurring",
    "namespace": "recurring",
    "titleKeys": [
      "title1",
      "title2"
    ],
    "descriptionKey": "lead",
    "seoTitle": "`${t(\"title1\")} ${t(\"title2\")}`"
  },
  {
    "key": "cookies",
    "label": "ملفات الارتباط",
    "route": "cookies",
    "namespace": "legal",
    "titleKeys": [
      "cookiesTitle"
    ],
    "descriptionKey": "cwWhatP",
    "seoTitle": "t(\"cookiesTitle\")"
  },
  {
    "key": "news",
    "label": "الأخبار",
    "route": "news",
    "namespace": "common",
    "titleKeys": [
      "newsTitle"
    ],
    "descriptionKey": "newsLead",
    "seoTitle": "t(\"newsTitle\")"
  },
  {
    "key": "projects",
    "label": "المشاريع",
    "route": "projects",
    "namespace": "cart",
    "titleKeys": [],
    "descriptionKey": "",
    "seoTitle": "seo.campaigns.title"
  },
  {
    "key": "waqf",
    "label": "الأوقاف",
    "route": "waqf",
    "namespace": "sitePages.waqf",
    "titleKeys": [
      "metaTitle"
    ],
    "descriptionKey": "metaDescription",
    "seoTitle": "t(\"metaTitle\")"
  },
  {
    "key": "contact",
    "label": "التواصل",
    "route": "contact",
    "namespace": "sitePages.contact",
    "titleKeys": [
      "metaTitle"
    ],
    "descriptionKey": "metaDescription",
    "seoTitle": "t(\"metaTitle\")"
  },
  {
    "key": "qurbani",
    "label": "الأضاحي",
    "route": "qurbani",
    "namespace": "sitePages.qurbani",
    "titleKeys": [
      "metaTitle"
    ],
    "descriptionKey": "metaDescription",
    "seoTitle": "t(\"metaTitle\")"
  },
  {
    "key": "sheIsTheSupport",
    "label": "حملة #هي_السند",
    "route": "sheIsTheSupport",
    "namespace": "sitePages.sheIsTheSupport",
    "titleKeys": [
      "metaTitle"
    ],
    "descriptionKey": "metaDescription",
    "seoTitle": "t(\"metaTitle\")"
  },
  {
    "key": "getInvolved",
    "label": "ما يمكنك فعله",
    "route": "getInvolved",
    "namespace": "sitePages.getInvolved",
    "titleKeys": [
      "metaTitle"
    ],
    "descriptionKey": "metaDescription",
    "seoTitle": "t(\"metaTitle\")"
  },
  {
    "key": "about",
    "label": "من نحن",
    "route": "about",
    "namespace": "sitePages.about",
    "titleKeys": [
      "metaTitle"
    ],
    "descriptionKey": "metaDescription",
    "seoTitle": "t(\"metaTitle\")"
  },
  {
    "key": "privacy",
    "label": "الخصوصية",
    "route": "privacy",
    "namespace": "legal",
    "titleKeys": [
      "privacyTitle"
    ],
    "descriptionKey": "privCollectP",
    "seoTitle": "t(\"privacyTitle\")"
  },
  {
    "key": "donationPolicy",
    "label": "سياسة التبرع",
    "route": "donationPolicy",
    "namespace": "legal",
    "titleKeys": [
      "donationTitle"
    ],
    "descriptionKey": "donTracksP",
    "seoTitle": "t(\"donationTitle\")"
  }
] as const;
export function managedSeoPage(key: string) { return MANAGED_SEO_PAGES.find((page) => page.key === key); }
export function managedPagePath(key: string, locale: string) {
  const page = managedSeoPage(key);
  if (!page) return "";
  if (key === "legacyCampaigns") return "/campaigns";
  if (key === "home") return "";
  return "/" + slugFor(page.route as MinbarRoute, locale);
}
export const PAGE_SEO_FIELDS = [
  ["metaTitle", "عنوان البحث"], ["metaDescription", "وصف البحث"], ["seoKeyword", "العبارة الرئيسية المستهدفة"],
  ["ogTitle", "عنوان المشاركة"], ["ogDescription", "وصف المشاركة"], ["ogImage", "صورة المشاركة"], ["imageAlt", "وصف الصورة"],
] as const;
export type PageSeoValues = Record<string, string>;
export type PageSeoLocales = Record<string, PageSeoValues>;
