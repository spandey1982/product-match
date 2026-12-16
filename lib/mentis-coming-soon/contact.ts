import { parseSource } from "./source";

/** Validation for the Coming Soon "Leave your contact here" form. Framework-independent. */

export const MAX_EMAIL = 254;
export const MAX_BODY_BYTES = 1024;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface ContactInput {
  email: string | null;
  phone: string | null;
  source: string | null;
  wantsTrial: boolean;
}

export type ContactResult = { ok: true; value: ContactInput } | { ok: false; error: string };

export function validateContact(body: unknown): ContactResult {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { ok: false, error: "Invalid submission." };
  }
  const b = body as Record<string, unknown>;

  let email: string | null = null;
  if (b.email !== undefined && b.email !== null && b.email !== "") {
    if (typeof b.email !== "string") return { ok: false, error: "Please enter a valid email address." };
    const e = b.email.trim().toLowerCase();
    if (e.length > MAX_EMAIL || !EMAIL_PATTERN.test(e)) {
      return { ok: false, error: "Please enter a valid email address." };
    }
    email = e;
  }

  let phone: string | null = null;
  if (b.phone !== undefined && b.phone !== null && b.phone !== "") {
    if (typeof b.phone !== "string") return { ok: false, error: "Please enter a valid contact number." };
    const raw = b.phone.trim();
    const digits = raw.replace(/\D/g, "");
    if (!/^\+?[\d\s()-]+$/.test(raw) || digits.length < 7 || digits.length > 15) {
      return { ok: false, error: "Please enter a valid contact number." };
    }
    phone = raw.startsWith("+") ? `+${digits}` : digits;
  }

  if (!email && !phone) {
    return { ok: false, error: "Please leave an email or a contact number." };
  }
  return { ok: true, value: { email, phone, source: parseSource(b.source), wantsTrial: b.wantsTrial === true } };
}
