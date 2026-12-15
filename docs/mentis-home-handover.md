# Mentis at-home page: handover

Written 2026-12-15. Branch `feature/mentis-coming-soon`. Page: `/mentis/home` (noindex, concept preview, nothing on it is an operating service).

## 1. State at a glance

| Item | State |
|---|---|
| `/mentis/home` | Built, all commissioned art wired in, checked on desktop and a 390 px frame. |
| `/mentis/home-trial` | Re-themed to match `/mentis/home` (2026-12-15). It is the only working enquiry route (`#feedback`). Its code (page, form, API, admin page, schema model, migration) is **uncommitted work from another session**. |
| Colour selector | One tool only: the floating `ColourCustomizer` on the Coming Soon screen. The separate palette tool on `/mentis/home-trial` was removed. It is shown in dev and hidden in production by `ENABLE_MENTIS_COLOUR_CUSTOMIZER` in `lib/mentis-coming-soon/config.ts`. |
| Lint, `tsc` | Clean on everything under `app/mentis/home`, `components/mentis-home`, `lib/mentis-home`, `app/mentis/home-trial`. |
| `next build` | `next build --webpack` passes (132/132 pages). The default Turbopack build failed twice on Google-font downloads (flaky, see section 6). |
| Push | Nothing from this work has been pushed unless the commit log says otherwise. |

## 2. Where things live

| What | Path |
|---|---|
| Page | `app/mentis/home/page.tsx`, `layout.tsx` (metadata, share card), `mentis-home.css` (everything scoped under `.mh`) |
| Components | `components/mentis-home/` (`art.tsx` images and kit parts, `Interactive.tsx` demos, `Nav.tsx`, `MotionRoot.tsx`, `InkScenes.tsx`) |
| Copy and data | `lib/mentis-home/content.ts` (all text, `KIT_BUILDS`, `KIT_POINTS`, services, FAQ), `spot.ts` |
| Assets | `public/mentis/home/` (`A-nn-*.webp`, `adventures/`, `kit/`, `spot/`), real logo `public/mentis/logo.svg` (user-owned, do not change) |
| Asset requests and verdicts | `docs/homepage-asset-requests.md`, `docs/a03-static-prompts.md` (every ask, verdict and deviation, in order) |
| Palette | `docs/mentis-home-palette.md`; tokens at the top of `mentis-home.css` |
| Prototype copies (gitignored) | `research/prototypes/` (A-18 Veo attempt, A-14 strip, A-19 source) |
| Enquiry env | `NEXT_PUBLIC_MENTIS_HOME_WHATSAPP` (empty: every call to action falls back to `/mentis/home-trial#feedback`) |

## 3. Asset ledger

| Id | What | State |
|---|---|---|
| A-01 | Hero photo | Delivered (`A-01-hero-v2`); also reused on `/mentis/home-trial` |
| A-02 | Rover notebook sketch | Inline SVG |
| A-04, A-22 | Moment pictures | Delivered |
| A-05 | Arrival | Delivered (v3 live) |
| A-06 | Kit lifecycle strip (4 states) | Delivered |
| A-07 | Service-mode illustrations | Delivered |
| A-08 to A-12 | Five adventure cards (house, pet, vault, plant, challenge machine), rest and active states | Delivered; `A-12-game-*-v4` |
| A-14 | Five kit parts (controller, sensor, motor, buttons, lights) | Delivered as a strip, cut out by outline; used as the parts tray in the kit demo |
| A-16 | Take-home kit box | Delivered |
| A-17 | Desk reference | Delivered, used as a reference |
| A-18 | Robot wave in the AI section | Four-frame flipbook (`A-18-wave-0..3-v2`); the paid Veo clip was set aside |
| A-19 | Child pointing at the robot (AI column 2) | Delivered 2026-12-15 |
| A-20 | Empty guide-profile placeholder | Delivered |
| A-21 | Role pictograms (careers) | Delivered, round 2 for icons 2, 4, 5 |
| A-23 | Share card (Open Graph, Twitter) | Delivered |
| A-15, A-13, A-24 | Assembled silhouettes and others | Skipped or optional |

## 4. Decisions that must not be undone

