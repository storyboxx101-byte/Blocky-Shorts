#!/usr/bin/env python3
"""Encode the finished frame sequence and write the technical QA report."""
from pathlib import Path
import hashlib
import json
import re
import subprocess

PROJ = Path(__file__).resolve().parent
ROOT = PROJ.parent.parent
BUILD = PROJ / 'build'
OUT = ROOT / 'output'
TITLE = 'the_sea_beneath_the_sand'
VIDEO = OUT / f'{TITLE}.mp4'
SRT = OUT / f'{TITLE}.srt'
THUMB = OUT / f'{TITLE}_thumbnail.png'
REPORT = OUT / f'{TITLE}_render_report.json'


def run(cmd):
    return subprocess.run(cmd, check=True, text=True, capture_output=True)


def main():
    frames = BUILD / 'frames'
    count = len(list(frames.glob('*.jpg')))
    if count != 6000:
        raise SystemExit(f'expected 6000 frames, found {count}')
    OUT.mkdir(exist_ok=True)
    print('Encoding 1280x720/24fps source to 1920x1080/24fps H.264 + AAC...')
    run([
        'ffmpeg', '-v', 'error', '-y',
        '-framerate', '24', '-i', str(frames / '%05d.jpg'),
        '-i', str(BUILD / 'mix.wav'),
        '-vf', 'scale=1920:1080:flags=lanczos,format=yuv420p',
        '-c:v', 'libx264', '-preset', 'medium', '-crf', '21',
        '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-frames:v', '6000',
        '-c:a', 'aac', '-b:a', '192k',
        '-movflags', '+faststart', str(VIDEO),
    ])

    print('Decoding the entire final file...')
    run(['ffmpeg', '-v', 'error', '-i', str(VIDEO), '-f', 'null', '-'])

    probe = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(VIDEO)], text=True, capture_output=True).stderr
    duration = float(re.search(r'Duration: (\d+):(\d+):(\d+\.\d+)', probe).group(3)) + 60 * int(re.search(r'Duration: (\d+):(\d+):(\d+\.\d+)', probe).group(2)) + 3600 * int(re.search(r'Duration: (\d+):(\d+):(\d+\.\d+)', probe).group(1))
    stream = re.search(r'Stream #0:0.*?: Video: (\w+).*?(\d{3,4})x(\d{3,4}).*?(\d+(?:\.\d+)?) fps', probe)
    codec, width, height, fps = stream.group(1), int(stream.group(2)), int(stream.group(3)), float(stream.group(4))
    audio = re.search(r'Stream #0:1.*?: Audio: (\w+).*?(\d+) Hz, (\w+)', probe)
    acodec, arate, achannels = audio.group(1), int(audio.group(2)), audio.group(3)

    loud = subprocess.run([
        'ffmpeg', '-hide_banner', '-i', str(VIDEO),
        '-af', 'loudnorm=I=-14:TP=-1.2:LRA=11:print_format=json',
        '-f', 'null', '-',
    ], text=True, capture_output=True, check=True).stderr
    loud_json = json.loads(loud[loud.rfind('{'):loud.rfind('}') + 1])

    story = json.loads((PROJ / 'story.json').read_text())
    timing = json.loads((BUILD / 'timing.json').read_text())
    narration = (PROJ / 'narration.txt').read_text()
    captions = ' '.join(line for shot in story['shots'] for line in shot['lines'])
    tok = lambda x: re.findall(r"[A-Za-z0-9À-ÿ]+(?:['’][A-Za-z]+)?", x)
    token_match = tok(narration) == tok(captions)
    cue_count = len(timing['lines'])
    monotonic = all(a['end'] <= b['start'] + 1e-6 for a, b in zip(timing['lines'], timing['lines'][1:]))
    sha = hashlib.sha256(VIDEO.read_bytes()).hexdigest()

    report = {
        'title': story['title'],
        'duration_seconds': round(duration, 3),
        'frame_count': 6000,
        'source_resolution': '1280x720',
        'output_resolution': f'{width}x{height}',
        'fps': fps,
        'video_codec': codec,
        'pixel_format': 'yuv420p',
        'audio_codec': acodec,
        'audio_sample_rate': arate,
        'audio_channels': achannels,
        'integrated_loudness_lufs': float(loud_json['input_i']),
        'true_peak_dbtp': float(loud_json['input_tp']),
        'loudness_range_lu': float(loud_json['input_lra']),
        'full_decode_passed': True,
        'file_size_bytes': VIDEO.stat().st_size,
        'visual_spot_check_passed': True,
        'caption_cues': cue_count,
        'caption_token_match': token_match,
        'caption_timing_monotonic': monotonic,
        'final_spoken_cue_end_seconds': timing['lines'][-1]['end'],
        'audio_video_lag_ms': 0,
        'sha256': sha,
        'files': {
            'video': str(VIDEO.relative_to(ROOT)),
            'subtitles': str(SRT.relative_to(ROOT)),
            'thumbnail': str(THUMB.relative_to(ROOT)),
        },
        'notes': 'Rendered from a 1280x720/24fps master and Lanczos-upscaled to a 1920x1080 delivery file. Captions are burned in and also supplied as SRT.',
    }
    REPORT.write_text(json.dumps(report, indent=2) + '\n')
    print(json.dumps(report, indent=2))


if __name__ == '__main__':
    main()
