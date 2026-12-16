# CLAUDE.md — Brand-free Base (derived from Minber al-Aqsa)

This repo is a copy of the Minber al-Aqsa site + dashboard. It is being turned into a clean, brand-free base that two new foundations will be built on.

**Read [docs/BASE_PLAN.md](docs/BASE_PLAN.md) before every task.** Its DECISIONS section is final.
Also read [AGENTS.md](AGENTS.md): this Next.js version has breaking changes, so check `node_modules/next/dist/docs/` before writing Next code.

## Scope rules
- **Keep Minber's systems** and make them brand-neutral; do not rewrite them:
  campaigns/projects & categories, cart, checkout, payments, receipts, certificates,
  blog, donor account/profile, auth, and the dashboard.
- Remove only Minber-specific **content** and **branding**, following docs/BASE_PLAN.md.
- **Payments: Albaraka, PayFor, Stripe and Ziraat (3D Pay) ONLY.** Never add or restore PayPal or a bank-transfer checkout flow (claims, receipt uploads). Only a plain IBAN list is kept.
- **Monthly giving is a reminder only on the public site** (no new recurring charges); existing subscriptions keep working.
- **Locales: exactly 9:** `ar` (default, RTL), `en`, `fr`, `tr`, `id`, `pt`, `es`, `de`, `ur` (RTL). For direction use `localeDirection()`, never `locale === "ar"`.
- **Fully separate project:** it has its own dashboard, database and deploy. Never point anything at Minber's DB, domain (`minberiaksa.org`), Cloudinary account or Vercel project.
- Do not act on any item marked **QUESTION** in BASE_PLAN.md until the user has answered it.

## After every task
1. **Typecheck:** `npm run typecheck:baseline`. The baseline is 0 errors. If it runs out of memory, set `NODE_OPTIONS=--max-old-space-size=8192`.
2. **Lint:** `npm run lint:ci`. The result must not exceed `lint-baseline.json`, and critical rules must be 0.
   When removed code took lint debt with it, lower the ceiling with `node scripts/lint-baseline.mjs --update`.
3. **Commit** with a clear message, `<area>: <what changed>`, e.g. `payments: remove PayPal gateway`.
   Make one commit per logical task. Never commit `.env*` files or secrets.

## Bug-fix log
When you fix a bug in **shared, non-design code** (`lib/`, `app/api/`, `prisma/`, core components), add a line to [docs/BASE_FIXES.md](docs/BASE_FIXES.md) (create the file if it does not exist yet):

```
- YYYY-MM-DD — <file path> — <what was wrong> → <what changed>
```

These fixes may need porting back to Minber or to the other foundation. Do not log pure styling or branding changes.

## Conventions
- **Database:** Prisma with **MongoDB**. Use the singleton `import { prisma } from '@/lib/prisma'`. `prisma/` holds 4 schemas: `schema.prisma`, `dashboard-foundation`, `integration-settings`, `content-runtime`.
- **UI text:** public UI strings go in `i18n/messages/<locale>.json`. Dashboard strings use `dt()`/`dtx()` from `lib/dashboard/i18n`.
- **Secrets:** read them only from `process.env` or the integration-settings store. Never hardcode them.
- **Style:** match the style of the surrounding file.
- **Do not trust `.github/copilot-instructions.md`.** It is stale: it says MySQL, middleware.ts and no tests.
