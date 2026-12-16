/**
 * Arrival-source tag from the page URL (?src=flyer-2). A short lowercase
 * label chosen by us for a print batch or placement; anything else is ignored.
 * Framework-independent: used by both the browser and the API routes.
 */
const SRC_PATTERN = /^[a-z0-9][a-z0-9-]{0,23}$/;

export const DIRECT_SOURCE = "direct";

export function parseSource(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const v = raw.trim().toLowerCase();
  return SRC_PATTERN.test(v) ? v : null;
}
