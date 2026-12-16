import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createRateLimiter } from "@/lib/tryon";
import { getClientIp } from "@/lib/request-ip";
import { DIRECT_SOURCE, parseSource } from "@/lib/mentis-coming-soon/source";
import { istDay } from "@/lib/mentis-coming-soon/visits";

// Aggregate daily counter only: no IP, user agent or visitor id is stored. The
// IP is an in-memory rate-limit key and the user agent is only used to skip
// obvious bots; neither is kept.
const consume = createRateLimiter(10, 10 * 60 * 1000);
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|curl|wget|python|monitor/i;

export async function POST(req: NextRequest) {
  const ua = req.headers.get("user-agent") ?? "";
  if (BOT.test(ua) || !consume(getClientIp(req))) {
    return new NextResponse(null, { status: 204 });
  }
  let src: string | null = null;
  try {
    src = parseSource(((await req.json()) as { src?: unknown }).src);
  } catch {
    /* no body: direct visit */
  }
  const source = src ?? DIRECT_SOURCE;
  const device = /Mobi|Android|iPhone|iPad/i.test(ua) ? "mobile" : "desktop";
  const day = istDay();
  try {
    await db.comingSoonVisitDay.upsert({
      where: { day_source_device: { day, source, device } },
      create: { day, source, device, visits: 1 },
      update: { visits: { increment: 1 } },
    });
  } catch {
    /* a counter must never surface errors */
  }
  return new NextResponse(null, { status: 204 });
}
