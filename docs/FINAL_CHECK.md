# Final check — 2026-12-04

The result of a full build, the tests, a page-by-page comparison with `../HurremSultan-design`, and an end-to-end donation test. What is still open is listed at the end.

All tests ran against a throwaway local MongoDB with placeholder keys. Nothing touched a real database, a real payment account or Minber.

## 1. Build and tests

| Check | Result |
|---|---|
| `npm run typecheck:baseline` | OK, 0 errors |
| `npm run lint:ci` | OK, 125 findings, 0 critical, none new |
| `next build` | OK |
| Content-editor service typecheck, communication tests, release tests | OK |
| `npm run test:content-editors` | Same failures as the baseline, all Windows-only (path and shell). The new index tests pass (12/12). |
| `npm run test:integration-settings` | Same failures as the baseline, all Windows-only. The certificate contract and document delivery tests pass (18/18). |
| Playwright e2e (`npm run test:e2e`) | 48 passed, 8 skipped (they need real gateway keys) |
| Isolated financial suite | 3 passed |

**Note:** on Windows, the release-job test inside the full `build` script waits forever on a bash `while` loop. Run the steps one by one there; on Linux/CI it is fine.

## 2. Pages: PORT_PLAN and design coverage

Every `page.tsx` in the design (23) has a row in `docs/PORT_PLAN.md`. **8 of 23 are done**; 15 are not.

| # | Design page | Status here |
|---|---|---|
| 6 | `/qurbani` | Done |
| 7 | `/waqf` | Done |
| 9 | `/she-is-the-support` | Done |
| 10 | `/get-involved` | Done |
| 13 | `/search` | Done |
| 18 | `/bank-accounts` | Done |
| 19 | `/contact-us` | Done |
| 20 | `/about-us` | Done |
| 1 | `/` home | Old Minber layout (works, not rebuilt from the design) |
| 2 | `/projects` | Old Minber page at `/bagislar`; `/projects` not built |
| 3 | `/[slug]` project | Old Minber page at `/bagislar/[slug]` and `/campaign/[id]` |
| 4 | `/project/[slug]` redirect | Not built |
| 5 | `/zakat` | Old Minber page at `/zakat-calculator` |
| 8 | `/gift` | **No page** (404). Gift delivery exists in the backend |
| 11 | `/news` | Old Minber page |
| 12 | `/blog/[slug]` | Old Minber page at `/blog/[postId]` |
| 14 | `/cart` | Old Minber cart and `/checkout` (works; see section 4) |
| 15 | `/account` | Old Minber account and profile |
| 16 | `/receipt/[ref]` | Old Minber receipt at `/receipt/[donationId]` |
| 17 | `/certificate/[ref]` | Old Minber certificates at `/certificates/thanks/…` and `/certificates/waqf/…` |
| 21 | `/privacy` | Old Minber legal page shell |
| 22 | `/emails` | **No route** (QUESTION in PORT_PLAN: public, dashboard or dev only?) |
| 23 | `[...rest]` 404 | Minber `not-found.tsx` (returns 404 correctly; not restyled) |

## 3. Comparison with the design (desktop 1440 and mobile 390)

- **App:** 22 routes × 8 languages × 2 widths = 352 page views.
  - No server errors and no horizontal overflow.
  - No missing translation keys and no browser errors.
  - The only non-200 answers are expected: `/gift` (no page yet), `/emails` (no route) and the 404 test page.
- **Design:** it only has `ar`, `en` and `tr`, so the other 5 languages were checked on the app side only (text, direction, overflow).
- **The 8 done pages**, compared side by side with the design: the layout, sections, order and text match. Known differences:
  - **Waqf:** no "once / monthly reminder" choice (there is no reminder feature). The price is $100 per share, set by the server, not the design's $50. The registry and live projects come from real campaigns.
  - **Header and footer:** the app keeps the shared site shell, not the design's header. The mobile bottom bar floats over the content, as in the rest of the site.
  - **Bank accounts:** the throwaway database had no IBANs, so the page showed its empty state. The design shows the page on the Turkish site only; here it shows in every language that has accounts.
  - **Search:** results come from real data, so it is shorter than the design's sample.

