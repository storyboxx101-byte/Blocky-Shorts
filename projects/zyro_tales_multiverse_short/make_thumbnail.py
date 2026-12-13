#!/usr/bin/env python3
"""Build the 1080×1920 Zyro Tales thumbnail from the rendered opening."""
import subprocess
from pathlib import Path

PROJ = Path(__file__).resolve().parent
ROOT = PROJ.parent.parent
FRAME = PROJ / "build/frames/00002.jpg"
OUT = ROOT / "output/zyro_tales_multiverse_thumbnail.png"
FONT = PROJ / "kit/engine/fonts/InterDisplay-Black.otf"

if not FRAME.exists():
    raise SystemExit(f"Missing frame: {FRAME}")

cmd = [
    "convert", str(FRAME),
    "-resize", "1080x1920!",
    "-fill", "rgba(0,0,0,0.58)", "-draw", "rectangle 0,1480 1080,1920",
    "-gravity", "south",
    "-font", str(FONT), "-pointsize", "86", "-fill", "white",
    "-stroke", "black", "-strokewidth", "10",
    "-annotate", "+0+205", "ZYRO TALES",
    "-pointsize", "42", "-fill", "#ffd84d",
    "-stroke", "black", "-strokewidth", "7",
    "-annotate", "+0+105", "10 SECONDS TO SAVE THE MULTIVERSE",
    str(OUT),
]
subprocess.run(cmd, check=True)
print(f"wrote {OUT}")
