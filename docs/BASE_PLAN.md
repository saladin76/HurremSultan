# BASE_PLAN: Brand-free Base from Minber al-Aqsa

This is the inventory for turning the Minber al-Aqsa copy into a clean base for two new foundations.
Items marked **QUESTION** need a decision before anyone acts on them. Nothing in this document has been applied yet.

---

## DECISIONS (final)

1. **Fully separate project.** It gets its own dashboard, its own database (a new MongoDB) and its own deploy (a new Vercel project and domain). It shares nothing at runtime with Minber.
2. **Payments: Albaraka, PayFor, Stripe ONLY.** PayPal and the bank-transfer checkout (claims, receipt upload, statement import) are removed.
   - **Kept (user decision, payments task):** a plain IBAN list. The public bank-accounts page and the dashboard bank-accounts list stay; donors transfer offline and staff record the gift as a manual donation.
3. **Languages: exactly 8.** `ar` is the default and RTL. The other seven are `en`, `fr`, `tr`, `id`, `pt`, `es`, `de`.
   - **Remove these 11 locales:** `ur`, `sq`, `it`, `nl`, `sv`, `no`, `da`, `ms`, `ja`, `zh`, `hi`.
   - **Where the locale lists live:**
     - `lib/locales.ts` (`SUPPORTED_LOCALES`, 19 today)
     - `i18n/routing.config.ts`
     - `i18n/messages/*.json` and `i18n/profile-card-update/*.json`
     - `lib/locale-fonts.ts` and `public/fonts/locales/*` (ja, zh, hi)
     - `MINBAR_OG_LOCALES` in `lib/seo-minbar.generated.ts`
     - the dashboard i18n catalogs (`lib/dashboard/i18n`)
     - `lib/brand/` (it has its own locale list)
   - `ur` is the only other RTL locale, so after this change RTL means `ar` only.
4. **Qurbani (owner, 2026-12-04):** campaigns plus cart fields. Each animal and country is an ordinary share campaign in the category bound to the qurbani page; the order line carries the intention and one name per share. Checkout, receipts and the dashboard are reused.
5. **Ambassadors (owner, 2026-12-04):** reuse Referrals (`/dashboard/referrals`). Waqf circles stay a link for later.
6. **About-us documents (owner, 2026-12-04):** uploaded from the dashboard, through the existing Booklets screen.
7. **Page copy (owner, 2026-12-09):** every designed page's text and photos are editable from the dashboard through a new `SitePageContent` store (`/dashboard/site-pages`), with the message files as the design's defaults. See docs/DESIGN_PORT_AUDIT.md section 2.
8. **Design seed (owner, 2026-12-09):** the design's projects, posts, slides and FAQs are seeded as drafts with nothing raised (`npm run db:seed:design`).
9. **Monthly giving (owner, 2026-12-14, replaces the 2026-12-09 answer):** the public site offers a monthly **reminder only**, with no charge, because the bank does not offer automatic monthly debit (checklist). The real recurring code, dashboard and existing subscribers keep working, but new donors cannot choose it.
10. **Impact numbers and header (owner, 2026-12-09):** impact numbers are typed in a dashboard setting (empty shows "—"). The header follows the design exactly; "monthly giving" and "blog" move to the footer.
11. **Source of truth (owner, 2026-12-14):** the approved demo (Hurrem-Vakfi-Website-Presentation.pdf) and the 161-item Website-Checklist.pdf come first. `../HurremSultan-design` supplies layout only where the checklist does not contradict it. Progress per item is in docs/CHECKLIST_STATUS.md.
12. **Languages (owner, 2026-12-16, replaces item 3 and the 2026-12-14 answer):** the 8 locales plus Urdu (`ur`, RTL), so every language in the checklist is there: 9 in all. `ar` stays the default. Urdu uses Noto Naskh Arabic until the foundation picks its Urdu font. The 12 checklist currencies are the only ones offered.
13. **Payments (owner, 2026-12-14):** add a Ziraat 3D Pay card gateway next to Albaraka, PayFor and Stripe. It stays off until its env values are set. Which Ziraat the foundation banks with is not known, so both rails are ready: PayFor (Ziraat Katılım) and ZIRAAT (Ziraat Bankası, Nestpay). See docs/ZIRAAT_SETUP.md. No PayPal, LinkPay or bank-transfer checkout.
14. **Name and fonts (owner, 2026-12-14):** the Arabic name is spelled حُرّم سلطان. Arabic uses Thmanyah Serif Display only, as checklist item 1 requires (see docs/BRAND.md).
15. **Concept pages (owner, 2026-12-14):** waqf circles (a band, no backend), qurbani, volunteering and #هي_السند all stay.

---

## PROGRESS

- **Done: brand-free pass.**
  - **Central config:** `lib/site-config.ts` is the single source for name, logo, colours, contacts, social links, SEO and legal data. It is filled with the Hürrem Sultan Foundation details from `../HurremSultan-design`.
  - **Deleted pages and files:** the Minber pages in 1a, the Minber files in section 3 (except those marked QUESTION), the Minber seeds and blog images, and the Ibadan / "Journey to Al-Aqsa" banners.
- **Done: locale cut.** Exactly ar (default, RTL), en, fr, tr, id, pt, es, de.
  - The other 11 locales and their fonts are removed.
  - Design wording is applied to ar/tr/en.
  - Machine translations awaiting native review are listed in `docs/TRANSLATIONS_TO_REVIEW.md`.
- **Done: payments cleanup.** Only Albaraka, PayFor and Stripe remain.
  - **PayPal:** code, routes, webhook, recurring rail, Prisma fields, dashboard filters/badges, scripts, tests and env keys are gone.
  - **Bank transfer:** the checkout method, claims, receipt uploads, statement import, the `payment-pending` pages and their dashboard screens are gone; the IBAN list stays (decision 2).
  - **Prisma:** `PaymentMethod` is `CARD` only. Manual donations can still be recorded as `CASH`, `BANK`, `PAYFOR`, `ALBARAKA` or `STRIPE`.
  - **Env:** `MINBER_*` keys are renamed to `SITE_*` (`SITE_BUILD_SHA`, `SITE_RUNTIME_ROLE`, `SITE_RELEASE_JOB_LOCK_HELD`, `SITE_REVIEWED_SOURCE_SHA`, `SITE_RECOVERY_DIR`). `.env.example` lists every key with a short comment.
