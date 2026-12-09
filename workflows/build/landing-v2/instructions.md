# Landing page v2: brief

Written 9 Dec 2026 from the owner's own words. This replaces the current page at https://rustamg16.github.io/convenium-world/ . The owner rejected v1: too long, repeated text, wrong story, design not in the hub's style, a scroll film and a private 3D world nobody asked for. Do not reuse v1's sections or copy.

Deadline: the owner meets the WKO startup officer (one adviser, one hour) today at 14:00. A first complete version must be published before then; polish continues after.

## 1. What Convenium is (the story, in the owner's order)

Five systems:

| System | What it does | State | Opens |
|---|---|---|---|
| Convenium.Design | Builds websites and apps | Live | https://rustamg16.github.io/convenium-shipyard/ |
| Convenium.Marketing | Builds 3D worlds, ecosystems and agent teams for a business | Live demo | ./marketing/ |
| Convenium.Media | Generates images, video, mascots and brand assets | Coming soon | none |
| Convenium.Hub | The place to control everything | Live (sign-in) | https://team.convenium.at |
| Convenium.Academy | Where people learn | Coming soon | none |

The name is Convenium.Media, never "Video Studio" or "Media Studio".

The business: products are combinations of these systems, sold as packages. A customer picks what they need. Each system can also be used on its own by subscription. "App inside app inside app."

First package, the mascot brand: Media generates the mascot; Design builds a custom-coded website or app with the mascot in it and as the chatbot; Marketing builds the world and the strategy around it; the Hub controls it. One cartoon, animated style. Customers' mascots live together in one Convenium universe.

Go to market: pillar by pillar. Hair & Beauty first, then one business type after another. Each type gets its own package, because the landing page, the features, the marketing strategy and the AI workflows differ per type.

Position: the customer owns everything (code, design, domain). Custom-coded, not a template build. Say this as a position; no statistics, no claims about other agencies' prices.

How it is built and run:
1. Plan a tool or feature in any chat (ChatGPT or Claude) connected to the hub through MCP.
2. The request lands in the hub.
3. The owner approves it.
4. It is built locally on the owner's computer, on a subscription, and published back to the hub.
No API cost; approval on every build and run.

Where it goes: customer ecosystems (create, change or copy workflows); the Shipyard as an open place to share AI workflow systems and skills; the mascot universe with stories and collaborations between brands; a universe view to run several businesses with their CRMs.

No customers yet and no registered business: never write "customers", "clients served" or any number. HomeRizz is "first customer project, in progress".

## 2. Page structure (short: ten sections, no repetition)

1. Hero. Line: "One system. Many realities." One sentence on what Convenium is. A 3D hero scene (see section 4). Buttons: "See the examples", "Open the universe".
2. The five systems. One glass card each: emblem, colour, one line, state chip, link.
3. Packages. The mascot brand package drawn as the systems it combines. Hair & Beauty as the first business type; next types as a short row. No prices.
4. Examples (mascot websites). Large screenshot cards opening the live sites:
   - https://rustamg16.github.io/rayda-concept/
   - https://rustamg16.github.io/homerizz/
   - https://rustamg16.github.io/uske/
5. A customer's ecosystem. Two cards: https://rustamg16.github.io/homerizz/team/ (3D team) and https://rustamg16.github.io/homerizz/hub (hub).
6. AI content. Plays the videos in `public/media/ai-content/` (the owner drops files there; generate the list at build time; hide the section while the folder is empty).
7. How it works. The four steps above as one diagram. A button "Architecture diagram" that stays hidden until the owner supplies the link (`content.architectureUrl`).
8. The universe. A window showing convenium.at's universe: a sharp capture or short loop today (the site refuses framing), opening https://convenium.at/universe/ on click. Use an iframe when `content.universeEmbedUrl` is set. Do NOT build a second 3D universe.
9. Why it matters, where it goes. Ownership and custom code; then Shipyard, customer ecosystems, mascot universe in three short blocks.
10. Founders and contact. Rustam and Marija (spell Marija), https://convenium.at . No other names.

