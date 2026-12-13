/**
 * Ink-and-wash spot scenes (A-03-01, 04, 05, 06, 07, 08), drawn in code to the
 * locked A-03 direction: one hand-inked line in --ink, flat washes in page
 * tokens offset a few units from the line like a misregistered print, no
 * gradients, no text, no people. Being inline SVG they follow the palette.
 *
 * Layers (<g className="ink-l ink-l-NAME">) are animated by CSS only for the
 * scene being looked at (see mentis-home.css). With reduced motion nothing
 * moves and every scene is complete without its layers.
 *
 * These are code-drawn stand-ins: commissioned art can replace any scene by
 * adding it to lib/mentis-home/spot.ts.
 */
import type { Situation } from "@/lib/mentis-home/content";

const L = { stroke: "var(--ink)", strokeWidth: 3.2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" } as const;
const WASH = "translate(5 4)";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" focusable="false" className="mh-ink">
      {children}
    </svg>
  );
}

function Meeting() {
  return (
    <Frame>
      <g transform={WASH}>
        <rect x="70" y="90" width="220" height="150" rx="10" fill="var(--white)" />
        <rect x="84" y="104" width="94" height="58" rx="6" fill="var(--mint)" />
        <rect x="186" y="104" width="94" height="58" rx="6" fill="var(--butter)" />
        <rect x="84" y="170" width="94" height="58" rx="6" fill="var(--lilac)" />
        <rect x="186" y="170" width="94" height="58" rx="6" fill="var(--teal)" opacity=".55" />
        <circle cx="330" cy="120" r="34" fill="var(--butter)" />
        <rect x="250" y="270" width="100" height="70" rx="6" fill="var(--white)" />
        <path d="M40 252 H320 L300 270 H60 Z" fill="var(--paper-2)" />
      </g>
      <rect x="70" y="90" width="220" height="150" rx="10" {...L} />
      <rect x="84" y="104" width="94" height="58" rx="6" {...L} strokeWidth="2.4" />
      <rect x="186" y="104" width="94" height="58" rx="6" {...L} strokeWidth="2.4" />
      <rect x="84" y="170" width="94" height="58" rx="6" {...L} strokeWidth="2.4" />
      <rect x="186" y="170" width="94" height="58" rx="6" {...L} strokeWidth="2.4" />
      <path d="M40 252 H320 L300 270 H60 Z" {...L} />
      <circle cx="330" cy="120" r="34" {...L} />
      <circle cx="330" cy="120" r="3" fill="var(--ink)" />
      <rect x="250" y="270" width="100" height="70" rx="6" {...L} />
      <path d="M264 290 h70 M264 306 h54 M264 322 h62" {...L} strokeWidth="2.2" />
      <path d="M254 270 v-8 M270 270 v-8 M286 270 v-8" {...L} strokeWidth="2.2" />
      <rect className="ink-l ink-l-tile" x="186" y="170" width="94" height="58" rx="6" fill="var(--amber)" />
      <path className="ink-l ink-l-hand" d="M330 120 V96" {...L} stroke="var(--violet)" strokeWidth="4" />
    </Frame>
  );
}

function Out() {
  return (
    <Frame>
      <g transform={WASH} opacity=".7">
        <rect x="120" y="60" width="160" height="270" rx="10" fill="var(--paper-2)" />
        <circle cx="318" cy="170" r="22" fill="var(--butter)" />
      </g>
      <rect x="120" y="60" width="160" height="270" rx="10" {...L} strokeDasharray="12 12" />
      <circle cx="252" cy="200" r="7" {...L} />
      <path d="M150 110 h100 M150 140 h100" {...L} strokeWidth="2.4" strokeDasharray="4 12" />
      <path d="M318 140 v14" {...L} />
      <circle cx="318" cy="168" r="11" {...L} />
      <path d="M318 179 v34 M318 196 h11 M318 208 h8" {...L} />
      <path d="M90 330 H310" {...L} />
      <path d="M150 360 h100" {...L} strokeWidth="2.2" strokeDasharray="3 10" />
    </Frame>
  );
}

