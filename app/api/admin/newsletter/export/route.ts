import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { requireAdminOrDashboardPermission } from "@/lib/dashboard/api-auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

/** Quoted CSV cell; a leading = + - @ is neutralised so a spreadsheet never runs it as a formula. */
function cell(value: unknown) {
  const text = String(value ?? "");
  return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replace(/"/g, '""')}"`;
}

/** GET /api/admin/newsletter/export — confirmed footer-newsletter subscribers, as CSV. */
export async function GET() {
  const session = await getServerSession(authOptions);
  const denied = requireAdminOrDashboardPermission(session, "reportsExport");
  if (denied) return denied;
  const rows = await prisma.newsletterSubscriber.findMany({
    where: { status: "CONFIRMED" },
    orderBy: { confirmedAt: "asc" },
    select: { email: true, locale: true, source: true, confirmedAt: true, createdAt: true },
  });
  const lines = [["email", "locale", "source", "confirmedAt", "createdAt"].map(cell).join(",")];
  for (const row of rows) lines.push([row.email, row.locale, row.source, row.confirmedAt?.toISOString(), row.createdAt.toISOString()].map(cell).join(","));
  return new NextResponse(`﻿${lines.join("\n")}`, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="newsletter-${Date.now()}.csv"`, "Cache-Control": "no-store" },
  });
}
