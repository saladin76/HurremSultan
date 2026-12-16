import test from "node:test";
import assert from "node:assert/strict";
import { OPTIONAL_UNIQUE_FIELDS, ensureOptionalUniqueIndex } from "../../lib/database/optional-unique-indexes";

type Index = { name: string; key: Record<string, number>; unique?: boolean; partialFilterExpression?: unknown };

function fakeDb(initial: Index[]) {
  let indexes = [...initial];
  const commands: Array<Record<string, unknown>> = [];
  return {
    commands,
    get indexes() { return indexes; },
    async $runCommandRaw(command: Record<string, unknown>) {
      commands.push(command);
      if ("listIndexes" in command) return { cursor: { firstBatch: indexes } };
      if ("createIndexes" in command) { indexes = [...indexes, ...(command.indexes as Index[])]; return { ok: 1 }; }
      if ("dropIndexes" in command) { indexes = indexes.filter((i) => i.name !== command.index); return { ok: 1 }; }
      throw new Error("unexpected command");
    },
  };
}

const certificate = OPTIONAL_UNIQUE_FIELDS.find((s) => s.collection === "Certificate")!;

test("replaces Prisma's plain unique index with a partial one, creating before dropping", async () => {
  const db = fakeDb([{ name: "_id_", key: { _id: 1 } }, { name: "Certificate_waqfItemId_key", key: { waqfItemId: 1 }, unique: true }]);
  assert.equal(await ensureOptionalUniqueIndex(db as never, certificate), true);
  const kinds = db.commands.map((c) => Object.keys(c)[0]);
  assert.ok(kinds.indexOf("createIndexes") < kinds.indexOf("dropIndexes"), "the replacement exists before the old index goes");
  const unique = db.indexes.filter((i) => i.key.waqfItemId === 1);
  assert.equal(unique.length, 1);
  assert.deepEqual(unique[0].partialFilterExpression, { waqfItemId: { $type: "objectId" } });
});

test("check mode reports a plain index without changing anything", async () => {
  const db = fakeDb([{ name: "Certificate_waqfItemId_key", key: { waqfItemId: 1 }, unique: true }]);
  assert.equal(await ensureOptionalUniqueIndex(db as never, certificate, true), false);
  assert.ok(db.commands.every((c) => "listIndexes" in c));
});

test("an already partial index is left alone", async () => {
  const db = fakeDb([{ name: "Certificate_waqfItemId_present_unique", key: { waqfItemId: 1 }, unique: true, partialFilterExpression: { waqfItemId: { $type: "objectId" } } }]);
  assert.equal(await ensureOptionalUniqueIndex(db as never, certificate), true);
  assert.ok(db.commands.every((c) => "listIndexes" in c));
});

test("a custom index on the field is never dropped automatically", async () => {
  const db = fakeDb([{ name: "my_custom", key: { waqfItemId: 1 }, unique: true }]);
  await assert.rejects(ensureOptionalUniqueIndex(db as never, certificate), /CUSTOM_INDEX_REQUIRES_REVIEW/);
  assert.ok(!db.commands.some((c) => "dropIndexes" in c));
});

test("covers every optional unique field that is not handled elsewhere", () => {
  assert.deepEqual(OPTIONAL_UNIQUE_FIELDS.map((s) => `${s.collection}.${s.field}`).sort(), ["Campaign.slug", "Category.slug", "Certificate.waqfItemId", "Post.slug", "PostCategory.slug"]);
});
