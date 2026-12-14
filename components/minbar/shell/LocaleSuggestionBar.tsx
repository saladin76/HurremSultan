"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import { SUPPORTED_LOCALES, localeDirection } from "@/lib/locales";

const DISMISSED_KEY = "mia_locale_suggestion_dismissed";

function readCookie(name: string): string | null {
  const match = document.cookie.split("; ").find((part) => part.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : null;
}

/**
 * Checklist 26: a page opened in one language stays in it; when the visitor's
 * country suggests another (cookie `suggested_locale`, set by proxy.ts), a small
 * bar offers it, written in that language. Dismissing it is remembered.
 */
export default function LocaleSuggestionBar() {
  const locale = useLocale();
  const pathname = usePathname() ?? "/";
  const [suggestion, setSuggestion] = useState<{ code: string; text: string; action: string; dismiss: string } | null>(null);

  useEffect(() => {
    const code = readCookie("suggested_locale");
    if (!code || code === locale || !(SUPPORTED_LOCALES as readonly string[]).includes(code)) return;
    try {
      if (localStorage.getItem(DISMISSED_KEY) === code) return;
    } catch { /* storage blocked: still offer it */ }
    const controller = new AbortController();
    fetch(`/api/i18n/locale-suggestion?locale=${encodeURIComponent(code)}`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((copy) => { if (copy?.text && copy?.action) setSuggestion({ code, ...copy }); })
      .catch(() => undefined);
    return () => controller.abort();
  }, [locale]);

  if (!suggestion) return null;
  const href = pathname.replace(new RegExp(`^/(${SUPPORTED_LOCALES.join("|")})(?=/|$)`), `/${suggestion.code}`);
  const close = () => {
    try { localStorage.setItem(DISMISSED_KEY, suggestion.code); } catch { /* ignore */ }
    setSuggestion(null);
  };
  return (
    <div className="mia-locale-bar" role="region" aria-label={suggestion.text} lang={suggestion.code} dir={localeDirection(suggestion.code)}>
      <span>{suggestion.text}</span>
      <a href={href} hrefLang={suggestion.code} onClick={() => { try { localStorage.setItem(DISMISSED_KEY, suggestion.code); } catch { /* ignore */ } }}>{suggestion.action}</a>
      <button type="button" onClick={close} aria-label={suggestion.dismiss} title={suggestion.dismiss}>×</button>
    </div>
  );
}