- **Done: removals marked REMOVE.**
  - `/dashboard/ads` and the ad APIs only it called (`acquisition`, `breakdown`, `diagnostics`, `donations-list`, `overview`, plus the `donation-detail/[id]` GET). The `donation-detail/[id]/retry-meta` route stays (the donation dialog uses it), and so does the `ads` permission (it guards `/dashboard/marketing` and the marketing APIs).
  - The brand kit: `/dashboard/brand/*`, `lib/brand/`, the `Brand*` Prisma models (main and dashboard-foundation schemas), the AI `getBrandRules` tool and the brand db-contracts.
  - Unused images: `bg.png` and the flag images `arabic.png`, `english.png`, `turkish.png`. `bg.webp` and `colorfulbg.webp` are still used, so they stay.
  - Kept on purpose: `/bank-accounts` (the IBAN list, decision 2). Rows marked "QUESTION (likely REMOVE)" are untouched.
- **Done: clean-base pass (tag `clean-base`).**
  - `next build` passes with no secrets set (Google sign-in optional, Stripe clients built lazily, Next.js 16.4.6). Fixes are logged in `docs/BASE_FIXES.md`.
  - Playwright passes against a local build with a throwaway local MongoDB. `isolated-financial-acceptance.spec.ts` now runs only under `playwright.isolated.config.ts`.
  - Leftover sweep for "minber", "aqsa", "منبر" and "الأقصى": dead Al-Quds / Al-Aqsa page CSS, the unused `aqsa` category template and project filter role, Minber comments, AI prompt mission text, receipt footer matching, unused message keys (Ibadan, Quds home restoration, "Journey to Al-Aqsa"), test fixtures, CI database names, the 19-locale SEO QA scripts and the unreferenced Minber SEO migration scripts.
  - Hits that remain on purpose: this file and `CLAUDE.md` (they name the origin); "الحد الأقصى" (Arabic for "maximum"); the homepage, recurring-fund and waqf content (homepage QUESTION); the VPS deploy/cron/QA scripts and their tests (VPS QUESTION); `.github/copilot-instructions.md` (QUESTION); `scripts/rebrand-messages.ts` (it lists the old names it replaces).
- **Not done yet:**
  - Every item marked QUESTION.
- **Still Minber content, waiting on the homepage QUESTION:**
  - Homepage copy and videos.
  - The Quds/Gaza wording that remains in `i18n/messages` (the `homepage`, `achievements`, `waqf`, `recurring` and `blog.cta` namespaces).
  - To list it: `npx tsx scripts/rebrand-messages.ts --report`.

---

## 1. Public pages (`app/[locale]/`)

### 1a. Minber-specific pages to delete
| Route | Backing code to delete with it |
|---|---|
| `about-us` | its components in `components/minbar/` |
| `achievements-and-reports` | `lib/minbar/achievements.ts` |
| `achievements-in-video` | |
| `endorsements-in-video` | sheikh images in `public/minbar/assets/` |
| `al-aqsa-mosque` | |
| `al-quds-and-the-old-city` | |
| `msharya-alqds-alwqfy` (Quds waqf projects) | `WaqfPage`, but see the waqf QUESTION in 1d |
| `bagislar/al-quds-home-restoration` | `lib/minbar/restoration-programme.ts` |
| `pay-zakat-to-palestine` | `ZakatPage` |
| `courses`, `courses/nur-ad-din-zengi` | `lib/minbar/content/zenki.ts`, `zenki-tr.ts` |
| `video-programmes` | Minber YouTube playlists |
| `publications` | the jsDelivr rewrite to `saladin76/minberiaksa` in `next.config.ts` |

Also remove `lib/minbar/quran.ts` and `lib/minbar/content/{catalog,media}.ts` once no remaining page uses them.

### 1b. Pages removed because of the payment decision
- `bank-transfer` (including `_components/BankAccountsBlock.tsx`)
- `bank-accounts`
- `payment-pending` and `payment-pending/[id]`

**QUESTION:** check whether any Albaraka, PayFor or Stripe flow redirects to `payment-pending` before deleting it.

### 1c. Functional pages to keep (make them brand-neutral)
- **Donating:** `bagislar`, `bagislar/[slug]`, `campaign/[id]`, `campaigns`, `category/[id]`, `cart`, `checkout`, `recurring-donation`, `gift`, `gift/open/[kind]/[id]`
- **Payment results:** `success`, `success/[id]`, `donation-failed`, `payment-failed`, `payment-cancelled`, `payment-processing`
- **Receipts and certificates:** `receipt/[donationId]`, `certificates/thanks/[donationId]`, `certificates/waqf/[certificateId]`
- **Account and auth:** `account`, `profile`, `auth/signin`, `auth/auto-signin`, `auth/complete-profile`, `auth/error`, and `app/auth/*`
- **Content:** `blog`, `blog/[postId]`, `blog/category/[categoryId]`, `search`
- **Utility:** `error`, `maintenance`, `app/sitemap*`, `app/robots.ts`, `app/not-found.tsx`, `app/layout.tsx`

**QUESTION:** the route slug `bagislar` is Turkish for "donations". Should it get a neutral name?

### 1d. Pages and features that need a decision
| Item | QUESTION |
|---|---|
| `contact-us` | The form is generic, but it reads Minber's address, phone and licence from `lib/minbar/org.ts`. Keep it and make the details come from config? |
| `privacy`, `terms`, `cookie-policy`, `donation-policy`, `accessibility` | The pages work as they are, but the text names the Minber legal entity (`components/minbar/legal`). Keep the pages and replace the text with placeholders? |
| `news` | A generic feed with Minber org news as its content. Keep or delete? |
| `ramadan` | A seasonal campaign page with Minber stats and copy. Keep it as a feature? |
| `zakat-calculator` | A generic tool. Keep it? |
| `volunteer`, `become-a-partner` | Generic forms with Minber copy. Keep or delete? |
| Homepage `page.tsx` + `_components/homepage` | Keep the layout system (`lib/minbar/home-layout*.ts`) and replace the Minber hero, videos and copy? |
| Waqf (`lib/minbar/waqf.ts`, waqf certificates, `certificates/waqf/*`) | Keep waqf as a generic feature? |
| Gift certificates (`gift`, `gift/open/*`) | Kept in 1c for now. Confirm. |

