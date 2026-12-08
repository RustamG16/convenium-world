# Media: the Helper's task (Haiku now; generation later)

Read `../../ARCHITECTURE-ESSENTIALS.md` first. Sources are read-only: copy, never edit at the source.

## Now: copy and compress existing assets

1. Copy the film frames from `C:\Users\marij\OneDrive\Desktop\Convenium\public\media\universe\film\` (`1920`, `1280`, `720`) into `public/media/universe/film/`.
2. Copy and compress, as the plan needs them: ecosystem screenshots (`convenium-marketing\app\docs\redesign\screens\`, `convenium-hub\docs\mobile\evidence\v2-final\`), brand assets (`convenium-hq\knowledge\brand\assets\`, `BRANDING_ASSETS_CONVENIUM\`, `ArkhEthos\public\media\art\`), the Academy image `convenium-academy-1280.webp` and Academy system film, the By Hand 33 s cut and the teaser and system films (re-encoded for the web: H.264 mp4 plus poster WebP), crew art from the Marketing app, portraits of Rustam and Marija. Use `tools.md` for FFmpeg.
3. Do not copy anything from Life, client screenshots or CRM names.
4. Write `workflows/media/data/assets.md`: one table row per asset with source path, target path under `public/media/`, size before and after, and use on the page.

Never delete or overwrite other files in `workflows/media/data/` or `public/`.

## Later: generation (starts only after the scenario talk with Rustam)

Uses `C:\Users\marij\Projects\convenium-mediastudio` and its project convention.

| Piece | Tool | Lands in the page as |
|---|---|---|
| Showreel cut from existing films and screen recordings | Studio CLI (`scripts\studio.ps1 ingest / preview / render / verify`), FFmpeg, Remotion for titles | the showreel player's file |
| New intro film | generation route chosen in the scenario talk; then `universe-film-frames.mjs` to make scroll frames | the journey's frame folder |
| Ship-interior 3D scene | Blender (`scripts\blender\render_scene.ps1`) from the ship kit, exported for the web | the journey stage, behind the same interface |
| Reel notes | intake analysis step for the three prepared reels | `convenium-intake\library\` notes |

Nothing in this table starts before Rustam and Fable have agreed the scenario.
