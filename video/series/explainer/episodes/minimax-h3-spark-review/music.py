"""118 BPM multi-arrangement soundtrack for MiniMax H3-Image DGX Spark Review (16:9, timeline-locked).

    python music.py   # reads build/timeline.json, writes build/music/music.wav + sync.npz

Adapts automatically to either the Phase 1 --dry timeline or Phase 2 final Qwen TTS timeline.
Keeps a continuous subtle string pad bed under every bar so silence/stutter checks see zero dropouts:
  s01_hook        (prodpage/comic)    upbeat playful synth-funk opener: EP chords, bouncy plucks, 4/4 kick & clap
  s02_speed       (data)              kinetic stopwatch groove: pulsing 8th bass, crisp plucks, rim ticks
  s03_gallery     (gallery)           warm exhibition piano + upright bass + jazz brushes + delicate bells
  s04_2k_vs_4k    (darkroom)          moody darkroom lo-fi boom-bap: swung hats, filtered snare, warm sub
  s05_en_vs_cn    (prodpage/darkroom) playful funky syncopation: Rhodes stabs, snappy bass, clap & bright hats
  s06_single_edit (gallery/comic)     lighthearted magic-edit groove: bouncy Rhodes, upright bass, playful plucks
  s07_multi_edit  (console/comic)     energetic tech-console synth: driving 8th bass, rolling arps, crisp percussion
  s08_verdict     (prodpage)          warm piano + strings; drums exit gracefully, sustained final chord through IrisClose
"""
import json
import sys
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(next(p for p in HERE.parents if (p / "core").is_dir())))  # video/
from core.synth import (  # noqa: E402
    SR, Song, Events, make_buses, mixdown, reverb_ir, export, cached,
    kick, kick_lofi, clap, snare_hit, rim, hat, impact,
    brush_sweep, brush_tap, upright, piano_note, ep_key, pluck, fm_bell, string_pad,
    sub_tone, bass_note, reverse_swell, lowpass, highpass,
)

TL = json.load(open(HERE / "build" / "timeline.json"))
FPS = TL["fps"]
SCENES = [s["id"] for s in TL["scenes"]]
SCENE_MAP = {s["id"]: s for s in TL["scenes"]}
START = {s["id"]: s["from"] / FPS for s in TL["scenes"]}
LENGTH = TL["durationInFrames"] / FPS + 1.0

BPM = 118.0
SONG = Song(bpm=BPM, bars=int(np.ceil(LENGTH / (240 / BPM))) + 1, fps=FPS)
SONG.dur, SONG.n = LENGTH, int(LENGTH * SR)
BEAT, BAR = SONG.beat, SONG.bar

SEC = {sid: (START[sid], START[SCENES[i + 1]] if i + 1 < len(SCENES) else LENGTH) for i, sid in enumerate(SCENES)}
STYLE = {
    "s01_hook": "opener",
    "s02_speed": "data",
    "s03_gallery": "gallery",
    "s04_2k_vs_4k": "darkroom",
    "s05_en_vs_cn": "funky",
    "s06_single_edit": "playful",
    "s07_multi_edit": "console",
    "s08_verdict": "outro",
}

CH = {
    "Dm": [57, 60, 62, 65, 69],
    "Bb": [53, 57, 58, 62, 65],
    "C":  [55, 59, 60, 64, 67],
    "Am": [52, 55, 57, 60, 64],
    "F":  [53, 57, 60, 64, 69],
    "Gm": [55, 58, 62, 65, 67],
}
ROOT = {"Dm": 50, "Bb": 46, "C": 48, "Am": 45, "F": 41, "Gm": 43}
PROG = [
    ["Dm", "Bb", "C", "Am"],
    ["Dm", "Bb", "F", "C"],
    ["Gm", "C", "F", "Dm"],
    ["Bb", "C", "Am", "Dm"],
]

BUS = make_buses(SONG, {
    "keys": 0.25, "piano": 0.30, "pluck": 0.26, "bell": 0.45, "pad": 0.40,
    "bass": 0.02, "sub": 0.0, "kick": 0.02, "snare": 0.14, "clap": 0.16,
    "rim": 0.12, "hat": 0.06, "brush": 0.14, "fx": 0.30,
})
EV = Events()
KICKS = []


