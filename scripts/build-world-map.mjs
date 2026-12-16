#!/usr/bin/env node
/**
 * Rebuilds the home map "where we work": `public/site/world-map.svg` (the grey base, every
 * country) and `lib/site/world-map.ts` (each country's shape and marker, server only).
 *
 * The map data is Natural Earth 1:110m (public domain) from the world-atlas package. The
 * tools are not project dependencies; install them in a scratch folder and pass its path:
 *
 *   mkdir /tmp/geo && cd /tmp/geo && npm i world-atlas@2 d3-geo@3 topojson-client@3 topojson-simplify@3 i18n-iso-countries@7
 *   node scripts/build-world-map.mjs /tmp/geo
 *
 * To show another region, change FRAME and rerun.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const toolsDir = process.argv[2];
if (!toolsDir) {
  console.error("usage: node scripts/build-world-map.mjs <folder with the map tools installed>");
  process.exit(1);
}
const require = createRequire(path.join(path.resolve(toolsDir), "package.json"));
const { geoPath, geoNaturalEarth1, geoCentroid } = require("d3-geo");
const { feature } = require("topojson-client");
const { presimplify, simplify, quantile } = require("topojson-simplify");
const countries = require("i18n-iso-countries");
const topo = require("world-atlas/countries-110m.json");

const W = 1000, H = 640;
/** Longitude and latitude bounds: Europe, Africa, the Middle East and South Asia. */
const FRAME = { west: -20, east: 95, south: -36, north: 56 };
const ISTANBUL = [28.98, 41.01];

const pre = presimplify(topo);
const simplified = simplify(pre, quantile(pre, 0.25));
const fc = feature(simplified, simplified.objects.countries);
const frame = {
  type: "Feature",
  /* d3-geo reads a ring as spherical: clockwise (west→north→east→south) is the rectangle,
     the other way round its complement, the whole globe. */
  geometry: { type: "Polygon", coordinates: [[[FRAME.west, FRAME.south], [FRAME.west, FRAME.north], [FRAME.east, FRAME.north], [FRAME.east, FRAME.south], [FRAME.west, FRAME.south]]] },
};
const proj = geoNaturalEarth1().fitExtent([[0, 0], [W, H]], frame);
proj.clipExtent([[0, 0], [W, H]]);
const draw = geoPath(proj).digits(0);

let base = "";
const shapes = {};
for (const f of fc.features) {
  const d = draw(f);
  if (!d) continue;
  base += `<path d="${d}"/>`;
  const code = countries.numericToAlpha2(String(f.id ?? "").padStart(3, "0"));
  const centre = geoCentroid(f);
  if (!code || centre[0] < FRAME.west || centre[0] > FRAME.east || centre[1] < FRAME.south || centre[1] > FRAME.north) continue;
  const [x, y] = proj(centre);
  shapes[code] = { d, at: [Math.round(x), Math.round(y)] };
}

fs.writeFileSync(
  "public/site/world-map.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><g fill="#E4EBE6" stroke="#FFFFFF" stroke-width="0.6">${base}</g></svg>`,
);

const origin = proj(ISTANBUL).map(Math.round);
const rows = Object.entries(shapes)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([code, s]) => `  ${code}: { d: ${JSON.stringify(s.d)}, at: [${s.at[0]}, ${s.at[1]}] },`);
const header = fs.readFileSync("lib/site/world-map.ts", "utf8").split("export const WORLD_MAP_WIDTH")[0];
fs.writeFileSync(
  "lib/site/world-map.ts",
  `${header}export const WORLD_MAP_WIDTH = ${W};
export const WORLD_MAP_HEIGHT = ${H};
/** Istanbul, where every line starts. */
export const WORLD_MAP_ORIGIN: [number, number] = [${origin[0]}, ${origin[1]}];

export const WORLD_MAP_SHAPES: Record<string, { d: string; at: [number, number] }> = {
${rows.join("\n")}
};
`,
);
console.log(`${Object.keys(shapes).length} countries`);
