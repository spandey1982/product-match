"use client";

import { useEffect } from "react";
import { parseSource } from "@/lib/mentis-coming-soon/source";

// Counts one visit per browser session (a refresh doesn't add another) and
// remembers the ?src= tag for the contact form. Sends nothing identifying.
//
// Team members can exclude their own browser: open the page once with
// `?internal=1` (undo with `?internal=0`). That sets a flag in this browser
// only; excluded browsers send no visits and tag no contacts.
const IGNORE_KEY = "ms-internal";

/** True when this browser was marked internal with ?internal=1. */
export function isInternalBrowser(): boolean {
  try {
    return Boolean(localStorage.getItem(IGNORE_KEY));
  } catch {
    return false;
  }
}

export function VisitCounter() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    try {
      const internal = params.get("internal");
      if (internal === "1") localStorage.setItem(IGNORE_KEY, "1");
      if (internal === "0") localStorage.removeItem(IGNORE_KEY);
      if (localStorage.getItem(IGNORE_KEY)) return;
    } catch {
      /* storage blocked: treat as a normal visitor */
    }
    const src = parseSource(params.get("src"));
    try {
      if (src) sessionStorage.setItem("ms-src", src);
      if (sessionStorage.getItem("ms-visit")) return;
      sessionStorage.setItem("ms-visit", "1");
    } catch {
      /* still count, once per page load */
    }
    fetch("/api/public/coming-soon-visit", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ src }),
    }).catch(() => {});
  }, []);
  return null;
}
