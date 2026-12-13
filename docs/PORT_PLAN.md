# PORT_PLAN: Hürrem Sultan design → this app

> **Superseded for status and rounds by [DESIGN_PORT_AUDIT.md](DESIGN_PORT_AUDIT.md)** (2026-12-09). That file has the section-by-section comparison, the backend for each section and the work rounds. This file is kept for its route and decision history.

The approved design lives in `../HurremSultan-design`. It is **read-only**: never edit it.

## The rule

- **Every page in the design must exist in this app**, with the design's exact layout, sections, text and images.
- Minber code is used only for the **function and data** behind a page (campaigns, cart, payments, blog, receipts…).
- **Never just rebrand a Minber page.** Today's public pages are rebranded Minber pages, so none of them counts as done.
- Brand pages (home, about-us, she-is-the-support, waqf, qurbani, get-involved) are built from the design only.
- Items marked **QUESTION** wait for the user's answer, like in `BASE_PLAN.md`.

Source checked: design repo at commit `12f9afe`.

---

## 1. Page count

The design has **23 `page.tsx` files** (`find app -name page.tsx`). The table in section 2 has one row for each of them, numbered 1–23.

| # | File in the design |
|---|---|
| 1 | `app/[locale]/page.tsx` |
| 2 | `app/[locale]/projects/page.tsx` |
| 3 | `app/[locale]/[slug]/page.tsx` |
| 4 | `app/[locale]/project/[slug]/page.tsx` |
| 5 | `app/[locale]/zakat/page.tsx` |
| 6 | `app/[locale]/qurbani/page.tsx` |
| 7 | `app/[locale]/waqf/page.tsx` |
| 8 | `app/[locale]/gift/page.tsx` |
| 9 | `app/[locale]/she-is-the-support/page.tsx` |
| 10 | `app/[locale]/get-involved/page.tsx` |
| 11 | `app/[locale]/news/page.tsx` |
| 12 | `app/[locale]/blog/[slug]/page.tsx` |
| 13 | `app/[locale]/search/page.tsx` |
| 14 | `app/[locale]/cart/page.tsx` |
| 15 | `app/[locale]/account/page.tsx` |
| 16 | `app/[locale]/receipt/[ref]/page.tsx` |
| 17 | `app/[locale]/certificate/[ref]/page.tsx` |
| 18 | `app/[locale]/bank-accounts/page.tsx` |
| 19 | `app/[locale]/contact-us/page.tsx` |
| 20 | `app/[locale]/about-us/page.tsx` |
| 21 | `app/[locale]/privacy/page.tsx` |
| 22 | `app/[locale]/emails/page.tsx` |
| 23 | `app/[locale]/[...rest]/page.tsx` |

