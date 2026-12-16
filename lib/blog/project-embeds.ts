import { contentToBlocks } from "./rich-text";

/**
 * A donation box for a project inside an article's text (checklist 91).
 *
 * The editor writes a paragraph that holds only the shortcode, on its own line:
 *
 *     [project yemen-relief]
 *     [project slug="yemen-relief"]
 *     [مشروع yemen-relief]      [proje yemen-relief]
 *
 * and the article shows that project's donation card in its place. The slug is the
 * project's (any language's slug works). A shortcode inside a sentence stays text, and
 * one that names a missing or unpublished project shows nothing.
 */
const SHORTCODE = /^\s*\[\s*(?:project|مشروع|proje)\s+(?:slug\s*=\s*)?["“”'«]?([^\]\s"“”'«»]+)["“”'»]?\s*\]\s*$/i;

/** How many boxes one article may hold; the rest of its shortcodes show nothing. */
export const MAX_ARTICLE_PROJECT_EMBEDS = 6;

/** The project slug a paragraph embeds, or null when it is ordinary text. */
export function projectShortcode(text: string): string | null {
  const match = SHORTCODE.exec(text);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]).toLowerCase();
  } catch {
    return match[1].toLowerCase();
  }
}

/** The distinct project slugs an article's body embeds, in order (at most six). */
export function projectShortcodesIn(content: string | null | undefined): string[] {
  const slugs: string[] = [];
  for (const block of contentToBlocks(content)) {
    if (block.kind !== "p") continue;
    const slug = projectShortcode(block.text);
    if (slug && !slugs.includes(slug)) slugs.push(slug);
    if (slugs.length >= MAX_ARTICLE_PROJECT_EMBEDS) break;
  }
  return slugs;
}
