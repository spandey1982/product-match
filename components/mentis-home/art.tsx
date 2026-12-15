/**
 * Hand-drawn style SVG illustrations for the Mentis-at-home page.
 * Pure SVG + CSS classes (animations live in mentis-home.css), no assets, no
 * JS. All are decorative (aria-hidden) unless a <title> is given; the meaning
 * is always carried by adjacent HTML text.
 *
 * ILLUSTRATIVE ONLY: these are stand-ins for the commissioned photography and
 * illustration listed in docs/homepage-asset-requests.md.
 */
import Image from "next/image";
import type { Situation } from "@/lib/mentis-home/content";
import { InkScene } from "./InkScenes";
import { SPOT_ART } from "@/lib/mentis-home/spot";

const INK = "var(--ink)";
const S = { stroke: INK, strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/* ---------- Hero sticker: A-02 rover notebook sketch, inlined so strokes follow --ink ---------- */
export function RoverSketch() {
  return (
    <svg viewBox="220 380 780 660" role="img" aria-label="Notebook sketch of a small wheeled rover with a controller board and sensor eyes." className="mh-sketch">
      <g fill="none" stroke="var(--ink)" strokeWidth="8.4" strokeLinecap="round" strokeLinejoin="round">

<g id="far-wheels" className="mh-sk-g"><path d="M402 653c-43-8-78 32-81 85s26 97 68 98l36-9c39-12 54-53 51-97s-30-77-74-77Z"/><path d="M389 663c-35 6-54 42-54 78s19 73 51 79"/><path d="M847 748c-33-5-60 28-61 72s22 79 56 79l30-8c32-11 46-45 43-82s-29-62-68-61Z"/></g>

<g id="chassis" className="mh-sk-g"><path d="M318 619 650 548 939 676 608 755Z"/><path d="M318 619v67l290 139 331-80v-69M608 755v70"/><path d="m338 638 252 121m39 11 289-69" strokeWidth="4.2"/><path d="M389 695v32m48-10v31m259 44 103-25"/><ellipse cx="839" cy="738" rx="20" ry="22" transform="rotate(12 839 738)"/><ellipse cx="839" cy="738" rx="10" ry="12" transform="rotate(12 839 738)"/><path d="m866 718 12-4m-9 24 13-3m-19 23 11 5" strokeWidth="4.2"/></g>

<g id="controller" className="mh-sk-g"><path d="m410 606 179-40 133 58-180 43Z M410 606v14l132 61 180-43v-14M542 667v14"/><path d="m480 609 70-16 53 24-71 17Z m0 0v12l52 25 71-17v-12"/><path d="m435 610 24-5m-9 14 23-5m-8 14 23-5m110 12 25-6m-9 15 25-6m-8 14 25-6" strokeWidth="5.6"/><path d="m617 590 29-7 25 12-29 7Z m-40 60 31-7 20 10-31 7Z"/></g>
<g id="sensor-mount" className="mh-sk-g"><path d="m699 629 70-16 68 30-71 18Z M725 631V500l48-11v135M725 500l48-11 24 11v130"/><path d="m709 469 137-30 54 26-139 32Z M709 469v80l52 27 139-33v-78M761 497v79"/><ellipse cx="795" cy="531" rx="26" ry="31" transform="rotate(12 795 531)"/><ellipse cx="795" cy="531" rx="17" ry="22" transform="rotate(12 795 531)"/><ellipse cx="862" cy="515" rx="26" ry="31" transform="rotate(12 862 515)"/><ellipse cx="862" cy="515" rx="17" ry="22" transform="rotate(12 862 515)"/><path d="m722 484 23 11m-23 14 23 11" strokeWidth="4.2"/></g>
<g id="wires" className="mh-sk-g" strokeWidth="5.6"><path d="M459 603c-33-112 40-144 73-83s-4 73 25 92M480 601c-10-76 44-109 70-61s20 63 40 73M566 597c-23-132 66-163 91-85s-14 75 32 113M596 611c-10-96 68-139 101-78s-6 57 39 88M650 610c18-55 55-56 76-52M433 613c-62-35-70-85-37-100s54 41 65 79"/></g>

<g id="near-wheels" className="mh-sk-g"><path d="M351 684c-50-8-91 42-93 105s30 112 80 115l43-10c45-14 66-66 61-119s-36-94-91-91Z"/><ellipse cx="337" cy="795" rx="65" ry="95" transform="rotate(5 337 795)"/><ellipse cx="337" cy="795" rx="43" ry="65" transform="rotate(5 337 795)"/><ellipse cx="337" cy="795" rx="12" ry="18"/><path d="m337 730 0 47m-41-5 30 17m-20 55 25-32m42 20-27-22m28-55-28 28"/><path d="M610 768c-51-7-92 44-93 109s33 116 84 118l46-11c47-15 67-69 62-124s-38-97-99-92Z"/><ellipse cx="598" cy="881" rx="68" ry="98" transform="rotate(5 598 881)"/><ellipse cx="598" cy="881" rx="45" ry="67" transform="rotate(5 598 881)"/><ellipse cx="598" cy="881" rx="13" ry="18"/><path d="M598 814v49m-43-5 31 17m-21 57 26-34m44 22-28-25m30-57-29 30"/>
<g strokeWidth="5.6"><path d="m306 708 36-10m-57 31 34-10m-48 36 29-9m-35 39 27-8m-25 39 27-8m-17 36 27-8m-9 32 28-8m-5 27 29-8m22 4 26-9m12-18 22-8m9-25 19-8m-2-27 18-7m-1-29 16-6m-5-29 14-5"/><path d="m566 791 36-10m-59 33 35-10m-49 37 30-9m-36 40 28-8m-25 40 28-8m-17 37 28-8m-9 33 29-8m-5 27 30-8m23 4 27-9m13-19 23-8m9-26 20-8m-2-28 19-7m-1-30 17-6m-5-30 15-5"/></g></g>

<g strokeWidth="3.5" opacity=".55" className="mh-sk-g"><path d="m286 609 365-81 315 141m-658 35 299 145 344-83" strokeDasharray="9 12"/><path d="m239 928 147-37m143 127 150-38m115-64 130-34"/><path d="m785 413 9-27m32 25 18-24m23 33 26-14"/></g>
</g>
    </svg>
  );
}

/* ---------- Layered spot art when delivered, else the code-drawn scene ---------- */
export function SpotScene({ scene }: { scene: Situation["scene"] }) {
  const art = SPOT_ART[scene];
  if (!art) return <InkScene scene={scene} />;
  return (
    <div className="mh-spot" aria-hidden="true">
      <Image src={art.base} alt="" width={1000} height={1000} sizes="(max-width: 900px) 280px, 360px" className="mh-spot-base" />
      {art.layers.map((l) => (
        <Image key={l.name} src={l.file} alt="" width={1000} height={1000} sizes="(max-width: 900px) 280px, 360px" className={`mh-layer mh-layer-${l.name}`} />
      ))}
    </div>
  );
}

/* ---------- Adventure demos: tap/press toggles `.is-on` on the wrapper ---------- */

// Adventures with commissioned art: a REST picture and an ACTIVE picture,
// crossfaded by the wrapper's `.is-on` (card) or by the looping `.mh-ai.is-on`
// (AI section). The rest image carries the alt text; the active image is
// decorative because the card's `.mh-demo` line announces the change in words.
// Adventures not listed here keep their code-drawn SVG. Add one at a time,
// each verified (see docs/a03-static-prompts.md).
const ADVENTURE_IMAGES: Partial<Record<AdventureId, { rest: string; on: string; alt: string }>> = {
  house: {
    rest: "/mentis/home/adventures/A-08-house-rest.webp",
    on: "/mentis/home/adventures/A-08-house-on.webp",
    alt: "Illustration of a child-built cardboard house with a violet door, a lamp on the roof, a row of lights and a distance sensor above the door.",
  },
  game: {
    rest: "/mentis/home/adventures/A-12-game-rest-v4.webp",
    on: "/mentis/home/adventures/A-12-game-on-v4.webp",
    alt: "Illustration of a small homemade reaction-timer toy made of blue craft paper, with a row of score dots, three round lights and two push buttons.",
  },
  plant: {
    rest: "/mentis/home/adventures/A-11-plant-rest.webp",
    on: "/mentis/home/adventures/A-11-plant-on.webp",
    alt: "Illustration of a potted plant with a soil sensor, wires to a small cardboard stand with three indicator lights, and a watering can beside the pot.",
  },
  vault: {
    rest: "/mentis/home/adventures/A-10-vault-rest.webp",
    on: "/mentis/home/adventures/A-10-vault-on.webp",
    alt: "Illustration of a child-built treasure chest with an amber lid, a motor lock, a four-button pad with shapes, and a card of clue shapes lying beside it.",
  },
  pet: {
    rest: "/mentis/home/adventures/A-09-pet-rest.webp",
    on: "/mentis/home/adventures/A-09-pet-on.webp",
    alt: "Illustration of a small cardboard robot pet with big round eyes, a distance sensor on its belly and one arm that can wave.",
  },
};

type AdventureId = "house" | "pet" | "vault" | "plant" | "game";

/**
 * Stop-motion wave for the AI section (A-18): four registered stills of the same robot,
 * stepped by CSS (see .mh-flip in mentis-home.css) only while the section is on screen.
 * Frame 0 is the rest picture and is the only one visible without motion.
 */
const PET_FLIP = [
  "/mentis/home/adventures/A-18-wave-0-v2.webp",
  "/mentis/home/adventures/A-18-wave-1-v2.webp",
  "/mentis/home/adventures/A-18-wave-2-v2.webp",
  "/mentis/home/adventures/A-18-wave-3-v2.webp",
] as const;

export function PetFlipbook() {
  return (
    <div className="mh-adv-img mh-flip">
      {PET_FLIP.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={i === 0 ? "Illustration of a small cardboard robot pet waving one arm, drawn as a few still frames." : ""}
          aria-hidden={i === 0 ? undefined : true}
          width={480}
          height={360}
          sizes="(max-width: 900px) 226px, 300px"
          className={`mh-flip-${i}`}
        />
      ))}
    </div>
  );
}

