import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { SITE_CONFIG, SITE_TEL, SITE_WHATSAPP_URL } from "../../lib/site-config";

test("WhatsApp and phone links are derived from the central site config", () => {
  assert.match(SITE_CONFIG.contact.whatsapp, /^\d{10,15}$/);
  assert.equal(SITE_WHATSAPP_URL, `https://wa.me/${SITE_CONFIG.contact.whatsapp}`);
  assert.equal(SITE_TEL, `tel:${SITE_CONFIG.contact.phone.replace(/\s/g, "")}`);
});

test("no WhatsApp number is hardcoded in the public site's code", () => {
  const files: string[] = [];
  const walk = (d: string) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name);
    if (e.isDirectory()) { if (!/node_modules|\(dashboard\)|[\\/]api$|tests?$/.test(p)) walk(p); } else if (/\.(tsx?|json)$/.test(e.name)) files.push(p); } };
  for (const d of ["app", "components", "lib/minbar"]) if (fs.existsSync(d)) walk(d);
  const bad = files.flatMap((f) => [...fs.readFileSync(f, "utf8").matchAll(/wa\.me\/(\d+)|whatsapp(?:Number)?\s*[:=]\s*"(\d{10,15})"/gi)]
    .map((m) => m[1] ?? m[2]).filter((n) => n && n !== SITE_CONFIG.contact.whatsapp).map((n) => `${f}: ${n}`));
  assert.deepEqual(bad, []);
});
