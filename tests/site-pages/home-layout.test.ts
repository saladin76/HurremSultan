import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DEFAULT_HOME_LAYOUT,
  HOME_SECTIONS_OFF_BY_DEFAULT,
  applyHomeList,
  defaultListConfig,
  parseHomeLayout,
  validateHomeLayoutBody,
} from "../../lib/minbar/home-layout";
import { siteIdentitySchema, parseSiteIdentity, DEFAULT_SITE_IDENTITY } from "../../lib/site-pages/identity";

const enabled = (layout = DEFAULT_HOME_LAYOUT) => layout.sections.filter((s) => s.enabled).map((s) => s.id);

test("a fresh layout is the approved demo's order (checklist 55), the inherited sections off", () => {
  assert.deepEqual(enabled().slice(0, 8), ["trust", "appeal", "campaigns", "impactNumbers", "zakatMini", "map", "scene", "achievements"]);
  for (const id of HOME_SECTIONS_OFF_BY_DEFAULT) assert.ok(!enabled().includes(id), id);
  assert.ok(enabled().indexOf("ambassadors") < enabled().indexOf("news"));
  assert.ok(enabled().indexOf("news") < enabled().indexOf("faqs"));
});

test("a saved layout from before keeps its choices and gains the new sections, switched on", () => {
  const saved = { sections: [{ id: "urgent", enabled: true }, { id: "news", enabled: false }, { id: "faqs", enabled: true }] };
  const layout = parseHomeLayout(saved);
  const ids = layout.sections.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.includes("appeal") && ids.includes("map"));
  assert.equal(layout.sections.find((s) => s.id === "news")?.enabled, false);
  assert.equal(layout.sections.find((s) => s.id === "appeal")?.enabled, true);
  assert.equal(layout.sections.find((s) => s.id === "urgent")?.enabled, true);
});

test("the campaigns list defaults to six and the appeal list to one, closest to goal", () => {
  assert.equal(defaultListConfig("campaigns").limit, 6);
  assert.equal(defaultListConfig("appeal").limit, 1);
  assert.equal(defaultListConfig("appeal").sort, "mostProgress");
});

test("closest to goal picks the open project with the highest share raised", () => {
  const projects = [
    { id: "a", progress: 0.4 },
    { id: "b", progress: 0.88 },
    { id: "c", progress: 0.6 },
  ];
  const picked = applyHomeList(projects, defaultListConfig("appeal"), (p) => p);
  assert.deepEqual(picked.map((p) => p.id), ["b"]);
});

test("a manual appeal with no project picked is refused by the dashboard save", () => {
  const body = { sections: DEFAULT_HOME_LAYOUT.sections, lists: { appeal: { ...defaultListConfig("appeal"), mode: "manual", ids: [] } } };
  assert.throws(() => validateHomeLayoutBody(body), /مشروع النداء/);
});

test("impact numbers and the founding year accept digits only; empty hides them", () => {
  const ok = { ...DEFAULT_SITE_IDENTITY, legal: { ...DEFAULT_SITE_IDENTITY.legal, foundedYear: "2022" }, impact: { beneficiaries: "48250", wells: "", mosques: "34", countries: "" } };
  assert.ok(siteIdentitySchema.safeParse(ok).success);
  assert.ok(!siteIdentitySchema.safeParse({ ...ok, impact: { ...ok.impact, wells: "1,200" } }).success);
  assert.ok(!siteIdentitySchema.safeParse({ ...ok, legal: { ...ok.legal, foundedYear: "22" } }).success);
  /* A row saved before these fields existed still reads, with them empty. */
  const old = parseSiteIdentity({ legal: { registryNumber: "7071" } });
  assert.equal(old.legal.registryNumber, "7071");
  assert.equal(old.impact.beneficiaries, "");
});

test("ambassadors: only published ones with a real name and photo reach the site", async () => {
  const { ambassadorsSchema, parseAmbassadors, publicAmbassadors, localizedText } = await import("../../lib/site-pages/ambassadors");
  const base = { role: { ar: "معلّمة", en: "Teacher" }, quote: {}, published: true };
  const list = [
    { ...base, id: "a1", name: "مريم", photo: "/site/ph-women.jpg" },
    { ...base, id: "a2", name: "سارة", photo: "/site/ph-family.jpg", published: false },
  ];
  assert.ok(ambassadorsSchema.safeParse(list).success);
  assert.deepEqual(publicAmbassadors(parseAmbassadors({ list })).map((a) => a.id), ["a1"]);
  /* Publishing without a name or photo is refused; so is a photo from another site. */
  assert.ok(!ambassadorsSchema.safeParse([{ ...list[0], name: "" }]).success);
  assert.ok(!ambassadorsSchema.safeParse([{ ...list[0], photo: "https://example.com/x.jpg" }]).success);
  assert.ok(!ambassadorsSchema.safeParse([list[0], list[0]]).success);
  /* A broken row reads as none, and an empty language falls back to Arabic. */
  assert.deepEqual(parseAmbassadors({ list: "nope" }), []);
  assert.equal(localizedText(list[0].role, "fr"), "معلّمة");
  assert.equal(localizedText(list[0].role, "en"), "Teacher");
});
