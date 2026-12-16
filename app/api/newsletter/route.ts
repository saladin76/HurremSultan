import { NextRequest, NextResponse } from "next/server";
import { subscribe } from "@/lib/newsletter/service";

export const runtime = "nodejs";

/** POST /api/newsletter  { email, locale } — footer signup; sends the confirmation email. */
export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as { email?: unknown; locale?: unknown; website?: unknown } | null;
  // `website` is a hidden field people never fill; bots do. Answer as if it worked.
  if (body && typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });
  const result = await subscribe({ email: body?.email, locale: body?.locale, source: "footer" });
  return NextResponse.json(result, { status: result.ok ? 200 : 400, headers: { "Cache-Control": "no-store" } });
}
