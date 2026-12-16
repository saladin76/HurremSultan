/**
 * Demo data for trying the whole site locally (the owner's request, 2026-12-09).
 *
 *   DATABASE_URL="mongodb://127.0.0.1:27017/hurrem_demo?replicaSet=rs0&directConnection=true" npm run db:seed:demo
 *
 * NOT for production. It refuses any database that is not on this machine (127.0.0.1 /
 * localhost) unless SEED_DEMO_ALLOW_REMOTE=1, and any URL that mentions Minber.
 *
 * What it does (safe to run again; demo rows are found by their @demo.local emails, the
 * "DEMO" provider and the demo- slugs, and are not created twice):
 *   1. Runs `prisma/seed-design.ts` (the design's categories, projects, posts, slides, FAQs).
 *   2. Publishes that content: categories, projects, posts, slides and FAQs go live, and each
 *      project gets the design's "raised" figure (or a made-up one) as its starting amount.
 *   3. Binds the design categories to the site's page templates (zakat, waqf, qurbani,
 *      #هي_السند) where no category holds the template yet, and adds qurbani share campaigns
 *      (sheep and cow shares in two countries) so the qurbani picker has options.
 *   4. Adds two demo bank accounts with obviously fake IBANs.
 *   5. Adds users: an admin and a donor who can sign in with a password, and 8 other donors.
 *   6. Adds paid donations over the last 14 months (one failed, one waqf with its share
 *      certificate line, one gift), a monthly subscription and a few comments, then raises
 *      each project's amount by what the demo donations gave it.
 * Receipts and certificates are issued by the site itself the first time they are opened.
 * No email, SMS or payment call is made.
 *
 * To start over, drop the local database (or run it against a new database name).
 */
import { execFileSync } from "node:child_process";
import path from "node:path";
import bcrypt from "bcryptjs";
import { PrismaClient, Prisma } from "@prisma/client";
import { DESIGN_CATEGORIES, DESIGN_PROJECTS, DESIGN_SLIDES, DESIGN_HOME_FAQS, DESIGN_POSTS } from "./seed-design/data";

const DEMO_PROVIDER = "DEMO";
const DEMO_DOMAIN = "demo.local";
const ADMIN = { email: `admin@${DEMO_DOMAIN}`, password: "Demo-Admin-2026!", name: "مدير التجربة" };
const DONOR = { email: `donor@${DEMO_DOMAIN}`, password: "Demo-Donor-2026!", name: "سارة أحمد" };
const OTHER_DONORS = [
  "Fatma Yılmaz", "محمد العلي", "Aisha Rahman", "عبدالله يوسف", "Mehmet Kaya", "Nur Hidayah", "Omar Haddad", "مريم خليل",
];

function fail(message: string): never {
  console.error(`seed-demo: ${message}`);
  process.exit(1);
}

/** A small fixed-seed random, so every run makes the same demo figures. */
function randomFrom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}
const rand = randomFrom(20261209);
const pick = <T,>(list: readonly T[]): T => list[Math.floor(rand() * list.length)];
const daysAgo = (days: number) => new Date(Date.now() - days * 86_400_000);

