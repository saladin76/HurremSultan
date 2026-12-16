import { z } from "zod";
import { SUPPORTED_LOCALES } from "@/lib/locales";

/**
 * Ihsan ambassadors (checklist item 69): real people with a photo, a name and a role or a
 * short quote, edited at `/dashboard/site-pages/ambassadors` and stored as one
 * `SitePageContent` row (`ambassadors`) with the same revision check as the identity.
 * The home section shows only published ambassadors that have a name and a photo, and
 * disappears when there are none: the design's placeholder names are never shown.
 * No server-only imports: the dashboard form uses the same shape and schema.
 */

export const SITE_AMBASSADORS_KEY = "ambassadors";
export const AMBASSADORS_MAX = 24;

/** Per-locale text; the Arabic is the fallback for a locale left empty. */
export type LocalizedText = Partial<Record<(typeof SUPPORTED_LOCALES)[number], string>>;

export type Ambassador = {
  id: string;
  name: string;
  photo: string;
  /** "Teacher, Istanbul" — shown under the name. */
  role: LocalizedText;
  /** A sentence in their words; optional. */
  quote: LocalizedText;
  published: boolean;
};

const localized = (max: number) =>
  z.object(Object.fromEntries(SUPPORTED_LOCALES.map((locale) => [locale, z.string().trim().max(max).optional()]))).strict();

/** An upload (Cloudinary) or a path under `public/`, as `next/image` can load. */
const photo = z.string().trim().max(2000).refine((v) => v === "" || /^\/(?!\/)\S*$/.test(v) || /^https:\/\/res\.cloudinary\.com\/\S+$/.test(v), "invalid-photo");

export const ambassadorSchema = z.object({
  id: z.string().trim().regex(/^[A-Za-z0-9_-]{1,40}$/),
  name: z.string().trim().max(80),
  photo,
  role: localized(120),
  quote: localized(280),
  published: z.boolean(),
}).strict();

export const ambassadorsSchema = z.array(ambassadorSchema).max(AMBASSADORS_MAX)
  .refine((list) => new Set(list.map((a) => a.id)).size === list.length, "duplicate-id")
  .refine((list) => list.every((a) => !a.published || (a.name !== "" && a.photo !== "")), "published-needs-name-and-photo");

/** Stored row → list; anything malformed reads as no ambassadors rather than breaking the page. */
export function parseAmbassadors(stored: unknown): Ambassador[] {
  const list = stored && typeof stored === "object" ? (stored as { list?: unknown }).list : null;
  const parsed = ambassadorsSchema.safeParse(list ?? []);
  return parsed.success ? (parsed.data as Ambassador[]) : [];
}

/** What the public site may show: published, named, with a photo. */
export function publicAmbassadors(list: readonly Ambassador[]): Ambassador[] {
  return list.filter((a) => a.published && a.name && a.photo);
}

export function localizedText(text: LocalizedText, locale: string): string {
  return (text[locale as keyof LocalizedText] || text.ar || "").trim();
}
