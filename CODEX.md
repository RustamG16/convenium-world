# CODEX — project router

1. Always read `ARCHITECTURE-ESSENTIALS.md`.
2. Product or scope question: read `PRD.md`.
3. Runtime, data, build or deployment question: read `ARCHITECTURE.md`.
4. Work boundaries or release checks: read `AGENTS.md`.
5. Prior decisions only when needed: search `PROGRESS-AND-DECISIONS.md`.
6. Your task: read `workflows/<copy|build|media|test>/instructions.md` and its `tools.md`.

## Commands

- `npm ci`, `npm run dev`, `npm run typecheck`, `npm run build`
- `npx playwright test` (Suite C; software WebGL flag)
- From `C:\Users\marij\Projects\Convenium.World\convenium-design`: `python library/tools/verify.py --project C:\Users\marij\Projects\Convenium.World\convenium-world`

## Rules in one line each

- `src/content.ts` is the only place for text, worlds, links and media paths.
- Not on the page: prices, CRM customer names, team names beyond Rustam and Marija, anything from Life, internal addresses other than the hub's public sign-in page.
- The convenium.at website repo is read-only source material.
- Media generation waits for a scenario agreed with the owner.
- No repo creation, push or publish without Rustam's yes.
