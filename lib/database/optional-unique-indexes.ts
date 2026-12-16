import type { IndexCommandClient } from "./mongo-index-client";

/**
 * Optional `@unique` fields need a partial unique index on MongoDB.
 *
 * `prisma db push` creates a plain unique index for `field String? @unique`, and a plain
 * MongoDB unique index treats a missing value as a value: only ONE document may lack the
 * field. On a fresh database that broke, for example, every thank-you certificate after
 * the first (they have no `waqfItemId`), and would break a second campaign, category or
 * post saved without a slug.
 *
 * The replacement keeps uniqueness for real values only (`$type: "string"`, the same
 * filter `optional-user-email-index.ts` uses for `User.email`). It is built and verified
 * before Prisma's default index is dropped; an index with a custom shape is never touched.
 */
export const OPTIONAL_UNIQUE_FIELDS = [
  { collection: "Certificate", field: "waqfItemId", type: "objectId" },
  { collection: "Campaign", field: "slug", type: "string" },
  { collection: "Category", field: "slug", type: "string" },
  { collection: "Post", field: "slug", type: "string" },
  { collection: "PostCategory", field: "slug", type: "string" },
] as const;

type Index = { name: string; key?: Record<string, number>; unique?: boolean; sparse?: boolean; partialFilterExpression?: unknown; collation?: unknown };
type Spec = (typeof OPTIONAL_UNIQUE_FIELDS)[number];

const indexName = (spec: Spec) => `${spec.collection}_${spec.field}_present_unique`;
const filterOf = (spec: Spec) => ({ [spec.field]: { $type: spec.type } });

async function listIndexes(db: Pick<IndexCommandClient, "$runCommandRaw">, collection: string): Promise<Index[]> {
  const result = await db.$runCommandRaw({ listIndexes: collection }).catch((error: unknown) => {
    /* A collection that does not exist yet has no indexes; createIndexes creates it. */
    if (error instanceof Error && /NamespaceNotFound|ns does not exist|26/.test(error.message)) return { cursor: { firstBatch: [] } };
    throw error;
  });
  return ((result as { cursor?: { firstBatch?: Index[] } }).cursor?.firstBatch ?? []);
}

/** Returns true when the index is (now) correct; in check mode, whether it already is. */
export async function ensureOptionalUniqueIndex(db: Pick<IndexCommandClient, "$runCommandRaw">, spec: Spec, checkOnly = false): Promise<boolean> {
  const filter = filterOf(spec);
  const key = { [spec.field]: 1 };
  const indexes = await listIndexes(db, spec.collection);
  const onField = indexes.filter((index) => JSON.stringify(index.key) === JSON.stringify(key) && index.unique);
  const correct = (index: Index) => !index.collation && !index.sparse && JSON.stringify(index.partialFilterExpression) === JSON.stringify(filter);
  const legacy = onField.filter((index) => !correct(index));
  const prismaDefault = `${spec.collection}_${spec.field}_key`;
  if (legacy.some((index) => index.name !== prismaDefault || index.collation || index.partialFilterExpression || index.sparse)) {
    throw new Error(`OPTIONAL_UNIQUE_CUSTOM_INDEX_REQUIRES_REVIEW:${spec.collection}.${spec.field}`);
  }
  if (checkOnly) return onField.some(correct) && legacy.length === 0;
  if (!onField.some(correct)) {
    await db.$runCommandRaw({ createIndexes: spec.collection, indexes: [{ name: indexName(spec), key, unique: true, partialFilterExpression: filter }] });
    if (!(await listIndexes(db, spec.collection)).some((index) => JSON.stringify(index.key) === JSON.stringify(key) && index.unique && correct(index))) {
      throw new Error(`OPTIONAL_UNIQUE_REPLACEMENT_NOT_VERIFIED:${spec.collection}.${spec.field}`);
    }
  }
  for (const index of legacy) await db.$runCommandRaw({ dropIndexes: spec.collection, index: index.name });
  return true;
}
