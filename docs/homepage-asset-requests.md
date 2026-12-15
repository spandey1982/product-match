# Mentis-at-home homepage: external asset requests

Page: `/mentis/home` (`app/mentis/home/`). Everything on the page currently ships with code-drawn SVG stand-ins
(`components/mentis-home/art.tsx`) so nothing is blocked. These are the assets that would replace or enrich them.

**Totals: 24 asset requests (about 70 individual files). Minimum launch set: 13 essential requests. Recommended: 8. Optional: 3.**

## Delivered so far

- **A-01** (hero photo): received, shipped as `public/mentis/home/A-01-hero.webp` (1586x992, ~110 KB). Used in the hero. Missing from the brief: a taller/4:5 master for phones (the page currently crops this one with `object-position`).
- **A-02** (rover sketch SVG): received, shipped as `public/mentis/home/A-02-rover-sketch.svg` and inlined in `components/mentis-home/art.tsx` (`RoverSketch`) so its strokes follow `--ink`. Used as the "first, the sketch" sticker on the hero photo; its parts fade in one group at a time.

## Style bible: updates from A-01 (these supersede the lines below where they differ)

- **Guide uniform (SUPERSEDED 2026-12-11):** now a Soft Peach polo, #F2AC94, with the real Mentis logo in Dark Ink #1E1A33 (see docs/a03-static-prompts.md). Previously: deep teal polo (approx. #0b4a47) with a yellow gear-style logo. No lanyard shown.
- **Kit case:** lavender-purple translucent-style tub with white latches and black foam compartments (approx. #b08ae8), not the earlier matte violet case.
- **Rover:** purple body (approx. #9548bc) with yellow wheels and a purple sensor head with two round "eyes", one red LED.
- **Child:** mustard tee (approx. #e8a825). **Light:** warm afternoon, window on the left; wood table; green plants.
- Palette impact: yellow (#f2c230) and deep teal (#0b4a47) now appear in the brand imagery, so they are candidates for the emphasis/accent roles. The illustrations on the page still use the earlier violet guide/rover and will be re-coloured once the palette is chosen.

## A-03-03 delivered (v2): accepted with caveats

Live as `public/mentis/home/spot/A-03-03-base-v2.webp` (resized from 1254 to 900 px, 114 KB; it was 497 KB). Passes: transparent edges clean (0.5% near-white fringe), navy ink line, violet accents (tape, bookmark, pot band), paper grain, and the torn-paper scrap + washi tape suit the notebook world.
Caveats: (1) steam is baked into the base, so there is no animated steam yet; request a steam-free base plus isolated steam layers from the same generation; (2) 114 KB exceeds the 40 KB budget because of the grain, acceptable for one hero-adjacent image but not for all eight; (3) its richer look makes the other seven code-drawn scenes look flat beside it, so generate the remaining seven in this same style (torn scrap + tape on each, one violet accent). The torn-scrap and tape motif is now part of the direction. Next/Image caches by URL: when replacing a delivered file, change its filename (v3, v4) or the old version keeps showing.

## A-03-01, 02, 04–08 delivered (2026-12-09): interim static set, live
Delivered as one collage PNG with real transparency (Downloads, 1536x1024); sliced by script into `public/mentis/home/spot/A-03-0N-base.webp` (900x900, ~75 KB each, art at 85% width). All eight scenes now static (`layers: []`). Interim assets: consistent torn-scrap + tape style, one violet accent each; known nits accepted by the owner: scraps are less torn-varied than asked, A-03-05 bricks look LEGO-like, A-03-02 shows a lit lamp without glow. Visual design will evolve; not refining.

## A-03-03 steam delivery (base-v3 + steam-1/2): REJECTED in-page, v2 stays live
Reviewed in the live page (2026-12-09). Wired temporarily, then reverted. Findings: (1) **steam is misplaced**: both wisps sit left of the cup, rising from the plant pot/book, not from the cup rim (canvas x ≈ 40%, cup rim ≈ 62%); (2) wisps are very thin and pale, barely visible at ~370 px display size; (3) base-v3 is a regenerated interpretation, not a pixel-identical edit (faint ghost loops behind the plant stems, small light-blue fragment, slight ink smudge near the tea rim) and differs from accepted v2. 74 KB base is within budget. Files kept in `spot/` (`A-03-03-base-v3`, `steam-1`, `steam-2`) for reference. Re-request: steam-free base made by editing v2 only, and two wisps starting at the cup rim (centre ≈ 62% x, 58% y of the canvas), slightly thicker and darker. Timing/CSS (7 s, staggered 3.5 s, translateY 5%→-12%, opacity peak .85) is ready in `mentis-home.css`.

## A-03 direction (locked 2026-12-08): ink-and-wash notebook spot illustrations

Decision after reviewing A-03-03 in the live page. Applies to all eight situation illustrations; supersedes the flat 3px-outline note in the shared style bible for these assets only.

**Rules**
- One hand-inked line in exactly #1E1A33, slightly uneven, medium weight (about 3px at 360px display).
- Flat or lightly textured watercolour-style fills, offset slightly from the line like a print. Faint paper grain only.
- No gradients, no glossy highlights, no glow, no baked ground shadow (shadows are CSS), no text, no people, no steam/motion baked into the base.
- Palette: cream, teal, mustard yellow, orange, leaf green, violet, coral, navy ink. Violet must appear in every scene as a small accent (it is the brand primary).
- Canvas 1000x1000, transparent, subject centred with about 12% margin.
- Integration (done in CSS, not in the art): slight tilt, paper-scrap backing and the page's offset shadow.

**Delivery per scene:** `A-03-0N-base.webp` (alpha, <= 40 KB) plus animated layers `A-03-0N-<layer>.webp` (alpha, <= 15 KB each, same 1000x1000 canvas so they stack exactly). Line-only motion (the project sketch) may be SVG. No GIF/animated WebP: they cannot be paused for reduced motion and have coarse transparency.

**Shared prompt preamble (paste first):** "Editorial spot illustration on a transparent background. Hand-inked outline in a single dark navy (#1E1A33), slightly uneven line. Flat watercolour-style fills offset slightly from the line, faint paper grain. Palette: cream, teal, mustard yellow, orange, leaf green, violet, coral only. No gradients, no glossy highlights, no ground shadow, no text, no people. 1000x1000, subject centred with margin."

| ID | Scene | Subject line | Animated layers (own transparent files) | Motion (CSS) |
|---|---|---|---|---|
| A-03-01 | Meeting | Laptop showing four video tiles, a notepad, a small violet clock | tile-glow, clock-hand | one tile softly pulses, clock hand ticks slowly |
| A-03-02 | Focus | Desk lamp over papers and a pencil, one finished page | lamp-glow | glow breathes (opacity 0.6-1 over 6 s) |
| A-03-03 | Me-time | Open book with a violet bookmark, teal cup on a yellow saucer, round glasses, small potted plant with a violet band (no steam in base) | steam-1, steam-2 | two wisps drift up and fade, 6-8 s, low opacity, only while on screen |
| A-03-04 | Step out (planned) | Front door drawn as a dashed outline with a hook and keys, calm and unfinished | none | static (service is only planned) |
| A-03-05 | Screens to building | Phone lying face-down beside a small stack of colourful bricks | brick-1…brick-3 | bricks drop in one after another |
| A-03-06 | School project | Poster board with a sketch, a pencil, sticky notes, a glue stick | sketch-line (SVG) | the sketch line draws in once |
| A-03-07 | Chapter | Open textbook with one line left un-highlighted, a highlighter pen | highlight | a mustard highlight sweeps across one line once |
| A-03-08 | Bored | Lightbulb sketched in navy with a half-built gear and a paper plane | bulb-glow, gear | bulb switches on (opacity), gear turns slowly |

**A-03-03 prompt (final):** preamble + "An open book with a violet bookmark, a teal cup of tea on a yellow saucer, round glasses resting beside the book, and a small potted plant with a violet band. No steam in this layer."
**A-03-03 steam layers:** "Two separate thin soft wisps of steam in pale warm grey with a hand-inked feel, transparent background, 1000x1000, positioned exactly above the cup in the base image."

**Review checklist before accepting each asset:** line is #1E1A33; no baked shadow; no gloss; violet accent present; transparent edges clean on both the cream card and `--paper`; layers align pixel-for-pixel with the base.

**Scaffold (built):** `lib/mentis-home/spot.ts` lists which scenes use layered art; `SpotScene` in `components/mentis-home/art.tsx` renders base + layers; CSS in `app/mentis/home/mentis-home.css` (`.mh-spot`, `.mh-layer-*`) animates them only for the scene in view and hides the layers under reduced motion. Currently wired with **placeholders** for A-03-02 (lamp-glow) and A-03-03 (steam-1/2) in `public/mentis/home/spot/`. To ship a real scene: drop `A-03-0N-base.webp` and its layers under the same names, or add a new entry in `spot.ts` plus a keyframe for any new layer name. Scenes without an entry keep the code-drawn SVG.

**Implementation note:** raster art cannot follow palette-token changes, so the palette must be locked before the A-03 set is generated. Mobile uses the same files (stage hidden, each scenario carries its own picture at max-width 280px).

## Shared style bible (applies to every asset)

- **Look:** warm, slightly textured paper world ("Inventor's Notebook"). Ink-dark outlines (#1E1A33, ~3px at 1x, consistent weight), flat fills, no gradients, no glossy 3D.
- **Palette:** paper #F7F1E3, ink #1E1A33, Mentis violet #5A40EE / #A78BFA, amber #F4A52C, coral #EE6A55, teal #1FAE9C, butter #FDE7A1.
- **Perspective & light:** three-quarter front view, camera at table height, soft daylight from the left (window), same in every scene.
- **Guide:** adult, violet crew-neck tee (#5A40EE) with a white lanyard and round white badge (no text/logo until the Mentis mark is final), dark trousers. Same person-type, clothing and kit bag in every image. Faces natural, not stock-smile.
- **Kit:** matte violet (#A78BFA) reusable case with a white latch; five parts always the same shapes: controller (rounded rectangle, violet), sensor (round, teal), motor (amber block), buttons (coral + teal), light strip (butter bulbs).
- **Photography rule:** real people only if they are Mentis staff/models with releases. Do not use AI-generated people presented as employees. Child faces: obtain guardian consent; prefer hands, backs of heads and over-the-shoulder framing.
- **Delivery:** WebP (photos), SVG (illustration), PNG-24 with alpha (transparent objects), WebM/MP4 (loops, no audio, <= 6 s, seamless). Provide 1x and 2x.
- **Mobile crop-safe rule:** keep the subject inside the central 70% width and 80% height so a 4:5 crop works from every 16:10 master.

## Asset list

Columns: ID | section | purpose | ratio / px | format | transparency | must match | max size | priority.

| ID | Section | Purpose | Ratio / px | Format | Alpha | Must match | Max | Priority |
|---|---|---|---|---|---|---|---|---|
| A-01 (delivered) | Hero | In-home scene: child + guide building a rover, parent working nearby | 16:10 / 1920x1200 | WebP + 4:5 crop 1200x1500 | no | style bible | 180 KB | Essential |
| A-02 (delivered) | Hero | Sketch-to-real overlay (rover sketch on paper, line art only) | 1:1 / 1200 | SVG | yes | A-01 rover | 40 KB | Recommended |
| A-03 | Situations | Eight spot illustrations (A-03-01…08), ink-and-wash style, as a static base + separate animated layers (see "A-03 direction") | 1:1 / 1000x1000 each | WebP alpha (base) + WebP alpha layers; SVG where line-only | yes | locked A-03 direction | base 40 KB, layer 15 KB | Essential (8 scenes) |
| A-04 | Situations | Parent+child "moment" photo for scenario 1 (meeting) | 4:5 / 1200x1500 | WebP | no | A-01 | 140 KB | Recommended |
| A-05 | Solution / How | Guide arriving at a front door with kit bag | 3:2 / 1500x1000 | WebP | no | guide in A-01 | 140 KB | Essential |
| A-06 | How | Kit states: closed, open, working invention, repacked (4 files, identical camera/proportions) | 1:1 / 1000 | PNG alpha x4 | yes | kit spec | 120 KB each | Essential |
| A-07 | Services | Four mode illustrations (kit alone, guide+child, book+pencil, dashed house = planned) | 4:3 / 800 | SVG x4 | yes | stroke weight | 20 KB each | Recommended |
| A-08 | Adventures | Smart-house layers: house shell, door closed, door open, lamp off, lamp on (transparent, same perspective) | 4:3 / 1200x900 | PNG alpha x5 | yes | kit spec | 100 KB each | Essential |
| A-09 | Adventures | Robot pet layers: body, arm lowered, arm raised, eyes open, eyes closed | 1:1 / 1000 | PNG alpha x5 | yes | kit spec | 100 KB each | Essential |
| A-10 | Adventures | Treasure vault: lid closed, lid open, gems | 4:3 / 1200x900 | PNG alpha x3 | yes | kit spec | 100 KB each | Recommended |
| A-11 | Adventures | Plant companion: plant+pot, sensor, indicator green/amber | 1:1 / 1000 | PNG alpha x4 | yes | kit spec | 80 KB each | Recommended |
| A-12 | Adventures | Challenge machine: console, LEDs off, LEDs lit | 4:3 / 1200x900 | PNG alpha x3 | yes | kit spec | 100 KB each | Recommended |
| A-13 | Time | Clock face + hand, separate layers | 1:1 / 800 | SVG | yes | palette | 15 KB | Optional |
| A-14 | Kit | Five transparent component images (controller, sensor, motor, buttons, lights) isolated, shared lighting | 1:1 / 800 each | PNG alpha x5 | yes | kit spec | 60 KB each | Essential |
| A-15 | Kit | Fully assembled silhouette reference for each of the 5 inventions | 4:3 / 1200x900 | PNG alpha x5 | yes | A-14 | 100 KB each | Essential |
| A-16 | Try-before-buy | Retail take-home box, closed, 3/4 view | 1:1 / 1000 | PNG alpha | yes | kit spec (different colour #FFFFFF + violet band) | 90 KB | Essential |
| A-17 | Learning | Hands-at-work desk photo (sketching, wiring, testing), wide with margin space for handwritten notes | 3:2 / 1800x1200 | WebP | no | A-01 lighting | 160 KB | Essential |
| A-18 | AI | Robot pet on a table, arm raised mid-wave, 2 s seamless loop (+ poster) | 1:1 / 900 | WebM + MP4 + WebP poster | no | A-09 | 400 KB | Recommended |
| A-19 | AI | Child's hand pointing at robot; guide's laptop edge visible (no readable text) | 4:5 / 1200x1500 | WebP | no | A-01 | 140 KB | Optional |
| A-20 | Trust | Illustrative guide silhouette (no face) for "profile coming" card | 4:5 / 800x1000 | SVG | yes | guide spec | 20 KB | Optional |
| A-21 | Careers | Five role pictograms matching the pathway (kit packing → mentor) | 1:1 / 400 each | SVG x5 | yes | stroke weight | 10 KB each | Recommended |
| A-22 | Final | Warm closing scene: child proudly showing a finished invention as the parent returns home | 16:10 / 1920x1200 | WebP | no | A-01 | 180 KB | Essential |
| A-23 | Meta | Open Graph card with Mentis mark and the hero line | 1.91:1 / 1200x630 | PNG | no | brand | 200 KB | Essential |
| A-24 | Brand | Final Mentis logo/wordmark SVG for kids-at-home context (current icon is the shared violet sparkle) | n/a | SVG | yes | brand | 10 KB | Essential |

Count by priority: Essential 13 (A-01, A-03, A-05, A-06, A-08, A-09, A-14, A-15, A-16, A-17, A-22, A-23, A-24; A-03 is one request of 8 files) · Recommended 8 (A-02, A-04, A-07, A-10, A-11, A-12, A-18, A-21) · Optional 3 (A-13, A-19, A-20).

## Ready-to-copy generation prompts

Use the style bible first (paste it as the preamble), then the line below. Always generate states of one object in one session from one reference image to keep proportions identical.

- **A-01:** "Warm realistic photograph, soft daylight from a window on the left, a modern Indian apartment living room. In the foreground a child (about 9) and an adult guide in a violet crew-neck tee with a white lanyard sit at a low table assembling a small matte-violet rover with wheels and one coral LED. In the background a parent works on a laptop at a desk, relaxed and focused, not looking at the child. Three-quarter view, camera at table height, uncluttered, shallow depth of field, room to place a headline on the left third. No text, no logos."
- **A-03 (each):** see "A-03 direction" below for the shared preamble and the eight scene lines.
- **A-05:** "Photograph, early evening, an adult in a violet tee with a white lanyard stands at an apartment front door holding a matte-violet reusable kit case, smiling naturally, a child's hand visible opening the door. Soft left window light, three-quarter view. No text."
- **A-06:** "Product-style render on transparent background of a matte violet (#A78BFA) reusable activity case with white latch, [closed | open showing five coloured electronic parts in foam | open with a small working robot beside it | repacked and closed]. Three-quarter view, identical camera and scale in every state, soft shadow only."
- **A-08/A-09/A-10/A-11/A-12:** "Transparent-background flat-illustration of [model smart house | robot pet | treasure vault | plant with sensor | game console] shown in these separate states: [list states], identical perspective, proportions and lighting, dark ink outline 3px, palette per bible."
- **A-14:** "Five isolated electronic components on transparent background in one consistent flat-illustration style: violet controller board, teal round sensor, amber motor block, coral and teal pushbuttons, strip of three butter-coloured lights. Same lighting and scale, no wires."
- **A-15:** "The same five parts from A-14 arranged as a [smart house | robot pet | treasure vault | plant companion | challenge machine], transparent background, same style."
- **A-16:** "White retail box with a violet band, 3/4 view, transparent background, soft shadow, blank label area."
- **A-17:** "Overhead-angled photograph of a child's hands sketching a robot on paper beside a half-built circuit and a small rover being tested, soft daylight, wide margins left and right for handwritten annotations. No text, no faces."
- **A-18:** "Seamless 2-second loop: a small violet robot pet on a table blinks twice and waves one arm. Static camera, soft daylight, no people."
- **A-22:** "Warm photograph, a child proudly holds up a small rover they built, a parent just walking in through the front door and smiling, soft evening light, uncluttered living room, three-quarter view. No text."
- **A-23:** "1200x630 card, warm paper background, large editorial serif 'Your time back. Their time well spent.' in ink with the second line in violet, Mentis mark bottom-left."
- **A-02, A-04, A-07, A-13, A-19, A-20, A-21, A-24:** same style bible; request subject as named in the table.

## Mapping to code

Assets replace the matching components in `components/mentis-home/art.tsx`. Transparent state layers are intended for CSS state swaps (`.is-on` toggles) rather than video. Add `next/image` with explicit `width`/`height` (no layout shift); only A-01 should be `priority`.
