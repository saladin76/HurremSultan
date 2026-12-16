import { NextRequest, NextResponse } from "next/server";
import { unsubscribe } from "@/lib/newsletter/service";

export const runtime = "nodejs";

/** POST /api/newsletter/:token — the unsubscribe button on the newsletter page. */
export async function POST(_request: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const status = await unsubscribe(token);
  return NextResponse.json({ ok: status === "UNSUBSCRIBED" }, { status: status === "UNSUBSCRIBED" ? 200 : 404, headers: { "Cache-Control": "no-store" } });
}
