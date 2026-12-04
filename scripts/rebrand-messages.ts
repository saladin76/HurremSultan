/**
 * One-off: strip the Minber al-Aqsa identity out of the translation bundles and
 * write the identity from lib/site-config.ts in its place.
 *
 *   npx tsx scripts/rebrand-messages.ts            # rewrite i18n/messages + i18n/profile-card-update
 *   npx tsx scripts/rebrand-messages.ts --report   # only list strings that still look Minber-specific
 *
 * What it does, per locale file:
 *  1. Drops namespaces that belonged only to deleted Minber pages.
 *  2. Sets the organisation-name keys to the configured name.
 *  3. Replaces every known spelling of the old organisation name, its domain,
 *     e-mail and motto inside all remaining strings.
 *  4. Prints the strings that still mention Al-Aqsa / Al-Quds / Gaza / Minbar,
 *     which are content (not naming) and need an editor.
 */
import fs from "node:fs";
import path from "node:path";
import { SITE_CONFIG, SITE_HOSTNAME, siteName, siteSeoCopy, siteTagline } from "../lib/site-config";

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
type Obj = { [k: string]: Json };

const REPORT_ONLY = process.argv.includes("--report");
const DIRS = ["i18n/messages", "i18n/profile-card-update"];

/** Namespaces used only by deleted Minber pages / dead legacy pages. */
const DROP_NAMESPACES = ["about", "aqsa", "jerusalem", "zenki", "AboutUs", "HomePage", "Footer"];

/** Keys whose whole value is the organisation's name. */
const NAME_KEYS = ["common.orgOfficialName", "certificates.orgName", "QuickDonate.associationName"];
/** Keys whose whole value is the motto. */
const MOTTO_KEYS = ["common.motto", "certificates.motto", "email.ui.footerTagline"];

/* Old-name spellings, longest first so a full name is never half-replaced. */
const OLD_NAMES_AR = [
  "مؤسسة منبر الأقصى الدولية الدولية للتضامن",
  "مؤسسة منبر الأقصى الدولية",
  "منبر الأقصى الدولية",
  "مؤسسة المنبر",
  "منبر الأقصى",
  "منبر الأقصي",
];
const OLD_NAMES_LATIN = [
  "Uluslararası Minber-i Aksâ Derneği",
  "Minbar Al Aqsa International Association",
  "Minbar Al-Aqsa International Association",
  "Minbar al-Aqsa International Association",
  "Minberiaksa International Solidarity Association",
  "Minberiaksa Relief and Solidarity Association",
  "Minberiaksa Uluslararası Yardımlaşma Derneği",
  "Minberiaksa Yardımlaşma ve Dayanışma Derneği",
  "Association internationale Minbar al-Aqsa",
  "Minbar Al Aqsa Derneği",
  "Minber-i Aksâ Derneği",
  "Minbar Al Aqsa International",
  "Minbar Al Aqsa",
  "Minbar Al-Aqsa",
  "Minbar al-Aqsa",
  "Minber Al-Aqsa",
  "Minber Al Aqsa",
  "Minber al-Aqsa",
  "Minber Al-Aksa",
  "Minber-i Aksâ",
  "Minber-i Aksa",
  "Minberi Aksa",
  "Minberiaksa",
];

const OLD_MOTTOS = [
  "لنكن للقدس منبرًا",
  "Let us be a minbar for Al-Quds",
  "Kudüs İçin Bir Minber Olalım",
];

/** Strings that still describe the old organisation's mission. */
const LEFTOVER = /Minb[ae]r|Minberi|منبر الأقص|Aks[aâ]\b|الأقصى|Al-?Aqsa|Quds|القدس|Kudüs|Gaza|غزة/i;

