"""Sound effects for agent-critical-thinking-shorts, synthesized in code (numpy / scipy, no samples).

The stock engine `pop` is a short pitched sine blip: it sounds cheap, and fifty of them in a row read as a machine gun.
This replaces it with a small, tactile set that suits die-cut stickers:
  slap_a/b/c  a sticker slapped onto the sheet: low body thump + band-passed noise "thwack" + a 2 ms click, three pitches
  tick1..4    soft marimba notes (C5 E5 G5 C6), played in order for the green ticks
  ding        a lightly strummed C major chord for the big ✓ moments
  thud        heavy drop (钱怎么投 / 能不能上线 / 责任)
  wood_a/b/c  woodblock "tok" for the small beats (有道理, the cross, the approve button)
  confetti    party popper: pop + burst + a short sparkle

  python3 sfx.py          # writes build/sfx/*.wav (referenced by meta.sfx in script.yaml), and, when build/timeline.json
                          # exists, rewrites meta.sfx from the table below: frame = beat start + offset
Run it BEFORE the first build_timeline (the wavs must exist), and again after any re-synth that moves the beats; then
build_timeline once more so the mix picks the new frames up.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

import numpy as np
from scipy import signal
from scipy.io import wavfile

HERE = Path(__file__).resolve().parent
SR = 48000


def tt(sec: float) -> np.ndarray:
    return np.arange(int(sec * SR)) / SR


def band(x, lo, hi):
    return signal.sosfilt(signal.butter(2, [lo, hi], "bandpass", fs=SR, output="sos"), x)


def lowp(x, fc):
    return signal.sosfilt(signal.butter(2, fc, "low", fs=SR, output="sos"), x)


def highp(x, fc):
    return signal.sosfilt(signal.butter(2, fc, "high", fs=SR, output="sos"), x)


def peak(x):
    return x / max(1e-9, np.max(np.abs(x)))


def attack(t, sec):
    return np.minimum(1.0, t / sec)


def body_sine(t, f0, glide_to, tau_glide, tau_amp):
    f = f0 * (glide_to + (1 - glide_to) * np.exp(-t / tau_glide))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / tau_amp) * attack(t, 0.002)


def finish(y, tail_ms=10):
    n = int(tail_ms / 1000 * SR)
    y = y.copy()
    y[-n:] *= np.linspace(1, 0, n)
    return peak(y).astype(np.float32)


def slap(f0: float, centre: float, seed: int):
    r = np.random.default_rng(seed)
    t = tt(0.22)
    body = np.tanh(1.8 * body_sine(t, f0, 0.5, 0.04, 0.055)) / np.tanh(1.8)
    thwack = peak(band(r.standard_normal(len(t)), centre * 0.6, centre * 1.8)) * np.exp(-t / 0.02) * attack(t, 0.001)
    click = peak(highp(r.standard_normal(len(t)), 3500)) * np.exp(-t / 0.0025)
    return finish(1.0 * body + 0.8 * thwack + 0.3 * click)


def marimba(f: float, seed: int = 1, length: float = 0.9):
    r = np.random.default_rng(seed)
    t = tt(length)
    y = np.zeros_like(t)
    for mult, amp, tau in ((1.0, 1.0, 0.30), (4.0, 0.32, 0.10), (9.9, 0.08, 0.04)):
        y += amp * np.sin(2 * np.pi * f * mult * t) * np.exp(-t / tau)
    y *= attack(t, 0.002)
    mallet = lowp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.004)
    return y / np.max(np.abs(y)) + 0.2 * mallet / max(1e-9, np.max(np.abs(mallet)))


def ding():
    notes = [(523.25, 0.0, 1.0), (659.25, 0.010, 0.8), (783.99, 0.020, 0.7), (1046.5, 0.030, 0.5)]
    y = np.zeros(int(1.1 * SR))
    for i, (f, dt, a) in enumerate(notes):
        m = marimba(f, seed=10 + i, length=0.9)
        s = int(dt * SR)
        y[s : s + len(m)] += a * m
    return finish(y, 40)


def thud():
    r = np.random.default_rng(5)
    t = tt(0.38)
    body = body_sine(t, 95, 0.45, 0.05, 0.09)
    rumble = peak(lowp(r.standard_normal(len(t)), 700)) * np.exp(-t / 0.04)
    return finish(body + 0.5 * rumble, 20)


def wood(f: float, seed: int):
    r = np.random.default_rng(seed)
    t = tt(0.25)
    y = (np.sin(2 * np.pi * f * t) * np.exp(-t / 0.030)
         + 0.5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / 0.014)
         + 0.3 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t / 0.006))
    click = peak(lowp(r.standard_normal(len(t)), 2500)) * np.exp(-t / 0.002)
    return finish(peak(y) + 0.3 * click)


def confetti():
    r = np.random.default_rng(9)
    t = tt(0.8)
    pop = body_sine(t, 240, 0.3, 0.03, 0.035)
    burst = peak(band(r.standard_normal(len(t)), 800, 9000)) * np.exp(-t / 0.03)
    sparkle = peak(highp(r.standard_normal(len(t)), 5500)) * np.exp(-t / 0.22) * (0.5 + 0.5 * np.sin(2 * np.pi * 28 * t)) * (t > 0.02)
    return finish(1.0 * pop + 0.6 * burst + 0.25 * sparkle, 30)


def build() -> dict[str, np.ndarray]:
    return {
        "slap_a": slap(150, 1800, 1),
        "slap_b": slap(175, 2300, 2),
        "slap_c": slap(205, 2900, 3),
        "tick1": finish(marimba(523.25, 21), 30),
        "tick2": finish(marimba(659.25, 22), 30),
        "tick3": finish(marimba(783.99, 23), 30),
        "tick4": finish(marimba(1046.5, 24), 30),
        "ding": ding(),
        "thud": thud(),
        "wood_a": wood(560, 31),
        "wood_b": wood(660, 32),
        "wood_c": wood(780, 33),
        "confetti": confetti(),
    }


# (beat, frames after the beat starts, sound, dB peak). The offsets are the sticker's slap delay in the scene file + ~4
# frames (the spring reaches the sheet). Louder = heavier object; the ticks are tonal, so they sit a little lower.
TABLE = {
    "hook": [
        (0, 4, "slap_a", -20),
        (0, 18, "tick1", -23), (0, 27, "tick2", -23), (0, 36, "tick3", -23), (0, 45, "tick4", -23),
        (1, 4, "slap_b", -22), (1, 34, "wood_b", -18),
        (2, 8, "slap_c", -16), (2, 24, "wood_a", -24),
    ],
    "slope": [
        (0, 4, "slap_a", -22), (0, 18, "slap_b", -24),
        (1, 4, "slap_c", -20), (2, 4, "slap_a", -20), (3, 4, "slap_b", -18),
        (4, 4, "wood_a", -25), (4, 20, "wood_b", -25), (4, 36, "wood_c", -25),
        (5, 4, "slap_a", -20), (5, 40, "slap_c", -18), (5, 68, "slap_b", -20),
    ],
    "green": [
        (0, 4, "slap_a", -22), (0, 36, "ding", -18), (0, 36, "slap_b", -22),
        (1, 34, "slap_c", -20),
        (2, 4, "slap_b", -20),
        (3, 4, "slap_a", -20), (3, 26, "slap_b", -20), (3, 60, "slap_c", -22),
        (3, 88, "wood_a", -24), (3, 98, "wood_b", -24), (3, 108, "slap_a", -20), (3, 142, "ding", -17),
    ],
    "habits": [
        (0, 4, "slap_a", -22), (1, 4, "slap_b", -19), (2, 4, "slap_c", -19), (3, 4, "slap_a", -19),
    ],
    "line": [
        (0, 4, "slap_a", -22), (1, 4, "slap_b", -20), (1, 68, "tick3", -22),
        (2, 2, "slap_c", -20), (2, 17, "thud", -14), (2, 47, "thud", -13),
        (2, 128, "ding", -18), (2, 128, "slap_a", -20),
    ],
    "outro": [
        (0, 4, "slap_a", -22), (0, 34, "tick1", -22), (0, 74, "tick3", -22),
        (1, 10, "thud", -13), (1, 10, "slap_c", -16), (1, 24, "wood_a", -20), (1, 38, "confetti", -18),
    ],
}


def write_wavs() -> None:
    out = HERE / "build" / "sfx"
    out.mkdir(parents=True, exist_ok=True)
    for name, y in build().items():
        wavfile.write(out / f"{name}.wav", SR, y.astype(np.float32))
        print(f"  {name:9s} {len(y) / SR:4.2f}s")


def write_table() -> None:
    tl_path = HERE / "build" / "timeline.json"
    if not tl_path.exists():
        print("no build/timeline.json yet: meta.sfx left as it is")
        return
    scenes = {s["id"]: s for s in json.loads(tl_path.read_text())["scenes"]}
    lines = []
    for sid, items in TABLE.items():
        last = -99
        for beat, off, snd, db in items:
            frame = scenes[sid]["beats"][beat]["from"] + off
            if frame - last < 8 and last >= 0 and not (frame == last):
                print(f"  note: {sid}:{frame} is only {frame - last} frames after the previous hit")
            last = frame
            lines.append(f'    - {{at: "{sid}:{frame}", sound: build/sfx/{snd}.wav, db: {db}}}')
    p = HERE / "script.yaml"
    s = p.read_text(encoding="utf-8")
    new = "  sfx:\n" + "\n".join(lines) + "\n"
    s2, n = re.subn(r"  sfx:\n(?:    - \{at:.*\n)+", lambda m: new, s)
    assert n == 1, "meta.sfx block not found in script.yaml"
    p.write_text(s2, encoding="utf-8")
    print(f"meta.sfx rewritten: {len(lines)} hits")


if __name__ == "__main__":
    print("writing build/sfx/")
    write_wavs()
    write_table()