---

## 2. Minber branding (replace with neutral or config-driven values)

### Identity and SEO
- **`lib/site-identity.ts`:** the schema.org Organization/WebSite markup. The logo is hardcoded to `/brand/minber-logo-full.webp`.
- **`lib/seo-minbar.generated.ts`** (724 lines): Minber SEO copy for 19 locales (siteName, title, description, keywords, and the campaigns/about/contact/blog sections).
  - It is generated by `scripts/generate-minbar-seo.mjs` from a `Minbar/i18n` folder that is **not in this repo**.
  - `lib/seo.ts` re-exports it as `LOCALE_SEO`, `OG_LOCALE_MAP` and `SITE_NAME`.
  - Plan: replace it with a hand-maintained file for the 8 locales.
- **`lib/seo.ts`:** falls back to `SITE_URL = "https://minberiaksa.org"`.
- **`lib/seo/legacy-redirects.ts`:** redirects for old minberiaksa paths. Delete it.
- **`lib/brand/`:** the dashboard brand kit, stored in the DB. All 12 of its dashboard pages just redirect, and nothing imports the library. Its IDs are hardcoded: `brand_minber_aksa` and `minber_aksa`. **Removed** (user decision, removals task).
- **`package.json`:** `"name": "minberiaksa"`.

### `lib/minbar/` (about 70 files, mostly functional)
- **Functional, keep:** cart, checkout, projects, categories, routes, slug-routing (imported by `proxy.ts`), money, quick-donation, home-layout, ramadan, gift.
- **Brand or content files:**
  - `org.ts`: legal name "Minber-i Aksâ Derneği", licence, Istanbul address, email, phone, WhatsApp
  - `banks.ts`, `banks-server.ts`
  - `achievements.ts`, `restoration-programme.ts`, `quran.ts`, `content/*`
- **QUESTION:** rename `lib/minbar`, `components/minbar` and `styles/minbar` to a neutral name (e.g. `site`)? It touches hundreds of imports, so it would be its own task.

### Social links (three sets that don't agree)
- `lib/social-links.ts`: `instagram.com/minberiaksa61`, `facebook.com/minberiaksa`, `twitter.com/minberiaksan`
- `components/minbar/shell/Footer.tsx:123-126`: facebook, instagram, youtube and x, all `minberiaksa`
- `lib/content/video-platform.ts:19`: `facebook.com/MinberAqsa`
- Hardcoded YouTube embeds in `components/minbar/{recurring,waqf,zakat}/*Page.tsx`
- `lib/blog/main-footer-config.ts`: `twitter.com/timtbdev`, left over from a template
- **Plan:** one config source for all social links.

### Domain `minberiaksa.org` (about 120 hits in about 40 files)
- **Key files:**
  - `lib/seo.ts`, `lib/server-base-url.ts`, `lib/payment-public-origin.ts`, `lib/auth-safe-callback.ts`
  - `lib/templates/email-assets.ts`, `lib/communication/campaign-public-url.ts`, `lib/minbar/org.ts`
  - `lib/attribution/*`, `lib/tracking/*`, `lib/marketing/google-search/*`, `lib/service-renewals/*`
  - `components/Footer.tsx`, `app/api/cron/recurring-charges/route.ts`
- **`next.config.ts`:** image host, www-to-apex redirect, jsDelivr rewrites to `saladin76/minberiaksa`, the `MINBER_BUILD_SHA` env var, and the `/minbar/assets` cache headers.
- **Plan:** use `NEXT_PUBLIC_SITE_URL` everywhere and never hardcode a domain.

### Emails
There is no react-email. Templates are stored in the DB (Prisma `EmailTemplate`, `WhatsappTemplate*`, `SmsTemplate`) and edited in `components/email-builder/`.

Brand text is hardcoded in:
- `lib/auth/donor-login-email.ts`: the OTP HTML, the logo URL `minberiaksa.org/minbar/assets/logo-horizontal.png`, and the colour `#892e3c`
- `lib/communication/providers/email/client.ts`: sender names for each locale
- `lib/templates/email-assets.ts`: `INSTITUTION_EMAIL_LOGO_PATH`, the domain fallback, and the `mia-auto-mail` marker
- `lib/donations/gift-delivery.ts`, `waqf-gift-delivery.ts`, `subscription-requests.ts`, `bank-transfer-emails.ts` (the last one is deleted with bank transfer)
- `lib/communication/system-email.ts`, `lib/templates/receipt-localization.ts`, `lib/templates/variable-catalog.ts`
- `components/email-builder/types.ts`: the domain
- `prisma/seed/*.json` and `seed.ts`: about 1,100 brand hits in seeded templates and content

### Certificates and receipts
PDFs are made with puppeteer-core + `@sparticuz/chromium-min` (`lib/certificates/pdf.ts`) and pdf-lib.
- **Rendering and copy:**
  - `lib/certificates/render.tsx`, `copy-defaults.ts`, `manual-delivery.ts` (has the domain)
  - `components/minbar/certificates/*`: ThanksCertificate, ThanksCertificatePortrait, WaqfCertificateSheet, ReceiptSheet, DocumentPage, ScaledSheet, sheet-style
- **Images** in `public/minbar/assets/`:
  - `cert-seal*`, `cert-title-*`, `cert-tughra.png`
  - `waqf-cert-*`, `waqf-director-stamp.png`, `waqf-tughra-official.png`, `waqf-divider-rule-hq.png`, `waqf-logo-full-hq.png`

### `public/`
- **Logos:** `brand/minber-logo-full.webp`, `brand/minber-site-icon.png`, `logo.png`, `logo.webp`, `logo_white.png`, `altlogo.png`, `logometa.avif`, `logometaminber.avif`
- **`minbar/assets/*`:**
  - logos (`logo-horizontal.png`, `logo-mark.png`)
  - Aqsa/Quds images (`aqsa-*`, `quds-aerial.png`, `footer-quds.jpg`)
  - sheikh photos, `ibadan-*`, `zad-logo.png`, `zakat-*`, `icon-recurring-*`
  - `hero/*` (6 intro webp files), `patterns/aqsa-white-pattern.svg`
