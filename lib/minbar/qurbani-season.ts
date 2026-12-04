/**
 * The current qurbani season (`/qurbani`): the hero's countdown and the Hijri year in
 * its kicker are read from here.
 *
 * PLACEHOLDER: this is the approved design's own date (`lib/data/site.ts` → `QURBANI.eid`),
 * not a confirmed one. The Eid date (and the agency deadline, which is a sentence in the
 * page's messages for now) must become a dashboard setting; until then, update this
 * constant every season.
 */
export const QURBANI_SEASON = {
  /** The morning of Eid al-Adha (10 Dhu al-Hijjah), ISO 8601 with its offset. */
  eid: "2027-05-16T06:00:00+03:00",
} as const;
