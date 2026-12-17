"use client";

import { useEffect, useRef } from "react";
import { TRIAL_EVENT, countClick } from "./track";
import styles from "./leave-contact.module.css";

// How far beyond the button's edge the pull starts (px), and how strongly the
// button and its label follow the cursor (label moves a little more, so the
// text seems to lean further than the pill).
const REACH = 130;
const BUTTON_PULL = 0.32;
const LABEL_PULL = 0.2;
const MAX_BUTTON = 24;
const MAX_LABEL = 12;
const EASE = 0.16;

function clamp(v: number, max: number): number {
  return Math.max(-max, Math.min(max, v));
}

// "Book a free trial": jumps to the contact area and switches the form to
// trial mode (trial box ticked, instant WhatsApp option shown). On devices
// with a mouse the button is magnetic: it is drawn toward the cursor as it
// approaches, then springs back when the cursor leaves.
export function TrialCta() {
  const fieldRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const field = fieldRef.current;
    const button = buttonRef.current;
    const label = labelRef.current;
    if (!field || !button || !label) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let frame = 0;

    function paint() {
      frame = 0;
      now.x += (target.x - now.x) * EASE;
      now.y += (target.y - now.y) * EASE;
      const settled = Math.abs(target.x - now.x) < 0.05 && Math.abs(target.y - now.y) < 0.05;
      if (settled) {
        now.x = target.x;
        now.y = target.y;
      }
      button!.style.transform = `translate3d(${now.x}px, ${now.y}px, 0)`;
      label!.style.transform = `translate3d(${now.x * (LABEL_PULL / BUTTON_PULL)}px, ${now.y * (LABEL_PULL / BUTTON_PULL)}px, 0)`;
      if (!settled) frame = requestAnimationFrame(paint);
    }
    function kick() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    function onMove(e: PointerEvent) {
      // Measure the static field, not the moving button, so there is no feedback loop.
      const r = field!.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const outX = Math.max(Math.abs(dx) - r.width / 2, 0);
      const outY = Math.max(Math.abs(dy) - r.height / 2, 0);
      const dist = Math.hypot(outX, outY);
      if (dist < REACH) {
        const strength = 1 - dist / REACH; // 0 at the edge of reach, 1 on the button
        const k = 0.35 + 0.65 * strength;
        target.x = clamp(dx * BUTTON_PULL * k, MAX_BUTTON);
        target.y = clamp(dy * BUTTON_PULL * k, MAX_BUTTON);
        // The label's clamp is applied via the ratio in paint(); keep it inside MAX_LABEL.
        const labelRatio = LABEL_PULL / BUTTON_PULL;
        target.x = clamp(target.x, MAX_LABEL / labelRatio);
        target.y = clamp(target.y, MAX_LABEL / labelRatio);
      } else {
        target.x = 0;
        target.y = 0;
      }
      kick();
    }
    function release() {
      target.x = 0;
      target.y = 0;
      kick();
    }
    function onOut(e: MouseEvent) {
      if (!e.relatedTarget) release(); // cursor left the window
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("mouseout", onOut);
    window.addEventListener("blur", release);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mouseout", onOut);
      window.removeEventListener("blur", release);
      if (frame) cancelAnimationFrame(frame);
      button.style.transform = "";
      label.style.transform = "";
    };
  }, []);

  return (
    <p className={styles.trialWrap}>
      <span ref={fieldRef} className={styles.magnetField}>
        <a
          ref={buttonRef}
          href="#contact"
          className={styles.trialCta}
          onClick={() => {
            countClick("trial");
            window.dispatchEvent(new Event(TRIAL_EVENT));
          }}
        >
          <span ref={labelRef} className={styles.trialLabel}>
            Book a free trial
          </span>
        </a>
      </span>
    </p>
  );
}
