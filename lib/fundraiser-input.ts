import { randomBytes } from "node:crypto";

/** What a donor may type on a personal fundraising page, and its code (no database here, so tests can load it). */
export const FUNDRAISER_LIMITS = {
  perUser: 10,
  displayName: 60,
  title: 90,
  message: 600,
  goalMinUSD: 10,
  goalMaxUSD: 1_000_000,
} as const;

export type FundraiserInput = {
  displayName: string;
  title: string | null;
  message: string | null;
  goalUSD: number | null;
};

export type FundraiserInputError = "display-name-required" | "too-long" | "goal-out-of-range";

const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

function cleanText(value: unknown, max: number): string | null | "too-long" {
  if (value == null) return null;
  if (typeof value !== "string") return null;
  const text = value.replace(CONTROL, "").replace(/[ \t]+/g, " ").trim();
  if (!text) return null;
  return text.length > max ? "too-long" : text;
}

/** Validates what the donor typed. `partial` lets an edit send only some fields. */
export function parseFundraiserInput(
  body: Record<string, unknown> | null | undefined,
): { ok: true; value: FundraiserInput } | { ok: false; error: FundraiserInputError } {
  const b = body ?? {};
  const displayName = cleanText(b.displayName, FUNDRAISER_LIMITS.displayName);
  const title = cleanText(b.title, FUNDRAISER_LIMITS.title);
  const message = cleanText(b.message, FUNDRAISER_LIMITS.message);
  if (displayName === "too-long" || title === "too-long" || message === "too-long") return { ok: false, error: "too-long" };
  if (!displayName) return { ok: false, error: "display-name-required" };
  let goalUSD: number | null = null;
  if (b.goalUSD != null && b.goalUSD !== "") {
    const n = typeof b.goalUSD === "number" ? b.goalUSD : Number(String(b.goalUSD).replace(/[, ]/g, ""));
    if (!Number.isFinite(n) || n < FUNDRAISER_LIMITS.goalMinUSD || n > FUNDRAISER_LIMITS.goalMaxUSD) {
      return { ok: false, error: "goal-out-of-range" };
    }
    goalUSD = Math.round(n);
  }
  return { ok: true, value: { displayName, title, message, goalUSD } };
}

/** `f` + 7 random base-36 characters: valid as a referral code, not guessable in bulk. */
export function newFundraiserCode(): string {
  const alphabet = "abcdefghijkmnpqrstuvwxyz23456789";
  const bytes = randomBytes(7);
  let out = "f";
  for (const b of bytes) out += alphabet[b % alphabet.length];
  return out;
}

export const FUNDRAISER_CODE = /^f[a-z0-9]{7}$/;
