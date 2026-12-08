# ARCHITECTURE ESSENTIALS

Read this file before changing the project.

1. Source of truth: `src/content.ts` holds every text, world, link and media path. Components only render it.
2. Protected: the convenium.at website repo (`C:\Users\marij\OneDrive\Desktop\Convenium`) and the hub are read-only sources; copy, never edit. Not on the page: prices, CRM customer names, team names beyond Rustam and Marija, anything from Life, internal addresses other than the hub's public sign-in page.
3. Runtime: Vite + React 19 + GSAP ScrollTrigger + Lenis + react-three-fiber. Static, relative base path, fonts self-hosted, no backend, no tracking, no form, English only.
4. Gates: reduced motion, no WebGL and 390 px get the list and plain sections; no sideways scroll at 390 px; no console errors; works offline.
5. Commands: `npm run dev`, `npm run typecheck`, `npm run build`, `npx playwright test`; context files: `python library/tools/verify.py --project <path>` from convenium-design.
6. Publication: GitHub Pages built in CI only. The repo is created and the media generation starts only with Rustam's yes; media generation waits for an agreed scenario. No secrets in the repo.
