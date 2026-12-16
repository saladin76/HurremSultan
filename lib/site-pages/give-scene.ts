import { z } from "zod";

/**
 * "ابنِ عطاءك بيدك" (checklist items 63–67): the home page's interactive scene. A child
 * (meal, clothes, school bag, toy) and a village (well, solar power, a mosque built in four
 * stages, a mushaf). Each item is tied by the dashboard (`/dashboard/site-pages/scene`) to
 * a real project and a USD amount; the visitor picks items, then adds them to the cart as
 * one line per item. An item with no project is left out of the scene, and the section
 * disappears when no item is tied. Stored as one `SitePageContent` row (`giveScene`) with
 * the revision check. No server-only imports: the dashboard form uses the same schema.
 */

export const SITE_SCENE_KEY = "giveScene";

export const SCENE_CHILD_ITEMS = ["meal", "clothes", "bag", "toy"] as const;
export const SCENE_VILLAGE_ITEMS = ["well", "solar", "mosque", "mushaf"] as const;
export const SCENE_ITEMS = [...SCENE_CHILD_ITEMS, ...SCENE_VILLAGE_ITEMS] as const;
export type SceneItemId = (typeof SCENE_ITEMS)[number];
export type ScenePart = "child" | "village";

/** The mosque is built in this many stages; its amount is the price of one stage. */
export const MOSQUE_STAGES = 4;
export const SCENE_AMOUNT_MAX = 100_000;

export type SceneItemSetting = {
  /** The campaign's id; empty leaves the item out. */
  campaignId: string;
  /** USD, whole dollars. For the mosque: one stage. */
  amount: number;
};

export type GiveSceneSettings = Record<SceneItemId, SceneItemSetting>;

export function scenePart(id: SceneItemId): ScenePart {
  return (SCENE_CHILD_ITEMS as readonly string[]).includes(id) ? "child" : "village";
}

const itemSchema = z.object({
  campaignId: z.string().trim().regex(/^([a-f0-9]{24})?$/, "invalid-campaign"),
  amount: z.number().int("invalid-amount").min(0, "invalid-amount").max(SCENE_AMOUNT_MAX, "invalid-amount"),
}).strict().refine((item) => !item.campaignId || item.amount >= 1, "item-needs-amount");

export const giveSceneSchema = z.object(Object.fromEntries(SCENE_ITEMS.map((id) => [id, itemSchema])) as Record<SceneItemId, typeof itemSchema>).strict();

export function emptyGiveScene(): GiveSceneSettings {
  return Object.fromEntries(SCENE_ITEMS.map((id) => [id, { campaignId: "", amount: 0 }])) as GiveSceneSettings;
}

/** Stored row → settings; a malformed or missing item reads as not tied, never as an error. */
export function parseGiveScene(stored: unknown): GiveSceneSettings {
  const out = emptyGiveScene();
  const items = stored && typeof stored === "object" ? (stored as { items?: unknown }).items : null;
  if (!items || typeof items !== "object") return out;
  for (const id of SCENE_ITEMS) {
    const parsed = itemSchema.safeParse((items as Record<string, unknown>)[id]);
    if (parsed.success) out[id] = parsed.data;
  }
  return out;
}

/** What one visitor's picks cost, in USD: the mosque counts per stage. */
export function sceneTotal(picks: Partial<Record<SceneItemId, number>>, amounts: Partial<Record<SceneItemId, number>>): number {
  let total = 0;
  for (const id of SCENE_ITEMS) {
    const count = Math.max(0, Math.min(id === "mosque" ? MOSQUE_STAGES : 1, Math.floor(picks[id] ?? 0)));
    total += count * (amounts[id] ?? 0);
  }
  return total;
}