function Screen() {
  return (
    <Frame>
      <g transform={WASH}>
        <rect x="50" y="130" width="110" height="190" rx="16" fill="var(--paper-2)" />
        <rect x="215" y="250" width="110" height="60" rx="6" fill="var(--coral)" />
        <rect x="235" y="190" width="110" height="60" rx="6" fill="var(--amber)" />
        <rect x="215" y="130" width="110" height="60" rx="6" fill="var(--teal)" opacity=".7" />
      </g>
      <rect x="50" y="130" width="110" height="190" rx="16" {...L} />
      <circle cx="82" cy="162" r="9" {...L} strokeWidth="2.4" />
      <path d="M80 230 h50 M80 252 h34" {...L} strokeWidth="2.2" strokeDasharray="2 9" />
      <path d="M176 225 H206" {...L} stroke="var(--violet)" strokeWidth="4" />
      <path d="M196 213 l12 12 -12 12" {...L} stroke="var(--violet)" strokeWidth="4" />
      <path d="M30 322 H370" {...L} />
      <g className="ink-l ink-l-brick1">
        <rect x="215" y="250" width="110" height="60" rx="6" {...L} fill="var(--coral)" />
        <path d="M240 250 v-8 h14 v8 M286 250 v-8 h14 v8" {...L} />
      </g>
      <g className="ink-l ink-l-brick2">
        <rect x="235" y="190" width="110" height="60" rx="6" {...L} fill="var(--amber)" />
        <path d="M260 190 v-8 h14 v8 M306 190 v-8 h14 v8" {...L} />
      </g>
      <g className="ink-l ink-l-brick3">
        <rect x="215" y="130" width="110" height="60" rx="6" {...L} fill="var(--teal)" />
        <path d="M240 130 v-8 h14 v8 M286 130 v-8 h14 v8" {...L} />
      </g>
    </Frame>
  );
}

function Project() {
  return (
    <Frame>
      <g transform={WASH}>
        <rect x="60" y="60" width="270" height="200" rx="8" fill="var(--white)" />
        <rect x="290" y="250" width="60" height="60" rx="4" fill="var(--butter)" />
        <rect x="60" y="300" width="64" height="20" rx="10" fill="var(--violet-l)" />
      </g>
      <rect x="60" y="60" width="270" height="200" rx="8" {...L} />
      <circle cx="105" cy="105" r="20" {...L} />
      <path d="M150 95 h140 M150 118 h100" {...L} strokeWidth="2.4" />
      <path
        className="ink-l ink-l-sketch"
        pathLength={1}
        d="M92 224 q36 -90 74 -26 t74 -28 t64 38"
        {...L}
        stroke="var(--violet)"
        strokeWidth="4"
      />
      <rect x="290" y="250" width="60" height="60" rx="4" {...L} />
      <path d="M302 274 h36 M302 290 h24" {...L} strokeWidth="2.2" />
      <path d="M130 330 L330 300 L338 316 L136 346 Z" {...L} />
      <rect x="60" y="300" width="64" height="20" rx="10" {...L} />
      <path d="M140 282 l-4 -22 M92 250" {...L} />
    </Frame>
  );
}

function Chapter() {
  return (
    <Frame>
      <g transform={WASH}>
        <path d="M200 100 q-80 -26 -150 0 v200 q70 -26 150 0 z" fill="var(--white)" />
        <path d="M200 100 q80 -26 150 0 v200 q-70 -26 -150 0 z" fill="var(--card)" />
        <rect x="300" y="320" width="70" height="26" rx="13" fill="var(--amber)" />
      </g>
      <path d="M200 100 q-80 -26 -150 0 v200 q70 -26 150 0 z" {...L} />
      <path d="M200 100 q80 -26 150 0 v200 q-70 -26 -150 0 z" {...L} />
      <path d="M200 100 V300" {...L} strokeWidth="2.4" />
      <path d="M72 140 h100 M72 170 h100 M72 200 h86 M72 230 h100 M232 140 h100 M232 170 h100 M232 230 h100 M232 260 h70" {...L} strokeWidth="2.4" />
      <rect className="ink-l ink-l-highlight" x="228" y="188" width="108" height="22" rx="4" fill="var(--amber)" opacity=".75" />
      <path d="M232 200 h100" {...L} strokeWidth="2.4" />
      <rect x="300" y="320" width="70" height="26" rx="13" {...L} />
      <path d="M318 320 v26" {...L} strokeWidth="2.2" />
    </Frame>
  );
}

function Bored() {
  return (
    <Frame>
      <g transform={WASH}>
        <path d="M170 56 a62 62 0 1 1 -0.01 0 c-22 28 -10 54 -10 80 h40 c0 -26 12 -52 -10 -80 z" fill="var(--butter)" />
        <circle cx="290" cy="270" r="38" fill="var(--lilac)" />
        <path d="M60 300 l70 -34 -14 44 z" fill="var(--mint)" />
      </g>
      <circle className="ink-l ink-l-bulb" cx="168" cy="118" r="78" fill="var(--amber)" opacity="0" />
      <path d="M170 56 a62 62 0 1 1 -0.01 0 c-22 28 -10 54 -10 80 h40 c0 -26 12 -52 -10 -80 z" {...L} />
      <path d="M156 160 h28 M160 176 h20 M164 192 h12" {...L} />
      <path d="M150 112 q10 -16 24 0 t24 0" {...L} strokeWidth="2.4" />
      <g className="ink-l ink-l-gear">
        <circle cx="285" cy="265" r="36" {...L} fill="none" />
        <circle cx="285" cy="265" r="12" {...L} />
        <path d="M285 217 v12 M285 301 v12 M237 265 h12 M321 265 h12 M251 231 l9 9 M310 290 l9 9 M319 231 l-9 9 M260 290 l-9 9" {...L} />
      </g>
      <path d="M60 300 l70 -34 -14 44 z M130 266 l-14 44 -22 -12" {...L} />
    </Frame>
  );
}

