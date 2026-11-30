import { getRequestConfig } from "next-intl/server";
import type { AbstractIntlMessages } from "next-intl";
import { routing } from "./routing";
import ar from "./messages/ar.json";
import tr from "./messages/tr.json";
import en from "./messages/en.json";

type Msg = { [key: string]: string | string[] | Msg | Msg[] | unknown };

/** Arabic is the complete catalogue; any key missing in tr/en falls back to it. */
function merge(base: Msg, over: Msg): Msg {
  const out: Msg = { ...base };
  for (const [k, v] of Object.entries(over)) {
    const b = base[k];
    out[k] = v && typeof v === "object" && !Array.isArray(v) && b && typeof b === "object" && !Array.isArray(b) ? merge(b as Msg, v as Msg) : v;
  }
  return out;
}

const CATALOG: Record<string, Msg> = { ar, tr: merge(ar, tr), en: merge(ar, en) };

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;
  if (!locale || !(routing.locales as readonly string[]).includes(locale)) locale = routing.defaultLocale;
  return { locale, messages: CATALOG[locale] as AbstractIntlMessages };
});
