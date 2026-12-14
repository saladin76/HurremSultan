import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { listUserReminders } from "@/lib/reminders/service";

export const runtime = "nodejs";

/** GET /api/users/me/reminders: the signed-in donor's active and paused reminders. */
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  return NextResponse.json({ reminders: await listUserReminders(session.user.id) }, { headers: { "Cache-Control": "private, no-store" } });
}