export function AdventureArt({ id }: { id: AdventureId }) {
  const img = ADVENTURE_IMAGES[id];
  if (img) {
    return (
      <div className={`mh-adv-img mh-adv-img-${id}`}>
        <Image src={img.rest} alt={img.alt} width={480} height={360} sizes="(max-width: 900px) 226px, 300px" className="mh-adv-img-rest" />
        <Image src={img.on} alt="" aria-hidden="true" width={480} height={360} sizes="(max-width: 900px) 226px, 300px" className="mh-adv-img-on" />
      </div>
    );
  }
  return (
    <svg viewBox="0 0 200 150" aria-hidden="true" focusable="false" className={`mh-adv mh-adv-${id}`}>
      {id === "house" && (
        <>
          <path d="M30 78 L100 26 L170 78 V130 H30 z" fill="var(--white)" {...S} />
          <circle cx="100" cy="64" r="10" fill="var(--butter)" stroke={INK} strokeWidth="2.5" className="mh-lamp" />
          <g className="mh-door"><rect x="82" y="86" width="36" height="44" rx="3" fill="var(--violet-l)" {...S} /></g>
          <rect x="82" y="86" width="36" height="44" rx="3" fill="none" stroke={INK} strokeWidth="2" opacity=".35" />
          <circle cx="180" cy="124" r="6" fill="var(--teal)" stroke={INK} strokeWidth="2" />
          <path d="M20 140 H190" {...S} fill="none" />
        </>
      )}
      {id === "pet" && (
        <>
          <rect x="62" y="56" width="76" height="62" rx="12" fill="var(--violet-l)" {...S} />
          <circle cx="84" cy="80" r="7" fill="var(--white)" stroke={INK} strokeWidth="2.5" className="mh-eye" />
          <circle cx="116" cy="80" r="7" fill="var(--white)" stroke={INK} strokeWidth="2.5" className="mh-eye" />
          <path d="M84 102 q16 8 32 0" {...S} fill="none" />
          <path d="M100 56 V38" {...S} fill="none" />
          <circle cx="100" cy="34" r="5" fill="var(--coral)" stroke={INK} strokeWidth="2.5" />
          <g className="mh-wave"><path d="M138 90 L168 96" {...S} fill="none" /></g>
          <path d="M62 94 L38 108" {...S} fill="none" />
          <path d="M80 118 v14 M120 118 v14" {...S} fill="none" />
        </>
      )}
      {id === "vault" && (
        <>
          <rect x="40" y="64" width="120" height="66" rx="6" fill="#e7c9a0" {...S} />
          <g className="mh-lid"><path d="M40 64 q60 -34 120 0 z" fill="var(--amber)" {...S} /></g>
          <rect x="88" y="84" width="24" height="24" rx="4" fill="var(--white)" {...S} />
          <circle cx="100" cy="96" r="4" fill={INK} className="mh-keyhole" />
          <path d="M70 118 l6 6 -6 6 M130 118 l-6 6 6 6" stroke={INK} strokeWidth="2" opacity=".0" />
          <g className="mh-gems" opacity="0"><path d="M84 54 l6 -10 6 10 z M104 52 l6 -12 6 12 z" fill="var(--coral)" stroke={INK} strokeWidth="2" /></g>
        </>
      )}
      {id === "plant" && (
        <>
          <path d="M70 110 h60 l-6 24 h-48 z" fill="var(--coral)" {...S} />
          <path d="M100 110 V64 M100 84 q-26 -4 -26 -28 q24 2 26 28 M100 76 q24 -4 24 -26 q-22 2 -24 26" fill="#8fd6b4" {...S} />
          <rect x="146" y="64" width="34" height="46" rx="6" fill="var(--white)" {...S} />
          <circle cx="163" cy="87" r="10" className="mh-ind" stroke={INK} strokeWidth="2.5" />
          <path d="M146 96 h-20" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 6" />
        </>
      )}
      {id === "game" && (
        <>
          <rect x="30" y="50" width="140" height="70" rx="12" fill="var(--white)" {...S} />
          <circle cx="62" cy="85" r="10" fill="var(--coral)" {...S} className="mh-btn" />
          <circle cx="90" cy="76" r="6" className="mh-led l1" stroke={INK} strokeWidth="2" />
          <circle cx="110" cy="76" r="6" className="mh-led l2" stroke={INK} strokeWidth="2" />
          <circle cx="130" cy="76" r="6" className="mh-led l3" stroke={INK} strokeWidth="2" />
          <path d="M84 98 h56" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M60 130 v10 M140 130 v10" {...S} fill="none" />
        </>
      )}
    </svg>
  );
}