- **Honesty.** Never present booking, rapid arrival, take-home kit purchase or parent-absent supervision as operating. Never invent pricing, areas, policies, guides, reviews or credentials. The page says it is a concept preview. A guide is always with the child; a parent or responsible adult stays at home.
- **One page.** `/mentis/home` is the single page and does not replace `/`. `/mentis/home-trial#feedback` is the only working enquiry route.
- **Look.** "Inventor's Notebook": warm paper grid, ink outlines and offset shadows, violet primary. Guide uniform is final: Soft Peach #F2AC94 polo with the real Mentis logo in Dark Ink #1E1A33; do not propose other colours.
- **Static pictures.** Situation illustrations are static. One idea, one medium per section (repetition rule).
- **Kit demo.** The "Pay for the experience" demo is a fixed labelled parts tray that "becomes" the finished build picture. The earlier version slid the parts around a dotted outline and read as random movement; do not return to it. It reuses the adventure "active" pictures, so no per-part role claims are made.
- **AI section.** Column 3 is the stop-motion robot flipbook; column 2's photo shows the same cardboard robot.

## 5. How the assets work (and the traps)

- Rest and active images crossfade by `.is-on`. `MotionRoot` adds `.is-on` only when motion is allowed, so reduced-motion visitors see the rest picture.
- `next/image` caches by URL: rename a replaced file with `-vN`.
- `sharp` needs `NODE_PATH="$PWD/node_modules"`. Never read and overwrite the same path. A 1-channel blur returns 3 channels: read `info.channels` as the stride. Use `Math.floor` for crop offsets.
- ChatGPT "transparent" images carry a semi-transparent halo. What worked: brightness and spread flood-fill from the border (A-12, A-18), or outline dilate, flood, erode (A-14). After exporting, test `_next/image` at widths 256, 384, 640 with `Accept: image/webp`.
- Registration for rest/active pairs: normalise to one canvas, search scale and shift on unchanged regions, then difference.
- Prompts to ChatGPT: keep them short and plain. Long negative lists caused false-positive refusals on A-12. Follow the PRECISION CHECKLIST in `docs/a03-static-prompts.md`.
- Veo (Vertex) is only for approved runs. One standard-tier run (about $2.40) was made for A-18 and set aside; no further paid runs are approved.

## 6. Open items and risks

1. **Google-font downloads are flaky on this machine.** The default (Turbopack) `next build` failed twice with `next/font/google` errors, naming a different font each time (Figtree, then Cormorant Garamond), and a webpack build failed once and then passed (132/132). The fonts download fine by hand, so it is transient, not a bad font or a bug in this work. The live Coming Soon page builds with Figtree. Re-run `npm run build` before any deploy; if it fails again, retry or use `next build --webpack`.
2. **Colour selector proof, done 2026-12-15:** with a production build served by `next start`, the HTML of `/` has no colour-customizer markup (0 matches for "Open colour panel" / "colour experiments"), while the dev server's `/` has it (1 match). `/mentis/home` returns 200 and `/mentis/home-trial` has no colour tool in either mode.
3. Production `metadataBase` for the share-card URL has not been checked.
4. Reduced-motion behaviour of the A-18 flipbook and the kit demo has not been tested in the browser setting (design relies on `MotionRoot`).
5. `.env.example` has my `NEXT_PUBLIC_MENTIS_HOME_WHATSAPP` line plus another session's ViHive lines in one uncommitted change.
6. `/mentis/home` enquiry links point at `/mentis/home-trial#feedback`, which needs the uncommitted home-trial feature (page, form, `app/api/public/home-trial-feedback`, admin page, `HomeTrialFeedback` model and migration `20261123000000_add_home_trial_feedback`). Ship them together or the links dangle.
7. Known migration-drift risk: a pre-existing failed migration blocks `prisma migrate deploy`; resolve it before any real deploy.
8. A browser form-filler extension adds `fdprocessedid` attributes and triggers a React hydration warning in dev. It is not a page bug.

## 7. Not done on purpose

- A-15 assembled silhouettes, A-13, A-24.
- Per-build "which part does what" lines in the kit demo (roles would need confirming against each picture).
- Replacing `/` or promoting this page to the homepage. When that happens: remove `robots: { index: false }`, set a canonical, and add the colour tool to this page if still wanted (the Coming Soon tool is built to be reused).

## 8. Process notes for the next person

- Commit only files you changed, on the feature branch; never push, stash, reset or switch branches unless asked. Commit messages end with the Co-Authored-By line.
- Build one asset at a time: user pastes the ChatGPT image, verify it against the ask, wire it in, check desktop and 390 px, append the verdict to `docs/a03-static-prompts.md`.
- Test with randomly different products or situations, not the same one repeatedly; show every generation, accepted or rejected.
- Mobile check: inject an iframe of width 390 into a desktop tab, measure `scrollWidth`, remove it afterwards.
