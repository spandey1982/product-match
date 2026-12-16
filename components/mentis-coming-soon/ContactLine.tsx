import {
  MENTIS_CONTACT_EMAIL,
  MENTIS_CONTACT_PHONE_DISPLAY,
  MENTIS_CONTACT_PHONE_TEL,
  MENTIS_CONTACT_WHATSAPP,
  MENTIS_CONTACT_WHATSAPP_MESSAGE,
} from "@/lib/mentis-coming-soon/config";
import styles from "./coming-soon.module.css";

const wa = `https://wa.me/${MENTIS_CONTACT_WHATSAPP}?text=${encodeURIComponent(MENTIS_CONTACT_WHATSAPP_MESSAGE)}`;
const icon = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

// Interim contact until the service launches: one number, three ways in.
// WhatsApp is listed first (most people's preference), then call, then text.
export function ContactLine() {
  return (
    <footer className={styles.contact}>
      <p className={styles.contactLead}>Questions or enquiries? Reach us on</p>
      <ul className={styles.channels}>
        <li>
          <a href={wa} target="_blank" rel="noopener noreferrer" className={`${styles.channel} ${styles.channelPrimary}`}>
            <svg {...icon}>
              <path d="M3 21l1.7-5.1A8.5 8.5 0 1 1 8 19.4L3 21z" />
              <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2L9 9.5z" />
            </svg>
            WhatsApp<span className={styles.srOnly}> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a href={`tel:${MENTIS_CONTACT_PHONE_TEL}`} className={styles.channel}>
            <svg {...icon}>
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
            </svg>
            Call
          </a>
        </li>
        <li>
          <a href={`sms:${MENTIS_CONTACT_PHONE_TEL}`} className={styles.channel}>
            <svg {...icon}>
              <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
              <path d="M8.5 11h7M8.5 14h4" />
            </svg>
            Text
          </a>
        </li>
      </ul>
      <p className={styles.contactNumber}>{MENTIS_CONTACT_PHONE_DISPLAY}</p>
      <p className={styles.contactAddress}>
        Or write to us at{" "}
        <a href={`mailto:${MENTIS_CONTACT_EMAIL}`} className={styles.contactEmail}>
          {MENTIS_CONTACT_EMAIL}
        </a>
      </p>
    </footer>
  );
}
