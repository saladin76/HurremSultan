import { NextRequest, NextResponse } from "next/server";
import { isCronAuthorizationValid } from "@/lib/communication/cron-auth";
import { runDueReminders } from "@/lib/reminders/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

/**
 * Sends the giving reminders that are due (a payment link, never a charge).
 * Same CRON_SECRET bearer as the other cron routes. `?dryRun=1` counts only.
 */
export async function GET(request: NextRequest) {
  if (!isCronAuthorizationValid(request.headers.get("authorization"))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    return NextResponse.json(await runDueReminders({ dryRun: request.nextUrl.searchParams.get("dryRun") === "1" }));
  } catch (error) {
    console.error("giving-reminders cron failed", error);
    return NextResponse.json({ ok: false, error: "run failed" }, { status: 500 });
  }
}
