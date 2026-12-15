import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { serializeArray } from "@/lib/serialize";
import { createRateLimiter } from "@/lib/tryon";
import { getClientIp } from "@/lib/request-ip";
import { MAX_BODY_BYTES, validateFeedback } from "@/lib/home-trial/feedback";

// Anonymous, write-only endpoint. The client IP is used only as an in-memory
// rate-limit key (never stored, never logged); the saved row has no identifier.
const consumeRateLimit = createRateLimiter(5, 10 * 60 * 1000); // 5 per 10 min per IP

export async function POST(req: NextRequest) {
  if (!consumeRateLimit(getClientIp(req))) {
    return NextResponse.json(
      { error: "Too many submissions from this connection. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  const text = await req.text();
  if (text.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Submission too large." }, { status: 413 });
  }
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success, save nothing.
  if (typeof body === "object" && body !== null && (body as Record<string, unknown>).website) {
    return NextResponse.json({ success: true });
  }

  const result = validateFeedback(body);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }
  const v = result.value;

  try {
    await db.homeTrialFeedback.create({
      data: {
        source: v.source,
        situations: serializeArray(v.situations),
        notice: v.notice,
        priorities: serializeArray(v.priorities),
        likelihood: v.likelihood,
        locality: v.locality,
      },
    });
  } catch {
    return NextResponse.json({ error: "We couldn't save your answers. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ success: true });
}
