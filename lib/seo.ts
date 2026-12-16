import { institutionalTitle } from "./institutional-title";
import { pickLocaleSlug } from "./slug";
import { clipSeoDescription } from "@/lib/seo-description";
import type { Metadata } from "next";
import { SUPPORTED_LOCALES, isValidLocale, type SupportedLocale } from "@/lib/locales";
import { SITE_CONFIG, siteName, siteOrigin, siteSeoCopy } from "./site-config";

/* The bare domain is the one the site is served, signed in (NEXTAUTH_URL) and
   tested on; `www` 301s to it (next.config.ts). Canonicals and hreflang name
   the bare domain. The default comes from lib/site-config.ts. */
export const SITE_URL = siteOrigin();

/**
 * Only the production deployment is meant to be found. Preview and
 * development deployments say noindex three ways  the `X-Robots-Tag` header
 * in `next.config.ts`, `app/robots.ts`, and the root layout's metadata  and
 * all three key off this.
 *
 * On Vercel, `VERCEL_ENV` tells production from previews. Off Vercel a
 * production build is production, unless `SITE_INDEXING=off` says otherwise
 * (a staging server).
 */
export const isProductionDeployment = (): boolean => {
  if (process.env.SITE_INDEXING === "off") return false;
  if (process.env.VERCEL) return process.env.VERCEL_ENV === "production";
  return process.env.NODE_ENV === "production";
};

/** Vercel Analytics / Speed Insights only exist on Vercel; elsewhere their scripts 404. */
export const isVercelDeployment = (): boolean => Boolean(process.env.VERCEL);
export const SITE_NAME = siteName("ar");
export const OG_IMAGE = `${SITE_URL}${SITE_CONFIG.logo.ogImage}`;

// Locales derive from the single source of truth (`lib/locales.ts`).
export const LOCALES = SUPPORTED_LOCALES;
export type Locale = SupportedLocale;

/** OpenGraph locale codes. A locale missing here falls back to `en_US`. */
const OG_LOCALES: Record<string, string> = {
  ar: "ar_SA", en: "en_US", fr: "fr_FR", tr: "tr_TR", id: "id_ID", pt: "pt_BR", es: "es_ES", de: "de_DE", ur: "ur_PK",
};

export const OG_LOCALE_MAP: Record<Locale, string> = Object.fromEntries(
  LOCALES.map((locale) => [locale, OG_LOCALES[locale] ?? "en_US"])
) as Record<Locale, string>;

type LocaleSEO = {
  siteName: string;
  title: string;
  description: string;
  keywords: string[];
  titleTemplate: string;
  campaigns: { title: string; description: string };
  about: { title: string; description: string };
  contact: { title: string; description: string };
  blog: { title: string; description: string };
};

function buildLocaleSeo(locale: string): LocaleSEO {
  const name = siteName(locale);
  const copy = siteSeoCopy(locale);
  const page = (label: string) => ({ title: `${label} | ${name}`, description: copy.description });
  return {
    siteName: name,
    title: copy.title,
    description: copy.description,
    keywords: [...copy.keywords],
    titleTemplate: `%s | ${name}`,
    campaigns: page(copy.pages.campaigns),
    about: page(copy.pages.about),
    contact: page(copy.pages.contact),
    blog: page(copy.pages.blog),
  };
}

/**
 * Institutional SEO for every public locale, built from the one site config
 * (`lib/site-config.ts` → `seo`, `name`). Locales without their own copy there
 * fall back to English.
 */
export const LOCALE_SEO: Record<Locale, LocaleSEO> = Object.fromEntries(
  LOCALES.map((locale) => [locale, buildLocaleSeo(locale)])
) as Record<Locale, LocaleSEO>;

/**
 * Canonical paths never include a language prefix or tracking parameters.
 * Guard even if a caller accidentally supplies /en/blog or /ar?utm_*.
 */
