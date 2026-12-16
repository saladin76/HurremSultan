import test from "node:test";
import assert from "node:assert/strict";
import { QUICK_DONATE_ROUTES, routeForPathname, slugFor, miaPath } from "../../lib/minbar/routes";

/**
 * `DEPLOYED_VS_DESIGN_AUDIT.md` § P2.1  the floating quick-donation pill is
 * mounted from a central allowlist, and the pathname → page mapping it depends
 * on has to be right for every shape of URL the site serves.
 */

test("pathnames resolve to their page, including locale slugs and list/detail pairs", () => {
  assert.equal(routeForPathname("/ar"), "home");
  assert.equal(routeForPathname("/en/"), "home");
  assert.equal(routeForPathname(miaPath("projects", "en")), "projects");
  assert.equal(routeForPathname(miaPath("projectDetail", "en", "some-slug")), "projectDetail");
  assert.equal(routeForPathname("/en/blog"), "blog");
  assert.equal(routeForPathname("/en/blog/257-rural-road-repair-recovery"), "article");
  assert.equal(routeForPathname("/en/success/000000000000000000000000"), "donationSuccess");
  // A locale's own slug for a page resolves to the same page.
  const arCalc = slugFor("zakatCalculator", "ar");
  assert.equal(routeForPathname(`/ar/${arCalc}`), "zakatCalculator");
});

test("paths outside the page map resolve to null", () => {
  assert.equal(routeForPathname("/dashboard/monthly"), null);
  assert.equal(routeForPathname("/api/donations/x"), null);
  assert.equal(routeForPathname("/en/no-such/page"), null);
  // One segment that is no page is a project at the site root.
  assert.equal(routeForPathname("/en/no-such-page"), "projectDetail");
  assert.equal(routeForPathname(""), null);
});

test("the pill is absent from the home, the donation modules, the blog and every transactional surface", () => {
  for (const route of ["home", "projects", "projectDetail", "zakatCalculator", "waqf", "recurring", "blog", "article", "cart", "checkout", "donationSuccess", "receipt", "thanksCertificate", "waqfCertificate", "account", "maintenance"] as const) {
    assert.equal(QUICK_DONATE_ROUTES.has(route), false, `${route} must not carry the quick-donate pill`);
  }
});

test("the pill is present on the reading pages", () => {
  for (const route of ["news", "contact", "volunteer", "partner"] as const) {
    assert.equal(QUICK_DONATE_ROUTES.has(route), true, `${route} should carry the quick-donate pill`);
  }
});
