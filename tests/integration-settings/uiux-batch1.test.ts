import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const read = (p: string) => fs.readFileSync(p, "utf8");
test("UI/UX batch 1: dead taps lead somewhere", () => {
  assert.match(read("components/minbar/shell/Header.tsx"), /window\.scrollTo\(\{ top: 0, behavior: "smooth" \}\); \} \}\} style=\{\{ display: "flex", alignItems: "center", flex: "0 0 auto" \}\}/);
  assert.match(read("components/minbar/home/MediaSections.tsx"), /<div key=\{video\.id\} className="mia-reel" style=\{cardStyle\}>/);
  const css = read("styles/minbar/minbar.css");
  assert.match(css, /\.mia-head \.mia-cart::after/); assert.match(css, /div:has\(> \.rc-seg\) \{ flex-wrap: wrap; \}/); assert.match(css, /\.mia-impact-sector > span:has\(> \.mia-impact-sector-value\)/);
});
