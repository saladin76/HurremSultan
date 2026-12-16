/**
 * Give a user the ADMIN role (creates the user if they have never signed in).
 *
 *   npm run user:make-admin -- someone@example.org
 *
 * Uses DATABASE_URL from the environment (.env). Refuses Minber's database.
 */
import { PrismaClient } from "@prisma/client";

const email = (process.argv[2] || "").trim().toLowerCase();
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error("Usage: npm run user:make-admin -- <email>");
  process.exit(1);
}
if (/minber/i.test(process.env.DATABASE_URL || "") || /minberiaksa/i.test(process.env.NEXTAUTH_URL || "")) {
  console.error("Refusing: this looks like Minber's database.");
  process.exit(1);
}

const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.user.findFirst({
    where: { email: { equals: email, mode: "insensitive" } },
    select: { id: true, role: true },
  });
  if (existing) {
    await prisma.user.update({ where: { id: existing.id }, data: { role: "ADMIN" } });
    console.log(`${email}: ${existing.role} -> ADMIN`);
  } else {
    await prisma.user.create({ data: { email, role: "ADMIN", emailVerified: new Date() } });
    console.log(`${email}: created as ADMIN (signs in with the email code)`);
  }
}

main()
  .catch((e) => {
    console.error(String(e).slice(0, 500));
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
