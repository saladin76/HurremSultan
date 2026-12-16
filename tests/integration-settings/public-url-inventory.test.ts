import { SITE_HOSTNAME } from "../../lib/site-config";
import test from "node:test";
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

// The integration suite transpiles TS into .integration-test-build. Resolve the
// CLI from the repo root rather than a relative path inside the test build.
async function loadAudit() {
  const url = pathToFileURL(resolve(process.cwd(), "scripts/qa-public-url-inventory.mjs")).href;
  // Native import is retained even when this test is transpiled to CommonJS.
  return (new Function("specifier", "return import(specifier)"))(url) as Promise<{
    locs: (xml: string) => string[];
    safePublicUrl: (url: string) => URL | null;
    queryRetained: (from: string, to: string) => boolean;
    resolveRedirect: (from: string, fetcher: (url: string) => Promise<Response>) => Promise<{status: string | number; hops?: Array<{retainedQuery: boolean}>}>;
    LEGACY_AD_PROBES: string[];
    extractSeoLinks: (html: string) => { canonical: string; alternates: Record<string,string>; robots: string };
  }>;
}

test("sitemap index / shard inventory extracts all loc entries without altering URLs", async () => {
  const audit = await loadAudit();
  assert.deepEqual(audit.locs(`<sitemapindex><sitemap><loc>https://${SITE_HOSTNAME}/sitemap/static.xml</loc></sitemap><sitemap><loc>https://${SITE_HOSTNAME}/sitemap/posts-0.xml</loc></sitemap></sitemapindex>`), [
    `https://${SITE_HOSTNAME}/sitemap/static.xml`, `https://${SITE_HOSTNAME}/sitemap/posts-0.xml`,
  ]);
});
test("read-only public audit must never contact private, checkout or other hosts", async () => {
  const audit = await loadAudit();
  for (const path of ["/ar/checkout", "/tr/cart", "/en/account", "/ar/success/fixture", "/api/donations", "/dashboard", "/ar/receipt/fixture", "/ar/payment-failed"]) {
    assert.equal(audit.safePublicUrl(`https://${SITE_HOSTNAME}` + path), null, path);
  }
  assert.equal(audit.safePublicUrl(`http://${SITE_HOSTNAME}/ar/bagislar`), null);
  assert.equal(audit.safePublicUrl("https://other.example/ar/bagislar"), null);
  assert.ok(audit.safePublicUrl(`https://${SITE_HOSTNAME}/tr/bagislar/example`));
});
test("redirect audit refuses loss of repeated UTM values and click IDs", async () => {
  const audit = await loadAudit();
  const source = `https://${SITE_HOSTNAME}/ar/ghr?utm_source=ads&utm_campaign=test&gclid=x&fbclid=y&ref=a&ref=b`;
  assert.equal(audit.queryRetained(source, `https://${SITE_HOSTNAME}/ar/bagislar?utm_source=ads&utm_campaign=test&gclid=x&fbclid=y&ref=a&ref=b`), true);
  assert.equal(audit.queryRetained(source, `https://${SITE_HOSTNAME}/ar/bagislar?utm_source=ads&utm_campaign=test&gclid=x&fbclid=y&ref=a`), false);
});
test("redirect audit reports canonical redirection and catches dropped ad attribution", async () => {
  const audit = await loadAudit();
  const from = `https://${SITE_HOSTNAME}/ar/ghr?utm_source=facebook&gclid=TEST`;
  const success = await audit.resolveRedirect(from, async (url: string) => ({
    status: url.includes("/ghr") ? 308 : 200,
    headers: new Headers(url.includes("/ghr") ? { location: "/ar/bagislar?utm_source=facebook&gclid=TEST" } : {}),
  } as Response));
  assert.equal(success.status, 200);
  assert.equal(success.hops?.length, 1);
  assert.equal(success.hops?.[0].retainedQuery, true);
  const failure = await audit.resolveRedirect(from, async (url: string) => ({
    status: url.includes("/ghr") ? 301 : 200,
    headers: new Headers(url.includes("/ghr") ? { location: "/ar/bagislar" } : {}),
  } as Response));
  assert.equal(failure.status, "QUERY_LOST");
});
test("SEO inspection reads canonical and language alternates from server HTML", async () => {
  const audit = await loadAudit();
  const parsed = audit.extractSeoLinks(`<html><head><link rel="canonical" href="https://${SITE_HOSTNAME}/ar/bagislar"><link rel="alternate" hreflang="ar" href="https://${SITE_HOSTNAME}/ar/bagislar"><link rel="alternate" hreflang="tr" href="https://${SITE_HOSTNAME}/tr/bagislar"><meta name="robots" content="index,follow"></head></html>`);
  assert.equal(parsed.canonical, `https://${SITE_HOSTNAME}/ar/bagislar`);
  assert.equal(parsed.alternates.ar, `https://${SITE_HOSTNAME}/ar/bagislar`);
  assert.equal(parsed.alternates.tr, `https://${SITE_HOSTNAME}/tr/bagislar`);
  assert.equal(parsed.robots, "index,follow");
});