/* ---------- Reusable kit: five shared components, five assembled builds ---------- */
export type KitBuild = "house" | "pet" | "vault" | "plant" | "game";

// Component slots positions per build (x,y in 400x280 viewBox). Same five parts every time.
export const KIT_LAYOUT: Record<KitBuild, Record<"controller" | "sensor" | "motor" | "buttons" | "lights", [number, number, number]>> = {
  house: { controller: [200, 150, 0], sensor: [90, 130, 0], motor: [310, 160, 0], buttons: [150, 220, 0], lights: [220, 70, 0] },
  pet: { controller: [200, 140, 0], sensor: [200, 70, 0], motor: [120, 150, 0], buttons: [280, 190, 0], lights: [160, 100, 0] },
  vault: { controller: [140, 150, 0], sensor: [260, 90, 0], motor: [260, 170, 0], buttons: [200, 220, 0], lights: [120, 80, 0] },
  plant: { controller: [270, 160, 0], sensor: [120, 190, 0], motor: [330, 90, 0], buttons: [330, 220, 0], lights: [170, 90, 0] },
  game: { controller: [200, 130, 0], sensor: [90, 90, 0], motor: [320, 90, 0], buttons: [140, 200, 0], lights: [260, 200, 0] },
};

export function KitPart({ kind }: { kind: "controller" | "sensor" | "motor" | "buttons" | "lights" }) {
  switch (kind) {
    case "controller":
      return (<><rect x="-34" y="-22" width="68" height="44" rx="6" fill="var(--violet)" {...S} /><path d="M-20 -8 h16 M-20 4 h28" stroke="var(--white)" strokeWidth="2.5" strokeLinecap="round" /></>);
    case "sensor":
      return (<><circle r="20" fill="var(--mint)" {...S} /><circle r="7" fill={INK} /></>);
    case "motor":
      return (<><rect x="-26" y="-18" width="52" height="36" rx="8" fill="var(--amber)" {...S} /><circle cx="26" cy="0" r="8" fill="var(--white)" {...S} /></>);
    case "buttons":
      return (<><circle cx="-14" r="10" fill="var(--coral)" {...S} /><circle cx="14" r="10" fill="var(--teal)" {...S} /></>);
    case "lights":
      return (<><circle cx="-14" r="8" fill="var(--butter)" {...S} /><circle cx="2" r="8" fill="var(--butter)" {...S} /><circle cx="18" r="8" fill="var(--butter)" {...S} /></>);
  }
}

