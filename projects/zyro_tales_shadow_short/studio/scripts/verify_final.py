"""Checks a finished video against its final.json and words.json.
usage: python verify_final.py <video.mp4> <project dir> <contact sheet out.jpg>
 - caption switches: detected frame changes vs expected word onset frames
 - cuts: biggest picture change near each shot's expected start
 - audio: stream duration/ending level vs speech duration
 - optionally re-transcribes the muxed audio and compares caption onsets

Frames are analyzed as a stream; only small contact-sheet thumbnails are retained.
"""
import sys, json, subprocess, os
import numpy as np, cv2, imageio_ffmpeg

video, proj, sheet = sys.argv[1:4]
fin = json.load(open(os.path.join(proj, "final.json")))
words = json.load(open(os.path.join(proj, "words.json")))
cap = cv2.VideoCapture(video)
if not cap.isOpened():
    raise SystemExit(f"could not open video: {video}")
expected_n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
fps = float(cap.get(cv2.CAP_PROP_FPS))
starts = np.cumsum([0] + [s["frames"] for s in fin["shots"]["shots"]])[1:-1].tolist()
caption_starts = [int(c["f"]) for c in fin["captions"] if int(c["f"]) > 0]
first_caption = int(fin["captions"][0]["f"]) if fin["captions"] else 0
need_tiles = {0}
for s in [0] + starts:
    need_tiles.add(int(s))
    need_tiles.add(int(s + 8))
if expected_n > 0:
    need_tiles.add(expected_n - 1)

tiles_by_frame = {}
diffs = []
changes = []
blank = 0
prev = None
prev_mask = None
last_thumb = None
n = 0
H = W = 0
while True:
    ok, frame = cap.read()
    if not ok:
        break
    if n == 0:
        H, W = frame.shape[:2]
        print(f"video: {W}x{H}, {fps:.3f} fps, container reports {expected_n} frames")
    # Caption band: near-white pixels should mostly be caption glyphs, not dark room detail.
    band = frame[int(H * 0.76):int(H * 0.87), int(W * 0.1):int(W * 0.9)]
    mask = band.min(axis=2) > 236
    pixels = int(mask.sum())
    if n >= first_caption and pixels < 150:
        blank += 1
    if prev_mask is not None:
        changed = int(np.count_nonzero(mask ^ prev_mask))
        if changed > 0.25 * max(pixels, int(prev_mask.sum()), 1):
            changes.append(n)
    prev_mask = mask
    if prev is not None:
        diffs.append(float(np.abs(frame.astype(np.int16) - prev.astype(np.int16)).mean()))
    if n in need_tiles:
        thumb = cv2.resize(frame, (180, 240), interpolation=cv2.INTER_AREA)
        tiles_by_frame[n] = thumb
        last_thumb = thumb.copy()
    else:
        last_thumb = cv2.resize(frame, (180, 240), interpolation=cv2.INTER_AREA)
    prev = frame
    n += 1
cap.release()
if n == 0:
    raise SystemExit("video contains no decodable frames")
print(f"decoded frames: {n}; expected {sum(s['frames'] for s in fin['shots']['shots'])}; duration {n / fps:.3f} s")

if caption_starts:
    offsets = [min(changes, key=lambda x: abs(x - e)) - e for e in caption_starts] if changes else []
    if offsets:
        print(f"captions: {len(caption_starts)} expected switches, {len(changes)} detected; offsets min {min(offsets)} max {max(offsets)} frames; exact {sum(o == 0 for o in offsets)}/{len(offsets)}; blank band frames after first word: {blank}")
    else:
        print(f"captions: {len(caption_starts)} expected switches, none detected; blank band frames after first word: {blank}")
else:
    offsets = []
    print("captions: no nonzero caption start frames to compare")

for s in starts:
    lo, hi = max(1, s - 3), min(n, s + 4)
    if lo >= hi:
        print(f"  cut expected at frame {s}: unavailable")
        continue
    k = max(range(lo, hi), key=lambda i: diffs[i - 1])
    print(f"  cut expected at frame {s}: biggest picture change at {k} (offset {k - s:+d})")

# Decode the delivered AAC stream for level/ending checks.
raw_result = subprocess.run(
    [imageio_ffmpeg.get_ffmpeg_exe(), "-v", "error", "-i", video, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"],
    capture_output=True,
)
if raw_result.returncode:
    raise SystemExit("audio decode failed: " + raw_result.stderr.decode("utf-8", "replace"))
a = np.frombuffer(raw_result.stdout, np.int16).astype(np.float32) / 32768
win = 160
m = len(a) // win
rms = np.sqrt((a[:m * win].reshape(m, win) ** 2).mean(axis=1) + 1e-12) if m else np.array([])
loud = np.nonzero(20 * np.log10(rms) > -50)[0] if len(rms) else np.array([], dtype=int)
if len(loud):
    end = (int(loud[-1]) + 1) * win / 16000
    tail = rms[max(0, int(loud[-1]) - 9):int(loud[-1]) + 1]
    tail_db = 20 * np.log10(max(float(tail.mean()), 1e-12))
    speech_end = float(words["speech_end"])
    print(f"audio: {len(a) / 16000:.3f} s; last sound above -50 dBFS at {end:.3f} s (speech ends {speech_end:.3f} s); silent hold {n / fps - end:.3f} s; last 100 ms RMS {tail_db:.1f} dBFS")
else:
    print(f"audio: {len(a) / 16000:.3f} s; no sound above -50 dBFS")

try:
    from faster_whisper import WhisperModel
    model_path = os.environ.get("WHISPER_MODEL", "small")
    segs, _ = WhisperModel(model_path, device="cpu", compute_type="int8").transcribe(a, word_timestamps=True, language="en")
    heard = [w for s in segs for w in s.words]
    if len(heard) == len(fin["captions"]):
        d = [c["f"] / fps - w.start for c, w in zip(fin["captions"], heard)]
        print(f"sync: caption start minus spoken onset in the finished file: median {np.median(d) * 1000:+.0f} ms, worst {max(d, key=abs) * 1000:+.0f} ms")
    else:
        print(f"sync: re-transcription heard {len(heard)} words vs {len(fin['captions'])} captions; not compared")
except Exception as e:
    print("sync: skipped:", e)

# Contact sheet at cuts and eight frames into each shot. Keep thumbnails only to avoid a multi-GB frame list.
keys = []
for s in [0] + starts:
    for k in (int(s), int(s + 8)):
        if k < n and k in tiles_by_frame and k not in keys:
            keys.append(k)
last_k = n - 1
last = tiles_by_frame.get(last_k, last_thumb)
if last is not None and last_k not in keys:
    keys.append(last_k)
tiles = []
for k in keys:
    t = tiles_by_frame.get(k)
    if t is None and k == last_k:
        t = last
    if t is None:
        continue
    t = t.copy()
    cv2.putText(t, str(k), (4, 16), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 255, 255), 1)
    tiles.append(t)
if tiles:
    while len(tiles) % 9:
        tiles.append(np.zeros_like(tiles[0]))
    os.makedirs(os.path.dirname(os.path.abspath(sheet)), exist_ok=True)
    cv2.imwrite(sheet, np.vstack([np.hstack(tiles[i:i + 9]) for i in range(0, len(tiles), 9)]))
    print(f"contact sheet: {sheet}")