function Focus() {
  return (
    <Frame>
      <g transform={WASH}>
        <rect x="60" y="230" width="250" height="100" rx="8" fill="var(--white)" />
        <path d="M290 78 l62 22 -18 32 z" fill="var(--amber)" />
        <rect x="60" y="340" width="60" height="18" rx="9" fill="var(--violet-l)" />
      </g>
      <circle className="ink-l ink-l-glow" cx="326" cy="118" r="70" fill="var(--butter)" opacity="0" />
      <rect x="60" y="230" width="250" height="100" rx="8" {...L} />
      <path d="M84 256 h140 M84 276 h180 M84 296 h96" {...L} strokeWidth="2.4" />
      <path d="M250 230 V150 L316 112" {...L} />
      <path d="M290 78 l62 22 -18 32 z" {...L} />
      <circle cx="250" cy="150" r="6" {...L} strokeWidth="2.4" />
      <path d="M30 332 H370" {...L} />
      <path d="M330 300 l34 -34 14 14 -34 34 -18 4 z" {...L} />
      <rect x="60" y="340" width="60" height="18" rx="9" {...L} />
    </Frame>
  );
}

function MeTime() {
  return (
    <Frame>
      <g transform={WASH}>
        <path d="M46 250 q70 -44 140 -8 l-8 76 q-62 -34 -140 6 z" fill="var(--card)" />
        <path d="M232 168 h104 v50 a52 44 0 0 1 -104 0 z" fill="var(--teal)" />
        <ellipse cx="284" cy="278" rx="84" ry="16" fill="var(--butter)" />
        <path d="M70 160 h50 l-8 52 h-34 z" fill="var(--lilac)" />
        <path d="M88 140 q-34 -10 -26 -44 q30 4 26 44 M92 138 q10 -42 46 -34 q-6 34 -46 34" fill="var(--mint)" />
        <circle cx="100" cy="346" r="26" fill="var(--white)" opacity=".8" />
      </g>
      <path d="M46 250 q70 -44 140 -8 l-8 76 q-62 -34 -140 6 z" {...L} />
      <path d="M72 258 q50 -20 96 -4 M70 278 q50 -18 100 -2 M68 298 q50 -16 96 -2" {...L} strokeWidth="2.2" />
      <path d="M128 288 v34 l9 -8 9 8 v-30" {...L} stroke="var(--violet)" strokeWidth="3.6" />
      <path d="M232 168 h104 v50 a52 44 0 0 1 -104 0 z" {...L} />
      <ellipse cx="284" cy="168" rx="52" ry="12" {...L} />
      <path d="M336 184 q34 0 34 28 q0 28 -34 28" {...L} />
      <ellipse cx="284" cy="278" rx="84" ry="16" {...L} />
      <path d="M70 160 h50 l-8 52 h-34 z" {...L} />
      <path d="M74 176 q8 -8 16 0 t16 0 t8 0" {...L} stroke="var(--violet)" strokeWidth="3" />
      <path d="M88 160 V130 M88 140 q-34 -10 -26 -44 q30 4 26 44 M92 138 q10 -42 46 -34 q-6 34 -46 34" {...L} />
      <circle cx="72" cy="346" r="22" {...L} />
      <circle cx="128" cy="346" r="22" {...L} />
      <path d="M94 344 h12 M50 340 l-16 -8 M150 340 l16 -8" {...L} strokeWidth="2.6" />
      <path className="ink-l ink-l-steam1" d="M264 150 q-14 -18 0 -34 q14 -16 0 -34" {...L} stroke="var(--ink-2)" strokeWidth="3" opacity="0" />
      <path className="ink-l ink-l-steam2" d="M298 150 q-14 -18 0 -34 q14 -16 0 -34" {...L} stroke="var(--ink-2)" strokeWidth="3" opacity="0" />
    </Frame>
  );
}

const SCENES: Record<Situation["scene"], () => React.JSX.Element> = {
  meeting: Meeting,
  focus: Focus,
  "me-time": MeTime,
  out: Out,
  screen: Screen,
  project: Project,
  chapter: Chapter,
  bored: Bored,
};

export function InkScene({ scene }: { scene: Situation["scene"] }) {
  const C = SCENES[scene];
  return <C />;
}