function getPath(o: Obj, p: string): Json | undefined {
  return p.split(".").reduce<Json | undefined>((cur, k) => (cur && typeof cur === "object" && !Array.isArray(cur) ? (cur as Obj)[k] : undefined), o);
}
function setPath(o: Obj, p: string, v: Json) {
  const parts = p.split(".");
  let cur: Obj = o;
  for (const k of parts.slice(0, -1)) {
    if (!cur[k] || typeof cur[k] !== "object" || Array.isArray(cur[k])) return; // only set existing keys
    cur = cur[k] as Obj;
  }
  if (parts.at(-1)! in cur) cur[parts.at(-1)!] = v;
}

function collectLocaleNames(o: Obj): string[] {
  const out: string[] = [];
  for (const key of [...NAME_KEYS, "AboutUs.associationName"]) {
    const v = getPath(o, key);
    if (typeof v === "string" && v.trim()) out.push(v.trim());
  }
  return out;
}

function rewriteString(s: string, locale: string, oldNames: string[]): string {
  const name = siteName(locale);
  let out = s;
  out = out.split(`info@${"minberiaksa.org"}`).join(SITE_CONFIG.contact.email);
  out = out.replace(/(?:https?:\/\/)?(?:www\.)?minberiaksa\.org/gi, SITE_HOSTNAME);
  for (const motto of OLD_MOTTOS) out = out.split(motto).join(siteTagline(locale));
  for (const old of oldNames) out = out.split(old).join(name);
  // A bare capitalised "Minber" / "Minbar" is the old short brand (lowercase "minbar" is the pulpit).
  out = out.replace(/\bMinb[ae]r\b/g, name);
  return out;
}

function walkStrings(o: Json, fn: (s: string) => string): Json {
  if (typeof o === "string") return fn(o);
  if (Array.isArray(o)) return o.map((v) => walkStrings(v, fn));
  if (o && typeof o === "object") return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, walkStrings(v, fn)]));
  return o;
}

function leftovers(o: Json, prefix = "", out: string[] = []): string[] {
  if (typeof o === "string") { if (LEFTOVER.test(o)) out.push(`${prefix} = ${o.slice(0, 100)}`); return out; }
  if (Array.isArray(o)) { o.forEach((v, i) => leftovers(v, `${prefix}[${i}]`, out)); return out; }
  if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) leftovers(v, prefix ? `${prefix}.${k}` : k, out);
  return out;
}

let total = 0;
for (const dir of DIRS) {
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
    const locale = path.basename(file, ".json");
    const full = path.join(dir, file);
    let data = JSON.parse(fs.readFileSync(full, "utf8")) as Obj;

    if (!REPORT_ONLY) {
      const oldNames = [...new Set([...collectLocaleNames(data), ...OLD_NAMES_AR, ...OLD_NAMES_LATIN])].sort((a, b) => b.length - a.length);
      for (const ns of DROP_NAMESPACES) delete data[ns];
      for (const key of NAME_KEYS) setPath(data, key, siteName(locale));
      for (const key of MOTTO_KEYS) setPath(data, key, siteTagline(locale));
      setPath(data, "certificates.aboutFoundation", siteSeoCopy(locale).description);
      data = walkStrings(data, (s) => rewriteString(s, locale, oldNames)) as Obj;
      const raw = fs.readFileSync(full, "utf8");
      const eol = raw.includes("\r\n") ? "\r\n" : "\n";
      const indent = /^\{\r?\n( +|\t+)/.exec(raw)?.[1] ?? "  ";
      const body = JSON.stringify(data, null, indent) + (raw.endsWith("\n") ? "\n" : "");
      fs.writeFileSync(full, eol === "\n" ? body : body.replace(/\n/g, eol));
    }

    const left = leftovers(data);
    total += left.length;
    if (REPORT_ONLY || ["ar", "en", "tr"].includes(locale)) {
      console.log(`## ${full}: ${left.length} strings still mention Al-Aqsa / Al-Quds / Gaza / Minbar`);
      if (REPORT_ONLY) console.log(left.join("\n"));
    }
  }
}
console.log(`total leftover strings across all files: ${total}`);
