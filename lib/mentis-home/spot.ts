/**
 * Spot illustrations for the "everyday situations" scenes (A-03-01…08).
 * All eight are static commissioned images on a 900x900 transparent canvas
 * (2026-12-09: no animated layers while the page design is still moving).
 * A scene NOT listed falls back to the code-drawn SVG scene in InkScenes.tsx.
 * The optional `layers` mechanism (CSS .mh-layer-<name>) is kept for later.
 *
 * Files live in public/mentis/home/spot/. Next/Image caches by URL: rename on replace.
 * See docs/homepage-asset-requests.md and docs/a03-static-prompts.md.
 */
import type { Situation } from "./content";

export interface SpotArt {
  /** Served under /mentis/home/spot/. */
  base: string;
  /** Optional animated layers; `name` selects the CSS animation (.mh-layer-<name>). */
  layers: { file: string; name: string }[];
}

const art = (file: string): SpotArt => ({ base: `/mentis/home/spot/${file}`, layers: [] });

export const SPOT_ART: Partial<Record<Situation["scene"], SpotArt>> = {
  meeting: art("A-03-01-base-v2.webp"),
  focus: art("A-03-02-base-v2.webp"),
  // A-03-03: accepted v2. The v3 base + steam delivery was rejected (see docs).
  "me-time": art("A-03-03-base-v2.webp"),
  out: art("A-03-04-base-v2.webp"),
  screen: art("A-03-05-base-v2.webp"),
  project: art("A-03-06-base-v2.webp"),
  chapter: art("A-03-07-base-v2.webp"),
  bored: art("A-03-08-base-v2.webp"),
};
