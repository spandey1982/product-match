"use client";

import { useEffect, useState } from "react";
import {
  ADVENTURES,
  KIT_BUILDS,
  KIT_POINTS,
  SERVICES,
  TIME_DISCLAIMER,
  TIME_OPTIONS,
  type Adventure,
} from "@/lib/mentis-home/content";
import { AdventureArt, KIT_LAYOUT, KitPart, type KitBuild } from "./art";
import { EnquireLink } from "./EnquireLink";
import { useOnScreen, usePrefersReducedMotion } from "./MotionRoot";

/* ---------------- Word cycle: stationary words, reserved width ---------------- */

export function WordCycle({ words, ms = 2600 }: { words: string[]; ms?: number }) {
  const reduce = usePrefersReducedMotion();
  const [ref, visible] = useOnScreen<HTMLSpanElement>();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce || !visible) return;
    const t = setInterval(() => setI((v) => (v + 1) % words.length), ms);
    return () => clearInterval(t);
  }, [reduce, visible, words.length, ms]);
  return (
    <span ref={ref} className="mh-wc">
      <span className="mh-sr">{words.join(", ")}</span>
      <span className="mh-wc-stack" aria-hidden="true">
        {words.map((w, k) => (
          <span key={w} className={k === i ? "is-on" : ""}>
            {w}
          </span>
        ))}
      </span>
    </span>
  );
}

/* ---------------- Services selector ---------------- */

function ServiceArt({ id }: { id: string }) {
  const ink = "var(--ink)";
  const s = { stroke: ink, strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg viewBox="0 0 240 160" aria-hidden="true" focusable="false" className="mh-svc-art">
      {id === "kit" && (
        <>
          <rect x="50" y="70" width="140" height="64" rx="8" fill="var(--violet-l)" {...s} />
          <path d="M50 70 L66 40 H174 L190 70" fill="var(--lilac)" {...s} />
          <path d="M100 100 h40" stroke="var(--white)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="205" cy="40" r="14" fill="var(--butter)" {...s} />
          <path d="M205 32 v8 l5 4" {...s} fill="none" />
        </>
      )}
      {id === "guided" && (
        <>
          <rect x="30" y="100" width="100" height="40" rx="6" fill="var(--violet-l)" {...s} />
          <circle cx="170" cy="60" r="20" fill="#c98f6a" {...s} />
          <path d="M140 140 v-30 a30 30 0 0 1 60 0 v30 z" fill="var(--violet)" {...s} />
          <circle cx="86" cy="70" r="16" fill="#e6b08a" {...s} />
          <path d="M62 100 v-6 a24 24 0 0 1 48 0 v6" fill="var(--amber)" {...s} />
        </>
      )}
      {id === "academic" && (
        <>
          <path d="M120 40 q-40 -14 -76 0 v82 q36 -14 76 0 z M120 40 q40 -14 76 0 v82 q-36 -14 -76 0 z" fill="var(--white)" {...s} />
          <path d="M60 66 h44 M60 82 h44 M136 66 h44 M136 82 h44" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M170 112 l20 -30 8 5 -20 30 -10 2 z" fill="var(--amber)" {...s} />
        </>
      )}
      {id === "care" && (
        <>
          <path d="M40 80 L120 28 L200 80 V136 H40 z" fill="none" stroke={ink} strokeWidth="3" strokeDasharray="8 8" />
          <rect x="100" y="94" width="40" height="42" rx="3" fill="none" stroke={ink} strokeWidth="3" strokeDasharray="6 6" />
        </>
      )}
    </svg>
  );
}

