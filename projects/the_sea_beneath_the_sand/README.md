# The Sea Beneath the Sand

A 250-second, 16:9 animated short built with the project-local Blocky Shorts engine.

## Delivery

- `output/the_sea_beneath_the_sand.mp4` — 1920×1080, 24 fps, H.264/AAC
- `output/the_sea_beneath_the_sand.srt` — 90 caption cues
- `output/the_sea_beneath_the_sand_thumbnail.png` — 1280×720 thumbnail
- `output/the_sea_beneath_the_sand_render_report.json` — technical QA and checksums

The film is rendered from a 1280×720/24 fps master and Lanczos-upscaled to the 1080p delivery file. Captions are burned in and also supplied as SRT.

## Revision notes

- Cinematic low-angle Namar opening with layered ruins, dunes, ships, birds, dust, and light shafts.
- Expanded Kavi blocking and gestures, with safer well/tablet spacing and readable prop inserts.
- Brighter night, cavern, ocean, and deep-water lighting while preserving the moody palette.
- Reference-led Sura redesign with textured skin, luminous tracery, broad fins, throat pleats, and restrained eyes.
- Animated machine drainage, collapsing-city action, and a detailed multi-layer eye reveal.
- Scene-aligned music sections and de-duplicated SFX hits; final mix remains normalized to −14 LUFS.

## Source

- `story.json` — generated 67-shot storyboard
- `build_story.py` — deterministic storyboard generator
- `build/timing.json` — scene-mapped 250-second caption timing
- `narration.txt` — approved 434-word narration
- `audio/vo_final_timed.m4a` — compressed final narration
- `audio/music.mp3` — original synthesized underscore
- `audio/make_audio.py` — deterministic music and SFX generator
- `sfx/` — project-specific wind, drip, shell, and song effects
- `kit/` — project-local renderer and custom Sea Beneath the Sand engine modules

## Rebuild

```bash
python3 projects/the_sea_beneath_the_sand/build_story.py
python3 projects/the_sea_beneath_the_sand/build_story.py
python3 projects/the_sea_beneath_the_sand/audio/make_audio.py
ffmpeg -v error -y -i projects/the_sea_beneath_the_sand/audio/music.wav \
  -codec:a libmp3lame -b:a 192k projects/the_sea_beneath_the_sand/audio/music.mp3
CHROME_PATH=/tmp/chromium LD_LIBRARY_PATH=/tmp/chromium-libs/lib \
  node projects/the_sea_beneath_the_sand/kit/scripts/render.mjs check projects/the_sea_beneath_the_sand
python3 projects/the_sea_beneath_the_sand/kit/scripts/bs.py mix projects/the_sea_beneath_the_sand \
  --vo /home/user/Blocky-Shorts/projects/the_sea_beneath_the_sand/audio/vo_final_timed.wav \
  --music /home/user/Blocky-Shorts/projects/the_sea_beneath_the_sand/audio/music.mp3
CHROME_PATH=/tmp/chromium LD_LIBRARY_PATH=/tmp/chromium-libs/lib \
  node projects/the_sea_beneath_the_sand/kit/scripts/render.mjs frames projects/the_sea_beneath_the_sand --workers 4 --gpu
python3 projects/the_sea_beneath_the_sand/release.py
```

Large reference images, preview sheets, intermediate WAVs, and rendered frame sequences are intentionally kept out of Git.