/* ---------- Journey: path with a travelling dot ---------- */
export function JourneyPath() {
  return (
    <svg viewBox="0 0 1000 120" aria-hidden="true" focusable="false" className="mh-journey-svg" preserveAspectRatio="none">
      <path d="M20 70 C 160 10, 220 110, 340 60 S 520 10, 640 62 S 840 110, 980 50" fill="none" stroke="var(--violet)" strokeWidth="3" strokeLinecap="round" strokeDasharray="3 10" className="mh-dash" />
    </svg>
  );
}

/* ---------- Small icon glyphs for journey steps ---------- */
export function StepGlyph({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true" focusable="false" className={`mh-glyph mh-glyph-${id}`}>
      {id === "choose" && (
        <>
          <rect x="12" y="10" width="38" height="58" rx="6" fill="var(--white)" {...S} />
          <path d="M20 26 h22 M20 38 h22" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M50 54 l10 10 M58 44 a10 10 0 1 1 -0.01 0" stroke={INK} strokeWidth="3" strokeLinecap="round" fill="var(--butter)" />
        </>
      )}
      {id === "book" && (
        <>
          <rect x="14" y="12" width="52" height="54" rx="8" fill="var(--white)" {...S} />
          <path d="M14 28 H66 M28 8 V18 M52 8 V18" {...S} fill="none" />
          <path d="M28 46 l8 8 16 -16" stroke="var(--teal)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" className="mh-tick" />
        </>
      )}
      {id === "create" && (
        <>
          <rect x="10" y="38" width="60" height="30" rx="6" fill="var(--violet-l)" {...S} />
          <path d="M10 38 L24 18 H56 L70 38" fill="var(--white)" {...S} className="mh-lidflip" />
          <circle cx="40" cy="52" r="6" fill="var(--butter)" stroke={INK} strokeWidth="2.5" />
        </>
      )}
      {id === "return" && (
        <>
          <rect x="12" y="30" width="56" height="36" rx="6" fill="var(--violet-l)" {...S} />
          <path d="M12 44 H68" {...S} fill="none" />
          <path d="M40 8 v14 M32 16 l8 8 8 -8" {...S} fill="none" />
        </>
      )}
    </svg>
  );
}