export function Services() {
  const [idx, setIdx] = useState(1);
  const svc = SERVICES[idx];
  const onKey = (e: React.KeyboardEvent) => {
    let n = idx;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (idx + 1) % SERVICES.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (idx - 1 + SERVICES.length) % SERVICES.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = SERVICES.length - 1;
    else return;
    e.preventDefault();
    setIdx(n);
    document.getElementById(`svc-tab-${SERVICES[n].id}`)?.focus();
  };
  return (
    <div className="mh-svc">
      <div role="tablist" aria-label="Kinds of help" className="mh-svc-tabs" onKeyDown={onKey}>
        {SERVICES.map((s, i) => (
          <button
            key={s.id}
            id={`svc-tab-${s.id}`}
            role="tab"
            type="button"
            aria-selected={i === idx}
            aria-controls="svc-panel"
            tabIndex={i === idx ? 0 : -1}
            className={`mh-svc-tab ${i === idx ? "is-on" : ""}`}
            onClick={() => setIdx(i)}
          >
            <span className="mh-svc-name">{s.name}</span>
            {s.status === "planned" && <span className="mh-tag mh-tag-planned">Planned</span>}
          </button>
        ))}
      </div>
      <div id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${svc.id}`} className="mh-svc-panel" key={svc.id}>
        <ServiceArt id={svc.id} />
        <div>
          <p className="mh-svc-tag">{svc.tagline}</p>
          <p className="mh-svc-body">{svc.body}</p>
          <ul className="mh-svc-facts">
            {svc.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          {svc.cta === "enquire" ? (
            <EnquireLink topic={svc.id === "kit" ? "kit" : svc.id === "academic" ? "academic" : "guided"} className="mh-btn">
              {svc.ctaLabel}
            </EnquireLink>
          ) : (
            <p className="mh-note">No enquiry route for this yet. We&apos;d rather say so than take bookings we can&apos;t safely serve.</p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Adventures: tap to see it behave ---------------- */

function AdventureCard({ a }: { a: Adventure }) {
  const [on, setOn] = useState(false);
  return (
    <li className={`mh-adv-card ${on ? "is-on" : ""}`}>
      <AdventureArt id={a.id} />
      <h3 className="mh-h3">{a.title}</h3>
      <ul className="mh-tags" aria-label="Skills">
        {a.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <p>{a.blurb}</p>
      <button type="button" className="mh-linkbtn" aria-pressed={on} onClick={() => setOn((v) => !v)}>
        {on ? "Reset" : "See how it behaves"}
      </button>
      <p className="mh-demo" aria-live="polite">
        {on ? a.demo : ""}
      </p>
    </li>
  );
}

export function Adventures() {
  return (
    <ul className="mh-adv-grid">
      {ADVENTURES.map((a) => (
        <AdventureCard key={a.id} a={a} />
      ))}
    </ul>
  );
}

/* ---------------- Match to your time ---------------- */

export function TimePicker() {
  const [idx, setIdx] = useState(1);
  const opt = TIME_OPTIONS[idx];
  const angle = opt.minutes === "long" ? 360 + 90 : (opt.minutes / 120) * 360;
  return (
    <div className="mh-time">
      <div className="mh-time-pick">
        <svg viewBox="0 0 120 120" aria-hidden="true" className="mh-time-clock">
          <circle cx="60" cy="60" r="54" fill="var(--white)" stroke="var(--ink)" strokeWidth="3" />
          <path
            d={`M60 60 L60 10 A50 50 0 ${angle > 180 ? 1 : 0} 1 ${60 + 50 * Math.sin((Math.min(angle, 359.9) * Math.PI) / 180)} ${60 - 50 * Math.cos((Math.min(angle, 359.9) * Math.PI) / 180)} Z`}
            fill="var(--butter)"
            opacity=".85"
          />
          <path
            d="M60 60 V16"
            stroke="var(--violet)"
            strokeWidth="4"
            strokeLinecap="round"
            style={{ transform: `rotate(${angle % 360}deg)`, transformOrigin: "60px 60px", transition: "transform .7s cubic-bezier(.3,1.4,.5,1)" }}
          />
          <circle cx="60" cy="60" r="4" fill="var(--ink)" />
        </svg>
        <div role="radiogroup" aria-label="How much time do you need?" className="mh-time-opts">
          {TIME_OPTIONS.map((o, i) => (
            <button
              key={o.label}
              type="button"
              role="radio"
              aria-checked={i === idx}
              className={`mh-chip ${i === idx ? "is-on" : ""}`}
              onClick={() => setIdx(i)}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
      <div className="mh-time-out" aria-live="polite">
        <p className="mh-time-fit">
          {opt.fit} <span className="mh-tag mh-tag-prov">Provisional</span>
        </p>
        <p className="mh-eyebrow">Adventures that could fit</p>
        <ul className="mh-time-list">
          {opt.adventures.map((id) => (
            <li key={id}>{ADVENTURES.find((a) => a.id === id)?.title}</li>
          ))}
        </ul>
        <p className="mh-eyebrow">Kinds of help to ask about</p>
        <ul className="mh-time-list mh-time-svc">
          {opt.services.map((id) => {
            const s = SERVICES.find((x) => x.id === id)!;
            return (
              <li key={id}>
                {s.name} {s.status === "planned" && <span className="mh-tag mh-tag-planned">Planned</span>}
              </li>
            );
          })}
        </ul>
      </div>
      <p className="mh-note mh-time-disc">{TIME_DISCLAIMER}</p>
    </div>
  );
}

/* ---------------- One modular kit, five inventions ---------------- */

const PART_KINDS = ["controller", "sensor", "motor", "buttons", "lights"] as const;
const PART_LABEL: Record<(typeof PART_KINDS)[number], string> = {
  controller: "Controller",
  sensor: "Sensor",
  motor: "Motor",
  buttons: "Buttons",
  lights: "Lights",
};

function Silhouette({ build }: { build: KitBuild }) {
  const p = { fill: "none", stroke: "var(--violet)", strokeWidth: 2.5, strokeDasharray: "4 8", strokeLinecap: "round" } as const;
  switch (build) {
    case "house":
      return <path d="M60 140 L200 40 L340 140 V250 H60 z" {...p} />;
    case "pet":
      return <path d="M120 60 h160 v140 h-160 z M160 200 v40 M240 200 v40" {...p} />;
    case "vault":
      return <path d="M80 90 q120 -70 240 0 v140 h-240 z" {...p} />;
    case "plant":
      return <path d="M200 90 v90 M120 180 h160 l-16 70 h-128 z M200 120 q-60 -10 -60 -60" {...p} />;
    case "game":
      return <rect x="50" y="60" width="300" height="180" rx="30" {...p} />;
  }
}

export function ModularKit() {
  const reduce = usePrefersReducedMotion();
  const [ref, visible] = useOnScreen<HTMLDivElement>();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (reduce || paused || !visible) return;
    const t = setInterval(() => setI((v) => (v + 1) % KIT_BUILDS.length), 3200);
    return () => clearInterval(t);
  }, [reduce, paused, visible]);
  const build = KIT_BUILDS[i].id as KitBuild;
  return (
    <div className="mh-kit" ref={ref}>
      <svg viewBox="0 0 400 280" className="mh-kit-svg" role="img" aria-label={`The same five parts (controller, sensor, motor, buttons, lights) arranged as: ${KIT_BUILDS[i].label}.`}>
        <rect x="4" y="4" width="392" height="272" rx="16" fill="var(--card)" stroke="var(--ink)" strokeWidth="3" />
        <g>
          <Silhouette build={build} />
        </g>
        {PART_KINDS.map((k) => {
          const [x, y] = KIT_LAYOUT[build][k];
          return (
            <g key={k} className="mh-kit-part" style={{ transform: `translate(${x}px, ${y}px)` }}>
              <KitPart kind={k} />
            </g>
          );
        })}
      </svg>
      <div className="mh-kit-side">
        <div role="group" aria-label="Choose what the kit becomes" className="mh-kit-btns">
          {KIT_BUILDS.map((b, k) => (
            <button
              key={b.id}
              type="button"
              className={`mh-chip ${k === i ? "is-on" : ""}`}
              aria-pressed={k === i}
              onClick={() => {
                setI(k);
                setPaused(true);
              }}
            >
              {b.label}
            </button>
          ))}
        </div>
        {!reduce && (
          <button type="button" className="mh-linkbtn" onClick={() => setPaused((v) => !v)}>
            {paused ? "Play the rearranging" : "Pause the rearranging"}
          </button>
        )}
        <p className="mh-eyebrow">Same parts: {PART_KINDS.map((k) => PART_LABEL[k].toLowerCase()).join(", ")}</p>
        <ul className="mh-kit-points">
          {KIT_POINTS.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
