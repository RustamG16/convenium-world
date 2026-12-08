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
