# Checklist status (Website-Checklist.pdf, 161 items)

One row per item of the foundation's acceptance checklist, by its number in the PDF, so the
"تم" column can be ticked from here. Updated at the end of every round.

**Status words**
- **Done**: built and checked on the local demo (Arabic and English, desktop and phone). The commit is named.
- **Changed**: done differently from the checklist, by the owner's decision (the reason is given).
- **Foundation**: needs a file, a fact or a decision from the foundation; the site is ready to take it.
- **Planned (Round X)**: not built yet; the round is in the plan.
- **Server**: works behind the page; to be tested on the deployed site.

Last updated: 2026-12-16, after Rounds F and G (fundraising pages, emails, accessibility, contrast, leftover Minber texts).

## 1. Fonts (1–8)

| # | Item | Status | Note |
|---|------|--------|------|
| 1 | Arabic in Thmanyah Serif Display only | Done | `b66f324`: also receipts, certificates, gift card |
| 2 | The five Thmanyah weights, self-hosted | Done | `048641c`. The files are licensed and kept out of git: upload them with each deploy |
| 3 | Weight use (Black/Bold titles, Medium subtitles, Regular text) | Done | `048641c` |
| 4 | Turkish/Latin font from the foundation | Foundation | Waiting for the font file (see 146) |
| 5 | Urdu font | Foundation | Urdu pages use Noto Naskh Arabic (self-hosted, free licence) with a taller line; the foundation picks the final Urdu font |
| 6 | Subtitles never larger than their title | Done | Checked on 18 pages at 1440 and 390 px: no subtitle is larger or heavier than its heading |
| 7 | Kashida only in decorative titles | Done | No decorative kashida anywhere; the only ـ are the usual بـ/لـ before a number, so search engines and screen readers read clean text |
| 8 | woff2 with a fallback, no layout jump | Done | `048641c` (`font-display: swap`) |

## 2. Identity, colours, dark mode (9–14)

