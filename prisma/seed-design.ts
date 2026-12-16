/**
 * Seeds the content of the approved design (`../HurremSultan-design`) into this app's database.
 *
 *   npm run db:seed:design
 *
 * What it adds, all as drafts (owner decision Q17, 2026-12-09: nothing published, nothing raised):
 *   - the design's 8 project categories (hidden), with en/tr names;
 *   - its 16 projects (inactive, 0 raised), with en/tr titles, suggested amounts, images, and
 *     the old URLs of `lib/data/legacy.ts` as previous slugs, so they redirect;
 *   - its news and blog posts (unpublished), under the categories "news" and "blog";
 *   - its 4 hero slides (inactive) and the 4 home FAQs (inactive, page "home").
 * Admins review and publish them from the dashboard.
 *
 * Safe to run again: a row that already exists (same slug, name or question) is left alone, so
 * an admin's edits are never overwritten. Nothing is deleted.
 * Page copy is not seeded: it lives in `i18n/messages` and admins override it at
 * `/dashboard/site-pages` (an empty override is the design's text).
 *
 * Guard: it refuses a DATABASE_URL that mentions Minber (this project never touches Minber's DB).
 */
import { PrismaClient } from "@prisma/client";
import { isReservedRootSlug } from "../lib/minbar/reserved-slugs";
import {
  DESIGN_CATEGORIES,
  DESIGN_HOME_FAQS,
  DESIGN_POSTS,
  DESIGN_PROJECTS,
  DESIGN_SLIDES,
  DONATE_NOW,
  type DesignPost,
} from "./seed-design/data";

const TRANSLATED = ["en", "tr"] as const;

function fail(message: string): never {
  console.error(`seed-design: ${message}`);
  process.exit(1);
}

const escapeHtml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Paragraphs as the HTML the blog and project renderers accept; `@quote` marks the pull-quote. */
function bodyHtml(paragraphs: readonly string[], quote?: string): string {
  return paragraphs
    .map((p) => (p === "@quote" ? (quote ? `<blockquote><p>${escapeHtml(quote)}</p></blockquote>` : "") : `<p>${escapeHtml(p)}</p>`))
    .filter(Boolean)
    .join("\n");
}

/** dd.mm.yyyy → Date at noon UTC (so no time zone moves the day). */
function designDate(value: string): Date {
  const [d, m, y] = value.split(".").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12));
}

async function main(): Promise<void> {
  const url = process.env.DATABASE_URL ?? "";
  if (!url) fail("DATABASE_URL is not set.");
  if (/minber/i.test(url)) fail("DATABASE_URL points at a Minber database. Use this project's own database.");
  const bad = DESIGN_PROJECTS.filter((p) => isReservedRootSlug(p.slug));
  if (bad.length) fail(`project slugs that are page words: ${bad.map((p) => p.slug).join(", ")}`);

  const prisma = new PrismaClient();
  const count = { categories: 0, projects: 0, posts: 0, slides: 0, faqs: 0 };
  try {
    /* Categories */
    const categoryIds = new Map<string, string>();
    for (const [order, c] of DESIGN_CATEGORIES.entries()) {
      const existing = await prisma.category.findFirst({ where: { OR: [{ name: c.name.ar }, { slug: c.slug }] }, select: { id: true } });
      if (existing) { categoryIds.set(c.key, existing.id); continue; }
      const created = await prisma.category.create({
        data: {
          name: c.name.ar, slug: c.slug, order, isActive: false,
          translations: { create: TRANSLATED.map((locale) => ({ locale, name: c.name[locale] })) },
        },
        select: { id: true },
      });
      categoryIds.set(c.key, created.id);
      count.categories++;
    }

    /* Projects */
    for (const p of DESIGN_PROJECTS) {
      const legacy = p.legacySlugs ?? [];
      const existing = await prisma.campaign.findFirst({
        where: { OR: [{ slug: p.slug }, { previousSlugs: { hasSome: [p.slug, ...legacy] } }] },
        select: { id: true },
      });
      if (existing) continue;
      const categoryId = categoryIds.get(p.category);
      await prisma.campaign.create({
        data: {
          title: p.title.ar,
          slug: p.slug,
          description: bodyHtml([p.summary, ...(p.body ?? [])]),
          images: [p.img, ...(p.gallery ?? []).filter((src) => src !== p.img)],
          targetAmount: p.goal ?? 0,
          goalType: p.goal ? "FIXED" : "OPEN",
          currentAmount: 0,
          baselineAmount: 0,
          isActive: false,
          priority: p.weight,
          suggestedDonations: { amounts: p.amounts },
          previousSlugs: legacy,
          ...(categoryId ? { categories: { connect: [{ id: categoryId }] } } : {}),
          translations: { create: TRANSLATED.map((locale) => ({ locale, title: p.title[locale], description: "" })) },
        },
      });
      count.projects++;
    }

    /* Posts */
    const postCategory = async (slug: string, name: string) => {
      const found = await prisma.postCategory.findFirst({ where: { OR: [{ slug }, { name }] }, select: { id: true } });
      return found?.id ?? (await prisma.postCategory.create({ data: { name, slug, title: name }, select: { id: true } })).id;
    };
    const postCategoryIds: Record<DesignPost["kind"], string> = {
      news: await postCategory("news", "الأخبار"),
      blog: await postCategory("blog", "المدونة"),
    };
    for (const post of DESIGN_POSTS) {
      if (await prisma.post.findFirst({ where: { OR: [{ slug: post.slug }, { previousSlugs: { has: post.slug } }] }, select: { id: true } })) continue;
      const related = post.relatedProject
        ? await prisma.campaign.findFirst({ where: { slug: post.relatedProject }, select: { id: true } })
        : null;
      await prisma.post.create({
        data: {
          title: post.title,
          slug: post.slug,
          description: post.excerpt,
          content: bodyHtml(post.body ?? [post.excerpt], post.quote),
          image: post.img,
          published: false,
          categoryId: postCategoryIds[post.kind],
          campaignIds: related ? [related.id] : [],
          createdAt: designDate(post.date),
        },
      });
      count.posts++;
    }

    /* Hero slides */
    for (const [order, slide] of DESIGN_SLIDES.entries()) {
      if (await prisma.slide.findFirst({ where: { title: slide.title.ar }, select: { id: true } })) continue;
      await prisma.slide.create({
        data: {
          title: slide.title.ar, tag: slide.tag.ar, description: slide.text.ar, image: slide.image,
          showButton: true, buttonText: DONATE_NOW.ar, buttonLink: slide.link,
          isActive: false, order,
          translations: { create: TRANSLATED.map((locale) => ({ locale, title: slide.title[locale], tag: slide.tag[locale], description: slide.text[locale], buttonText: DONATE_NOW[locale] })) },
        },
      });
      count.slides++;
    }

    /* Home FAQs */
    for (const [order, faq] of DESIGN_HOME_FAQS.entries()) {
      if (await prisma.faq.findFirst({ where: { question: faq.q.ar }, select: { id: true } })) continue;
      await prisma.faq.create({
        data: {
          question: faq.q.ar, answer: faq.a.ar, page: "home", order, isActive: false,
          translations: { create: TRANSLATED.map((locale) => ({ locale, question: faq.q[locale], answer: faq.a[locale] })) },
        },
      });
      count.faqs++;
    }

    console.log(
      `seed-design: added ${count.categories} categories, ${count.projects} projects, ${count.posts} posts, ${count.slides} slides, ${count.faqs} FAQs (all drafts; existing rows left as they were).`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
