/**
 * One-off: copy the approved Hürrem Sultan wording from the design repo
 * (../HurremSultan-design/i18n/messages/{ar,tr,en}.json) onto the matching keys
 * of this app's message bundles. The design only ships ar, tr and en; the other
 * enabled locales are translated separately (docs/TRANSLATIONS_TO_REVIEW.md).
 *
 *   npx tsx scripts/apply-design-messages.ts [path-to-design-repo]
 *
 * Prints the app keys it changed, so the same keys can be retranslated for the
 * locales the design does not cover.
 */
import fs from "node:fs";
import path from "node:path";

type Obj = { [k: string]: unknown };

/** app key → design key. Only keys that mean the same thing on both sides. */
export const DESIGN_KEY_MAP: Record<string, string> = {
  "homepage.orgDescription": "footer.about",
  "navigation.about": "nav.about",
  "navigation.projects": "nav.projects",
  "navigation.zakat": "nav.zakat",
  "navigation.waqf": "nav.waqf",
  "navigation.news": "nav.news",
  "navigation.account": "nav.account",
  "navigation.cart": "nav.cart",
  "navigation.menu": "nav.menu",
  "navigation.contact": "footer.contact",
  "navigation.bankAccounts": "footer.banks",
  "navigation.privacy": "footer.privacy",
  "navigation.groupFoundation": "footer.colFoundation",
  "navigation.groupDonate": "footer.colGiving",
  "common.donateNow": "common.donateNow",
  "common.addToCart": "common.addToCart",
  "common.oneTime": "common.once",
  "common.raised": "common.raised",
  "projects.allProjects": "common.allProjects",
};

const DESIGN_LOCALES = ["ar", "tr", "en"] as const;

function get(o: Obj, p: string): unknown {
  return p.split(".").reduce<unknown>((cur, k) => (cur && typeof cur === "object" ? (cur as Obj)[k] : undefined), o);
}
function set(o: Obj, p: string, v: unknown): boolean {
  const parts = p.split(".");
  let cur = o;
  for (const k of parts.slice(0, -1)) {
    if (!cur[k] || typeof cur[k] !== "object") return false;
    cur = cur[k] as Obj;
  }
  const last = parts.at(-1)!;
  if (!(last in cur) || cur[last] === v) return false;
  cur[last] = v;
  return true;
}

if (require.main === module) {
  const designRoot = process.argv[2] ?? path.resolve("..", "HurremSultan-design");
  for (const locale of DESIGN_LOCALES) {
    const design = JSON.parse(fs.readFileSync(path.join(designRoot, "i18n/messages", `${locale}.json`), "utf8")) as Obj;
    const file = path.join("i18n/messages", `${locale}.json`);
    const raw = fs.readFileSync(file, "utf8");
    const app = JSON.parse(raw) as Obj;
    const changed: string[] = [];
    for (const [appKey, designKey] of Object.entries(DESIGN_KEY_MAP)) {
      const value = get(design, designKey);
      if (typeof value === "string" && set(app, appKey, value)) changed.push(`${appKey} = ${value}`);
    }
    const eol = raw.includes("\r\n") ? "\r\n" : "\n";
    fs.writeFileSync(file, (JSON.stringify(app, null, 2) + "\n").replace(/\n/g, eol));
    console.log(`## ${locale}: ${changed.length} keys\n${changed.join("\n")}`);
  }
}
