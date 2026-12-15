import crypto from "crypto";
import { ziraatChargeFor } from "./donations/charge-currency";

/**
 * Ziraat Bankası virtual POS: Nestpay (EST / Asseco) in 3D Pay mode.
 *
 * Not to be confused with PayFor (`lib/payfor.ts`), which is Ziraat *Katılım*.
 * This rail stays off until its env values are set (`ziraatConfig()` returns
 * null), and an admin can only nominate it as the main gateway once they are.
 *
 * The flow mirrors PayFor's:
 *   1. `POST /api/ziraat/3dpay/initiate` signs a form (hash "ver3") and the
 *      browser posts it, plus the card fields, straight to the bank.
 *   2. The bank runs 3-D Secure and the authorisation itself (3D Pay), then
 *      posts the result to `okUrl` or `failUrl`, both
 *      `/api/ziraat/3dpay/callback`.
 *   3. The callback verifies the bank's `HASH` over every field it posted, the
 *      order id and the amount, and only then marks the donation paid.
 *
 * Field names follow the Nestpay 3D Pay integration guide. If the bank's
 * documentation for this merchant differs, the only place to change is the
 * field map in `ziraatFormFields` / `ziraatCardFields` and the reads in
 * `ziraatResult`.
 */

export type ZiraatConfig = {
  clientId: string;
  storeKey: string;
  /** est3Dgate URL: test `https://entegrasyon.asseco-see.com.tr/fim/est3Dgate`, live from the bank. */
  gatewayUrl: string;
  /** Currencies the merchant account accepts, e.g. ["TRY"] or ["TRY","USD","EUR"]. Anything else is charged in TRY. */
  currencies: string[];
  /** API user for the order-status / refund API (`/fim/api`). Optional for charging. */
  apiUser: string | null;
  apiPassword: string | null;
  apiUrl: string | null;
};

const trimmed = (value: string | undefined) => (value ?? "").trim();

/** The rail's settings, or null while any value needed to charge is missing. */
export function ziraatConfig(env: Record<string, string | undefined> = process.env): ZiraatConfig | null {
  const clientId = trimmed(env.ZIRAAT_CLIENT_ID);
  const storeKey = trimmed(env.ZIRAAT_STORE_KEY);
  const gatewayUrl = trimmed(env.ZIRAAT_3D_URL);
  if (!clientId || !storeKey || !gatewayUrl) return null;
  try {
    if (new URL(gatewayUrl).protocol !== "https:") return null;
  } catch {
    return null;
  }
  const currencies = trimmed(env.ZIRAAT_CURRENCIES || "TRY")
    .split(/[\s,]+/)
    .map((c) => c.toUpperCase())
    .filter((c) => c in ZIRAAT_CURRENCY_CODES);
  return {
    clientId,
    storeKey,
    gatewayUrl,
    currencies: currencies.length ? currencies : ["TRY"],
    apiUser: trimmed(env.ZIRAAT_API_USER) || null,
    apiPassword: trimmed(env.ZIRAAT_API_PASSWORD) || null,
    apiUrl: trimmed(env.ZIRAAT_API_URL) || null,
  };
}

export function isZiraatConfigured(env: Record<string, string | undefined> = process.env): boolean {
  return ziraatConfig(env) !== null;
}

/** ISO 4217 numeric codes Nestpay expects in `currency`. */
export const ZIRAAT_CURRENCY_CODES: Record<string, string> = {
  TRY: "949",
  USD: "840",
  EUR: "978",
  GBP: "826",
};

/**
 * Which currency to charge: the donor's own when the merchant account takes
 * it, otherwise TRY (the amount is converted by the caller).
 */
/** Lira stays lira, euro stays euro, the rest in dollars; a Turkish card in lira (lib/donations/charge-currency.ts). */
export function ziraatChargeCurrency(donationCurrency: string, accepted: readonly string[], turkishCard = false): string {
  return ziraatChargeFor(donationCurrency, accepted, turkishCard);
}

export function formatZiraatAmount(amount: number): string {
  const n = Number(amount);
  if (!Number.isFinite(n) || n <= 0) return "0.00";
  return n.toFixed(2);
}

export function ziraatLang(locale?: string): "tr" | "en" {
  return String(locale || "").toLowerCase() === "tr" ? "tr" : "en";
}

/** Nestpay ver3 escaping: backslash first, then the pipe separator. */
function escapeHashValue(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/\|/g, "\\|");
}

/**
 * PHP's natcasesort order, which the bank's own hash code uses: lower-cased
 * byte order, with runs of digits compared as numbers. Not locale collation.
 */
export function naturalCaseCompare(a: string, b: string): number {
  const x = a.toLowerCase().match(/\d+|\D+/g) ?? [];
  const y = b.toLowerCase().match(/\d+|\D+/g) ?? [];
  for (let i = 0; i < Math.min(x.length, y.length); i++) {
    const p = x[i], q = y[i];
    if (/^\d/.test(p) && /^\d/.test(q)) {
      const d = Number(p) - Number(q);
      if (d) return d;
    } else if (p !== q) return p < q ? -1 : 1;
  }
  return x.length - y.length;
}

/**
 * Nestpay hash "ver3": every parameter except `hash` and `encoding`, sorted by
 * name (case-insensitive, natural order), values escaped and joined with `|`,
 * then the escaped store key; SHA-512, base64.
 */
