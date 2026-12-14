# A-03 static prompt pack (7 remaining scenes)

Decision 2026-12-09: all situation scenes are **static single images** for now (no layers, no steam, no glow). Supersedes the layers part of `a03-generation-brief.md`; its style fingerprint and review checklist still apply.

How to use: in ChatGPT, attach the accepted A-03-03 (`public/mentis/home/spot/A-03-03-base-v2.webp`), paste the PREAMBLE, then ONE scene line. One image per message. Ask for 2 options if it allows. Save as `A-03-0N-base.webp` (WebP with alpha, 1254x1254).

## PREAMBLE (paste first, every time)

Using the attached image as the exact style reference (hand-inked dark navy outline, flat watercolour washes with faint paper grain, objects resting on an irregular torn-paper scrap in warm cream/sand with one strip of violet washi tape on a corner), create a new editorial spot illustration with a transparent background. Palette only: cream, sand, teal, mustard yellow, orange, leaf green, violet, coral, navy ink. No gradients, no glossy highlights, no glow, no text or numbers, no people or hands, no shadow outside the paper scrap, no steam or motion lines. Square 1254x1254, the scrap fills about 85% of the width and is centred. Torn-scrap shape must differ from the reference, and put the tape on a different corner. Exactly one violet accent on the objects beyond the tape. Subject:

## SCENE LINES (append one)

- **A-03-01 Meeting** (violet accent: pencil): An open laptop whose screen shows four plain coloured blocks like a video call (teal, mustard, cream, violet-tinted), a small notepad with a pencil beside it, and a round teal desk clock with no numbers.
- **A-03-02 Focus** (violet accent: mug): A desk lamp with an orange shade (lamp off or lit without any glow effect) over a neat stack of papers, a pencil, and a small mug; one page lies finished on top with lines only, no words.
- **A-03-04 Step out** (violet accent: key tag): A front door drawn in dashed ink outline, calm and unfinished, with a brass-coloured knob, a wall hook holding a house key on a violet tag, and a doormat. Soft and pensive, nothing alarming.
- **A-03-05 Screens to building** (violet accent: one brick): A phone lying face-down, and beside it a small stack of three chunky building bricks (teal, mustard, violet) with studs.
- **A-03-06 School project** (violet accent: sticky note): A poster board propped up with a hand-drawn winding line sketch on it, a pencil, a glue stick, and a stack of three sticky notes (yellow, teal, violet) with no writing.
- **A-03-07 Chapter** (violet accent: bookmark ribbon): An open textbook with squiggle lines in place of text, one line already highlighted in mustard, a mustard highlighter pen lying across the corner, and a violet bookmark ribbon.
- **A-03-08 Bored** (violet accent: paper aeroplane): A hand-inked lightbulb switched off (cream glass) beside a half-built brass gear and a folded paper aeroplane, and a pencil.

## Verification (I run this on each delivery before it goes live)

