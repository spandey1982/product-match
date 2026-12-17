"use client";

import Link from "next/link";
import { countClick } from "./track";
import styles from "./peek-link.module.css";

// The page headline: a teaser link to /mentis/home. Underlined, with an arrow,
// so it clearly reads as a link. "Coming soon" is kept for assistive tech and
// search engines in the visually hidden text.
export function PeekLink() {
  return (
    <h1 className={styles.wrap}>
      <Link href="/mentis/home" className={styles.link} onClick={() => countClick("glimpse")}>
        <span className={styles.text}>Have a glimpse of what we&apos;re bringing</span>
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      </Link>
      <span className={styles.srOnly}> Mentis is coming soon.</span>
    </h1>
  );
}
