"use client";

import { useEffect, useRef, useState } from "react";
import { SITUATIONS, SITUATION_CLOSE, SITUATION_INTRO } from "@/lib/mentis-home/content";
import { SpotScene } from "./art";

/**
 * The "everyday situations" story. Every scenario is real, readable HTML in
 * normal document order (quote, detail, response). On wide screens a sticky
 * stage beside it follows whichever scenario is centred; on phones the stage
 * is hidden and each scenario carries its own picture, so scrolling is
 * ordinary. A skip link jumps past the whole section.
 */
export function Situations() {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const n = Number((e.target as HTMLElement).dataset.i);
            setActive(n);
            setSeen((v) => (v.includes(n) ? v : [...v, n]));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const current = SITUATIONS[active];

  return (
    <section id="situations" className="mh-sec mh-sit" aria-labelledby="sit-h">
      <div className="mh-wrap">
        <header className="mh-sit-intro" data-reveal>
          <p className="mh-eyebrow">Everyday situations</p>
          <h2 id="sit-h" className="mh-h2">
            {SITUATION_INTRO.lead}
          </h2>
          <p className="mh-sit-lines">
            {SITUATION_INTRO.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
          <a href="#solution" className="mh-skip-link">
            Skip the stories
          </a>
        </header>

        <div className="mh-sit-grid">
          <ol className="mh-sit-steps">
            {SITUATIONS.map((s, i) => (
              <li
                key={s.id}
                data-i={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className={`mh-step ${i === active ? "is-active" : ""} ${seen.includes(i) ? "is-in" : ""}`}
              >
                <span className="mh-step-n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <blockquote className="mh-quote">“{s.quote}”</blockquote>
                <div className="mh-step-scene" aria-hidden="true">
                  <SpotScene scene={s.scene} />
                </div>
                <p className="mh-detail">{s.detail}</p>
                <p className="mh-resp">
                  <span className="mh-resp-box">{s.response}</span>
                </p>
                {s.status === "planned" && (
                  <p className="mh-badge">
                    <span className="mh-tag mh-tag-planned">Planned</span> {s.note}
                  </p>
                )}
              </li>
            ))}
          </ol>

          <aside className="mh-stage" aria-hidden="true">
            <div className="mh-stage-in">
              <div key={current.id} className="mh-stage-scene">
                <SpotScene scene={current.scene} />
              </div>
              <svg viewBox="0 0 80 80" className="mh-stage-clock">
                <circle cx="40" cy="40" r="34" fill="var(--white)" stroke="var(--ink)" strokeWidth="3" />
                <path
                  d="M40 40 V16"
                  stroke="var(--violet)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  style={{ transform: `rotate(${active * 45}deg)`, transformOrigin: "40px 40px", transition: "transform .6s ease" }}
                />
                <circle cx="40" cy="40" r="3" fill="var(--ink)" />
              </svg>
              <p className="mh-stage-count">
                {active + 1} <span>/ {SITUATIONS.length}</span>
              </p>
              <div className="mh-dots">
                {SITUATIONS.map((s, i) => (
                  <span key={s.id} className={i === active ? "is-on" : i < active ? "is-past" : ""} />
                ))}
              </div>
            </div>
          </aside>
        </div>

        <p className="mh-sit-close" data-reveal>
          {SITUATION_CLOSE}
        </p>
      </div>
    </section>
  );
}
