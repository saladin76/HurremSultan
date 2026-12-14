import { NextRequest, NextResponse } from "next/server";
import { publicReminder, reminderByToken, updateReminderByToken, type ReminderAction } from "@/lib/reminders/service";

export const runtime = "nodejs";

const ACTIONS: readonly ReminderAction[] = ["pause", "resume", "stop", "friday", "monthly"];
const NO_STORE = { "Cache-Control": "private, no-store" };

/** GET /api/reminders/:token: the reminder of a manage link (status, cadence, lines). */
export async function GET(_request: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  const row = await reminderByToken((await params).token);
  if (!row || row.status === "PENDING") return NextResponse.json({ ok: false, error: "NOT_FOUND" }, { status: 404, headers: NO_STORE });
  return NextResponse.json({ ok: true, reminder: publicReminder(row) }, { headers: NO_STORE });
}

/** PATCH /api/reminders/:token  { action }: pause, resume, stop, or switch to friday / monthly. */
export async function PATCH(request: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  const body = await request.json().catch(() => null) as { action?: unknown } | null;
  const action = body?.action as ReminderAction;
  if (!ACTIONS.includes(action)) return NextResponse.json({ ok: false, error: "INVALID" }, { status: 400, headers: NO_STORE });
  const row = await updateReminderByToken((await params).token, action);
  if (!row) return NextResponse.json({ ok: false, error: "NOT_FOUND" }, { status: 404, headers: NO_STORE });
  return NextResponse.json({ ok: true, reminder: publicReminder(row) }, { headers: NO_STORE });
}
