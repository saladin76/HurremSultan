import { SITE_CONFIG } from "./site-config";

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** A trailing ` | <organisation name in any locale>` suffix (lib/site-config.ts). */
const NAME_SUFFIX = new RegExp(
  `\\s*\\|\\s*(?:${[...new Set(Object.values(SITE_CONFIG.name))].map(escape).join("|")})\\s*$`,
  "iu"
);

/** Keep the page intent and one complete institutional suffix. */
export function institutionalTitle(title: string, name: string): string {
  if (title.includes(name)) return title;
  const intent = title.replace(NAME_SUFFIX, "").trim();
  return intent ? `${intent} | ${name}` : name;
}
