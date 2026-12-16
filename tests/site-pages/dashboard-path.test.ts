import assert from "node:assert/strict";
import test from "node:test";
import { SUPPORTED_LOCALES } from "../../lib/locales";
import { dashboardSignInHref, unlocalizedDashboardPath } from "../../lib/dashboard/sign-in-path";
import { safeAuthCallback } from "../../lib/auth-safe-callback";

test("a localized dashboard URL goes to the one dashboard address", () => {
  for (const locale of SUPPORTED_LOCALES) {
    assert.equal(unlocalizedDashboardPath(`/${locale}/dashboard`, SUPPORTED_LOCALES), "/dashboard");
    assert.equal(unlocalizedDashboardPath(`/${locale}/dashboard/donations/new`, SUPPORTED_LOCALES), "/dashboard/donations/new");
  }
  for (const path of ["/dashboard", "/dashboard/donations", "/en", "/en/dashboards", "/xx/dashboard", "/en/blog/dashboard"]) {
    assert.equal(unlocalizedDashboardPath(path, SUPPORTED_LOCALES), null, path);
  }
});

test("signing in returns to the dashboard screen that was asked for", () => {
  assert.equal(dashboardSignInHref(), "/auth/signin?callbackUrl=%2Fdashboard");
  assert.equal(dashboardSignInHref("/dashboard/donations?page=2"), "/auth/signin?callbackUrl=%2Fdashboard%2Fdonations%3Fpage%3D2");
  assert.equal(dashboardSignInHref("//evil.example"), "/auth/signin?callbackUrl=%2Fdashboard");
  assert.equal(safeAuthCallback("/dashboard/donations?page=2", "ar", "/ar/account"), "/dashboard/donations?page=2");
  assert.equal(safeAuthCallback(null, "ar", "/ar/account"), "/ar/account");
  assert.equal(safeAuthCallback("//evil.example", "ar", "/ar/account"), "/ar/account");
});
