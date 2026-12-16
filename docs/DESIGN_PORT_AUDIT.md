# DESIGN_PORT_AUDIT: ../HurremSultan-design → this app, section by section

The design (`../HurremSultan-design`, commit `12f9afe`) is **read-only**.
The goal: every page carries the design's full layout, sections, order, text and images, and every section is fed by our backend (DB + dashboard), not by `lib/data` placeholders or hardcoded copy.
Nothing mandatory is removed: dashboard, auth, account, cart, checkout, Albaraka/PayFor/Stripe, receipts, certificates, donation flow, legal pages, SEO, sitemap, tracking, the 8 locales.

This file replaces the status columns of `docs/PORT_PLAN.md`. The earlier "Done" pages match the design's layout, but their copy is still static (see 1.14).
Items marked **QUESTION** (section 4) wait for the owner. Audit date: 2026-12-09. No code was changed for this audit.

## 0. How to read this
- **Columns:** page · section (in the design's order) · in design? · in app now? · matches design? · backend source · status.
- **Backend source:** `existing: <model / lib / dashboard>` or `NEW: <what>`.
- **Status:**
  - **OK**: matches and is fed by the DB/dashboard.
  - **Copy-static**: layout matches, but the text is in i18n or site-config and is not editable by admins.
  - **Text editable**: since Round 0, every `sitePages.<page>` string and the page's photos are editable at `/dashboard/site-pages` (see 2.1).
  - **Partial**: exists but differs.
  - **Missing**: not built.
  - **Keep**: app-only and mandatory.
  - **QUESTION**: waits for the owner (section 4).
- **Abbreviations:**
  - **SPC**: NEW `SitePageContent` store (see 2.1).
  - **SID**: NEW SiteIdentity settings (see 2.2).
- Images: all 10 design photos and 3 logos are already in `public/site/` and `public/brand/`. Nothing is missing.

## 1. Section-by-section table

**1.1 Shell (layout, header, footer, 404)**
| Page | Section | In design | In app | Matches | Backend source | Status |
|---|---|---|---|---|---|---|
| Layout | Top strip (tagline, email, language switcher, currency badge) | yes | partial `components/minbar/shell/Header.tsx` | no | SID (tagline, email); existing currency cookie; 8-locale switcher | Partial |
| Layout | Sticky header (logo + Nisa logo, 7 nav links, search, account, cart, Donate, mobile menu) | yes | yes, Minber nav (`NAV` hardcoded); Nisa logo removed from the header (owner 2026-12-13: it stays on #هي_السند, the footer and the documents) | no | NEW SPC `shell.nav[]`; existing cart/search | Partial; nav set is a QUESTION (Q14) |
| Layout | Footer (brand, 3 columns, legal line 7071 / gazette) | yes | yes `Footer.tsx` (`COLUMNS` hardcoded) | no | SID (legal, contact, social) + SPC `shell.footer` | Partial |
| Layout | "Arabic only" notice | yes | no | n/a | not needed: the app is translated into 8 locales | Dropped (by design of the 8-locale rule) |
| 404 | Big 404 + Nisa logo, H1 + lead | yes | partial `components/minbar/states/StatusScreen.tsx` | no | SPC `notFound` | Partial |
| 404 | Search box | yes | no | — | existing `lib/minbar/public-search.ts` | Missing |
| 404 | 5 chips (home, projects, zakat, waqf, contact) | yes | 2 buttons | no | SPC links | Partial |
| 404 | "Start here" 3 project cards | yes | no | — | existing `listProjects()`; picks in SPC | Missing |
| 404 | `[...rest]` catch-all | yes | root fallback | equivalent | — | OK |

**1.2 Home `/`** (app: `app/[locale]/page.tsx`, `components/minbar/home/*`, `lib/minbar/home-layout*`)
| Section | In design | In app | Matches | Backend source | Status |
|---|---|---|---|---|---|
| 1 Hero slider (4 slides: tag, title, text, 2 buttons, numbered list) + trust strip | yes | yes `components/site/home/HeroSlider.tsx` (2026-12-13), plus a timer, pause, swipe and keys; the old hero shows only when no slide is active | yes | existing `Slide` + `/dashboard/slides`; `Slide.tag` + `SlideTranslation.tag` added; links resolved by `lib/minbar/slide-link.ts` | OK |
| 2 Trust strip (4 checks) | yes | no | — | SPC `home.trust[]` | Missing |
| 3 Quick donate (5 funds, 4 amounts, other, remind box, "Give $X") | yes | yes `QuickDonateBar.tsx` | partly | existing `GlobalSettings.quickDonation` + `/dashboard/quick-donation` | Partial; the remind box is Q1 |
| 4 Featured "close to goal" project | yes | no | — | existing Campaign (raised/goal, share mode); NEW home-layout section `featured` holding a campaign id | Missing |
| 5 "Campaigns awaiting you" (6 cards, 3-column grid) | yes | yes (rail) | partly | existing home-layout `lists.projects` + `/dashboard/homepage-layout` | Partial |
| 6 Three doors (zakat, waqf, #هي_السند) | yes | partial (separate banners) | no | SPC `home.doors[]` | Partial |
| 7 #هي_السند band (logo, text, chips, 2 buttons, 3 photos) | yes | no | — | SPC `home.hisanad` (text + image URLs) | Missing |
| 8 Impact numbers (4 counters) | yes (shown as "—") | partial (Minber figures hardcoded in `ImpactSections.tsx`) | no | NEW `GlobalSettings.impactStats` + dashboard screen | Partial; Q9 |
| 9 Mini zakat calculator (cash + gold × 2.5%) | yes | partial (banner, no inputs) | no | client-side; nisab from the NEW gold setting (Q10) | Partial |
| 10 "Where we work" (8 country chips) | yes | partial (3 Minber cards) | no | existing Category via home-layout `lists.categories` | Partial |
| 11 "From the field" (3 news cards) | yes | yes `NewsSection` | partly | existing Post + home-layout `lists.news` | Partial |
| 12 FAQ (4) | yes | yes | partly | existing `Faq` + `/dashboard/faqs` | Partial |
| App-only sections (verse, events, reels, courses, recurring, Ramadan, banners…) | no | yes | — | existing home-layout toggles | Keep the code; switch them off in the layout seed |

**1.3 Projects `/projects`** (app today: `/bagislar`, `ProjectsPage.tsx`)
| Section | In design | In app | Matches | Backend source | Status |
|---|---|---|---|---|---|
| Header (kicker, H1, zakat/waqf pills) | yes | partial (slider hero) | no | SPC `projects.header` | Partial |
| Search box | yes | no | — | client filter over `listProjects` | Missing |
| Sort (closest to goal, most supported, A–Z) | yes | no | — | existing raised/goal/priority; donor count derived | Missing |
| Grid/list toggle | yes | no | — | UI only | Missing |
| Category chips with counts | yes | yes | partly | existing Category + `lib/minbar/project-filters.ts` | Partial |
| Cards (image, tag, "near goal" badge, title, where, progress or note, 3 amounts, Donate, cart) | yes | yes `ProjectDonateCard.tsx` | partly | existing Campaign; NEW `Campaign.location`, `cardNote` (+ translations), `kind` (zakat/sadaqa/waqf/kafala) | Partial |
| Giving-doors band | yes | partial (ZakatBanner) | no | SPC `doors` (shared) | Partial |
| Route `/projects` (301 from `/bagislar`, `/campaigns`, `/category/[id]`) | yes | no | — | existing `lib/minbar/slug-routing.ts`, `proxy.ts` | Missing; redirects are Q7 |

**1.4 Project detail `/[slug]`** (+ `/project/[slug]` → 308; app today: `/bagislar/[slug]`, `ProjectDetail.tsx`)
| Section | In design | In app | Matches | Backend source | Status |
|---|---|---|---|---|---|
| Root URL + reserved-word list + 4 legacy slugs (`lib/data/legacy.ts`) | yes | yes: projects live at `/<locale>/<slug>` (`app/[locale]/[slug]`, `5283791`); `/bagislar/<slug>`, `/projects/<slug>` and `/المشاريع/<slug>` 301 there in one hop; reserved list (Round 0) also covers old live-site URLs; every URL of the live site (303) still lands on its page | yes | `app/[locale]/[slug]`, `lib/minbar/root-pages.ts`, `slug-routing.ts` | Done |
| Breadcrumb | yes | yes | partly | existing | Partial |
| Gallery (1 large + 3 thumbs) | yes | yes | partly | existing `Campaign.images`, `videoUrl` | Partial |
| Tags (category / where / type), H1, summary | yes | partial | partly | NEW `location`, `kind` (as in 1.3) | Partial |
| Share (WhatsApp, copy link, save heart) | yes | partial (`navigator.share`) | no | NEW `Favorite` (user ↔ campaign) for the heart | Partial |
| "About the project" + reports link | yes | yes | partly | existing `Campaign.description`, `Report` | Partial |
| "How your donation is spent" (3 steps) | yes | partial | no | SPC `project.howSpent[]` | Partial |
| "Raise funds in your name" | yes | no | — | NEW, via the ambassador / fundraiser backend (Q12) | Missing |
| Donate box (raised/goal/donors, 4 amounts, other, impact line, remind, gift, Donate, Add to cart, trust lines, mobile sticky bar) | yes | yes `DonationPanel.tsx` | partly | existing `suggestedDonations`, share mode, `donorCount`, gift fields | Partial; remind is Q1 |
| Related projects (4) | yes | yes | partly | existing `getProjectPageContent` | Partial |
| App extras (updates, comments, project FAQ, SEO JSON-LD) | no | yes | — | existing | Keep |

**1.5 Zakat `/zakat`** (app today: `/zakat-calculator`, `components/minbar/zakat/*`)
| Section | In design | In app | Matches | Backend source | Status |
|---|---|---|---|---|---|
| Hero "one in forty", verse, 2 buttons, 40-square grid | yes | partial | no | SPC `zakat.hero` | Partial |
| "Distribute your zakat" (amount, 5 suggestions, #هي_السند share, 5-country split, "split evenly", → one cart line per part) | yes | no | — | existing cart zakat lines (`lib/minbar/cart.ts`); NEW SPC `zakat.split` mapping each country to a Category/Campaign | Missing |
| "Eight categories" ring | yes | no | — | SPC `zakat.ring[]` | Missing |
| "Remind me of my hawl" (Hijri month, WhatsApp/email) | yes | no | — | NEW `ZakatReminder` model + cron + `ZAKAT_HAWL_DUE` trigger | Missing |
| 6-question calculator, result, nisab gauge | yes | yes (different form) | no | existing `lib/minbar/zakat-calculation.ts`; NEW gold-price / nisab setting (Q10) | Partial |
| FAQ + "question not here?" WhatsApp + 3 links | yes | partial | partly | existing `Faq` with page `zakat`; SID WhatsApp | Partial |

**1.6 Gift `/gift`** (app: wizard `components/minbar/gift/*`, `/dashboard/gift/settings`, disabled by default)
| Section | In design | In app | Matches | Backend source | Status |
|---|---|---|---|---|---|
| Hero | yes | yes (wizard hero) | no (the app is a 4-step wizard; the design is one page) | SPC `gift.hero` | Partial |
| Occasions (6, with colours and default text) | yes | yes (9, "شكر" missing) | partly | existing `GIFT_OCCASIONS` → move into GiftSettings (with colour and default text) | Partial |
| Gift choice (4) + 4 amounts | yes | yes | partly | existing `GiftSettings.impactGifts` | Partial |
| To, from, message, show amount | yes | yes | partly | existing `DonationItem.gift*` | Partial |
| Delivery (WhatsApp, email, print myself; now / on the day / chosen date) | yes | yes (no "print myself") | partly | existing `GIFT_CHANNELS`, `giftSendAt`; NEW `PRINT` channel | Partial |
| Live card preview + "Gift $X" | yes | yes `GiftCardView.tsx` | partly | existing | Partial |
| Recipient view `/gift/open/[kind]/[id]` | no | yes | — | existing | Keep (restyle) |

**1.7 Cart `/cart`** (one page: basket → details → payment → thanks; app: `/cart`, `/checkout`, `/success*`, `/payment-*`)
| Section | In design | In app | Matches | Backend source | Status |
|---|---|---|---|---|---|
| Step bar on one page | yes | across 3 routes | partly | — | Partial; Q7 (`/checkout` → `/cart`) |
| Cart rows (kind tag, title, remind/gift line, ×1–3, remove) | yes | yes | partly | existing `MinbarCartItem`; NEW line quantity | Partial |
| Empty cart + 3 shortcuts | yes | yes | partly | SPC | Partial |
| "Repeat your last donation" | yes | no | — | existing donation history (`/api/users/me/account-summary`) | Missing |
| Donor details (Google / email code / guest) | yes | yes | partly | existing auth, OtpCode | Partial |
| "Hide my name" | yes | no | — | NEW `Donation.anonymous` | Missing |
| "Remind me of my zakat date" | yes | no | — | NEW `ZakatReminder` (as 1.5) | Missing |
| Payment methods: card / Apple-Google Pay / PayPal / IBAN | yes | card only (Albaraka/PayFor/Stripe) | no | existing routing `lib/donations/payment-routing*.ts` | **PayPal and IBAN checkout dropped (rule)**; Apple/Google Pay is Q2 |
| Turkish card → TRY, decline recovery | yes | partial | partly | existing routing + ExchangeRateSnapshot | Partial |
| Receipt panel (lines, operations tip 0/5/10/15% with zakat excluded, total, receipts per intention) | yes | partial (fixed team-support amounts) | partly | existing `GlobalSettings.suggestedTeamSupport`; NEW percent mode + zakat exclusion; per-intention receipts (Q11) | Partial |
| Done step (thanks, receipt / certificate / tracking links, create-account prompt, #هي_السند share card) | yes | yes `SuccessPage.tsx` (gateway return URLs) | partly | existing | Partial; Q7 (result pages) |
| `/success*`, `/payment-failed`, `/payment-cancelled`, `/payment-processing`, `/donation-failed` | no | yes | — | existing gateway returns | Keep (restyle to the design's done/failed step) |
| `/recurring-donation` | no | yes | — | existing Subscription | Keep; Q1 |

**1.8 Account `/account`** (app: `/account` → `/profile?tab=…`, `components/minbar/account/*`)
| Section | In design | In app | Matches | Backend source | Status |
|---|---|---|---|---|---|
| Header + 7 tabs | yes | yes (8 Minber tabs) | no | existing `PROFILE_TABS` | Partial |
| Overview (this year's total, zakat and waqf tiles, "where your giving went", zakat date, circle, repeat last) | yes | partial | no | existing `getAccountSummary` (per-type/year derived); NEW project status for the tracker | Partial |
| My receipts (filter by type, PDF, annual combined receipt) | yes | partial | partly | existing DonationReceipt; NEW annual receipt (Q11) | Partial |
| My waqfs (plaque cards, + new waqf) | yes | no | — | existing `DonationWaqfItem`, certificates | Missing |
| My reminders (pause) | yes | no (real subscriptions) | no | existing Subscription + SubscriptionServiceRequest; reminders are Q1 | QUESTION |
| My zakat (saved calculation, hawl, past zakat) | yes | no | — | NEW `ZakatCalculation` (saved) + `ZakatReminder` | Missing |
| My circles and pages | yes | no | — | NEW (Q12) | Missing |
| Settings (name, email, WhatsApp, currency/language, hide name, reports) | yes | partial | partly | existing User fields; NEW `User.hideName` | Partial |
| Subscriptions, saved cards, requests, support tabs | no | yes | — | existing | Keep (fit them into the design's tabs) |
| `/auth/*` sign-in pages | no | yes | — | existing | Keep (restyle with design components) |

**1.9 News `/news`** (tabs News · Blog · Reports; app: `NewsPage.tsx`, separate `/blog`)
| Section | In design | In app | Matches | Backend source | Status |
|---|---|---|---|---|---|
| Hero (kicker + two-part H1) | yes | partial | no | SPC `news.hero` | Partial |
| Tab bar `?tab=` | yes | no (two routes) | no | — | Missing; Q8 (`/blog`) |
| Featured news card | yes | no | — | existing Post; NEW `Post.featured` | Missing |
| News grid, 3 columns (tag · date) | yes | partial (one-column list) | no | existing `listNews()`; NEW `Post.tag` | Partial |
| Blog tab (big coloured word, tag · date, excerpt) | yes | partial at `/blog` | no | existing Post/PostCategory; NEW `Post.bigLabel`, `Post.tone` | Partial |
| Reports tab: impact report (title, video) | yes | no | — | existing `Report` + NEW JSON fields (summary, video, per-country activities); editable at `/dashboard/reports` | Missing |
| Country chips → activity pills (`RAMADAN_2026`) | yes | no | — | same NEW Report fields | Missing |
| 3 link cards (qurbani report, project reports, archive) | yes | no | — | existing Post, Category, `listReports()` | Missing |
| "Stay informed" (WhatsApp, Telegram, email) | yes | no | — | SID (Telegram empty today) | Missing |

**1.10 Article `/blog/[slug]`** (app: `/blog/[postId]`, `ArticleDetail.tsx`)
| Section | In design | In app | Matches | Backend source | Status |
|---|---|---|---|---|---|
| Back link (blog or news, by kind) | yes | partial | no | existing news category | Partial |
| Tag pill + date + reading time | yes | partial | no | existing `Post.category`, `createdAt`; reading time derived | Partial |
| H1 + byline (logo, "content team") | yes | yes / partial | partly | existing; SID logo | Partial |
| Font-size controls | yes | no | — | UI only | Missing |
| Cover + caption | yes | partial | no | existing `Post.image`; NEW `imageCaption` | Partial |
| Body + pull-quote | yes | partial (no blockquote) | no | existing `Post.content`; NEW renderer support for blockquote | Partial |
| Related project card | yes | no (`Post.campaignIds` exists, unused) | — | existing | Missing |
| Share (WhatsApp, copy) | yes | partial | no | UI | Partial |
| Related articles + "1552" waqf card | yes | no (`listRelatedArticles()` exists, unused) | — | existing + SPC card | Missing |
| SEO, JSON-LD, editorial FAQ, slug redirects | no | yes | — | existing | Keep |
| `/blog/category/[categoryId]` | no | yes (legacy axios page) | — | existing | QUESTION Q8 |

**1.11 Receipt `/receipt/[ref]`** (app: `/receipt/[donationId]`, `ReceiptSheet.tsx`, copy at `/dashboard/certificates`)
| Section | In design | In app | Matches | Backend source | Status |
|---|---|---|---|---|---|
| Toolbar (print / PDF) | yes | yes | partly | existing | Partial |
| Letterhead (2 logos, legal name, MSN 7071) | yes | yes (shows the tax number) | partly | existing `receiptOrg`; SID registry | Partial |
| Title + number + Gregorian · Hijri date | yes | yes (Gregorian only) | partly | existing `DonationReceipt.receiptNo` (`HSV-RCP-…`); NEW Hijri date | Partial |
| Donor box / payment box (3D Secure) | yes | yes | partly | existing Donation | Partial |
| Items table + total | yes | yes (+ amount in words) | partly | existing DonationItem | Partial |
| Zakat-separate note | yes | yes (`legalNote`) | text differs | existing `certificateCopy` | Partial (seed design text) |
| Footer + QR "verify" | yes | partial (verify code as text) | no | existing `verifyCode`; NEW QR + public verify route | Partial |
| Turkish second copy | no | yes | — | existing | Keep |

**1.12 Certificate `/certificate/[ref]`** (app: `/certificates/thanks/[donationId]`, `/certificates/waqf/[certificateId]`)
| Section | In design | In app | Matches | Backend source | Status |
|---|---|---|---|---|---|
| Toolbar + "show amount" toggle | yes | partial | no | NEW toggle (stored on Certificate) | Partial |
| Logos | yes | yes | partly | existing | Partial |
| Kind label (waqf, zakat, #هي_السند, sadaqah jariyah) | yes | no (fixed motto) | no | existing line kind; NEW label logic + copy | Missing |
| Title + "certifies that" + name | yes | yes | text differs | existing `certificateCopy` | Partial (seed design text) |
| "Contributed to «project» with X" | yes | partial (thanks: no project/amount; waqf: yes) | no | existing `Certificate.amount`, DonationItem → campaign | Partial |
| Footer: number, Gregorian · Hijri date, signature, QR | yes | waqf yes; thanks **no** number/date (props not passed) | partly | existing `serial`, `issuedAt`; NEW Hijri + QR | Partial (bug: thanks page omits serial and date) |
| One route for both types | yes | two routes | — | — | QUESTION (PORT_PLAN row 17) |

**1.13 Legal**
| Page | Section | In design | In app | Matches | Backend source | Status |
|---|---|---|---|---|---|---|
| `/privacy` | Kicker + H1 + KVKK lead | yes | partial | no | NEW SPC `legal.privacy` (editable rich text) | Partial |
| `/privacy` | Numbered sticky contents + "question about your data?" CTA | yes | partial | partly | UI + SPC | Partial |
| `/privacy` | 7 numbered sections (fuller KVKK text) | yes | 6 Minber sections | no | SPC (seeded from the design; legal review) | Partial; Q18 |
| `/terms`, `/cookie-policy`, `/donation-policy`, `/accessibility` | whole page | no | yes (`LegalPage.tsx`, i18n `legal.*`) | — | SPC, same legal layout as privacy | Keep (restyle, move text into SPC) |

**1.14 Already-ported pages (layout OK, copy static)**
| Page | Section | In design | In app | Matches | Backend source | Status |
|---|---|---|---|---|---|---|
| Qurbani | Hero + report button | yes | yes | partly (report title vs fixed "2026 report") | SPC + existing Report (explicit picker in SPC) | Partial: text editable (Round 0); report picker in Round 5 |
| Qurbani | Countdown (Eid date, deadline) | yes | yes | yes | NEW `GlobalSettings.qurbaniSeason` (today a constant in `lib/minbar/qurbani-season.ts`) | Partial: deadline text editable (Round 0); Eid date still a constant (Round 5) |
| Qurbani | Intentions, animals, countries, names, summary | yes | yes | partly (prices from campaigns) | existing Campaign/Category (`pageTemplate=qurbani`); SPC labels | OK (data from campaigns; labels editable, Round 0) |
| Qurbani | Journey (4), FAQ (4) | yes | yes | yes | existing CategoryInfoCard, Faq | OK |
| Qurbani | "Slaughter done" message | yes (email) | no | — | NEW staff action + `QURBANI_DONE` trigger | Missing |
| Waqf | Hero + timeline 1552 → ∞ | yes | yes | partly | SPC `waqf.nodes[]`; SID legal | OK: text editable; registry and gazette from the site identity (Round 0) |
| Waqf | Designer: purpose, shares, who, plaque + total | yes | yes | partly (no once/monthly toggle; $100 vs $50) | existing `lib/minbar/waqf.ts`; NEW price/chips setting read by the order API | Partial; Q4, Q1 |
| Waqf | Waqf circle band | yes | static example | partly | NEW `WaqfCircle` + `WaqfCircleMember` | Partial; Q12 |
| Waqf | Registry "waqfs working now" | yes | yes | partly | existing campaigns of the waqf category; NEW optional status | OK (data) |
| Waqf | "Before you endow" + FAQ | yes | yes | partly (monthly question dropped) | existing Faq + SPC | Partial: text editable (Round 0); the monthly-reminder question waits for Q1's reminder (Round 5) |
| She is the support | Hero, "who" heading | yes | yes | yes | SPC (text + 3 images) | OK: text and the 3 hero photos editable (Round 0) |
| She is the support | Persona tabs + panel (tag, phase, where, priority, goal note) | yes | partial (labels from cards by position) | no | NEW SPC `personas[]` `{campaignId, who, short, tag, phase, where, priority, goalNote, image}` | Partial |
| She is the support | "What your gift makes" amounts + zakat checkbox | yes | partial | partly | NEW per-amount labels + `Campaign.acceptsZakat` | Partial |
| She is the support | Pledge (4), women of impact (3) | yes | yes | yes | SPC (`women[]` with postId; today hardcoded slugs) | Partial: text editable (Round 0); article links are still fixed slugs (Round 5) |
| She is the support | Ambassador text + example + "create your page" | yes | partial (inbox request) | partly | existing Referral + NEW self-service fields | Partial; Q12 |
| Get involved | Hero + 4 doors | yes | yes | yes | SPC | OK: text editable (Round 0) |
| Get involved | Volunteer form + attachment | yes | yes (no attachment, flattened into Message) | partly | NEW `VolunteerApplication` + private upload + dashboard screen | Partial |
| Get involved | Stay informed (4 channels) | yes | 2 shown | partly | SID social links | Partial: links from the site identity (Round 0); only configured accounts show |
| About us | Hero, vision, mission, values, goals, why women, role models, rights | yes | yes | yes | SPC lists | OK: text and hero photo editable (Round 0) |
| About us | Registry card, documents/catalogue, transparency | yes | yes | yes | SID; existing Booklet, BankAccount | OK (registry and video from the site identity, Round 0) |
| Search | Title, input, popular terms, pages group | yes | yes | yes | SPC (`popular[]`, `pages[]`) | Partial: text editable (Round 0); the pages list is still in code (Round 6) |
| Search | Project and post results | yes | yes | yes | existing `searchPublicContent` | OK |
| Bank accounts | Hero, filter, list, 3 steps, card line | yes | yes | yes | existing BankAccount; SPC text; SID WhatsApp | OK: text editable, WhatsApp from the site identity (Round 0); Q15 open |
| Contact | Hero + 4 channel cards, map, follow us, "before you write" | yes | yes | partly (address script, 1 social) | SID + SPC | Partial: text editable, channels from the site identity (Round 0); address script and social chips as in 1.14 notes |
| Contact | Form (6 topics) | yes | yes | yes | existing Message / inbox | OK |

**1.15 Emails** (design `emails/templates.ts`, 23 templates; app: `EmailTemplate` + `MessageTrigger` + `dispatchEvent()`)
| Key | In app now | Backend source | Status |
|---|---|---|---|
| `receipt` | yes (`DONATION_PAID`) | existing; NEW variables (receipt no., card last 4); WhatsApp text | Partial |
| `failed` | yes (`DONATION_FAILED`) | existing | Partial (seed design body) |
| `welcome` | yes (`USER_REGISTERED`) | existing | Partial |
| `otp` | yes (built in code, ar + en only) | existing `lib/auth/donor-login-email.ts`; add 6 locales | Partial |
| `gift_recipient` | yes (built in code) | existing `lib/donations/gift-delivery.ts` | Partial |
| `reminder_on/due/off` | closest: `SUBSCRIPTION_CREATED` / `DONATION_LAPSED` / `SUBSCRIPTION_CANCELLED` | existing, or NEW per Q1 | QUESTION |
| `zakat_receipt` | inside `DONATION_PAID` | NEW zakat branch or event | Missing |
| `waqf_plaque` | certificate attached to `DONATION_PAID` | NEW `WAQF_CERTIFICATE_ISSUED` | Partial |
| `periodic_report` | manual campaign (`update-campaign.ts`) | NEW `REPORT_PUBLISHED` | Partial |
| `cart` | no | NEW `CART_ABANDONED` + cron | Missing |
| `zakat_remind` | no | NEW (`ZakatReminder` cron) | Missing |
| `qurbani_ok`, `qurbani_done` | no | NEW events | Missing |
| `gift_sender` | no | NEW event | Missing |
| `circle_invite`, `circle_done`, `amb_new` | no | NEW (Q12) | Missing |
| `annual` | no | NEW cron + combined PDF | Missing |
| `volunteer`, `contact` | no auto-reply | NEW events on `/api/messages` and VolunteerApplication | Missing |
| `bank` | no | QUESTION Q16 (manual donation from the IBAN list) | QUESTION |
| `/emails` preview page + `/api/emails/[key]` | no | existing `/api/templates/email/preview` (login) | QUESTION Q6 |

Facts that shape the email work:
- `EmailLayout` exists but nothing reads it.
- The design shell is already copied as `brandEmailHtml()` in `lib/templates/font.ts`, but only emails built in code use it.
- `automaticEmailHtml()` caps headings at 22px.
- `dispatch.ts` refuses to send in a locale whose template translation is missing.
- No template rows are seeded today.

## 2. Shared backend to build (NEW)
1. **SitePageContent (SPC).** **Built in Round 0.** Model `SitePageContent { id (page key), content Json, revision, updatedAt }` (`prisma/schema.prisma`), following the gift settings pattern (revision check, audit log).
   - **How it works:** a page's text is its i18n namespace `sitePages.<key>` in all 8 locales. The row stores only what an admin changed: `{ text: { <locale>: <partial tree> }, images: { <slot>: <url> } }`. `i18n/request.ts` (server `getTranslations`) and `components/minbar/MinbarMessages.tsx` (client messages) lay it over the message files, so an empty row is the design. Pages registered in `lib/site-pages/registry.ts` (with their image slots and the design photo as default).
   - **Safety:** saving refuses text that drops or renames a `{argument}` or rich-text tag, has unbalanced braces or fails ICU parsing (`lib/site-pages/tree.ts`, `lib/site-pages/service.ts`). Image values must be a path under `public/`, a Cloudinary upload or the site's own host, so `next/image` can load them.
   - **Cache:** read once per 5 minutes (`unstable_cache`, tag `site-pages`); a dashboard save expires the tag at once.
   - **Dashboard:** `/dashboard/site-pages` (permission `siteContent`, sidebar "محتوى صفحات الموقع"): one screen per page with a tab per language, every string with the design text as placeholder and the Arabic source above it, image upload per slot, "restore the design text". API: `/api/admin/site-pages/[key]`.
   - Each later round adds its page to the registry and its strings/images to `sitePages.<page>`; no new model is needed per page. The rest of the original plan text follows.
   - Original plan:
   - Reader: `lib/minbar/site-page-content.ts`, which falls back to the current `sitePages.*` messages.
   - Dashboard: `/dashboard/site-pages/[key]`, with a typed form per page that lists its sections.
   - Seeded from the design's inline copy.
   - Keys: `shell`, `home`, `projects`, `project`, `zakat`, `gift`, `cart`, `account`, `news`, `notFound`, `legal.*`, plus the 8 ported pages.
2. **SiteIdentity (SID).** **Built in Round 0**, as the `SitePageContent` row `identity` (not `GlobalSettings`, so it shares the cache and revision logic): contact, social (YouTube, Instagram, Facebook, X, Telegram), registry/gazette/tax number, about video. `lib/site-config.ts` is the fallback. Dashboard `/dashboard/site-pages/identity`, API `/api/admin/site-identity`, reader `getSiteIdentity()`.
   - **Wired so far:** the about, contact, get-involved, waqf and bank-accounts pages. **Still on `SITE_CONFIG`:** the header and footer (client components; Round 1 passes the identity from the layout), home WhatsApp links and the zakat calculator (Rounds 1–2), certificates and receipts (Round 4), schema.org identity and email shell (Rounds 1 and 7).
3. **Campaign fields:** `location`, `cardNote`, `kind`, `acceptsZakat`, and per-amount labels (with translations).
4. **Post fields:** `featured`, `tag`, `bigLabel`, `tone`, `imageCaption`.
5. **Slide field:** `Slide.tag`.
6. **Report fields:** impact JSON (summary, video, per-country activities).
7. **Settings in `GlobalSettings`:** `impactStats`, `qurbaniSeason`, `zakatNisab` (gold price), and the waqf price and share chips.
8. **New models:** `ZakatReminder`, `ZakatCalculation`, `Favorite`, `VolunteerApplication` (with a private upload), `WaqfCircle`/`WaqfCircleMember`, and ambassador fields on `Referral` (Q12).
9. **Donation and user flags:** `Donation.anonymous`, `User.hideName`, a cart line quantity, a team-support percent mode, a QR verify route, and Hijri dates in documents.
10. **Seed script** (`prisma/seed-design.ts`, `npm run db:seed:design`), idempotent. **Round 0 built the first part:** the 8 categories, 16 projects (with en/tr titles, amounts, images, and the 4 legacy slugs as previous slugs), 9 news/blog posts (with the pull-quote and related project), 4 hero slides and the 4 home FAQs, all as drafts with nothing raised (Q17). Rows that exist are never overwritten. The design's project slug `qurbani` is seeded as `qurbani-sacrifices`: its own `/qurbani` page shadows it. Fields with no column yet (where, note, type, slide tag) stay in `prisma/seed-design/data.ts` for the rounds that add them. Planned contents:
    - the design's categories and 16 projects (Q17), posts, FAQs and slides
    - the home layout
    - SPC and SID
    - the legacy slug redirects
    - the email templates and triggers
11. **Message triggers:** the new `MessageTriggerEvent` values listed in 1.15.
12. **Reserved project slugs.** **Built in Round 0:** `lib/minbar/reserved-slugs.ts` lists every page folder, every route slug (current and legacy), the design's routes and system prefixes. Campaign and super-category slugs can no longer take one of these words (content editor, campaign create/update, translations); a test fails when a new page folder is not in the list (`npm run test:site-pages`).

## 3. Work in rounds (3–4 pages each)
Every round ends with typecheck, lint, one commit per logical task, a `BASE_FIXES.md` line for any shared fix, all 8 locales (fr, id, pt, es, de machine-translated and listed in `TRANSLATIONS_TO_REVIEW.md`), and a side-by-side check against the design at 1440 and 390 px.

- **Round 0, foundation (no page): Done 2026-12-09.** SPC model, reader and dashboard; SID; the seed script (categories, projects, posts, FAQs, slides); the reserved-slug list. The 8 ported pages now read their text, photos and contact/legal details from the dashboard (1.14). Checked on a throwaway database: dashboard edits in ar and en appear on the public pages, invalid text and emails are refused, clearing a field restores the design, no overflow at 390 px.
- **Round 1:** shell (header, footer, 404 + `[...rest]`), home. Covers `Slide.tag`, `impactStats` and the home-layout `featured` section.
  - **Since 2026-12-14 the rounds follow the approved demo and its checklist** (plan Rounds A–G; item-by-item status in `docs/CHECKLIST_STATUS.md`). **Round C (projects) done 2026-12-14:** projects at the site root, a countdown, the distinct-donor line, chosen other projects, a donation box inside articles, and search and sort on the list (`5283791`, `fe8d0c2`, `5f4b587`, `2b6db56`). **Round A (shell) done** except dark mode, the sitemap page and per-page hreflang. **Round B (home) done 2026-12-14:** trust strip, urgent appeal, curated campaigns, impact numbers, mini zakat, the map, the "ابنِ عطاءك بيدك" scene, achievements and the videos page, Ihsan ambassadors and the live donations notice, each fed by the dashboard (`641e694`, `3edee9e`, `0974d5d`, `22c3da3`, `0742341`).
- **Round 2:** projects, project detail (root slug, `/project/*` 308, legacy redirects), zakat. Covers the Campaign fields, `Favorite`, `ZakatReminder` and the nisab setting.
- **Round 3:** cart (one-page flow + gateway result pages restyled), gift, account. Covers `anonymous`/`hideName`, line quantity, tip percent, `ZakatCalculation` and the account tabs.
- **Round 4:** news (tabs + reports), article, receipt, certificate. Covers the Post and Report fields, QR verify, Hijri dates and the certificate serial bug.
- **Round 5:** legal (privacy + the 4 app-only legal pages), qurbani, waqf, she-is-the-support. These move to SPC and get the left-out features: qurbani season setting and slaughter done, waqf price setting and reminder, circles and ambassadors per Q12, personas.
- **Round 6:** get-involved (VolunteerApplication + attachment), about-us, contact-us, search, bank-accounts. The last three are copy-to-SPC only, so it is a light round.
- **Round 7:** emails. Seed the 23 templates as `EmailTemplate` + `MessageTrigger` rows in 8 locales, wire `EmailLayout` with the design shell, add the new events and crons, update the OTP email to all locales, and add the preview page (Q6).

## 4. QUESTIONS (do not act until answered)

**Answered 2026-12-09:**
- **Q1:** both. Keep real recurring payments, and add a "reminder only, no charge" option (new reminder model, cron, and the `reminder_on/due/off` emails).
- **Q3:** a new `SitePageContent` store with a dashboard form per page (built in Round 0).
- **Q9:** impact numbers are typed in a dashboard setting; empty shows "—" as in the design.
- **Q13:** the header matches the design exactly; "monthly giving" and "blog" move to the footer.
- **Q17:** design content is seeded as drafts with nothing raised.

**Still open:**
- **Q2 Apple / Google Pay** through Stripe wallets: include? PayPal and the IBAN checkout are dropped by rule; the design's IBAN option becomes a link to `/bank-accounts`.
- **Q4 Waqf share price:** $100 (server) or $50 (design)?
- **Q5 Translations.** The design copy is Arabic (plus some en/tr). fr, id, pt, es and de will be machine translations awaiting native review. OK?
- **Q6 `/emails` preview:** public, dashboard only (recommended), or dev only?
- **Q7 Old routes:** 301 `/bagislar*`, `/campaigns`, `/campaign/[id]`, `/category/[id]`, `/zakat-calculator`, `/msharya-alqds-alwqfy`, `/volunteer`, `/checkout` → `/cart`, `/profile` → `/account`? Keep `/become-a-partner`, `/ramadan`, `/recurring-donation`?
- **Q8 `/blog`:** redirect to `/news?tab=blog`? And what happens to `/blog/category/[id]`?
- **Q10 Nisab:** a gold price typed in the dashboard, or a live feed (which needs a new provider key)?
- **Q11 Receipts:** one receipt per intention (zakat / sadaqah / waqf) as in the design, and an annual combined receipt? Keep the app's `HSV-RCP-YYYY-NNNNNN` number format?
- **Q12 Circles and ambassadors.** BASE_PLAN decision 5 says ambassadors reuse Referrals and waqf circles are "for later". The new brief asks for full backends. Build self-service ambassador pages on Referral, and a new WaqfCircle model, now?
- **Q14 Shell order:** the design's header links (about, projects, waqf, zakat, #هي_السند, news, get involved). Confirm.
- **Q15 Bank accounts:** Turkish site only (design) or every locale (today)?
- **Q16 `bank` email:** send it when staff record a manual donation from the IBAN list?
- **Q18 Privacy text:** use the design's KVKK text pending legal review, and write matching text for terms, cookies, donation policy and accessibility?
