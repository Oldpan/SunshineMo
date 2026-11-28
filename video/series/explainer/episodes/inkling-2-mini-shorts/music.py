"""116 BPM multi-arrangement soundtrack for Inkling 2 Mini (9:16 vertical, timeline-locked).

    python music.py   # reads build/timeline.json, writes build/music/music.wav

Follows the episode's per-scene visual styles and hits exact spoken/animation milestones:
  hook           (gallery)    driving opening kick, EP chords, plucks, 24->48 & 2.8x hits
  loop_run       (blueprint)  mechanical 8th tech bass, arps, rim ticks, =48 impact
  attn_res       (particle)   16th shimmering hats, spatial bells, d2027 beacon chime
  moe_precision  (keynote)    obsidian tech groove: 4/4 kick, claps, sub, rolling arps
  arch_vs_qwen   (editorial)  warm acoustic piano + upright + brushes (breathing contrast)
  bench_advantage (data)      crisp Rhodes + plucks + rim groove + 2.8x compute accent
  local_deploy   (darkroom)   deep moody sub + swung boom-bap + 32.16 GiB redline hit
  outro          (editorial)  piano + strings; drums exit gracefully, sustained final chord through Iris close
"""
import json
import sys
from pathlib import Path
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(next(p for p in HERE.parents if (p / "core").is_dir())))  # video/
from core.synth import (  # noqa: E402
    SR, Song, Events, make_buses, mixdown, reverb_ir, export, cached,
    kick, kick_lofi, clap, snare_hit, rim, hat, crash, impact,
    brush_sweep, brush_tap, upright, piano_note, ep_key, pluck, lead_note, fm_bell, string_pad,
    sub_tone, bass_note, reverse_swell, lowpass, highpass,
)

TL = json.load(open(HERE / "build" / "timeline.json"))
FPS = TL["fps"]
SCENES = [s["id"] for s in TL["scenes"]]
SCENE_MAP = {s["id"]: s for s in TL["scenes"]}
START = {s["id"]: s["from"] / FPS for s in TL["scenes"]}
LENGTH = TL["durationInFrames"] / FPS + 1.0

BPM = 116.0
SONG = Song(bpm=BPM, bars=int(np.ceil(LENGTH / (240 / BPM))) + 1, fps=FPS)
SONG.dur, SONG.n = LENGTH, int(LENGTH * SR)
BEAT, BAR = SONG.beat, SONG.bar