function normalizePublicSeoPath(path: string): string {
  const clean = `/${path.replace(/^\/+/, "")}`.split(/[?#]/, 1)[0].replace(/\/+$/, "");
  const localePrefix = new RegExp(`^/(?:${LOCALES.join("|")})(?=/|$)`);
  return clean.replace(localePrefix, "") || "";
}

/** Build hreflang alternates for a given path (e.g. "/campaigns") */
export function buildHreflang(path: string, currentLocale: string) {
  const normalizedPath = normalizePublicSeoPath(path);
  const canonicalLocale: Locale = isValidLocale(currentLocale) ? currentLocale : "ar";
  const languages: Record<string, string> = {};
  for (const locale of LOCALES) {
    languages[locale] = `${SITE_URL}/${locale}${normalizedPath}`;
  }
  languages["x-default"] = `${SITE_URL}/ar${normalizedPath}`;
  return {
    canonical: `${SITE_URL}/${canonicalLocale}${normalizedPath}`,
    languages,
  };
}

/**
 * Build hreflang/canonical alternates for a slug-routed entity (campaign, post,
 * category) where each locale may have its OWN translation slug.
 *
 * Each locale's URL uses its own per-locale slug when present, falling back to
 * the entity's base slug, then to `fallback` (typically the entity id).
 *
 * Example: an AR campaign with slug "زكاة-القدس" and an EN translation slug
 * "pay-your-zakat-at-al-quds" yields:
 *   hreflang="ar" → /ar/campaign/زكاة-القدس
 *   hreflang="en" → /en/campaign/pay-your-zakat-at-al-quds
 *
 * Without this, Google sees the same slug under every hreflang and may drop
 * the per-locale variants from the index.
 */
export function buildLocalizedAlternates(args: {
  /** URL prefix without trailing slash, e.g. "/campaign", "/blog", "/category" */
  basePath: string;
  /** Default-locale (Arabic) slug from the entity row */
  baseSlug?: string | null;
  /** Per-locale translation rows; only `locale` and optional `slug` are used */
  translations?: Array<{ locale: string; slug?: string | null }> | null;
  /** Used when neither a translation slug nor base slug is set (typically the entity id) */
  fallback: string;
  /** Locale of the page we're rendering  drives `canonical` */
  currentLocale: string;
  /** Emit hreflang only for locales with genuinely equivalent localized content. */
  availableLocales?: string[];
}): { canonical: string; languages: Record<string, string> } {
  const { basePath, baseSlug, translations, fallback, currentLocale, availableLocales } = args;
  // Keep canonical and hreflang on the very same slug as the public page.
  // Missing locale slugs follow the existing English-then-Arabic fallback.
  const url = (loc: string): string =>
    `${SITE_URL}/${loc}${normalizePublicSeoPath(basePath)}/${encodeURIComponent(pickLocaleSlug(baseSlug, translations, loc) || fallback)}`;

  const allowed = availableLocales
    ? LOCALES.filter((locale) => availableLocales.includes(locale))
    : LOCALES;
  const languages: Record<string, string> = {};
  for (const locale of allowed) languages[locale] = url(locale);
  const fallbackLocale = allowed.includes("ar") ? "ar" : allowed[0];
  if (fallbackLocale) languages["x-default"] = url(fallbackLocale);
  const canonicalLocale = allowed.includes(currentLocale as Locale)
    ? currentLocale
    : fallbackLocale || currentLocale;
  return { canonical: url(canonicalLocale), languages };
}

export { clipSeoDescription } from "@/lib/seo-description";

export function buildPageMetadata(
  locale: string,
  overrides: {
    title: string;
    description: string;
    path: string;
    image?: string;
    imageAlt?: string;
    keywords?: string[];
    type?: "website" | "article";
    alternates?: { canonical: string; languages: Record<string, string> };
    robots?: Metadata["robots"];
  }
): Metadata {
  const seo = LOCALE_SEO[locale as Locale] ?? LOCALE_SEO.en;
  const title = institutionalTitle(overrides.title, seo.siteName);
  const image = overrides.image ?? OG_IMAGE;
  const alternates = overrides.alternates ?? buildHreflang(overrides.path, locale);
  /* Clipped here, once, for every page that goes through this funnel  pages pass
     their full copy and no longer each carry a hand-written `.slice(0, 165)`. */
  const description = clipSeoDescription(overrides.description, locale);

  return {
    title: { absolute: title },
    description,
    keywords: overrides.keywords ?? seo.keywords,
    alternates,
    ...(overrides.robots ? { robots: overrides.robots } : {}),
    openGraph: {
      title,
      description,
      url: alternates.canonical,
      siteName: seo.siteName,
      locale: OG_LOCALE_MAP[locale as Locale] ?? "en_US",
      alternateLocale: LOCALES.filter((candidate) => candidate !== locale && Boolean(alternates.languages?.[candidate])).map(
        (candidate) => OG_LOCALE_MAP[candidate],
      ),
      type: overrides.type ?? "website",
      images: [{ url: image, width: 1200, height: 630, alt: overrides.imageAlt || overrides.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