- **Bank images:** keep `banks/albaraka.png` and `banks/ziraat-katilim.png`, which the dashboard uses for gateway badges. Delete `albaraka.jpg`, `ziraat.jpg` and `ziraat-katilim.jpg` if nothing references them.
- **Other images:** `hero.png`, `hero2.jpg`, `who-are-us.jpg`, `join-us.jpeg`, `bg.png`, `bg.webp`, `colorfulbg.webp`, `charity-giving.png`, `paypal.webp` (removed with PayPal), and the flag images `arabic.png`, `english.png`, `turkish.png`
- **Blog images:** `assets/blog-cover-01..63.webp` and `assets/blog/*` (155 files), all Minber blog images
- **App icons:** `app/icon.png` (same file as the Minber site icon), `app/apple-icon.png`, `app/favicon.ico`

### Fonts and styles
- **Font files:**
  - `fonts/Amiri-Regular.ttf` and `fonts/arabic.ts` (a base64 placeholder)
  - `public/fonts/{amiri,cairo,montserrat,poppins,tajawal}/*.woff2`
  - `public/fonts/locales/{hi,ja,zh}-*.css`, deleted with those locales
  - `public/fonts/certificates.css`
- **Stylesheets:** `styles/minbar/minbar.css`, `styles/minbar/locale-fonts.css` and `styles/self-hosted-fonts.css`
- **Tailwind:** `tailwind.config.ts` has the Minbar colour ramps ("Aqsa Gold" and others, 46 hits)
- **QUESTION:** keep these fonts as neutral defaults, or wait for the new brand? The colour ramps should be renamed to semantic tokens such as primary and accent.

### Translation messages
- `i18n/messages/*.json` has about 3,600 brand hits (org name, Aqsa/Quds copy), so the 8 kept locale files need neutral copy.
- `scripts/sync-minbar-messages.mjs` overwrites these files from the Minber bundles. Delete it.

---

## 3. Minber-only files (delete or move out of the repo)

### Root
| File | Notes |
|---|---|
| `Albaraka_Sanal_Pos_Entegrasyonu_2026030424 (2).docx` | The bank's integration document. No code references it. **QUESTION:** move it to private storage or delete it? |
| `handoff-certificates/` | Minber design handoff: `.dc.html` mockups, `assets/` (seal, tughra, logos), `i18n/*.json`, two spec docs. Comments in the certificate components and `tests/content-editor/archive-image-paths.test.ts` point to it, so update those too. |
| `DEPLOYED_VS_DESIGN_AUDIT.md` | Minber design audit. About 20 code comments and tests cite it (`lib/seo.ts`, `next.config.ts`, `app/layout.tsx`, `prisma/schema.prisma`, `tests/integration-settings/seo-legacy-contamination.test.ts`, …). |
| `main` | Empty file. Junk. |
| `.ff-edits.py` | One-off patch script. Junk. |
| `.deployment-trigger` | Only used to trigger a Vercel deploy. Junk. |
| `README.md` | Stock create-next-app README. Rewrite it later. |
| `.github/copilot-instructions.md` | Stale (MySQL, no tests, minberiaksa API). **QUESTION:** delete it, or replace it with a pointer to CLAUDE.md? |

### `docs/`
**Delete (Minber history, audits, roadmaps):**
- `releases/` (48 files), `reviews/`, `qa/`, `performance/`, `seo/` (Minber URL contract), `workstreams/`
- `marketing-*-audit-phase-0.md` (7 files), `marketing-architecture-audit-map.md`, `marketing-closure-roadmap.md`, `marketing-conversion-closure.md`, `marketing-intelligence-operating-system-blueprint.md`
- `operations-*.md` (6 files; the operations section has been removed), `code-snippets/operations-package-4a-prisma-models.prisma`
- `dashboard-operating-system-audit.md`, `dashboard-open-pr-audit.md`, `dashboard-completion-roadmap.md`, `dashboard-ux-roadmap.md`, `dashboard-system-status.md`, `final-dashboard-communication-qa.md`
- `pr202-security-acceptance.md`, `recovery-20261107-cloudinary-existing-audit.md`, `bank-statement-workspace-2026-11-03.md`, `bank-payment-controls.md` (bank transfer)

**Keep (reusable; remove Minber references where found):**
- `architecture/`, `integrations/`, `implementation-packages/`
- `dashboard-operating-system.md`, `dashboard-db-contracts.md`, `dashboard-prisma-foundation-slice.md`
- `certificates-and-receipts.md`, `BLOG_BULK_IMPORT.md`, `content-editors-ai-2026-10-20.md`, `figma-design-token-structure.md`, `marketing-system-current-state.md`
- `manual-content-publication-recording.md`, `archive-*.md`

### `scripts/`
**Delete (Minber data, deploy, one-off):**
- **Generators:** `generate-minbar-seo.mjs`, `sync-minbar-messages.mjs`
- **Blog fixes:** `merge-blog-categories.*`, `retarget-blog-covers-*`
- **Media recovery:** `recover-drive-media.cjs`, `apply-reviewed-drive-media.cjs`, `verify-drive-media-recovery.cjs`, `README-drive-media-recovery.md`, `audit-cloudinary-existing-media.cjs`, `audit-remaining-project-media.cjs`, `audit-server-media-sources.cjs`, `diff-archived-public-images.py`, `inspect-media-backup-archive.py`
- **Cleanups:** `cleanup-retired-sadaqah.mjs`, `cleanup-retired-templates.mjs`, `audit-retired-category-cleanup.mjs`, `retired-category-cleanup-service.mjs`, `audit-team-support-incident.ts`
- **Data migrations:** `backfill-*`, `dedupe-*`, `import-missing-stripe-subscription-charges.ts`, `force-settle-all-monthly.ts`, `migrate-campaign-baseline-amounts.ts`, `normalize_*_nulls.mjs`, `backfill_sent_messages.mjs`
- **Payment one-offs:** `configure-saudi-payfor-trial.mjs`, `setup-paypal-webhook.mjs`
- **QA:** `qa-merge-deploy-pr143.sh`, `dashboard-pr202-staging-acceptance.mjs`, `_verify_jsonfix.ts`
- **Message injectors:** `add-*-messages.mjs` (6 files)
- **Minber VPS deploy:** `deploy-vps.sh`, `deploy-reviewed-dashboard.sh`, `vps-cron-*.sh`, `qa-vps-*`, `vps-phone-qa-readonly.sh`, `bootstrap-integration-settings-vercel-ci.sh`
- **QUESTION:** the new project deploys on Vercel, not on Minber's VPS. Confirm.