Every sentence appears once. If a section needs more than about 60 words, cut.

## 3. Design: the hub's DNA

- Use the Convenium hub's own interface language: glass panels (glassmorphism), chips, buttons, section heads, dark tokens, typefaces. Read the real source in `C:\Users\marij\Projects\convenium-hub` (read `origin/main` with `git show`; styles, tokens and the UI primitives; `src/app/system/appUi.tsx` holds the app emblems and colours). This repo already has ports in `src/ui/primitives.tsx` and `src/ui/emblems.tsx`; compare them with the hub and correct them where they differ. The page must look like the same product family as the production hub.
- Emblems: the owner likes the current line-icon emblems for the apps (megaphone, aperture, sprout, station and the rest) and their style. Keep that style. Two must change: Design (the compass does not fit) and Intake (the funnel can change). Propose two options for each in the same style and show them to the owner.
- Use many more icons, 3D elements and small UI pieces in that style across the page, so it is visual rather than text.
- Laptop first: everything readable at 1366x768 and 1440x900. Screenshot sources at 2x the displayed size; text at least 14 px; no text baked into images.

## 4. Motion and 3D

- GSAP with ScrollTrigger and @gsap/react for reveals and section motion; Lenis for smooth scroll (both already installed). Follow the motion tokens in this repo (`src/motion.ts` or equivalent: about 0.62 s, expo out, 0.07 stagger).
- No frame-scrubbed scroll film at the start and no tall scroll runway. The hero is a normal hero.
- 3D: a hero scene and small 3D accents, rendered with three.js / react-three-fiber (installed), built from the existing CC0 models (ship, station, crew) or new ones made in Blender. Blender and the render script live in `C:\Users\marij\Projects\convenium-mediastudio` (`scripts\blender\render_scene.ps1`). Keep models small (meshopt), respect reduced motion, and fall back to a still image without WebGL.
- Order of work: structure and content first, then motion, then 3D, so a correct page exists before the deadline even if 3D slips.

## 5. Skills (must be loaded and shown to be used)

Invoke with the Skill tool before writing UI: `emil-design-eng:emil-design-eng`, `impeccable:impeccable`, `frontend-design:frontend-design`, `gsap-scrolltrigger:gsap-scrolltrigger`, `gsap-react:gsap-react`, `gsap-performance:gsap-performance`, `three-guide:three-guide`. Read the taste skill in full at `.claude/skills/taste-skill/SKILL.md` (its gate script is missing; do its checks by hand).

Proof for the owner, in the final report: for each skill, one line naming a concrete decision it changed on the page. A skill that changed nothing counts as not used.

## 6. Rules

- English only. No prices, no customer or lead names beyond the public example sites, nothing from the private Life area.
- All text and links in `src/content.ts`; components only render it.
- Show the owner screenshots (1440x900 and 390x844) before publishing. After publishing, open the live address in a browser and check it; a passing build is not a check.
- Update `e2e/` for the new structure and keep it passing. Append to `PROGRESS-AND-DECISIONS.md`.
- Keep `public/marketing/` (the Marketing demo) untouched.
- Publishing is a push to `main` of `RustamG16/convenium-world`; ask the owner first.
- The convenium.at website repo is read-only.

## 7. Git

Work in `C:\Users\marij\Projects\Convenium.World\convenium-world`. Create branch `landing-v2` from `main`. `main` is also checked out as a worktree at `C:\Users\marij\Projects\Convenium.World\.wt-world-main`; publish by merging `landing-v2` into `main` there and pushing.

## 8. After the meeting (not part of the first version)

Business plan, presenter guide, the knowledge-base entries in the hub, and the architecture diagram update are separate tasks; the owner will bring the adviser's answers on focus and pricing.
