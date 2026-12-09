# PROGRESS AND DECISIONS

Append concise dated entries. Preserve earlier entries; correct them with a later entry.

## 2026-12-08 — Project initialized

- Brief approved: a portfolio landing page for Rustam's WKO talk on 9 December 2026, tying together all existing material, showing every app of the ecosystem and listing Convenium.Academy as coming soon.
- Decision: published on GitHub Pages now (repo `RustamG16/convenium-world`, created only with Rustam's yes); convenium.world is pointed at it later.
- Decision: English only.
- Decision: new intro media is generated later, after a scenario is agreed with Rustam. The existing ship bridge shot may be used elsewhere on the page.
- Decision: the personal part is about Rustam only; company facts go inside the Convenium universe section. Founders shown: Rustam and Marija, no other names.
- Decision: the page opens with a scroll journey ported from convenium.at/universe (film frames on a canvas, GSAP timeline, Lenis, handover to the live 3D universe). The convenium.at repo is read-only source material.
- Decision: if the handover is not clean by the evening before the talk, ship the film ending in a plain crossfade to the universe.
- Decision: folder structure from the analysed reels: one folder per workflow (copy, build, media, test), each with instructions, tools and data; no agent framework. Confirms the earlier rule: one orchestrator per department, skills as folders.
- Decision: three agents one after another: Writer (Opus), Builder (Sonnet), Helper (Haiku). Fable fills the six files, reviews and merges.
- Decision: the taste skill is copied into `.claude/skills/taste-skill`; its `scripts/gate.mjs` is missing, so its checks are done by hand.
- Open: traction numbers from October (1 commissioned project, 10 concept builds) need Rustam's confirmation; the media scenario is discussed before any generation.
- Done: folder, six context files, `CLAUDE.md`, workflow folders and `.claude/skills` created in a local git repo (no remote).

## 2026-12-08 — Builder: first working build

- Done: Vite + React 19 + TS scaffold (`npm run dev` on 5180, `build`, `preview`, `typecheck`); motion primitives ported (Lenis + ScrollTrigger, tokens, line/block/media reveals via `data-reveal`, reduced motion); journey (sticky stage on a 100svh + 400svh runway, canvas frame scrubber, three title cards, scroll cue, skip button, one scrubbed ScrollTrigger on the beat sheet); live universe ported from the hub scene (worlds from `content.worlds`, DOM `[data-world]` buttons, `<aside aria-label="<Name> details">`, Escape returns focus); 2D world list for no WebGL, reduced motion and below 768 px; all sections; presenter mode (arrows/Page keys beat by beat, then section by section; F = fullscreen); `.github/workflows/pages.yml` (not pushed).
- Decision: the frame-to-3D handover is a plain 0.4 s crossfade (plus a 1.2 s camera dash under it), not a matched pose: the hub scene has no pose that equals the film's last frame.
- Decision: `src/content.ts` is the reviewed Writer file with media paths filled in (showreel, screenshots). Interface chrome (Open, Close, aria labels) lives in `src/ui.ts`.
- Decision: worlds sit on fixed orbit slots (`src/universe/layout.ts`) so labels never overlap; mouse wheel is not captured by the 3D scene so the page keeps scrolling.
- Open: traction block stays hidden until `traction.confirmed` is true; `contact.email` empty, so only the site link shows; Intake and Media Studio have no screenshot (emblem tile instead); `public/media` still carries unused files (film 720, clips, brand PNGs), dist is about 58 MB.

## 2026-12-08 — Builder: polish and Suite C

- Polish: dark scrim behind the title cards (strongest while a card shows); universe worlds re-slotted, labels of back-half worlds flip above, camera closer on wide screens (no overlaps at 1280 and 1920); connect diagram larger (min 420 px, bigger labels); unused media deleted (dist 58 MB to 39 MB), `workflows/media/data/assets.md` rewritten.
- Presenter keys now step from where the previous press is heading, so a quick double press skips ahead.
- Suite C written in `e2e/` (`npm run e2e`, desktop Chromium with software WebGL plus a 390x844 project): 14 tests pass.

## 2026-12-09 — Page becomes the WKO and investor presentation

- Decision: the page is now a full presentation for the WKO and for investors. Every typed block of `src/content.ts` is a section with its own id, in this order: journey film, summary, universe window, problem, market, how it works, ecosystem, connect, agents, business model, go to market, why us, showreel, brand, academy, roadmap, risks, company, about, ask, FAQ, contact. The older `idea` block is not rendered (summary and problem say the same with more evidence); `traction` stays hidden until confirmed.
- Decision: the universe becomes a window, not the full page. After the film (now film only) the page goes on; the universe window is a framed 16:9 panel with the live scene, Expand (Fullscreen API with a fixed-position fallback; Escape or Close returns to the same scroll position) and "Open on convenium.at". In the window every app is a ship (the ship GLB tinted with the app colour) docked around a larger central station; labels, details panel, hrefs, keyboard and the 2D list fallback are kept. With a panel open the camera frames the selected ship in the free area on its left.
- Decision: the real convenium.at universe will be embedded once the website allows framing: set `content.universeWindow.embedUrl`; the window then shows the iframe (same Expand behaviour). It is empty today.
- Decision: the Marketing demo (built, read-only, sample data) is copied unchanged into `public/marketing/` and opens from the Marketing ship at `./marketing/` in a new tab.
- Added: sticky section index (dots on the right, hidden on phones), ecosystem "More" disclosure per app, FAQ as button plus region, risks as risk and answer rows, steps as numbered rows. Fixed: ecosystem screenshots align to the top of their row; ships no longer crowd on the left when a panel is open.
- Tools: `workflows/build/tools/shots.mjs` takes the presentation screenshots into `workflows/build/data/presentation-shots/`.
- Open: only one ship model exists (`ship-a.glb`); all ships share it and differ by colour.

## 9 Dec 2026: landing page v2 (branch `landing-v2`)

- Decision: v2 replaces v1. Removed the scroll film, the private 3D universe, the long presentation sections, `public/media/film/`, `src/journey`, `src/universe`, `src/sections` (old), `presenter.ts` and the old content. The page is ten short sections, all text in `src/content.ts`, styled with the production hub tokens (glass, panel, chips, buttons).
- Open: emblem options for Design (pen tool / layout) and Intake (inbox / scan) are shown at `?emblems`; the owner chooses. Design currently uses the pen tool.
- Tests: the v1 e2e specs were deleted at the owner's request; the owner tests manually. The Playwright config is kept.
- Captures: `workflows/build/landing-v2/capture.mjs` writes the example screenshots to `public/media/screens/`.
- 3D: hero scene (station, three ships on orbits, sparkles) in `src/three/HeroScene.tsx`, lazy-loaded; the still image is the fallback without WebGL and under load errors. Three.js is only in the lazy chunk. Not yet checked in a real GPU browser.

## 9 Dec 2026: landing v2 redesign after owner feedback ("too plain")

- Decision: emblems A chosen for both: Design = pen tool, Intake = inbox. The B options and the `?emblems` page are removed.
- Decision: the page becomes visual-led. Reference research (Squarespace, Manus, Linear, Raycast, Framer, Runway) points to big imagery, one hero object, bento grids and quiet continuous motion. Done: full-bleed hero (dusk backdrop, transparent 3D canvas, masked title lines, five system chips), branded hero ship (one atlas material remapped in the shader to noir, cotton and cherry; the Convenium mark projected onto the hull as a decal), visual bento for the systems with cover images and a cursor spotlight, a two-row media marquee, Packages with the mascot art and a vertical node flow, Examples as one browser window with tabs, Universe as a full-bleed band, outlined step numbers in How it works, word-by-word heading reveals.
- Art generated with Higgsfield, stored in `public/media/art/gen/` (no text in any image): hero-dusk, universe-toy, mascots-trio, mascot-salon, out-posters, out-cafe, out-builder, cover-{design,marketing,media,hub,academy}, icon-{design,marketing,media,hub,academy}. Only icon-hub is used so far (Founders).
- Universe capture redone without the site UI: `capture.mjs universe` scrolls into the 3D view and hides every DOM element except the canvas.
- Note: the package connector "draw" uses scaleY (transform) instead of stroke-dashoffset, to keep the transform and opacity only rule.