**Keep:**
- **Build gates** (wired into `build`): `typecheck-baseline.mjs`, `lint-baseline.mjs`, `reject-staging-production-build.mjs`, `finalize-reviewed-dashboard.mjs`, `release-job.mjs`, `release-metadata-runtime.mjs`, `ensure-content-editor-indexes.ts`, `ensure-integration-test-client.mjs`
- **Audits:** `audit-i18n-messages.mjs`, `audit-locales.mjs`, `audit-content-localization.mjs`, `dashboard-i18n.mjs`, `refresh-exchange-rates.ts`, `preflight-integration-settings.ts`, `verify-money-invariants.ts`
- **Browser tests:** the `*-browser-test.mjs` scripts, rewritten for the new flows

### `.github/workflows/`
- **Keep:**
  - `release-gates.yml` (typecheck + lint)
  - `isolated-financial-acceptance.yml`
  - `translation-seo-public-runtime-acceptance.yml`. Update its path filter, which names `lib/minbar/slug-routing.ts`.
- **Delete:** `translation-seo-mongo-acceptance.yml` and `review-source-snapshot.yml` (tied to specific branches), `tracking-issue193-acceptance.yml` (one-off), `bootstrap-integration-settings-vercel.yml` (only echoes a message).

### Tests
Some tests encode Minber content: `seo-legacy-contamination`, `restoration-programme`, `waqf-form-feedback`, `zakat-calculation`, the PayPal and bank-transfer tests, `brand-dashboard-removal`, and `e2e/bank-transfer.spec.ts`. Update or delete each one in the same commit as the code it tests.

---

## 4. Payment gateways and environment keys

### 4a. Gateways
Routing lives in `lib/payment-gateway.ts`.
- `resolveGateway()` routes as follows:
  - recurring donations go to Albaraka
  - one-time TRY donations go to PayFor when PayFor is enabled
  - everything else goes to `mainGateway` (default Stripe)
  - `forceStripe` is the fallback
- The settings are stored in `GlobalSettings`.

| Gateway | Status | Key files |
|---|---|---|
| **Albaraka Türk EPOS (Posnet 3D, 2D, recurring)** | KEEP | `lib/albaraka.ts`, `lib/donations/albaraka-{3d-verification,checkout-mode,recurring,settlement}.ts`, `app/api/albaraka/{3d/initiate,3d/callback,2d/result}`, crons `recurring-charges` and `monthly-billing`, `lib/card-crypto.ts`, `components/minbar/checkout/{AlbarakaVerificationChoice,SavedCardPicker,CardPreview}.tsx` |
| **PayFor = Ziraat Katılım 3D Pay** ("ziraat" is not a separate gateway) | KEEP | `lib/payfor.ts`, `app/api/payfor/3dpay/{initiate,ok,fail}`, `components/PayForCardForm.tsx` |
| **ZIRAAT = Ziraat Bankası Nestpay 3D Pay** (added 2026-12-14; a different bank from PayFor; off until `ZIRAAT_*` is set) | NEW | `lib/ziraat.ts`, `lib/ziraat-card.ts`, `app/api/ziraat/3dpay/{initiate,callback}`, `docs/ZIRAAT_SETUP.md` |
| **Stripe** | KEEP | `lib/stripe-client.ts`, `lib/stripe-amount.ts`, `lib/donations/reconcile-stripe-donation.ts`, `app/api/stripe/{charge,checkout,fallback,intent,subscribe,webhook}`, `components/StripeCardForm.tsx`, `components/StripePaymentStep.tsx` |
| Shared routing | KEEP | `lib/donations/payment-routing*.ts`, `donor-gateway-override.ts` (+ `app/api/admin/donor-gateway-override`), `app/api/payments/route`, `lib/donations/bank-operations-*.ts` (refund, reverse and inquiry for Albaraka/PayFor; this is **not** bank transfer) |
| **PayPal** (Orders v2 + vault) | **REMOVE** | See the PayPal list below |
| **Bank transfer / IBAN** (manual, with receipt upload) | **REMOVE** | See the bank-transfer list below |

**PayPal: what to remove**
- **Code:** `lib/paypal.ts`, `lib/donations/paypal-donation.ts`, `lib/donations/paypal-recurring.ts`, `app/api/paypal/{orders,return,cancel}`, `app/api/webhooks/paypal`, `scripts/setup-paypal-webhook.mjs`, `public/paypal.webp`
- **Prisma:** `PaymentMethod.PAYPAL`, `Donation.paypalOrderId` and `paypalCaptureId`, `Subscription.paypalVaultId` and `paypalCustomerId`, `GlobalSettings.paypalWebhookId`
- **Dependents (about 53 files):**
  - Checkout and success: `CheckoutPage.tsx`, `SuccessPage.tsx`, `CartPaymentDialog.tsx`, `DonationDialog.tsx`, `lib/minbar/checkout.ts`, `lib/minbar/donation.ts`
  - Donation APIs: `app/api/cart/payment`, `app/api/donations/*`
  - Admin APIs: `app/api/admin/donations/*`, `app/api/admin/subscriptions/*`
  - Crons: `recurring-charges`, `team-alerts`
  - Recurring code: `lib/donations/recurring-*.ts`, `subscription-provider-rules.ts`, `gateway-diagnostics.ts`
  - Dashboard filters and badges
  - Other lib: `lib/certificates/*`, `lib/tracking/canonical.ts`, `lib/telegram/format.ts`
  - The CSP in `next.config.ts` and `styles/minbar/minbar.css`
  - About 20 tests

**Bank transfer: what to remove**
- **Prisma:**
  - `PaymentMethod.BANK_TRANSFER` and `Donation.bankTransferClaim`
  - `BankTransferClaim`, `BankTransferClaimStatus`, `BankTransferReceiptFile`
  - `BankAccount`, `BankAccountCurrency`, `BankAccountTranslation`
  - `BankTransferTransactionRecord`, `BankStatementUploadRecord`, `BankTransferBankRecord`
