"use client";

import Link from "next/link";
import { countClick } from "./track";
import styles from "./peek-link.module.css";

// Teaser to the full /mentis/home page. Underlined, with an arrow, so it
// clearly reads as a link.
export function PeekLink() {
  return (
    <p className={styles.wrap}>
      <Link href="/mentis/home" className={styles.link} onClick={() => countClick("glimpse")}>
        <span className={styles.text}>Have a glimpse of what we&apos;re bringing</span>
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      </Link>
    </p>
  );
}
