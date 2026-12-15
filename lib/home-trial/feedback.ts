/**
 * Mentis at-home trial feedback: option catalogue + server-side validation.
 * Framework-independent; shared by the form (labels) and the API (validation).
 * Free text is limited to one broad-locality field; everything else is a
 * closed set of ids, so personal details can't be typed into answers.
 */

export interface Option {
  id: string;
  label: string;
}

export const SITUATIONS: Option[] = [
  { id: "work", label: "Work or a meeting came up" },
  { id: "rest", label: "I needed time to rest or get things done" },
  { id: "bored", label: "My child wanted something to do" },
  { id: "no-prep", label: "I wanted a hands-on activity but had no time to prepare" },
  { id: "other", label: "Something else" },
  { id: "none", label: "I can't think of a recent time" },
];

export const NOTICE: Option[] = [
  { id: "hour", label: "Within an hour" },
  { id: "same-day", label: "Later the same day" },
  { id: "next-day", label: "The next day" },
  { id: "plan-ahead", label: "I'd usually plan ahead" },
  { id: "depends", label: "It depends" },
];

export const PRIORITIES: Option[] = [
  { id: "guide", label: "Knowing who the guide is" },
  { id: "activity", label: "Activity that suits my child" },
  { id: "price", label: "Price" },
  { id: "arrival", label: "Reliable arrival" },
  { id: "length", label: "Session length" },
  { id: "other", label: "Something else" },
];

export const LIKELIHOOD: Option[] = [
  { id: "very", label: "Very likely" },
  { id: "maybe", label: "Maybe" },
  { id: "unlikely", label: "Unlikely" },
  { id: "unsure", label: "Unsure" },
];

export const MAX_PRIORITIES = 2;
export const MAX_LOCALITY = 80;
export const MAX_BODY_BYTES = 4096;

/** Print-batch / placement tag, e.g. "LOBBY-A1". Shared by everyone who scans that batch. */
const SOURCE_PATTERN = /^[A-Z0-9][A-Z0-9-]{1,23}$/;

export function parseFeedbackSource(raw: unknown): string | null {
  const v = Array.isArray(raw) ? raw[0] : raw;
  if (typeof v !== "string") return null;
  const code = v.trim().toUpperCase();
  return SOURCE_PATTERN.test(code) ? code : null;
}

export interface FeedbackInput {
  source: string | null;
  situations: string[];
  notice: string | null;
  priorities: string[];
  likelihood: string | null;
  locality: string | null;
}

const ids = (opts: Option[]) => new Set(opts.map((o) => o.id));

function pickMany(raw: unknown, allowed: Set<string>, max: number): string[] | null {
  if (raw === undefined || raw === null) return [];
  if (!Array.isArray(raw) || raw.length > max) return null;
  const out: string[] = [];
  for (const v of raw) {
    if (typeof v !== "string" || !allowed.has(v)) return null;
    if (!out.includes(v)) out.push(v);
  }
  return out;
}

function pickOne(raw: unknown, allowed: Set<string>): string | null | undefined {
  if (raw === undefined || raw === null || raw === "") return null;
  return typeof raw === "string" && allowed.has(raw) ? raw : undefined;
}

export type ValidationResult =
  | { ok: true; value: FeedbackInput }
  | { ok: false; error: string };

export function validateFeedback(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { ok: false, error: "Invalid submission." };
  }
  const b = body as Record<string, unknown>;

  const situations = pickMany(b.situations, ids(SITUATIONS), SITUATIONS.length);
  const priorities = pickMany(b.priorities, ids(PRIORITIES), MAX_PRIORITIES);
  const notice = pickOne(b.notice, ids(NOTICE));
  const likelihood = pickOne(b.likelihood, ids(LIKELIHOOD));
  if (situations === null || priorities === null || notice === undefined || likelihood === undefined) {
    return { ok: false, error: "One of the answers wasn't recognised. Please reselect and try again." };
  }

  let locality: string | null = null;
  if (b.locality !== undefined && b.locality !== null && b.locality !== "") {
    if (typeof b.locality !== "string") return { ok: false, error: "Invalid locality." };
    const t = b.locality.replace(/\s+/g, " ").trim();
    if (t.length > MAX_LOCALITY) {
      return { ok: false, error: `Locality must be ${MAX_LOCALITY} characters or fewer.` };
    }
    locality = t || null;
  }

  if (!situations.length && !priorities.length && !notice && !likelihood && !locality) {
    return { ok: false, error: "Answer any one question to send feedback." };
  }

  return {
    ok: true,
    value: { source: parseFeedbackSource(b.source), situations, notice, priorities, likelihood, locality },
  };
}
