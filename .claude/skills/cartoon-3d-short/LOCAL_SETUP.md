# Local setup notes (added on install, 2026-11-29)

Source: https://github.com/mromidev/claude-animated-shorts (MIT). Installed as `.claude/skills/cartoon-3d-short/`,
so Claude Code loads it in every session of this repo and uses it when you ask for an animated short.

## Tested in a Linux cloud container
- Node 22, Python 3.13 (numpy, scipy, pillow), ffmpeg 6.1.
- npm: remotion@4 @remotion/three@4 @remotion/bundler@4 @remotion/renderer@4 @remotion/cli@4 three@0.169
  @react-three/fiber@8 @react-three/postprocessing@2 postprocessing@6 react@18 react-dom@18
- Result: `templates/bridge/` rendered stills 100 and 400 at scale 0.5 (~20 s each, software GL).

## Differences from the upstream SKILL.md
- `templates/scripts/bridge-stills.mjs` has a Windows Chrome path. On Linux use `templates/scripts/linux-stills.mjs`
  (Chromium at `/opt/pw-browsers/chromium`, `gl: "swangle"`), or change `browserExecutable`.
- Kenney CC0 props (`public/bridge/kenney/*.glb`) are not included. Without them the render works, props are skipped.
  Download from https://kenney.nl/assets (nature kit, etc.) if you want them.
- `references/frames/` and `references/sheets/` are NOT committed here (upstream marks them as private style-study
  material). Clone the upstream repo into a scratch folder if a look-match pass needs them.
- Voice: you supply `voice.wav` + `words.json` (no TTS included).
