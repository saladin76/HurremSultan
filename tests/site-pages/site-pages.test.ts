import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { flattenTree, mergeTree, overrideProblem, treeFromLeaves } from "../../lib/site-pages/tree";
import { isReservedRootSlug, RESERVED_PAGE_FOLDERS } from "../../lib/minbar/reserved-slugs";
import { SITE_PAGES } from "../../lib/site-pages/registry";
import { DESIGN_PROJECTS } from "../../prisma/seed-design/data";

const root = path.join(__dirname, "..", "..");

test("admin text replaces only the strings it holds", () => {
  const base = { hero: { title: "عنوان", lead: "مقدمة" }, cta: "زر" };
  const merged = mergeTree(base, { hero: { title: "عنوان جديد" }, unknown: "x", cta: { nested: "y" } });
  assert.deepEqual(merged, { hero: { title: "عنوان جديد", lead: "مقدمة" }, cta: "زر" });
  assert.deepEqual(base.hero.title, "عنوان", "the defaults are not changed");
});

test("flatten and rebuild round-trip a message tree", () => {
  const tree = { a: { b: "1", c: { d: "2" } }, e: "3" };
  assert.deepEqual(flattenTree(tree).map((l) => l.path), ["a.b", "a.c.d", "e"]);
  assert.deepEqual(treeFromLeaves(flattenTree(tree)), tree);
});

test("text that would break next-intl formatting is refused", () => {
  assert.equal(overrideProblem("مرحبا {name}", "أهلًا {name}"), null);
  assert.equal(overrideProblem("مرحبا {name}", "أهلًا"), "arguments");
  assert.equal(overrideProblem("مرحبا {name}", "أهلًا {nom}"), "arguments");
  assert.equal(overrideProblem("<b>مهم</b> هنا", "مهم هنا"), "tags");
  assert.equal(overrideProblem("نص", "نص {"), "braces");
  assert.equal(overrideProblem("{count, plural, one {# سهم} other {# أسهم}}", "{count, plural, one {# حصة} other {# حصص}}"), null);
  assert.equal(overrideProblem("نص", "x".repeat(4001)), "too-long");
});

test("every registered page has copy in all 8 locales", () => {
  for (const locale of ["ar", "en", "fr", "tr", "id", "pt", "es", "de", "ur"]) {
    const messages = JSON.parse(readFileSync(path.join(root, "i18n", "messages", `${locale}.json`), "utf8"));
    for (const page of SITE_PAGES) {
      assert.ok(flattenTree(messages.sitePages?.[page.key]).length > 0, `${locale}: sitePages.${page.key} is empty`);
    }
  }
});

test("every page folder under app/[locale] is a reserved project slug", () => {
  const dir = path.join(root, "app", "[locale]");
  const folders = readdirSync(dir).filter((name) => !name.startsWith("_") && !name.startsWith("[") && name !== "components" && statSync(path.join(dir, name)).isDirectory());
  const missing = folders.filter((name) => !RESERVED_PAGE_FOLDERS.includes(name));
  assert.deepEqual(missing, [], "add these folders to ROOT_PAGE_FOLDERS in lib/minbar/root-pages.ts");
  for (const word of ["zakat", "projects", "cart", "Qurbani", "api", "dashboard"]) assert.ok(isReservedRootSlug(word), word);
  assert.equal(isReservedRootSlug("solar-well-6"), false);
});

test("no seeded design project takes a page's slug", () => {
  assert.deepEqual(DESIGN_PROJECTS.filter((p) => isReservedRootSlug(p.slug)).map((p) => p.slug), []);
});
