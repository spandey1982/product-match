# Mentis-at-home: current palette and where it is used

Source of truth today: `:root`-style tokens at the top of `app/mentis/home/mentis-home.css` (scoped to `.mh`) plus hardcoded hex in `components/mentis-home/art.tsx` (SVG illustrations), `Interactive.tsx`, `Situations.tsx` and `app/mentis/home/page.tsx`.
Brand anchor: the existing Mentis violet (`#5A40EE` / `#A78BFA`, from `app/icon.svg` and the old homepage).

## A. Core roles (these are the ones the widget should control)

| Role | Hex | CSS token | Used for |
|---|---|---|---|
| Paper (page ground) | `#F7F1E3` | `--paper` | Page background (with 32px grid lines), nav bar tint, sticky bar |
| Paper-2 (warm band) | `#EFE6D0` | `--paper-2` | Alternating section backgrounds: example adventures, kit, people/trust, FAQ |
| Card | `#FFFDF7` | `--card` | Raised cards: journey steps, service panel, time result, adventure cards, buy panel, stage |
| Ink | `#1E1A33` | `--ink` | Body text, all outlines and offset shadows on buttons/cards, dark sections (AI, final), nav border |
| Ink-2 (muted text) | `#4A4560` | `--ink-2` | Secondary paragraphs, notes, captions, FAQ answers |
| Violet (primary brand) | `#5A40EE` | `--violet` | Primary buttons, "Their time well spent" line, response boxes, active tabs/chips, step numbers, link accents, quote scene lines |
| Violet-dark | `#4430C4` | `--violet-d` | Eyebrow labels, text links, handwritten "to" words in annotations |
| Violet-light | `#A78BFA` | `--violet-l` | Illustration fills (rover, kit case, guide's laptop), past progress dots, labels and borders on dark sections |
| Amber (warm highlight) | `#F4A52C` | `--amber` | Status dot, warning-ish highlights, final headline line, "faster" speech bubble, motor part, lamp glow |
| Coral (energy/accent) | `#EE6A55` | `--coral` | Struck-through question lines, robot LED, 2nd part buttons, "Possibilities for them" heading |
| Teal (calm/nature) | `#1FAE9C` | `--teal` | "Convenience for the family" heading, plant indicator (healthy), sensor, tick marks |

## B. Tints and support colours (derive from the roles; widget should compute these)

| Colour | Hex | Used for |
|---|---|---|
| Butter | `#FDE7A1` | "Planned" tag background, lamp/bulb fill, time-picker wedge, light-strip bulbs, highlight |
| Lilac | `#E6DCFF` | "Provisional"/"Illustrative" tags, adventure skill tags, service chips, kit-case lid fill |
| Mint | `#D6F1EA` | Sensor/part fills in illustrations |
| White | `#FFFFFF` | Inputs-style surfaces: nav chips, inactive tabs, tag backgrounds, speech bubbles, light button |
| Grid line | `rgba(30,26,51,.10)` | Notebook grid and dashed dividers (`--line`) |

## C. Dark sections (calm → colourful → calm progression)

| Section | Colours |
|---|---|
| AI ("What if their imagination..."), final call to action | Ground `#1E1A33`; code panel `#0F0D1C`; robot panel `#2C2750`; muted text `#D8D3F2`; footer `#14112A` with `#BDB8DA` text |

## D. Illustration-only colours (not part of the widget unless wanted)

Skin tones `#E6B08A`, `#C98F6A`; wood/desk `#E7C9A0`, `#D9C7A6`; window sky `#D9ECF5`; room wall `#FBF6EA`; leaf green `#8FD6B4`. Keep fixed so people and furniture stay natural.

## E. How colour progresses down the page

1. Hero, swaps, situations: calm paper + ink, violet only on the headline and response boxes.
2. Services, adventures, time, kit, learning: colour rises (amber/coral/teal/lilac appear in illustrations and tags), paper-2 bands alternate.
3. AI: switch to dark ink ground with violet-light and amber (the "machine" moment).
4. Why / people / careers: back to calm paper; trust items are white cards with dashed "Being developed" tags (never coloured like achievements).
5. Final: dark ink ground, white and amber text, violet-light accents.

## F. Status colour semantics (keep consistent whichever palette is chosen)

- Planned = butter background tag
- Provisional / Illustrative = lilac background tag
- Being developed = white, dashed border
- Nothing on the page uses green/red to imply "verified" or "failed"; safety/trust must never be signalled by decorative colour.

## G. Proposed next step for the widget (needs your go-ahead)

1. Convert every hardcoded hex in `art.tsx`, `Interactive.tsx`, `Situations.tsx` and `page.tsx` to the role tokens above (about 140 occurrences; SVG fills become `var(--token)` via CSS classes), so a palette is just a set of ~11 values.
2. Add a small dev-only palette switcher (like the one already on `/mentis/home-trial`) that applies a named palette by overriding the tokens on `.mh`, plus per-component overrides (e.g. nav, hero, buttons, dark sections, tags).
3. You send colour lists per feature; the switcher shows combinations side by side and we lock one set.

## Style-bible changes this implies

- Currently the bible names 7 colours; the list above adds lilac, mint, ink-2, violet-dark and the dark-section trio. If you change the primary, the bible's guide uniform (violet tee), rover, and kit case colours change with it (they use violet / violet-light).
