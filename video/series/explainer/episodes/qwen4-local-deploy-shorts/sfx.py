"""Sound effects for qwen4-local-deploy-shorts, synthesized in code (numpy / scipy, no samples). Same sticker set as
muse-shorts (slap_a/b/c, tick1-4, ding, thud, wood_a/b/c, confetti); no background music, like muse-shorts.

  python3 sfx.py     # writes build/sfx/*.wav and, when build/timeline.json exists, rewrites meta.sfx in script.yaml
Run it BEFORE the first build_timeline (the wavs must exist), and again after any re-synth that moves the beats; then
build_timeline once more so the mix picks the new frames up. A quiet slap lands on every beat (rotating a/b/c); EXTRA adds
the accents, placed by (beat, subtitle chunk) so they follow the same anchors the scenes animate on.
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


# (scene, beat, subtitle chunk, frames after the chunk starts, sound, dB peak): the same anchors as sub(beat, chunk) in scenes/.
EXTRA = [
    ("hook", 0, 1, 2, "tick1", -24), ("hook", 0, 2, 2, "tick2", -24), ("hook", 0, 3, 2, "tick3", -24),
    ("active", 1, 0, 4, "thud", -20),
    ("experts", 0, 3, 4, "wood_a", -22),
    ("table_kv", 0, 3, 8, "wood_b", -22),
    ("three", 0, 1, 2, "wood_a", -22), ("three", 0, 2, 2, "wood_b", -22), ("three", 0, 3, 2, "wood_c", -22),
    ("ladder", 1, 1, 4, "thud", -20),
    ("cpu", 1, 2, 10, "ding", -23),
    ("phone", 1, 2, 30, "wood_c", -22),
    ("gb4_6", 0, 4, 2, "thud", -20),
    ("gb8_12", 1, 2, 4, "thud", -20),
    ("gb8_12", 2, 1, 2, "tick1", -23), ("gb8_12", 2, 2, 2, "tick2", -23), ("gb8_12", 2, 3, 2, "tick4", -23),
    ("gb16", 0, 4, 2, "wood_a", -21), ("gb16", 2, 0, 4, "thud", -20),
    ("gb24", 2, 0, 6, "ding", -22),
    ("gb32", 1, 3, 4, "wood_a", -21),
    ("mac", 2, 3, 4, "thud", -20),
    ("fit", 0, 1, 2, "wood_a", -22), ("fit", 0, 1, 44, "wood_b", -22), ("fit", 0, 2, 2, "wood_c", -22), ("fit", 1, 4, 18, "ding", -23),
    ("choose", 0, 3, 4, "tick1", -23), ("choose", 1, 1, 4, "tick2", -23), ("choose", 2, 2, 4, "ding", -23),
    ("tips", 0, 3, 4, "thud", -21), ("tips", 2, 2, 6, "wood_b", -22),
    ("bye", 1, 0, 8, "confetti", -22),
]
CYC = ["slap_a", "slap_b", "slap_c"]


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
    hits: list[tuple[str, int, str, int]] = []
    k = 0
    for sid, sc in scenes.items():
        for i, bt in enumerate(sc["beats"]):
            hits.append((sid, bt["from"] + 5, CYC[k % 3], -24 if i else -21))
            k += 1
    for sid, beat, chunk, off, snd, db in EXTRA:
        subs = scenes[sid]["beats"][beat]["subs"]
        hits.append((sid, subs[min(chunk, len(subs) - 1)]["from"] + off, snd, db))
    hits.sort(key=lambda h: (list(scenes).index(h[0]), h[1]))
    lines = [f'    - {{at: "{sid}:{fr}", sound: build/sfx/{snd}.wav, db: {db}}}' for sid, fr, snd, db in hits]
    p = HERE / "script.yaml"
    txt = p.read_text(encoding="utf-8")
    new = "  sfx:\n" + "\n".join(lines) + "\n"
    s2, n = re.subn(r"  sfx:(?: \[\])?\n(?:    - \{at:.*\n)*", lambda m_: new, txt)
    assert n == 1, "meta.sfx block not found in script.yaml"
    p.write_text(s2, encoding="utf-8")
    print(f"meta.sfx rewritten: {len(lines)} hits")


if __name__ == "__main__":
    print("writing build/sfx/")
    write_wavs()
    write_table()