**Differences from the requested list**
- **Added (in the design, not in the list):**
  - `project/[slug]` (#4) is only a permanent redirect to `/[slug]`.
  - `[...rest]` (#23) is a catch-all that shows the 404 page.
- **In the list, but not a page in the design: `blog` (index).**
  - There is no `blog/page.tsx`, and nothing in the design links to `/blog`.
  - Blog posts are listed in the **Blog tab of `/news`** (tabs: News · Blog · Reports).
  - **QUESTION:** should `/blog` redirect to `/news` (Blog tab), or get its own page built from that tab?
- **Not `page.tsx`, but part of the design and needed:**
  - `app/[locale]/layout.tsx` (header, footer, fonts, the "Arabic only" notice)
  - `app/[locale]/not-found.tsx` (the designed 404)
  - `app/api/emails/[key]/route.ts` (returns an email template as HTML)
  - `emails/templates.ts` and `emails/render.ts` (23 templates; see section 3)

---

## 2. Pages

Status values:
- **Not started**: nothing built from the design yet. An existing rebranded Minber page does not count.
- **Redirect**: the design route only redirects.
- **Done**: built from the design on real data, in `components/site/<page>/` inside `<SitePage>` (see section 7).

"NEW" means Minber has nothing behind it: the data, logic or both must be built.

| # | Design page | New route in this app | Minber feature behind it (or NEW) | Status |
|---|---|---|---|---|
| 1 | Home `/` (animated hero, quick donate under the hero, campaigns, #هي_السند, impact, short zakat calculator, FAQ) | `/` | Campaign lists and home layout (`lib/minbar/home-layout*`), quick-donation config (`/dashboard/quick-donation`), zakat calculation, FAQs (`/dashboard/faqs`), cart. **QUESTION:** the "our impact in numbers" figures are empty (`—`) in the design. Where do they come from (dashboard field or computed)? | Not started |
| 2 | Projects `/projects` (search, categories, sort, grid/list, "giving doors") | `/projects`, replacing `/bagislar` (301 from `/bagislar`) | Campaign and Category models, `/api/campaigns`, project filters and sort (`lib/minbar/project-filter*`) | Not started |
| 3 | Project detail `/[slug]` (gallery, donate box with `?amount=`, progress, share, related projects; sticky donate bar on phones) | `/[slug]` at the root, replacing `/bagislar/[slug]` and `/campaign/[id]` (301 from both) | Campaign by slug, `DonateBox` → cart (`lib/minbar/cart`), progress, related by category. **NEW:** root-level slugs need a reserved-word list, so a project slug can never shadow a page (`/zakat`, `/cart`, …) | Not started |
| 4 | `/project/[slug]` (permanent redirect to `/[slug]`) | `/project/[slug]` → 308 to `/[slug]` | None (redirect only) | Redirect |
| 5 | Zakat `/zakat` ("one in forty": distribute your zakat with suggested amounts, the eight categories, hawl reminder, full calculator with a "calculate with me" button) | `/zakat`, replacing `/zakat-calculator` (301) | Zakat calculator logic (`components/minbar/zakat`), the zakat category (`pageTemplate: "zakat"`), cart with zakat type. **NEW:** hawl (zakat-year) reminder. **QUESTION:** nisab value; the design uses a placeholder `NISAB_USD` | Not started |
| 6 | Qurbani `/qurbani` (Eid countdown, type and country, seven names per share, wakala, "Qurbani report 2026") | `/qurbani` | **NEW.** Minber has no qurbani feature. **QUESTION:** model qurbani as campaigns plus extra cart fields (names, type, country), or as its own model? Prices and the Eid date are placeholders in the design | **Done** 2026-12-04. Owner decision: qurbani = share campaigns (one per animal and country) in the category bound to the qurbani page (dashboard: category → "صفحة الأضاحي"); the order line carries the intention and one name per share (`DonationItem.qurbaniKind/qurbaniNames`, shown in the donation dialog). Journey steps = the category's cards; FAQ = dashboard FAQs with page `qurbani`. **Still NEW:** the Eid date is a placeholder constant (`lib/minbar/qurbani-season.ts`) until a dashboard setting exists; the slaughter-done message is not sent. **Admin note:** file each qurbani campaign under its country's category too (the country label comes from it) |
| 7 | Waqf `/waqf` ("waqf never ages": timeline, waqf designer and plaque, waqf circle, waqf registry) | `/waqf`, replacing `/msharya-alqds-alwqfy` (301) | Minber waqf (`lib/minbar/waqf.ts`) and waqf certificates. **NEW:** waqf designer and plaque, waqf circles, public waqf registry | **Done** 2026-12-04. Designer → waqf share line (server price `WAQF_UNIT_PRICE_USD.share`, not the design's $50) with the purpose (`DonationWaqfItem.purpose`) and the plaque line as `onBehalf`; registry = campaigns of the category bound to the waqf page; FAQ = dashboard FAQs with page `waqf`. The old page still answers at `/msharya-alqds-alwqfy` (redirect is the section-5 QUESTION). **Left out (NEW):** the "monthly reminder" option (no reminder feature) and real waqf circles (the section stays the design's example) |
| 8 | Gift `/gift` (occasion, gift, recipient name, message, show amount, delivery channel, send now / on the day / chosen date) | `/gift` | Minber gift donations (`lib/donations/gift-order.ts`, gift delivery by email/WhatsApp, `/gift/open/[kind]/[id]`). Scheduled sending: check Minber's support, else NEW | Not started |
| 9 | She is the support `/she-is-the-support` (#هي_السند: four characters and four projects, our pledge, women who made an impact, ambassadors) | `/she-is-the-support` | Campaigns in the #هي_السند category. **NEW:** ambassador pages ("create your page") and waqf circles. **QUESTION:** build ambassador pages on Minber's `Referral` / fundraiser pages (`/dashboard/referrals`), or as a new feature? | **Done** 2026-12-04. Personas = the first 4 campaigns of the category bound to the page; persona label and short line = the category's cards 1–4. Owner decision: ambassadors reuse Referrals, so "create your page" sends a request to the inbox and staff create the referral. **Left out:** per-amount descriptions, the zakat checkbox (no eligibility field), self-service ambassador pages, waqf circles |
| 10 | Get involved `/get-involved` (donate, volunteer form, become an ambassador, gift) | `/get-involved`, replacing `/volunteer` (301) | Minber volunteer form and its submissions. **QUESTION:** `/become-a-partner` has no design. Delete it or redirect it here? | **Done** 2026-12-04. Volunteer form posts to the inbox (`VOLUNTEERING`, as before). **Left out (NEW):** the optional attachment, which needs a private upload endpoint. `/volunteer` and `/become-a-partner` untouched (section 5 QUESTIONs) |
| 11 | News `/news` (tabs: News · Blog · Reports) | `/news` | Minber news and Post (blog). **Reports tab:** Minber reports (`/dashboard/reports`, currently "QUESTION (likely REMOVE)" in BASE_PLAN; the design needs it, so it should be kept) | Not started |
| 12 | Article `/blog/[slug]` (article body, share, related) | `/blog/[slug]` (today `/blog/[postId]`) | Post model and the article renderer. Blog categories (`/blog/category/[categoryId]`) have no design: **QUESTION** | Not started |
| 13 | Search `/search` | `/search` | Minber search page and API | **Done** 2026-12-04. Live results from `/api/minbar/search` (projects with category and %, posts with date); the pages group lists only pages that exist today |
| 14 | Cart `/cart` (one page: basket → your details → payment → thank you, with a live receipt that builds as you choose) | `/cart`; `/checkout` → 301 to `/cart` | Minber cart, checkout logic, team support, TRY handling for Turkish cards, **Albaraka / PayFor / Stripe**. **Conflict with DECISIONS:** see section 4 (PayPal and bank transfer). **QUESTION:** gateways return to `/success/[id]` (and `/payment-failed`, `/payment-cancelled`, `/payment-processing`). Should those show the design's "thank you" step, or redirect into `/cart`? | Not started |
| 15 | Account `/account` (this year's giving, where your giving went, zakat date and saved calculator, hawl reminder, waqf plaques, waqf circle, annual unified receipt) | `/account`; `/profile` merges in | Minber donor account and profile (donations, subscriptions, saved cards, receipts, certificates). **NEW:** annual summary, saved zakat calculation, hawl reminder, waqf plaques, waqf circle | Not started |
| 16 | Receipt `/receipt/[ref]` (A4, print/PDF, QR) | `/receipt/[ref]` (today `/receipt/[donationId]`) | Minber receipts (`lib/templates/receipt-*`, PDF render). **NEW:** a human receipt number (`HSV-482913`; `Donation` has no such field), a real QR code, and the annual unified receipt (`/receipt/annual-2026`) | Not started |
| 17 | Certificate `/certificate/[ref]` (print/PDF) | `/certificate/[ref]` (today `/certificates/thanks/[donationId]` and `/certificates/waqf/[certificateId]`) | Minber certificates (`lib/certificates/*`). **QUESTION:** the design has one certificate route. Should both certificate types (thanks and waqf) use it, with the type taken from the reference? | Not started |
| 18 | Bank accounts `/bank-accounts` | `/bank-accounts` | Plain IBAN list (decision 2 in BASE_PLAN) | **Done** 2026-12-04. Accounts from the dashboard (`BankAccount`, per locale). The design shows the page on the Turkish site only; here it shows in every locale that has accounts, with an empty state otherwise |
| 19 | Contact `/contact-us` (form, contact details) | `/contact-us` | Minber contact form; details from `lib/site-config.ts` | **Done** 2026-12-04. Form posts to the dashboard inbox (`/api/messages`, sign-in required as before); the six topics map onto the inbox subjects. The receipt-number field has no `HSV-…` placeholder: receipts have no human number yet (row 16) |
| 20 | About `/about-us` (who Hürrem Sultan was, vision, mission, values, goals, why women, role models, Haseki Sultan imaret in Jerusalem, donor rights, official registration, documents, catalogue) | `/about-us` | **NEW** (Minber's about page was deleted). **QUESTION:** where do the document and catalogue PDFs come from (design files, or uploads managed in the dashboard)? | **Done** 2026-12-04. Static brand copy; registry number from `SITE_CONFIG.legal`; owner decision: the catalogue is the first published booklet (`/dashboard/booklets`), other booklets listed under it; video link `SITE_CONFIG.media.aboutVideo` |
| 21 | Privacy `/privacy` | `/privacy` | Minber legal page shell; text from the design | Not started |
| 22 | Emails `/emails` (preview of the 23 automatic emails and their WhatsApp versions) + `GET /api/emails/[key]` | **QUESTION:** public `/emails`, dashboard only, or dev only? | Minber template system (`/dashboard/templates`, triggers, `automatic-message-dispatcher`); see section 3 | Not started |
| 23 | Catch-all `[...rest]` → 404 | `/[...rest]` + `not-found.tsx` built from the design | Minber `not-found.tsx` (function only) | Not started |

### Shared parts (not pages, needed by every page)
- **Header, footer, language switcher, "Arabic only" notice:** design `components/site/*`, `app/[locale]/layout.tsx`.
- **Fonts:**
  - Thmanyah Serif Display (5 weights) for Arabic.
  - Barlow / Barlow Condensed for Latin and Turkish.
  - The font files are not in the design repo (license); IBM Plex Sans Arabic is the fallback.
- **Design tokens:** `tailwind.config.ts` and `globals.css` in the design (colours, radii, type scale).
- **Images:** `public/` in the design.
- **Placeholder data:** `lib/data/*` (projects, news, site figures) must be replaced by the Minber-backed data above.

---

## 3. Automatic emails (23 templates in `emails/templates.ts`)

"Minber" means a matching trigger or sender already exists. NEW means nothing sends this today.

| # | Key | Group | Trigger (from the design) | Minber feature behind it (or NEW) |
|---|---|---|---|---|
| 1 | `receipt` | Donation | Payment succeeds for any donation | Minber donation confirmation and receipt (template triggers) |
| 2 | `cart` | Donation | Cart left unpaid (signed in, or e-mail given) | **QUESTION:** Minber reconciles unconfirmed donations (`lib/donations/reconcile-unconfirmed.ts`), but a cart-abandonment email looks NEW |
| 3 | `failed` | Donation | Bank refuses, or 3D Secure fails | Minber failed-payment flow (`/api/donations/[id]/fail`, PayFor/Albaraka fail routes) |
| 4 | `bank` | Donation | Staff match a bank transfer to a donor | **QUESTION:** see section 4. Possible as "staff record a manual donation from the IBAN list" |
| 5 | `reminder_on` | Monthly reminder | Donor picks "remind me monthly" or "every Friday" | Minber donation reminders (`/api/cron/donation-reminders`); the opt-in email may be NEW |
| 6 | `reminder_due` | Monthly reminder | Reminder date arrives (1st of month or Friday) | Minber donation reminders cron |
| 7 | `reminder_off` | Monthly reminder | Donor turns the reminder off in the account | NEW (with the account page) |
| 8 | `zakat_receipt` | Zakat | Donation of type zakat | Minber receipt, zakat variant |
| 9 | `zakat_remind` | Zakat | The Hijri month the donor chose (hawl) | NEW |
| 10 | `waqf_plaque` | Waqf | Donation of type waqf | Minber waqf certificate delivery (`lib/donations/gift-delivery.ts` / waqf); the plaque is NEW |
| 11 | `qurbani_ok` | Qurbani | Qurbani donation | NEW |
| 12 | `qurbani_done` | Qurbani | Staff record the slaughter | NEW |
| 13 | `gift_recipient` | Gift | Gift donation with a send date | Minber gift delivery (email/WhatsApp); scheduled sending to check |
| 14 | `gift_sender` | Gift | Gift donation succeeds | Minber gift delivery |
| 15 | `circle_invite` | Circles and ambassadors | A member sends an invite | NEW |
| 16 | `circle_done` | Circles and ambassadors | The circle reaches 100% | NEW |
| 17 | `amb_new` | Circles and ambassadors | Donation through an ambassador page | NEW, or Minber referrals (QUESTION in row 9) |
| 18 | `otp` | Account | Sign-in code requested by e-mail | Minber donor login code (`lib/auth/donor-login-email.ts`) |
| 19 | `welcome` | Account | Account created | **QUESTION:** check Minber's account-invitation / welcome flow; may be NEW |
| 20 | `annual` | Account | End of the Gregorian (or Hijri) year | NEW (annual unified receipt) |
| 21 | `volunteer` | Volunteering and contact | Volunteer form sent | Minber volunteer form; the confirmation email may be NEW |
| 22 | `contact` | Volunteering and contact | Contact form sent | Minber contact form; the confirmation email may be NEW |
| 23 | `periodic_report` | Account | A periodic report on the foundation's work is published | Minber project execution report email (`email.report.*` messages) and reports |

---

## 4. Conflicts with the DECISIONS (do not build until answered)

- **QUESTION: payment methods in the cart.** The design's payment step offers four methods: card, Apple / Google Pay, **PayPal** and **bank transfer** (it shows an IBAN and a reference). DECISIONS allow **Albaraka, PayFor and Stripe only**, with no PayPal and no bank-transfer checkout. The plan, unless you decide otherwise:
  - Build card only (Albaraka / PayFor / Stripe routing as today).
  - Drop PayPal.
  - Replace the bank-transfer option with a link to `/bank-accounts`.
  - **Apple / Google Pay:** possible through Stripe wallets. Include it?
- **QUESTION: the `bank` email (row 4 in section 3).** It confirms a matched bank transfer. Is that allowed as "staff record a manual donation from the IBAN list"?
- **QUESTION: languages.**
  - The design is Arabic, Turkish and English.
  - Most content pages are Arabic only; in `tr`/`en` they render RTL with a notice (`ArabicOnly`).
  - DECISIONS require 8 locales (`ar`, `en`, `fr`, `tr`, `id`, `pt`, `es`, `de`). Should every designed page be translated into all 8, or follow the design (Arabic content plus a notice) for now?
- **QUESTION: sign-in.** The design has no sign-in or sign-up page (the account page uses demo data). Should Minber's `/auth/*` pages be restyled with the design's components, or will a sign-in design follow?

---

## 5. Routes in this app with no page in the design

These exist today (as rebranded Minber pages) but the design has no page for them.

| Route today | Suggested action | Status |
|---|---|---|
| `/bagislar`, `/bagislar/[slug]`, `/campaign/[id]`, `/campaigns` | 301 to `/projects` and `/[slug]` | QUESTION (confirm) |
| `/category/[id]` | 301 to `/projects?cat=…` (the design filters categories inside `/projects`) | QUESTION |
| `/zakat-calculator` | 301 to `/zakat` | QUESTION (confirm) |
| `/msharya-alqds-alwqfy` | 301 to `/waqf` | QUESTION (confirm) |
| `/volunteer` | 301 to `/get-involved` | QUESTION (confirm) |
| `/become-a-partner` | No design. Delete, or 301 to `/get-involved` | QUESTION |
| `/checkout` | 301 to `/cart` (the design's cart includes checkout) | QUESTION (confirm) |
| `/success`, `/success/[id]`, `/donation-failed`, `/payment-failed`, `/payment-cancelled`, `/payment-processing` | Must stay as URLs (the gateways return to them); show the design's thank-you / failure UI | QUESTION (see row 14) |
| `/certificates/thanks/[donationId]`, `/certificates/waqf/[certificateId]` | 301 to `/certificate/[ref]` | QUESTION (see row 17) |
| `/receipt/[donationId]` | Becomes `/receipt/[ref]`; old links 301 | QUESTION (see row 16) |
| `/profile` | Merge into `/account` | QUESTION (confirm) |
| `/recurring-donation` | No design page; the design puts frequency (once, daily, every Friday, monthly) in quick donate and the cart | QUESTION |
| `/ramadan` | No design | QUESTION |
| `/gift/open/[kind]/[id]` | Recipient's gift view; no design (only the gift emails) | QUESTION |
| `/blog`, `/blog/category/[categoryId]` | See the `blog` index note in section 1 and row 12 | QUESTION |
| `/terms`, `/donation-policy`, `/cookie-policy`, `/accessibility` | No design; the design footer links only to `/privacy` | QUESTION |
| `/auth/*` | No design (section 4) | QUESTION |
| `/error`, `/maintenance` | No design; keep the function, restyle with the design's components | QUESTION |

---

## 6. What the design implies for open BASE_PLAN questions (confirm before acting)

The design suggests answers to some open BASE_PLAN questions. They stay **QUESTION** until you confirm.
- **Keep, because the design has a page for them:**
  - waqf and waqf certificates
  - gift
  - zakat calculator
  - news
  - contact-us
  - privacy
- **`/dashboard/reports` (marked "likely REMOVE"):** the news page has a Reports tab and links to "Qurbani report 2026", so reports look needed.
- **`/dashboard/referrals`:** may become the base for ambassador pages (row 9).
- **The `bagislar` slug question:** answered by the design's `/projects` and `/[slug]`.

---

## 7. How a ported page is built

- Page components live in `components/site/<page>/`, wrapped in `<SitePage>` (`components/site/SitePage.tsx`).
- The design's Tailwind classes work there through `tailwind.site.config.ts` (scoped under `.site-page`, colours from `SITE_CONFIG.colors`), loaded by `styles/site-pages.css`. Its `container`, `section`, `field` and `label` are `site-container`, `site-section`, `site-field`, `site-label`.
- The phone overrides in `styles/minbar/minbar.css` skip `.site-page`, so these pages keep the design's mobile type scale.
- Text is in `i18n/messages/<locale>.json` under `sitePages.<page>`, in all 8 locales (Arabic is the design's copy; see `docs/TRANSLATIONS_TO_REVIEW.md`).
