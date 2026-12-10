#!/usr/bin/env python3
"""Technical, audio, caption and loop QA for the Zyro Tales short."""
import json
import re
import subprocess
from pathlib import Path

import numpy as np

PROJ = Path(__file__).resolve().parent
ROOT = PROJ.parent.parent
VIDEO = ROOT / "output/zyro_tales_multiverse_short.mp4"
SRT = ROOT / "output/zyro_tales_multiverse_short.srt"
THUMB = ROOT / "output/zyro_tales_multiverse_thumbnail.png"
MIX = PROJ / "build/mix.wav"
QA = PROJ / "build/qa"
QA.mkdir(parents=True, exist_ok=True)
for old_still in QA.glob("final_*.jpg"):
    old_still.unlink()


def run(cmd, check=True):
    result = subprocess.run(cmd, check=check, capture_output=True, text=True)
    return result.stdout + result.stderr


def decode(path, sr=44100):
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"],
        check=True, capture_output=True,
    ).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


# Full decode: any corrupt packet or decode error fails the QA.
subprocess.run(["ffmpeg", "-v", "error", "-i", str(VIDEO), "-f", "null", "-"], check=True)

info = run(["ffmpeg", "-hide_banner", "-i", str(VIDEO)], check=False)
m = re.search(r"Duration: (\d+):(\d+):(\d+\.\d+)", info)
duration = int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))
assert "1080x1920" in info, info
assert "30 fps" in info, info
assert "h264" in info.lower(), info
assert "aac" in info.lower(), info
assert 26.4 <= duration <= 26.6, duration

progress = run([
    "ffmpeg", "-v", "error", "-i", str(VIDEO), "-map", "0:v:0",
    "-progress", "pipe:1", "-nostats", "-f", "null", "-"
])
frames = int(re.findall(r"frame=(\d+)", progress)[-1])
assert frames == 795, frames

loud = run([
    "ffmpeg", "-hide_banner", "-i", str(VIDEO), "-af",
    "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"
])
loud_json = json.loads(loud[loud.rfind("{"):loud.rfind("}") + 1])
assert -14.6 <= float(loud_json["input_i"]) <= -13.6, loud_json
assert float(loud_json["input_tp"]) <= -0.8, loud_json

# Measure AAC mux/decode lag against the pre-encode mix.
final_audio = decode(VIDEO)
mix_audio = decode(MIX)
scene_windows = [(0.00, 4.50), (4.50, 9.98), (9.98, 17.08), (17.08, 21.79), (21.79, 25.19), (24.94, 26.50)]
scene_rms_db = []
for start, end in scene_windows:
    segment = mix_audio[round(start * 44100):round(end * 44100)]
    scene_rms_db.append(round(float(20 * np.log10(np.sqrt(np.mean(segment ** 2)) + 1e-12)), 2))
scene_rms_spread = max(scene_rms_db) - min(scene_rms_db)
assert scene_rms_spread <= 8.0, scene_rms_db
n = min(len(final_audio), len(mix_audio))
a = final_audio[:n].astype(np.float64)
b = mix_audio[:n].astype(np.float64)
max_lag = 4410
size = 1 << (2 * n - 1).bit_length()
corr = np.fft.irfft(np.fft.rfft(a, size) * np.conj(np.fft.rfft(b, size)), size)
indices = np.arange(-max_lag, max_lag + 1)
lag_samples = int(indices[np.argmax(corr[indices % size])])
lag_ms = lag_samples / 44100 * 1000
assert abs(lag_ms) <= 25, lag_ms

