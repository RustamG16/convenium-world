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
