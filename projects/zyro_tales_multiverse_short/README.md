# Zyro Tales — I Had 10 Seconds to Save the Multiverse

A 26.50-second cinematic Roblox-style Short built with the repository's existing Three.js/headless-Chrome renderer.

## Deliverables

- `output/zyro_tales_multiverse_short.mp4`
- `output/zyro_tales_multiverse_short.srt`
- `output/zyro_tales_multiverse_thumbnail.png`
- `output/zyro_tales_multiverse_render_report.json`

## Source narration

The narration is the user-supplied repository file:

`Roblx-2026-12-10-12-27-TEN-SECONDS.-ONE-UNIVERSE.-I-had-to-decide-who-d.mp3`

It is preserved unchanged as `audio/vo.mp3`. No synthetic narration was generated. `audio/vo_timed.wav` is a 90%-speed working copy with no added lead-in and a minimal silent tail, totaling 26.50 seconds. The cut ends on the final spoken word and loops into the opening.

## Project structure

- `story.json` — deterministic 15-shot storyboard and caption timing
- `build_story.py` — regenerates the storyboard
- `build/timing.json` — energy-aligned narration timing
- `audio/vo.mp3` — untouched supplied narration
- `audio/vo_timed.wav` — 30-second paced narration
- `audio/music.mp3` — existing repository music source
- `audio/music_loop.wav` — seamless 30-second music loop
- `audio/music_scored.wav` — music with emotional/tension automation
- `kit/` — isolated copy of the existing animation engine
- `kit/engine/js/multiverse_sets.js` — four project-specific cinematic worlds
- `kit/engine/js/multiverse_props.js` — holographic console and world panels
- `kit/engine/js/multiverse_overlays.js` — countdown, warning and reset overlays
- `make_srt.py` — sidecar captions
- `make_thumbnail.py` — 1080×1920 thumbnail
- `qa.py` — technical, audio, caption and loop validation
- `preview_server.mjs` — local/preview player

## Rebuild

```bash
python3 build_story.py
CHROME_PATH=/tmp/chromium LD_LIBRARY_PATH=/tmp/chromium-libs/lib \
  node kit/scripts/render.mjs check .
CHROME_PATH=/tmp/chromium LD_LIBRARY_PATH=/tmp/chromium-libs/lib \
  node kit/scripts/render.mjs preview .
CHROME_PATH=/tmp/chromium LD_LIBRARY_PATH=/tmp/chromium-libs/lib \
  node kit/scripts/render.mjs frames . --workers 2 --budget 600
python3 kit/scripts/bs.py mix . --vo audio/vo_timed.wav --music audio/music_scored.wav --music-db -13 --sfx-db -6
python3 kit/scripts/bs.py encode . --out ../../output/zyro_tales_multiverse_short.mp4
python3 make_srt.py
python3 make_thumbnail.py
python3 qa.py
```

The renderer is resumable: rerun the same `frames` command after a budget pause.