function checkDatabase(url: string): void {
  if (!url) fail("DATABASE_URL is not set.");
  if (/minber/i.test(url)) fail("DATABASE_URL points at a Minber database.");
  const host = url.replace(/^mongodb(\+srv)?:\/\//, "").replace(/^[^@/]*@/, "").split(/[/?]/)[0];
  const local = host.split(",").every((h) => /^(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/i.test(h));
  if (!local && process.env.SEED_DEMO_ALLOW_REMOTE !== "1") {
    fail("demo data only goes into a database on this machine (127.0.0.1 / localhost). Set SEED_DEMO_ALLOW_REMOTE=1 only for a throwaway test database.");
  }
}

async function main(): Promise<void> {
  const url = process.env.DATABASE_URL ?? "";
  checkDatabase(url);

  /* 1. The design content (drafts). */
  execFileSync(process.execPath, [path.join("node_modules", "tsx", "dist", "cli.mjs"), path.join("prisma", "seed-design.ts")], { stdio: "inherit", env: process.env });

  const prisma = new PrismaClient();
  try {
    /* 2. Publish it. */
    const categorySlugs = DESIGN_CATEGORIES.map((c) => c.slug);
    await prisma.category.updateMany({ where: { slug: { in: categorySlugs } }, data: { isActive: true } });
    for (const p of DESIGN_PROJECTS) {
      const row = await prisma.campaign.findFirst({ where: { slug: p.slug }, select: { id: true, isActive: true, baselineAmount: true } });
      if (!row || row.isActive) continue;
      const start = p.raised ?? Math.round((p.goal ?? 20_000) * (0.15 + rand() * 0.6));
      await prisma.campaign.update({ where: { id: row.id }, data: { isActive: true, baselineAmount: start, currentAmount: start } });
    }
    await prisma.post.updateMany({ where: { slug: { in: DESIGN_POSTS.map((p) => p.slug) } }, data: { published: true } });
    await prisma.slide.updateMany({ where: { title: { in: DESIGN_SLIDES.map((s) => s.title.ar) } }, data: { isActive: true } });
    await prisma.faq.updateMany({ where: { question: { in: DESIGN_HOME_FAQS.map((f) => f.q.ar) } }, data: { isActive: true } });

    /* 3. Page templates + qurbani share campaigns. */
    const templates: [string, string][] = [
      ["zakat", "zakat-projects"],
      ["waqf", "mosques-and-wells"],
      ["qurbani", "qurbani-projects"],
      ["sheIsTheSupport", "she-is-the-support-projects"],
    ];
    for (const [template, slug] of templates) {
      if (await prisma.category.findFirst({ where: { pageTemplate: template }, select: { id: true } })) continue;
      await prisma.category.updateMany({ where: { slug }, data: { pageTemplate: template } });
    }
    const categoryId = async (slug: string) => (await prisma.category.findFirst({ where: { slug }, select: { id: true } }))?.id;
    const qurbaniId = await categoryId("qurbani-projects");
    const sudanId = await categoryId("sudan");
    const palestineId = await categoryId("palestine");
    const sheep = { ar: { singular: "خروف", plural: "خراف" }, en: { singular: "Sheep", plural: "Sheep" }, tr: { singular: "Koyun", plural: "Koyun" } };
    const cow = { ar: { singular: "سهم بقرة", plural: "أسهم بقرة" }, en: { singular: "Cow share", plural: "Cow shares" }, tr: { singular: "Büyükbaş hissesi", plural: "Büyükbaş hissesi" } };
    const qurbaniCampaigns = [
      { slug: "demo-qurbani-sheep-sudan", title: { ar: "أضحية خروف في السودان", en: "Sheep qurbani in Sudan", tr: "Sudan'da koyun kurbanı" }, price: 180, unit: sheep, country: sudanId, counts: [1, 2, 3] },
      { slug: "demo-qurbani-sheep-palestine", title: { ar: "أضحية خروف في فلسطين", en: "Sheep qurbani in Palestine", tr: "Filistin'de koyun kurbanı" }, price: 320, unit: sheep, country: palestineId, counts: [1, 2, 3] },
      { slug: "demo-qurbani-cow-sudan", title: { ar: "سهم بقرة في السودان", en: "Cow share in Sudan", tr: "Sudan'da büyükbaş hissesi" }, price: 95, unit: cow, country: sudanId, counts: [1, 3, 7] },
    ];
    if (qurbaniId) {
      for (const q of qurbaniCampaigns) {
        if (await prisma.campaign.findFirst({ where: { slug: q.slug }, select: { id: true } })) continue;
        await prisma.campaign.create({
          data: {
            title: q.title.ar, slug: q.slug,
            description: `<p>${q.title.ar}: تذبح الأضحية في أيام العيد وتوزع لحومها على الأسر المحتاجة، ويصلك تقرير بالصور.</p>`,
            images: ["/site/ph-food.jpg"], targetAmount: 0, goalType: "OPEN", isActive: true, priority: 5,
            fundraisingMode: "SHARES", sharePriceUSD: q.price, suggestedShareCounts: { counts: q.counts }, shareLabels: q.unit,
            categories: { connect: [{ id: qurbaniId }, ...(q.country ? [{ id: q.country }] : [])] },
            translations: { create: (["en", "tr"] as const).map((locale) => ({ locale, title: q.title[locale], description: "" })) },
          },
        });
      }
    }

    /* 4. Bank accounts (fake IBANs). */
    const banks = [
      { slug: "demo-bank-ziraat", name: "Ziraat Bankası", branch: "Fatih / İstanbul", swift: "TCZBTR2A", codes: [["TRY", "TR00 0001 0000 0000 0000 0000 01"], ["USD", "TR00 0001 0000 0000 0000 0000 02"]] },
      { slug: "demo-bank-kuveyt", name: "Kuveyt Türk", branch: "Üsküdar / İstanbul", swift: "KTEFTRIS", codes: [["TRY", "TR00 0020 5000 0000 0000 0000 03"], ["EUR", "TR00 0020 5000 0000 0000 0000 04"]] },
    ];
    for (const [order, b] of banks.entries()) {
      if (await prisma.bankAccount.findUnique({ where: { slug: b.slug }, select: { id: true } })) continue;
      await prisma.bankAccount.create({
        data: {
          slug: b.slug, name: b.name, branch: b.branch, swift: b.swift, holder: "Hürrem Sultan Vakfı (DEMO)", order,
          currencies: { create: b.codes.map(([code, iban]) => ({ code, iban })) },
        },
      });
    }

    /* 5. Users. */
    const now = new Date();
    const upsertUser = async (email: string, name: string, role: "ADMIN" | "DONOR", password?: string) => {
      const data = {
        name, role, emailVerified: now, verifiedAt: now, registeredAt: now, preferredLang: "ar",
        ...(password ? { password: await bcrypt.hash(password, 10) } : {}),
      };
      const found = await prisma.user.findUnique({ where: { email }, select: { id: true } });
      if (found) return (await prisma.user.update({ where: { id: found.id }, data, select: { id: true } })).id;
      return (await prisma.user.create({ data: { email, ...data }, select: { id: true } })).id;
    };
    await upsertUser(ADMIN.email, ADMIN.name, "ADMIN", ADMIN.password);
    const donorId = await upsertUser(DONOR.email, DONOR.name, "DONOR", DONOR.password);
    await prisma.user.update({ where: { id: donorId }, data: { phone: "+905000000000", country: "TR", city: "İstanbul" } });
    const otherIds: string[] = [];
    for (const [i, name] of OTHER_DONORS.entries()) otherIds.push(await upsertUser(`donor${i + 1}@${DEMO_DOMAIN}`, name, "DONOR"));

    /* 6. Donations, subscription, comments. */
    if ((await prisma.donation.count({ where: { provider: DEMO_PROVIDER } })) > 0) {
      console.log("seed-demo: demo donations already exist; left as they are.");
    } else {
      const campaigns = await prisma.campaign.findMany({
        where: { isActive: true, slug: { in: DESIGN_PROJECTS.map((p) => p.slug) } },
        select: { id: true, slug: true, title: true },
      });
      if (!campaigns.length) fail("no published projects to donate to.");
      const given = new Map<string, number>();
      const createDonation = async (input: {
        donorId: string; daysAgo: number; lines: { campaignId: string; amount: number; gift?: Partial<Prisma.DonationItemCreateWithoutDonationInput> }[];
        teamSupport?: number; status?: "PAID" | "FAILED"; locale?: string; waqf?: Omit<Prisma.DonationWaqfItemCreateWithoutDonationInput, "amountUSD">[];
      }) => {
        const status = input.status ?? "PAID";
        const amount = input.lines.reduce((s, l) => s + l.amount, 0) + (input.waqf ?? []).reduce((s, w) => s + w.amount, 0);
        const teamSupport = input.teamSupport ?? 0;
        const at = daysAgo(input.daysAgo);
        await prisma.donation.create({
          data: {
            amount, amountUSD: amount, currency: "USD", teamSupport, totalAmount: amount + teamSupport, status,
            locale: input.locale ?? "ar", provider: DEMO_PROVIDER, providerTxnResult: status === "PAID" ? "Success" : "Failed",
            providerErrorMessage: status === "FAILED" ? "Demo: card declined" : null, providerRaw: { demo: true },
            paidAmount: status === "PAID" ? amount + teamSupport : null, paidCurrency: "USD", paymentMethod: "CARD",
            donorId: input.donorId, createdAt: at, paidAt: status === "PAID" ? at : null, sourceChannel: "demo",
            items: { create: input.lines.map((l) => ({ campaignId: l.campaignId, amount: l.amount, amountUSD: l.amount, createdAt: at, ...l.gift })) },
            ...(input.waqf ? { waqfItems: { create: input.waqf.map((w) => ({ ...w, amountUSD: w.amount, createdAt: at })) } } : {}),
          },
        });
        if (status === "PAID") for (const l of input.lines) given.set(l.campaignId, (given.get(l.campaignId) ?? 0) + l.amount);
      };

      /* The demo donor's own history. */
      const amounts = [25, 50, 75, 100, 150, 250];
      const donorDays = [3, 18, 40, 63, 95, 130, 170, 210, 260, 300, 350, 410];
      for (const [i, d] of donorDays.entries()) {
        const lines = [{ campaignId: pick(campaigns).id, amount: pick(amounts) }];
        if (i % 3 === 0) lines.push({ campaignId: pick(campaigns).id, amount: pick(amounts) });
        await createDonation({ donorId, daysAgo: d, lines, teamSupport: i % 2 ? 5 : 0, locale: i % 4 === 1 ? "en" : "ar" });
      }
      await createDonation({ donorId, daysAgo: 7, lines: [{ campaignId: campaigns[0].id, amount: 100 }], status: "FAILED" });
      await createDonation({
        donorId, daysAgo: 11, lines: [],
        waqf: [{ unit: "SHARE", count: 2, unitPrice: 100, amount: 200, donorName: DONOR.name, onBehalf: "والديّ رحمهما الله", purpose: null }],
      });
      await createDonation({
        donorId, daysAgo: 25,
        lines: [{ campaignId: pick(campaigns).id, amount: 50, gift: { giftRecipientName: "أمي الغالية", giftMessage: "كل عام وأنتِ بخير", giftChannels: [], giftShowAmount: true, giftDeliveredAt: daysAgo(25) } }],
      });

      /* Other donors, so projects have donors and the dashboard has numbers. */
      for (let i = 0; i < 48; i++) {
        await createDonation({
          donorId: pick(otherIds), daysAgo: Math.floor(rand() * 420),
          lines: [{ campaignId: pick(campaigns).id, amount: pick([10, 20, 35, 50, 100, 200, 500]) }],
          teamSupport: rand() < 0.4 ? 3 : 0, locale: pick(["ar", "ar", "en", "tr", "fr"]),
        });
      }

      for (const [campaignId, sum] of given) {
        await prisma.campaign.update({ where: { id: campaignId }, data: { currentAmount: { increment: sum } } });
      }

      /* A monthly subscription. No card is stored: it is shown, never charged locally. */
      const monthlyCampaign = campaigns.find((c) => c.slug === "yemen-relief") ?? campaigns[0];
      await prisma.subscription.create({
        data: {
          status: "ACTIVE", amount: 30, amountUSD: 30, currency: "USD", paymentMethod: "CARD", frequency: "MONTHLY",
          provider: DEMO_PROVIDER, donorId, nextBillingDate: daysAgo(-20), lastBillingDate: daysAgo(10), createdAt: daysAgo(100),
          items: { create: [{ campaignId: monthlyCampaign.id, amount: 30, amountUSD: 30 }] },
        },
      });

      const comments = ["جزاكم الله خيراً على هذا العمل", "May Allah accept it from all of us", "اللهم اجعله في ميزان حسناتنا", "Allah kabul etsin"];
      for (const [i, text] of comments.entries()) {
        await prisma.comment.create({ data: { text, userId: otherIds[i], campaignId: campaigns[i % campaigns.length].id, createdAt: daysAgo(i * 4 + 1) } });
      }
      console.log(`seed-demo: added ${donorDays.length + 3 + 48} donations, 1 subscription, ${comments.length} comments.`);
    }

    /* 7. Live donations notice: real paid donations only (no made-up names). The feed shows the
       last 24 hours, so each run moves three demo donations to the past few hours. */
    if (!(await prisma.liveDonationTicker.findFirst())) {
      await prisma.liveDonationTicker.create({ data: { isActive: true, showRecentDonations: true, showRegisteredNames: false, amountRanges: [] } });
    }
    const recent = await prisma.donation.findMany({ where: { provider: DEMO_PROVIDER, status: "PAID" }, orderBy: { paidAt: "desc" }, take: 3, select: { id: true } });
    for (const [i, row] of recent.entries()) {
      const at = new Date(Date.now() - (i + 1) * 47 * 60_000);
      await prisma.donation.update({ where: { id: row.id }, data: { paidAt: at } });
    }

    /* 8. "ابنِ عطاءك بيدك" scene: tie each item to one of the design's projects (left alone once set). */
    if (!(await prisma.sitePageContent.findUnique({ where: { id: "giveScene" }, select: { id: true } }))) {
      const ties: Record<string, [string, number]> = {
        meal: ["gaza-food", 15], clothes: ["a-woman-a-future", 40], bag: ["yemen-relief", 25], toy: ["gaza-orphans", 10],
        well: ["solar-well-6", 500], solar: ["sudan-emergency", 300], mosque: ["togo-complex", 2500], mushaf: ["quran-distribution", 10],
      };
      const found = await prisma.campaign.findMany({ where: { slug: { in: Object.values(ties).map(([slug]) => slug) } }, select: { id: true, slug: true } });
      const idOf = new Map(found.map((c) => [c.slug, c.id]));
      const items = Object.fromEntries(Object.entries(ties).map(([item, [slug, amount]]) => [item, idOf.has(slug) ? { campaignId: idOf.get(slug)!, amount } : { campaignId: "", amount: 0 }]));
      await prisma.sitePageContent.create({ data: { id: "giveScene", content: { items }, revision: crypto.randomUUID() } });
      console.log("seed-demo: tied the home scene's items to the design's projects.");
    }

    /* 9. Project page options (checklist 84, 90, 92): a seasonal end date (renewed once it has
       passed), the old site's donors, and four hand-picked other projects. */
    const showcase = await prisma.campaign.findFirst({ where: { slug: "yemen-relief" }, select: { id: true, endsAt: true, baselineDonorCount: true, relatedMode: true } });
    if (showcase) {
      const picks = await prisma.campaign.findMany({ where: { slug: { in: ["gaza-food", "sudan-emergency", "solar-well-6", "quran-distribution"] } }, select: { id: true } });
      await prisma.campaign.update({
        where: { id: showcase.id },
        data: {
          ...(!showcase.endsAt || showcase.endsAt < new Date() ? { endsAt: new Date(Date.now() + 20 * 86_400_000 + 5 * 3_600_000) } : {}),
          ...(showcase.baselineDonorCount == null ? { baselineDonorCount: 340 } : {}),
          ...(showcase.relatedMode == null ? { relatedMode: "pick", relatedCampaignIds: picks.map((p) => p.id) } : {}),
        },
      });
      console.log("seed-demo: yemen-relief shows a countdown, the old site's donors and four chosen other projects.");
    }

    /* 10. A donation box inside an article's text (checklist 91), added once. */
    const article = await prisma.post.findFirst({ where: { slug: "bosnia-zenica-quran-students" }, select: { id: true, content: true } });
    if (article && !String(article.content ?? "").includes("[project ")) {
      await prisma.post.update({ where: { id: article.id }, data: { content: `${article.content ?? ""}\n<p>[project quran-distribution]</p>` } });
      console.log("seed-demo: the Bosnia article embeds the Quran distribution project's donation box.");
    }

    console.log(
      [
        "seed-demo: done. Sign in with a password (account dialog / donation dialog):",
        `  admin  ${ADMIN.email}  ${ADMIN.password}`,
        `  donor  ${DONOR.email}  ${DONOR.password}`,
      ].join("\n"),
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
