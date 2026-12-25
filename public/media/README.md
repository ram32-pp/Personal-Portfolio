# Drop-In Media Assets Guide

This portfolio runs cleanly on day one with deterministic procedural canvas and SVG visuals so zero images break and initial load remains fast.

When you are ready to drop in real screenshots, reels, or your portrait:

## Recommended Budgets
- **Looping video clips (`.webm`):** `< 1.5 MB`, `5–8 seconds`, muted, no audio track.
- **Poster & editorial stills (`.webp`):** `< 180 KB`, crisp high-contrast export.

## Naming Convention
Place files directly in `public/media/` matching project slugs:
- `claro.webm` / `claro.webp`
- `omniparser.webm` / `omniparser.webp`
- `reliefgrid-ai.webm` / `reliefgrid-ai.webp`
- `zero-variance-fin.webm` / `zero-variance-fin.webp`
- `apex-launch.webp`
- `atelier-restaurant.webp`
- `elara-properties.webp`
- `turphene-interiors.webp`
- `al-faraz-furniture.webp`
- `portrait.webp` (`3:4` monochrome portrait for Section 05)

## Enabling Real Media
In `components/sections/LabAndDispatch.tsx` and `components/work/ProjectArtifactRenderer.tsx`, pass `preferFallback={false}` on `<SafeMediaFrame>` after adding your files. Missing files continue to fall back gracefully to procedural plates.
