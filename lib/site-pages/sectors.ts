import { z } from "zod";
import { SUPPORTED_LOCALES } from "@/lib/locales";
import type { LocalizedText } from "./ambassadors";

/**
 * "قطاعات عملنا" (checklist item 119): the foundation's sectors (education, water, health…),
 * each a title, a short text, an optional photo and the categories that belong to it.
 * Edited at `/dashboard/site-pages/sectors` and stored as one `SitePageContent` row
 * (`sectors`). The public page `/our-sectors` and its links appear only once at least one
 * sector is published ("عند نشرها"). No server-only imports: the dashboard form uses the same
 * shape and schema.
 */

export const SITE_SECTORS_KEY = "sectors";
export const SECTORS_MAX = 24;
export const SECTOR_CATEGORIES_MAX = 30;

export type Sector = {
  id: string;
  title: LocalizedText;
  text: LocalizedText;
  image: string;
  /** Category ids, in the order the page lists them. */
  categoryIds: string[];
  published: boolean;
};

const localized = (max: number) =>
  z.object(Object.fromEntries(SUPPORTED_LOCALES.map((locale) => [locale, z.string().trim().max(max).optional()]))).strict();

const image = z.string().trim().max(2000).refine((v) => v === "" || /^\/(?!\/)\S*$/.test(v) || /^https:\/\/res\.cloudinary\.com\/\S+$/.test(v), "invalid-photo");

export const sectorSchema = z.object({
  id: z.string().trim().regex(/^[A-Za-z0-9_-]{1,40}$/),
  title: localized(80),
  text: localized(400),
  image,
  categoryIds: z.array(z.string().regex(/^[a-f0-9]{24}$/i)).max(SECTOR_CATEGORIES_MAX),
  published: z.boolean(),
}).strict();

export const sectorsSchema = z.array(sectorSchema).max(SECTORS_MAX)
  .refine((list) => new Set(list.map((s) => s.id)).size === list.length, "duplicate-id")
  .refine((list) => list.every((s) => !s.published || ((s.title.ar ?? "") !== "" && s.categoryIds.length > 0)), "published-needs-title-and-category");

/** Stored row → list; anything malformed reads as no sectors rather than breaking the page. */
export function parseSectors(stored: unknown): Sector[] {
  const list = stored && typeof stored === "object" ? (stored as { list?: unknown }).list : null;
  const parsed = sectorsSchema.safeParse(list ?? []);
  return parsed.success ? (parsed.data as Sector[]) : [];
}

export function publicSectors(list: readonly Sector[]): Sector[] {
  return list.filter((s) => s.published && s.title.ar && s.categoryIds.length > 0);
}
