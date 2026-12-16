import "server-only";
import { randomUUID } from "node:crypto";
import { IntlMessageFormat } from "intl-messageformat";
import { Prisma } from "@prisma/client";
import { revalidateTag, unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import { SUPPORTED_LOCALES } from "@/lib/locales";
import { SITE_HOSTNAME } from "@/lib/site-config";
import { messagesFor } from "@/i18n/locale-messages";
import { SITE_IDENTITY_KEY, sitePageDefinition, SITE_PAGES, type SitePageKey } from "./registry";
import { flattenTree, overrideProblem, treeFromLeaves, type MessageLeaf, type MessageTree } from "./tree";
import { parseSiteIdentity, siteIdentitySchema, type SiteIdentity } from "./identity";
import { parseSectors, publicSectors, sectorsSchema, SITE_SECTORS_KEY, type Sector } from "./sectors";
import { boardSchema, parseBoard, publicBoard, SITE_BOARD_KEY, type BoardMember } from "./board";
import { ambassadorsSchema, parseAmbassadors, publicAmbassadors, SITE_AMBASSADORS_KEY, type Ambassador } from "./ambassadors";
import { giveSceneSchema, parseGiveScene, SITE_SCENE_KEY, type GiveSceneSettings } from "./give-scene";

/**
 * Admin-edited page copy, images and site identity (`SitePageContent`).
 * The public site reads it through the cached readers below; the dashboard
 * reads and writes single rows with a revision check, like the gift settings.
 */

export const SITE_PAGES_CACHE_TAG = "site-pages";

export type SitePageContentDocument = {
  text: Partial<Record<string, MessageTree>>;
  images: Record<string, string>;
};

export class SitePageConflict extends Error {}
export class SitePageInvalid extends Error {
  constructor(message: string, readonly detail?: { locale?: string; path?: string; reason?: string }) {
    super(message);
  }
}

/** The page's default strings in one locale (the message files). */
export function sitePageDefaults(key: SitePageKey, locale: string): MessageTree {
  const sitePages = messagesFor(locale).sitePages as Record<string, unknown> | undefined;
  const tree = sitePages?.[key];
  return tree && typeof tree === "object" ? (tree as MessageTree) : {};
}

function parseDocument(stored: unknown): SitePageContentDocument {
  const doc: SitePageContentDocument = { text: {}, images: {} };
  if (!stored || typeof stored !== "object") return doc;
  const { text, images } = stored as Record<string, unknown>;
  if (text && typeof text === "object") {
    for (const locale of SUPPORTED_LOCALES) {
      const tree = (text as Record<string, unknown>)[locale];
      if (tree && typeof tree === "object") doc.text[locale] = tree as MessageTree;
    }
  }
  if (images && typeof images === "object") {
    for (const [slot, url] of Object.entries(images)) if (typeof url === "string" && url) doc.images[slot] = url;
  }
  return doc;
}

/** A path under `public/`, or an upload: `next/image` only loads hosts listed in next.config.ts. */
function isAllowedImage(value: string): boolean {
  if (/^\/(?!\/)\S*$/.test(value)) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (url.hostname === "res.cloudinary.com" || url.hostname === SITE_HOSTNAME);
  } catch {
    return false;
  }
}

/**
 * Keeps only the strings that differ from the defaults and are safe to format.
 * Throws `SitePageInvalid` naming the first string that would break the page.
 */
