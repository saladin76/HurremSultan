import { NextRequest, NextResponse } from "next/server";
import { SUPPORTED_LOCALES } from "@/lib/locales";
import { searchPublicContent } from "@/lib/minbar/public-search";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const locale = request.nextUrl.searchParams.get("locale") ?? "ar";
  const query = request.nextUrl.searchParams.get("q") ?? "";
  if (!SUPPORTED_LOCALES.includes(locale as (typeof SUPPORTED_LOCALES)[number])) {
    return NextResponse.json({ error: "Unsupported locale" }, { status: 400 });
  }
  if (query.length > 90) return NextResponse.json({ error: "Query too long" }, { status: 400 });
  try {
    /* The header dropdown shows 8; the search page asks for more (capped at 48). */
    const take = Math.min(48, Math.max(1, Number.parseInt(request.nextUrl.searchParams.get("take") ?? "", 10) || 8));
    const items = await searchPublicContent(locale, query, take);
    return NextResponse.json({ items }, { headers: { "Cache-Control": "public, max-age=30, stale-while-revalidate=60" } });
  } catch {
    return NextResponse.json({ error: "Search temporarily unavailable" }, { status: 503 });
  }
}
