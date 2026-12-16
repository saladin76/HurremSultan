import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { publicReminder, updateUserReminder, type ReminderAction } from "@/lib/reminders/service";

export const runtime = "nodejs";

const ACTIONS: readonly ReminderAction[] = ["pause", "resume", "stop", "friday", "monthly"];

/** PATCH /api/users/me/reminders/:id  { action }: only on the donor's own reminder. */
export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const body = await request.json().catch(() => null) as { action?: unknown } | null;
  const action = body?.action as ReminderAction;
  if (!ACTIONS.includes(action)) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const row = await updateUserReminder(session.user.id, (await params).id, action);
  if (!row) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  return NextResponse.json({ reminder: publicReminder(row) }, { headers: { "Cache-Control": "private, no-store" } });
}
