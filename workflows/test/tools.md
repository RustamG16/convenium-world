# Test: tools

- Playwright (`@playwright/test`), tests in `e2e/`, config `playwright.config.ts`.
- Start Chromium with software WebGL so the universe renders: launch args `--use-gl=angle`, `--use-angle=swiftshader`, `--enable-unsafe-swiftshader`, `--ignore-gpu-blocklist`.
- Projects: desktop (1440 x 900) and phone (390 x 844).
- `webServer`: `npm run build` then `npm run preview`, or `npm run dev`.
- Network-off check: `context.setOffline(true)` after the first load.
- Nothing runs against the published Pages address until Rustam says so.