SEC = {sid: (START[sid], START[SCENES[i + 1]] if i + 1 < len(SCENES) else LENGTH) for i, sid in enumerate(SCENES)}
STYLE = {
    "hook": "gallery",
    "loop_run": "blueprint",
    "attn_res": "particle",
    "moe_precision": "keynote",
    "arch_vs_qwen": "editorial",
    "bench_advantage": "data",
    "local_deploy": "darkroom",
    "outro": "editorial",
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
    "keys": 0.25, "piano": 0.30, "pluck": 0.26, "lead": 0.34, "bell": 0.48, "pad": 0.38,
    "bass": 0.02, "sub": 0.0, "kick": 0.02, "snare": 0.14, "clap": 0.16, "rim": 0.12,
    "hat": 0.06, "brush": 0.14, "fx": 0.30,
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
        KICKS.append((t, 0.48 * g))


def keys_chord(sec, t0, ch, vel=0.6, dur=None, roll=0.018):
    d = dur or BAR * 0.92
    for j, m in enumerate(CH[ch]):
        add("keys", t0 + roll * j, cached(("ep", m, round(d, 2), vel), lambda mm=m, dd=d, vv=vel: ep_key(mm, dd, vv)), 0.72, sec=sec)


def bass_bar(sec, t0, ch, pattern=((0, 1.4), (2.5, 0.8)), g=0.72):
    r = ROOT[ch]
    add("sub", t0, cached(("sub", r), lambda rr=r: sub_tone(rr - 12, BAR * 0.9)), 0.75, sec=sec)
    for b, d in pattern:
        add("bass", at(t0, b), cached(("bn", r, d), lambda rr=r, dd=d: bass_note(rr, dd * BEAT)), g, sec=sec)


def hats(sec, t0, g=0.38, swing=0.04, every=1, open_on=()):
    for k in range(0, 8, every):
        op = k in open_on
        add("hat", at(t0, k / 2, swing), cached(("hat", op, k % 2), lambda o=op, s=4 + k % 2: hat(o, seed=s)),
            g if k % 2 == 0 else g * 0.55, pan=0.22, sec=sec)


def bed(sec, t0, ch):
    notes = CH[ch][:4]
    add("pad", t0, cached(("bed", ch), lambda n=notes: string_pad(n, BAR * 1.18, attack=0.32, bright=0.38)), 0.36, sec=sec)


def hit_time(sid, bi, si=0):
    sc = SCENE_MAP[sid]
    b = sc["beats"][bi]
    s = b["subs"][min(si, len(b["subs"]) - 1)] if b.get("subs") else b
    return (sc["from"] + s["from"]) / FPS


def entry(sec):
    a, _ = SEC[sec]
    if a < 0.4:
        return
    add("fx", a - 0.52, cached("rswell", lambda: lowpass(reverse_swell(0.55), 8500)), 0.42)
    note_map = {
        "hook": 74, "loop_run": 79, "attn_res": 84, "moe_precision": 76,
        "arch_vs_qwen": 72, "bench_advantage": 81, "local_deploy": 69, "outro": 74,
    }
    add("bell", a + 0.01, cached(("eb", note_map[sec]), lambda m=note_map[sec]: fm_bell(m, 2.0, idx=1.2, ratio=3.5)), 0.38, pan=0.18)


def arr_gallery(sec):
    prog = PROG[0]
    for i, t0 in bars(sec):
        ch = prog[i % 4]
        bed(sec, t0, ch)
        keys_chord(sec, t0, ch, 0.55)
        for k in range(8):
            m = CH[ch][k % 4] + (12 if k % 2 else 0)
            add("pluck", at(t0, k / 2), cached(("gp", m), lambda mm=m: pluck(mm, 0.24, 0.72, seed=mm)), 0.52, pan=-0.2 + 0.05 * k, sec=sec)
        bass_bar(sec, t0, ch, ((0, 1.5), (2, 0.8), (3.5, 0.4)), g=0.72)
        for b_ in range(4):
            if i == 0 and b_ < 2:
                continue
            if b_ in (0, 2) or i >= 1:
                kick_at(at(t0, b_), 0.78 if b_ in (0, 2) else 0.52, soft=(b_ in (1, 3)), sec=sec)
        for b_ in (1, 3):
            add("clap", at(t0, b_), cached("clap", clap), 0.42, sec=sec)
        hats(sec, t0, 0.34, 0.0)


def arr_blueprint(sec):
    prog = PROG[1]
    for i, t0 in bars(sec):
        ch = prog[i % 4]
        bed(sec, t0, ch)
        notes = CH[ch]
        r = ROOT[ch] - 12
        for k in range(8):
            mm = r + (12 if k in (3, 6, 7) else 0)
            add("bass", at(t0, k / 2), cached(("bt", mm), lambda m0=mm: bass_note(m0, BEAT * 0.36)), 0.58 if k % 2 == 0 else 0.40, sec=sec)
            pm = notes[[0, 3, 1, 4, 2, 4, 3, 1][k]] + 12
            add("pluck", at(t0, k / 2), cached(("bp", pm), lambda m0=pm: pluck(m0, 0.22, 0.85, seed=m0 + 7)), 0.55, pan=0.25 - 0.07 * k, sec=sec)
        add("sub", t0, cached(("sub", ROOT[ch]), lambda rr=ROOT[ch]: sub_tone(rr - 12, BAR * 0.88)), 0.65, sec=sec)
        for b_ in (0, 2):
            kick_at(at(t0, b_), 0.75, sec=sec)
        for b_ in (1, 3):
            add("snare", at(t0, b_), cached("bsn", lambda: lowpass(snare_hit(0.8, 9), 6000)), 0.58, sec=sec)
            add("rim", at(t0, b_ + 0.25), cached("rim", rim), 0.40, sec=sec)
        hats(sec, t0, 0.36, 0.0, open_on=(4,))


def arr_particle(sec):
    prog = PROG[2]
    for i, t0 in bars(sec):
        ch = prog[i % 4]
        bed(sec, t0, ch)
        notes = CH[ch]
        for k in range(8):
            m = notes[[0, 2, 4, 2, 1, 3, 4, 3][k]] + 12
            add("pluck", at(t0, k / 2, 0.04), cached(("pp", m), lambda mm=m: pluck(mm, 0.28, 0.85, seed=mm)), 0.54, pan=-0.25 + 0.07 * k, sec=sec)
        if i % 2 == 0:
            for kb, j in ((0, 4), (1.5, 2), (3, 3)):
                m = notes[j] + 12
                add("bell", at(t0, kb), cached(("pb", m), lambda mm=m: fm_bell(mm, 1.3, idx=1.0, ratio=3.5)), 0.34, pan=0.28, sec=sec)
        bass_bar(sec, t0, ch, ((0, 0.8), (1.5, 0.4), (2, 0.8), (3.5, 0.4)), g=0.65)
        for b_ in (0, 2):
            kick_at(at(t0, b_), 0.74, sec=sec)
        for b_ in (1, 3):
            add("clap", at(t0, b_), cached("clap", clap), 0.38, sec=sec)
        hats(sec, t0, 0.38, 0.03)


def arr_keynote(sec):
    prog = PROG[0]
    for i, t0 in bars(sec):
        ch = prog[i % 4]
        bed(sec, t0, ch)
        keys_chord(sec, t0, ch, 0.50, dur=BEAT * 1.7)
        keys_chord(sec, at(t0, 2), ch, 0.44, dur=BEAT * 1.7)
        r = ROOT[ch] - 12
        for k in range(8):
            mm = r + (12 if k % 4 == 3 else 0)
            add("bass", at(t0, k / 2), cached(("kb", mm), lambda m0=mm: bass_note(m0, BEAT * 0.42)), 0.58, sec=sec)
        add("sub", t0, cached(("sub", ROOT[ch]), lambda rr=ROOT[ch]: sub_tone(rr - 12, BAR * 0.9)), 0.78, sec=sec)
        for k in range(4):
            m = CH[ch][2 + k % 3] + 12
            add("pluck", at(t0, k + 0.5), cached(("kp", m), lambda mm=m: pluck(mm, 0.2, 0.75, seed=mm + 3)), 0.46, pan=-0.18, sec=sec)
        for b_ in range(4):
            kick_at(at(t0, b_), 0.78, soft=(b_ in (1, 3)), sec=sec)
        for b_ in (1, 3):
            add("clap", at(t0, b_), cached("clap", clap), 0.46, sec=sec)
        hats(sec, t0, 0.42, 0.0)


def arr_editorial(sec):
    prog = PROG[3]
    for i, t0 in bars(sec):
        ch = prog[i % 4]
        bed(sec, t0, ch)
        notes = CH[ch]
        arp = [notes[0], notes[2], notes[4], notes[2], notes[1] + 12, notes[2], notes[4], notes[3]]
        for k, m in enumerate(arp):
            add("piano", at(t0, k / 2, 0.04), cached(("epn", m), lambda mm=m: piano_note(mm, BEAT * 1.2, 0.44, seed=mm)), 0.85, pan=-0.1, sec=sec)
        r = ROOT[ch] - 12
        for b_, d in ((0, 1.5), (2, 0.9), (3, 0.9)):
            rr = r + (12 if b_ == 3 and i % 2 else 0)
            add("bass", at(t0, b_), cached(("up", rr, d), lambda m0=rr, dd=d: upright(m0, dd * BEAT, 0.78)), 0.78, sec=sec)
        add("brush", t0, cached("bsw", lambda: brush_sweep(BAR)), 0.80, sec=sec)
        for b_ in (1, 3):
            add("brush", at(t0, b_), cached(("btap", b_), lambda bb=b_: brush_tap(0.85, seed=bb)), 0.72, sec=sec)
        kick_at(at(t0, 0), 0.55, soft=True, sec=sec)


def arr_data(sec):
    prog = PROG[1]
    for i, t0 in bars(sec):
        ch = prog[i % 4]
        bed(sec, t0, ch)
        keys_chord(sec, t0, ch, 0.52)
        for k in (0, 1, 3, 4, 6):
            m = CH[ch][1 + k % 4] + 12
            add("pluck", at(t0, k / 2), cached(("dp", m), lambda mm=m: pluck(mm, 0.22, 0.62, seed=mm + 5)), 0.52, pan=0.22, sec=sec)
        bass_bar(sec, t0, ch, ((0, 1.2), (1.5, 0.5), (2.5, 1.0)), g=0.68)
        for b_ in (0, 2):
            kick_at(at(t0, b_), 0.70, sec=sec)
        for b_ in (1, 3):
            add("rim", at(t0, b_), cached("rim", rim), 0.56, sec=sec)
        hats(sec, t0, 0.34, 0.03)


def arr_darkroom(sec):
    prog = PROG[0]
    for i, t0 in bars(sec):
        ch = prog[i % 4]
        bed(sec, t0, ch)
        keys_chord(sec, t0, ch, 0.52)
        if i % 2 == 1:
            keys_chord(sec, at(t0, 2.5), ch, 0.34, dur=BEAT * 1.1)
        bass_bar(sec, t0, ch, ((0, 1.6), (2.5, 0.7)), g=0.72)
        for b_ in (0, 2.5):
            kick_at(at(t0, b_), 0.85, lofi=True, sec=sec)
        for b_ in (1, 3):
            add("snare", at(t0, b_), cached("dsn", lambda: lowpass(snare_hit(0.75, 7), 4400)), 0.65, sec=sec)
        hats(sec, t0, 0.40, 0.06)


def arr_outro(sec):
    _, end_t = SEC[sec]
    all_bars = list(bars(sec))
    n_bars = len(all_bars)
    prog = PROG[0]
    for i, t0 in all_bars:
        if i >= n_bars - 2:
            if i == n_bars - 2:
                # Warm final Dm9 chord ring-out right into the Iris close
                ring_dur = max(2.2, end_t - t0)
                for j, m in enumerate(CH["Dm"] + [74]):
                    add("keys", t0 + 0.03 * j, ep_key(m, ring_dur, 0.55), 0.78)
                add("sub", t0, sub_tone(ROOT["Dm"] - 12, ring_dur), 0.72)
                add("pad", t0, string_pad([57, 60, 65, 69], ring_dur, attack=0.9, bright=0.35), 0.68)
                add("bell", t0 + BEAT, fm_bell(86, 3.2, idx=1.0, ratio=3.0), 0.38)
            continue
        ch = prog[i % 4]
        bed(sec, t0, ch)
        notes = CH[ch]
        for k, m in enumerate([notes[0], notes[2], notes[4], notes[2], notes[1] + 12, notes[2], notes[4], notes[3]]):
            add("piano", at(t0, k / 2, 0.04), cached(("opn", m), lambda mm=m: piano_note(mm, BEAT * 1.2, 0.42, seed=mm + 2)), 0.82, pan=-0.1, sec=sec)
        bass_bar(sec, t0, ch, ((0, 1.5), (2, 1.4)), g=0.58)
        if i < n_bars - 4:
            kick_at(at(t0, 0), 0.55, soft=True, sec=sec)
            add("rim", at(t0, 2), cached("rim", rim), 0.36, sec=sec)


ARR = {
    "gallery": arr_gallery,
    "blueprint": arr_blueprint,
    "particle": arr_particle,
    "keynote": arr_keynote,
    "editorial": arr_editorial,
    "data": arr_data,
    "darkroom": arr_darkroom,
}


def compose():
    for sid in SCENES:
        if sid == "outro":
            arr_outro(sid)
        else:
            ARR[STYLE[sid]](sid)
        entry(sid)

    # Precise key visual-hit anchors tied to real Qwen TTS timeline positions
    t_48 = hit_time("hook", 0, 1)
    t_28h = hit_time("hook", 1, 3)
    t_eq48 = hit_time("loop_run", 1, 1)
    t_d2027 = hit_time("attn_res", 2, 0)
    t_bench28 = hit_time("bench_advantage", 2, 1)
    t_kvtrap = hit_time("local_deploy", 1, 1)

    for th, note in ((t_48, 81), (t_28h, 84), (t_eq48, 86), (t_bench28, 84)):
        add("fx", th, impact(), 0.42)
        add("bell", th, fm_bell(note, 1.8, idx=1.5, ratio=3.5), 0.46)
    add("bell", t_d2027, fm_bell(88, 1.6, idx=1.4, ratio=3.0), 0.48, pan=0.25)
    add("fx", t_kvtrap, impact(), 0.50)


if __name__ == "__main__":
    compose()
    levels = {
        "keys": 0.74, "piano": 1.35, "pluck": 0.68, "lead": 0.50, "bell": 0.52, "pad": 0.58,
        "bass": 0.44, "sub": 0.30, "kick": 0.62, "snare": 0.50, "clap": 0.40,
        "rim": 0.48, "hat": 0.32, "brush": 0.90, "fx": 0.42,
    }
    mix, buses = mixdown(
        SONG, BUS, KICKS, levels,
        duck={"keys": 0.25, "pluck": 0.25, "bass": 0.30, "pad": 0.30},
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
