/**
 * Message trees: the nested `{ key: string | tree }` objects of `i18n/messages`.
 * Shared by the public reader (merging admin overrides over the defaults) and the
 * dashboard editor (listing every string of a page). No server-only imports.
 */
export type MessageTree = { [key: string]: string | MessageTree };

export type MessageLeaf = { path: string; value: string };

/** Longest text an admin may store for one string. */
export const SITE_TEXT_MAX_LENGTH = 4000;

function isTree(value: unknown): value is MessageTree {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

/** Every string of a tree, depth first, with its dotted path. */
export function flattenTree(tree: unknown, prefix = ""): MessageLeaf[] {
  if (!isTree(tree)) return [];
  const out: MessageLeaf[] = [];
  for (const [key, value] of Object.entries(tree)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") out.push({ path, value });
    else if (isTree(value)) out.push(...flattenTree(value, path));
  }
  return out;
}

/** Builds a tree back from dotted paths. */
export function treeFromLeaves(leaves: readonly MessageLeaf[]): MessageTree {
  const out: MessageTree = {};
  for (const { path, value } of leaves) {
    const parts = path.split(".");
    let node = out;
    parts.forEach((part, index) => {
      if (index === parts.length - 1) node[part] = value;
      else {
        if (!isTree(node[part])) node[part] = {};
        node = node[part] as MessageTree;
      }
    });
  }
  return out;
}

/** `base` with every string of `override` laid over it. Neither input is changed. */
export function mergeTree<T>(base: T, override: unknown): T {
  if (!isTree(base) || !isTree(override)) return base;
  const out: MessageTree = { ...(base as MessageTree) };
  for (const [key, value] of Object.entries(override)) {
    const current = out[key];
    if (typeof value === "string" && typeof current === "string") out[key] = value;
    else if (isTree(value) && isTree(current)) out[key] = mergeTree(current, value);
  }
  return out as T;
}

/** The `{name}`-style arguments a message uses, sorted (ICU argument names only). */
export function messageArguments(message: string): string[] {
  const names = new Set<string>();
  for (const match of message.matchAll(/\{\s*([\p{L}\p{N}_]+)\s*[,}]/gu)) names.add(match[1]);
  return [...names].sort();
}

/** The rich-text tags a message uses (`<b>…</b>`), sorted. */
export function messageTags(message: string): string[] {
  const names = new Set<string>();
  for (const match of message.matchAll(/<([\p{L}\p{N}_]+)>/gu)) names.add(match[1]);
  return [...names].sort();
}

/**
 * Why an admin's text cannot replace a default, or null when it can. The public
 * page formats the string with next-intl, so a missing `{name}` or `<b>` tag would
 * render wrongly and an unbalanced brace would break the page.
 */
export function overrideProblem(defaultText: string, text: string): string | null {
  if (text.length > SITE_TEXT_MAX_LENGTH) return "too-long";
  if (messageArguments(defaultText).join(",") !== messageArguments(text).join(",")) return "arguments";
  if (messageTags(defaultText).join(",") !== messageTags(text).join(",")) return "tags";
  let depth = 0;
  for (const char of text) {
    if (char === "{") depth++;
    else if (char === "}" && --depth < 0) return "braces";
  }
  return depth === 0 ? null : "braces";
}
