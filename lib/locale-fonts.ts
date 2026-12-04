// Per-locale font stylesheets for scripts the identity type stack does not cover.
// The 8 enabled locales (lib/locales.ts) are all Arabic- or Latin-script, which the
// site's own fonts cover, so none is needed. To add a non-Latin locale later, map it
// here to a versioned stylesheet under public/fonts/locales/ (linked on demand by
// app/[locale]/layout.tsx and the dashboard preview frame).
export const LOCALE_FONT_STYLESHEETS: Partial<Record<string, string>> = {};