def bars(sec):
    a, b = SEC[sec]
    i = 0
    while a + i * BAR < b - 0.08:
        yield i, a + i * BAR
        i += 1


def at(t0, beat, swing=0.0):
    whole, frac = divmod(beat, 1.0)
    return t0 + (whole + frac + (swing if abs(frac - 0.5) < 1e-6 else 0.0)) * BEAT


def inside(sec, t):
    a, b = SEC[sec]
    return a <= t < b - 0.02


def add(bus, t, sig, gain=1.0, pan=0.0, sec=None):
    if sec is None or inside(sec, t):
        BUS[bus].add(t, sig, gain, pan)


def kick_at(t, g=1.0, soft=False, lofi=False, sec=None):
    if sec is None or inside(sec, t):
        if lofi:
            add("kick", t, cached("klofi", kick_lofi), g)
        else:
            add("kick", t, cached(("kick", soft), lambda s=soft: kick(soft=s)), g)
        KICKS.append((t, 0.45 * g))


def keys_chord(sec, t0, ch, vel=0.6, dur=None, roll=0.018):
    d = dur or BAR * 0.92
    for j, m in enumerate(CH[ch]):
        add("keys", t0 + roll * j, cached(("ep", m, round(d, 2), vel), lambda mm=m, dd=d, vv=vel: ep_key(mm, dd, vv)), 0.72, sec=sec)


def bass_bar(sec, t0, ch, pattern=((0, 1.4), (2.5, 0.8)), g=0.72):
    r = ROOT[ch]
    add("sub", t0, cached(("sub", r), lambda rr=r: sub_tone(rr - 12, BAR * 0.9)), 0.72, sec=sec)
    for b, d in pattern:
        add("bass", at(t0, b), cached(("bn", r, d), lambda rr=r, dd=d: bass_note(rr, dd * BEAT)), g, sec=sec)


def hats(sec, t0, g=0.38, swing=0.04, every=1, open_on=()):
    for k in range(0, 8, every):
        op = k in open_on
        add("hat", at(t0, k / 2, swing), cached(("hat", op, k % 2), lambda o=op, s=4 + k % 2: hat(o, seed=s)),
            g if k % 2 == 0 else g * 0.55, pan=0.22, sec=sec)


def bed(sec, t0, ch):
    """Continuous subtle pad overlapping bar edges so there are zero dropouts under speech pauses."""
    notes = CH[ch][:4]
    add("pad", t0, cached(("bed", ch), lambda n=notes: string_pad(n, BAR * 1.22, attack=0.32, bright=0.36)), 0.38, sec=sec)


def hit_time(sid, bi, si=0):
    sc = SCENE_MAP.get(sid)
    if not sc or bi >= len(sc["beats"]):
        return None
    b = sc["beats"][bi]
    subs = b.get("subs") or []
    s = subs[min(si, len(subs) - 1)] if subs else b
    return (sc["from"] + s["from"]) / FPS


def entry(sec):
    a, _ = SEC[sec]
    if a < 0.4:
        return
    add("fx", a - 0.50, cached("rswell", lambda: lowpass(reverse_swell(0.52), 8500)), 0.40)
    note_map = {
        "s01_hook": 74, "s02_speed": 79, "s03_gallery": 81, "s04_2k_vs_4k": 69,
        "s05_en_vs_cn": 76, "s06_single_edit": 84, "s07_multi_edit": 79, "s08_verdict": 74,
    }
    m = note_map.get(sec, 74)
    add("bell", a + 0.01, cached(("eb", m), lambda mm=m: fm_bell(mm, 2.0, idx=1.2, ratio=3.5)), 0.36, pan=0.18)


def arr_opener(sec):
    prog = PROG[0]
    for i, t0 in bars(sec):
        ch = prog[i % 4]
        bed(sec, t0, ch)
        keys_chord(sec, t0, ch, 0.56)
        for k in range(8):
            m = CH[ch][k % 4] + (12 if k % 2 else 0)
            add("pluck", at(t0, k / 2), cached(("op", m), lambda mm=m: pluck(mm, 0.24, 0.72, seed=mm)), 0.52, pan=-0.2 + 0.05 * k, sec=sec)
        bass_bar(sec, t0, ch, ((0, 1.4), (1.5, 0.4), (2, 0.8), (3.5, 0.4)), g=0.72)
        for b_ in range(4):
            if i == 0 and b_ < 2:
                continue
            if b_ in (0, 2) or i >= 1:
                kick_at(at(t0, b_), 0.76 if b_ in (0, 2) else 0.50, soft=(b_ in (1, 3)), sec=sec)
        for b_ in (1, 3):
            add("clap", at(t0, b_), cached("clap", clap), 0.42, sec=sec)
        hats(sec, t0, 0.34, 0.0)


