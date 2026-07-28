import { NextResponse } from "next/server";

export const dynamic = "force-static";

export async function GET() {
  return NextResponse.json({
    status: "online",
    engine: "Loop.AI Next.js Native Engine v1.2",
    timestamp: new Date().toISOString()
  });
}
