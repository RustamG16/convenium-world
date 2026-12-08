# Media: tools

Media studio root: `C:\Users\marij\Projects\convenium-mediastudio`.

| Need | Tool |
|---|---|
| Ingest, preview, render, verify a project | `scripts\studio.ps1 ingest`, `preview`, `render`, `verify` (also `doctor`, `help`) |
| Encode, resize, compress | FFmpeg from `.tools\ffmpeg-9.0.2-essentials_build` |
| Titles and motion graphics | Remotion templates in `templates\remotion` |
| 3D renders | Blender via `scripts\blender\render_scene.ps1` (Blender 4.5 in `.tools`) |
| Project template | `templates\project` (`project.json`, `export-profiles.json`) |

Project folder convention: `projects\<name>\` with `originals`, `source`, `assets`, `work`, `exports`, `previews`. Originals are never overwritten.

For the current copy-and-compress task only FFmpeg and a WebP encoder are needed; output goes to `public/media/` in this repo. Generation tools are used only after the scenario is agreed with Rustam.
