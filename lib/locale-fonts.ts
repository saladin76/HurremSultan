// Per-locale font stylesheets for scripts the identity type stack does not cover.
// Urdu gets Noto Naskh Arabic (OFL), which has ٹ ڈ ڑ ں ے, until the foundation picks its
// Urdu face (checklist 147). To add another script later, map it
// here to a versioned stylesheet under public/fonts/locales/ (linked on demand by
// app/[locale]/layout.tsx and the dashboard preview frame).
export const LOCALE_FONT_STYLESHEETS: Partial<Record<string, string>> = { ur: "/fonts/locales/ur-98e119fe6c.css" };

// The face itself, preloaded with the page: `font-display: optional` uses it only when it is
// there at first paint, so the text never jumps.
export const LOCALE_FONT_FILES: Partial<Record<string, string[]>> = { ur: ["/fonts/noto-naskh/noto-naskh-arabic-arabic.woff2"] };
