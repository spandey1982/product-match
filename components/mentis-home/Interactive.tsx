"use client";

import Image from "next/image";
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

const SERVICE_ART: Record<string, { file: string; alt: string }> = {
  kit: {
    file: "/mentis/home/A-07-kit.webp",
    alt: "Illustration of a closed purple kit tub on a doormat with a tag, and two dashed arrows showing it arriving and leaving.",
  },
  guided: {
    file: "/mentis/home/A-07-guided.webp",
    alt: "Illustration of a child tightening a wheel on a small purple rover while a guide sits beside them, watching, next to an open kit tub.",
  },
  academic: {
    file: "/mentis/home/A-07-academic.webp",
    alt: "Illustration of an open book and a notebook with an unfinished plant drawing, a pencil, a ruler and an eraser.",
  },
  care: {
    file: "/mentis/home/A-07-care.webp",
    alt: "Dashed outline of a house, drawn as an idea that is not built yet.",
  },
};

function ServiceArt({ id }: { id: string }) {
  const art = SERVICE_ART[id];
  if (!art) return null;
  return (
    <Image
      src={art.file}
      alt={art.alt}
      width={560}
      height={420}
      sizes="(max-width: 900px) 200px, 220px"
      className="mh-svc-art"
    />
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

// Adventures with commissioned art: a REST picture and an ACTIVE picture that
// are crossfaded by the card's `is-on` class. The rest image carries the alt
// text; the active image is decorative because `.mh-demo` announces the change
// in words. Adventures not listed here keep their code-drawn SVG.
const ADVENTURE_IMAGES: Partial<Record<Adventure["id"], { rest: string; on: string; alt: string }>> = {
  house: {
    rest: "/mentis/home/adventures/A-08-house-rest.webp",
    on: "/mentis/home/adventures/A-08-house-on.webp",
    alt: "Illustration of a child-built cardboard house with a violet door, a lamp on the roof, a row of lights and a distance sensor above the door.",
  },
};

function AdventureCard({ a }: { a: Adventure }) {
  const [on, setOn] = useState(false);
  const art = ADVENTURE_IMAGES[a.id];
  return (
    <li className={`mh-adv-card ${on ? "is-on" : ""}`}>
      {art ? (
        <div className="mh-adv-img">
          <Image src={art.rest} alt={art.alt} width={480} height={360} sizes="226px" className="mh-adv-img-rest" />
          <Image src={art.on} alt="" aria-hidden="true" width={480} height={360} sizes="226px" className="mh-adv-img-on" />
        </div>
      ) : (
        <AdventureArt id={a.id} />
      )}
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