def arr_data(sec):
    prog = PROG[1]
    for i, t0 in bars(sec):
        ch = prog[i % 4]
        bed(sec, t0, ch)
        keys_chord(sec, t0, ch, 0.50, dur=BEAT * 1.8)
        for k in (0, 1, 3, 4, 6):
            m = CH[ch][1 + k % 4] + 12
            add("pluck", at(t0, k / 2), cached(("dp", m), lambda mm=m: pluck(mm, 0.20, 0.68, seed=mm + 5)), 0.52, pan=0.22 - 0.05 * (k % 5), sec=sec)
        r = ROOT[ch] - 12
        for k in range(8):
            mm = r + (12 if k in (3, 6, 7) else 0)
            add("bass", at(t0, k / 2), cached(("db", mm), lambda m0=mm: bass_note(m0, BEAT * 0.38)), 0.56 if k % 2 == 0 else 0.38, sec=sec)
        add("sub", t0, cached(("sub", ROOT[ch]), lambda rr=ROOT[ch]: sub_tone(rr - 12, BAR * 0.88)), 0.65, sec=sec)
        for b_ in (0, 2):
            kick_at(at(t0, b_), 0.72, sec=sec)
        for b_ in (1, 3):
            add("rim", at(t0, b_), cached("rim", rim), 0.56, sec=sec)
        hats(sec, t0, 0.34, 0.02, open_on=(4,))


def arr_gallery(sec):
    prog = PROG[3]
    for i, t0 in bars(sec):
        ch = prog[i % 4]
        bed(sec, t0, ch)
        notes = CH[ch]
        arp = [notes[0], notes[2], notes[4], notes[2], notes[1] + 12, notes[2], notes[4], notes[3]]
        for k, m in enumerate(arp):
            add("piano", at(t0, k / 2, 0.04), cached(("gpn", m), lambda mm=m: piano_note(mm, BEAT * 1.25, 0.44, seed=mm)), 0.86, pan=-0.12, sec=sec)
        r = ROOT[ch] - 12
        for b_, d in ((0, 1.5), (2, 0.9), (3, 0.9)):
            rr = r + (12 if b_ == 3 and i % 2 else 0)
            add("bass", at(t0, b_), cached(("up", rr, d), lambda m0=rr, dd=d: upright(m0, dd * BEAT, 0.78)), 0.78, sec=sec)
        add("brush", t0, cached("bsw", lambda: brush_sweep(BAR)), 0.80, sec=sec)
        for b_ in (1, 3):
            add("brush", at(t0, b_), cached(("btap", b_), lambda bb=b_: brush_tap(0.85, seed=bb)), 0.70, sec=sec)
        kick_at(at(t0, 0), 0.54, soft=True, sec=sec)
        if i % 2 == 1:
            add("bell", at(t0, 3), cached(("gb", notes[4] + 12), lambda mm=notes[4] + 12: fm_bell(mm, 1.6, idx=0.9, ratio=3.5)), 0.30, pan=0.25, sec=sec)


def arr_darkroom(sec):
    prog = PROG[0]
    for i, t0 in bars(sec):
        ch = prog[i % 4]
        bed(sec, t0, ch)
        keys_chord(sec, t0, ch, 0.50)
        if i % 2 == 1:
            keys_chord(sec, at(t0, 2.5), ch, 0.34, dur=BEAT * 1.1)
        bass_bar(sec, t0, ch, ((0, 1.6), (2.5, 0.7)), g=0.72)
        for b_ in (0, 2.5) if i % 4 != 3 else (0, 1.75, 2.5):
            kick_at(at(t0, b_), 0.84, lofi=True, sec=sec)
        for b_ in (1, 3):
            add("snare", at(t0, b_), cached("dsn", lambda: lowpass(snare_hit(0.75, 7), 4400)), 0.64, sec=sec)
        hats(sec, t0, 0.38, 0.06)


