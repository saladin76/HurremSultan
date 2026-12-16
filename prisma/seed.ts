/**
 * Seed for a fresh Hürrem Sultan Foundation database.
 *
 *   SEED_ADMIN_EMAIL=you@example.org npm run db:seed
 *
 * What it does (safe to run again; nothing is deleted):
 *   1. Checks the site languages: exactly the 8 locales of BASE_PLAN decision 3
 *      (ar default and RTL, en, fr, tr, id, pt, es, de), each with its messages file.
 *      Languages live in code (`lib/locales.ts`, `i18n/messages/`), not in the database.
 *   2. Creates the first dashboard admin (role ADMIN, email verified), or promotes the user
 *      with that email if it already exists. The site's sign-in page uses a one-time code
 *      sent to that email, so the email provider must be configured to sign in.
 *      SEED_ADMIN_PASSWORD is optional: it sets a bcrypt password for the password sign-in
 *      offered in the donation dialogs.
 *
 * Guards: it refuses a DATABASE_URL that mentions Minber (this project must never touch
 * Minber's database) and a database that already holds donations, unless
 * SEED_ALLOW_EXISTING_DATA=1 is set on purpose.
 */
import { existsSync } from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { SUPPORTED_LOCALES, localeDirection } from "../lib/locales";

const EXPECTED_LOCALES = ["ar", "en", "fr", "tr", "id", "pt", "es", "de", "ur"] as const;
const MIN_PASSWORD_LENGTH = 12;

function fail(message: string): never {
  console.error(`seed: ${message}`);
  process.exit(1);
}

function checkLanguages(): void {
  const actual = [...SUPPORTED_LOCALES].sort().join(",");
  const expected = [...EXPECTED_LOCALES].sort().join(",");
  if (actual !== expected) fail(`lib/locales.ts lists [${actual}], expected exactly [${expected}].`);
  if (SUPPORTED_LOCALES[0] !== "ar" || localeDirection("ar") !== "rtl") fail("ar must be the default (first) locale and RTL.");
  const missing = EXPECTED_LOCALES.filter((l) => !existsSync(path.join(process.cwd(), "i18n", "messages", `${l}.json`)));
  if (missing.length) fail(`missing messages files: ${missing.map((l) => `i18n/messages/${l}.json`).join(", ")}`);
  console.log(`seed: languages OK (${EXPECTED_LOCALES.join(", ")}; default ar, RTL).`);
}

async function main(): Promise<void> {
  const url = process.env.DATABASE_URL ?? "";
  if (!url) fail("DATABASE_URL is not set.");
  if (/minber/i.test(url)) fail("DATABASE_URL points at a Minber database. Use this project's own database.");

  checkLanguages();

  const email = (process.env.SEED_ADMIN_EMAIL ?? "").trim().toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD ?? "";
  const name = (process.env.SEED_ADMIN_NAME ?? "").trim() || "Admin";
  if (!/^\S+@\S+\.\S+$/.test(email)) fail("set SEED_ADMIN_EMAIL to the admin's email address.");
  if (password && password.length < MIN_PASSWORD_LENGTH) fail(`SEED_ADMIN_PASSWORD must have at least ${MIN_PASSWORD_LENGTH} characters.`);

  const prisma = new PrismaClient();
  try {
    if (process.env.SEED_ALLOW_EXISTING_DATA !== "1" && (await prisma.donation.count()) > 0) {
      fail("this database already holds donations; it is not a fresh database. Set SEED_ALLOW_EXISTING_DATA=1 only if you mean it.");
    }

    const now = new Date();
    const hashed = password ? await bcrypt.hash(password, 12) : undefined;
    const existing = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    const admin = await prisma.user.upsert({
      where: { email },
      update: { role: "ADMIN", emailVerified: now, verifiedAt: now, ...(hashed ? { password: hashed } : {}) },
      create: { email, name, role: "ADMIN", emailVerified: now, verifiedAt: now, registeredAt: now, preferredLang: "ar", ...(hashed ? { password: hashed } : {}) },
      select: { id: true, email: true },
    });
    console.log(`seed: admin ${existing ? "updated" : "created"}: ${admin.email} (sign in at /ar/auth/signin with the code sent to this email, then open /dashboard).`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error("seed: failed:", error instanceof Error ? error.message : error);
  process.exit(1);
});
