"use client";

import { TRIAL_EVENT, countClick } from "./track";
import styles from "./leave-contact.module.css";

// "Book a free trial": jumps to the contact area and switches the form to
// trial mode (trial box ticked, instant WhatsApp option shown).
export function TrialCta() {
  return (
    <p className={styles.trialWrap}>
      <a
        href="#contact"
        className={styles.trialCta}
        onClick={() => {
          countClick("trial");
          window.dispatchEvent(new Event(TRIAL_EVENT));
        }}
      >
        Book a free trial
      </a>
    </p>
  );
}
