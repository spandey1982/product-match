import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createRateLimiter } from "@/lib/tryon";
import { getClientIp } from "@/lib/request-ip";
import { DIRECT_SOURCE, parseSource } from "@/lib/mentis-coming-soon/source";
import { istDay } from "@/lib/mentis-coming-soon/visits";

// Aggregate daily click counter for known link targets only. Nothing
// identifying is stored; the IP is an in-memory rate-limit key.
const TARGETS = new Set(["glimpse", "trial", "trial-whatsapp"]);
const consume = createRateLimiter(20, 10 * 60 * 1000);
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|curl|wget|python|monitor/i;

export async function POST(req: NextRequest) {
  if (BOT.test(req.headers.get("user-agent") ?? "") || !consume(getClientIp(req))) {
    return new NextResponse(null, { status: 204 });
  }
  let body: { target?: unknown; src?: unknown } = {};
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return new NextResponse(null, { status: 204 });
  }
  if (typeof body.target !== "string" || !TARGETS.has(body.target)) {
    return NextResponse.json({ error: "Unknown target." }, { status: 400 });
  }
  const target = body.target;
  const source = parseSource(body.src) ?? DIRECT_SOURCE;
  const day = istDay();
  try {
    await db.comingSoonClickDay.upsert({
      where: { day_target_source: { day, target, source } },
      create: { day, target, source, clicks: 1 },
      update: { clicks: { increment: 1 } },
    });
  } catch {
    /* a counter must never surface errors */
  }
  return new NextResponse(null, { status: 204 });
}
