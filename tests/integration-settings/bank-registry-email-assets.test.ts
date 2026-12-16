import { SITE_CONFIG, siteName } from "../../lib/site-config";
import { SITE_HOSTNAME } from "../../lib/site-config";
import test from "node:test";
import assert from "node:assert/strict";
import * as registry from "../../lib/content/bank-account-registry";
import { normalizeEmailAssets } from "../../lib/templates/email-assets";
import { applyAppFont, APP_FONT_GOOGLE_LINK } from "../../lib/templates/font";

test("the bank-account registry tells legacy transfer-bank rows from published accounts", () => {
  const legacy = {
    _id: { $oid: "507f1f77bcf86cd799439011" },
    code: "ALBARAKA",
    nameAr: "بنك البركة",
  };
  assert.equal(registry.isLegacyTransferBank(legacy), true);
  assert.equal(
    registry.isLegacyTransferBank({
      ...legacy,
      name: "Published bank",
      slug: "bank",
      holder: "Foundation",
    }),
    false,
  );
  assert.equal(
    registry.isLegacyTransferBank({ _id: legacy._id }),
    false,
    "genuinely incomplete account rows stay repairable",
  );
});

test("email delivery replaces embedded institution logos and makes relative image/CTA paths public", () => {
  const result = normalizeEmailAssets(
    `<img alt="${siteName("ar")}" src="data:image/png;base64,ZmFrZQ=="><img alt="Project" src="/photos/project.png"><a href="/ar/donation-failed?t=secret">Retry</a>`,
  );
  assert.ok(
    result.includes(
      `src="https://${SITE_HOSTNAME}${SITE_CONFIG.logo.email}"`,
    ),
  );
  assert.ok(
    result.includes(`src="https://${SITE_HOSTNAME}/photos/project.png"`),
  );
  assert.ok(
    result.includes(
      `href="https://${SITE_HOSTNAME}/ar/donation-failed?t=secret"`,
    ),
  );
  assert.equal(result.includes("base64"), false);
  assert.equal(
    normalizeEmailAssets(
      '<img alt="Project" src="data:image/png;base64,ZmFrZQ==">',
    ),
    '<img alt="Project" src="data:image/png;base64,ZmFrZQ==">',
  );
});

test("Arabic delivery uses IBM Plex Sans Arabic with valid escaped CSS and preserves unrelated styles", () => {
  const input =
    '<html><head></head><body style="font-family:&quot;Arial&quot;,sans-serif;color:#111"><p style="font-family:Tahoma;font-size:16px">مرحبا</p></body></html>';
  const result = applyAppFont(input, "ar");
  assert.equal(
    (
      result.match(
        /font-family:&quot;IBM Plex Sans Arabic&quot;, Tahoma, Arial, sans-serif/g,
      ) ?? []
    ).length,
    2,
  );
  assert.ok(result.includes("color:#111"));
  assert.ok(result.includes("font-size:16px"));
  assert.ok(result.includes(APP_FONT_GOOGLE_LINK));
  assert.equal(
    applyAppFont(result, "ar"),
    result,
    "re-rendering is idempotent",
  );
  assert.ok(
    applyAppFont(input, "en").includes(
      "font-family:&quot;Arial&quot;,sans-serif",
    ),
  );
});

test("automatic email logo class repairs the embedded logo without changing other embedded pictures", () => {
  const html =
    '<html class="mia-auto-mail"><img class="logo" alt="" src="data:image/png;base64,ZmFrZQ=="><img alt="Project" src="data:image/png;base64,a2VlcA=="></html>';
  const result = normalizeEmailAssets(html);
  assert.ok(
    result.includes(
      `https://${SITE_HOSTNAME}${SITE_CONFIG.logo.email}`,
    ),
  );
  assert.ok(result.includes("data:image/png;base64,a2VlcA=="));
});
