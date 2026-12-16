import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { LIVE_SITE_REDIRECTS, redirectLiveSitePath } from "../../lib/minbar/live-site-redirects";
import { redirectLegacyPath } from "../../lib/minbar/slug-routing";
import { SLUGS, miaPath, type MinbarRoute } from "../../lib/minbar/routes";
import { DESIGN_CATEGORIES, DESIGN_POSTS, DESIGN_PROJECTS } from "../../prisma/seed-design/data";

/** Every URL in the live site's sitemaps (hurremsultanvakfi.org, read 2026-12-13). */
const LIVE_URLS = readFileSync(path.join(__dirname, "live-site-urls.txt"), "utf8").split(/\r?\n/).filter(Boolean);
/** Live URLs whose path this site serves as it is. */
const SERVED_AS_IS = new Set(["/ar/about-us", "/en/about-us", "/ar/blog", "/en/blog", "/tr/blog", "/ar/news", "/en/news", "/en/volunteer"]);

test("every URL of the live site lands on a page here", () => {
  assert.equal(LIVE_URLS.length, 303);
  /* A project that kept its old slug is served at that URL now that projects live at the root. */
  const projectRoots = new Set(DESIGN_PROJECTS.flatMap((p) => ["ar", "en", "tr"].map((locale) => miaPath("projectDetail", locale, p.slug))));
  const missing = LIVE_URLS.filter((url) => !SERVED_AS_IS.has(url) && !projectRoots.has(url) && !redirectLiveSitePath(url));
  assert.deepEqual(missing, []);
});

test("every target names a page, project, category or article that exists", () => {
  const projects = new Set(DESIGN_PROJECTS.map((p) => p.slug));
  const posts = new Set(DESIGN_POSTS.map((p) => p.slug));
  const categories = new Set(DESIGN_CATEGORIES.map((c) => c.slug));
  for (const [from, target] of Object.entries(LIVE_SITE_REDIRECTS)) {
    const [kind, value] = target.includes(":") ? target.split(":", 2) : ["page", target];
    const ok =
      kind === "project" ? projects.has(value) :
      kind === "article" ? posts.has(value) :
      kind === "category" ? categories.has(value) :
      kind === "page" && value in SLUGS;
    assert.ok(ok, `${from} → ${target}`);
    assert.equal(from, from.toLowerCase(), `${from} is lower-case`);
  }
});

test("a redirect lands in one hop and keeps the visitor's language", () => {
  for (const url of LIVE_URLS) {
    const to = redirectLiveSitePath(url);
    if (!to) continue;
    const locale = url.split("/")[1];
    assert.ok(to.path.startsWith(`/${locale}`), `${url} → ${to.path}`);
    assert.equal(redirectLiveSitePath(to.path), null, `${url} → ${to.path} redirects again`);
    assert.equal(redirectLegacyPath(to.path), null, `${url} → ${to.path} hits a legacy redirect`);
  }
  assert.deepEqual(redirectLiveSitePath("/fr/kurban"), { path: `/fr/${SLUGS.qurbani}`, hash: "" });
  assert.deepEqual(redirectLiveSitePath("/ar/yemen-donate/"), { path: miaPath("projectDetail", "ar", "yemen-relief"), hash: "" });
  assert.deepEqual(redirectLiveSitePath("/tr/bagis-filistin"), { path: `/tr/${SLUGS.projects}`, hash: "palestine" });
  assert.deepEqual(redirectLiveSitePath("/ar/blog/HasekiHurremSultanEndowment"), { path: `/ar/${SLUGS.blog}`, hash: "" });
  assert.deepEqual(redirectLiveSitePath("/tr/haberler/eski-bir-haber"), { path: `/tr/${SLUGS.news}`, hash: "" });
});

test("no redirect hides a page of this site", () => {
  const pages = new Set(Object.values(SLUGS as Record<MinbarRoute, string>).filter(Boolean));
  for (const from of Object.keys(LIVE_SITE_REDIRECTS)) {
    assert.ok(!pages.has(from), `${from} is a page of this site`);
  }
  assert.equal(redirectLiveSitePath("/ar/about-us"), null);
  assert.equal(redirectLiveSitePath("/en/blog/some-post"), null);
});

test("hero slide links written the short way land on a page", async () => {
  const { localizeSlideLink } = await import("../../lib/minbar/slide-link");
  assert.equal(localizeSlideLink("/yemen-relief", "en"), "/en/yemen-relief");
  assert.equal(localizeSlideLink("/zakat", "ar"), `/ar/${SLUGS.zakatCalculator}`);
  assert.equal(localizeSlideLink("/ar/qurbani", "tr"), `/tr/${SLUGS.qurbani}`);
  assert.equal(localizeSlideLink(`/${SLUGS.projects}#relief`, "fr"), `/fr/${SLUGS.projects}#relief`);
  assert.equal(localizeSlideLink("/bagis-filistin", "tr"), `/tr/${SLUGS.projects}#palestine`);
  assert.equal(localizeSlideLink("#quick_donate", "ar"), "#quick_donate");
  assert.equal(localizeSlideLink("https://example.org/x", "ar"), "https://example.org/x");
  assert.equal(localizeSlideLink("  ", "ar"), "");
});

test("the bank-accounts page is on the Turkish site only (checklist item 29)", () => {
  assert.equal(redirectLiveSitePath("/ar/hsabatna-albnkya")?.path, miaPath("contact", "ar"));
  assert.equal(redirectLiveSitePath("/en/our-bank-accounts")?.path, miaPath("contact", "en"));
  assert.equal(redirectLiveSitePath("/tr/banka-hesaplarimiz")?.path, miaPath("bankAccounts", "tr"));
});
