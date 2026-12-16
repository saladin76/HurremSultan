import type { ReactNode } from "react";
import IntlProviderClient from "@/app/[locale]/IntlProviderClient";
import { SHELL_NAMESPACES, pickNamespaces } from "@/i18n/locale-messages";
import { mergeTree } from "@/lib/site-pages/tree";
import { siteTextOverrides } from "@/lib/site-pages/service";

/**
 * Provides a page with exactly the message namespaces it renders.
 *
 * `PERFORMANCE_BUDGET.md` requires "Locale الحالية × Namespaces الصفحة فقط" 
 * the current locale crossed with the page's own namespaces, not the whole
 * catalog. The layout carries the shell bundle for the header, footer and
 * quick-donation widget; each ported page wraps its content in this and names
 * what it needs.
 *
 * The provider nested here replaces the context for its subtree rather than
 * extending it, so the shell namespaces are included again  that is ~14KB, set
 * against the ~115KB saved by not shipping every namespace to every page.
 *
 * @example
 *   <MinbarMessages locale={locale} namespaces={["homepage", "achievements", "quran"]}>
 *     <ZakatPage />
 *   </MinbarMessages>
 *
 * `sitePages` carries the copy admins edit at `/dashboard/site-pages`: their
 * strings are laid over the message files here, as in `i18n/request.ts`.
 */
export default async function MinbarMessages({
  locale,
  namespaces,
  children,
}: {
  locale: string;
  namespaces: readonly string[];
  children: ReactNode;
}) {
  let messages = pickNamespaces(locale, [...SHELL_NAMESPACES, ...namespaces]);
  if (messages.sitePages) {
    const overrides = await siteTextOverrides(locale);
    if (Object.keys(overrides).length) messages = { ...messages, sitePages: mergeTree(messages.sitePages, overrides) };
  }
  return (
    <IntlProviderClient locale={locale} messages={messages}>
      {children}
    </IntlProviderClient>
  );
}