## 4. Donation flow: cart → checkout → gateway → receipt → certificate

| Step | Albaraka | PayFor | Stripe |
|---|---|---|---|
| Cart (waqf + qurbani + campaign lines) | OK | OK | OK |
| Checkout form | OK | OK | OK |
| Handoff to the bank | OK: signed POST to the 3D Secure page; amount converted to TRY, MAC correct | OK: TRY one-time donation posted to the 3D Pay page | **Not tested:** needs a publishable key at build time and a Stripe test account |
| Bank callback | Not tested: needs real bank keys | Not tested: needs real bank keys | Not tested |
| Receipt, thank-you certificate, waqf certificate, PDFs | OK (payment confirmed by hand in the test database) | OK | — |

Order data checked in the database: the qurbani intention and names, and the waqf purpose and "on behalf of" line.

**Before going live, test each gateway once with real test credentials.** No bank callback was exercised here.

## 5. Fixes made in this check

Logged in `docs/BASE_FIXES.md`:
- **Stripe page error.** Checkout threw a page error when the Stripe key was not set, even when another gateway was used. It now skips Stripe when no key is set.
- **Document numbers.** Receipt and certificate numbers used Minber's `MIA-` prefix. They now use `SITE_CONFIG.documentPrefix` (`HSV`), e.g. `HSV-RCP-2026-000002`, `HSV-WQF-S-…`.
- **Optional unique fields.** On a fresh database, every thank-you certificate after the first failed, so receipt and certificate pages returned 500. The cause: `prisma db push` builds plain unique indexes on optional fields. `npm run db:indexes` now replaces them with partial unique indexes.
  - Fields: `Certificate.waqfItemId`; `Campaign`, `Category`, `Post` and `PostCategory.slug`.
  - **Run `npm run db:indexes -- --apply` (or `db:setup`) on every database.**

Also fixed:
- **Waqf certificate wording.** The certificate read "وقد أوقفها عن: عن …". The "on behalf of" line no longer repeats "عن".

## 6. New required settings

These are already in README.md:
- **`EXCHANGE_RATE_API_KEY`:** without it, a fresh database has no exchange rates and Albaraka payments cannot start.
- **`NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`:** needed **at build time** for Stripe card payments.

## 7. Still open

**Pages**
- The 15 pages in section 2 still to rebuild from the design.

**Features the done pages left out (NEW)**
- Eid date as a dashboard setting. It is now a constant in `lib/minbar/qurbani-season.ts`.
- The "slaughter done" message.
- The monthly waqf reminder.
- Waqf circles.
- Self-service ambassador pages.
- The volunteer form attachment, which needs a private upload endpoint.
- A zakat-eligibility field on campaigns.

**Decisions for the owner**
- Waqf share price: $100 (server) or $50 (design)?
- Redirect the old `/msharya-alqds-alwqfy`, `/volunteer` and `/become-a-partner` pages? (QUESTIONs in PORT_PLAN section 5.)
- The open `/emails` and receipt/certificate route QUESTIONs in PORT_PLAN.

**Content and setup**
- Thmanyah font files must be deployed (licensed; IBM Plex Sans Arabic is the fallback).
- The tax number in `lib/site-config.ts` is empty.
- The machine translations of the new pages (fr, id, pt, es, de) need a native review.
- VPS deploy scripts (QUESTION in BASE_PLAN).

**Payments**
- **PayFor** sends `UserCode`/`UserPass` through the browser form, as Minber does. Confirm with Ziraat Katılım that this is their intended 3D Pay setup.
- Test each gateway with real test credentials (section 4).

**Push**
- The branch has not been pushed. The remote (`saladin76/HurremSultan`) is public, and this branch's history includes Minber's full import, among it an Albaraka integration document with merchant, terminal and POSNET numbers. Decide first:
  - clean the history,
  - push to a private repository, or
  - push as is.
