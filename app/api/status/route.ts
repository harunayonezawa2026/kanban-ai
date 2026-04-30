import { NextResponse } from "next/server";
import { getStatus } from "@/lib/counter";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const status = await getStatus();
    return NextResponse.json(status);
  } catch (error) {
    console.error("[status] error:", error);
    return NextResponse.json(
      { count: 0, limit: 50, remaining: 50, closed: false, error: "status unavailable" },
      { status: 200 },
    );
  }
}
