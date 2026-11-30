/** Single source of truth for public locales. Order drives the language picker. */
export const SUPPORTED_LOCALES = ["ar", "tr", "en"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "ar";

export const LOCALE_LABELS: Record<Locale, string> = { ar: "العربية", tr: "Türkçe", en: "English" };
export const LOCALE_CURRENCY: Record<Locale, "USD" | "TRY"> = { ar: "USD", tr: "TRY", en: "USD" };

export function localeDirection(locale: string): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function isLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

/** Mock display rate until the payment gateway supplies live FX. Cart totals are kept in USD. */
/** Bank-account page is on the Turkish site only (checklist §4 item 29). */
export const BANKS_LOCALE = "tr";

export const TRY_PER_USD = 34;
