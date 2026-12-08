# AGENTS — Convenium.World portfolio

## Read order

Read `ARCHITECTURE-ESSENTIALS.md`, then only the document relevant to the current task. Each agent starts with one line: read `workflows/<task>/instructions.md`.

## Ownership and boundaries

- Writer (Opus) owns `workflows/copy/` and its outputs `workflows/copy/data/content.ts` and `workflows/copy/data/speaker-script.md`.
- Builder (Sonnet, one agent, journey first, then sections) owns `src/`, `e2e/` support files, `.github/` and `package.json`. It copies `workflows/copy/data/content.ts` to `src/content.ts`.
- Helper (Haiku) owns `workflows/media/` and `public/media/`. It copies and compresses existing assets and writes `workflows/media/data/assets.md`.
- Fable plans, fills the six context files, reviews copy against sources, reviews the page on screen and merges. No parallel builders, no extra review agents.
- Never overwrite another agent's output. The convenium.at website repo (`C:\Users\marij\OneDrive\Desktop\Convenium`) is read-only source material: read and copy from it, never change it.
- Media generation (new film, 3D scene, showreel cut) waits for a scenario agreed with the owner. Do not start it before.
- Do not create the GitHub repo, push or publish without Rustam's yes.
- Append to `PROGRESS-AND-DECISIONS.md`; never rewrite earlier entries.

## Evidence and safety

- Every claim on the page traces to the masterplan (`ArkhEthos\docs\CONVENIUM-MASTERPLAN.md`) or the context files in `Convenium.World\`. Traction numbers only if Rustam confirms them.
- Not on the page: prices, customer names from the CRM, team names beyond the two founders (Rustam and Marija), anything from Life, internal addresses other than the hub's public sign-in page.
- No "learning styles" claim for Academy. Marketing, Intake and Media Studio run on the owner's computer and have no public address: say so, do not link.
- No secrets, tokens or `*.local.json` in git. Say what is uncertain.

## Verification

- `npm run typecheck` and `npm run build` pass.
- Playwright Suite C is green (`workflows/test/instructions.md`).
- A screenshot of each section is sent to Rustam before publishing.
- Checked at 390 px, with reduced motion, without WebGL and with the network off.
- `python library/tools/verify.py --project <path>` from convenium-design reports CLEAN.
