/**
 * Qurbani (`/qurbani`). Owner decision 2026-12-04: a qurbani is an ordinary campaign
 * (one per animal and country, in the category bound to the qurbani page) sold in
 * shares, and the order line carries the intention and the names read at the
 * slaughter. Pure: shared by the page, the cart and the order API.
 */

/** The intentions the donor picks from. The label is `sitePages.qurbani.kind_<key>`. */
export const QURBANI_KINDS = ["wajib", "nafl", "nadhr", "aqiqah", "shukr"] as const;
export type QurbaniKind = (typeof QURBANI_KINDS)[number];

/** Longest name kept per share. */
export const QURBANI_NAME_MAX = 80;

export function isQurbaniKind(value: unknown): value is QurbaniKind {
  return typeof value === "string" && (QURBANI_KINDS as readonly string[]).includes(value);
}

/**
 * The names of an order line, cleaned: trimmed, empty ones dropped, each capped.
 * The order API requires exactly one name per share.
 */
export function cleanQurbaniNames(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((n): n is string => typeof n === "string")
    .map((n) => n.trim().slice(0, QURBANI_NAME_MAX))
    .filter(Boolean);
}

/** A qurbani as the order API keeps it on a campaign line. */
export interface QurbaniLine {
  kind: QurbaniKind;
  names: string[];
}

export type QurbaniParseResult = { ok: true; qurbani: QurbaniLine | null } | { ok: false; error: string };

/**
 * A campaign line's qurbani as the order API takes it. Absent → an ordinary
 * line. Present → the intention must be one of `QURBANI_KINDS` and, after
 * cleaning, there must be exactly one name per share (at least one name when
 * the line is not sold in shares). Refused as a whole, never silently dropped:
 * the names are read at the slaughter.
 */
export function parseQurbaniOrder(raw: unknown, shareCount: number | null | undefined): QurbaniParseResult {
  if (raw == null) return { ok: true, qurbani: null };
  if (typeof raw !== "object" || Array.isArray(raw)) return { ok: false, error: "Invalid qurbani details" };
  const line = raw as Record<string, unknown>;
  if (!isQurbaniKind(line.kind)) return { ok: false, error: "Unknown qurbani intention" };
  const names = cleanQurbaniNames(line.names);
  const shares = shareCount != null && shareCount > 0 ? Math.floor(shareCount) : null;
  if (shares != null ? names.length !== shares : names.length === 0) {
    return { ok: false, error: "A qurbani needs exactly one name per share" };
  }
  return { ok: true, qurbani: { kind: line.kind, names } };
}

/** The `DonationItem` columns for a line's qurbani; nothing on an ordinary line. */
export function qurbaniLineData(qurbani: QurbaniLine | null | undefined): { qurbaniKind?: string; qurbaniNames?: string[] } {
  return qurbani ? { qurbaniKind: qurbani.kind, qurbaniNames: qurbani.names } : {};
}
