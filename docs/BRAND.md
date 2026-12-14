# BRAND: the Hürrem Sultan Foundation identity in this app

The identity is the **Hürrem Sultan × Nisa al-Ihsan visual identity board V01 (#هي_السند)**.
The source is the approved design repo `../HurremSultan-design`. It is read-only: never edit it.

This file says where each part of the identity lives here. Pages themselves are rebuilt from the design separately, following `docs/PORT_PLAN.md`.

## Where things live

| Part | Source of truth in this app | Taken from the design |
|---|---|---|
| Name, tagline, contact, legal data, logo paths, colours | `lib/site-config.ts` (`SITE_CONFIG`) | `lib/data/site.ts`, `tailwind.config.ts` |
| Colour roles as CSS variables (`--red` = primary green, `--deep`/`--ink`, `--gold`, `--brand-*`, `--line`, `--navy-line` …) | `brandCssVariables()` in `lib/site-config.ts`, injected by `app/[locale]/layout.tsx` | `tailwind.config.ts` colours |
| Tailwind colours (dashboard, auth pages) | `tailwind.config.ts` reads `SITE_CONFIG.colors` | same |
| Public tokens: fonts, type scale, radii, shadows, control sizes, eyebrow | `styles/minbar/minbar.css` (`.mia-scope` block) | `globals.css`, `tailwind.config.ts` |
| Font faces | `styles/brand-fonts.css`, files in `public/fonts/plex`, `public/fonts/barlow` | `public/fonts`, `globals.css` |
| Logos | `public/brand/logo.png`, `mark.png`, `logo-nisa.png` (byte-identical to the design's `logo-hurrem.png`, `mark-hurrem.png`, `logo-nisa.png`) | `public/images` |
| Favicons | `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`, built from the mark by `node scripts/build-brand-icons.mjs` | `mark-hurrem.png` |
| Browser theme colour | `viewport.themeColor` in `app/[locale]/layout.tsx` (= `colors.primary`) | `themeColor: "#00745A"` |
| Header, footer | `components/minbar/shell/Header.tsx`, `Footer.tsx` + their rules in `minbar.css` | `components/site/header.tsx`, `footer.tsx` |
| Shared UI (button, badge, cards, media, trust) | `components/minbar/ds/*` | `components/ui/*`, `components/site/project-card.tsx` |
| Emails | `lib/templates/font.ts` (wrapper of every automatic email) and the code-built emails | `emails/render.ts`, `emails/templates.ts` |
| Receipt, certificates | `components/minbar/certificates/*`, `lib/certificates/*` | `components/pages/documents.tsx` |

To change a colour, change `SITE_CONFIG.colors`. Do not write hex values into components.

## Palette roles

| Role | Value | Used for |
|---|---|---|
| primary | `#00745A` (dark `#005A46`, mid `#009879`, soft `#E3F2EF`) | donate CTAs, active links, success |
| secondary | `#C764A6` (dark `#9B3F7D`, soft `#F6E6F0`) | the #هي_السند campaign, kickers, the cart badge |
| accent | `#C9A227` (dark `#8A6D12`, soft `#FBF7EA`) | hairlines, figures, waqf |
| ink / navy | `#173E48` (body `#46606A`, muted `#5D7378`, navy line `#2C5560`) | text, the top strip and the footer |
| surface | `#F7F5F0` (line `#E6E1D6`, sand `#EEE9DF`) | page background, hairlines |

The CSS variable `--red` is a legacy name: it holds the **primary green**.

## Fonts

- **Arabic:** Thmanyah Serif Display **only**, for every Arabic text: headings, body, buttons, numbers, menus, forms, gift card, receipt, certificate (checklist items 1–3). Five weights:
  - 300: large or decorative numerals
  - 400: body and forms
  - 500: subheads, buttons, menus
  - 700: headings
  - 900: hero and slider
  - The delivered folder also has Serif Text and Sans. They are declared in `styles/brand-fonts.css` but unused; `--font-ar-text` and `--font-ar-ui` in `styles/minbar/minbar.css` switch them on.
- **Thmanyah licence:** the font may be embedded in the built site. Its files must not be made downloadable from a file host.
  - So `public/fonts/thmanyah/` is git-ignored.
  - Layout: `public/fonts/thmanyah/<family>/woff2/<family>-<Weight>.woff2`, for `thmanyahserifdisplay`, `thmanyahseriftext` and `thmanyahsans`. The otf copies are not used.
  - Deploy these files with the site. A deploy built from git alone will not have them.
  - Without them, Arabic falls back to **IBM Plex Sans Arabic** (OFL, committed).
- **Latin and Turkish:** Barlow for text, Barlow Condensed for display. These stand in for DIN Next until its licence is available.
- **Qur'anic text** uses the Arabic face too (the identity has one Arabic face).
- **The dashboard** keeps its own working fonts (Cairo / Montserrat). The design does not cover the dashboard.

## Shapes

- **Buttons:** pill shape, 700 weight, heights 40 / 48 / 54px.
- **Fields:** 52px tall, 16px radius, border `#D9E3E0`, green focus ring.
- **Cards:** 22–24px radius, shadow `0 2px 16px rgba(23,62,72,.06)`. The lifted shadow is `0 12px 40px rgba(23,62,72,.10)`.
- **Kicker (eyebrow):** bold campaign pink in sentence case, with a 56×4px pink rule under section titles.

## Not covered by the identity pass

- **Page layouts.** Today's pages are still Minber layouts in the new colours and fonts; each one is rebuilt from the design per `docs/PORT_PLAN.md`.
- **The gift card's calligraphy choice** (naskh / ruqaa / modern, with Google-hosted Amiri and Aref Ruqaa). It is a donor-facing feature, so it is kept. The design's gift page has no font choice: decide during the gift page port.
- **`public/brand/pattern.svg`**, a neutral line pattern used as a section wash. The design uses no pattern: decide during the page ports.
