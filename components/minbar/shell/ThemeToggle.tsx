"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

/** The visitor's choice, kept on this device. Read before paint by the script in `app/[locale]/layout.tsx`. */
export const THEME_KEY = "mia-theme";

/** Re-applies the saved theme on the public site and clears it when the visitor leaves for the dashboard. */
export function ThemeSync() {
  useEffect(() => {
    try { if (localStorage.getItem(THEME_KEY) === "dark") document.documentElement.dataset.theme = "dark"; } catch { /* storage blocked */ }
    return () => { delete document.documentElement.dataset.theme; };
  }, []);
  return null;
}

/** Dark mode switch in the footer (checklist 11). Optional: the site starts light. */
export default function ThemeToggle() {
  const t = useTranslations("navigation");
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.dataset.theme === "dark"); }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    if (next) document.documentElement.dataset.theme = "dark"; else delete document.documentElement.dataset.theme;
    try { localStorage.setItem(THEME_KEY, next ? "dark" : "light"); } catch { /* storage blocked */ }
  };
  return (
    <button type="button" onClick={toggle} aria-pressed={dark}
      style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 44, padding: "0 14px", marginInlineStart: "auto", borderRadius: 999, border: "1px solid var(--navy-line)", background: "transparent", color: "inherit", font: "inherit", fontSize: 13, cursor: "pointer", flex: "0 0 auto" }}>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        {dark ? <><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" /></> : <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z" />}
      </svg>
      {dark ? t("lightMode") : t("darkMode")}
    </button>
  );
}
