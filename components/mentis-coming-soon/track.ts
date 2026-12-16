import { isInternalBrowser } from "./VisitCounter";

/** Counts a tap on a known target (aggregate only; skipped for ?internal=1 browsers). */
export function countClick(target: "glimpse" | "trial" | "trial-whatsapp"): void {
  if (isInternalBrowser()) return;
  let src: string | null = null;
  try {
    src = sessionStorage.getItem("ms-src");
  } catch {
    /* ignore */
  }
  fetch("/api/public/coming-soon-click", {
    method: "POST",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ target, src }),
  }).catch(() => {});
}

/** Fired by the free-trial button; the contact form listens and switches to trial mode. */
export const TRIAL_EVENT = "ms-trial";
