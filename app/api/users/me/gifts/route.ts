import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { listMyGifts } from "@/lib/minbar/my-gifts";
import { SUPPORTED_LOCALES } from "@/lib/locales";

export const runtime = "nodejs";

/** GET /api/users/me/gifts?locale=ar: the gifts the signed-in donor gave, with their card and certificate links. */
export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const asked = request.nextUrl.searchParams.get("locale") ?? "ar";
  const locale = (SUPPORTED_LOCALES as readonly string[]).includes(asked) ? asked : "ar";
  return NextResponse.json({ gifts: await listMyGifts(session.user.id, locale) }, { headers: { "Cache-Control": "private, no-store" } });
}
