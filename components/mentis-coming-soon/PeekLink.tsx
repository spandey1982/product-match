"use client";

import Link from "next/link";
import { isInternalBrowser } from "./VisitCounter";
import styles from "./peek-link.module.css";

// Counts the tap (aggregate only; skipped for browsers marked ?internal=1).
// keepalive lets the request finish while the page navigates away.
function countClick() {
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
    body: JSON.stringify({ target: "glimpse", src }),
  }).catch(() => {});
}

// Teaser to the full /mentis/home page. Underlined, with an arrow, so it
// clearly reads as a link.
export function PeekLink() {
  return (
    <p className={styles.wrap}>
      <Link href="/mentis/home" className={styles.link} onClick={countClick}>
        <span className={styles.text}>Have a glimpse of what we&apos;re bringing</span>
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      </Link>
    </p>
  );
}
