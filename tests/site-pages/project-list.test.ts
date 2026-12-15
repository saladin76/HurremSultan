import test from "node:test";
import assert from "node:assert/strict";
import { foldSearchText, parseProjectSort, searchProjects, sortProjects } from "../../lib/minbar/project-list";
import type { MinbarProject } from "../../lib/minbar/projects";

const p = (slug: string, extra: Partial<MinbarProject> = {}): MinbarProject => ({
  id: slug, slug, title: slug, text: "", body: [], image: null, region: null, regionLabel: null,
  raised: 0, goal: null, images: [], videoUrl: null, categories: [], suggestedAmounts: null,
  defaultDonationAmountUSD: null, suggestedAmountsByCurrency: null, cardAmounts: [], priority: null,
  shares: null, recommendedFrequency: null, ...extra,
});

test("search folds Arabic letter forms, diacritics, case and Turkish i", () => {
  assert.equal(foldSearchText("إغاثةُ  أهلِ غزة"), "اغاثه اهل غزه");
  assert.equal(foldSearchText("SU KUYUSU İnşa"), "su kuyusu insa");
  const list = [
    p("well", { title: "حفر بئر في السودان", regionLabel: "السودان" }),
    p("gaza", { title: "سلة غذائية لأهل غزّة", categories: [{ id: "c", slug: "relief", label: "الإغاثة" }] }),
    p("tr", { title: "Su kuyusu inşası" }),
  ];
  assert.deepEqual(searchProjects(list, "غزة").map((x) => x.slug), ["gaza"]);
  assert.deepEqual(searchProjects(list, "اغاثة").map((x) => x.slug), ["gaza"]);
  assert.deepEqual(searchProjects(list, "بئر السودان").map((x) => x.slug), ["well"]);
  assert.deepEqual(searchProjects(list, "KUYUSU").map((x) => x.slug), ["tr"]);
  assert.equal(searchProjects(list, "   ").length, 3);
  assert.equal(searchProjects(list, "لا يوجد").length, 0);
});

test("sorting: recommended keeps the order; nearest goal; ending soonest", () => {
  const now = new Date("2026-12-14T00:00:00Z");
  const list = [
    p("open"),
    p("half", { goal: 100, raised: 50 }),
    p("done", { goal: 100, raised: 120 }),
    p("almost", { goal: 100, raised: 90, endsAt: "2026-12-20T00:00:00Z" }),
    p("soon", { goal: 100, raised: 10, endsAt: "2026-12-16T00:00:00Z" }),
    p("past", { endsAt: "2026-12-01T00:00:00Z" }),
  ];
  assert.deepEqual(sortProjects(list, "recommended", now), list);
  assert.deepEqual(sortProjects(list, "nearGoal", now).map((x) => x.slug), ["almost", "half", "soon", "done", "open", "past"]);
  assert.deepEqual(sortProjects(list, "endingSoon", now).map((x) => x.slug), ["soon", "almost", "open", "half", "done", "past"]);
  assert.equal(parseProjectSort("endingSoon"), "endingSoon");
  assert.equal(parseProjectSort("random"), "recommended");
});
