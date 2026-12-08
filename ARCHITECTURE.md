# ARCHITECTURE — Convenium.World portfolio

## Runtime and stack

Vite + React 19 + TypeScript + GSAP ScrollTrigger, Lenis for smooth scroll, react-three-fiber for the 3D universe. Static output with a relative base path (`import.meta.env.BASE_URL`), so it runs on github.io, on a custom domain and from a local folder. Fonts are self-hosted through `@fontsource-variable` (Archivo display, Newsreader editorial, Inter UI). No backend, no tracking, no form. Static output is chosen because the page must work offline in front of an audience.

## Source layout and boundaries

```
PRD.md ARCHITECTURE.md ARCHITECTURE-ESSENTIALS.md AGENTS.md CODEX.md CLAUDE.md PROGRESS-AND-DECISIONS.md
src/        the page; src/content.ts is the single source of every text, world, link and media path
public/     media (film frames, screenshots, videos, art); copied in, never edited at the source
e2e/        Playwright tests (Suite C)
workflows/  copy, build, media, test; each with instructions.md, tools.md, data/
.claude/skills/taste-skill   the taste skill (its scripts/gate.mjs is missing, checks done by hand)
```

Components only render `content.ts`. Source material lives outside this repo and is read-only: the convenium.at website repo (`C:\Users\marij\OneDrive\Desktop\Convenium`), the hub (`convenium-hub`, `origin/main`, `src/app/system/universe`), the masterplan (`ArkhEthos\docs\CONVENIUM-MASTERPLAN.md`) and the ecosystem files in `Convenium.World\`.

## Interfaces and state

- `src/content.ts` exports texts, sections, worlds (one `href` each) and media paths.
- The journey is one GSAP timeline over a tall scroll runway; progress goes in, picture comes out. Beat sheet: BEATS cue .04, film .96, mapLead .90, push .93, skipOut .96, enter .985; title cards at .14, .42, .70.
- The film is a canvas scrubber over WebP frames in `public/media/universe/film/{1920,1280,720}`. A new film replaces the frame folder (`scripts/universe-film-frames.mjs` makes frames from any clip).
- At 90 percent the live 3D map starts under the last frame. At .985 the handover runs: frame fades 0.25 s `power1.out`, camera dashes 1.2 s `expo.out` into the system (`far` to `system` pose via `setPoseProgress`). `data-mode` changes from `intro` to `map`.
- Fallback: if the handover is not clean, the film ends in a plain crossfade to the universe (the site's reduced-motion path). Also: "Skip to the universe" button, 2D list for phones and no WebGL, reduced motion plays the film once.
- No persistence, no network calls at runtime.

## Build, verification and deployment

- `npm ci`, `npm run typecheck`, `npm run build` (output `dist/`), `npm run dev`; tests with `npx playwright test` (software WebGL flag so the universe renders).
- Deployment: GitHub Pages workflow `.github/workflows/pages.yml`, modelled on `ArkhEthos\.github\workflows\pages.yml`: build in CI, never publish a local `dist/`. Repo `RustamG16/convenium-world` is created only with Rustam's yes.
- Verification: Playwright Suite C, a screenshot of each section for Rustam, a check on the presentation laptop online and offline, and `python library/tools/verify.py --project <path>` from convenium-design for the context files.

## Decisions and costs

- Ported from our own code (Lenis, motion tokens, film scrubber, universe), not imitated: the largest piece, built first.
- Frames (about 16 MB) cost size but give identical scrubbing on every device.
- Three agents one after another, no framework: see `PROGRESS-AND-DECISIONS.md` and `workflows/`.
