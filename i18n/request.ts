import {getRequestConfig} from 'next-intl/server';
import { routing } from "./routing.config";
import { mergeTree } from "@/lib/site-pages/tree";
import { siteTextOverrides } from "@/lib/site-pages/service";

export default getRequestConfig(async ({requestLocale}) => {
  // This typically corresponds to the `[locale]` segment.
  let locale = await requestLocale;

  // Ensure that a valid locale is used
  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }

  const messages = (await import(`./messages/${locale}.json`)).default;
  // Page copy edited at /dashboard/site-pages replaces the matching `sitePages` strings.
  const overrides = await siteTextOverrides(locale);
  if (!Object.keys(overrides).length) return { locale, messages };
  return {
    locale,
    messages: { ...messages, sitePages: mergeTree(messages.sitePages, overrides) },
  };
});