Same checklist as `a03-generation-brief.md` section 6: style match with A-03-03, palette only, one violet accent, no text/people/hands, clean alpha edge on cream (#FFFDF7) and paper (#F7F1E3), readable at ~280 px, one family when viewed together, under ~120 KB after my resize to 900 px. Wiring is one line each in `lib/mentis-home/spot.ts` (`layers: []`); bump the filename (`-v2`) when replacing.

## After A-03 (next, in this order)

1. **A-04** parent+child "moment" photo (4:5, uses A-01 as reference for same look). Needs the founder's decision on how a child may be shown; use the same style rules as A-01.
2. **A-05** guide arriving at a front door with kit bag (3:2).
3. **A-17 / A-22** hands-at-work desk photo and the closing scene.
4. Illustration sets (A-06 kit states, A-07 four mode illustrations, A-21 role pictograms): ask for these in the A-03-03 ink-and-wash style too, so the page stays one family. The layered ones (A-08 to A-12, A-18) wait until the page design settles.

---

# A-04 ask: parent + child "moment" photo (same rules as A-01)

Purpose: the Situations section, scenario 1 ("I have a meeting in 20 minutes"). Shows the relief, the parent working and the child absorbed. Format: photo, 4:5, 1200x1500, WebP, about 140 KB after my resize. Attach A-01 (`public/mentis/home/A-01-hero.webp`) as the look reference.

## Rules inherited from A-01
- Same look: warm afternoon light, window on the left, wood table, green plants; same home, same child (mustard tee, about #e8a825), natural not stock-posed.
- Child shown only as in A-01: engaged in an activity, face not the focus (three-quarter back or side view, or looking down at the work). No close-up of the child's face, no school uniform, no logos or readable text.
- No guide in this shot (the point is the parent is free). No branded kit logo needed; a lavender-purple kit tub (about #b08ae8) with white latches may sit on the table, no text on it.
- Palette stays with the site: cream, wood, teal, mustard, violet accents. No neon, no filters, no heavy depth-of-field blur.
- Nothing implying booking, rapid arrival or supervision claims: this is a home moment, not a service demonstration.

## Prompt (paste with A-01 attached)
"Using the attached photo as the exact look reference (same home, warm afternoon light from a window on the left, wood table, green plants, same colour grade), create a new candid photo, portrait 4:5. A parent sits a few metres away at a desk or sofa working on a laptop, calm and focused, face turned slightly away from the camera, wearing smart-casual clothes. In the foreground, slightly out of focus but readable, a child in a mustard tee sits at the wooden table absorbed in building something small with bricks, wires and a lavender-purple kit tub; the child is seen from behind or in profile looking down, face not the focus. Relaxed, quiet, warm. No text, no logos, no readable screens, no phones in hands, no exaggerated smiles. Leave some calm empty space at the top and right for cropping."

## Checks I run on delivery
Same lighting and colour grade as A-01; child's face not identifiable; no text or logos; hands and fingers look natural (A-01 had merged fingers, check this); parent looks working, not posing; crops well to 4:5 and to a 1:1 square; sits well beside the cream/violet UI; under 140 KB. Where it goes: a photo moment beside scenario 1 on desktop and above the quote on mobile (I'll wire it, no layout redesign).

## After A-04
A-05 guide at the front door with kit bag (3:2), then A-17 and A-22. Same A-01 rules apply (guide uniform: deep teal polo, yellow gear logo, hair tied back).

## A-04 round 1 verdict (2026-12-09): not used, regenerate
Delivered image: strong on look (A-01 light, wood table, purple kit tub, teal cushion, mustard tee, no text or logos, child's face only partly visible, hands natural). Fails the emotional job: the parent is about 4 m away, eyes on the laptop, and the child never looks up, so it reads as two people in separate worlds rather than "I can work and still be present". My ask ("a few metres away", "face turned away") caused this; the fix is in the prompt, not the artist. Also the kit tub is cropped at the right edge.

## A-04 round 2 prompt (paste with A-01 and the round-1 image attached)
"Keep the same home, light, colour grade, child (mustard tee, curly dark hair), wood table and lavender-purple kit tub as the attached images, but change the composition so the two are clearly connected. The parent sits at the end of the same wooden table, about one metre from the child, with a laptop open, one hand on the keyboard, and has just glanced up at the child with a soft, proud smile. The child, mid-build on the small colourful vehicle, is looking up toward the parent while holding up one part to show them, face in three-quarter view, not a close-up. Both are in the same sharp focus plane, shoulders and hands visible, so it feels like a shared quiet moment: the parent is working but present. Portrait 4:5, keep the whole kit tub inside the frame, warm afternoon light from the left, no text, no logos, no readable screen, no phones, no exaggerated posing."

## A-04 round 2 verdict: accepted and live (2026-12-09)
Connected, on-look, tub in frame, hands natural. One deviation accepted by owner: child's face is visible in 3/4 view (synthetic child; eye contact is the point). Live as `public/mentis/home/A-04-moment.webp` (1122x1402, 104 KB), wired in `components/mentis-home/Situations.tsx` (`STEP_PHOTO`, scenario 1 only): beside the text on desktop (right of the quote), above the quote on phones, replacing that step's mobile illustration. Desktop stage card still shows the A-03-01 illustration.

---

# A-05 ask: guide arriving at the front door with the kit bag

Purpose: the Solution / How section ("What if help came to you, instead?"). The moment of arrival: warm, ordinary, trustworthy. Photo, 3:2, 1500x1000, WebP, about 140 KB after my resize. Attach A-01 (guide, kit look) and A-04 (home, light, parent) as references.

## Rules inherited from A-01 / A-04
- Guide as in A-01: deep teal polo (about #0b4a47) with the yellow gear-style logo on the chest, hair tied back, no lanyard. Friendly, calm, adult; not a delivery courier, not a uniformed official.
- The kit: the lavender-purple translucent tub (about #b08ae8) with white latches, carried in a plain tote or held by hand; no text or logos on it.
- Same home feel: warm afternoon light, wood, green plants, same colour grade. Front door area of an Indian apartment or home, natural.
- The child may peek in from the doorway, shown from behind or in profile, not face-forward; the parent greets at the door. Optional: only the guide and the open door with the home's warm interior behind.
- Nothing implying real-time tracking, a fixed arrival time, an ID badge claim or "verified" status (those are not built). No text, no signage, no visible house number, no phone screens, no handshake close-ups.

## Prompt (paste with A-01 and A-04 attached)
"Using the attached photos as the exact look reference (same warm afternoon light, colour grade, home style, the guide's deep teal polo with a small yellow gear logo and hair tied back, and the lavender-purple kit tub with white latches), create a new candid wide photo, landscape 3:2. A friendly woman guide stands at the open front door of a home holding the purple kit tub in both hands, smiling warmly. In the doorway a parent greets her with a relaxed, welcoming expression, and a child in a mustard tee peeks around the parent, seen from behind or in profile. The warm living room with wood furniture and green plants glows behind them. Calm, welcoming, ordinary, not staged. No text, no logos on the tub, no signage, no house numbers, no phones, no handshakes in close-up. Leave some empty space on the left for cropping."

## Checks I run on delivery
Same look and grade as A-01/A-04; guide uniform correct (teal polo, yellow gear, hair tied back); tub readable, no text; child's face not the focus; hands natural; no implied claims (tracking, badge, verified); crops to 3:2 and 4:5; under 140 KB. I will also decide placement only after checking it does not repeat what another asset already shows (see the repetition rule below).

## Repetition rule (added 2026-12-09, owner feedback)
One idea, one medium per section: do not show the same moment as both an illustration and a photo. Situations = the eight illustrations. Photos belong to sections where no illustration already tells that story.

## A-04 placement update (2026-12-09)
Moved out of Situations (it repeated the A-03-01 illustration) into the "Why" section (`app/mentis/home/page.tsx`, `.mh-why-head`): beside the heading on desktop, above it on phones. Situations are illustration-only again (one image per scenario).

## A-05 round 1 verdict and fix ask (2026-12-10)
Round 1 (guide at the door) is strong on arrival, warmth and consistency, but needs two fixes: (1) the laptop with the crossed-out video-call symbol (bottom-right) must go; (2) the chest logo is the old yellow gear mark, not the real Mentis logo (`public/mentis/logo.svg`: black wordmark, the M drawn as a white M inside a brain shape). Owner: logo consistency is important. A temporary crop to 1250x833 removes the laptop (`public/mentis/home/A-05-arrival.webp`, not wired). Files to attach in `docs/a05-edit-assets/`: `A-05-original.png`, `mentis-logo-white.png` (white version for the dark teal polo), `mentis-logo-black.png` (reference).

Paste with A-05-original.png and mentis-logo-white.png attached:
"Edit the first image with two changes only, keeping everything else identical (people, faces, pose, door, lighting, colour grade, framing, 3:2 canvas). 1) Remove the laptop with the crossed-out video symbol and the stack of books and desk in the bottom-right corner; fill the area naturally with the warm interior wall and floor so it looks like it was never there. 2) Replace the yellow logo on the guide's polo chest with the second image, the exact Mentis logo in white (a brain-shaped M followed by 'entis'), placed small and centred on the left chest, following the fabric folds, slightly soft as printed or embroidered fabric. Reproduce the logo shape exactly as supplied: do not redraw, restyle, add a gear, or change the letters. No other text anywhere."

Checks when it comes back: logo shape matches the supplied logo (brain-shaped M, lowercase 'entis'), legible but not oversized, no other text, laptop and books fully gone with no smudged patch, faces and hands unchanged from the current version.

## A-05 round 2 verdict: accepted and live (2026-12-10)
Edit passed: laptop/books/desk gone with natural porch floor and wall, faces/hands/lighting unchanged, chest logo is now the real Mentis logo in white (brain-shaped M with the M cut out to the shirt colour, lowercase "entis"; slightly soft at 1500 px, fine at display size), no other text. Live as `public/mentis/home/A-05-arrival-v2.webp` (1500x1000, 100 KB) in the Solution section (`.mh-sol`): right of the headline and paragraph on desktop, between headline and paragraph on phones, plus a handwritten "no travelling · no screen sessions · no kit to buy" note. No other assets or animation added. A-01 still has the old gear logo (same fix to be run later).

---

# Guide uniform FINAL: Soft Peach #F2AC94 (decided 2026-12-11) and the re-ask for guide photos

Decision (owner): every Mentis guide wears a **Soft Peach polo, #F2AC94** (RGB 242,172,148), 100% opacity, warm, with the **Mentis logo in Dark Ink #1E1A33**. This supersedes the deep-teal polo with yellow gear logo from A-01 and the "uniform" notes in `homepage-asset-requests.md`. No alternative colours to be proposed. Contrast of ink logo on peach: 8.9:1 (passes).

## Which assets need it
| Asset | Status | Action |
|---|---|---|
| A-01 hero | live, teal polo + old gear logo | edit ask below (recolour polo + swap logo) |
| A-05 arrival | live, teal polo + white logo | edit ask below (recolour polo + ink logo) |
| A-17 hands-at-work, A-19 child pointing, A-20 guide silhouette, any new guide shot | not yet made | add the uniform block (below) to the prompt |
| A-04, A-03 | no guide | no change |

Files to attach (all in `docs/a05-edit-assets/`): `A-01-original.png`, `A-05-current.png`, `mentis-logo-ink.png` (the real logo in #1E1A33).

## Uniform block (paste into every prompt that shows a guide)
"The guide wears a short-sleeve polo in solid Soft Peach, exactly #F2AC94 (RGB 242,172,148), matte cotton fabric, natural folds and soft shading, not neon or orange. On the left chest, small and neatly placed, the Mentis logo exactly as in the attached logo image, in Dark Ink #1E1A33 (a brain-shaped M followed by 'entis'). Do not redraw, restyle or change the logo and add no other text. Keep the guide's face, hair, skin tone, body, pose and hands unchanged."

## Edit ask: A-05 (attach A-05-current.png and mentis-logo-ink.png)
"Edit the first image with two changes only, keeping everything else identical (all faces, pose, door, lighting, colour grade, framing, 3:2 canvas, the purple kit tub, the child's mustard tee and the parent's clothes). 1) Recolour the guide's polo shirt from deep teal to solid Soft Peach #F2AC94 (RGB 242,172,148) with natural fabric folds and shading; leave her black trousers, tote bag strap, skin and hair untouched. 2) Replace the white chest logo with the second image, the exact Mentis logo in Dark Ink #1E1A33, small on the left chest, following the fabric folds, slightly soft like printed or embroidered fabric. Reproduce the logo shape exactly as supplied. No other text."

## Edit ask: A-01 (attach A-01-original.png and mentis-logo-ink.png)
"Edit the first image with two changes only, keeping everything else identical (child, parent, rover, kit, table, window light, plants, framing, 1586x992 canvas, colour grade). 1) Recolour the guide's polo from deep teal to solid Soft Peach #F2AC94 (RGB 242,172,148), natural folds and shading; keep her/his skin, hair and any other clothing untouched. 2) Replace the yellow gear logo on the polo chest with the second image, the exact Mentis logo in Dark Ink #1E1A33, small on the left chest, following the fabric folds. Reproduce the logo shape exactly as supplied; add no other text. Do not alter the rover, the purple kit tub, or the child's mustard tee."

## Checks I run on delivery (both)
- Shirt reads as Soft Peach (about #F2AC94 in the mid-tone, not salmon, orange or pink); consistent between A-01 and A-05.
- Logo is the real brain-shaped M, ink colour, legible, no other text.
- Peach does not blend into the guide's skin tone or the parent's orange-print kurta in A-05 (the main risk); the polo outline stays clear.
- Everything else unchanged: faces, hands, rover, tub, lighting; no smudged edges at the collar and sleeves.
- File under budget after resize (A-01 about 110 KB, A-05 about 100 KB); rename to `-v2`/`-v3` when replacing live files.

## After both pass
I replace `A-01-hero.webp` (new name) and `A-05-arrival-v2.webp` (new name), re-check hero and Solution on desktop and mobile, and update the style bible. The page palette needs no change: Soft Peach is a photo/uniform colour only unless you later choose to add it as a UI accent.

## Soft Peach re-edits: accepted and live (2026-12-11)
A-01: chose the lighter variant (`A-01-hero-v2.webp`, 95 KB). Its polo reads closer to Soft Peach than the darker variant (shirt mid-tone about #f79575 vs #ee8d68; spec #F2AC94), lighting brighter and cleaner. Both logos are the real brain-shaped M in ink; the chosen one has slight speckling inside the brain shape, invisible at display size. A-05: `A-05-arrival-v3.webp` (99 KB), closest to spec (about #fca488), logo readable, rest unchanged. Both polos are a touch warmer than #F2AC94 because of the warm light grade; accepted. Hero alt text and Solution alt text now say "peach polo". Old files (`A-01-hero.webp`, `A-05-arrival-v2.webp`) kept unreferenced.

---

# A-17 ask: hands-at-work desk photo (Learning section)

Purpose: replaces the code-drawn desk illustration in "They think they're playing. Look what they're discovering." The five handwritten notes beside it (Sketching → Imagination, Connecting components → Practical understanding, Testing → Experimentation, Fixing a mistake → Problem-solving, Explaining it to you → Communication) are already on the page, so the photo only has to SHOW those five moments on one desk. Photo, 3:2, 1500x1000, WebP, about 140 KB after my resize. Attach A-01 (`A-01-hero-v2.webp`) as the look reference.

## Why it will not repeat other media
A-01 = child + guide with the rover (faces). A-04 = child absorbed at the table. A-05 = arrival at the door. A-17 is a **hands-only, slightly overhead desk shot, no faces**, so it adds the "what they actually do" proof without repeating a person or a place already shown.

## Rules inherited from A-01 / A-04 / A-05
- Same home look: warm afternoon window light from the left, wood table, same colour grade. Same props: lavender-purple kit tub (#b08ae8, white latches, no text), purple rover with yellow wheels and two round sensor "eyes" with one red LED, yellow-handled screwdriver, teal cutting mat.
- Children shown only as hands and forearms (mustard sleeve, #e8a825). The guide appears only as one forearm and hand in the **Soft Peach #F2AC94** polo sleeve (short sleeve), no logo visible, no face.
- No text anywhere: the sketch notebook shows only a drawn rover outline and arrows, no words or numbers; no readable screens, no brand marks; no phones.
- Palette stays with the site: wood, cream, purple, teal, mustard, peach accents. No neon, no filters.
- Nothing implying measurable outcomes, grades or certificates.

## Prompt (paste with A-01 attached)
"Using the attached photo as the exact look reference (same warm afternoon window light from the left, wood table, colour grade, purple kit tub, purple rover with yellow wheels), create a new photo, landscape 3:2, taken from a slightly overhead three-quarter angle of a wooden desk. Show only hands and forearms, no faces. Left third: a child's hand (mustard sleeve) drawing with a pencil in an open sketchbook, the page showing a simple hand-drawn outline of the rover with arrows, no words. Centre: a small breadboard with a few colourful wires being connected by the child's other hand, a screwdriver and a few small parts beside it. Right third: the finished purple rover on the table with one red LED lit, the guide's forearm in a short Soft Peach #F2AC94 polo sleeve reaching in to point at a wheel while the child's hand holds a small wire; the purple kit tub partly visible at the top right. Calm, absorbed, real, unposed. Leave a slightly softer, emptier area along the lower edge. No text, no logos, no faces, no phones, no readable screens."

## Checks I run on delivery
Same lighting and grade as A-01/A-05; sleeve is Soft Peach (about #F2AC94) and the only guide cue; the five moments (sketch, wire, test, fix, explain) are all readable at the displayed size (about 560 px wide); hands and fingers natural (watch for merged or extra fingers); no text, logos or numbers on the sketchbook; rover matches A-01 (purple, yellow wheels, eyes, red LED); under 140 KB. Where it goes: replaces the SVG in `.mh-learn-fig` (alt text rewritten, caption kept as "Illustrative image, not a real family or guide."); the handwritten notes beside it stay as they are.

## A-17 round 1 verdict (2026-12-10): technically good, wrong story, not used
Passes the usual checks: Soft Peach polo, warm A-01 light, rover/tub/sensor match, no text, faces hidden, natural hands, no phones. Fails the content match:
1. **Who is acting:** the guide is the active one (holds a sensor, points at it, lecturing); the child only draws. The page says the opposite: "They think they're playing. Look what they're discovering." and the How step says "The child decides what to try next and does the making."
2. **Moments shown:** only Sketching is the child's. Connecting components, Testing, Fixing a mistake and Explaining it to you are not done by the child. The breadboard and rover sit untouched.
3. **Credibility:** the child's pencil sketch is a polished, adult-quality technical drawing of the rover, which overstates what a child does and reads as stock.
4. **Logo:** chest logo is visible and not exact (the M is slanted and the brain shape is a scalloped circle). Either supply the exact logo or keep the chest out of frame.
Keep for later: lighting, props, composition style and Soft Peach sleeve are right.

## A-17 round 2 ask: child leads, guide supports (paste with A-01-hero-v2.webp attached)
Page claim to match, point by point:
- Sketching → Imagination: a rough, wobbly CHILD sketch of a rover (a few simple lines, one bit rubbed out), not a clean drawing.
- Connecting components → Practical understanding: the child's hand is plugging a jumper wire into the breadboard right now.
- Testing → Experimentation: the rover on the table with its red LED on, one wheel turned as if just tested.
- Fixing a mistake → Problem-solving: a wire pulled out and lying loose beside the breadboard, an eraser and pencil shavings on the sketch.
- Explaining it to you → Communication: the child's pencil hand hovering over their sketch as if explaining; the guide's open hand resting on the table, listening, NOT pointing and NOT holding a component.

"Using the attached photo as the exact look reference (same warm window light from the left, wood table, colour grade, purple kit tub and purple rover with yellow wheels), create a new photo, landscape 3:2, slightly overhead three-quarter view of a wooden desk. Show hands and forearms only, no faces. The CHILD is doing everything. Left: the child's hand (mustard sleeve) holding a pencil over an open sketchbook with a rough, wobbly child's drawing of the rover (simple shapes, a few arrows, one smudged rubbed-out part, no words), an eraser and a few pencil shavings on the page. Centre: the child's other hand pushing a coloured jumper wire into a small breadboard, one loose wire lying beside it, a few small screws and a yellow-handled screwdriver nearby. Right: the purple rover with its red LED lit, one wheel slightly turned. The guide is passive: only one forearm in a short Soft Peach #F2AC94 polo sleeve rests on the table with the hand open and relaxed, as if listening, not pointing and not holding anything. Crop so the guide's shoulder and chest are out of frame, no logo visible. Purple kit tub partly visible at the top right. Calm, absorbed, unposed. No text, no numbers, no faces, no phones, no readable screens."

Checks on delivery (round 2): the child's hands do the sketching, wiring and explaining (not the guide); guide hand clearly passive; sketch reads as a child's, rough, no words; loose wire and eraser visible; LED lit; Soft Peach sleeve; no logo or chest; five moments readable at about 560 px; natural fingers; rover matches A-01; under 140 KB.

---

## A-17 round 2 verdict (2026-12-11): both rejected on physical accuracy
Content now matches (child leads, guide passive, rough child sketch, wire plugged, loose wire, eraser, shavings, LED lit, Soft Peach sleeve only, no logo). Both fail on basic physical logic, which my prompt left unspecified:
- **Image 1:** the child's pencil hand is anatomically wrong (the pencil enters the hand from the wrong side, the fingers are folded oddly, the wrist and arm do not connect cleanly to the one mustard sleeve at the corner), so the viewer reads it as a wrong or impossible hand.
- **Image 2:** the notebook and sketch face the camera instead of the child drawing in them (the drawing is sideways/upside down for the person drawing); the wiring arm comes from the top-left while the drawing hand comes from the bottom-left, so the child seems to have arms from two different directions.
- **Both:** the guide's two hands are clasped as one mass, which is fine, but the hands and forearms are cropped without showing which person they belong to.

## PRECISION CHECKLIST for every future photo ask (added 2026-12-11)
Every prompt that shows people or objects in use must state:
1. **Camera:** where it is (e.g. "behind the child's right shoulder, 40 cm above the table, looking across the table") and the crop edges (what is cut off).
2. **Each person:** where they sit, which way they face, and which edge of the frame their torso is behind. Two arms per person, both emerging from the same shoulders and sleeves, entering the frame from the edge their body is behind.
3. **Handedness:** which hand does what (e.g. "right-handed child: pencil in right hand, left hand plugs the wire"). Name the grip (pencil held between thumb and first two fingers, tip on the paper, pencil sloping toward the person's body).
4. **Object orientation relative to the user:** every notebook, drawing and tool is oriented for the person using it (the sketch is upright for the child; the spiral binding is on the notebook's left edge; screwdriver handle toward the user).
5. **Counts and anatomy:** five fingers per hand, four wheels, two sensor eyes; no extra or merged fingers.
6. **Layout:** the position of each object as left/right/in front/behind relative to the camera, using a short numbered map.
7. **Light:** direction (from the left window) and colour grade as A-01.
8. **Negatives:** no text, no logos unless supplied exactly, no face, no phone, no readable screen.
9. **Checks I run on every image:** (a) trace each arm to its sleeve and shoulder; (b) count fingers; (c) rotate the picture mentally into the user's viewpoint (is the drawing upright for them?); (d) which hand holds what; (e) does it match the page copy point by point.

## A-17 round 3 prompt (paste with A-01-hero-v2.webp and the round-2 image 2 attached)
"Using the first image as the exact look reference (warm afternoon window light from the left, wood table, same colour grade, purple kit tub, purple rover with yellow wheels) and the second image as the object reference (sketchbook, breadboard, rover, screwdriver, eraser), create a new photo, landscape 3:2, with this exact arrangement.

CAMERA: just behind and above the child's right shoulder, about 40 cm above the table, tilted down 35 degrees, looking across the table toward the guide. Only the child's two arms, hands and a little of the mustard short sleeves are visible; no heads, no faces. The child's body is behind the BOTTOM edge of the frame, so both of the child's arms enter the frame from the bottom edge, one on each side, both from one mustard T-shirt, parallel and natural.

THE CHILD (right-handed): the right hand holds a pencil between the thumb and first two fingers, the tip on the paper, the pencil sloping toward the child's body. The left hand, at the same time, holds a coloured jumper wire between thumb and forefinger and is pushing its end into a small breadboard. Five fingers on each hand, no merged or extra fingers.

LAYOUT (as seen from the camera): bottom centre-left: an open spiral sketchbook, portrait, spiral binding along its LEFT edge, its top edge facing away from the child, so the drawing is upright for the child and also upright to the camera. On the page: a rough, wobbly child's pencil drawing of a small four-wheeled rover with two round eyes and two arrows, one smudged rubbed-out part, no words or numbers; an eraser and a few pencil shavings on the page. To the left of the sketchbook, on the table: the small breadboard with two or three jumper wires plugged in, a loose blue wire lying beside it, three tiny screws. Centre right: the purple rover, front toward the camera, red LED lit, upright on all four wheels. Far side of the table, directly opposite the child: the guide, seated, seen as forearms and hands only, resting on the table with the hands loosely open side by side, relaxed, listening, not pointing and not holding anything, the guide's short sleeve in Soft Peach #F2AC94, shoulders and chest cropped out of frame at the top, no logo, no face. Top right corner: the purple kit tub partly visible.

LIGHT: soft warm sunlight from the window at the left, gentle shadows to the right. No text, no logos, no phones, no readable screens, no faces."

## A-17 round 3 verdict (2026-12-11): anatomy and orientation fixed, story logic wrong
Fixed: camera behind the child, both arms from the bottom edge, five-finger pencil grip correct, notebook upright with spiral on the left, guide opposite with relaxed hands and a Soft Peach sleeve, no logo or faces, rover LED lit. Remaining problems (owner's catch):
1. **Time logic:** the rover sketch is already complete (four wheels, eyes, arrow, shavings, eraser) yet the child is still drawing with it; the state of the objects contradicts the action.
2. **Two things at once:** the left hand reaches out to plug a wire while the right hand draws. People do not do both; it reads staged and the child does not look absorbed.
3. **Engagement:** with the head out of frame there is no posture showing focus.
Conclusion: one photo cannot show all five moments as simultaneous actions. Show a believable moment where every object is in the state that matches the action, and let the five notes on the page carry the rest.

## NEW CHECKLIST ITEMS (add to the precision list above)
10. **Object state = story state:** say whether each thing is finished, in progress or not started, and make the person's action consistent (finished sketch means the pencil is down).
11. **One action per person at a time**, using at most two hands for ONE task. Never two unrelated tasks in the two hands.
12. **Engagement through posture** when the face is hidden: the torso leaned toward the table, head bent over the task, forearms forward, both hands on the one task.

## A-17 round 4 prompt (paste with A-01-hero-v2.webp and the round-3 image attached)
Story told left to right on one desk: sketch done (set aside) → circuit being built right now (the active moment) → rover built and tested. It covers Sketching, Connecting components, Testing and Fixing a mistake. "Explaining it to you" stays in the written notes only.

"Using the first image as the exact look reference (warm afternoon window light from the left, wood table, same colour grade, purple kit tub, purple rover with yellow wheels) and the second image as the object and camera reference, create a new photo, landscape 3:2, keeping the same camera and layout style: the camera is just behind and above the child's right shoulder, about 40 cm above the table, tilted down 35 degrees, looking across the table toward the guide. The child's body is behind the bottom edge of the frame; both arms enter from the bottom edge from one mustard T-shirt. At the very bottom centre edge of the frame, the top of the child's head of dark curly hair is just visible, bent down toward the breadboard in concentration; no face is visible.

THE ACTION (one task, both hands): the child is building the circuit right now. The child's LEFT hand rests flat with the fingertips holding down the far edge of the breadboard to keep it steady. The child's RIGHT hand holds a coloured jumper wire between thumb and forefinger, the wire end about 5 mm above an empty hole, about to plug it in. Both forearms point forward and converge on the breadboard. Five fingers on each hand, no merged or extra fingers. The child is leaning slightly forward over the table, completely absorbed.

LAYOUT (as seen from the camera): centre front: the small white breadboard, with two or three jumper wires already plugged in, one loose blue wire lying beside it (a pulled-out mistake), three tiny screws. Left: the open spiral sketchbook, portrait, spiral on its left edge, upright for the child, showing a COMPLETE rough child's pencil drawing of a four-wheeled rover with two round eyes and two arrows, with one smudge, an eraser and a few shavings on the page; the pencil lies down on the page, parallel to the spiral, untouched, because the sketch is finished. Centre right: the purple rover, front toward the camera, upright on all four wheels, red LED lit. Far side of the table, directly opposite the child: the guide, seen as forearms and hands only, resting with the hands loosely open side by side, relaxed and attentive, short sleeve in Soft Peach #F2AC94, shoulders and chest cropped at the top, no logo, no face. Top right corner: the purple kit tub partly visible. A yellow-handled screwdriver on the table to the right.

LIGHT: soft warm sunlight from the window at the left, gentle shadows to the right. No text, no numbers, no logos, no phones, no readable screens."

Checks (round 4): child uses both hands for one task; the pencil is down and the sketch complete; posture reads focused (bent head, forward lean); wire visibly about to be plugged; loose wire and eraser visible; five fingers per hand; arms trace to one mustard sleeve; sketch upright for the child; guide passive; Soft Peach sleeve; no logo; under 140 KB.

## A-17 round 4 verdict: accepted and live (2026-12-11)
Passes physical and story checks: both child arms trace to one mustard sleeve at the bottom edge; left hand steadies the breadboard, right hand pinches the yellow wire end at a hole (one hand shows four fingers with the thumb hidden, fine at display size); sketch complete and upright, pencil lying down; loose blue wire and eraser and shavings; rover upright with red LED; head of curly hair at the bottom edge shows focus; guide's relaxed open hands and Soft Peach sleeve, no logo, no face. Live as `public/mentis/home/A-17-desk.webp` (1500x1000, 101 KB) in the Learning section (replaces the SVG; caption "Illustrative image, not a real family or guide."). Minor nit accepted: a tiny stray blue mark on the breadboard.

---

# A-22 ask: closing scene (final call-to-action section)

Section: dark closing block "Whatever your day brings, give their curiosity somewhere to go. / Your time back. Their time well spent." The photo replaces the small code-drawn SVG at the right of the text (about 430 px wide).

## Two changes from the original spec, and why
1. **The parent does NOT "return home".** The page must not present parent-absent supervision as operational (it is planned and unbuilt). A parent coming through the door would imply a guide watching the child while the parent was out. Instead: the parent is at home, has just finished their own work (laptop closed), and the child shows them what they made. This still carries the payoff (their time back, their time well spent).
2. **Square 1:1, 1200x1200, not 16:10.** The column is narrow; a square keeps both faces and the rover large and crops safely. Photo, WebP, about 140 KB after my resize. Same warm look as A-01/A-04/A-05; attach `A-01-hero-v2.webp` and `A-04-moment.webp` as references so the child and parent match.

## Repetition rule check
A-01 = child + guide building (hero). A-04 = parent working beside the child (Why). A-05 = arrival (Solution). A-17 = hands at work (Learning). A-22 = the payoff moment: the finished invention shown to the parent, both faces visible, no guide and no desk work. One new idea, so no repetition.

## Prompt (paste with A-01-hero-v2.webp and A-04-moment.webp attached)
"Using the attached photos as the exact look reference (same home, warm late-afternoon light from the window on the left, wood furniture, green plants, same colour grade, and the same child with curly dark hair in a mustard T-shirt and the same mother with dark hair in a ponytail wearing a cream top with a small orange floral print), create a new candid square photo, 1:1.

CAMERA: at the child's chest height, about 3 metres away, from the child's left side so we see the child in three-quarter view and the parent facing them across the frame. Nobody looks at the camera.

PEOPLE: the child stands left of centre, facing right, holding the finished purple robot rover out in front of them toward the parent with both hands (right hand flat under the middle of the chassis, left hand under the back), arms slightly extended, the rover held level with its four wheels in the air, its two round sensor eyes pointing toward the parent and one red LED lit. The child's face is turned toward the parent in three-quarter view, a proud, happy, slightly breathless smile, eyes on the parent's face. The parent is seated at the right of the frame at a wooden table or desk, turned fully toward the child, a laptop closed beside them, one hand pressed to their chest and the other open and reaching toward the rover, delighted and warm, looking at the child. Both have exactly two arms and five fingers per hand; both child's arms and hands trace to the child's mustard sleeves.

LAYOUT (as seen from the camera): left third: the child, standing. Centre: the rover held between the two, the visual centre of the picture. Right third: the parent, seated, shoulders and head fully visible. Behind them a calm warm wall with a plant and a lamp. On the table to the right of the parent: the closed purple kit tub with white latches, no text. No guide in the scene. Leave calm empty wall space at the top.

STATE: the evening is calm; the parent has finished work (laptop closed), the rover is finished, the sketch is not in the frame. No text, no numbers, no logos, no phones, no readable screens."

## Checks I run on delivery (the full precision checklist)
Child and parent match A-01/A-04 (same hair, mustard tee, ponytail, cream-orange top); rover matches A-01 (purple, yellow wheels, two sensor eyes, red LED) and is held level with the eyes toward the parent; trace every arm to its sleeve and shoulder; count fingers; child's smile reads proud, parent's reads delighted and warm; laptop closed; no guide; no text or logos; crops to 1:1 with both faces and the rover well inside; reads on a dark background with a light border; under 140 KB.
Where it goes: replaces the SVG at the right of `.mh-final-grid` in `app/mentis/home/page.tsx`, with a light (on-dark) border and caption "Illustrative image, not a real family."

## A-22 verdict: accepted and live (2026-12-13)
Passes first time. Anatomy: child's two hands support the rover from below (five fingers visible), parent's right hand on chest and left hand open, five fingers each, both arms trace to their sleeves. Story: finished rover, red LED lit, laptop closed, kit tub closed, no guide, no text, no logos; parent is at home (no parent-absent implication). Characters match A-01/A-04/A-05. Nit accepted: the rover is turned so its sensor eyes face the camera, not the parent. Live as `public/mentis/home/A-22-moment.webp` (1200x1200, 81 KB) in the final section, replacing the SVG, with caption "Illustrative image, not a real family." Photos now live: A-01 hero, A-05 Solution, A-04 Why, A-17 Learning, A-22 Final.

---

# A-23 ask: Open Graph / share card

Purpose: the image shown when the page link is shared (WhatsApp, LinkedIn, X, iMessage, Slack). Today there is none (`app/mentis/home/layout.tsx` has no `openGraph.images`, and Twitter uses the small "summary" card). PNG, 1200x630 (1.91:1), under 200 KB after compression. Attach: `A-01-hero-v2.webp` and `docs/a05-edit-assets/mentis-logo-black.png` (the real logo).

## Content (exact, nothing else)
- Logo: the real Mentis logo, unchanged (black wordmark, brain-shaped M), top-left.
- Headline, two lines: "Your time back." in Dark Ink #1E1A33, then "Their time well spent." in Violet #5A40EE. Serif bold (Cormorant Garamond style), about 76 px tall letters, tight line spacing.
- One small supporting line under the headline in Poppins-style sans, #4A4560, about 26 px: "A guide and an activity kit, at your home. Early access."
- Photo: A-01 (child + guide + rover) on the right in a rounded card with a 3 px #1E1A33 border and a hard offset shadow (6 px right and down, solid #1E1A33), tilted 1.5 degrees.
- No other text, no buttons, no URLs, no badges, no prices, no "book now".

## Style
Background paper #F7F1E3 with a faint notebook grid (1 px lines, 5% ink, 32 px squares). Inventor's-notebook feel as on the page. Palette only: paper, ink, violet, amber #F4A52C (one small underline or star under "well spent" at most), coral #EE6A55 nowhere. Generous margins (60 px). Safe zone: keep logo, headline and photo inside the central 1000x500 px, because some apps crop the edges.

## Prompt (paste with the two files attached)
"Create a 1200x630 px social share card (PNG). Background: warm paper #F7F1E3 with a very faint square notebook grid. Top-left, small: the attached Mentis logo exactly as supplied, do not redraw or change it. Left half, large, two lines of bold elegant serif text: 'Your time back.' in dark ink #1E1A33 and below it 'Their time well spent.' in violet #5A40EE. Under it, one smaller sans-serif line in #4A4560: 'A guide and an activity kit, at your home. Early access.' Right half: the attached photo in a rounded-corner card with a 3 px dark ink #1E1A33 border and a hard solid offset shadow 6 px right and down, tilted 1.5 degrees. Keep all content inside the central 1000x500 px with 60 px margins. No other text, no URL, no button, no price. Make sure the headline spelling is exactly as given and the text is crisp and readable at thumbnail size (300 px wide)."

## Checks I run on delivery
Exact spelling of all text (character by character); logo identical to the supplied file (brain-shaped M, lowercase entis); colours match (#1E1A33, #5A40EE, paper); photo is A-01-hero-v2 unmodified (peach polo, ink logo); legible at 300 px wide and at WhatsApp's small crop; content inside the 1000x500 safe zone; 1200x630 exactly; under 200 KB. Then I wire it: `openGraph.images` (1200x630, alt text), `twitter.card: "summary_large_image"` and `twitter.images`, in `app/mentis/home/layout.tsx`.

## Fallback if AI text or logo comes out wrong (likely at least once)
I can build the card exactly myself from the real logo, the page fonts and A-01 (no AI text, no chance of a misspelling or a redrawn logo), then you review it. Say so and I will skip ChatGPT for this one.

## A-23 built in code, live (2026-12-13)
Built without ChatGPT to guarantee exact text and logo: a temporary route rendered the card with the page's own fonts (Cormorant Garamond bold, Poppins), the real `logo.svg`, and `A-01-hero-v2.webp`, captured with headless Chrome at 1200x630 and saved as `public/mentis/og-mentis-home.jpg` (89 KB, JPEG for broad share-app support). Temporary route deleted. Wired in `app/mentis/home/layout.tsx` (`openGraph.images`, `twitter.card = summary_large_image`, alt text). To change the card text or photo, recreate the temporary route (see git history of this note) and re-capture.

---

# A-06 ask: the kit's four states (ink-and-wash set)

Page claim it must show (Kit section, "One kit. Endless ideas."): "Mentis brings the tools, components and materials. Your child uses them, they go back, and next time they can choose something completely different." That is a four-beat lifecycle, so the four pictures are: **It arrives (closed) → It opens (full of parts) → They build (a working invention) → It goes back (repacked)**. How step 4 already says "Reusable equipment is collected after the session."

Style: the A-03 ink-and-wash notebook family (not a photo), so the set sits with the eight situation illustrations. Attach `A-03-03-base-v2.webp` as the style reference and `A-01-hero-v2.webp` for the kit and rover design. Format: ONE 2x2 sheet, 2048x2048 PNG with alpha (four 1024x1024 cells), so the four states come out in the same camera and size; I slice them into four files, resize to 900 px, about 100 KB each. Wired as a 4-up strip (2x2 on phones) in the Kit section with the captions in real HTML text (It arrives / It opens / They build / It goes back), not in the picture.

## Overlap note (decision for later, no action now)
A-14 (five isolated parts) and A-15 (assembled silhouettes) overlap with the existing code-drawn "same parts, different builds" demo in this section. I recommend skipping A-14/A-15 unless a clear gap appears once A-06 is live, to follow the one-idea-one-medium rule.

## Kit spec (same in all four cells)
- Tub: lavender-purple (#B08AE8 wash) translucent-looking plastic, rectangular, two white latches on the FRONT long side, hinge along the back; interior with five black foam compartments in a row (3 on the back row, 2 on the front row). It is the same size, same position and same angle in all four cells.
- Components (five, always the same designs): controller board (small dark board with a few pins), ultrasonic sensor (two round silver eyes on a small purple block), motor with a yellow wheel, a button pad (four small round buttons on a strip), an LED strip (short strip with three dots, one red).
- Invention (cell 3 only): the small purple four-wheeled rover with yellow wheels, two round sensor eyes and a red LED, as in the photos.
- No text, no numbers, no logos on anything, no people, no hands.

## Precision map (apply to every cell)
CAMERA: three-quarter view from the front-left, 30 degrees above the tub, the same in all four cells. Tub centred slightly left, occupying about 55% of the cell width; same position of the tub in all four cells. SCRAP: the same torn warm cream/sand paper scrap shape and the same violet washi-tape strip on the same top-right corner in all four cells, so the set aligns. The scrap and tub never move between cells.
- **Cell 1 (top-left), IT ARRIVES:** tub CLOSED, both latches fastened, lid flat. A small amber hand-drawn 'star' is NOT present yet. Nothing else on the scrap.
- **Cell 2 (top-right), IT OPENS:** tub OPEN, lid hinged up and leaning back at about 100 degrees, both latches open and hanging. All five foam compartments occupied, one component each, neatly: back row from left: controller, sensor, motor+wheel; front row from left: button pad, LED strip.
- **Cell 3 (bottom-left), THEY BUILD:** the same open tub, lid back, but the five compartments now show only: button pad still in its place and three loose screws; the controller, sensor, motor and LED strip are gone from their slots because they are inside the rover. The finished purple rover stands to the right of the tub on the scrap, front toward the camera, red LED lit (drawn as a small coral circle, no glow), all four wheels on the ground. Beside the tub: a yellow-handled screwdriver, flat on the paper.
- **Cell 4 (bottom-right), IT GOES BACK:** the same tub CLOSED again, both latches fastened, in exactly the cell-1 position. The only difference from cell 1: one small hand-drawn amber star sticker on the lid, as a child's mark. The rover and screwdriver are gone. (Curiosity stays; the kit goes back.)

## Style (as A-03-03)
One hand-inked outline in dark navy #1E1A33, medium weight, slightly uneven, rounded ends. Flat watercolour-style washes with faint paper grain; no gradients, no gloss, no glow. Palette only: cream, sand, teal #3FA89A, mustard #F2C230, orange, leaf green, violet #A98AD8, coral #EE6A55, navy ink; the tub wash is the violet family, the wheels mustard, the LED coral. Transparent outside the scrap; no shadow outside the scrap.

## Prompt (paste with A-03-03-base-v2.webp and A-01-hero-v2.webp attached)
"Using the first attached image as the exact style reference (hand-inked dark navy outline, flat watercolour washes with faint paper grain, objects on an irregular torn cream/sand paper scrap with a strip of violet washi tape) and the second attached photo for the design of the purple kit tub (white latches, black foam compartments) and the purple four-wheeled rover with yellow wheels and two round sensor eyes, create ONE 2048x2048 transparent image containing a 2x2 grid of four identical-size 1024x1024 cells. In all four cells use the same torn paper scrap shape and the same violet washi tape on the top-right corner, and the same three-quarter camera from the front-left, 30 degrees above, with the tub in exactly the same position and size. Cell 1: the tub closed, two white latches fastened. Cell 2: the tub open with the lid leaning back, and five black foam compartments holding five neat parts, back row left to right: a small dark controller board, an ultrasonic sensor with two round silver eyes, a motor with a yellow wheel; front row: a button pad with four round buttons, an LED strip with three dots one of them coral. Cell 3: the same open tub but its compartments are now empty except the button pad and three loose screws; the finished purple rover with yellow wheels, two sensor eyes and a coral LED stands on the paper to the right of the tub, front toward the camera, with a yellow-handled screwdriver lying flat beside the tub. Cell 4: the tub closed again exactly as in cell 1, with one small hand-drawn amber star sticker on the lid. No text, no numbers, no logos, no people, no hands, no glow, no shadows outside the paper scrap."

## Checks I run on delivery
Camera, tub position and scrap identical across the four cells (overlay test); the five parts are the same designs in cell 2 and the right ones are missing in cell 3; rover has four wheels and two eyes and is consistent with A-01; latches match the state (fastened/open); star sticker only in cell 4; exactly one violet accent beyond the tape and the tub; no text; clean alpha edge on cream and paper; each sliced file under ~100 KB at 900 px.

## A-06 verdict: accepted and live (2026-12-14)
Content passes every story check: cell 1 closed with fastened latches; cell 2 open with all five parts in the right compartments (controller, sensor, motor+yellow wheel; button pad, LED strip with one coral dot); cell 3 compartments empty except the button pad and three screws, the purple rover (4 wheels, 2 eyes, coral LED) and a screwdriver beside; cell 4 closed with an amber star sticker. No text, no people, A-03 ink-and-wash family, clean alpha. Not met: identical camera, tub size and scrap shape across cells (each cell has its own scrap and a slightly different tub size and angle), plus the sensor body is blue not purple. Accepted because the strip shows four separate cards side by side (no in-place swapping), so the drift reads as natural variation. Live as `public/mentis/home/A-06-{1-arrives,2-opens,3-builds,4-returns}.webp` (640 px, 74 to 93 KB), a four-across strip (two by two on phones) in the Kit section above the modular-kit demo, captions as real HTML text ("It arrives / It opens / They build / It goes back"), data in `KIT_STATES` in `lib/mentis-home/content.ts`.

---

# A-16 ask: take-home kit box ("Try before you buy")

Page claim (Kit section, `.mh-buy`): "Loved making it? Make it yours. After an experience your child loves, a fresh take-home kit could be ordered separately. The equipment from the session goes back." Tagged Planned; there is no kit shop. The picture replaces the small code-drawn "yours" box at the centre of that block and must look different from the rental tub (white, new, sealed) so the page never suggests the session tub is kept.

One image, 1:1, PNG with alpha, sliced and resized by me to 640 px, about 90 KB. Same ink-and-wash family and the same torn scrap and violet tape as A-06. Attach `A-06` (the sheet) and `A-03-03-base-v2.webp` as references. The caption ("yours") stays real HTML text in the hand font.

## Precision map
CAMERA: the same as A-06 cell 1: three-quarter view from the front-left, 30 degrees above; box centred, occupying about 55% of the width. SCRAP: one torn cream/sand paper scrap and one violet washi-tape strip on the top-right corner, as A-06.
THE BOX: a new, sealed gift-style kit box, flat lid, white (clean #FFFFFF wash with a faint paper grain, outlined in navy ink), the same proportions as the rental tub but with NO latches, NO handle and NO see-through plastic. One band of violet (#A98AD8 wash, about one fifth of the lid width) runs across the lid from back to front and down the front face, like a ribbon or sleeve. A small blank cream paper tag, tied to the band with a short string, lies on the lid beside the band, with nothing written on it. Nothing inside is visible; the box is closed and sealed.
EXTRAS: none. No rover, no screws, no star sticker, no screwdriver, no hands, no people.
NO text, numbers, logos or prices anywhere, including on the tag.

## Prompt (paste with the A-06 sheet and A-03-03-base-v2.webp attached)
"Using the attached images as the exact style reference (hand-inked dark navy outline, flat watercolour washes with faint paper grain, objects on an irregular torn cream/sand paper scrap with a strip of violet washi tape on the top-right corner, and the same three-quarter camera from the front-left, 30 degrees above, as the first cell of the attached sheet), create ONE 1024x1024 transparent image: a brand-new, sealed, closed white take-home kit box with a flat lid, the same rectangular proportions as the purple tub in the sheet, with no latches, no handle and no see-through plastic. A single violet band wraps across the lid from back to front and down the front face like a ribbon. A small blank cream paper tag is tied to the band with a short string and lies on the lid. The box sits centred on the paper scrap and fills about 55% of the width. No text, numbers, logos or prices on anything, no other objects, no people or hands, no glow, no shadow outside the paper scrap."

## Checks I run on delivery
White box clearly different from the purple rental tub; sealed (no latches or contents); violet band and blank tag present; same camera and scrap family as A-06; no text on the tag or box; exactly one violet accent beyond the tape (the band); clean alpha edge; under 90 KB at 640 px. Wiring: replaces the SVG in `.mh-buy-new` and keeps the "Planned" tag and the "enquiry, not a purchase" note.

## A-16 round 1 verdict: rejected on story (2026-12-14)
Matches the spec literally (white closed box, violet band, blank tag, A-06 scrap and camera, clean) but fails the purpose: it is a generic gift box. Nothing says Mentis, nothing says "kit / build", and a sealed closed box carries no anticipation. Fix by giving the picture three jobs: IDENTITY (a blank round seal on the lid where I composite the real `logo.svg`, because an image model cannot reproduce the logo faithfully), KIT (A-06 parts peeking out: yellow wheel, two round silver sensor eyes, coral LED dot), ANTICIPATION (lid lifted a crack at the back with warm light spilling out, parts just rising, tiny spark marks, hand-drawn star on the tag).

# A-16 ask, round 2: the box that makes a child want to open it

Same slot, same 1:1 PNG with alpha, sliced to 640 px, about 90 KB. Attach the A-06 sheet, `A-03-03-base-v2.webp` and your round 1 box as references. It must still look different from the purple rental tub: cream/white, no latches, no handle, no see-through plastic.

## Precision map
CAMERA: as A-06 cell 1 (three-quarter from front-left, 30 degrees above); box centred, about 55% of the width, with headroom above for the rising parts. SCRAP and washi tape: as before.
THE BOX: the round 1 box (cream/white, one violet band across the lid and down the front, rounded corners). Changes:
1. The lid is lifted a crack at the BACK edge, about 12 degrees, hinged at the front, so a thin warm amber (#F5B84C wash) glow seam shows along the back opening. Nothing else of the interior is visible.
2. Three small parts rise just out of the gap, each partly above the lid edge, never fully out: a yellow wheel with a dark hub (left), a pair of round silver sensor eyes on a small body (centre), a tiny coral LED dot on a short strip (right). They are the same designs as in the A-06 sheet. Keep them modest: they hint, they do not spill.
3. On the lid, front-left of the band, a flat round cream seal, about one sixth of the lid width, completely BLANK (no mark, no text, no emblem). I will place the real Mentis logo on it myself.
4. The tag tied to the band stays, still with no writing, but with one small hand-drawn amber star in the middle of it.
5. Two or three short ink "spark" ticks above the rising parts, and about five tiny confetti dots in amber, coral and teal near the gap. Nothing else.
OBJECT STATE = STORY STATE: sealed but eager. Band intact and tied, tag attached, lid lifted only by the push from inside. No hands, no people, no rover, no screwdriver, no star sticker on the lid.
NO text, numbers, logos, letters or prices anywhere, no glow outside the seam, no shadow outside the scrap.

## Prompt (paste with the three references attached)
"Using the attached images as the exact style reference (hand-inked dark navy outline, flat watercolour washes with faint paper grain, irregular torn cream/sand paper scrap with a strip of violet washi tape on the top-right corner, three-quarter camera from the front-left, 30 degrees above), redraw the attached round 1 cream box as ONE 1024x1024 transparent image with these changes only: the lid is lifted about 12 degrees at the back edge, hinged at the front, with a thin warm amber light seam along the gap; three small parts rise partly out of the gap, a yellow wheel with a dark hub on the left, a pair of round silver sensor eyes on a small body in the centre, and a tiny coral LED dot on a short strip on the right, drawn like the parts in the attached A-06 sheet; a flat round cream seal, one sixth of the lid width, completely blank, sits on the lid front-left of the violet band; the paper tag tied to the band carries one small hand-drawn amber star and no writing; two or three short ink spark ticks above the rising parts and about five tiny confetti dots in amber, coral and teal near the gap. Keep the violet band, the box proportions, the camera and the paper scrap exactly as in round 1. No text, letters, numbers, logos or prices, no people or hands, no other objects, no glow outside the seam, no shadow outside the paper scrap."

## Checks I run on delivery
Reads as a Mentis kit and not a generic gift (A-06 parts recognisable, blank seal ready for the logo); lid lift and amber seam present; exactly three parts, each partly inside the box; band, tag and star present, tag still unwritten; still clearly not the purple rental tub; no text anywhere; clean alpha; under 90 KB at 640 px. Wiring: composite `public/mentis/logo.svg` onto the seal with a squash to match the lid perspective (sharp), replace the SVG in `.mh-buy-new`, keep the "Planned" tag and the "enquiry, not a purchase" note.

## A-16 round 2 verdict: accepted and live (2026-12-14)
Passes the three jobs. KIT: yellow wheel, round silver sensor eyes on a blue body and a coral LED strip are recognisable as the A-06 parts. ANTICIPATION: lid lifted with a warm amber seam, spark ticks, confetti dots, star on the tag. IDENTITY: blank seal received; real `mentis-logo-ink.png` composited on it (152 px at 1254 px, rotated -7 degrees to match the lid slope). Not met, accepted: the gap opens on the front face and the parts sit inside it rather than rising above the lid, and the violet band passes over the gap; the lid seal is a near-circle rather than a perspective ellipse. Still clearly not the purple rental tub. Live as `public/mentis/home/A-16-takehome-box.webp` (640 px, 76 KB) in `.mh-buy-new`, alt text describes it as a possible kit; "Planned" tag and enquiry note unchanged.

---

# A-07 ask: four service-mode illustrations

Slot: the Services tabs (`Services` and `ServiceArt` in `components/mentis-home/Interactive.tsx`). One panel shows at a time, in a 220 px column (440 px on retina), currently a code-drawn SVG per mode. Replace the four SVGs with four commissioned pictures that each say ONE thing about the mode, using the page's own facts (`SERVICES` in `lib/mentis-home/content.ts`). The mode name, tagline and Planned tag stay real HTML text.

Delivery: ONE 2048x1536 transparent sheet, 2x2 grid of four 1024x768 (4:3) cells, same method as A-03 and A-06. I slice, resize to 560x420 and convert to WebP, about 45 KB each. Attach as references: the A-06 sheet (scrap, tape, ink line), `A-03-03-base-v2.webp` and `A-01-hero-v2.webp` (the guide's look and the child's look).

## What each cell must say (and must not)
1. KIT ON DEMAND (planned): the kit alone, no guide. A closed purple tub with two white latches, as in A-06 cell 1, sitting on a small doormat with a small blank cream paper tag tied to its handle. Two curved dashed navy arrows beside it, one pointing in toward the mat and one pointing out away from it, for "delivered and collected". No people, no hands (the parent being present is carried by the page text).
2. GUIDED (the service the first trial is shaped around): a guide and a child working side by side on one project. The guide wears the final uniform, a plain Soft Peach (#F2AC94) polo with NO logo and NO text (at this size a logo would not be legible). The child leads, the guide supports.
3. ACADEMIC SUPPORT (planned): the child's own work with a helper's pencil nearby. Objects only. An open book on the left, an open notebook on the right with a half-finished drawing of a plant with two arrows and a few wavy lines standing in for writing (no readable letters or numbers), a pencil resting on the notebook and a ruler beside it, a small pink eraser with a few crumbs. The drawing is visibly unfinished. No people.
4. SUPERVISED CARE (planned, not offered): a house drawn only in thin DASHED navy lines with no colour wash except a very pale cream, door closed, one window, nothing inside, nothing in front of it. It must read as "not built yet" and must not imply anyone is at home or being looked after. No people, no tub, no star, no confetti, no violet accent, no shield or heart symbol.

## Precision map
STYLE: hand-inked dark navy outline, flat watercolour washes with faint paper grain, the same irregular torn cream/sand paper scrap behind each cell, with the same violet washi-tape strip on the top-right corner, identical scrap shape and tape position in all four cells.
CAMERA: cells 1, 3 and 4: three-quarter view from the front-left, 30 degrees above. Cell 2: eye-level front view, slightly above (about 15 degrees), both people three-quarter turned toward the object between them.
CELL 2 LAYOUT (left to right in the picture): the guide, the rover on a low tray, the child, with the open purple tub at the far right edge. Both sit cross-legged on the floor on a rug that is inside the paper scrap.
CELL 2 ACTIONS (one action per person): the CHILD holds the purple four-wheeled rover steady on the tray with their left hand and tightens one wheel with a yellow-handled screwdriver in their right hand (in the picture the screwdriver is in the hand nearer the guide, which is the child's right hand, and the steadying hand is the one nearer the tub).state it from the camera: the screwdriver hand is the one nearer the guide). The CHILD'S eyes are on the wheel. The GUIDE sits one step back, leaning slightly forward with both hands resting on their own knees, eyes on the rover, a small relaxed smile. The guide holds nothing and touches nothing. Neither person looks at the camera.
CELL 2 STATE = STORY: the rover is nearly finished (three wheels on, the fourth being fitted), the tub beside the child is open with two empty compartments, the screwdriver is in use, no other tools out.
CELL 2 PEOPLE: simple friendly A-03 faces (dot eyes, small mouth), the child about 8 years old, the guide an adult, hair dark, skin tone the same as in the A-01 and A-03 references. Hands have five fingers each; the child's two hands are both clearly doing something (steadying, turning).
COUNTS: cell 1 one tub, two latches, one tag, two arrows. Cell 2 two people, one rover with 3 wheels attached plus 1 being fitted, one screwdriver, one open tub. Cell 3 one book, one notebook, one pencil, one ruler, one eraser. Cell 4 one house, one door, one window.
COLOUR: exactly one violet accent per cell besides the tape: cell 1 the tub, cell 2 the tub and the rover are purple (the tub is the only large violet), cells 3 and 4 none.
NEGATIVES: no text, letters, numbers or logos anywhere, no screens or phones, no prices, no glow, no shadows outside the scrap, no extra people, no animals, no stars or sparkles.

## Prompt (paste with the three references attached)
"Using the attached images as the exact style reference (hand-inked dark navy outline, flat watercolour washes with faint paper grain, objects on an irregular torn cream/sand paper scrap with a strip of violet washi tape on the top-right corner, the same scrap shape and tape in all four cells), create ONE 2048x1536 transparent image containing a 2x2 grid of four 1024x768 cells. Cell 1 (top-left): a closed purple kit tub with two white latches on a small doormat, a small blank cream paper tag tied to its handle, and two curved dashed navy arrows beside it, one pointing toward the mat and one pointing away; no people; three-quarter view from the front-left, 30 degrees above. Cell 2 (top-right): eye-level front view, slightly above, of an adult guide in a plain Soft Peach (#F2AC94) polo with no logo and a child about eight years old, both sitting cross-legged on a rug, with a purple four-wheeled rover with yellow wheels on a low tray between them and an open purple kit tub with two empty compartments at the far right; the child steadies the rover with their left hand and tightens the fourth wheel with a yellow-handled screwdriver in their right hand, eyes on the wheel, three wheels already attached; the guide sits one step back leaning slightly forward, both hands resting on their own knees, eyes on the rover, a small relaxed smile, holding nothing; neither looks at the camera; simple friendly faces, five fingers on every hand. Cell 3 (bottom-left): three-quarter view of an open book on the left and an open notebook on the right containing a half-finished drawing of a plant with two arrows and wavy lines standing in for writing, a pencil resting on the notebook, a ruler beside it, and a small pink eraser with a few crumbs; no people, no readable letters or numbers. Cell 4 (bottom-right): three-quarter view of a small house drawn only with thin dashed navy lines, very pale cream fill, one closed door, one window, nothing inside and nothing in front of it; no people and no symbols. No text, numbers or logos anywhere, no screens, no glow, no shadows outside the paper scrap, no stars or sparkles."

## Checks I run on delivery
Cell 1 reads as delivered-and-collected, no people. Cell 2: the child's hands (left steadying, right turning), eyes on the wheel, three wheels on and one being fitted, guide hands on knees and not touching anything, no one looking at the camera, five fingers per hand, uniform plain peach with no logo. Cell 3: the drawing is unfinished and the "writing" is not legible letters. Cell 4: dashed lines only, nothing implying people or care. No text anywhere, scrap and tape identical across cells, clean alpha. Each slice about 45 KB at 560x420. Wiring: swap `ServiceArt` in `Interactive.tsx` for `next/image` of `A-07-{kit,guided,academic,care}.webp`, keep the Planned tags and the "no enquiry route" note for care, and check the 220 px column and a 390 px frame.

## A-07 verdict: accepted and live (2026-12-15)
All four cells pass the story checks. Kit: closed purple tub, two latches, tag on the handle, one dashed arrow in and one out, doormat, no people. Guided: child with curly hair tightens a wheel with a yellow screwdriver in one hand and steadies the rover with the other, eyes on the work; guide sits back with hands resting, in a plain Soft Peach polo, no logo; rover has four wheels and two sensor eyes; open tub beside them; nobody looks at the camera; hands read correctly. Academic: open book, notebook with an unfinished plant drawing and wavy lines (no legible text), pencil, ruler, eraser, no people. Care: dashed house only, empty, no people or symbols, so it reads as not built. No text anywhere, scrap and tape identical, clean alpha after dropping alpha below 70.
Not met, accepted: in cell 2 the child is on the left and the guide on the right (the ask had the reverse), the tub sits beside the guide, the guide looks at the child rather than the rover, and the tub is shown fully empty. Cell 3 has a lilac bookmark and an orange book cover, a small extra accent.
Live as `public/mentis/home/A-07-{kit,guided,academic,care}.webp` (560x420, 35 to 61 KB). `ServiceArt` in `components/mentis-home/Interactive.tsx` now renders `next/image` with per-mode alt text; the four code-drawn SVGs are removed; Planned tags and the care "no enquiry route" note are unchanged.

---

# A-21 ask: five role pictograms for the guide pathway

Slot: the stair-step list in the Careers section (`CAREER_PATH` in `lib/mentis-home/content.ts`, rendered as `.mh-stairs` in `app/mentis/home/page.tsx`). Each step has a role title and one line; a small pictogram goes at the top of each step, shown about 56 px (112 px on retina). They are decorative, because the title beside them already names the role, and the page says the pathway is illustrative and still being designed.

Rules for what the pictures must NOT claim: no graduation cap, certificate, medal, rosette, trophy, stethoscope, shield or badge (the page says tutoring and qualified childcare need their own competencies and are not automatic promotions, and nothing is accredited). No people, no faces, no text. They show tools and objects of the work, nothing about rank beyond the order.

Delivery: ONE 2560x512 transparent strip, five 512x512 cells left to right in pathway order, no paper scrap and no tape (these are small icons, not scenes). I slice, resize to 128 px and convert to WebP, about 5 KB each. Attach as references: the A-06 sheet (ink line, wash colours, the tub and rover designs) and `A-03-03-base-v2.webp`.

## Precision map
STYLE: the same hand-inked dark navy outline as A-06 but heavier and simpler for small size: outline about 6 px at 512, rounded ends, no hatching, no fine detail, at most 2 flat watercolour washes plus the outline per icon, faint paper grain only. Each icon is one centred object group filling about 70% of its cell, same visual weight across the five, nothing touching the cell edge, no shadow, no ground line.
PALETTE (washes only): violet #A98AD8, amber #F5B84C, coral #F28B6E, teal #5FB8A8, cream #FBF3DD. Use at most two per icon.
CELL 1, KIT ASSOCIATE (prepares, packs and returns kits): a purple kit tub, lid open and leaning back, holding three neat parts in black foam: a round sensor, a small board, a yellow wheel. One small hand-drawn amber tick mark floats at the top right. Nothing else.
CELL 2, CREATIVE FACILITATOR (leads hands-on sessions): a yellow-handled screwdriver crossed with a pencil in an X, one amber spark of three short ticks above the crossing. Nothing else.
CELL 3, ADVANCED INVENTION GUIDE (robotics, electronics and AI-assisted builds): the purple four-wheeled rover with yellow wheels, two round sensor eyes and a coral LED dot, three-quarter view from the front-left, one short antenna with a small teal dot on its top. Nothing else.
CELL 4, SPECIALIST (deep expertise in a subject or craft): a round magnifying glass, handle at the lower right, with a single teal leaf drawn large inside the lens. Nothing else.
CELL 5, LEAD MENTOR (trains and supports other guides): a small hand-held lantern with a violet frame and an amber glow shape inside, and three small circles, all the same size, evenly spaced in an arc above it, each with a short ink tick, as lights being passed on. Nothing else.
COUNTS: cell 1 three parts and one tick; cell 2 one screwdriver, one pencil, three spark ticks; cell 3 four wheels, two eyes, one LED dot, one antenna; cell 4 one magnifier, one leaf; cell 5 one lantern, three circles.
NEGATIVES: no text, letters, numbers or logos; no people or hands; no caps, certificates, medals, ribbons, trophies, stars, shields, hearts or crowns; no glow outside the lantern shape; no backgrounds; no stairs, arrows or ranking marks.

## Prompt (paste with the two references attached)
"Using the attached images as the style reference for the dark navy hand-inked outline, flat watercolour washes and faint paper grain, but heavier and simpler for small icon size (outline about 6 px at 512 px, rounded ends, no hatching, at most two flat washes per icon), create ONE 2560x512 transparent image containing five 512x512 icons in a row, left to right, each one centred object group filling about 70% of its cell, with no background, no ground line, no shadow, no paper scrap and no tape. Icon 1: a purple kit tub with the lid open and leaning back, holding three neat parts in black foam, a round sensor, a small board and a yellow wheel, with one small hand-drawn amber tick mark at the top right. Icon 2: a yellow-handled screwdriver crossed with a pencil in an X, with three short amber spark ticks above the crossing. Icon 3: the purple four-wheeled rover with yellow wheels, two round sensor eyes and a coral LED dot, three-quarter view from the front-left, with one short antenna topped by a small teal dot. Icon 4: a round magnifying glass with its handle at the lower right and a single large teal leaf inside the lens. Icon 5: a small hand-held lantern with a violet frame and an amber glow shape inside, and three equal small circles in an arc above it, each with a short ink tick. Washes only from violet, amber, coral, teal and cream. No text, letters, numbers or logos, no people or hands, no caps, certificates, medals, ribbons, trophies, stars, shields, hearts or crowns, no arrows or stairs."

## Checks I run on delivery
Five cells, same stroke weight and visual size; the right objects and counts in each cell; each recognisable at 56 px (I will render them at that size before wiring); no accreditation symbols, no text, no people; at most two washes per icon; transparent cells with no halo on cream. Wiring: add an `aria-hidden` `next/image` pictogram (`A-21-{1..5}.webp`, 128 px) at the top of each `.mh-stairs` step with a small `ROLE_ICONS` list in `content.ts`, keep the pathway note unchanged, and check the stair layout on desktop and at 390 px.

## A-21 verdict: accepted and live (2026-12-15)
Passes. Five clean cells in pathway order: open purple tub with sensor, board and yellow wheel plus an amber tick; screwdriver crossed with a pencil and three spark ticks; the purple rover with antenna, two eyes, four wheels and a coral LED; magnifier with a teal leaf; violet lantern with an amber glow. Consistent heavy outline and visual weight, no text, no people, no accreditation symbols (no cap, medal, ribbon, shield, star or crown). Recognisable when rendered at 56 px. Minor: cell 5 shows three spark ticks above the lantern instead of three small circles (reads as a lit lantern, not "passing light on"); the delivered strip is 2000x667 rather than 2560x512, so I sliced by alpha gaps; four of five icons lean violet.
Live as `public/mentis/home/A-21-{1..5}.webp` (128 px, 5 to 8 KB), via an `icon` field on `CAREER_PATH` in `lib/mentis-home/content.ts`, an `aria-hidden` empty-alt `next/image` at the top of each `.mh-stairs` step, and `.mh-stair-icon` in the CSS. The icon added height that flattened the stair rise, so base heights went from 110 to 190 px plus 40 px per step (190, 230, 270, 310, 350), keeping the staircase climbing. Pathway note unchanged.

---

# A-21 round 2 ask: icons 2, 4 and 5 (roles that need people, and a neutral Specialist)

Why: round 1 icons name a domain but cannot show a relationship. Creative Facilitator ("leads hands-on sessions") and Lead Mentor ("trains and supports other guides") are about people working with people, and the Specialist leaf narrows "subject or craft" to nature. Icons 1 (Kit Associate) and 3 (Advanced Invention Guide) stay as delivered. Rule relaxed for this round only: simple FACELESS human silhouettes are allowed in cells 2 and 5 (the A-20 guide silhouette is the precedent). Everything else from the round 1 ask still holds: no text, no accreditation symbols (cap, certificate, medal, ribbon, trophy, star, shield, crown, heart), no arrows or stairs, no touching between adult and child.

Delivery: ONE 1536x512 transparent strip, three 512x512 cells in this order: Creative Facilitator, Specialist, Lead Mentor. No scrap, no tape. I slice, resize to 128 px and replace `A-21-2`, `A-21-4`, `A-21-5`. Attach as references: the round 1 icon strip (line weight, washes, rover, tub) and `A-07-guided.webp` (the peach polo and the guide and child pairing).

## Precision map
STYLE: identical to round 1: dark navy outline about 6 px at 512, rounded ends, no hatching, at most two flat washes per icon, faint paper grain, one centred group filling about 70% of the cell, same visual weight as the round 1 icons, no ground line, no shadow.
FIGURES (cells 2 and 5): simple rounded silhouettes drawn with the same outline: round blank head (cream wash, NO eyes, mouth, nose, ears or hair detail, just a small solid navy hair cap shape on top), a rounded torso, short tube arms with no fingers drawn (hands as small rounded ends), legs as one block each. Adult proportions: head about one seventh of body height. Adults wear the plain Soft Peach (#F2AC94) polo shape with a simple collar notch, no logo, no text, dark ink (#1E1A33) trousers. The child (cell 2 only) wears an amber (#F5B84C) tee, head about one fifth of body height, 60% of the adult's height.
CELL 2, CREATIVE FACILITATOR (leads hands-on sessions): front view, eye level. Adult on the left, child on the right, both seated cross-legged on the ground, bodies turned slightly toward the middle and heads tilted down. Between them in front on the ground: the purple four-wheeled rover (yellow wheels, two round sensor eyes, one coral LED dot), about the size of the child's torso. The CHILD leads: both of the child's arms reach to the rover and both hand-ends rest on its top. The ADULT guides: one arm (the one nearer the rover) extends toward the rover with the hand-end pointing at it, the other arm rests on the adult's own knee. The adult and child do not touch each other. No tools, no tub, no sparks.
CELL 4, SPECIALIST (deep expertise in a subject or craft): a round magnifying glass, violet frame, handle at the lower right, with ONE large amber gear (8 teeth, a round centre hole) filling the lens, slightly clipped by the lens edge to show it is being looked at closely. Nothing else. No leaf, no plant.
CELL 5, LEAD MENTOR (trains and supports other guides): front view, standing. Four adult silhouettes in peach polos in a loose row: three at 85% height on the right side, evenly spaced and facing left toward the fourth, and one at 100% height on the left, slightly in front of them, facing right. The tall one's near arm is extended toward the three with an open palm (hand-end flat, fingers not drawn); the other arm hangs at the side. The three stand relaxed, arms at their sides, heads turned slightly toward the tall one. All four wear identical peach polos. No lantern, no tools, no tub, no clipboard.
COUNTS: cell 2 two figures, one rover with four wheels, two eyes and one coral dot; cell 4 one magnifier, one gear with eight teeth; cell 5 four figures (one tall, three shorter).
NEGATIVES: no faces or facial features of any kind, no text, letters, numbers or logos, no skin shading or shadows, no tools or sparks, no accreditation symbols, no hearts, no arrows, no stairs, no background.

## Prompt (paste with the two references attached)
"Using the attached round 1 icon strip as the exact style reference (dark navy outline about 6 px at 512 px with rounded ends, flat watercolour washes with faint paper grain, at most two washes per icon, one centred group filling about 70% of each cell) and the attached A-07 guided image for the plain Soft Peach polo, create ONE 1536x512 transparent image containing three 512x512 icons in a row with no background, no ground line, no shadow, no paper scrap and no tape. Human figures are simple faceless silhouettes: a round cream head with no eyes, mouth, nose or ears and only a small solid navy hair cap, a rounded torso, short tube arms with no fingers, adult proportions with the head about one seventh of the body height; adults wear a plain Soft Peach (#F2AC94) polo with a collar notch and no logo, and dark ink trousers. Icon 1: an adult in a peach polo on the left and a child in an amber tee, 60% of the adult's height with a head about one fifth of the body, on the right, both seated cross-legged on the ground, bodies turned slightly toward each other with their heads tilted down, with the purple four-wheeled rover with yellow wheels, two round sensor eyes and a coral LED dot on the ground between them in front; both of the child's arms reach the rover with the hand-ends resting on top; the adult's nearer arm extends toward the rover with the hand-end pointing at it and the other arm rests on the adult's own knee; the two do not touch. Icon 2: a round magnifying glass with a violet frame and the handle at the lower right, with one large amber eight-tooth gear with a round centre hole filling the lens, slightly clipped by the lens edge; no leaf. Icon 3: four standing adult silhouettes in identical peach polos in a loose row, one at full height on the left slightly in front, facing right, with its nearer arm extended toward the others with an open palm and the other arm at its side, and three at 85% height on the right, evenly spaced, facing left with arms at their sides and heads turned slightly toward the tall one. No faces or facial features, no text, letters, numbers or logos, no tools, sparks or arrows, no caps, certificates, medals, ribbons, trophies, stars, shields, crowns or hearts, no lantern, no stairs."

## Checks I run on delivery
Figures faceless (no eyes, mouth, nose, ears); adult and child clearly different sizes and not touching; child's two hands on the rover and the adult pointing, not holding; cell 5 reads as one leader facing three others, with the three clearly adults (not child proportions); gear has eight teeth and fills the lens; same weight and size as icons 1 and 3; no accreditation symbols, no text, clean transparent edges; each recognisable at 56 px. Wiring: replace `A-21-2/4/5.webp` in place (same filenames would hit the Next image cache, so rename the new ones `A-21-2-v2`, `A-21-4-v2`, `A-21-5-v2` and update `CAREER_PATH`).

## A-21 round 2 verdict: accepted and live (2026-12-15)
Passes at 56 px. Creative Facilitator: faceless adult in a peach polo pointing at the rover, child in an amber tee with a hand on it, both seated, rover with four wheels, two eyes and a coral dot; reads as "a guide alongside a child building". Specialist: violet magnifier with one amber eight-tooth gear, no leaf, neutral across subjects. Lead Mentor: one taller peach-polo adult facing three others with an open palm; reads as one leading a group. All faceless, no text, no accreditation symbols, same outline weight as icons 1 and 3.
Not met, accepted: in cell 2 the adult's and child's crossed legs overlap (the ask said no touching; arms do not touch), the adult fills much of the cell, and the child has curly hair rather than a plain cap; in cell 5 the three shorter adults overlap each other and face the camera instead of turning toward the leader, their heads are large so they read slightly stubby (not childlike at 56 px), and the narrow group renders visually smaller than the other four icons.
Live as `public/mentis/home/A-21-{2,4,5}-v2.webp` (128 px, 6 to 7 KB), `CAREER_PATH` updated; round 1 icons 1 and 3 unchanged; the old A-21-2, A-21-4, A-21-5 files are now unreferenced.

---

# A-20 ask: empty guide-profile placeholder

Slot: the dashed "Guide profiles" card in the Trust section (`.mh-guide-ph` in `app/mentis/home/page.tsx`). Today it is text only: "Profiles will appear here only when real, verified guides exist. We won't show illustrative people as if they were employees." The picture must support that sentence, not undermine it.

DESIGN RULE: it must look like an EMPTY RESERVED SLOT, not like a guide. So it is a dashed outline silhouette in the same visual language as the dashed "not built yet" house in A-07 cell 4: no uniform, no peach polo, no colour wash on the figure, no hair, no ears, no face, no logo, no name tag. Nothing that could be read as a real, hired, or screened person, and no tick, shield, badge or star (nothing here is verified).

Delivery: ONE 800x1000 (4:5) transparent PNG, one image only. I resize to 240x300, convert to WebP (about 10 KB) and place it at the top of the card, decorative (empty alt), centred on phones. Attach as references: `A-07-care.webp` (the dashed line weight and dash rhythm, and the paper scrap) and `A-21-5-v2.webp` (the figure proportions only; do not copy the colours).

## Precision map
STYLE: thin dark navy hand-inked DASHED line only (dash and gap about equal, about 8 px at 800 wide, line about 5 px, rounded ends), faint paper grain, like the A-07 dashed house. Fill: very pale cream (#FBF3DD) inside the frame and inside the silhouette, nothing else. No other colours, no violet, no amber.
COMPOSITION (4:5 portrait): a rounded-rectangle portrait frame (corner radius about 6% of the width) filling about 80% of the width and 80% of the height, centred, drawn dashed. Inside it, a head-and-shoulders silhouette: a plain round head (no neck detail, no hair, no ears, no face) above a smooth rounded shoulder shape that is cut off by the bottom edge of the frame, centred horizontally, head about 22% of the frame height, shoulders about 55% of the frame width. The silhouette is also dashed, with the same dash rhythm, so the whole picture reads as a drawn-in-outline "photo goes here".
NO paper scrap behind it and no washi tape (the card already has a dashed border; a scrap would compete). Transparent background.
COUNTS: one frame, one head, one shoulder shape. Nothing else.
NEGATIVES: no text, letters, numbers or logos; no hair, ears, face or eyes; no clothing details, collar, polo or lanyard; no tick, shield, badge, star, heart or medal; no colour other than the navy line and pale cream; no glow, no shadow; no plus sign or camera icon.

## Prompt (paste with the two references attached)
"Using the attached A-07 care image as the style reference for the thin dark navy hand-inked DASHED line (dash and gap about equal, rounded ends, faint paper grain) and the attached A-21 icon only for the figure proportions, create ONE 800x1000 transparent image: a rounded-rectangle portrait frame, drawn only with a dashed navy line, filling about 80% of the width and height and centred, with a very pale cream (#FBF3DD) fill, and inside it a plain head-and-shoulders silhouette also drawn with the same dashed line and the same pale cream fill: a round head with no hair, ears or face, above smooth rounded shoulders that are cut off by the bottom edge of the frame, centred, the head about 22% of the frame height and the shoulders about 55% of the frame width. No paper scrap, no tape, no background. No text, letters, numbers or logos; no clothing details, collar, polo or lanyard; no tick, shield, badge, star, heart or medal; no colours other than the navy line and the pale cream; no glow, no shadow, no plus sign or camera icon."

## Checks I run on delivery
Reads as an empty "photo goes here" slot and not as a person; entirely dashed, no solid lines; no face, hair, ears, clothing details or colour on the figure; nothing implying verified or approved (no tick, shield, star); no text; pale cream only; clean alpha with no halo on the card colour; about 10 KB at 240x300. Wiring: add the image above the "Guide profiles" hand text inside `.mh-guide-ph` (`alt=""`, centred, max 120 px wide on desktop and 96 px on phones), leave the card text unchanged, and check it at 390 px.

## A-20 verdict: accepted and live (2026-12-15)
Passes. A rounded portrait frame and a head-and-shoulders silhouette, both drawn only in the thin navy dashed line (same language as the A-07 dashed house), pale cream fill, shoulders cut by the frame's bottom edge, no hair, ears, face, clothing, colour, tick, shield or star, no text, transparent background. It reads as an empty "photo goes here" slot, not a person, which fits the card text. Minor: the head is about a third of the frame height instead of 22 percent (more avatar-like); a few dashes cross at the neck. Live as `public/mentis/home/A-20-profile-slot.webp` (242x300, 9.6 KB) at the top of `.mh-guide-ph` (`alt=""`, 112 px on desktop, 96 px at 900 px and below, centred); the card text is unchanged. Checked on desktop.

---

# A-19 ask: child pointing at the robot (AI section)

Be clear about the slot first: this is the least obviously placed asset. The AI section (`#ai`, dark) already tells its story in three coded columns: the child's idea in speech bubbles, simplified instructions as code, and the robot moving. A photo must not repeat that story (repetition rule). The one thing none of the three columns shows is the GUIDE'S ROLE in column 2 ("Simple instructions, with a guide"), and the page promises that AI use is "supervised by the guide". So the photo's single job is: a child directing a robot while an adult works alongside at a laptop. It sits inside column 2, under "Simplified and illustrative.", about 240 px wide, with the caption "Illustrative image, not a real family or guide." in the usual small text.

The page also says "no screen sessions". So the laptop must be incidental: its screen faces away from the camera, only an edge and the guide's resting hand are visible, and the photo's focus is the child's hand and the robot.

Delivery: ONE photograph, 4:5 portrait, 1200x1500, no alpha; I resize to 480x600 WebP, about 40 KB. Attach as references: `A-01-hero-v2.webp` (warm window light and the guide's peach polo), `A-17-desk.webp` (the table, the child's look) and `A-07-guided.webp` (the rover design).

## Precision map (PRECISION CHECKLIST)
1. CAMERA: eye level with the table top, from the child's right side at about 30 degrees, portrait 4:5, shallow depth of field. Light as in A-01: warm early-evening window light from the left, soft, no flash.
2. SEATING: the child sits on a low stool at the left edge of the frame, only the right arm, right shoulder and the side of the torso visible, cropped below the chin so NO FACE is visible. The guide sits at the right background, mostly out of frame and out of focus: only a peach sleeve, forearm and hand visible.
3. HANDEDNESS: the CHILD'S RIGHT hand points; the child's LEFT hand rests flat on the table edge, out of focus, partly in frame. The GUIDE'S RIGHT hand rests lightly on the laptop's trackpad; the left hand is out of frame.
4. ARM CONTINUITY: the child's right forearm comes out of a short yellow tee sleeve at the left edge, continuous shoulder to hand, no extra arms. The guide's forearm comes out of the Soft Peach (#F2AC94) polo sleeve and runs continuously to the hand on the laptop.
5. OBJECT ORIENTATION: the robot stands in the centre of the frame, on the table, FACING the child (its two round sensor eyes pointing to the camera-left, toward the child's hand). It is the purple four-wheeled rover with yellow wheels from A-07, with one thin extra arm raised on top, a coral LED lit. The laptop sits at the right background, half open, its back and edge toward the camera and its screen facing away from the camera so nothing on the screen is visible.
6. COUNTS: one child's hand with the index finger extended and the other four fingers curled loosely, the finger about 15 cm from the robot's raised arm, NOT touching it; one robot with four wheels, two eyes, one raised arm; one laptop; one guide hand on the trackpad; no other objects except a small amber pencil on the table.
7. OBJECT STATE = STORY STATE: the arm is raised mid-wave (the robot is currently running), the LED is lit, the child is giving it a direction. Nothing is mid-build: there are no loose parts, screws or tools on the table.
8. ONE ACTION PER PERSON: the child points; the guide rests a hand on the trackpad. Nobody types, nobody touches the robot.
9. ENGAGEMENT BY POSTURE: the child leans forward from the waist toward the robot, shoulder forward; the guide's posture is relaxed and supportive, a half step back.
10. LAYOUT MAP (left to right): child's arm and shoulder at the left edge in the foreground, the robot centre, the laptop and the guide's hand at the right background, soft window light behind.
11. NEGATIVES: no face, no readable text anywhere, no screen content visible, no logos, no phone or tablet, no second child, no parent, no hands touching each other, no stock-photo smile, no extra fingers, no glow or lens flare.

## Prompt (paste with the three references attached)
"Photograph, portrait 4:5, 1200x1500, warm early-evening window light from the left as in the first attached image, shallow depth of field, camera at table height from the child's right side at about 30 degrees. At the left edge, only a child's right shoulder, upper arm and forearm in a short yellow tee sleeve are visible, cropped below the chin so no face is visible; the child leans forward from the waist and points with the right hand, index finger extended and the other four fingers curled loosely, the fingertip about 15 cm from the raised arm of a small purple four-wheeled robot with yellow wheels, two round sensor eyes and a lit coral LED (the rover from the third attached image) standing in the centre of the table, facing the child, its thin extra arm raised mid-wave; the child's left hand rests flat on the table edge, out of focus. In the right background, out of focus, a half-open laptop seen from its back with its screen facing away, and beside it a guide's right forearm in a Soft Peach polo sleeve, the hand resting on the trackpad, the guide sitting a half step back and relaxed, only the sleeve, forearm and hand visible. One small amber pencil on the table. No loose parts or tools. Nobody types and nobody touches the robot. No face, no text, no screen content, no logos, no phone or tablet, no extra fingers, no lens flare."

## Checks I run on delivery
No face visible; child's right hand with exactly five fingers, index extended and the rest curled, pointing and NOT touching; child's left hand on the table; one continuous arm per person; guide hand on the trackpad only; robot facing the child with raised arm, four wheels, two eyes, lit LED; laptop screen not visible and no readable text anywhere; no stray parts or tools; light and colour match A-01; no stock-photo look. Wiring: add an `<Image>` in `.mh-ai-col` column 2 under the "Simplified and illustrative." note with the caption "Illustrative image, not a real family or guide.", about 240 px wide, with alt text describing what is shown, then check the dark section at desktop and 390 px.

---

# Adventures (A-08 to A-12): method, state table and the A-08 ask

## What exists today
`AdventureArt` in `components/mentis-home/art.tsx` draws five code SVGs (house, pet, vault, plant, game; viewBox 200x150). `AdventureCard` in `Interactive.tsx` flips `is-on` on "See how it behaves" and CSS animates the parts, while the `.mh-demo` line (aria-live) prints the one-sentence demo from `ADVENTURES` in `content.ts`. The click-to-see-it-behave interaction is a promise on the page, so a single static picture per adventure would break it. The commissioned art therefore has to supply TWO STATES per adventure that I can swap.

## Method change from the original plan (and why)
The original asset table asked for 3 to 5 separate transparent layers per adventure (shell, door closed, door open, lamp off, lamp on). Do not do that. A-06 showed that separately generated images drift in camera, scale and scrap shape; stacked layers would visibly jitter. Instead:
1. STEP 1: generate the REST state as one finished picture.
2. STEP 2: send that same picture back to ChatGPT as an EDIT ("change only X, keep everything else identical"), the method that worked for the A-01 and A-05 edits. The result is the ACTIVE state.
3. I verify by differencing the two: everything outside the intended region should match, and I register them on the paper scrap's alpha bounding box before swapping. If drift is more than a few pixels after registration, ask for a re-edit.
The page then crossfades the two images (`is-on` toggles opacity; no transition under `prefers-reduced-motion`). The rest image carries the alt text; the active image is decorative because the `.mh-demo` line already announces the change in words.

## Common rules for all five (the page-wide rules plus the PRECISION CHECKLIST)
STYLE AND SIZE: A-06 ink-and-wash family on the same torn cream/sand scrap with the same violet washi tape on the top-right corner; ONE 1024x768 (4:3) transparent PNG per state; I resize to 600x450 WebP, about 40 KB each. The kit parts must be the A-06 designs: a small dark controller board, an ultrasonic sensor on a blue body with two round silver eyes, a motor block with a yellow wheel, a four-button pad, an LED strip with three dots. The same five parts reused in every adventure is the page's point ("one kit, five inventions"). NEVER show people with faces; no text, numbers or logos; no screens; no glow outside the small named lit parts; no price or purchase cues. Child-built feel: cardboard, craft paper, tape, visible simple joins, nothing slick.
WIRING (one adventure at a time, each verified before the next): `AdventureArt` renders the two images when the adventure has them, otherwise keeps the code SVG, so the page is never half-broken.

## State table
| Adventure | REST (step 1) | ACTIVE (step 2, edit of rest) | Demo line it must match |
|---|---|---|---|
| A-08 House | door closed, lamp off, LED dots pale, nobody at the door | door open, lamp lit, one coral LED lit, a paper cut-out visitor at the door | "A sensor notices someone approaching. The light comes on and the door swings open." |
| A-09 Robot pet | arm lowered, eyes open, LED dim | arm raised mid-wave, eyes as happy arcs, LED lit, two short motion ticks by the hand | "Something comes near. The pet blinks twice and waves." |
| A-10 Vault | lid closed, button pad unlit | lid lifted a crack with a warm seam, three gems peeking, buttons lit | "The right sequence is entered. The lock turns and the lid lifts." |
| A-11 Plant | green indicator, plant upright, dark soil | amber indicator, paler dry soil, leaves slightly drooped | "The soil dries out. The indicator changes from green to amber." |
| A-12 Challenge machine | LEDs off, score pips unlit | three LEDs lit in a row, score pips lit, one button pressed | "A button is pressed in time. The lights race along and the score lights up." |
A-18 (the robot-pet loop video) is deferred until A-09 is accepted, because it is built from the A-09 pet.

---

# A-08 ask: the house that knows you're home

Attach the A-06 sheet (ink line, scrap, tape, the five parts) and `A-03-03-base-v2.webp`.

## STEP 1: REST state
PRECISION MAP
CAMERA: three-quarter view from the front-left, 30 degrees above, as A-06 cell 1; the house centred, about 60% of the width, leaving room at its front-right for the visitor later.
THE HOUSE: a child-built cardboard model house: cream card walls with a visible tape seam, a flat-pitched coral roof, one window on the left wall with a plain cream card shutter, and ONE violet door in the front wall, closed. The door is hinged on its LEFT edge as seen from the camera, with a small yellow motor block mounted just inside the hinge side, a short yellow lever arm joining it to the door. The ultrasonic sensor (blue body, two round silver eyes) is fixed on the wall directly above the door, eyes facing out toward the camera.
LAMP AND LEDS: a small round lamp bulb on the roof peak, OFF: pale grey glass, no light. A three-dot LED strip along the roof's front edge, all three dots pale cream (OFF).
THE SCRAP: one torn cream/sand paper scrap behind the house with one violet washi-tape strip on its top-right corner. Nothing else on the scrap. NO visitor, no figure, no hands.
COUNTS: one house, one door, one window, one sensor with two eyes, one motor block with one lever arm, one lamp, three LED dots.
STATE = STORY STATE: the house is waiting: door shut, lamp dark, LEDs dark.
NEGATIVES: no text or numbers, no people or faces, no glow, no shadow outside the scrap, no extra parts.

PROMPT (step 1): "Using the attached images as the exact style reference (hand-inked dark navy outline, flat watercolour washes with faint paper grain, objects on an irregular torn cream/sand paper scrap with a strip of violet washi tape on the top-right corner, three-quarter camera from the front-left, 30 degrees above), create ONE 1024x768 transparent image: a child-built cardboard model house centred on the scrap, about 60% of the width, with cream card walls and a visible tape seam, a coral roof, one window on the left wall with a plain cream shutter, and one violet door in the front wall, closed, hinged on its left edge as seen from the camera, with a small yellow motor block just inside the hinge side joined to the door by a short yellow lever arm; an ultrasonic sensor with a blue body and two round silver eyes fixed on the wall directly above the door, eyes facing the camera; a small round lamp bulb on the roof peak, off, pale grey; a strip of three round LED dots along the roof's front edge, all pale cream, off. Nothing else on the scrap, no people, no hands. No text, numbers or logos, no glow, no shadow outside the paper scrap."

## STEP 2: ACTIVE state (send the accepted step 1 image back as an edit)
PROMPT (step 2): "Edit the attached image. Change ONLY these things: (1) the violet door is now open, swung outward toward the camera about 70 degrees on its left-edge hinge, with the yellow lever arm extended, and a warm amber (#F5B84C) wash on the inside of the doorway; (2) the roof lamp is now lit: amber glass with three short ink ticks around it; (3) the middle LED dot on the roof edge is now coral and lit, the other two stay pale; (4) a small flat paper cut-out visitor, a simple faceless cream-and-teal figure on a small stand about one third of the door's height, stands on the scrap in front of the closed-door position, a little to the right of the door, facing the house. Keep everything else exactly identical: the house position and size, the walls, roof, window, sensor, tape seam, the paper scrap and tape, the camera, the line weight. No text, no extra parts, no glow beyond the lamp and the doorway."

## Checks I run on delivery
Step 1: house centred, one closed door hinged left, lamp and LEDs off, sensor above the door, nobody present, no text. Step 2: differencing against step 1 shows changes only at the door, the lamp, the middle LED and the visitor; paper scrap and tape registered to the same pixels (within 4 px); the visitor faceless; door hinge side consistent; lamp has exactly three ticks; no new parts. Both: A-06 family, clean alpha, about 40 KB each at 600x450. Wiring: `A-08-house-rest.webp` and `A-08-house-on.webp` in `public/mentis/home/adventures/`, a crossfade in the card, the code SVG kept for the four adventures that do not have images yet.

## A-08 step 1 verdict: accepted (2026-12-15)
Passes the rest-state checks. One cardboard house, 1448x1086 transparent, on the A-06 torn scrap with violet tape top-right. One violet door, closed, hinge plates on its LEFT edge as seen from the camera; one window with a plain card shutter on the left wall; blue ultrasonic sensor with two round silver eyes above the door, facing the camera; yellow motor block with a grey bracket and a yellow lever arm touching the door on the hinge side; grey bulb on the roof peak, OFF; three-dot LED strip, dots pale cream. Nobody present, no hands, no text, no glow. Visitor space exists on the scrap in front of the door.
Deviations, accepted: the house is about 70 percent of the width, not 60; the LED strip is on the gable face under the roof edge, not along the roof edge; the motor sits OUTSIDE the wall to the left of the door rather than inside it; two thin red and yellow wires run from the sensor to the motor (nice kit detail, they must stay); the three LED dots are warm pale cream, so in step 2 the middle one must change clearly to coral to read as lit.
Keep this image as the exact source for step 2.

# A-08 step 2 ask: the ACTIVE state (send the accepted step 1 image back as an edit)

Attach the accepted step 1 image (the house on the scrap) as the image to edit. Do NOT attach other references this time, so the model has nothing to restyle.

PRECISION MAP
CHANGE 1, DOOR: the violet door swings OPEN outward toward the camera by about 70 degrees on its left-edge hinges (the hinge plates stay where they are). The yellow lever arm is now extended so its tip stays joined to the door. The doorway shows a warm amber (#F5B84C) wash inside, with the door's inner face a lighter violet.
CHANGE 2, LAMP: the roof bulb is now lit: amber glass instead of grey, with three short navy ink ticks radiating above and to each side of it. Nothing else glows.
CHANGE 3, LED: the middle dot of the three-dot LED strip becomes coral and clearly lit; the left and right dots stay exactly as in the original.
CHANGE 4, VISITOR: add ONE small flat paper cut-out visitor standing on the scrap in front of the house, a little to the right of the door and out of the door's swing: a simple faceless figure (round blank cream head, small navy hair cap, teal body) fixed to a small cream card stand, about one third of the door's height, facing the house. Nothing in its hands.
KEEP IDENTICAL (do not redraw): the house position, size and angle; walls, roof, tape seams, corrugated roof edge; the window and shutter; the blue sensor with its two silver eyes; the red and yellow wires; the yellow motor block and bracket; the paper scrap shape and edge; the violet tape; the camera; the line weight and colours of everything not listed above.
COUNTS: one open door, one lit bulb with three ticks, one lit LED (middle only), one visitor.
NEGATIVES: no text or numbers, no extra people, no face on the visitor, no hands, no extra glow, no change to the scrap.

PROMPT (step 2): "Edit the attached image. Change ONLY these four things. (1) The violet door is now open, swung outward toward the camera about 70 degrees on its left-edge hinges, with the yellow lever arm extended and still joined to the door, a warm amber wash inside the doorway and a lighter violet on the door's inner face. (2) The grey bulb on the roof peak is now lit: amber glass with three short navy ink ticks around it. (3) The middle of the three LED dots on the strip is now coral and lit; the other two stay exactly as they are. (4) Add one small flat paper cut-out visitor, a faceless figure with a round blank cream head, a small navy hair cap and a teal body on a small cream card stand, about one third of the door's height, standing on the paper scrap in front of the house a little to the right of the door, facing the house, holding nothing. Keep everything else exactly identical to the attached image: the house position, size and angle, walls, roof, window, sensor, wires, motor block, the paper scrap and tape, the camera and the line weight. No text, no numbers, no extra glow, no other changes."

## Checks I run on delivery (step 2)
Difference against step 1 after registering on the scrap's alpha bounding box (within 4 px): changes only at the door, the bulb, the middle LED and the visitor; the scrap, tape, wires, sensor, window and roof unchanged; door hinged on the left and open outward; lever arm still touching the door; bulb has exactly three ticks; only the middle LED lit coral; one faceless visitor, not overlapping the swing; no text. If the drift is larger than a few pixels or other parts changed, ask for a re-edit.

## A-08 step 2 verdict: accepted with registration, live (2026-12-15)
Content passes all four changes: door open outward on its left hinges with the lever arm still joined and an amber doorway; roof bulb amber with exactly three ticks; only the middle LED coral; one faceless paper visitor (cream head, navy cap, teal body, card stand) to the right of the door, out of the swing. Left and right LED dots, wires, sensor, window and tape unchanged in content. No text.
Not met: "everything else identical". The model regenerated the picture rather than editing it in place: 53 percent of pixels differ at zero offset, the scrap is about 1 percent larger, and the house body sits about 15 to 20 px lower while the roof barely moves, so a mid-fade shows doubled wall and roof lines. Mitigation: best-fit registration (scale 1.004, shift 4 and 12 px at 1448 wide) brought the mean difference from 24.9 to 17.9 (the remainder includes the real changes), and at the card's 226 px display width the residual is about 3 px, further hidden by the sequence (the active picture fades in over 0.3 s while the rest picture stays underneath, then drops out). Lesson for A-09 to A-12: the edit method does not give pixel-identical output, so the ask should also say "do not move or rescale anything" and I should always register before export.
Live as `public/mentis/home/adventures/A-08-house-{rest,on}.webp` (480x360, 25 and 26 KB). `ADVENTURE_IMAGES` in `components/mentis-home/Interactive.tsx` swaps the picture for the house card (rest image carries the alt text, active image is `aria-hidden`), `.mh-adv-img*` rules in the CSS crossfade on `is-on` (no transition under reduced motion), and the other four adventures keep their code SVGs until they have images. Checked on desktop: rest, active, and the demo line; Reset checked. Not yet checked at 390 px.

---

# A-09 ask: My Robot Pet (STEP 1: REST state)

Page text this must match: card "My Robot Pet" (tags Robotics, Creativity, AI-assisted coding), blurb "Design a small robot companion, then teach it how to react", demo "Something comes near. The pet blinks twice and waves." The AI section's own line is "When someone comes near my robot, I want it to blink twice and wave." So the pet needs: something that notices (the sensor), eyes that can blink, and an arm that waves. It must also look like the SAME KIT as the house (A-08): same part designs, child-built cardboard feel. It must not look like the A-07 rover (that is a four-wheeled vehicle); this is a small standing companion.

Later reuse (not part of this ask): the same two states will also feed the AI section's column 3 ("The real robot moves"), and A-18 (the 2-second wave loop video) is built from the accepted active state.

Attach the A-06 sheet (parts, scrap, tape), `A-03-03-base-v2.webp`, and the accepted A-08 rest image (the house) so the line, colours and scrap match.

## Precision map
CAMERA: three-quarter view from the front-left, 30 degrees above, as the house. The pet's front faces the camera turned about 25 degrees toward the viewer's right, so its front and its left side show.
POSITION AND SPACE: the pet stands centred slightly LEFT of the scrap's centre, about 62% of the picture height, with clear scrap to its right (room for the arm to be raised later, kept below the violet tape) and clear scrap to its front-left (room for a paper visitor later). Nothing else on the scrap.
BODY: a child-built standing companion in cream cardboard with a visible tape seam. A rounded box body with a violet craft-paper panel on its belly (the only violet besides the tape). A smaller rounded box head on top, slightly wider than tall.
FACE: two large round pale-cream lamp eyes with a small navy dot pupil each, wide OPEN; a short curved navy mouth line drawn on the head. Nothing else on the face.
SENSOR: the blue ultrasonic sensor (two round silver eyes) fixed on the belly panel, centred, facing the camera, with two thin wires (one red, one yellow) running up the front into the head.
ARM: ONE arm only, on the viewer's RIGHT side of the pet: a yellow motor block at the shoulder with a yellow lever arm ending in a small cream card paddle hand. REST: the arm hangs DOWN along the body, pointing down and slightly outward, about 20 degrees from vertical.
ANTENNA: one short thin wire antenna on top of the head ending in a round LED, OFF (pale cream), centred on the head.
LEGS: two short stubby cream card legs with flat cream feet, standing evenly on the scrap, both feet visible. No wheels.
LEFT SIDE: no arm on the viewer's LEFT; just a plain cardboard side with a tape seam.
THE SCRAP: the same torn cream/sand paper scrap with the violet washi-tape strip at the top-right, as in A-06 and A-08. No visitor, no hands, no people.
COUNTS: one pet, one head, two eyes (open), one mouth line, one sensor with two silver eyes, two wires, one arm with one paddle, one antenna LED (off), two legs.
STATE = STORY STATE: waiting and calm: eyes open, arm down, LED off, nothing nearby.
NEGATIVES: no text or numbers, no people or faces other than the pet's, no glow, no motion marks, no extra arms, no wheels, no shadow outside the scrap, no extra parts.

## Prompt (paste with the three references attached)
"Using the attached images as the exact style reference (hand-inked dark navy outline, flat watercolour washes with faint paper grain, child-built cardboard objects on an irregular torn cream/sand paper scrap with a strip of violet washi tape on the top-right corner, three-quarter camera from the front-left, 30 degrees above, the same parts and cardboard look as the attached house), create ONE 1024x768 transparent image: a child-built standing robot pet made of cream cardboard with a visible tape seam, standing slightly left of the scrap's centre and filling about 62% of the picture height, its front turned about 25 degrees toward the viewer's right so its front and left side show. It has a rounded box body with a violet craft-paper panel on the belly, and a smaller rounded box head on top with two large round pale-cream lamp eyes with small navy dot pupils, wide open, and a short curved navy mouth line. A blue ultrasonic sensor with two round silver eyes is fixed centred on the belly panel facing the camera, with a thin red wire and a thin yellow wire running up the front into the head. On the viewer's right side there is ONE arm: a yellow motor block at the shoulder with a yellow lever arm ending in a small cream card paddle, hanging down along the body about 20 degrees from vertical. The viewer's left side has no arm, only a plain cardboard side with a tape seam. One short thin wire antenna on top of the head ends in a round LED that is off, pale cream. Two short stubby cream card legs with flat feet stand on the scrap, no wheels. Leave clear scrap to the pet's right and to its front-left. Nothing else on the scrap: no people, no hands, no visitor. No text, numbers or logos, no glow, no motion marks, no shadow outside the paper scrap."

## Checks I run on delivery
Reads as a standing companion and not a vehicle; the five kit parts are recognisable (sensor with two silver eyes, yellow motor and lever arm, LED on the antenna, wires, cardboard body); eyes open, arm down, LED off; exactly one arm on the viewer's right with a paddle; two legs, no wheels; violet only on the belly panel and the tape; room on the right for a raised arm under the tape and room front-left for a visitor; same line, scrap and tape as A-08; no text; clean alpha. For step 2 I will ask: eyes as happy arcs, arm raised mid-wave about 60 degrees from vertical with two short motion ticks by the paddle, antenna LED coral and lit, the same faceless paper visitor from A-08 standing at the pet's front-left, and "do not move, rescale or redraw anything else".

## A-09 step 1 verdict: accepted (2026-12-15)
Passes the rest-state checks. 1448x1086 transparent, A-06 scrap and violet tape at the top-right. A standing cardboard companion with a tape seam, not a vehicle: rounded box body with a violet belly panel (the only violet besides the tape), a smaller box head with two large round pale-cream eyes (navy dot pupils, wide open, looking toward the viewer's right) and a curved mouth line; the blue ultrasonic sensor with two silver eyes centred on the belly with red and yellow wires running up into the head; ONE arm on the viewer's right, a yellow motor block at the shoulder with a yellow lever arm and a cream card paddle hanging down about 25 degrees from vertical; a plain left side with tape seams; antenna with a grey-white ball (LED OFF, the same grey as the house bulb); two stubby legs with flat feet, no wheels. No text, no glow, no visitor.
Deviations, accepted: the pet fills about 79 percent of the picture height (asked 62); the antenna wire is red and yellow striped instead of a plain wire; the wires meet the head at the neck. Space check for step 2: there is a large empty scrap area to the right of the pet (under the tape) for the raised arm and for the visitor; the front-left area is too narrow for a visitor, so the visitor goes to the right-front instead, which also makes the story read: the pet waves at someone, and its pupils already look that way.

# A-09 step 2 ask: ACTIVE state (send the accepted step 1 image back as an edit)

Attach ONLY the accepted step 1 image. No other references.

## Precision map
CHANGE 1, EYES: the two round cream eye discs stay exactly where and as big as they are, but the navy pupils disappear and each disc now shows one upward-bulging navy arc (like ^ ^, closed happy eyes), centred in the disc.
CHANGE 2, ARM: the yellow motor block at the shoulder stays exactly where it is. The yellow lever arm, with the same length and shape and the same cream card paddle, pivots at the shoulder up to about 60 degrees from vertical, pointing up and outward to the viewer's right, so the paddle is at about the height of the top of the head, clear of the head. Two short curved navy wave arcs sit just beyond the paddle, on its outer side.
CHANGE 3, ANTENNA LED: the grey-white ball on the antenna becomes coral and lit, with three short navy ink ticks around its top and sides (the same lit-bulb treatment as the house).
CHANGE 4, VISITOR: add ONE small flat paper cut-out visitor, the same as in the house picture: a faceless figure with a round blank cream head, a small navy hair cap and a teal body, standing on a small cream card stand. It stands on the open scrap in the right-front, a little to the right of the pet's right foot, facing the pet (toward the viewer's left), and low enough to be clear of the raised arm. Its head reaches about the bottom edge of the belly panel. Nothing in its hands.
KEEP IDENTICAL (do not move, rescale, recrop or redraw): the pet's position, size and angle; the head and body shapes, the violet belly panel, the tape seams, the sensor and its two silver eyes, the red and yellow wires, the mouth line, the legs and feet, the motor block; the paper scrap's shape, size and edges; the violet tape; the camera, line weight and colours. The canvas must stay the same size and the scrap must sit at exactly the same position.
COUNTS: two happy arcs, one raised arm with one paddle, two wave arcs, one lit LED with three ticks, one visitor.
NEGATIVES: no text or numbers, no second arm, no face on the visitor, no extra glow, no change to the scrap, no new parts.

## Prompt (step 2)
"Edit the attached image. Change ONLY these four things. (1) The two round cream eyes keep their position and size, but the navy pupils are removed and each eye now shows one upward-bulging navy arc, like closed happy eyes. (2) The yellow lever arm with its cream card paddle, the same length and shape, pivots up at the shoulder motor block to about 60 degrees from vertical, pointing up and outward to the viewer's right, with the paddle about level with the top of the head and clear of it, and two short curved navy wave arcs just beyond the paddle; the motor block itself does not move. (3) The grey-white ball on the antenna becomes coral and lit, with three short navy ink ticks around it. (4) Add one small flat paper cut-out visitor, a faceless figure with a round blank cream head, a small navy hair cap and a teal body on a small cream card stand, standing on the open scrap in the right-front, a little to the right of the pet's right foot, facing the pet, low enough to be clear of the raised arm, its head about level with the bottom of the belly panel, holding nothing. Keep everything else exactly identical: do not move, rescale, recrop or redraw the pet, the sensor, the wires, the violet belly panel, the legs, the paper scrap, the violet tape, the camera or the line weight. Keep the same canvas size, with the scrap at exactly the same position. No text, no numbers, no extra glow, no other changes."

## Checks I run on delivery (step 2)
Register on the scrap and difference against step 1: changes only at the eyes, the arm and wave arcs, the antenna ball and ticks, and the visitor; the pet's body, sensor, wires, belly panel and legs unchanged within a few pixels (this time I expect less drift, since the ask says so; if the pet moved or rescaled I will register it and, if it is still off, ask for a re-edit). The arm is the same length and shape as in step 1 and pivots at the same shoulder block; paddle clear of the head and of the tape; happy arcs are in the same two eye discs; LED coral with exactly three ticks; one faceless visitor, not under the arm. Wiring: `A-09-pet-rest.webp` and `A-09-pet-on.webp` in `public/mentis/home/adventures/`, added to `ADVENTURE_IMAGES`; afterwards the AI section's column 3 can show the same two images on its existing loop, and A-18 is built from the active image.

## A-09 step 2 verdict: accepted, live (2026-12-15)
Passes all four changes: both eyes are now happy upward arcs in the same cream discs (pupils gone); the yellow lever arm, same length and paddle, pivots at the same shoulder block to about 60 degrees from vertical with the paddle level with the top of the head, clear of the head and the tape, and two curved wave arcs beyond it; the antenna ball is coral with exactly three ink ticks; one faceless paper visitor (cream head, navy cap, teal body, card stand) stands at the right-front, facing the pet, clear of the arm. No text, no extra parts.
Drift test: the "do not move, rescale, recrop or redraw" line worked. Same 1448x1086 canvas, best registration is the identity (no scale or shift), and the mean grey-level difference over the unchanged body region is 7.0 (texture noise). Changed pixels are 4.45 percent of the canvas, all at the eyes, arm (old and new positions), antenna, visitor, plus 1 to 2 px outline jitter elsewhere and the tape edge. No registration was applied. For A-10 to A-12, keep that sentence in the ask.
Live: `public/mentis/home/adventures/A-09-pet-{rest,on}.webp` (480x360, 34 and 30 KB). The image logic moved from `AdventureCard` into `AdventureArt` in `components/mentis-home/art.tsx` (`ADVENTURE_IMAGES` now covers house and pet; adventures without images keep the code SVG), so the card and the AI section always show the same artwork. Card: crossfade on `is-on` with "See how it behaves" (demo line unchanged). AI section column 3 ("The real robot moves"): the active image loops over the rest image on a 3.6 s cycle while the section is on screen (`mh-pet-swap`, only when MotionRoot sets `.is-on`, so reduced-motion visitors see the rest picture). Checked on desktop: card swap and the loop (opacity samples 0 to 1 to 0). Not checked at 390 px. The old pet SVG, `.mh-wave` and `.mh-eye` CSS remain for the three adventures still on SVG art (the wave and eye rules are now only used by those SVG variants).
Open: A-18 (wave loop video) is now unblocked; the A-09 active image is its source. It is a recommended item, not essential, since the two-state crossfade already delivers the behaviour.

---

# A-10 ask: The Secret Treasure Vault (STEP 1: REST state)

Page text this must match: card "The Secret Treasure Vault" (tags Logic, Puzzles, Engineering), blurb "Build a vault that only opens for the right combination of clues", demo "The right sequence is entered. The lock turns and the lid lifts." So the vault needs: a clue (the puzzle), a way to enter a sequence (the button pad), a lock that turns (the motor), and a lid that lifts. It must be the SAME KIT as the house and the pet (button pad, motor with lever, LED strip, wires, small controller), child-built cardboard, not a slick safe. It must look different from the house (cream) and the pet (cream): the vault body is kraft-brown card with an amber lid.

Attach the A-06 sheet, the accepted A-08 rest image (house) and the accepted A-09 rest image (pet), so line, scrap, tape and the part designs match.

## Precision map
CAMERA: three-quarter view from the front-left, 30 degrees above, as the house and the pet. The vault is centred, about 58% of the width and 50% of the height, with about 15% empty scrap ABOVE it (room for the lid to lift later) and clear scrap to its right under the violet tape.
BODY: a child-built treasure-chest-style box in kraft-brown card with a visible tape seam on each visible corner, slightly rounded corners, wider than deep.
LID: a domed (curved) lid in amber craft paper, closed and flush on the body, hinged at the BACK with two small cream tape hinges (visible at the back edge). Nothing on top of the lid.
LOCK: a yellow motor block fixed on the front face, centred, close to the top edge. A yellow lever bolt lies HORIZONTALLY across the seam between lid and body, its tip resting in a small grey bracket on the lid, so it visibly locks the lid. No padlock, no keyhole.
BUTTON PAD: on the front face below the motor, a four-button pad: four round buttons in a row, each in a flat MUTED colour (dusty coral, dusty teal, dusty butter, dusty cream) meaning unlit, each carrying one small navy ink shape: triangle, circle, diamond, square, left to right. No numbers or letters.
LED STRIP: a three-dot LED strip on the front face between the motor and the buttons, all three dots pale cream (off).
WIRES AND CONTROLLER: a red wire and a yellow wire run from the button pad up to the motor; a small dark controller board with a few gold pins is fixed on the side face at the viewer's right, with a thin wire leading to the pad.
CLUE CARD: on the scrap at the front-left, flat on the ground, one small cream paper clue card (about 14% of the picture width) showing four small navy shapes in a row, in this exact order: triangle, circle, diamond, square. No words, no numbers.
THE SCRAP: the same torn cream/sand paper scrap and violet washi-tape strip at the top-right as A-06, A-08 and A-09.
COUNTS: one vault, one lid, two hinges, one motor block, one lever bolt, one bracket, four buttons (muted), three LED dots (off), two wires on the front, one controller board, one clue card with four shapes.
STATE = STORY STATE: locked and waiting: bolt across the seam, lid flush, buttons muted, LEDs off, clue card unsolved on the ground. Nothing inside is visible.
NEGATIVES: no text, letters or numbers; no padlock, key or keyhole; no gems or treasure visible; no glow; no people or hands; no shadow outside the scrap; no extra parts.

## Prompt (paste with the three references attached)
"Using the attached images as the exact style reference (hand-inked dark navy outline, flat watercolour washes with faint paper grain, child-built cardboard objects on an irregular torn cream/sand paper scrap with a strip of violet washi tape on the top-right corner, three-quarter camera from the front-left, 30 degrees above, the same kit parts as the attached sheet, house and robot pet), create ONE 1024x768 transparent image: a child-built treasure-chest-style vault centred on the scrap, about 58% of the width and 50% of the height, with about 15% empty scrap above it and clear scrap to its right. The body is kraft-brown card with visible tape seams on the visible corners and slightly rounded corners, wider than deep. The lid is a domed amber craft-paper lid, closed and flush, hinged at the back with two small cream tape hinges. A yellow motor block is fixed on the front face, centred near the top edge, with a yellow lever bolt lying horizontally across the seam between lid and body, its tip resting in a small grey bracket on the lid, locking it; no padlock and no keyhole. Below the motor, on the front face, a three-dot LED strip with all three dots pale cream (off), and below it a four-button pad of four round buttons in a row in flat muted colours (dusty coral, dusty teal, dusty butter, dusty cream), each with one small navy ink shape: triangle, circle, diamond, square from left to right. A red wire and a yellow wire run from the pad up to the motor. A small dark controller board with a few gold pins is fixed on the side face at the viewer's right with a thin wire leading to the pad. On the scrap at the front-left lies one small flat cream paper clue card showing four small navy shapes in a row, in the order triangle, circle, diamond, square. Nothing is visible inside the vault. No text, letters or numbers, no padlock, key or keyhole, no gems or treasure, no glow, no people or hands, no shadow outside the paper scrap."

## Checks I run on delivery
Reads as a child-built locked chest and not a safe or a house; kraft-brown body with an amber domed lid, clearly different from the cream house and pet; the five kit parts recognisable (motor with lever bolt, button pad, LED strip, wires, controller); bolt crossing the seam and locking the lid; four buttons muted with the shapes in the order triangle, circle, diamond, square, matching the clue card exactly; three LEDs off; lid flush with two hinges at the back; headroom above for the lid and room right of it under the tape; no text, no padlock; same line, scrap and tape as A-08 and A-09; clean alpha. For step 2 I will ask: lid lifted about 12 degrees at the front with a thin warm amber seam, the bolt swung out of the seam to vertical beside the motor, three gems (coral, teal, amber) peeking above the gap, the four buttons saturated and lit with a short ink tick above each, the three LEDs lit, and the same "do not move, rescale, recrop or redraw anything else; same canvas, scrap at exactly the same position" sentence that worked for A-09.

## A-10 step 1 verdict: accepted (2026-12-15)
Passes the rest-state checks. A child-built chest on the A-06 scrap with violet tape: kraft-brown card body with cream tape corner patches, domed amber lid closed and flush, two cream tape hinges at the back top. Yellow motor block on the front face near the top, yellow lever bolt lying horizontally across the lid seam with its tip toward a grey bracket on the lid, so it reads as locked; no padlock or keyhole. Three LED dots between motor and pad, all pale cream (off). Four-button pad with the shapes triangle, circle, diamond, square left to right, matching the clue card on the scrap at the front-left exactly (same four shapes, same order, no text). Red and yellow wires from the motor to the pad and from the pad to a small dark controller board with gold pins on the right side face. Headroom above the chest (about 250 px) and clear scrap to the right under the tape. No glow, no people, no text.
Deviations, accepted: the button colours are only moderately muted (the teal is quite saturated), so "lit" in step 2 must be shown with extra cues (brighter fill, white highlight, a short ink tick above each button), not only colour; there is a second grey bracket behind the motor on the left; the chest is about 53 percent of the width and 58 percent of the height (asked 58 by 50). Keep this image as the exact source for step 2.

# A-10 step 2 ask: ACTIVE state (send the accepted step 1 image back as an edit)

Attach ONLY the accepted step 1 image. No other references.

## Precision map
CHANGE 1, LID: the domed amber lid lifts at the FRONT by about 12 degrees, hinged at the back (the two cream tape hinges stay where they are, their tabs may tilt slightly with the lid). A thin warm amber (#F5B84C) wash shows in the gap along the front and the visible side edge of the lid.
CHANGE 2, GEMS: three small faceted gems show through the gap, partly hidden by the lid's front edge: coral, teal and amber, left to right, each with a few navy facet lines. Nothing else is visible inside.
CHANGE 3, BOLT: the yellow lever bolt swings UP about 40 degrees about its pivot on the motor block, so its tip is clear of the grey bracket on the lid; the bracket moves up with the lid. The motor block does not move.
CHANGE 4, BUTTONS: the four buttons are now lit: each button has a brighter, more saturated fill, a small white highlight, and one short navy tick above it. The shapes on the buttons stay the same (triangle, circle, diamond, square, left to right).
CHANGE 5, LEDS: the three LED dots on the front are now lit amber.
KEEP IDENTICAL (do not move, rescale, recrop or redraw): the chest's position, size and angle; the kraft-brown body, the tape corners, the motor block and its bracket on the left, the button pad plate, the red and yellow wires, the controller board on the right side, the clue card on the scrap at the front-left with its four shapes, the paper scrap's shape, size and edges, the violet tape, the camera, the line weight and colours of everything not listed above. The canvas must stay the same size and the scrap must sit at exactly the same position.
COUNTS: one lid lifted, three gems, one bolt swung up, four lit buttons with four ticks, three lit LEDs, one clue card unchanged.
NEGATIVES: no text, letters or numbers; no hands or people; no extra glow beyond the amber seam; no change to the scrap; no new parts; do not add anything to the clue card.

## Prompt (step 2)
"Edit the attached image. Change ONLY these five things. (1) The domed amber lid is lifted at the front by about 12 degrees, hinged at the back, with a thin warm amber wash showing in the gap along the front and the visible side edge; the two cream hinges at the back stay in place. (2) Three small faceted gems show through the gap, partly hidden by the lid's front edge, coral, teal and amber from left to right, each with a few navy facet lines. (3) The yellow lever bolt swings up about 40 degrees about its pivot on the yellow motor block so its tip is clear of the grey bracket on the lid, and the bracket moves up with the lid; the motor block itself does not move. (4) The four round buttons are now lit: each has a brighter, more saturated fill, a small white highlight and one short navy ink tick above it; the shapes on them stay triangle, circle, diamond, square from left to right. (5) The three LED dots on the front are now lit amber. Keep everything else exactly identical: do not move, rescale, recrop or redraw the chest body, the tape corners, the motor block, the button plate, the wires, the controller board, the clue card with its four shapes, the paper scrap, the violet tape, the camera or the line weight. Keep the same canvas size with the scrap at exactly the same position. No text, no numbers, no hands, no extra glow, no other changes."

## Checks I run on delivery (step 2)
Difference against step 1 (expect identity registration, as with A-09): changes only at the lid and its gap, the gems, the bolt and bracket, the four buttons and their ticks, and the three LEDs; the body, tape corners, motor block, plate, wires, controller board, clue card (still exactly triangle, circle, diamond, square), scrap and tape unchanged. Lid lifted about 12 degrees at the front with the hinges still at the back; exactly three gems in the order coral, teal, amber; bolt tip clear of the bracket; four ticks; three lit LEDs; no text. Wiring: `A-10-vault-rest.webp` and `A-10-vault-on.webp` added to `ADVENTURE_IMAGES` in `art.tsx` (card only; the vault is not in the AI section).

## A-10 step 2 verdict: accepted with small registration, live (2026-12-15)
Passes all five changes: the amber domed lid is lifted at the front with the two cream hinges still at the back and a warm amber seam in the gap; three faceted gems show through the gap in the order coral, teal, amber; the yellow lever bolt swung up and its tip is clear of the grey bracket, which moved up with the lid; the four buttons are lit (brighter fill, white highlight, one short ink tick above each) and still show triangle, circle, diamond, square; the three LEDs are lit amber. The clue card still shows triangle, circle, diamond, square in that order. No text, no hands.
Deviations, accepted: the bolt is swung about 60 degrees, not 40, and is drawn in front of the lid (it overlaps the lid's front, which reads as a lever raised toward the viewer); the lit buttons read mainly through the ticks and highlights because the step 1 colours were already fairly saturated.
Drift: the file came back 1447x1087 (not 1448x1086). My first difference check was wrong for that reason (I read the file at the wrong width and saw a triple ghost); the corrected check, with the file resized to 1448x1086, shows 10.4 percent changed pixels, confined to the lid, gems, bolt, buttons and LEDs, plus thin outlines of about 2 to 3 px of jitter elsewhere (including the clue card and tape). Best fit over the unchanged regions: scale 1.002, shift 2 px (mean grey-level difference 16.7 down to 14.3), applied before export. Lesson: always normalise the canvas size before differencing, and the "do not move" sentence helps but does not guarantee zero drift (A-09 7.0, A-10 about 14, A-08 about 18 on the same kind of measure).
Live: `public/mentis/home/adventures/A-10-vault-{rest,on}.webp` (480x360, 36 and 34 KB), `vault` added to `ADVENTURE_IMAGES` in `components/mentis-home/art.tsx` (card only). Checked on desktop: the card swaps on click and the demo line shows; also checked a 390 px frame (no horizontal overflow; the three commissioned cards and the AI-section pet render). Three of the five adventure cards now use commissioned art; the plant and challenge machine keep their code SVGs until A-11 and A-12.

---

# A-11 ask: The Plant With Feelings (STEP 1: REST state)

Page text this must match: card "The Plant With Feelings" (tags Nature, Sensors, Discovery), blurb "A sensor that tells you when your plant is thirsty", demo "The soil dries out. The indicator changes from green to amber." So the picture needs: a plant that visibly changes with its soil, a sensor in the soil, and an indicator that goes from green to amber. Same kit family as the house, pet and vault (blue sensor board, red and yellow wires, small controller, LED strip), child-built, no slick gadgets. This one has no motor or buttons; do not add any.

Attach the A-06 sheet, the accepted A-08 rest image (house) and the accepted A-10 rest image (vault), so line, scrap, tape and parts match.

## Precision map
CAMERA: three-quarter view from the front-left, 30 degrees above, as the house, pet and vault. Canvas 1024x768, 4:3, and keep it exactly that size.
LAYOUT (left to right): a small teal watering can at the front-left on the scrap; the potted plant centred slightly left; a small cardboard stand with the indicator at the right, under the violet tape. About 12% empty scrap above the plant (its leaves will droop later, not rise).
POT: a terracotta-coral flower pot with a flat rim, about 22% of the picture width, standing on the scrap.
SOIL (rest): dark, damp brown soil filling the pot to just under the rim, with three or four tiny pale glints to show wetness. Dark means wet.
PLANT (rest): ONE healthy plant with a main upright stem and six broad simple leaves, three on each side, in two fresh greens (light and mid), all leaves held UP and OUT, tips pointing upward, nothing bent. About 40% of the picture height above the pot.
SENSOR: a slim two-prong metal soil probe pushed into the soil at the pot's right side, with a small blue board with gold pads standing on top of the prongs, just above the rim, as the blue sensor in the earlier pictures. A red wire and a yellow wire run from the board over the rim and across the scrap to the stand on the right.
STAND AND INDICATOR: a small cardboard stand at the right (about 24% of the picture width) holding two things: (1) a small dark controller board with a few gold pins; (2) a grey indicator plate showing a three-dot light strip, left to right: GREEN, AMBER, CORAL. REST: only the GREEN light is lit (saturated, with a white highlight and three short navy ticks above it); the amber and coral dots are pale cream (off).
WATERING CAN: a small child-built watering can (teal card body, a short spout, a cream tape handle) standing empty at the front-left of the scrap, about 16% of the picture width. It appears unchanged in both states.
THE SCRAP: the same torn cream/sand paper scrap with the violet washi tape strip at the top-right as A-06, A-08, A-09 and A-10.
COUNTS: one pot, one plant with exactly six leaves (three per side), one soil surface, one probe with two prongs and one blue board, two wires (red, yellow), one controller board, one indicator plate with three dots (one lit green), one stand, one watering can.
STATE = STORY STATE: healthy and watered: soil dark and wet, leaves up, GREEN lit, can empty and idle. No water in the air.
NEGATIVES: no text, letters or numbers; no flowers, fruit or insects; no water drops in the air or on the leaves; no glow; no people or hands; no shadow outside the scrap; no motor, no buttons, no extra parts.

## Prompt (paste with the three references attached)
"Using the attached images as the exact style reference (hand-inked dark navy outline, flat watercolour washes with faint paper grain, child-built objects on an irregular torn cream/sand paper scrap with a strip of violet washi tape on the top-right corner, three-quarter camera from the front-left, 30 degrees above, the same kit parts as the attached sheet, house and vault), create ONE 1024x768 transparent image. On the scrap, left to right: a small child-built teal card watering can with a short spout and a cream tape handle, empty, at the front-left; a terracotta-coral flower pot with a flat rim, centred slightly left, filled to just under the rim with dark damp brown soil showing three or four tiny pale glints, holding one healthy plant with a main upright stem and exactly six broad simple leaves, three on each side, in two fresh greens, all held upright and outward with the tips pointing up, about 40% of the picture height above the pot; a slim two-prong metal soil probe pushed into the soil at the pot's right side with a small blue board with gold pads on top of it just above the rim, and a red wire and a yellow wire running from the board across the scrap to a small cardboard stand at the right; the stand holds a small dark controller board with a few gold pins and a grey indicator plate with a three-dot light strip, left to right green, amber and coral, where only the green light is lit, saturated with a white highlight and three short navy ticks above it, and the amber and coral dots are pale cream (off). Leave about 12% empty scrap above the plant. Nothing else on the scrap: no flowers, no insects, no water drops, no people or hands. No text, letters or numbers, no glow, no shadow outside the paper scrap."

## Checks I run on delivery
Reads as a healthy, wet, watered plant; exactly six upright leaves; dark wet soil with glints; probe with two prongs and the blue board in the soil, red and yellow wires reaching the stand; indicator with exactly one lit light (green, with ticks) and the amber and coral dots pale; controller board present; watering can empty at the front-left; room under the tape and above the plant; same line, scrap and tape as the other adventures; no text; 1024x768 aspect; clean alpha. For step 2 I will ask for: soil pale, sandy and dry with two thin cracks; the stem curved over and all six leaves drooping about 45 degrees downward, slightly paler green; the GREEN light off (pale) and the AMBER light lit with a white highlight and three ticks; and the same "do not move, rescale, recrop or redraw anything else; same canvas size, scrap at exactly the same position" sentence, with the watering can, the stand, the probe, the wires and the pot unchanged.

## A-11 step 1 verdict: accepted (2026-12-15)
Passes the rest-state checks. 1448x1086 transparent, A-06 scrap and violet tape at the top-right. A healthy plant with a main upright stem and exactly six broad leaves, three per side, all upright and outward, fresh two-tone green; terracotta-coral pot with cream tape patches (child-built) and dark wet soil with pale glints; a two-prong soil probe with a blue board with gold pads at the pot's right; a red wire and a yellow wire crossing the scrap to a cardboard tent-shaped stand that carries a small dark controller board with gold pins and a grey indicator plate with three round lights where only the left one is lit green (with a white highlight and three ticks) and the other two are pale cream; an empty teal child-built watering can with a cream tape handle at the front-left. Clear scrap under the tape and about 11 percent headroom above the plant. No text, no flowers, no insects, no water in the air, no people.
Deviations, accepted: the plant is about 48 percent of the picture height (asked 40) and its leaves have more painterly shading than the flatter washes on the house and pet; the pot is about 25 percent of the width (asked 22); with both off, the amber and coral dots are indistinguishable pale cream, so in step 2 the amber light must read as lit through a bright amber fill, a white highlight and three ticks, not through its position alone. Keep this image as the exact source for step 2.

# A-11 step 2 ask: ACTIVE state (send the accepted step 1 image back as an edit)

Attach ONLY the accepted step 1 image. No other references.

## Precision map
CHANGE 1, SOIL: the dark wet soil becomes pale, sandy, DRY soil of the same shape and the same level in the pot, with two thin hairline cracks and no glints.
CHANGE 2, STEM: the main stem keeps its base where it is in the soil and curves over gently to the viewer's left near the top.
CHANGE 3, LEAVES: all six leaves stay attached at the same points on the stem, keep their size and shape, and now DROOP: each leaf hangs down about 45 degrees below the horizontal, tips pointing downward, and the greens are slightly paler and a touch yellower. Still exactly six leaves, three per side.
CHANGE 4, INDICATOR: the GREEN light on the indicator plate is now OFF (pale cream, same as the other pale dot, with no ticks); the MIDDLE light is now AMBER and lit: bright saturated amber fill, a white highlight and three short navy ticks above it. The coral dot stays pale cream.
KEEP IDENTICAL (do not move, rescale, recrop or redraw): the pot and its tape patches and rim; the probe and its blue board; the red and yellow wires; the cardboard stand, the controller board and the indicator plate; the teal watering can (still empty and unchanged); the paper scrap's shape, size and edges; the violet tape; the camera, the line weight and the colours of everything not listed above. The canvas must stay exactly the same size as the attached image, with the scrap at exactly the same position.
COUNTS: still one pot, six leaves (three per side, all drooping), one probe, two wires, one controller board, three indicator dots (only the amber lit), one stand, one watering can.
NEGATIVES: no text, letters or numbers; no water drops; no flowers; no extra glow beyond the lit amber light; no change to the scrap; no new parts; the watering can does not move or fill.

## Prompt (step 2)
"Edit the attached image. Change ONLY these four things. (1) The dark wet soil in the pot becomes pale, sandy, dry soil of the same shape and level, with two thin hairline cracks and no glints. (2) The main stem keeps its base in the soil and curves over gently to the viewer's left near the top, and all six leaves, still attached at the same points on the stem and keeping their size and shape, now droop: each hangs down about 45 degrees below the horizontal with its tip pointing downward, and the greens are slightly paler and a touch yellower; still exactly six leaves, three on each side. (3) On the indicator plate the green light on the left is now off, pale cream like the coral dot, with no ticks. (4) The middle light is now amber and lit: a bright saturated amber fill, a white highlight and three short navy ticks above it. Keep everything else exactly identical: do not move, rescale, recrop or redraw the pot and its tape patches, the probe and its blue board, the red and yellow wires, the cardboard stand, the controller board, the indicator plate, the teal watering can (which stays empty and unchanged), the paper scrap, the violet tape, the camera or the line weight. Keep the same canvas size as the attached image, with the scrap at exactly the same position. No text, no numbers, no water drops, no flowers, no extra glow, no other changes."

## Checks I run on delivery (step 2)
Normalise the canvas to 1448x1086 first, then register and difference against step 1. Changes only in the soil, the stem and leaves, and the two indicator lights; pot, probe, wires, stand, controller, plate, watering can, scrap and tape unchanged. Exactly six leaves, three per side, all drooping about 45 degrees and slightly paler; soil pale with two cracks and no glints; green light off, amber lit with highlight and three ticks, coral still pale; the watering can still empty; no text. Wiring: `A-11-plant-rest.webp` and `A-11-plant-on.webp` added to `ADVENTURE_IMAGES` in `art.tsx` (card only).

## A-11 step 2 verdict: accepted, live (2026-12-15)
Passes all four changes: the soil is pale, sandy and dry with hairline cracks and no glints; the stem curves over to the viewer's left; exactly six leaves, three per side, attached at the same points, now drooping and a paler, yellower green; on the indicator plate the green light is off (pale cream), the middle light is amber and lit with a white highlight and three ticks, the coral dot is still pale. The pot and its tape patches, the probe and blue board, the wires, the stand, controller board, plate and the empty teal watering can are unchanged. No text, no water, no flowers.
Deviations, accepted: the leaves droop more like "limp and tilted" than a clean 45 degrees hanging down, and the stem is a gentle curve rather than a clear bend; the plant's overall height shrank, as expected.
Drift: the file came back 1447x1087 again (resized to 1448x1086 before measuring). With the canvas normalised, the best fit over the unchanged regions (pot, can, stand) is the identity (mean grey-level difference 9.4) and 11.65 percent of pixels changed, all in the plant, soil and the two indicator lights, plus 1 to 2 px outline jitter elsewhere. No registration applied.
Live: `public/mentis/home/adventures/A-11-plant-{rest,on}.webp` (480x360, 40 and 36 KB), `plant` added to `ADVENTURE_IMAGES` in `components/mentis-home/art.tsx`. Checked on desktop: the card swaps on click and the demo line shows. Four of the five adventure cards now use commissioned art; only the challenge machine (A-12) keeps its code SVG. Not re-checked at 390 px for this card (the card layout is unchanged from A-08 to A-10, which were checked).

---

# A-12 ask: The Challenge Machine (STEP 1: REST state)

Page text this must match: card "The Challenge Machine" (tags Games, Coding, Experimentation), blurb "Invent a small game with real buttons and lights, then keep tweaking the rules", demo "A button is pressed in time. The lights race along and the score lights up." So the picture needs: real buttons, a row of lights, a score display, and a hint of tinkering. Same kit family as the house, pet, vault and plant (button pad, three-dot LED strip, controller, red and yellow wires), child-built, not a slick arcade cabinet. No sensor, motor or screen.

Attach the A-06 sheet, the accepted A-10 rest image (vault) and the accepted A-11 rest image (plant), so line, scrap, tape and parts match.

## Precision map
CAMERA: three-quarter view from the front-left, 30 degrees above, as the other four adventures. Canvas 1024x768 (4:3); keep that exact size.
THE MACHINE: a child-built console in pale sky-blue craft paper (a colour not used by the other four) with cream tape seams on the visible corners, about 58% of the picture width and 45% of the picture height, centred slightly right of centre. A low rectangular body with a SLOPED front deck rising toward the back. It rests flat on the scrap on a plain cardboard base; no legs.
DECK, back to front: (1) a cream card SCORE PANEL across the back of the deck holding a row of five round pips, all PALE CREAM (unlit); (2) the three-dot LED strip (a grey plate with three round dots) across the middle of the deck, all three dots PALE CREAM (off); (3) at the front of the deck, two real buttons: a large round CORAL push button on the left and a smaller round TEAL button on the right, both RAISED and unpressed, each standing clearly above the deck with a visible side wall and a small highlight.
WIRES AND CONTROLLER: a red wire and a yellow wire run from the buttons along the deck to the back; a small dark controller board with a few gold pins is fixed on the side face at the viewer's right.
TINKER CUE: one yellow-handled screwdriver lying flat on the scrap at the front-left, pointing toward the machine, about 22% of the picture width long.
HEADROOM AND SPACE: about 12% empty scrap above the machine and clear scrap to its right under the violet tape.
THE SCRAP: the same torn cream/sand paper scrap with the violet tape strip at the top-right as the other adventures.
COUNTS: one console, one deck, five score pips (all off), one LED strip with three dots (all off), two buttons (one coral, one teal, both raised), two wires, one controller board, one screwdriver.
STATE = STORY STATE: waiting to be played: everything dark, buttons up. Nothing lit, nothing pressed.
NEGATIVES: no text, letters or numbers (no digits on the score panel); no screen; no hands or people; no glow; no extra parts; no motor or sensor; no violet except the tape; no shadow outside the scrap.

## Prompt (paste with the three references attached)
"Using the attached images as the exact style reference (hand-inked dark navy outline, flat watercolour washes with faint paper grain, child-built objects on an irregular torn cream/sand paper scrap with a strip of violet washi tape on the top-right corner, three-quarter camera from the front-left, 30 degrees above, the same kit parts as the attached sheet, vault and plant), create ONE 1024x768 transparent image: a child-built game console in pale sky-blue craft paper with cream tape seams on the visible corners, about 58% of the picture width and 45% of its height, centred slightly right of centre, a low rectangular body with a sloped front deck that rises toward the back, resting flat on the scrap on a plain cardboard base with no legs. On the deck, from back to front: a cream card score panel across the back with a row of five round pips, all pale cream and unlit; across the middle a grey plate with a three-dot LED strip, all three dots pale cream (off); and at the front two raised, unpressed real buttons, a large round coral push button on the left and a smaller round teal button on the right, each standing clearly above the deck with a visible side wall and a small highlight. A red wire and a yellow wire run from the buttons along the deck to the back, and a small dark controller board with a few gold pins is fixed on the side face at the viewer's right. One yellow-handled screwdriver lies flat on the scrap at the front-left, pointing toward the machine, about 22% of the picture width long. Leave about 12% empty scrap above the machine and clear scrap to its right under the tape. Nothing is lit and nothing is pressed. No text, letters or numbers, no screen, no hands or people, no glow, no motor or sensor, no violet except the tape, no shadow outside the paper scrap."

## Checks I run on delivery
Reads as a child-built game console, clearly a different colour from the cream house and pet, the kraft vault and the terracotta plant; five pips all off; three LED dots all off; two raised buttons (coral large, teal small) with visible side walls so a pressed state can be shown by lowering them; red and yellow wires and the controller board present; a yellow screwdriver at the front-left; room above and to the right; same line, scrap and tape as the other adventures; no text, no digits; 1024x768 aspect; clean alpha. For step 2 I will ask for: the three LED dots lit amber in a row with two short navy motion ticks beside the strip; four of the five score pips lit amber with a white highlight; the coral button PRESSED (lowered into the deck so its side wall is hidden, its highlight smaller, two short ticks beside it) while the teal button stays raised; and the same "do not move, rescale, recrop or redraw anything else; keep the same canvas size as the attached image, scrap at exactly the same position" sentence, with the screwdriver, the wires, the controller and the console body unchanged.

## A-12 step 1: retry prompt after a false-positive refusal (2026-12-15)
ChatGPT refused the full A-12 prompt with its generic "harassment, discrimination, bullying" notice. Nothing in it is about people (a craft game console, buttons, lights, a screwdriver), so it is a false positive, probably from the long list of negatives ("no hands or people", "no glow", ...) or from wording such as "pointing toward", "pressed" and "challenge". Same picture, shorter and plainer. Same three references. If this is refused too, drop the screwdriver and retry; the screwdriver is only a "tinkering" cue and can be added in step 2's edit if needed.

PROMPT (retry): "Using the attached images as the style reference (hand-inked dark navy outline, soft watercolour washes, craft objects on a torn cream paper scrap with a strip of violet washi tape in the top-right corner, three-quarter view from the front-left, slightly from above), create ONE 1024x768 transparent image of a small homemade game console made of pale sky-blue craft paper with cream tape on its corners. It has a low body and a sloped top panel that rises toward the back. On the panel, from back to front: a cream card strip with a row of five small round dots; a grey plate with three round lights; and at the front two round buttons standing up from the panel, a larger coral one on the left and a smaller teal one on the right. All the dots and lights are pale cream and switched off. A red wire and a yellow wire run along the panel to the back, and a small dark circuit board is fixed on the right side of the console. A yellow-handled screwdriver lies on the paper scrap at the front-left. Leave empty paper above the console and to its right. Flat illustration style, no text or numbers."

## A-12 step 1: second refusal, bisect plan (2026-12-15)
The short retry prompt got the same "harassment, discrimination, bullying" refusal. Same notice for two different prompts suggests the trigger is not the wording: either the ChatGPT thread (a thread that has refused can keep refusing) or an attached reference. Plan, in order, stopping at the first one that works:
1. FRESH CHAT, no attachments, minimal prompt: "A flat watercolour illustration with a dark navy hand-inked outline, on a torn cream paper scrap with a strip of violet washi tape in the top-right corner: a small homemade game console made of pale sky-blue craft paper, with a sloped top panel, two round buttons (a larger coral one and a smaller teal one), a grey plate with three round lights and a row of five small round dots, all switched off. Soft light, no text." (Tests whether the subject itself is the problem.)
2. If that works, in the same chat attach ONLY the A-10 vault rest image and say: "Match the drawing style, scrap and tape of this image exactly, and keep the console exactly as you drew it." Then, if needed, add the red and yellow wires, the small dark circuit board on the right side, and the yellow-handled screwdriver at the front-left as small edits, one at a time.
3. If step 1 is also refused, the subject or the account/thread is the issue: try again later or in another session, or leave the Challenge Machine card on its code-drawn SVG, which is fully functional (it is the only one of five cards still on the old art).
When an image arrives, I check it against the same rest-state list as before (five dots off, three lights off, two raised buttons, wires, board, screwdriver, room above and to the right). Any style drift from the other four cards is checked by comparing it with the A-10 and A-11 rest images.

## A-12 step 1 verdict: accepted (2026-12-15)
Passes the core rest-state checks (the image came through after renaming the subject; the refusals were a wording or filter false positive, see the notes above). 1447x1087 transparent (normalise to 1448x1086 before measuring), A-06 scrap and violet tape at the top-right. A low pale sky-blue craft-paper console with cream tape corners and a sloped top panel rising toward the back. On the panel, back to front: a cream strip with five round pips, all pale (unlit); a grey plate with three round lights, all pale cream (off); at the front two raised buttons in dark bezels, a larger coral one on the left and a slightly smaller teal one on the right, each with a visible side wall. A red wire and a yellow wire with two cream tape clips run up the right side and over the back edge, and a small dark circuit board with gold pins is fixed on the right side face. Clear scrap above (about 24 percent) and to the right under the tape. No text, no digits, no hands, no glow.
Deviations, accepted: the console is bigger than asked (about 67 percent of the width and 63 percent of the height, asked 58 and 45) and sits lower in the picture; the wires start at the circuit board and go up over the back edge instead of running from the buttons; the two buttons are close in size; and there is NO yellow-handled screwdriver (the working prompt did not include it). Decision: skip the screwdriver. It was only a tinkering cue, adding it in step 2 would make it pop in during the crossfade, and the blurb already carries "keep tweaking the rules". Keep this image as the exact source for step 2.

# A-12 step 2 ask: ACTIVE state (send the accepted step 1 image back as an edit)

Attach ONLY the accepted step 1 image. No other references. Wording is deliberately plain (the generator refused the earlier, longer prompts): call it "the toy", say "pushed down" and not "pressed", and keep the negatives to one line.

## Precision map
CHANGE 1, LIGHTS: the three round lights on the grey plate are now lit: bright amber with a small white highlight on each. Two short navy dashes sit just to the left of the first light, as movement marks.
CHANGE 2, SCORE DOTS: the five round dots on the cream strip: the left four are now lit, bright amber with a small white highlight, the fifth (right) stays pale.
CHANGE 3, BUTTON: the larger coral button on the left is now pushed down into its dark ring: its top sits lower, its side wall is hidden, its highlight is smaller, and two short navy ticks sit beside it on the left. The smaller teal button stays raised, exactly as it is.
KEEP IDENTICAL (do not move, rescale, recrop or redraw): the console's shape, size, colour and position; the cream tape corners; the sloped panel and all its edges; the dark rings around the buttons; the teal button; the red and yellow wires and their two tape clips; the small circuit board; the paper scrap's shape, size and edges; the violet tape; the camera and the line weight. Keep the same canvas size as the attached image, with the scrap at exactly the same position.
COUNTS: three lit round lights, four lit dots out of five, one coral button pushed down, one teal button raised, two movement dashes, two button ticks.

## Prompt (step 2)
"Edit the attached image. Make ONLY these three changes. (1) The three round lights on the grey plate are now lit: bright amber, each with a small white highlight, with two short navy dashes just to the left of the first light as movement marks. (2) On the cream strip, the left four of the five round dots are now lit, bright amber with a small white highlight, and the fifth stays pale. (3) The larger coral button on the left is now pushed down into its dark ring: its top sits lower, its side wall is hidden and its highlight is smaller, with two short navy ticks beside it on the left; the smaller teal button stays raised exactly as it is. Keep everything else exactly the same: do not move, resize or redraw the console, the tape corners, the wires, the circuit board, the paper scrap or the violet tape. Keep the same canvas size, with the scrap in exactly the same place. Flat illustration style, no text or numbers."

## Checks I run on delivery (step 2)
Normalise to 1448x1086, then register and difference against step 1. Changes only at the three lights, the five dots, the coral button and the small tick marks; console body, tape corners, wires, board, teal button, scrap and tape unchanged. Exactly three amber lights, four lit dots and one pale, the coral button visibly lower with its side wall hidden, the teal button still raised; no text or digits. Wiring: `A-12-game-rest.webp` and `A-12-game-on.webp` added to `ADVENTURE_IMAGES` in `art.tsx` (card only, key `game`), after which all five adventure cards use commissioned art.

## A-12 step 2 verdict: accepted, live (2026-12-15)
Passes all three changes. The three round lights are amber with white highlights and two short navy dashes sit just before the first; the left four of five score dots are amber with highlights and the fifth is pale; the coral button is pushed down into its ring (top lower, side wall hidden, smaller highlight) with two ticks at its left; the teal button is still raised. The console body, cream tape corners, wires and tape clips, circuit board, scrap and violet tape are unchanged. No text or digits.
Deviations, accepted: the generator also lightened and slightly shifted the scrap's outline (its edge is not pixel-identical), and the dashes beside the lights are a little closer to the first light than asked.
Delivery problems (both mine to remember):
1. The generator's transparent output carries a semi-transparent dark grey halo around the scrap (alpha is mostly "semi", not 0/255), and step 2 came back fully opaque on black. Plain alpha thresholds leave grey smears around the edge. Fix used: flood-fill from the border treating pixels as background when mean brightness is under 190 and colour spread under 50, keep the largest component, erode 2 px, then feather. Do this for BOTH states.
2. Sharp gotcha: `sharp(alphaBuffer,{raw:{channels:1}}).blur().raw()` returns 3 channels, not 1. Indexing the result as 1 channel scrambles the alpha. Read `info.channels` and use it as the stride. (The earlier A-08 to A-11 exports have only dozens of dark semi-transparent pixels each, i.e. ordinary ink antialiasing, so they were not affected.)
3. Dev server: `_next/image` hung for 20 s at width 384 for the first two exports of these files (the scrambled-alpha versions), so the card showed blank. The final files respond at every width (256, 384, 640).
Drift: the file came back 1446x1087 (normalised to 1448x1086). With the canvas normalised the unchanged regions (body, right side, top edge) differ by 22.0 at identity; the best fit is a 0.8 percent scale with an 8 px shift, giving 13.6, about the level of the earlier adventures, and that registration was applied. 9.2 percent of pixels changed, all at the lights, dots, button and tick marks.
Live: `public/mentis/home/adventures/A-12-game-{rest,on}-v4.webp` (480x360, 29 and 30 KB), `game` entry in `ADVENTURE_IMAGES` in `components/mentis-home/art.tsx`. Checked on desktop and in a 390 px frame: no horizontal overflow, card laid out correctly, the swap works and the demo line shows. All five adventure cards now use commissioned art.

---

# A-18 ask: The Robot Pet Wave Loop (short looping video, image-to-video)

Status: OPTIONAL polish. The AI section already shows the pet waving through the A-09 rest/active crossfade (3.6 s loop). A-18 only replaces that crossfade with real motion. If the result is not clearly better, skip it and keep the crossfade; nothing else depends on it. The page must stay honest: it is "simplified and illustrative", so the clip shows the pet greeting a paper visitor, nothing more (no speech, no claim of what the real robot does).

Tool note: this needs an image-to-video model, which costs credits per attempt. Use whichever you already have (the earlier reel work used Veo). Ask yourself before each paid run; I do not run paid models. Try one attempt first.

## Source
Start frame: the accepted A-09 REST image (pet, arm down, round eyes, no visitor), taken from `public/mentis/home/adventures/A-09-pet-rest.webp` or the original 1448x1086 PNG you generated. Optional end frame, if the tool supports first and last frames: the accepted A-09 ACTIVE image (arm raised, happy eyes, coral LED, visitor). If end frame is supported, the clip is a clean rest-to-active motion; if not, use the prompt below with the start frame only.

## Precision map
LENGTH AND LOOP: 2 to 3 seconds, 24 fps, landscape 4:3 or 16:9 (crop to 4:3 later), no audio. It must loop: the last frame returns to the first (arm down, round eyes). If the tool cannot loop, ask for "arm raises, waves twice, then lowers", and I will ping-pong it in the page.
MOTION, ONE ACTION: only the yellow lever arm with its cream card paddle moves: it pivots up at the shoulder block to about 60 degrees from vertical, waves gently side to side twice, and lowers. The paper visitor may sway very slightly. Nothing else moves.
CAMERA: fixed. No zoom, no pan, no cut, no shake.
FIXED: the pet's body, head, belly panel, sensor and wires, legs, the paper scrap, the violet tape and the line weight do not move, change shape or re-colour. The eyes may switch to the happy arcs (the active frame) while the arm is up, and the antenna ball may turn coral with its ticks, then both return.
STYLE: the same hand-inked flat watercolour look; no motion blur, no morphing, no extra parts, no new characters, no text, no glow.
NEGATIVES: no talking, no mouth movement, no second arm, no face on the visitor, no camera movement.

## Prompt (plain wording, short, to avoid false refusals)
"Animate this illustration for 3 seconds with a fixed camera. The small cardboard robot's yellow arm with its cream paddle lifts up to the side, waves gently left and right twice, then lowers back to where it started, so the last frame matches the first. The robot's eyes become happy closed arcs while the arm is raised and return afterwards. Everything else stays exactly still: the robot's body, the paper background, the tape and the line style. Flat hand-drawn illustration style, no text, no zoom, no extra objects."

## Checks I run on delivery
Frame-compare first and last frame (they should match within a few grey levels, so the loop is seamless); extract 5 frames across the clip and confirm only the arm, paddle, eyes and antenna ball change; the body, scrap and tape do not drift or warp; the arm keeps its length and shape (no stretching); no new objects or faces; fixed camera; no text. Then I transcode: MP4 (H.264, muted, about 480x360, under about 300 KB) plus WebM, with a poster frame (the rest image), wired in the AI section as a muted, looping, `playsInline` video that starts only when `MotionRoot` sets `.is-on`, with the existing static rest image as the fallback for reduced-motion visitors and while the video loads (no layout shift, same box as `.mh-adv-img`). Verified on desktop and in a 390 px frame. No new dependency.
