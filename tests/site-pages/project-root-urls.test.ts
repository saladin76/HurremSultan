import test from "node:test";
import assert from "node:assert/strict";
import { miaPath, routeForPathname } from "../../lib/minbar/routes";
import { redirectLegacyPath } from "../../lib/minbar/slug-routing";
import { redirectLiveSitePath } from "../../lib/minbar/live-site-redirects";
import { isReservedRootSlug } from "../../lib/minbar/reserved-slugs";
import { DESIGN_PROJECTS } from "../../prisma/seed-design/data";

test("a project lives at the site root", () => {
  assert.equal(miaPath("projectDetail", "ar", "yemen-relief"), "/ar/yemen-relief");
  assert.equal(miaPath("projectDetail", "en"), "/en");
  assert.equal(miaPath("projects", "tr"), "/tr/bagislar");
});

test("a single segment that is no page is a project", () => {
  assert.equal(routeForPathname("/ar/yemen-relief"), "projectDetail");
  assert.equal(routeForPathname("/en/%D8%BA%D8%B2%D8%A9"), "projectDetail");
  assert.equal(routeForPathname("/ar/bagislar"), "projects");
  assert.equal(routeForPathname("/ar/zakat-calculator"), "zakatCalculator");
  assert.equal(routeForPathname("/ar/ibadan-lana"), "ibadanProject");
  for (const page of ["/ar/search", "/ar/videos", "/en/category", "/en/gift", "/ar/reminders"]) {
    assert.equal(routeForPathname(page), null, page);
  }
  assert.equal(routeForPathname("/ar/blog/some-post"), "article");
  assert.equal(routeForPathname("/ar/category/x"), null);
});

test("the old project URLs reach the root in one hop", () => {
  assert.equal(redirectLegacyPath("/ar/bagislar/yemen-relief"), "/ar/yemen-relief");
  assert.equal(redirectLegacyPath("/en/projects/yemen-relief"), "/en/yemen-relief");
  assert.equal(redirectLegacyPath(`/ar/${encodeURIComponent("المشاريع")}/yemen-relief`), "/ar/yemen-relief");
  assert.equal(redirectLegacyPath("/ar/en/bagislar/yemen-relief"), "/ar/yemen-relief");
  assert.equal(redirectLegacyPath("/ar/bagislar"), null);
  assert.equal(redirectLegacyPath("/ar/projects"), "/ar/bagislar");
  assert.equal(redirectLegacyPath("/ar/yemen-relief"), null);
});

test("every seeded project is served at its root URL", () => {
  for (const { slug } of DESIGN_PROJECTS) {
    for (const locale of ["ar", "en", "tr"]) {
      const path = miaPath("projectDetail", locale, slug);
      assert.equal(redirectLiveSitePath(path), null, `${path} is redirected by an old live-site URL`);
      assert.equal(redirectLegacyPath(path), null, `${path} is redirected by a legacy slug`);
      assert.equal(routeForPathname(path), "projectDetail", path);
    }
  }
});

test("a project may not take an old live-site URL that leads elsewhere", () => {
  assert.ok(isReservedRootSlug("kurban"));
  assert.ok(isReservedRootSlug("hakkimizda"));
  assert.ok(isReservedRootSlug("search"));
  assert.equal(isReservedRootSlug("yemen-relief"), false);
  assert.equal(isReservedRootSlug("ibadan-lana"), false);
});
