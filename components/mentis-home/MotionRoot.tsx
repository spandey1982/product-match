"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * Wraps the whole page. After hydration (and only when the visitor has not
 * asked for reduced motion) it switches on scroll-reveal styling and watches
 * `[data-reveal]` (one-shot reveal → `.is-in`) and `[data-loop]` (looping
 * animations → `.is-on` while on screen, paused otherwise).
 *
 * Without JS, or with prefers-reduced-motion, nothing is ever hidden: all
 * content and CTAs are plain, readable HTML.
 */
export function MotionRoot({ className, children }: { className: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("mh-js");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.target.hasAttribute("data-reveal")) {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io.unobserve(e.target);
            }
          } else {
            e.target.classList.toggle("is-on", e.isIntersecting);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    root.querySelectorAll("[data-reveal],[data-loop]").forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove("mh-js");
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* ---- shared hooks for client components ---- */

const RM_QUERY = "(prefers-reduced-motion: reduce)";

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(RM_QUERY);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(RM_QUERY).matches,
    () => true, // server: assume reduced → static, no flash of motion
  );
}

/** True while the referenced element is on screen. */
export function useOnScreen<T extends Element>(): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, on];
}
