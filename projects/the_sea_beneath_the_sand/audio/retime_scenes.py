#!/usr/bin/env python3
"""Place the approved narration into the nine editorial scene windows."""
import subprocess
from pathlib import Path
P = Path(__file__).resolve().parent
src = P / 'vo_timed.wav'
# Source boundaries are between narration sentences. Tempo is relative to the
# already cinematic 0.75x working read; the original natural MP3 remains intact.
scenes = [
    (0.00, 35.00, 0.0, 1.40),    # 1 Impossible Map
    (35.00, 53.30, 25.0, 1.00),  # 2 Forgotten Well
    (53.30, 59.80, 55.0, 1.00),  # 3 Descent
    (59.80, 85.00, 75.0, 1.00),  # 4 Hidden Ocean
    (85.00, 121.00, 105.0, 1.20),# 5 Lost City and Sura
    (121.00, 156.50, 135.0, 1.19),# 6 Machine Awakens
    (156.50, 184.00, 165.0, 1.00),# 7 Escape and Rescue
    (184.00, 202.50, 195.0, 1.00),# 8 Final Song
    (202.50, 229.00, 225.0, 1.06),# 9 Final Mystery
]
filters = []
for i, (a, b, dest, tempo) in enumerate(scenes):
    delay = round(dest * 1000)
    filters.append(f'[0:a]atrim=start={a}:end={b},asetpts=PTS-STARTPTS,atempo={tempo},adelay={delay}|{delay}[s{i}]')
filters.append(''.join(f'[s{i}]' for i in range(len(scenes))) + f'amix=inputs={len(scenes)}:normalize=0,apad=whole_dur=250,atrim=0:250[out]')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-filter_complex', ';'.join(filters), '-map', '[out]', '-ar', '44100', '-ac', '1', str(P / 'vo_final_timed.wav')], check=True)
print(P / 'vo_final_timed.wav')