export function cleanSitePageDocument(key: SitePageKey, input: SitePageContentDocument): SitePageContentDocument {
  const page = sitePageDefinition(key);
  if (!page) throw new SitePageInvalid("unknown-page");
  const out: SitePageContentDocument = { text: {}, images: {} };
  for (const locale of SUPPORTED_LOCALES) {
    const defaults = new Map(flattenTree(sitePageDefaults(key, locale)).map((leaf) => [leaf.path, leaf.value]));
    const kept: MessageLeaf[] = [];
    for (const { path, value } of flattenTree(input.text[locale])) {
      const fallback = defaults.get(path);
      if (fallback === undefined) continue; // a string the page no longer has
      const text = value.trim();
      if (!text || text === fallback) continue;
      const problem = overrideProblem(fallback, text);
      if (problem) throw new SitePageInvalid("invalid-text", { locale, path, reason: problem });
      try {
        // Parsing happens in the constructor: a syntax next-intl could not format throws here.
        new IntlMessageFormat(text, locale);
      } catch {
        throw new SitePageInvalid("invalid-text", { locale, path, reason: "syntax" });
      }
      kept.push({ path, value: text });
    }
    if (kept.length) out.text[locale] = treeFromLeaves(kept);
  }
  for (const [slot, url] of Object.entries(input.images)) {
    const fallback = page.images[slot];
    const value = url.trim();
    if (fallback === undefined || !value || value === fallback) continue;
    if (value.length > 2000 || !isAllowedImage(value)) throw new SitePageInvalid("invalid-image", { path: slot });
    out.images[slot] = value;
  }
  return out;
}

async function readRow(id: string) {
  const row = await prisma.sitePageContent.findUnique({ where: { id } });
  return { content: row?.content ?? null, revision: row?.revision ?? null };
}

async function writeRow(id: string, content: unknown, revision: string | null): Promise<string> {
  const nextRevision = randomUUID();
  const json = content as Prisma.InputJsonValue;
  if (revision === null) {
    try {
      await prisma.sitePageContent.create({ data: { id, content: json, revision: nextRevision } });
    } catch (error) {
      if (error && typeof error === "object" && "code" in error && error.code === "P2002") throw new SitePageConflict();
      throw error;
    }
  } else {
    const changed = await prisma.sitePageContent.updateMany({ where: { id, revision }, data: { content: json, revision: nextRevision } });
    if (changed.count !== 1) throw new SitePageConflict();
  }
  revalidateTag(SITE_PAGES_CACHE_TAG, { expire: 0 });
  return nextRevision;
}

export async function readSitePageDocument(key: SitePageKey) {
  const row = await readRow(key);
  return { content: parseDocument(row.content), revision: row.revision };
}

export async function saveSitePageDocument(key: SitePageKey, input: SitePageContentDocument, revision: string | null) {
  const content = cleanSitePageDocument(key, input);
  return { content, revision: await writeRow(key, content, revision) };
}

export async function readSiteIdentityDocument() {
  const row = await readRow(SITE_IDENTITY_KEY);
  return { identity: parseSiteIdentity(row.content), revision: row.revision };
}

export async function saveSiteIdentityDocument(input: SiteIdentity, revision: string | null) {
  const parsed = siteIdentitySchema.safeParse(input);
  if (!parsed.success) throw new SitePageInvalid(parsed.error.issues[0]?.message || "invalid", { path: parsed.error.issues[0]?.path.join(".") });
  return { identity: parsed.data, revision: await writeRow(SITE_IDENTITY_KEY, parsed.data, revision) };
}

export async function readAmbassadorsDocument() {
  const row = await readRow(SITE_AMBASSADORS_KEY);
  return { ambassadors: parseAmbassadors(row.content), revision: row.revision };
}

export async function saveAmbassadorsDocument(input: Ambassador[], revision: string | null) {
  const parsed = ambassadorsSchema.safeParse(input);
  if (!parsed.success) throw new SitePageInvalid(parsed.error.issues[0]?.message || "invalid", { path: parsed.error.issues[0]?.path.join(".") });
  const ambassadors = parsed.data as Ambassador[];
  return { ambassadors, revision: await writeRow(SITE_AMBASSADORS_KEY, { list: ambassadors }, revision) };
}

export async function readBoardDocument() {
  const row = await readRow(SITE_BOARD_KEY);
  return { members: parseBoard(row.content), revision: row.revision };
}

export async function saveBoardDocument(input: BoardMember[], revision: string | null) {
  const parsed = boardSchema.safeParse(input);
  if (!parsed.success) throw new SitePageInvalid(parsed.error.issues[0]?.message || "invalid", { path: parsed.error.issues[0]?.path.join(".") });
  const members = parsed.data as BoardMember[];
  return { members, revision: await writeRow(SITE_BOARD_KEY, { list: members }, revision) };
}

