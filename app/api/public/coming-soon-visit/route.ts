import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createRateLimiter } from "@/lib/tryon";
import { getClientIp } from "@/lib/request-ip";
import { istDay } from "@/lib/mentis-coming-soon/visits";

// Aggregate daily counter only: no IP, user agent or visitor id is stored. The
// IP is an in-memory rate-limit key and the user agent is only used to skip
// obvious bots; neither is kept.
const consume = createRateLimiter(10, 10 * 60 * 1000);
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|curl|wget|python|monitor/i;

export async function POST(req: NextRequest) {
  if (BOT.test(req.headers.get("user-agent") ?? "") || !consume(getClientIp(req))) {
    return new NextResponse(null, { status: 204 });
  }
  const day = istDay();
  try {
    await db.comingSoonVisitDay.upsert({
      where: { day },
      create: { day, visits: 1 },
      update: { visits: { increment: 1 } },
    });
  } catch {
    /* a counter must never surface errors */
  }
  return new NextResponse(null, { status: 204 });
}
