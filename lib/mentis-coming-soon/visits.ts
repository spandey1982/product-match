/** Calendar day in India ("YYYY-MM-DD"), the bucket for the Coming Soon visit counter. */
export function istDay(): string {
  return new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
}
