import { NextRequest, NextResponse } from "next/server";
import { SUPPORTED_LOCALES } from "@/lib/locales";
import { pickNamespaces } from "@/i18n/locale-messages";

/** GET /api/i18n/locale-suggestion?locale=tr — the suggestion bar's words, in the suggested language. */
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("locale") ?? "";
  if (!(SUPPORTED_LOCALES as readonly string[]).includes(code)) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const nav = (pickNamespaces(code as (typeof SUPPORTED_LOCALES)[number], ["navigation"]).navigation ?? {}) as Record<string, string>;
  return NextResponse.json(
    { text: nav.localeSuggestText ?? "", action: nav.localeSuggestAction ?? "", dismiss: nav.localeSuggestDismiss ?? "" },
    { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } },
  );
}
