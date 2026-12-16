# Hürrem Sultan Foundation: site and dashboard

The public site (9 languages, Arabic first) and the dashboard of the Hürrem Sultan Foundation.
It runs on Next.js 16 with Prisma and MongoDB.

Before you change code, read [CLAUDE.md](CLAUDE.md), [docs/BASE_PLAN.md](docs/BASE_PLAN.md) and [docs/PORT_PLAN.md](docs/PORT_PLAN.md).

## Requirements

- **Node.js 24** (see `engines` in `package.json`).
- **A MongoDB database that belongs to this project only.**
  - It must be a replica set (Prisma needs one for transactions). MongoDB Atlas is one; a local `mongod` started with `--replSet` works too.
  - Never point this app at Minber's database. The seed refuses any `DATABASE_URL` that mentions Minber.

## 1. Environment

```bash
cp .env.example .env
```

Fill in at least these:

| Key | What it is |
|---|---|
| `DATABASE_URL` | This project's MongoDB, with the database name, e.g. `mongodb+srv://user:pass@cluster/hurrem?retryWrites=true` |
| `NEXTAUTH_SECRET`, `NEXTAUTH_URL` | Session secret (`openssl rand -base64 32`) and the site URL |
| `NEXT_PUBLIC_SITE_URL` | The public site URL |
| `ELASTIC_EMAIL_API_KEY`, `ELASTIC_EMAIL_SENDER_EMAIL`, `ELASTIC_EMAIL_SENDER_NAME` | Email delivery. Sign-in uses a one-time code sent by email, so without these nobody can sign in. They can also be stored later from the dashboard's integration settings. |

| `EXCHANGE_RATE_API_KEY` | Currency rates. Albaraka charges in lira and converts every donation with these rates; on a fresh database the first rates are fetched with this key, so without it Albaraka payments cannot start. |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Needed **at build time** for Stripe card payments (it is baked into the browser code). |

The payment gateways (Albaraka, PayFor, Stripe) and the other services are optional for a first run. `.env.example` describes each key.

## 2. Install

```bash
npm install
```

`postinstall` generates the two Prisma clients: `prisma/schema.prisma` and `prisma/integration-settings.schema.prisma`.

## 3. Prepare a fresh database

```bash
SEED_ADMIN_EMAIL=you@example.org npm run db:setup
```

On Windows PowerShell, set the variable first: `$env:SEED_ADMIN_EMAIL="you@example.org"; npm run db:setup`.

`db:setup` runs these steps in order. Each one can also be run on its own:

| Step | Command | What it does |
|---|---|---|
| 1 | `npm run db:push` | Creates the collections and indexes of `prisma/schema.prisma` |
| 2 | `npm run migrate:integration-settings` | Creates the indexes of the integration-settings store |
| 3 | `npm run db:indexes` | Creates the indexes the content editor needs |
| 4 | `npm run db:seed` | Checks the 9 languages and creates the first admin |

Optional, after `db:setup`: `npm run db:seed:design` adds the approved design's categories, projects, news and blog posts, hero slides and home FAQs, all as **drafts** (nothing published, nothing raised). Review and publish them from the dashboard. Running it again never overwrites an admin's edits.

**Automatic emails:** `npm run db:seed:emails` adds the design's thank-you and receipt email, payment-failed email and welcome email in all 9 languages, and turns them on for their events (paid, failed, new account). Safe for production and safe to run again: it never overwrites a template with the same name and never adds a second email for an event that already has one. Edit the texts in Dashboard → Communication → Email templates.

**Local demo data (never production):** `npm run db:seed:demo` runs the design seed, publishes it, and adds made-up donors, donations, a waqf, a gift, a monthly subscription, comments, qurbani share campaigns and two bank accounts with fake IBANs. It only accepts a database on this machine (127.0.0.1 / localhost). It prints two password logins: `admin@demo.local` and `donor@demo.local`. When you run the site against it, blank the payment, email and WhatsApp keys, so nothing is charged or sent.

**About migrations:** MongoDB has no Prisma migration history. The schema is applied with `prisma db push`, and the only migration script kept is the index migration in `prisma/mongodb-migrations/`. The one-off scripts that repaired Minber's old data were removed.

**About the other two schemas:** `prisma/dashboard-foundation.schema.prisma` and `prisma/content-runtime.schema.prisma` are review-only drafts. They are never pushed.

### What the seed does

- **Languages.** It checks that the site has exactly the 9 languages, each with its messages file: `ar` (default, right-to-left), `en`, `fr`, `tr`, `id`, `pt`, `es`, `de`, `ur` (right-to-left). Languages are set in code (`lib/locales.ts`, `i18n/messages/`), not in the database.
- **Admin.** It creates the first dashboard admin for `SEED_ADMIN_EMAIL`, with role `ADMIN` and the email marked verified. If that user already exists, it is made an admin.
  - `SEED_ADMIN_NAME` (optional) sets the display name.
  - `SEED_ADMIN_PASSWORD` (optional, at least 12 characters) sets a password. Passwords are only used by the sign-in inside the donation dialogs; the main sign-in uses an email code.
- **Safety.** You can run the seed again; it deletes nothing. It stops if the database already holds donations, unless you set `SEED_ALLOW_EXISTING_DATA=1` on purpose.

## 4. Run

```bash
npm run dev
```

Open <http://localhost:3000/ar>. To reach the dashboard, sign in at `/ar/auth/signin` with the admin email (a code is emailed to it), then open `/dashboard`.

### Content to add from the dashboard

- **Campaigns and categories.**
  - Attach a category to the waqf, qurbani and #هي_السند pages: open the category's settings and choose the page.
  - Qurbani campaigns are share campaigns. Make one per animal and country, and file each one under its country's category too.
- **Bank accounts:** the IBAN list.
- **FAQs:** set the "page" field to `waqf` or `qurbani` to show a question on that page.
- **Booklets:** the about-us catalogue.

## Fonts

The Arabic face, Thmanyah Serif Display, is licensed and cannot be committed. Deploy its five files into `public/fonts/thmanyah/` (see [docs/BRAND.md](docs/BRAND.md)). Until then, Arabic falls back to IBM Plex Sans Arabic.

## Checks before every commit

```bash
npm run typecheck:baseline   # must stay at 0 errors (NODE_OPTIONS=--max-old-space-size=8192 if memory runs out)
npm run lint:ci              # must not exceed lint-baseline.json
```

More tests: `npm run test:integration-settings`, `npm run test:content-editors` and `npm run test:e2e` (Playwright).
