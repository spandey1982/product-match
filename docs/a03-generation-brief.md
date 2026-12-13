# A-03 generation brief: the remaining seven scenes + A-03-03 steam fix

Reference: the accepted A-03-03 ("A little me-time": book, teal cup, glasses, plant, torn paper scrap, purple washi tape). Always attach that image to every generation and say "match this exact style". Context and rules: `docs/homepage-asset-requests.md` (A-03 direction).

## 1. What "match A-03-03" means (the style fingerprint)

- **Line:** one hand-inked outline in dark navy (#1E1A33), medium weight, slightly uneven, rounded ends, confident and not sketchy.
- **Fills:** flat watercolour-style washes with faint paper grain, a little darker where shapes overlap; fills sit just inside or past the line like a print. No gradients, no glossy highlights, no glow.
- **Scrap:** every scene sits on its own torn-paper scrap in warm cream/sand (about #F1DFC2 to #EBD3AB) with a soft irregular edge. The scrap shape differs per scene (never a rectangle) and bleeds slightly behind the objects.
- **Tape:** one strip of washi tape in violet (#A98AD8 family) stuck on a corner of the scrap, at a slight angle, with grain. Rotate which corner per scene so the set doesn't look stamped.
- **Palette only:** cream, sand, teal (#3FA89A), mustard yellow (#F2C230), orange (#F28A1F), leaf green (#7FB43A), violet (#A98AD8), coral (#EE6A55), navy ink. Exactly one violet accent beyond the tape, as in the reference (bookmark, pot band).
- **Objects:** 3 to 5 everyday objects in a loose, slightly overlapping cluster, three-quarter view, no people, no hands, no text or numbers (screens show abstract blocks only).
- **Background:** transparent outside the scrap. No drop shadow outside the scrap (the page adds it).
- **Canvas:** 1254 x 1254 PNG or WebP with alpha, scrap bbox filling about 85% of the width, centred.
- **Mood:** calm, warm, grown-up. Not cute, not cartoony, not clip-art.

## 2. Shared prompt preamble (paste at the start of every prompt)

"Using the attached image as the exact style reference (hand-inked dark navy outline, flat watercolour washes with faint paper grain, objects resting on an irregular torn-paper scrap with one strip of violet washi tape), create a new editorial spot illustration on a transparent background. Palette: cream, sand, teal, mustard yellow, orange, leaf green, violet, coral, navy ink only. No gradients, no glossy highlights, no text or numbers, no people or hands, no shadow outside the paper scrap. Square 1254x1254, the scrap fills about 85% of the width and is centred. Subject:"

## 3. Scene prompts (append after the preamble)

| ID | Scene (page quote) | Subject line | Violet accent | Layers to deliver separately |
|---|---|---|---|---|
| A-03-01 | Meeting: "I have a meeting in 20 minutes." | "An open laptop whose screen shows four plain coloured blocks like a video call (teal, mustard, cream, violet-tinted), a small notepad with a pencil beside it, and a round teal desk clock; the clock shows no numbers." | pencil or one video block | `clock-hand` (hand alone on transparent), `tile-glow` (one screen block alone, lighter) |
| A-03-02 | Focus: "I just need an hour to focus." | "A desk lamp with an orange shade shining over a neat stack of papers, a pencil, and a small mug; one page lies finished on top (lines only, no words)." | mug | `lamp-glow` (soft warm halo only, transparent, low opacity) |
| A-03-04 | Step out (planned): "I need to step out. Who will stay with my child?" | "A front door drawn in dashed ink outline (unfinished, calm) with a brass-coloured knob, a wall hook holding a house key on a violet tag, and a doormat. Soft and pensive, nothing alarming." | key tag | none (static, service is only planned) |
| A-03-05 | Screens to building: "What can they do besides watching another screen?" | "A phone lying face-down on its back, and beside it a small stack of three chunky colourful building bricks (teal, mustard, coral) with studs." | one brick or phone case violet instead of coral | `brick-1`, `brick-2`, `brick-3` (each brick alone, same canvas and position, so they can drop in one by one); base must show the phone and scrap without bricks |
| A-03-06 | School project: "The school project is due tomorrow." | "A poster board on a small easel or propped up with a hand-drawn winding line sketch on it, a pencil, a glue stick, and a stack of three sticky notes (yellow, teal, violet), no writing." | sticky note | `sketch-line` (the winding line alone, as a navy stroke on transparent; also deliver the base without that line) |
| A-03-07 | Chapter: "They still haven't understood that chapter." | "An open textbook with lines of squiggle 'text', one line left unhighlighted, a mustard highlighter pen lying across the corner, and a violet bookmark ribbon." | bookmark | `highlight` (one mustard translucent bar alone, same canvas, sitting where it should cross the line; base without it) |
| A-03-08 | Bored: "I'm bored. What should I do?" | "A hand-inked lightbulb that is switched off (cream glass) beside a half-built brass gear and a folded paper aeroplane, and a pencil." | paper aeroplane | `bulb-glow` (warm yellow glow only, transparent, low opacity), `gear` (gear alone, centred on its own axis so it can rotate) |

## 4. A-03-03 fix: steam-free base + steam layers

Run these as edits of the accepted A-03-03 image, not as new generations.

- **Base:** "Edit this image: remove the steam above the cup completely and restore the cup's tea surface and rim exactly. Keep everything else pixel-identical (outline, colours, paper scrap, tape, glasses, plant, book, framing, canvas size)." Save as `A-03-03-base-v3.webp`.
- **Steam layers:** "Using this image's framing and canvas size, produce two separate transparent images each containing only one thin wisp of steam in warm grey with a hand-inked line, positioned exactly where the steam is in the original, nothing else." Save as `A-03-03-steam-1.webp` and `A-03-03-steam-2.webp`.

## 5. Delivery and technical requirements

- **Formats:** base = WebP with alpha; layers = WebP or PNG with alpha. Line-only layers (`sketch-line`, `clock-hand`) may be SVG. No GIF, no APNG.
- **Alignment:** all files of one scene share the exact canvas size, so layers stack with no manual offsetting. If a layer shifts, regenerate it.
- **Filenames:** `A-03-0N-base.webp`, `A-03-0N-<layer>.webp`. Use `-v2`, `-v3` suffixes on any re-delivery (Next.js caches images by file name).
- **Size:** I resize to 900 px and recompress (target about 100 KB per base, 15 KB per layer). Grain is the cost; don't add extra texture.
- **Edges:** clean alpha edge on the torn scrap, no white fringe, checked on both cream (#FFFDF7) and paper (#F7F1E3).

## 6. Review checklist (I'll run this on every delivery before it goes live)

1. Matches the A-03-03 fingerprint: line weight and colour, washes, grain, torn scrap, one violet tape strip.
2. Palette only; exactly one violet accent beyond the tape; no black fills, no neon.
3. No text, numbers, people or hands; screens and pages are abstract.
4. Sits well on the cream card (desktop) and on the paper ground (mobile); scrap edge clean.
5. Reads at 280 px wide without the caption; objects still recognisable.
6. Layers align exactly with the base and look right when animated.
7. File sizes within budget; renamed if replacing a live file.
8. Looks like one family with A-03-03 when all eight are viewed together.

## 7. Suggested order

1. A-03-03 steam fix (smallest, unblocks the first animated scene).
2. A-03-05 and A-03-06 (most motion value).
3. A-03-01, A-03-02, A-03-07, A-03-08.
4. A-03-04 last (static, planned service).

Until each arrives, the code-drawn scene in `components/mentis-home/InkScenes.tsx` stays in place.
