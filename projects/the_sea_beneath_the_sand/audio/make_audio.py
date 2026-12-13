#!/usr/bin/env python3
"""Synthesize the scene-aligned underscore and four project-specific sound effects."""
from pathlib import Path
import math
import wave
import numpy as np

HERE = Path(__file__).resolve().parent
PROJ = HERE.parent
SR = 44100
DUR = 250.0
N = int(SR * DUR)
rng = np.random.default_rng(1701)


def write_wav(path, x, sr=SR):
    x = np.asarray(x, dtype=np.float32)
    if x.ndim == 1:
        x = np.stack([x, x], axis=1)
    x = np.clip(x, -0.98, 0.98)
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(2 if x.ndim == 2 else 1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes((x * 32767).astype('<i2').tobytes())


def add(buf, sig, at, gain=1.0, pan=0.0):
    i = int(at * SR)
    if i >= len(buf):
        return
    if i < 0:
        sig = sig[-i:]
        i = 0
    sig = sig[:len(buf) - i]
    if sig.ndim == 1:
        # Equal-power pan; the final mix is folded to mono by the mixer.
        l = math.sqrt((1 - pan) * .5)
        r = math.sqrt((1 + pan) * .5)
        buf[i:i + len(sig), 0] += sig * gain * l
        buf[i:i + len(sig), 1] += sig * gain * r
    else:
        buf[i:i + len(sig)] += sig * gain


def env_ar(n, attack, release):
    e = np.ones(n, dtype=np.float32)
    a = min(n, int(attack * SR))
    r = min(n, int(release * SR))
    if a:
        e[:a] = np.linspace(0, 1, a, dtype=np.float32) ** 1.4
    if r:
        e[-r:] *= np.linspace(1, 0, r, dtype=np.float32) ** 1.4
    return e


def pad(freqs, dur, attack=1.8, release=2.2, shimmer=0.0):
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    out = np.zeros(n, dtype=np.float32)
    for j, f in enumerate(freqs):
        drift = 1 + .0018 * np.sin(2 * np.pi * (.07 + j * .013) * t + j)
        phase = 2 * np.pi * f * t * drift
        out += (np.sin(phase) + .22 * np.sin(phase * 2.002 + .4) + .08 * np.sin(phase * 3.001)) / (1 + j * .22)
        if shimmer:
            out += shimmer * np.sin(2 * np.pi * f * 2.006 * t + j) / (1 + j)
    out /= max(1, len(freqs))
    return out * env_ar(n, attack, release)


def pluck(freq, dur=2.8, bright=.5):
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    e = np.exp(-t * (2.0 + bright)) * env_ar(n, .006, .25)
    x = np.sin(2 * np.pi * freq * t) + bright * .45 * np.sin(2 * np.pi * freq * 2.01 * t) + bright * .18 * np.sin(2 * np.pi * freq * 3.98 * t)
    return x * e / 1.5


def bell(freq, dur=4.0):
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    e = np.exp(-t * 1.25) * env_ar(n, .004, .3)
    x = np.sin(2 * np.pi * freq * t) + .42 * np.sin(2 * np.pi * freq * 2.76 * t) + .2 * np.sin(2 * np.pi * freq * 5.4 * t)
    return x * e / 1.5


def pulse(freq, dur=.55):
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    e = np.exp(-t * 8) * env_ar(n, .004, .08)
    return (np.sin(2 * np.pi * freq * t) + .25 * np.sin(2 * np.pi * freq * 2 * t)) * e


def whale(dur=4.5, f0=180, f1=92):
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    k = t / dur
    f = f1 + (f0 - f1) * (1 - k) + 7 * np.sin(2 * np.pi * .7 * t)
    phase = 2 * np.pi * np.cumsum(f, dtype=np.float32) / SR
    e = np.sin(np.pi * np.clip(k, 0, 1)) ** 1.7
    return (np.sin(phase) + .28 * np.sin(phase * 2.01) + .12 * np.sin(phase * 3.99)) * e / 1.4


def make_music():
    buf = np.zeros((N, 2), dtype=np.float32)

    # I. Impossible map (0–25.3) — warm sand, patient plucks, wide establishing ambience.
    add(buf, pad([73.42, 110.0, 146.83], 28, 2.0, 3.0), 0, .20, -.15)
    for at, f, pan in [(1.8,293.66,-.25),(6.7,349.23,.2),(12.2,440.0,-.1),(18.8,523.25,.25),(24.7,440.0,-.2)]:
        add(buf, pluck(f, 3.2, .35), at, .12, pan)

    # II. Descent (25.3–60.2) — harmony loses its footing; low pulse arrives with the well.
    add(buf, pad([73.42, 77.78, 110.0], 36, 2.0, 3.0), 25.3, .18, .1)
    for at, f in [(33.5,146.83),(40.6,155.56),(49.1,130.81),(55.2,110.0)]:
        add(buf, pluck(f, 3.8, .25), at, .10, -.2)
    for at in [33.45, 40.6, 49.12, 55.24]:
        add(buf, pulse(55.0, .8), at, .08, 0)

    # III. Ocean reveal (60.2–81.1) — suspended chords open with the first view.
    add(buf, pad([146.83, 220.0, 329.63, 392.0], 24, 2.0, 3.2, .18), 60.2, .23, -.1)
    for at, f, pan in [(61.0,587.33,-.25),(67.8,659.25,.25),(74.0,523.25,-.1),(80.0,440.0,.2)]:
        add(buf, bell(f, 4.8), at, .085, pan)
    add(buf, whale(5.0, 165, 105), 61.0, .04, .1)

    # IV. Drowned city (81.1–105.2) — intimate, mysterious arpeggio under the ruins.
    add(buf, pad([146.83, 174.61, 220.0, 329.63], 27, 2.2, 3.2, .12), 81.1, .20, .12)
    notes = [293.66,349.23,440.0,523.25,440.0,349.23]
    for j, at in enumerate(np.arange(82.0, 104.5, 1.8)):
        add(buf, pluck(notes[j % len(notes)], 2.5, .28), float(at), .055, -.25 if j % 2 else .25)

    # V. Sura (105.2–135.1) — celestial pad and whale calls land on the creature shots.
    add(buf, pad([293.66, 440.0, 659.25, 880.0], 32, 2.6, 3.6, .35), 105.2, .18, -.1)
    for at, f0, f1, pan in [(105.3,210,120,-.2),(118.0,175,105,.2),(123.1,230,125,-.1),(132.3,190,100,.15)]:
        add(buf, whale(5.5, f0, f1), at, .05, pan)
    for at, f in [(106.9,880.0),(118.03,1046.5),(132.32,783.99)]:
        add(buf, bell(f, 5.0), at, .05, .2)

    # VI. Machine (135.1–159.2) — low pulse, metal, and a restrained rise into awakening.
    add(buf, pad([73.42, 77.78, 146.83], 26, 1.0, 2.0), 135.1, .24, 0)
    for j, at in enumerate(np.arange(135.2, 159.0, .8)):
        add(buf, pulse(73.42 if j % 4 else 55.0), float(at), .11 if j % 4 else .16, 0)
        if j % 2:
            add(buf, bell(1174.66, .8), float(at + .4), .018, .35 if j % 4 else -.35)
    add(buf, pulse(41.2, 1.6), 143.98, .20, 0)
    add(buf, bell(587.33, 2.2), 146.46, .035, -.2)

    # VII. Rescue, shell, and answer (159.2–195.2) — urgency resolves into Sura's motif.
    add(buf, pad([73.42, 110.0, 146.83, 220.0], 24, .8, 2.0), 159.2, .23, 0)
    for j, at in enumerate(np.arange(159.3, 187.0, .5)):
        add(buf, pulse(73.42 if j % 2 else 55.0, .4), float(at), .09 if j % 2 else .14, 0)
    add(buf, whale(5.0, 260, 130), 159.2, .05, -.1)
    add(buf, bell(1318.5, 5.0), 184.29, .05, .25)
    add(buf, pad([293.66, 440.0, 659.25], 10, .8, 2.5, .25), 187.27, .16, .1)
    add(buf, whale(6.0, 240, 120), 191.03, .06, .15)

    # VIII. The ocean breathes again (195.2–225.4) — D-major suspension and gentle bells.
    add(buf, pad([146.83, 220.0, 293.66, 369.99], 30, 1.8, 3.2, .18), 195.2, .22, -.1)
    for at, f, pan in [(196.0,587.33,-.2),(202.0,739.99,.2),(209.0,880.0,-.1),(216.0,587.33,.15),(222.0,739.99,.2)]:
        add(buf, bell(f, 5.5), at, .06, pan)

    # IX. What sleeps beneath (225.4–250) — narrow low register, then the eye reveal.
    add(buf, pad([55.0, 73.42, 77.78], 25, 2.0, 3.0), 225.4, .22, 0)
    add(buf, whale(6.0, 110, 48), 239.0, .06, 0)
    add(buf, bell(1760.0, 4.0), 245.13, .035, .25)
    add(buf, pulse(36.71, 2.4), 246.27, .22, 0)
    add(buf, pad([220.0, 329.63, 440.0], 3.7, .12, 1.2, .3), 246.27, .16, 0)

    # Very gentle global fades; no hard starts or ends.
    buf[:int(2 * SR)] *= np.linspace(0, 1, int(2 * SR), dtype=np.float32)[:, None]
    buf[-int(3 * SR):] *= np.linspace(1, 0, int(3 * SR), dtype=np.float32)[:, None]
    peak = np.max(np.abs(buf)) + 1e-9
    buf *= .72 / peak
    write_wav(HERE / 'music.wav', buf)
    print('music.wav', buf.shape, 'peak', float(np.max(np.abs(buf))))


def make_sfx():
    sfx = PROJ / 'sfx'
    sfx.mkdir(exist_ok=True)
    n = int(4.2 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    k = t / 4.2
    f = 205 - 105 * k + 9 * np.sin(2 * np.pi * .65 * t)
    phase = 2 * np.pi * np.cumsum(f, dtype=np.float32) / SR
    e = np.sin(np.pi * np.clip(k, 0, 1)) ** 1.5
    song = (np.sin(phase) + .32 * np.sin(phase * 2.005) + .13 * np.sin(phase * 3.99)) * e / 1.4
    write_wav(sfx / 'song_wave.wav', song)

    n = int(3.4 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    ring = (np.sin(2*np.pi*523.25*t) + .5*np.sin(2*np.pi*784.88*t) + .28*np.sin(2*np.pi*1046.5*t) + .14*np.sin(2*np.pi*1567.98*t))
    ring *= np.exp(-t * 1.35) * env_ar(n, .003, .25) / 1.7
    write_wav(sfx / 'shell_ring.wav', ring)

    n = int(.85 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = 480 + 1050 * np.exp(-t * 18)
    phase = 2 * np.pi * np.cumsum(f, dtype=np.float32) / SR
    drip = np.sin(phase) * np.exp(-t * 8) * env_ar(n, .002, .12)
    drip += .18 * np.sin(phase * 1.98) * np.exp(-t * 13)
    write_wav(sfx / 'drip.wav', drip)

    # Soft desert wind: smoothed noise with a slow swell.
    n = int(8.0 * SR)
    noise = rng.standard_normal(n).astype(np.float32)
    kernel = np.hanning(161).astype(np.float32)
    kernel /= kernel.sum()
    wind = np.convolve(noise, kernel, mode='same')
    t = np.arange(n, dtype=np.float32) / SR
    wind *= (.55 + .25 * np.sin(2 * np.pi * .11 * t) + .12 * np.sin(2 * np.pi * .23 * t))
    wind *= env_ar(n, 1.2, 2.0)
    wind /= max(1e-6, np.max(np.abs(wind)))
    write_wav(sfx / 'wind.wav', wind * .55)
    print('sfx:', ', '.join(p.name for p in sfx.glob('*.wav')))


if __name__ == '__main__':
    make_music()
    make_sfx()