# Caption colour, required emphasis and SRT structure.
story = json.loads((PROJ / "story.json").read_text())
timing = json.loads((PROJ / "build/timing.json").read_text())
pre_reset_countdowns = [f["countdown"] for shot in story["shots"][:12] for f in shot.get("fx", []) if "countdown" in f]
assert len(pre_reset_countdowns) == 12
assert all(c.get("global") and c.get("zeroAt") == 23.23 for c in pre_reset_countdowns)
assert timing["total"] <= 26.55
assert story["shots"][-1].get("matchEnd") is True
assert story["style"]["caption"]["highlight"] == "#ffd84d"
assert len(timing["lines"]) == 31
srt = SRT.read_text(encoding="utf-8")
cues = re.findall(r"(\d+)\n(\d\d:\d\d:\d\d,\d\d\d) --> (\d\d:\d\d:\d\d,\d\d\d)\n([^\n]+)", srt)
assert len(cues) == 31, len(cues)
for phrase in ["TEN SECONDS", "ONE UNIVERSE", "THREE WORLDS", "EMPTY", "MY FIRST", "ROBLOX FRIEND", "DISAPPEAR", "ZERO"]:
    assert phrase in srt, phrase
assert "SUBSCRIBE" not in srt
assert "PART 2" not in srt

# Thumbnail dimensions.
identify = run(["identify", "-format", "%w %h", str(THUMB)])
assert identify == "1080 1920", identify

# Extract QA stills from the actual encoded file.
times = [0.0, 0.8, 3.5, 5.2, 6.6, 8.8, 10.6, 12.6, 13.4, 15.8, 17.6, 20.2, 22.2, 23.3, 23.35, 24.4, 25.45, 25.95, 26.4]
for t in times:
    subprocess.run([
        "ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", str(VIDEO),
        "-frames:v", "1", str(QA / f"final_{t:05.2f}.jpg")
    ], check=True)

# Loop composition check: compare the opening caption beat with the final held frame.
loop_a = QA / "loop_open.jpg"
loop_b = QA / "loop_end.jpg"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "0.00", "-i", str(VIDEO), "-frames:v", "1", str(loop_a)], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "26.466667", "-i", str(VIDEO), "-frames:v", "1", str(loop_b)], check=True)
loop_cmp = subprocess.run(["compare", "-metric", "RMSE", str(loop_a), str(loop_b), "null:"], capture_output=True, text=True, check=False)
loop_rmse = float(loop_cmp.stderr.strip().split()[1].strip("()"))
assert loop_rmse <= 0.12, loop_rmse

report = {
    "file": str(VIDEO.relative_to(ROOT)),
    "duration_seconds": round(duration, 3),
    "frames": frames,
    "resolution": "1080x1920",
    "fps": 30,
    "video_codec": "h264",
    "audio_codec": "aac",
    "integrated_lufs": float(loud_json["input_i"]),
    "true_peak_dbtp": float(loud_json["input_tp"]),
    "audio_sync_lag_ms": round(lag_ms, 3),
    "scene_rms_db": scene_rms_db,
    "scene_rms_spread_db": round(scene_rms_spread, 2),
    "caption_highlight": "#ffd84d",
    "srt_cues": len(cues),
    "caption_emphasis_terms": "passed",
    "thumbnail": "1080x1920",
    "full_decode": "passed",
    "loop_composition_rmse": loop_rmse,
    "countdown": "continuous 10-to-0 timeline; resets on the spoken reset cue",
    "ending": "cuts on the final spoken TEN SECONDS with no silent tail",
    "narration": "user-supplied repository MP3; no synthetic voice",
    "music": "existing repository track, looped and dynamically scored",
    "sfx_events": len(json.loads((PROJ / "build/events.json").read_text())),
    "remaining_limitations": [
        "Narration timing uses energy alignment because no timestamped transcript was supplied.",
        "The supplied 24.16 s narration was slowed to 90% for a 26.50 s cinematic cut; the original file is preserved.",
        "The final composition matches the opening and the music bed is cross-looped, but player-specific loop behaviour may vary."
    ],
}
(ROOT / "output/zyro_tales_multiverse_render_report.json").write_text(json.dumps(report, indent=2) + "\n")
print(json.dumps(report, indent=2))