export async function readSectorsDocument() {
  const row = await readRow(SITE_SECTORS_KEY);
  return { sectors: parseSectors(row.content), revision: row.revision };
}

export async function saveSectorsDocument(input: Sector[], revision: string | null) {
  const parsed = sectorsSchema.safeParse(input);
  if (!parsed.success) throw new SitePageInvalid(parsed.error.issues[0]?.message || "invalid", { path: parsed.error.issues[0]?.path.join(".") });
  const sectors = parsed.data as Sector[];
  return { sectors, revision: await writeRow(SITE_SECTORS_KEY, { list: sectors }, revision) };
}

export async function readGiveSceneDocument() {
  const row = await readRow(SITE_SCENE_KEY);
  return { scene: parseGiveScene(row.content), revision: row.revision };
}

export async function saveGiveSceneDocument(input: GiveSceneSettings, revision: string | null) {
  const parsed = giveSceneSchema.safeParse(input);
  if (!parsed.success) throw new SitePageInvalid(parsed.error.issues[0]?.message || "invalid", { path: parsed.error.issues[0]?.path.join(".") });
  const scene = parsed.data as GiveSceneSettings;
  return { scene, revision: await writeRow(SITE_SCENE_KEY, { items: scene }, revision) };
}

/* ── Public readers (cached; the dashboard save expires the tag) ─────────── */

const readAllRows = unstable_cache(
  async () => {
    const rows = await prisma.sitePageContent.findMany({ select: { id: true, content: true } });
    return Object.fromEntries(rows.map((row) => [row.id, row.content])) as Record<string, unknown>;
  },
  ["site-page-content-v1"],
  { revalidate: 300, tags: [SITE_PAGES_CACHE_TAG] },
);

let warned = false;
async function allRows(): Promise<Record<string, unknown>> {
  if (!process.env.DATABASE_URL) return {};
  try {
    return await readAllRows();
  } catch (error) {
    if (!warned) {
      warned = true;
      console.warn("[site-pages] could not read SitePageContent; using the message files", error instanceof Error ? error.message : error);
    }
    return {};
  }
}

/** The admin's text for every page in one locale, as `{ <pageKey>: tree }` to lay over `sitePages`. */
export async function siteTextOverrides(locale: string): Promise<Record<string, MessageTree>> {
  const rows = await allRows();
  const out: Record<string, MessageTree> = {};
  for (const page of SITE_PAGES) {
    const tree = parseDocument(rows[page.key]).text[locale];
    if (tree) out[page.key] = tree;
  }
  return out;
}

/** A page's images: the admin's choice for each slot, else the design's photo. */
export async function sitePageImages(key: SitePageKey): Promise<Record<string, string>> {
  const page = sitePageDefinition(key);
  if (!page) return {};
  const stored = parseDocument((await allRows())[key]).images;
  return Object.fromEntries(Object.entries(page.images).map(([slot, fallback]) => [slot, stored[slot] || fallback]));
}

/** The site identity, falling back to `lib/site-config.ts`. */
export async function getSiteIdentity(): Promise<SiteIdentity> {
  return parseSiteIdentity((await allRows())[SITE_IDENTITY_KEY]);
}

/** Published sectors with an Arabic title and at least one category, in the dashboard's order. */
export async function getPublicSectors(): Promise<Sector[]> {
  return publicSectors(parseSectors((await allRows())[SITE_SECTORS_KEY]));
}

/** Published board and management members with a name and a photo, in the dashboard's order. */
export async function getPublicBoard(): Promise<BoardMember[]> {
  return publicBoard(parseBoard((await allRows())[SITE_BOARD_KEY]));
}

/** Published ambassadors with a name and a photo, in the dashboard's order. */
export async function getPublicAmbassadors(): Promise<Ambassador[]> {
  return publicAmbassadors(parseAmbassadors((await allRows())[SITE_AMBASSADORS_KEY]));
}

/** The scene's item → project and amount settings (`lib/site-pages/give-scene.ts`). */
export async function getGiveScene(): Promise<GiveSceneSettings> {
  return parseGiveScene((await allRows())[SITE_SCENE_KEY]);
}
