import { RETIRED_CURRENCY_OPTIONS, SUPPORTED_CURRENCY_OPTIONS } from "@/lib/supported-currencies";

/**
 * One currency formatter for the public site.
 *
 * `Intl.NumberFormat((locale ? `${locale}-u-nu-latn` : undefined), { style: "currency" })` gets the separators, the
 * decimal mark and the symbol's side right for every locale  but its choice
 * of symbol is CLDR's, and CLDR disambiguates: an Arabic or French visitor is
 * shown `US$` / `$US` for dollars and `UK£` / `£GB` for pounds, and a Turkish
 * riyal comes out as the bare code. On a donation button that reads as a
 * warning rather than a price. `currencyDisplay: "narrowSymbol"` helps in some
 * locales and not in Arabic, where the narrow symbol for USD is still `US$`.
 *
 * So the number is formatted by ICU and only the symbol is swapped: the
 * `currency` part of `formatToParts` is replaced with the symbol from
 * `lib/supported-currencies.ts`  the same table the currency selector shows 
 * and ICU's narrow symbol is the fallback for anything not in that table. The
 * placement, spacing and digits stay exactly as ICU laid them out for the
 * locale.
 */

const SYMBOLS: Record<string, string> = Object.fromEntries(
  [...SUPPORTED_CURRENCY_OPTIONS, ...RETIRED_CURRENCY_OPTIONS].map((c) => [c.code, c.symbol])
);

const ARABIC_SCRIPT = /[\u0600-\u06ff]/;

/**
 * The short symbol for a code  `$`, `€`, `₺`, `ر.س`  or the code itself.
 * An Arabic-script symbol (the Gulf, Egyptian and Moroccan currencies) is only
 * used on the Arabic site: inside English, French or Turkish text it reads as a
 * stray word, so those locales show the ISO code (`SAR 350`, `350 QAR`)
 * where ICU puts the symbol (checklist 33).
 */
export function currencySymbol(code: string, locale?: string): string {
  const upper = code.toUpperCase();
  const own = SYMBOLS[upper];
  if (!own) return code;
  return locale && locale !== "ar" && ARABIC_SCRIPT.test(own) ? upper : own;
}

/**
 * `Intl.NumberFormat` instances, reused. Building one is far slower than using
 * one, and every price on a page used to build its own on every render: the
 * homepage profile showed ~0.2 s of main thread in formatter construction.
 * Keys are locale × options, a handful of combinations per visit.
 */
const FORMATTERS = new Map<string, Intl.NumberFormat>();

export function cachedNumberFormat(locale: string, options: Intl.NumberFormatOptions = {}): Intl.NumberFormat {
  const key = `${locale}|${JSON.stringify(options)}`;
  let formatter = FORMATTERS.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat((locale ? `${locale}-u-nu-latn` : undefined), options);
    if (FORMATTERS.size > 200) FORMATTERS.clear();
    FORMATTERS.set(key, formatter);
  }
  return formatter;
}

export function formatMoney(
  value: number,
  currency: string,
  locale: string,
  options: Intl.NumberFormatOptions = {}
): string {
  const code = currency.toUpperCase();
  try {
    const formatter = cachedNumberFormat(locale, {
      style: "currency",
      currency: code,
      currencyDisplay: "narrowSymbol",
      maximumFractionDigits: 0,
      ...options,
    });
    const own = SYMBOLS[code] ? currencySymbol(code, locale) : undefined;
    const parts = formatter.formatToParts(value);
    return parts
      .map((part, index) => {
        if (part.type !== "currency" || !own) return part.value;
        if (own !== code) return own;
        // A code (`SAR`) needs a space where ICU set a symbol tight against the digits.
        const tightBefore = /[\d٠-٩]$/.test(parts[index - 1]?.value ?? "");
        const tightAfter = /^[\d٠-٩]/.test(parts[index + 1]?.value ?? "");
        return (tightBefore ? "\u00a0" : "") + own + (tightAfter ? "\u00a0" : "");
      })
      .join("");
  } catch {
    // An unknown currency code or an ICU gap must not take the page down. The fallback formats in
    // `en-US` rather than `locale`, because `locale` is exactly what may be wrong: a non-locale
    // string reaching here threw `RangeError: Incorrect locale information provided` from INSIDE the
    // catch, so the guard became the crash. A digit group separator in the wrong language is a far
    // smaller problem than a 500.
    return `${currencySymbol(code, locale)} ${Math.round(value).toLocaleString("en-US")}`;
  }
}