- **Lib:**
  - `lib/donations/bank-transfer-*.ts`, `lib/donations/transfer-receipts-badge.ts`
  - `lib/bank-transfers/*`: statement import, which includes an OpenAI extractor
  - `lib/minbar/banks*.ts`, `lib/content/bank-account-*.ts`, `lib/uploads/receipt-file-rules.ts`
- **Public:**
  - the pages in section 1b
  - `app/api/bank-transfer/*`, `app/api/bank-accounts/*`
  - `components/minbar/banks/*`, `components/minbar/bank-transfer/*`
- **Dashboard:**
  - pages `bank-transfers`, `transfer-receipts`, `bank-accounts`
  - `app/api/admin/{bank-transfers,transfer-receipts}/*`
  - `BankTransfersSummaryCard`, `BankTransfersTableTools`, `BankTransfersUploadsPanel`
  - nav, permissions and breadcrumbs entries

**QUESTION (payment rules carried over from Minber)**
- `payforSaudiRoutingEnabled`, `lib/donations/saudi-payfor-report.ts` and the `SaudiPayforReport` dashboard widget are Minber-specific routing. Keep them?
- The rule that all recurring donations go to Albaraka. Keep it as the default?
- `ManualDonationProvider` (`CASH | BANK | PAYFOR | ALBARAKA | STRIPE | PAYPAL | CHARITY_GIVING`) is a bookkeeping label for manually entered donations. Drop `PAYPAL`, and keep `CASH` and `BANK` as offline-entry labels?
- `Subscription.stripeSubscriptionId`: does the base support Stripe recurring, or only Albaraka?

Not found in the code: iyzico, PayTR, Kuveyt POS, Sipay, Papara, crypto.

### 4b. Environment keys (names only)
**Status (payments task):** `.env.example` now lists the app's keys with a comment each. The PayPal row below is removed from the code, and the "Branded" keys are renamed to `SITE_*`. The table is the original inventory.
Prisma uses only `env("DATABASE_URL")`.
Some provider keys can also be stored in the DB through the integration-settings store (`lib/integration-settings/catalog.ts`).

