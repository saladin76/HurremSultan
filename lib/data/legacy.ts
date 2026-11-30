/**
 * Slugs used on the current hurremsultanvakfi.org → the page that replaces them here.
 * Project pages keep the current site's shape, `/<locale>/<slug>`.
 *
 * TODO(foundation): complete this from the live site's full URL list (menu, projects, campaigns)
 * so every old link lands on its counterpart with a 301.
 */
export const LEGACY_SLUGS: Record<string, string> = {
  // Water-well links that are broken on the live menu today.
  waterwells: "solar-well-6",
  "water-wells": "solar-well-6",
  sukuyusufonu: "solar-well-6",
  // Renamed while building the new site.
  "gaza-tents": "install-shelter-tents-gaza",
};