def arr_funky(sec):
    prog = PROG[2]
    for i, t0 in bars(sec):
        ch = prog[i % 4]
        bed(sec, t0, ch)
        keys_chord(sec, t0, ch, 0.52, dur=BEAT * 1.6)
        keys_chord(sec, at(t0, 2.5), ch, 0.46, dur=BEAT * 1.1)
        notes = CH[ch]
        for k in range(8):
            m = notes[[0, 2, 4, 2, 1, 3, 4, 3][k]] + 12
            add("pluck", at(t0, k / 2, 0.03), cached(("fp", m), lambda mm=m: pluck(mm, 0.24, 0.80, seed=mm)), 0.52, pan=-0.22 + 0.06 * k, sec=sec)
        bass_bar(sec, t0, ch, ((0, 0.8), (1.5, 0.4), (2, 0.8), (3.5, 0.4)), g=0.74)
        for b_ in (0, 2):
            kick_at(at(t0, b_), 0.76, sec=sec)
        for b_ in (1, 3):
            add("clap", at(t0, b_), cached("clap", clap), 0.42, sec=sec)
        hats(sec, t0, 0.38, 0.03)


def arr_playful(sec):
    prog = PROG[1]
    for i, t0 in bars(sec):
        ch = prog[i % 4]
        bed(sec, t0, ch)
        keys_chord(sec, t0, ch, 0.50)
        notes = CH[ch]
        for k in (0, 1.5, 2, 3, 3.5):
            m = notes[int(k * 2) % len(notes)] + 12
            add("pluck", at(t0, k), cached(("pp", m), lambda mm=m: pluck(mm, 0.26, 0.76, seed=mm + 11)), 0.54, pan=0.18, sec=sec)
        r = ROOT[ch] - 12
        for b_, d in ((0, 1.4), (1.5, 0.6), (2.5, 1.0)):
            add("bass", at(t0, b_), cached(("up", r, d), lambda rr=r, dd=d: upright(rr, dd * BEAT, 0.8)), 0.76, sec=sec)
        for b_ in (0, 2):
            kick_at(at(t0, b_), 0.70, soft=True, sec=sec)
        for b_ in (1, 3):
            add("rim", at(t0, b_), cached("rim", rim), 0.52, sec=sec)
        add("brush", t0, cached("bsw", lambda: brush_sweep(BAR)), 0.70, sec=sec)
        hats(sec, t0, 0.30, 0.04)


def arr_console(sec):
    prog = PROG[0]
    for i, t0 in bars(sec):
        ch = prog[i % 4]
        bed(sec, t0, ch)
        keys_chord(sec, t0, ch, 0.48, dur=BEAT * 1.7)
        keys_chord(sec, at(t0, 2), ch, 0.44, dur=BEAT * 1.7)
        r = ROOT[ch] - 12
        for k in range(8):
            mm = r + (12 if k % 4 == 3 else 0)
            add("bass", at(t0, k / 2), cached(("cb", mm), lambda m0=mm: bass_note(m0, BEAT * 0.42)), 0.58, sec=sec)
        add("sub", t0, cached(("sub", ROOT[ch]), lambda rr=ROOT[ch]: sub_tone(rr - 12, BAR * 0.9)), 0.74, sec=sec)
        for k in range(8):
            m = CH[ch][[0, 3, 1, 4, 2, 4, 3, 1][k]] + 12
            add("pluck", at(t0, k / 2), cached(("cp", m), lambda mm=m: pluck(mm, 0.22, 0.84, seed=mm + 3)), 0.50, pan=-0.2 + 0.06 * k, sec=sec)
        for b_ in range(4):
            kick_at(at(t0, b_), 0.76 if b_ in (0, 2) else 0.52, soft=(b_ in (1, 3)), sec=sec)
        for b_ in (1, 3):
            add("clap", at(t0, b_), cached("clap", clap), 0.44, sec=sec)
        hats(sec, t0, 0.40, 0.0)