| # | Item | Status | Note |
|---|------|--------|------|
| 9 | #هي_السند colour palette | Done | `tailwind.site.config.ts` from `lib/site-config.ts` |
| 10 | Calm light default | Done | |
| 11 | Optional dark mode from the footer | Done | `aea8d65`: footer switch, kept on the device, applied before paint; photos and videos keep their colours |
| 12 | Logo, favicon, dark-mode logo | Foundation | A dark-mode logo file is needed |
| 13 | One spelling of the name | Done | حُرّم everywhere (owner's decision, 2026-12-14) |
| 14 | One icon set | Done | Public pages use one line-icon style: lucide (2 px stroke, round caps) and the design's inline SVGs drawn the same way |

## 3. Header and navigation (15–21)

| # | Item | Status | Note |
|---|------|--------|------|
| 15 | Top strip: phone, email, language, currency, sign-in | Done | `b66f324` |
| 16 | Language picker with code and name | Done | `b66f324`, for all 9 languages |
| 17 | Currency picker with code and symbol | Done | `b66f324`; the 12-currency list is Round D (30) |
| 18 | Main menu as on the live site | Done | `b66f324`, `1ef522b` (no "نساء الإحسان"/"الأوقاف" items) |
| 19 | Search, cart, donate button | Done | |
| 20 | Phone bottom bar | Done | `8f01a24`: account, projects, home, waqf, cart, zakat |
| 21 | Skip link | Done | `4ae447b` |

## 4. Languages (22–29)

| # | Item | Status | Note |
|---|------|--------|------|
| 22 | Six languages including Urdu | Done | Urdu added (2026-12-16): ar, tr, en, fr, ur, es, plus id, pt and de |
| 23 | Direction per language | Done | Arabic and Urdu RTL, the rest LTR |
| 24 | Complete translation of every page | Done | `277717c`: the Minber texts visitors still saw are replaced in all 8 languages, and the old /msharya-alqds-alwqfy page 301s to /waqf. Machine translations are listed in `docs/TRANSLATIONS_TO_REVIEW.md` |
| 25 | Same paths as the live site, broken ones fixed | Done | `4ef154e`: all 303 live URLs redirect in one step; a test keeps them working |
| 26 | Suggest the visitor's language, no forced redirect | Done | `b581f2b` |
| 27 | One agreed term per language | Foundation | Needs the foundation's glossary |
| 28 | Native review before publishing | Foundation | See 159 |
| 29 | Bank accounts on the Turkish site only | Done | `b66f324` |

## 5. Currencies (30–36)

| # | Item | Status | Note |
|---|------|--------|------|
| 30 | Twelve currencies | Done | `706bf2c`: TRY, USD, EUR, GBP, SAR, QAR, AED, OMR, JOD, KWD, EGP, MAD; CAD, AUD and BHD retired (old donations still print) |
| 31 | Currency from the visitor's country | Done | `706bf2c`: suggested from the country on the first visit, kept once the visitor picks another |
| 32 | Rounded suggested amounts per currency | Done | `706bf2c`: e.g. 350 / 750 / 1500 QAR; per-currency amounts set by an admin stay exact |
| 33 | Symbol placement and thousands separators | Done | `706bf2c`: the language's own placement and separators; Arabic signs on the Arabic site, ISO codes elsewhere |
| 34 | Rate source (Turkish central bank) | Changed | `706bf2c`: pegged currencies at their fixed rate; the others from the existing hourly rate service (ExchangeRate-API), not the central bank |
| 35 | Rate safety valves | Done | `706bf2c`: never zero; a jump over 10% is held until accepted in Dashboard > Cart settings > Exchange rates; a rate older than 36 h hides the currency (visitors see USD) |
| 36 | Non-pegged currencies are display-only | Done | `d8ff289`: GBP, KWD, EGP and MAD are never charged by the Turkish banks; the charge line shows the amount that binds |

## 6. Turkish cards and the lira (37–44)

| # | Item | Status | Note |
|---|------|--------|------|
| 37 | Cards issued in Turkey charged in TRY | Done | `d8ff289`: stage 1 detection (41); stage 2 waits for Ziraat's BIN service (42) |
| 38 | Charge currency for foreign cards | Done | `d8ff289`: Ziraat charges TRY as TRY, EUR as EUR, the rest in USD, as far as `ZIRAAT_CURRENCIES` (from the foundation, 160) allows |
| 39 | "You will be charged X" line before paying | Done | `d8ff289`: with a quiet note that the bank may add an exchange difference |
| 40 | "Continue in ₺" when the bank refuses the currency | Done | `4ae447b` (failure page); final wiring with Ziraat's refusal code (43) |
| 41 | Card detection, stage 1 (country or +90 phone) | Done | `d8ff289` |
| 42 | Card detection, stage 2 (3D Pay + BIN) | Foundation | The Ziraat gateway is built (`5d44189`) and waits for its keys and BIN service |
| 43 | The bank's currency-refusal code | Foundation | Ziraat to send it |
| 44 | What is stored with each donation | Server | Display amount, charged currency and amount, rate (Ziraat and PayFor rows); to check on the deployed site |

## 7. Hero slider (45–54)

| # | Item | Status | Note |
|---|------|--------|------|
| 45 | Full-width photo, Ken Burns, soft transition | Done | `4c73c5c` |
| 46 | Slide titles list on desktop | Done | `4d87663`, `4c73c5c` |
| 47 | Autoplay pauses on hover, focus and touch | Done | `4d87663` |
| 48 | Swipe on phones, good phone crop | Done | `4d87663`; the crop depends on the photos (153) |
| 49 | Dark gradient behind the text | Done | |
| 50 | Donate and details buttons per slide | Done | |
| 51 | Named arrows and dots, keyboard | Done | `4c73c5c` |
| 52 | First slide loads first, the rest later | Done | |
| 53 | Reduced motion stops motion and autoplay | Done | |
| 54 | 3 to 6 slides, Thmanyah Black title | Done | Slides are managed in Dashboard → Slides |

## 8. Home page (55–61)

| # | Item | Status | Note |
|---|------|--------|------|
| 55 | Section order | Done | `641e694`; the order and each section's on/off switch are in Dashboard → Homepage layout |
| 56 | Trust strip, provable facts only | Done | `641e694`; registry number and founding year show only when filled in |
| 57 | Urgent appeal (red when picked, green "close to goal" when automatic) | Done | `641e694` |
| 58 | Curated campaigns, 6 at most | Done | `641e694` |
| 59 | Impact numbers with a count-up | Done | `641e694`; the figures are typed in Dashboard → Site identity (150) |
| 60 | Quick donate in one line, no "monthly" | Done | `823b9bf` |
| 61 | Live donations notice, real donations only, with close | Done | `22c3da3`; on/off in Dashboard → Donation ticker |

## 9. Map, scene, achievements, ambassadors (62–71)

| # | Item | Status | Note |
|---|------|--------|------|
| 62 | Interactive map (countries, counts, arcs from Istanbul, tour, click for projects) | Done | `641e694`; a country appears once a category has its country code |
| 63 | "ابنِ عطاءك بيدك" scene (child and village) | Done | `0742341`; each item is tied to a project and amount in Dashboard → Site pages → the scene |
| 64 | Drawing quality | Foundation | Placeholder drawings until the illustrations arrive |
| 65 | Night version in dark mode | Done | `0742341` (follows the dark theme, 11) |
| 66 | Light, optional motion | Done | `0742341`; none under reduced motion |
| 67 | Screen-reader description that updates | Done | `0742341` |
| 68 | Achievements section and videos page | Done | `0974d5d` |
| 69 | Ihsan ambassadors, real names only | Done | `3edee9e`; hidden until one is published with a name and photo (148) |
| 70 | Personal fundraising pages | Done | `526e6e0`: a donor opens a page for a project from the project page or their account (/f/<code>), with a goal, a message and a live total |
| 71 | "كوني سفيرة" invitation | Done | Kept as an extra: the ambassadors section links to it |

## 10. Gift card (72–81)

| # | Item | Status | Note |
|---|------|--------|------|
| 72 | Gift page: project, occasion, amount, card, payment | Done | Existing gift flow |
| 73 | Occasions with a default text each | Done | `aea8d65`: four occasions (Eid, Ramadan, thanks, memory) each with its own default text, all 8 languages |
| 74 | Fields (names, message, show/hide amount) | Done | Existing |
| 75 | Live preview | Done | `aea8d65`: the card redraws as the donor types; checked at 1440 and 390 px |
| 76 | Card design (logo, ribbon, project, contact, QR) | Done | `aea8d65`: logo, ribbon, project line, contact from the site identity, QR to the project or waqf page |
| 77 | Thmanyah on the card | Done | `b66f324` |
| 78 | "شكل أولي" watermark on the edges only | Done | `aea8d65`: the mark sits on the four edges only, never over the text |
| 79 | Card in the donor's language, with a picker | Done | `aea8d65`: card language picker, independent of the site language, kept with the order for the recipient |
| 80 | High-resolution image and print PDF | Done | `aea8d65`: 3× PNG of each side and a two-page print PDF, behind the gift token |
| 81 | Delivery: download, email, WhatsApp | Done | Existing |

## 11. Project page (82–92)

| # | Item | Status | Note |
|---|------|--------|------|
| 82 | Photos, gallery, video | Done | Existing |
| 83 | Goal bar and remaining | Done | Existing |
| 84 | "N people gave to this project" line | Done | `fe8d0c2`: a quiet line under the goal bar, counting distinct donors |
| 85 | Suggested amounts and other amount | Done | Existing |
| 86 | No "monthly"; optional free reminder | Done | `823b9bf` |
| 87 | "How your donation is spent", no per-project report promise | Done | `e20ee4b`; the final text waits for the board (155) |
| 88 | Gift from the project page | Done | Existing |
| 89 | Sharing | Done | Existing |
| 90 | Other projects at the end | Done | `fe8d0c2`: automatic, up to four chosen, or none, per project in its editor |
| 91 | Donation box inside text | Done | `5f4b587`: `[project <slug>]` on its own line in an article |
| 92 | Countdown for seasonal campaigns | Done | `fe8d0c2`: set "نهاية الحملة الموسمية" in the project editor; hidden once it has passed |

## 12. Cart and payment (93–101)

| # | Item | Status | Note |
|---|------|--------|------|
| 93 | Cart for several projects | Done | Existing |
| 94 | Steps without forcing an account | Done | Existing |
| 95 | PayPal, LinkPay, bank transfer | Changed | Card only (Albaraka, PayFor, Stripe, Ziraat), by the owner's decision; the IBAN list stays |
| 96 | Separate, unticked newsletter and WhatsApp consents | Done | `edb89f4`: applied only once the bank confirms the payment |
| 97 | Optional "support the foundation's running costs" | Done | Existing |
| 98 | Friendly failure message with a reference | Done | `64f2fae`: the donation's id, which the dashboard search finds; no bank codes |
| 99 | Double click makes one donation | Server | Existing; to test on deploy |
| 100 | Thank-you page and email receipt | Done | Existing |
| 101 | Bank reply checked before success | Server | Existing; to test on deploy |

## 13. Zakat (102–105)

| # | Item | Status | Note |
|---|------|--------|------|
| 102 | Zakat page and calculator | Done | `aea8d65`: the five-section calculator; the result goes to the cart as a zakat line |
| 103 | Nisab from gold and silver prices, with date | Done | `aea8d65`: gold and silver prices and their date set in Dashboard → Site identity, shown on the page |
| 104 | No zakat acceptance claims before approval | Foundation | Texts wait for the Sharia reviewer (156) |
| 105 | Distribution by country and hijri reminder | Foundation | The concept's extra: needs a decision |

## 14. Donor account (106–111)

| # | Item | Status | Note |
|---|------|--------|------|
| 106 | Sign-in without a password | Done | Existing email code |
| 107 | "My impact" | Done | `aea8d65`: projects supported and the latest news from them |
| 108 | Donations, receipts, give again | Done | Existing |
| 109 | Donation certificate | Done | `c27dda8`: serial and issue date now printed (they were missing); name and Thmanyah font were already there. The project and amount are on the receipt |
| 110 | Gifts, reminders, favourites, profile | Done | `aea8d65`: my gifts (open, certificate, card), reminders (`823b9bf`), favourites (heart on each project), profile |
| 111 | Delete account | Done | `aea8d65`: the donor confirms; personal data is removed, donations are kept anonymised for receipts and the law |

## 15. Pages (112–120)

| # | Item | Status | Note |
|---|------|--------|------|
| 112 | Every page of the live site, same paths | Done | `4ef154e` |
| 113 | Board and management page | Foundation | `c8caa07`: the page and Dashboard → Site content → Board are ready; waiting for the members’ photos and bios (149) |
| 114 | About, vision, donor rights, privacy, contact | Foundation | The pages exist and are editable in Dashboard → Site pages; the foundation's approved text per language is still needed |
| 115 | News, blog, videos | Done | Videos page `0974d5d` |
| 116 | Sitemap page | Done | `aea8d65`: `/site-map`, linked from the footer |
| 117 | Correct 404 page | Done | Existing |
| 118 | Search page | Done | Existing |
| 119 | Categories and "قطاعات عملنا" | Done | `c8caa07`: a page per category (existing) and `/our-sectors`, built in Dashboard → Site content → Our sectors; hidden until a sector is published |
| 120 | New concept pages | Done | Kept by the owner: waqf, qurbani, volunteering, #هي_السند |

## 16. Messages (121–126)

| # | Item | Status | Note |
|---|------|--------|------|
| 121 | Friendly language in the donor's language | Done | `d0832eb`: every email in the donor's language, right to left in Arabic |
| 122 | Thank-you and receipt email in the foundation's identity | Done | `d0832eb`: thank-you and receipt email in the design's layout (`npm run db:seed:emails`) |
| 123 | Payment-failed message | Done | `d0832eb`: says nothing was charged, gives the bank's reason and what to do, a retry button and the reference |
| 124 | WhatsApp templates | Foundation | The WhatsApp sender is ready; it needs the foundation's Meta business account and templates approved by Meta |
| 125 | SMS in Turkey only, quiet hours | Server | Existing; to test on deploy |
| 126 | Footer newsletter with explicit consent | Done | `4ae447b` (double opt-in) |

## 17. Search engines (127–133)

| # | Item | Status | Note |
|---|------|--------|------|
| 127 | Title, description, image per page | Server | Existing |
| 128 | Structured data | Server | Existing |
| 129 | One H1 per page | Server | Existing |
| 130 | Index per language, hreflang only for translated pages | Done | `aea8d65`: projects and categories list only the languages they are translated into |
| 131 | sitemap.xml | Server | Existing; `/videos` added (`0974d5d`) |
| 132 | 301 redirects | Done | `4ef154e`; www and the old domain are set on the host |
| 133 | noindex for private pages | Server | Existing |

## 18. Security (134–139)

| # | Item | Status | Note |
|---|------|--------|------|
| 134 | No injected code | Server | Existing |
| 135 | Amount and cart limits | Server | Existing |
| 136 | Security headers | Server | Existing (`next.config.ts`) |
| 137 | Random reference numbers | Server | Existing |
| 138 | Cloudflare | Foundation | Set on the domain at launch |
| 139 | Independent penetration test | Foundation | Before launch |

## 19. Accessibility, speed, phones (140–145)

| # | Item | Status | Note |
|---|------|--------|------|
| 140 | Colour contrast, light and dark | Done | `951e867`: axe contrast check passes on 14 pages, light and dark |
| 141 | Touch targets about 44 px | Done | `308c39d`: phone tap areas for the logo, slider dots, top strip and site-map links |
| 142 | No sideways scrolling on phones | Done | Checked on every page built so far, at 390 px |
| 143 | Alt text and labels | Done | `308c39d`: every link and button has a name; every image has alt text |
| 144 | Text zoom to 150% | Done | `308c39d`: no sideways scroll at 150% on 16 pages |
| 145 | Speed | Server | |

## 20. From the foundation (146–161)

| # | Item | Status | Note |
|---|------|--------|------|
| 146 | Turkish font file and web licence | Foundation | |
| 147 | Urdu font | Foundation | Waiting for the foundation's Urdu font; Noto Naskh Arabic until then (see 5) |
| 148 | Ambassadors' real names and photos | Foundation | Entered in Dashboard → Site pages → Ihsan ambassadors |
| 149 | Board members' details | Foundation | |
| 150 | Impact figures and their source | Foundation | Entered in Dashboard → Site identity → Impact |
| 151 | Real project counts per country | Done | Counted from the published projects of each country's category |
| 152 | Real donor counts per project | Foundation | `fe8d0c2`: live count of distinct donors, plus the old site's count typed per project ("عدد المتبرعين في الموقع السابق") |
| 153 | Slider photos with phone crops | Foundation | |
| 154 | Gold and silver price for nisab, and its source | Foundation | Entered in the dashboard in Round E |
| 155 | "How your donation is spent" text | Foundation | |
| 156 | Zakat texts | Foundation | |
| 157 | Spelling of the name | Done | حُرّم (answered 2026-12-14) |
| 158 | Address, registry and gazette numbers | Foundation | To confirm; entered in Dashboard → Site identity |
| 159 | Native reviewers per language | Foundation | |
| 160 | Ziraat's reply (currencies, refusal code, 3D Pay, BIN) | Foundation | The gateway is ready (`5d44189`, `docs/ZIRAAT_SETUP.md`) |
| 161 | New concept pages: approve or postpone | Done | All four kept (answered 2026-12-14) |
