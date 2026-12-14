import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyGiveScene, giveSceneSchema, MOSQUE_STAGES, parseGiveScene, sceneTotal, SCENE_ITEMS } from "../../lib/site-pages/give-scene";

const ID = "6b18fc6d786299afbbf7f526";

test("scene: an unsaved or malformed row reads as nothing tied", () => {
  assert.deepEqual(parseGiveScene(null), emptyGiveScene());
  const parsed = parseGiveScene({ items: { meal: { campaignId: ID, amount: 15 }, well: { campaignId: "nope", amount: 5 }, toy: "x" } });
  assert.deepEqual(parsed.meal, { campaignId: ID, amount: 15 });
  assert.deepEqual(parsed.well, { campaignId: "", amount: 0 });
  assert.deepEqual(parsed.toy, { campaignId: "", amount: 0 });
  assert.equal(Object.keys(parsed).length, SCENE_ITEMS.length);
});

test("scene: a tied item needs a whole amount of at least 1", () => {
  const scene = emptyGiveScene();
  assert.equal(giveSceneSchema.safeParse(scene).success, true);
  scene.meal = { campaignId: ID, amount: 0 };
  assert.equal(giveSceneSchema.safeParse(scene).error?.issues[0]?.message, "item-needs-amount");
  scene.meal = { campaignId: ID, amount: 12.5 };
  assert.equal(giveSceneSchema.safeParse(scene).success, false);
  scene.meal = { campaignId: ID, amount: 12 };
  assert.equal(giveSceneSchema.safeParse(scene).success, true);
});

test("scene: the total counts the mosque per stage, capped at its stages", () => {
  const amounts = { meal: 15, mosque: 2500, well: 500 };
  assert.equal(sceneTotal({}, amounts), 0);
  assert.equal(sceneTotal({ meal: 1, well: 1 }, amounts), 515);
  assert.equal(sceneTotal({ mosque: 2 }, amounts), 5000);
  assert.equal(sceneTotal({ mosque: 99, meal: 3 }, amounts), MOSQUE_STAGES * 2500 + 15);
  assert.equal(sceneTotal({ toy: 1 }, amounts), 0);
});
