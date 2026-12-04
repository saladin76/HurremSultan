import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const tr = JSON.parse(readFileSync("i18n/messages/tr.json", "utf8")) as Record<string, Record<string, string>>;
const en = JSON.parse(readFileSync("i18n/messages/en.json", "utf8")) as Record<string, Record<string, string>>;

test("Turkish achievement KPIs are localized", () => {
  for (let index = 1; index <= 6; index += 1) {
    const key = `programsKpi${index}`;
    assert.ok(tr.achievements[key]?.trim(), `Turkish achievements.${key} must not be empty`);
    assert.notEqual(tr.achievements[key], en.achievements[key], `Turkish achievements.${key} must not fall back to English`);
  }
});
