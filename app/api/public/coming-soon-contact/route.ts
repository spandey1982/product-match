import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createRateLimiter } from "@/lib/tryon";
import { sendComingSoonContactNotification } from "@/lib/email/resend";
import { getClientIp } from "@/lib/request-ip";
import { MAX_BODY_BYTES, validateContact } from "@/lib/mentis-coming-soon/contact";

// Write-only public endpoint. The IP is only an in-memory rate-limit key; it
// is never stored. Stored contacts are readable only through admin routes.
const consumeRateLimit = createRateLimiter(5, 10 * 60 * 1000);

export async function POST(req: NextRequest) {
  if (!consumeRateLimit(getClientIp(req))) {
    return NextResponse.json({ error: "Too many attempts. Please try again in a few minutes." }, { status: 429 });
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
  const result = validateContact(body);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 400 });

  try {
    await db.comingSoonContact.create({ data: result.value });
  } catch {
    return NextResponse.json({ error: "We couldn't save that. Please try again." }, { status: 500 });
  }
  // Notify the team. Awaited so a serverless runtime can't cut it off, but
  // failures are swallowed: the visitor's contact is already saved.
  await sendComingSoonContactNotification(result.value);
  return NextResponse.json({ success: true });
}
