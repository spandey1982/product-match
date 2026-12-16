"use client";

import { useEffect } from "react";

// Counts one visit per browser session (a refresh doesn't add another).
// Sends nothing identifying; see app/api/public/coming-soon-visit.
export function VisitCounter() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem("ms-visit")) return;
      sessionStorage.setItem("ms-visit", "1");
    } catch {
      /* storage blocked: still count, once per page load */
    }
    fetch("/api/public/coming-soon-visit", { method: "POST", keepalive: true }).catch(() => {});
  }, []);
  return null;
}
