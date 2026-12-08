# Build: the Builder's task (Sonnet, one agent)

Journey first, then sections, showreel player and brand section. Read `../../ARCHITECTURE-ESSENTIALS.md`, `../../ARCHITECTURE.md` and `tools.md` first. Load the skills in `tools.md`.

## Stack

Vite + React 19 + TypeScript + GSAP ScrollTrigger + Lenis + react-three-fiber. Static output, relative base path via `import.meta.env.BASE_URL` (Vite `base: './'`), so it runs on github.io, a custom domain and a local folder. Fonts self-hosted via `@fontsource-variable`. No backend, no tracking, no form, English only.

## Single content file

`src/content.ts` holds every text, world, link and media path (copy it from `workflows/copy/data/content.ts` when it exists; until then write the same shape with placeholders marked `TODO-copy`). Components only render it.

## Scroll journey port map

Copy, never edit the sources. Replace Next-only parts (`next/dynamic` to `React.lazy`, base path to `import.meta.env.BASE_URL`).

| Piece | Source | Note |
|---|---|---|
| Lenis + ScrollTrigger setup, motion tokens, line and block reveals, page enter, custom cursor, motion pause | `C:\Users\marij\OneDrive\Desktop\Convenium\components\motion\` (`SmoothScroll.tsx`, `gsap.ts`, `motion.ts`, `InteriorReveals.tsx`, `PageEnter.tsx`, `Cursor.tsx`, `MotionToggle.tsx`) | Used on every section. |
| Frame scrubber, title cards, beat sheet, handover timeline, star overlay | `lib\universe\filmFrames.ts`, `cadence.ts`, `gpuTier.ts`, `particles.ts`, `components\universe\TitleCard.tsx`, the timeline part of `UniverseHero.tsx` (same repo) | Film frames: `public\media\universe\film\1920`, `1280`, `720` (about 16 MB). `scripts\universe-film-frames.mjs` makes frames from any clip. |
| 3D universe | `C:\Users\marij\Projects\convenium-hub`, `origin/main`, `src/app/system/universe/` (`UniverseView.tsx`, `layout.ts`, `shaders.ts`), station and five ship models | Add the `far` and `system` camera poses and `setPoseProgress` so the handover matches the last film frame. |

## Beat sheet

BEATS cue .04, film .96, mapLead .90, push .93, skipOut .96, enter .985. Title cards at .14, .42, .70. At mapLead the live 3D map starts under the last frame. Handover at enter: frame fade .25 s `power1.out`, camera dash 1.2 s `expo.out`.

## Motion tokens

enter .62 s, media .78 s, exit .24 s, ease `expo.out`, stagger .07, yBlock 24, line yPercent 110, scroll start `"top 85%"`. Lenis: `duration: 1.1`, `easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t))`, the only smoothing.

## Worlds and hrefs

| World | Opens |
|---|---|
| Hub | `https://team.convenium.at` |
| Design | `https://convenium.at` |
| Marketing, Intake, Media Studio | their section further down the page (no public address) |
| Mobile app | `https://team.convenium.at/m/` |
| Academy | "Coming soon" panel, no link |
| Station in the middle | Convenium.World, the "About" section |

Clicking a world shows a panel (name, one line, state, screenshot) with one "Open" button; Escape goes back.

## Sections after the universe, in scroll order

1 journey and universe; 2 the idea; 3 the ecosystem in detail (one block per app in its registry colour and emblem, screenshot, state label Live / Runs on your computer / In build); 4 how it connects (one diagram, no private details); 5 a team of agents per department; 6 showreel (By Hand 33 s cut as main player, teaser and system films as poster-first loops, `LoopVideo` pattern); 7 brand; 8 Convenium.Academy coming soon; 9 where we are, what is next; 10 about me; 11 contact. Each uses the reveal primitives.

## Presenter mode

Arrow keys and Page Up/Down jump beat to beat and section to section; `F` toggles fullscreen. Everything is local, so the page runs offline.

## Fallbacks

"Skip to the universe" button; 2D world list for phones, no WebGL and `prefers-reduced-motion`; reduced motion plays the film once, then plain sections.

Fallback rule: build the journey first and check it on the presentation laptop. If the handover is not clean by the evening before the talk, ship the film ending in a plain crossfade to the universe (the site's own reduced-motion path).

## Brand tokens

noir `#1B1717`, ink `#241F1F`, cotton `#EDEBDD`, paper `#F5F3E8`, hairline `#D6D2C2`, cherry `#810100`, cherry-bright `#D73B3E`, muted `#B4ACA4`, gray `#6E6963`. Fonts: Archivo display, Newsreader editorial, Inter UI. Source: `C:\Users\marij\Projects\convenium-hq\knowledge\brand\README.md`.

## Deployment

`.github/workflows/pages.yml` modelled on `C:\Users\marij\Projects\ArkhEthos\.github\workflows\pages.yml`: on push to `main` and manual dispatch; permissions contents read, pages write, id-token write; Node 22, `npm ci`, `npm run typecheck`, `npm run build` (relative base, no repo-name base needed), upload `dist`, deploy with `actions/deploy-pages@v4`. Never publish a local `dist/`. Do not create the GitHub repo or push; that needs Rustam's yes.

## Not on the page

Prices, CRM customer names, team names beyond Rustam and Marija, anything from Life, internal addresses other than the hub's public sign-in page.

## Done when

`npm run typecheck` and `npm run build` pass, Suite C in `workflows/test/instructions.md` can run, and a screenshot of each section is ready for Rustam.
