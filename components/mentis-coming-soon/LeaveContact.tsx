"use client";

import { useEffect, useState, type FormEvent } from "react";
import { MENTIS_CONTACT_WHATSAPP, MENTIS_TRIAL_WHATSAPP_MESSAGE } from "@/lib/mentis-coming-soon/config";
import { TRIAL_EVENT, countClick } from "./track";
import styles from "./leave-contact.module.css";

type Status = "idle" | "sending" | "done";

function readSource(): string | null {
  try {
    return sessionStorage.getItem("ms-src");
  } catch {
    return null;
  }
}

// "Leave your contact here": email and/or number. At least one is needed (the
// server enforces it too). Answers stay filled in if a save fails.
export function LeaveContact() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [trap, setTrap] = useState("");
  const [wantsTrial, setWantsTrial] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  // The "Book a free trial" button ticks the trial box and moves focus to email.
  useEffect(() => {
    const onTrial = () => {
      setWantsTrial(true);
      setTimeout(() => document.getElementById("ms-email")?.focus({ preventScroll: true }), 400);
    };
    window.addEventListener(TRIAL_EVENT, onTrial);
    return () => window.removeEventListener(TRIAL_EVENT, onTrial);
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    if (!email.trim() && !phone.trim()) {
      setError("Please leave an email or a contact number.");
      return;
    }
    setError(null);
    setStatus("sending");
    try {
      const res = await fetch("/api/public/coming-soon-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, phone, source: readSource(), wantsTrial, website: trap }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "We couldn't save that. Please try again.");
      }
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn't save that. Please try again.");
      setStatus("idle");
    }
  }

  return (
    <section id="contact" className={styles.wrap} aria-labelledby="leave-contact-h">
      <h2 id="leave-contact-h" className={styles.heading}>
        Leave your contact here
      </h2>
      {status === "done" ? (
        <p className={styles.thanks} role="status">
          {wantsTrial ? "Thank you. We will reach out to you to book your free trial." : "Thank you. We will reach out to you."}
        </p>
      ) : (
        <form onSubmit={onSubmit} noValidate className={styles.form}>
          <div className={styles.row}>
            <label className={styles.field}>
              <span className={styles.sr}>Email</span>
              <input
                id="ms-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="Email"
                maxLength={254}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label className={styles.field}>
              <span className={styles.sr}>Contact number</span>
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="Contact number"
                maxLength={20}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>
            <button type="submit" className={styles.button} disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send"}
            </button>
          </div>
          <label className={styles.trialCheck}>
            <input type="checkbox" checked={wantsTrial} onChange={(e) => setWantsTrial(e.target.checked)} />
            <span>I&apos;d like a free trial</span>
          </label>
          {wantsTrial && (
            <p className={styles.fast}>
              Want the quickest reply?{" "}
              <a
                href={`https://wa.me/${MENTIS_CONTACT_WHATSAPP}?text=${encodeURIComponent(MENTIS_TRIAL_WHATSAPP_MESSAGE)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => countClick("trial-whatsapp")}
              >
                Message us on WhatsApp<span className={styles.sr}> (opens in a new tab)</span>
              </a>
            </p>
          )}
          {/* Honeypot: hidden from people, tempting to bots. */}
          <div className={styles.trap} aria-hidden="true">
            <label>
              Leave this empty
              <input type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
            </label>
          </div>
          <p className={styles.note}>
            Email, number or both. <span>We will reach out to you.</span>
          </p>
          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
        </form>
      )}
    </section>
  );
}
