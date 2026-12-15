import { z } from "zod";
import { SUPPORTED_LOCALES } from "@/lib/locales";
import type { LocalizedText } from "./ambassadors";

/**
 * Board and management (checklist item 113): real people with a photo, a name, a role and
 * a short bio, edited at `/dashboard/site-pages/board` and stored as one `SitePageContent`
 * row (`board`) with the same revision check as the identity. The public page shows only
 * published members that have a name and a photo, and says nothing when there are none:
 * placeholder names are never shown. No server-only imports: the dashboard form uses the
 * same shape and schema.
 */

export const SITE_BOARD_KEY = "board";
export const BOARD_MAX = 40;
export const BOARD_GROUPS = ["board", "executive"] as const;
export type BoardGroup = (typeof BOARD_GROUPS)[number];

export type BoardMember = {
  id: string;
  group: BoardGroup;
  /** Per locale; an empty locale shows the Arabic. */
  name: LocalizedText;
  photo: string;
  /** "Chair of the board". */
  role: LocalizedText;
  bio: LocalizedText;
  published: boolean;
};

const localized = (max: number) =>
  z.object(Object.fromEntries(SUPPORTED_LOCALES.map((locale) => [locale, z.string().trim().max(max).optional()]))).strict();

const photo = z.string().trim().max(2000).refine((v) => v === "" || /^\/(?!\/)\S*$/.test(v) || /^https:\/\/res\.cloudinary\.com\/\S+$/.test(v), "invalid-photo");

export const boardMemberSchema = z.object({
  id: z.string().trim().regex(/^[A-Za-z0-9_-]{1,40}$/),
  group: z.enum(BOARD_GROUPS),
  name: localized(80),
  photo,
  role: localized(120),
  bio: localized(600),
  published: z.boolean(),
}).strict();

export const boardSchema = z.array(boardMemberSchema).max(BOARD_MAX)
  .refine((list) => new Set(list.map((m) => m.id)).size === list.length, "duplicate-id")
  .refine((list) => list.every((m) => !m.published || ((m.name.ar ?? "") !== "" && m.photo !== "")), "published-needs-name-and-photo");

/** Stored row → list; anything malformed reads as no members rather than breaking the page. */
export function parseBoard(stored: unknown): BoardMember[] {
  const list = stored && typeof stored === "object" ? (stored as { list?: unknown }).list : null;
  const parsed = boardSchema.safeParse(list ?? []);
  return parsed.success ? (parsed.data as BoardMember[]) : [];
}

/** What the public site may show: published, named in Arabic, with a photo. */
export function publicBoard(list: readonly BoardMember[]): BoardMember[] {
  return list.filter((m) => m.published && m.name.ar && m.photo);
}
