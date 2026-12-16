import { NextRequest, NextResponse } from "next/server";
import { requestReminder } from "@/lib/reminders/service";
import { isReminderCadence } from "@/lib/minbar/giving-policy";

export const runtime = "nodejs";

/**
 * POST /api/reminders  { donationId, cadence: "friday" | "monthly" }
 *
 * Asks for a free giving reminder with an order that was just placed. Only the
 * cadence comes from the browser: the email, language and lines are copied
 * from the donation once the bank confirms it (lib/reminders/service.ts).
 */
export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null) as { donationId?: unknown; cadence?: unknown } | null;
  if (!body || typeof body.donationId !== "string" || !isReminderCadence(body.cadence)) {
    return NextResponse.json({ ok: false, error: "INVALID" }, { status: 400 });
  }
  const result = await requestReminder({ donationId: body.donationId, cadence: body.cadence === "friday" ? "FRIDAY" : "MONTHLY" });
  return NextResponse.json(result, { status: result.ok ? 200 : result.reason === "NOT_FOUND" ? 404 : 409, headers: { "Cache-Control": "no-store" } });
}
