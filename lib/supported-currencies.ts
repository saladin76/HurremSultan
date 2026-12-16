/**
 * Canonical list of display / donation currencies (same set as the public currency selector,
 * excluding the pseudo "DEFAULT" option which only applies to cookie UX).
 *
 * Exactly the twelve currencies of the approved demo (checklist 30), in its order.
 */
export type SupportedCurrencyOption = {
  code: string;
  symbol: string;
  name: string;
};

export const SUPPORTED_CURRENCY_OPTIONS = [
  { code: "TRY", symbol: "₺", name: "Turkish Lira" },
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "SAR", symbol: "ر.س", name: "Saudi Riyal" },
  { code: "QAR", symbol: "ر.ق", name: "Qatari Riyal" },
  { code: "AED", symbol: "د.إ", name: "UAE Dirham" },
  { code: "OMR", symbol: "ر.ع.", name: "Omani Rial" },
  { code: "JOD", symbol: "د.أ", name: "Jordanian Dinar" },
  { code: "KWD", symbol: "د.ك", name: "Kuwaiti Dinar" },
  { code: "EGP", symbol: "ج.م", name: "Egyptian Pound" },
  { code: "MAD", symbol: "د.م.", name: "Moroccan Dirham" },
] as const satisfies readonly SupportedCurrencyOption[];

/**
 * Currencies the site used to offer. No longer selectable, but old donations,
 * receipts and reports recorded in them must still print with their symbol.
 */
export const RETIRED_CURRENCY_OPTIONS = [
  { code: "CAD", symbol: "C$", name: "Canadian Dollar" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar" },
  { code: "BHD", symbol: "ب.د", name: "Bahraini Dinar" },
] as const satisfies readonly SupportedCurrencyOption[];

/** For admin selects (campaign suggested amounts / share prices, etc.) */
export const SUPPORTED_CURRENCY_CODES: readonly string[] = SUPPORTED_CURRENCY_OPTIONS.map(
  (o) => o.code
);