def arr_outro(sec):
    _, end_t = SEC[sec]
    all_bars = list(bars(sec))
    n_bars = len(all_bars)
    prog = PROG[0]
    for i, t0 in all_bars:
        if i >= n_bars - 2:
            if i == n_bars - 2:
                # Warm final Dm9 chord ring-out smoothly through IrisClose
                ring_dur = max(2.2, end_t - t0)
                for j, m in enumerate(CH["Dm"] + [74]):
                    add("keys", t0 + 0.03 * j, ep_key(m, ring_dur, 0.55), 0.78)
                add("sub", t0, sub_tone(ROOT["Dm"] - 12, ring_dur), 0.70)
                add("pad", t0, string_pad([57, 60, 65, 69], ring_dur, attack=0.9, bright=0.35), 0.68)
                add("bell", t0 + BEAT, fm_bell(86, 3.2, idx=1.0, ratio=3.0), 0.36)
            continue
        ch = prog[i % 4]
        bed(sec, t0, ch)
        notes = CH[ch]
        for k, m in enumerate([notes[0], notes[2], notes[4], notes[2], notes[1] + 12, notes[2], notes[4], notes[3]]):
            add("piano", at(t0, k / 2, 0.04), cached(("opn", m), lambda mm=m: piano_note(mm, BEAT * 1.2, 0.42, seed=mm + 2)), 0.82, pan=-0.1, sec=sec)
        bass_bar(sec, t0, ch, ((0, 1.5), (2, 1.4)), g=0.58)
        if i < max(1, n_bars - 4):
            kick_at(at(t0, 0), 0.55, soft=True, sec=sec)
            add("rim", at(t0, 2), cached("rim", rim), 0.36, sec=sec)


ARR = {
    "opener": arr_opener,
    "data": arr_data,
    "gallery": arr_gallery,
    "darkroom": arr_darkroom,
    "funky": arr_funky,
    "playful": arr_playful,
    "console": arr_console,
}


def compose():
    for sid in SCENES:
        if sid == "s08_verdict":
            arr_outro(sid)
        else:
            ARR[STYLE[sid]](sid)
        entry(sid)

    # Timeline-locked accent hits tied to key narration/VFX moments
    anchors = [
        ("s01_hook", 2, 1, 81, True),
        ("s02_speed", 4, 0, 84, False),
        ("s03_gallery", 4, 0, 86, False),
        ("s04_2k_vs_4k", 3, 1, 74, True),
        ("s05_en_vs_cn", 2, 1, 88, True),
        ("s06_single_edit", 4, 1, 84, True),
        ("s07_multi_edit", 5, 1, 81, True),
    ]
    for sid, bi, si, note, boom in anchors:
        th = hit_time(sid, bi, si)
        if th is None:
            continue
        if boom:
            add("fx", th, cached("imp", impact), 0.40)
        add("bell", th, cached(("hb", note), lambda mm=note: fm_bell(mm, 1.8, idx=1.4, ratio=3.5)), 0.42, pan=0.2)


if __name__ == "__main__":
    compose()
    levels = {
        "keys": 0.72, "piano": 1.32, "pluck": 0.68, "bell": 0.50, "pad": 0.60,
        "bass": 0.44, "sub": 0.30, "kick": 0.60, "snare": 0.50, "clap": 0.40,
        "rim": 0.48, "hat": 0.32, "brush": 0.88, "fx": 0.40,
    }
    mix, buses = mixdown(
        SONG, BUS, KICKS, levels,
        duck={"keys": 0.24, "pluck": 0.24, "bass": 0.28, "pad": 0.28},
        echo={"bell": (BEAT * 0.75, 0.32)},
        ir=reverb_ir(2.2),
        drive=1.15,
        fade_out=2.6,
        out_gain=0.88,
    )
    mix = highpass(lowpass(mix, 13000, order=1), 40)
    peak = float(np.abs(mix).max())
    if peak > 0.0:
        mix *= 0.90 / peak

    out = HERE / "build" / "music"
    export(out, SONG, mix, buses, EV)
    rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)  # noqa: E731
    for name, (a, b) in SEC.items():
        seg = mix[:, int(a * SR):int(b * SR)]
        print(f"{name:16s} {STYLE[name]:10s} {a:6.1f}-{b:6.1f}s  rms {rms(seg):6.1f} dBFS")
    print(f"wrote {out / 'music.wav'} ({LENGTH:.1f} s, peak {20 * np.log10(np.abs(mix).max()):.1f} dBFS)")