| Group | Keys |
|---|---|
| Database | `DATABASE_URL` |
| Auth | `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `AUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `FACEBOOK_CLIENT_ID`, `FACEBOOK_CLIENT_SECRET` |
| Albaraka | `ALBARAKA_MERCHANT_NO`, `ALBARAKA_TERMINAL_NO`, `ALBARAKA_POSNET_ID`, `ALBARAKA_ENC_KEY`, `ALBARAKA_3DS_URL`, `ALBARAKA_SERVICE_URL`, `ALBARAKA_2D_TERMINAL_NO`, `ALBARAKA_2D_POSNET_ID`, `ALBARAKA_2D_ENC_KEY`, `ALBARAKA_RECURRING_TERMINAL_NO`, `ALBARAKA_RECURRING_POSNET_ID`, `ALBARAKA_RECURRING_ENC_KEY`, `ALBARAKA_RECURRING_ENABLED`, `ALBARAKA_RECURRING_MAIL_ORDER`, `ALBARAKA_CHARGE_CURRENCY`, `ALBARAKA_MULTI_CURRENCY`, `ALBARAKA_USE_JOKER_VADAA`, `ALBARAKA_USE_OOS` |
| PayFor | `PAYFOR_MBR_ID`, `PAYFOR_MERCHANT_ID`, `PAYFOR_MERCHANT_PASS`, `PAYFOR_USER_CODE`, `PAYFOR_USER_PASS`, `PAYFOR_3DPAY_URL`, `PAYFOR_API_URL`, `PAYFOR_API_FORMAT` |
| Stripe | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` |
| PayPal (**REMOVE**) | `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, `PAYPAL_BASE_URL`, `PAYPAL_WEBHOOK_ID`, `PAYPAL_RECURRING_ENABLED` |
| Payments, shared | `CARD_ENCRYPTION_KEY`, `CARD_DECLINE_CIRCUIT_LIMIT`, `CARD_AUDIT_CONFIRM`, `CARD_AUDIT_DATABASE`, `RECURRING_CONCURRENCY`, `RECURRING_RETRY_HOURS`, `RECURRING_REHEARSAL_LOG_DIR`, `DONATION_ABUSE_HASH_SECRET`, `DONATION_GUARD_MODE`, `EXCHANGE_RATE_API_KEY` |
| Email | `ELASTIC_EMAIL_API_KEY`, `ELASTIC_EMAIL_SENDER_EMAIL`, `ELASTIC_EMAIL_SENDER_NAME`, `ELASTIC_EMAIL_WEBHOOK_SECRET`, `EMAIL_UNSUBSCRIBE_SECRET`, `EMAIL_SENDGRID_ENABLED`, `SENDGRID_FALLBACK_ENABLED`, `SENDING_QA_MODE` |
| SMS | `BREVO_API_KEY`, `BREVO_SMS_SENDER`, `BREVO_SMS_WEBHOOK_SECRET`, `BREVO_SMS_DEFAULT_TYPE`, `NETGSM_USERCODE`, `NETGSM_PASSWORD`, `NETGSM_HEADER`, `NETGSM_SMS_ENDPOINT` |
| WhatsApp (Meta) | `META_WHATSAPP_ACCESS_TOKEN`, `META_WHATSAPP_APP_ID`, `META_WHATSAPP_APP_SECRET`, `META_WHATSAPP_WEBHOOK_VERIFY_TOKEN`, `META_WHATSAPP_PHONE_NUMBER_ID`, `META_WHATSAPP_BUSINESS_ACCOUNT_ID`, `META_BUSINESS_PORTFOLIO_ID`, `META_GRAPH_VERSION`, `META_WHATSAPP_DIRECT_SEND_ENABLED`, `COMMUNICATION_WHATSAPP_DAILY_CAP`, `COMMUNICATION_CAMPAIGN_EMERGENCY_STOP`, `DONOR_LOGIN_WHATSAPP_TEMPLATE`, `DONOR_LOGIN_WHATSAPP_LANGUAGE`, `TEAM_ALERT_WHATSAPP_TEMPLATE`, `TEAM_ALERT_WHATSAPP_LANGUAGE`, `TEAM_ALERTS_DISABLED` |
| Storage | `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_AUDIT_MAX_PAGES`, `BLOB_READ_WRITE_TOKEN` |
| Storage, legacy (**QUESTION:** remove?) | `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SUPABASE_PROJECT_ID`, `NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET_POSTS`, `NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET_COVER_IMAGE`, `NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET_GALLERY_IMAGE` (only used in `BlogEditorAR.jsx`) |
| AI | `OPENAI_API_KEY`, `OPENAI_MODEL`, `AI_CORE_ENABLE_EXTERNAL_CALLS`, `AI_CORE_OPENAI_BASE_URL`, `AI_CORE_OPENAI_MODEL`, `CONTENT_LOCALIZATION_MODEL`, `CONTENT_PRO_TRANSLATION_MODEL`, `EDITORIAL_RESEARCH_MODEL`, `SEO_RESEARCH_MODEL` |
| Analytics and tracking | `GA4_MEASUREMENT_ID`, `GA4_API_SECRET`, `GA4_PROPERTY_ID`, `GA4_SERVICE_ACCOUNT_JSON`, `SEARCH_CONSOLE_SITE_URL`, `NEXT_PUBLIC_CLARITY_ID`, `NEXT_PUBLIC_CLARITY_ALLOWED_HOSTS`, `TRACKING_TRUST_CLOUDFLARE`, `IPINFO_TOKEN` |
| Marketing and ads | `GOOGLE_ADS_API_VERSION`, `GOOGLE_ADS_CLIENT_ID`, `GOOGLE_ADS_CLIENT_SECRET`, `GOOGLE_ADS_CUSTOMER_ID`, `GOOGLE_ADS_DEVELOPER_TOKEN`, `GOOGLE_ADS_MANAGER_ID`, `GOOGLE_ADS_REFRESH_TOKEN`, `META_ACCESS_TOKEN`, `META_PIXEL_ID` |
| Telegram | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, `TELEGRAM_ALLOWED_CHAT_IDS`, `TELEGRAM_NOTIFICATIONS_CHAT_ID`, `TELEGRAM_NOTIFICATIONS_ENABLED` |
| Security and settings | `INTEGRATION_SETTINGS_ENCRYPTION_KEY`, `SITE_INDEXING` |
| Cron | `CRON_SECRET`, `CRON_BASE_URL`, `CRON_LOG` |
| URLs and runtime | `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_WEB_URL`, `APP_URL`, `NODE_ENV`, `PORT`, `VERCEL`, `VERCEL_ENV`, `VERCEL_URL`, `AWS_LAMBDA_FUNCTION_NAME`, `AWS_LAMBDA_JS_RUNTIME`, `NEXT_DIST_DIR` |
| Branded (**rename**) | `MINBER_BUILD_SHA`, `MINBER_RUNTIME_ROLE` |
| Minber scripts (delete with the scripts) | `MINBERI_CATEGORY_BACKUP_DIR`, `MINBER_MEDIA_SCAN_HOME`, `MINBER_MEDIA_SCAN_OUTPUT`, `MINBER_RECOVERY_DIR`, `TEMPLATE_CLEANUP_BACKUPS_DIR` |
| Build, test and QA | `CI`, `A1_WORKFLOWS_ONLY`, `CAMPAIGNS_ONLY`, `CHECK_BUNDLE_ONLY`, `CONTENT_EDITOR_ARTIFACTS`, `CONTENT_EDITOR_SERVE_ONLY`, `CONTROL_BROWSER_LOCALES`, `CONTROL_BROWSER_WIDTHS`, `E2E_BASE_URL`, `E2E_STAFF_EMAIL`, `E2E_STAFF_PASSWORD`, `FIXTURE_PRIVATE_CONFIG`, `FIXTURE_RECORD`, `QA_LIVE_REPORT`, `QA_MONGO_ROOT`, `TEST_LOCALE`, `TEST_SURFACE`, `SEED_ONLY`, `AUDIT_DAYS`, `RELEASE_JOBS_DIR`, `APP_DIR`, `STAGING_URL`, `STAGING_ALLOWED_HOST`, `STAGING_BUILD_APPROVED`, `STAGING_ADMIN_COOKIE`, `STAGING_DONOR_COOKIE`, `STAGING_DENIED_STAFF_COOKIE`, `STAGING_REVENUE_STAFF_COOKIE`, `STAGING_QUERY`, `STAGING_START`, `STAGING_END` |
| Browser and OS tooling | `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`, `CHROMIUM_EXECUTABLE_PATH`, `CHROMIUM_REMOTE_PACK_URL`, `CHROME_PATH`, `PUPPETEER_EXECUTABLE_PATH`, `FFMPEG_PATH` |
| GitHub workflows only | `MONGOMS_DISABLE_POSTINSTALL`, `MONGOMS_DOWNLOAD_DIR`, `MONGOMS_VERSION`, `NODE_OPTIONS` |

**Other third-party services** (each needs new accounts or keys for the new project):
- Cloudinary, Vercel Blob/Analytics, Elastic Email, Brevo, Netgsm, Meta WhatsApp Cloud API
- Meta Pixel/CAPI, Google OAuth, GA4, Search Console, Google Ads API, Microsoft Clarity
- Facebook OAuth, OpenAI, Telegram bot, exchange-rate API, IPinfo

---

## 5. Dashboard features: mark KEEP or REMOVE

Mark each row in the **Decision** column. "Suggested" is only a default.
The sidebar is defined in `lib/dashboard/nav-config.ts`. Permissions are in `lib/dashboard/permissions.ts`, and route guards in `lib/dashboard/page-access.ts`.

### Home (الرئيسية)
| Route | Feature | lib | Suggested | Decision |
|---|---|---|---|---|
| `/dashboard` | Revenue overview (KPIs and charts) | `lib/dashboard/*` | KEEP | |
| `/monthly`, `/monthly/settings` | Recurring plans and recurring-page settings | `lib/donations/subscription-*`, `lib/minbar/recurring-page-settings*` | KEEP | |
| `/subscription-requests` | Donor requests to change their recurring plan | `lib/donations/subscription-requests.ts` | KEEP | |
| `/bank-transfers` | Bank-statement import and matching | `lib/bank-transfers/` | **REMOVE** (payments decision) | — |
| `/transfer-receipts` | Queue of receipts donors uploaded for bank transfers | `lib/donations/bank-transfer-claims.ts` | **REMOVE** (payments decision) | — |
| `/users/donors` (+ `bulk-import`, `[id]/communication`) | Donor list, bulk import, message history | `lib/users/`, `lib/donor-lists/` | KEEP | |
| `/donations`, `/donations/new`, `/donations/[id]/edit` | Donation ledger, manual entry and edit (not in the menu) | `lib/donations/`, `lib/exchange/` | KEEP | |

