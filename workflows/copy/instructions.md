# Copy: the Writer's task (Opus)

Skills: `marketing:content-creation`, `design:ux-copy`. Read `../../ARCHITECTURE-ESSENTIALS.md` and `../../PRD.md` first.

## Task

Write all page text and a speaker script for Rustam's WKO talk (9 Dec 2026). English only. Plain, short, honest. Every claim traced to a source below; mark anything unconfirmed instead of inventing it.

## Output files (only these)

- `workflows/copy/data/content.ts`: every text, world (one `href` each), section, state label and media path. The Builder copies it to `src/content.ts`.
- `workflows/copy/data/speaker-script.md`: one paragraph per beat, about five minutes in total.

Never delete or overwrite other files in `workflows/copy/data/`.

## Content

- Journey title cards over the film: the name, the motto "One System. Many Realities.", what it is.
- Worlds and hrefs: Hub `https://team.convenium.at`; Design `https://convenium.at`; Marketing, Intake, Media Studio link to their section further down (they run on the owner's computer, no public address); Mobile app `https://team.convenium.at/m/`; Academy "Coming soon", no link; the station in the middle opens the About section. Each world has: name, one line, state (Live, Runs on your computer, In build), screenshot path.
- Sections in scroll order: 1 journey and universe; 2 the idea (problem, answer, who it is for; masterplan sections 1, 2, 5, rewritten short); 3 the ecosystem in detail (Hub, Marketing, Design, Intake, Media Studio, Life, mobile app: one block per app, colour and emblem from `Convenium.World\README.md`); 4 how it connects (one diagram, caption); 5 a team of agents per department (Marketing captain as example); 6 showreel; 7 brand; 8 Convenium.Academy coming soon (three lines from masterplan 7.7, no "learning styles" claim); 9 where we are, what is next (live today, next, later; traction numbers only if Rustam confirms); 10 about me (Rustam: role, what he built; one line for Marija as co-founder); 11 contact (email link and convenium.at).
- Not on the page: prices, customer names from the CRM, team names beyond Rustam and Marija, anything from Life, internal addresses other than the hub's public sign-in page.

## Sources

- Masterplan: `C:\Users\marij\Projects\ArkhEthos\docs\CONVENIUM-MASTERPLAN.md` (sections 1, 2, 5, 7.7).
- Ecosystem files: `C:\Users\marij\Projects\Convenium.World\README.md`, `CONVENIUM-CONTEXT.md`, `CONVENIUM-PLAN.md`.
- Public copy of convenium.at: `C:\Users\marij\OneDrive\Desktop\Convenium` (read-only).
- Brand tokens and voice: `C:\Users\marij\Projects\convenium-hq\knowledge\brand\README.md`.

## Done when

Both files exist, every claim has a source line in a comment or a short list at the end of `speaker-script.md`, and open questions are listed for Rustam.