export function ziraatHash(params: Record<string, unknown>, storeKey: string): string {
  const keys = Object.keys(params)
    .filter((key) => !["hash", "encoding"].includes(key.toLowerCase()))
    .sort(naturalCaseCompare);
  const plain = [...keys.map((key) => escapeHashValue(String(params[key] ?? ""))), escapeHashValue(storeKey)].join("|");
  return crypto.createHash("sha512").update(plain, "utf8").digest("base64");
}

/** True only when the callback's `HASH` matches our ver3 hash over everything the bank posted. */
export function verifyZiraatResponse(response: Record<string, unknown>, storeKey: string | undefined): boolean {
  const provided = String(response.HASH ?? response.hash ?? "");
  if (!provided || !storeKey) return false;
  const matches = (fields: Record<string, unknown>) => {
    const a = Buffer.from(provided);
    const b = Buffer.from(ziraatHash(fields, storeKey));
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  };
  if (matches(response)) return true;
  // Some Nestpay versions post a `countdown` field they leave out of the hash.
  // Either form needs the store key, so accepting both opens nothing.
  const withoutCountdown = Object.fromEntries(Object.entries(response).filter(([key]) => key.toLowerCase() !== "countdown"));
  return Object.keys(withoutCountdown).length !== Object.keys(response).length && matches(withoutCountdown);
}

/** The signed fields the browser posts to the bank (card fields are added by the browser, unsigned). */
export function ziraatFormFields(input: {
  config: Pick<ZiraatConfig, "clientId" | "storeKey">;
  orderId: string;
  amount: string;
  currency: string;
  okUrl: string;
  failUrl: string;
  locale?: string;
  rnd: string;
}): Record<string, string> {
  const fields: Record<string, string> = {
    clientid: input.config.clientId,
    storetype: "3d_pay",
    hashAlgorithm: "ver3",
    islemtipi: "Auth",
    amount: input.amount,
    currency: ZIRAAT_CURRENCY_CODES[input.currency] ?? ZIRAAT_CURRENCY_CODES.TRY,
    oid: input.orderId,
    okUrl: input.okUrl,
    failUrl: input.failUrl,
    lang: ziraatLang(input.locale),
    rnd: input.rnd,
    taksit: "",
  };
  fields.hash = ziraatHash(fields, input.config.storeKey);
  return fields;
}

export { ziraatCardFields } from "./ziraat-card";

/** mdStatus values that mean 3-D Secure passed (full or attempted); anything else never reached a charge. */
const SECURE_MD_STATUS = new Set(["1", "2", "3", "4"]);

export type ZiraatResult = {
  orderId: string;
  amount: string;
  approved: boolean;
  procReturnCode: string;
  mdStatus: string;
  authCode: string;
  hostRefNum: string;
  transId: string;
  errorMessage: string;
};

/** Reads the bank's callback. `approved` still requires `verifyZiraatResponse`. */
export function ziraatResult(raw: Record<string, unknown>): ZiraatResult {
  const field = (...keys: string[]) => {
    for (const key of keys) {
      const value = String(raw[key] ?? "").trim();
      if (value) return value;
    }
    return "";
  };
  const procReturnCode = field("ProcReturnCode");
  const mdStatus = field("mdStatus");
  const response = field("Response").toLowerCase();
  return {
    orderId: field("oid", "OrderId", "ReturnOid"),
    amount: field("amount"),
    approved: SECURE_MD_STATUS.has(mdStatus) && procReturnCode === "00" && (response === "" || response === "approved"),
    procReturnCode,
    mdStatus,
    authCode: field("AuthCode"),
    hostRefNum: field("HostRefNum"),
    transId: field("TransId"),
    errorMessage: field("ErrMsg", "mdErrorMsg", "ErrorMessage").slice(0, 300),
  };
}

/**
 * The bank's exact code for "this account does not take that currency" is not
 * known yet (checklist items 43 and 160: ask Ziraat). Until it is, the decline
 * text decides; add the code to `ZIRAAT_CURRENCY_REFUSAL_CODES` once the bank
 * gives it. The failure page offers "continue in TRY" for these.
 */
export const ZIRAAT_CURRENCY_REFUSAL_CODES = new Set<string>(
  (process.env.ZIRAAT_CURRENCY_REFUSAL_CODES ?? "").split(/[\s,]+/).filter(Boolean),
);

export function isZiraatCurrencyRefusal(result: Pick<ZiraatResult, "procReturnCode" | "errorMessage">): boolean {
  return ZIRAAT_CURRENCY_REFUSAL_CODES.has(result.procReturnCode) || /currency|döviz|para birimi/i.test(result.errorMessage);
}

const SENSITIVE_KEY = /pan|card|cv2|cvv|expdate|expiry|hash|storekey|password|xid|cavv|eci|md$/i;

/** The bank's POST body with every card-shaped or signature field masked, safe to log or store. */
export function redactZiraatResponse(raw: Record<string, unknown>): Record<string, unknown> {
  const safe: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(raw)) {
    if (!SENSITIVE_KEY.test(key)) {
      safe[key] = value;
      continue;
    }
    const text = String(value ?? "");
    safe[key] = /pan|card/i.test(key) && text.length > 4 ? `***${text.slice(-4)}` : "***";
  }
  return safe;
}

export function mergeZiraatProviderRaw(existing: unknown, response: Record<string, unknown>): Record<string, unknown> {
  const base = typeof existing === "object" && existing ? (existing as Record<string, unknown>) : {};
  return { ...base, ziraatResponse: redactZiraatResponse(response) };
}