### Ramadan scheduling (جدولة رمضان)
| Route | Feature | Suggested | Decision |
|---|---|---|---|
| `/ramadan/settings` | Ramadan daily-giving schedule | QUESTION | |
| `/gift/settings` | Gift donation and certificate settings | QUESTION | |

### Projects and categories (المشاريع والتصنيفات)
| Route | Feature | Suggested | Decision |
|---|---|---|---|
| `/campaigns` (+ `new`, `edit`, `settings`, `[id]/seo`) | Projects/campaigns with per-project SEO | KEEP | |
| `/categories` (+ CRUD) | Categories | KEEP | |
| `/super-categories` (+ CRUD) | "Major projects" landing pages | QUESTION | |

### Editorial content (المحتوى التحريري)
| Route | Feature | Suggested | Decision |
|---|---|---|---|
| `/blog` (+ create, settings) | Blog posts | KEEP | |
| `/stories` | Stories | QUESTION | |
| `/videos` | Videos | QUESTION | |
| `/playlists` | YouTube playlists (feeds `video-programmes`) | QUESTION | |
| `/courses` | Courses (feeds the deleted `courses` page) | QUESTION (likely REMOVE) | |
| `/reports` | Reports (feeds `achievements-and-reports`) | QUESTION (likely REMOVE) | |
| `/booklets` | Booklets (feeds `publications`) | QUESTION (likely REMOVE) | |
| `/faqs` | FAQs | KEEP | |
| `/content/[kind]/[id]` | Generic content editor (not in the menu) | KEEP | |

### Homepage (الصفحة الرئيسية)
| Route | Feature | Suggested | Decision |
|---|---|---|---|
| `/homepage-layout` | Homepage section order | KEEP | |
| `/slides` | Hero slides | KEEP | |
| `/urgent-banners` | Urgent banners | KEEP | |
| `/ticker` | Donation ticker | QUESTION | |

### Content and donation settings (إعدادات المحتوى والتبرعات)
| Route | Feature | Suggested | Decision |
|---|---|---|---|
| `/seo-pages` | SEO and translation centre (`ContentStrategyPage`) | KEEP | |
| `/editorial-planner` | AI editorial planner (not in the menu) | QUESTION | |
| `/cart-settings` | Cart upsell and team-support settings | KEEP | |
| `/bank-accounts` | IBAN accounts shown to donors | **REMOVE** (payments decision) | — |

### Communication (التواصل)
| Route | Feature | Suggested | Decision |
|---|---|---|---|
| `/communication/campaigns` | Bulk message campaigns | QUESTION | |
| `/communication/email` | Email channel | KEEP (needed for receipts and OTP) | |
| `/communication/whatsapp` | WhatsApp channel (Meta) | QUESTION | |
| `/communication/sms` | SMS (Brevo, Netgsm) | QUESTION | |
| `/communication/conversations`, `/inbox` | Inbox for conversations and visitor messages (not in the menu) | QUESTION | |
| `/templates` | Message templates and triggers | KEEP | |
| `/badges` | Donor badges and segments | QUESTION | |

### Marketing (التسويق)
| Route | Feature | Suggested | Decision |
|---|---|---|---|
| `/google-analytics` | GA4 reports | QUESTION | |
| `/marketing/google-search` | Google Ads search manager | QUESTION | |
| `/marketing/attribution` | Attribution and tracking links | QUESTION | |
| `/marketing/tracking` | Tracking view (not in the menu) | QUESTION | |
| `/referrals`, `/referrals/[id]` | Referral and fundraiser pages | QUESTION | |
| `/ads` | Legacy ads page (not in the menu) | REMOVE | **Removed** |

### Administration (الإدارة)
| Route | Feature | Suggested | Decision |
|---|---|---|---|
| `/ai-concierge` (+ conversations, insights, settings) | AI donor assistant | QUESTION | |
| `/platform-connections/{tracking,communication,health}` | Provider and pixel connections | KEEP | |
| `/telegram` | Telegram bot (admin only) | QUESTION | |
| `/quick-donation` | Quick-donate presets | KEEP | |
| `/certificates` | Certificate and receipt settings | KEEP | |
| `/gallery` | Field photo gallery (admin only) | QUESTION | |
| `/users/team` | Team members and permissions | KEEP | |
| `/general/payment-gateways` | Gateway choice. Remove the PayPal option and decide on the Saudi PayFor report | KEEP | |
| `/renewals` | Tracking expiry of paid outside services (admin only) | QUESTION | |
| `/security` | IP/country blocks, donation guard, emergency mode, donor gateway overrides | KEEP | |
| `/logs` | Audit log | KEEP | |
| `/notifications` | Site notifications (not in the menu) | KEEP | |

### Dead, duplicate or API-only
| Item | State | Suggested | Decision |
|---|---|---|---|
| `/brand/*` (12 routes) + `lib/brand/` | All the pages redirect, and nothing imports the library | REMOVE | **Removed** |
| `/archive/[[...archivePath]]` + `app/api/admin/archive/*` + `lib/archive/` | The page redirects; only the API is used | QUESTION | |
| `/executive/system-overview` and `/system-overview` | Duplicates of each other (a risk overview) | QUESTION (keep one at most) | |
| `lib/operations/` | Its section was removed; it only feeds executive and archive | Follows the executive and archive decisions | |
| `app/api/admin/{link-generator,marketing-intelligence,marketing-platform-connections,marketing-platform-sync}` | API only, no page | QUESTION | |
| `app/api/cron/team-alerts` + `lib/alerts/` | Cron only | QUESTION | |
| Cron `marketing-meta-sync`, WhatsApp template sync | Cron only | Follows the marketing and communication decisions | |
