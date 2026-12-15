import type { NextRequest } from "next/server";
import { giftCardFileResponse } from "@/lib/minbar/gift-card-route";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return giftCardFileResponse(request, "p", id);
}
