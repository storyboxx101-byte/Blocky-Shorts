#!/usr/bin/env python3
"""Create the sidecar SRT from the approved narration timing."""
import json
from pathlib import Path

PROJ = Path(__file__).resolve().parent
ROOT = PROJ.parent.parent
story = json.loads((PROJ / "story.json").read_text())
timing = json.loads((PROJ / "build/timing.json").read_text())
info = json.loads((PROJ / "build/info.json").read_text())


def ts(seconds):
    ms = round(seconds * 1000)
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


cues = []
line_index = 0
for shot in info["shots"]:
    lines = shot["lines"]
    for k, text in enumerate(lines):
        start = timing["lines"][line_index]["start"]
        end = timing["lines"][line_index + 1]["start"] if line_index + 1 < len(timing["lines"]) else shot["end"]
        cues.append((start, max(end, start + 0.20), text.replace("*", "").upper()))
        line_index += 1

out = ROOT / "output/zyro_tales_multiverse_short.srt"
out.parent.mkdir(exist_ok=True)
blocks = []
for i, (start, end, text) in enumerate(cues, 1):
    blocks.append(f"{i}\n{ts(start)} --> {ts(end)}\n{text}\n")
out.write_text("\n".join(blocks), encoding="utf-8")
print(f"wrote {out} ({len(cues)} cues)")
