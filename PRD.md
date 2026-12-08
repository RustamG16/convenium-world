# PRD — Convenium.World portfolio

## Problem and goal

Rustam presents Convenium.World as a startup at the WKO on 9 December 2026. He needs one digital presentation that ties all existing material together, shows every app of the ecosystem, and lists Convenium.Academy as coming soon. The page opens like convenium.at/universe/: scrolling travels through a film and hands over to a live 3D universe where each world opens its own address. The goal is a page he can present from a laptop, with or without internet, and later extend with newly generated media.

## Audience

- Primary: the WKO audience listening to Rustam's talk.
- Secondary: anyone who opens the published link afterwards (partners, investors, future customers).

## Success criteria

- The page is published on GitHub Pages and opens on the presentation laptop and on a phone.
- Scrolling the runway reaches the live universe; "Skip to the universe" does the same at once.
- Every world opens its panel, and its "Open" link carries the address from `src/content.ts`. Academy has no link.
- All eleven sections render in scroll order, in English only.
- Presenter mode works: arrow keys and Page Up/Down move beat to beat and section to section; `F` goes fullscreen.
- The local copy works with the network switched off.
- A 390 px screen has no sideways scroll; reduced motion and no-WebGL users get the list and plain sections.
- No console errors, every link answers, Playwright Suite C is green.
- Changing the talk means editing one file: `src/content.ts`.

## Data and publication boundary

- May be published: copy, screenshots, films, brand art and the public addresses listed in `src/content.ts`.
- Not on the page: prices, customer names from the CRM, team names beyond the two founders (Rustam and Marija), anything from Life, internal addresses other than the hub's public sign-in page.
- No backend, no tracking, no form, no cookies.
- The personal "About me" part is about Rustam only; company facts sit inside the Convenium universe section.
- The convenium.at website repo is read-only source material: assets are copied, never edited there.

## Out of scope

- The new intro film and the ship-interior 3D scene: generated later, only after the scenario is agreed with Rustam.
- convenium.world DNS (later).
- Traction numbers unless Rustam confirms them.
- Languages other than English.
- Any backend, login or contact form.
