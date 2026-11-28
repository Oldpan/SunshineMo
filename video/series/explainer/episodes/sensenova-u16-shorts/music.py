"""128 BPM high-energy V2 multi-arrangement soundtrack + frame-locked SFX hits track for SenseNova-U1.6 (9:16 vertical).

    python music.py --init   # create 1s placeholders before first --dry timeline build
    python music.py          # reads build/timeline.json, writes build/music/music.wav + hits.wav

Scene arrangements (128 BPM, crisp modern cinematic-electronic palette):
  s01_hook          gallery_open      driving 4-on-the-floor kick + 12-shot rapid shutter punches
  s02_arch_neo      blueprint         crisp 8th tech bass + arpeggiated plucks + rim ticks + 4K impact
  s03_arch_selfcorr particle          shimmering 16th hats + spatial bells + +10%/+7% milestone chimes
  s04_photo_light   gallery_warm      warm Rhodes EP chords + silky groove + subtle brushes
  s05_native_4k     keynote_epic      wide cinema synth pads + deep sub + 10-shot rapid art accents
  s06_typography    editorial_jazz    bright acoustic piano + upright bass + A/B dense-text wipe whooshes
  s07_edit_lock     darkroom_tension  moody deep sub + crisp boom-bap + ink-wash sweeps
  s08_relight_style popflat_bounce    punchy future-bounce plucks + dual-sync wipe sweeps
  s09_multiref      keynote_climax    full-energy climax drop + 5-shot crossover hits + 4-ref finale
  s10_outro         outro_glow        warm piano + sustained strings; drums exit gracefully to final chord
"""
import argparse
import json
import sys
import wave
from pathlib import Path
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(next(p for p in HERE.parents if (p / "core").is_dir())))  # video/
from core.synth import (  # noqa: E402
    SR, Song, Events, make_buses, mixdown, reverb_ir, export, cached,
    kick, kick_lofi, clap, snare_hit, rim, hat, impact,
    brush_sweep, brush_tap, upright, piano_note, ep_key, pluck, fm_bell, string_pad, pad_chord,
    sub_tone, bass_note, reverse_swell, whoosh, aperture, stamp_thud, sonar_ping, pixel_burst,
    lowpass, highpass,
)

OUT_DIR = HERE / "build" / "music"


def write_wav_stereo(path: Path, data: np.ndarray, sr: int = SR):
    path.parent.mkdir(parents=True, exist_ok=True)
    x = np.clip(data, -1.0, 1.0)
    if x.ndim == 1:
        x = np.stack([x, x], axis=0)
    inter = (x.T * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(inter.tobytes())


def write_placeholders():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    sil = np.zeros((2, SR), dtype=np.float32)
    write_wav_stereo(OUT_DIR / "music.wav", sil)
    write_wav_stereo(OUT_DIR / "hits.wav", sil)
    print(f"wrote placeholder music.wav & hits.wav in {OUT_DIR}")


def build_all():
    tl_path = HERE / "build" / "timeline.json"
    if not tl_path.exists():
        raise FileNotFoundError(f"Missing {tl_path}; run build_timeline first")

    tl = json.load(open(tl_path, encoding="utf-8"))
    fps = tl["fps"]
    scenes = [s["id"] for s in tl["scenes"]]
    smap = {s["id"]: s for s in tl["scenes"]}
    start = {s["id"]: s["from"] / fps for s in tl["scenes"]}
    length = tl["durationInFrames"] / fps + 1.0

    bpm = 128.0
    song = Song(bpm=bpm, bars=int(np.ceil(length / (240 / bpm))) + 1, fps=fps)
    song.dur, song.n = length, int(length * SR)
    beat, bar = song.beat, song.bar

    sec = {sid: (start[sid], start[scenes[i + 1]] if i + 1 < len(scenes) else length) for i, sid in enumerate(scenes)}

    # Warm uplifting modern palette (Dm / Bb / F / C / Gm / Am)
    ch_notes = {
        "Dm": [57, 60, 62, 65, 69],
        "Bb": [53, 57, 58, 62, 65],
        "C":  [55, 59, 60, 64, 67],
        "Am": [52, 55, 57, 60, 64],
        "F":  [53, 57, 60, 64, 69],
        "Gm": [55, 58, 62, 65, 67],
    }
    roots = {"Dm": 50, "Bb": 46, "C": 48, "Am": 45, "F": 41, "Gm": 43}
    progs = [
        ["Dm", "Bb", "F", "C"],
        ["Bb", "C", "Dm", "Am"],
        ["Gm", "C", "F", "Dm"],
        ["Dm", "C", "Bb", "C"],
    ]

    bus = make_buses(song, {
        "keys": 0.24, "piano": 0.28, "pluck": 0.26, "bell": 0.44, "pad": 0.36,
        "bass": 0.02, "sub": 0.0, "kick": 0.02, "snare": 0.14, "clap": 0.16,
        "rim": 0.12, "hat": 0.06, "brush": 0.14, "fx": 0.28,
    })
    ev = Events()
    kicks = []

    # Separate SFX/Hits stereo buffer aligned at t=0 (s01_hook:0)
    sfx_buf = np.zeros((2, song.n), dtype=np.float64)

    def add_sfx(t: float, sig: np.ndarray, gain: float = 0.8, pan: float = 0.0):
        i0 = int(round(t * SR))
        if i0 < 0 or i0 >= song.n:
            return
        x = np.asarray(sig, dtype=np.float64)
        if x.ndim == 2:
            x = x.mean(axis=0)
        i1 = min(song.n, i0 + len(x))
        seg = x[: i1 - i0] * gain
        gl = np.cos((pan + 1.0) * np.pi / 4.0)
        gr = np.sin((pan + 1.0) * np.pi / 4.0)
        sfx_buf[0, i0:i1] += seg * gl
        sfx_buf[1, i0:i1] += seg * gr

    def bars(sid):
        a, b = sec[sid]
        i = 0
        while a + i * bar < b - 0.08:
            yield i, a + i * bar
            i += 1

    def at(t0, b_off, swing=0.0):
        whole, frac = divmod(b_off, 1.0)
        return t0 + (whole + frac + (swing if abs(frac - 0.5) < 1e-6 else 0.0)) * beat

    def inside(sid, t):
        a, b = sec[sid]
        return a <= t < b - 0.02

    def add(bname, t, sig, gain=1.0, pan=0.0, sid=None):
        if sid is None or inside(sid, t):
            bus[bname].add(t, sig, gain, pan)

    def kick_at(t, g=1.0, soft=False, lofi=False, sid=None):
        if sid is None or inside(sid, t):
            if lofi:
                add("kick", t, cached("klofi", kick_lofi), g)
            else:
                add("kick", t, cached(("kick", soft), lambda s=soft: kick(soft=s)), g)
            kicks.append((t, 0.48 * g))

    def bed(sid, t0, ch, g=0.34):
        notes = ch_notes[ch][:4]
        add("pad", t0, cached(("bed", ch), lambda n=notes: string_pad(n, bar * 1.18, attack=0.28, bright=0.42)), g, sid=sid)

    def keys_chord(sid, t0, ch, vel=0.58, dur=None, roll=0.015):
        d = dur or bar * 0.90
        for j, m in enumerate(ch_notes[ch]):
            add("keys", t0 + roll * j, cached(("ep", m, round(d, 2), vel), lambda mm=m, dd=d, vv=vel: ep_key(mm, dd, vv)), 0.72, sid=sid)

    def bass_bar(sid, t0, ch, pat=((0, 1.4), (2.5, 0.8)), g=0.74):
        r = roots[ch]
        add("sub", t0, cached(("sub", r), lambda rr=r: sub_tone(rr - 12, bar * 0.90)), 0.72, sid=sid)
        for bo, bd in pat:
            add("bass", at(t0, bo), cached(("bn", r, bd), lambda rr=r, dd=bd: bass_note(rr, dd * beat)), g, sid=sid)

    def hats(sid, t0, g=0.38, swing=0.02, every=1, open_on=()):
        for k in range(0, 8, every):
            op = k in open_on
            add("hat", at(t0, k / 2, swing), cached(("hat", op, k % 2), lambda o=op, s=4 + k % 2: hat(o, seed=s)),
                g if k % 2 == 0 else g * 0.58, pan=0.20, sid=sid)

    def b_time(sid, bi, offset_frames=0):
        sc = smap[sid]
        bt = sc["beats"][min(bi, len(sc["beats"]) - 1)]
        return (sc["from"] + bt["from"] + offset_frames) / fps

    def b_dur(sid, bi):
        sc = smap[sid]
        bt = sc["beats"][min(bi, len(sc["beats"]) - 1)]
        return bt["duration"]

    # ---- Per-scene 128 BPM arrangements ----
    def arr_gallery_open(sid):
        for i, t0 in bars(sid):
            ch = progs[0][i % 4]
            bed(sid, t0, ch, 0.36)
            keys_chord(sid, t0, ch, 0.60)
            for k in range(8):
                m = ch_notes[ch][k % 4] + (12 if k % 2 else 0)
                add("pluck", at(t0, k / 2), cached(("plk_o", m), lambda mm=m: pluck(mm, 0.22, 0.82, seed=mm)), 0.58, pan=-0.22 + 0.06 * k, sid=sid)
            bass_bar(sid, t0, ch, ((0, 1.0), (1.5, 0.5), (2, 1.0), (3.5, 0.5)), 0.80)
            for b_ in range(4):
                kick_at(at(t0, b_), 0.86 if b_ in (0, 2) else 0.60, soft=(b_ in (1, 3)), sid=sid)
            for b_ in (1, 3):
                add("clap", at(t0, b_), cached("clap", clap), 0.52, sid=sid)
            for k in range(16):
                add("hat", at(t0, k / 4), cached(("hat16o", k % 2), lambda s=4 + k % 2: hat(k == 12, seed=s)),
                    0.34 if k % 4 == 0 else 0.18, pan=0.22 if k % 2 else -0.18, sid=sid)

    def arr_blueprint(sid):
        for i, t0 in bars(sid):
            ch = progs[1][i % 4]
            bed(sid, t0, ch, 0.32)
            r = roots[ch] - 12
            notes = ch_notes[ch]
            for k in range(8):
                mm = r + (12 if k in (3, 6, 7) else 0)
                add("bass", at(t0, k / 2), cached(("bt", mm), lambda m0=mm: bass_note(m0, beat * 0.34)), 0.58 if k % 2 == 0 else 0.42, sid=sid)
                pm = notes[[0, 3, 1, 4, 2, 4, 3, 1][k]] + 12
                add("pluck", at(t0, k / 2), cached(("bp", pm), lambda m0=pm: pluck(m0, 0.19, 0.88, seed=m0 + 7)), 0.56, pan=0.24 - 0.07 * k, sid=sid)
            add("sub", t0, cached(("sub", roots[ch]), lambda rr=roots[ch]: sub_tone(rr - 12, bar * 0.88)), 0.62, sid=sid)
            for b_ in (0, 2):
                kick_at(at(t0, b_), 0.78, sid=sid)
            for b_ in (1, 3):
                add("snare", at(t0, b_), cached("bsn", lambda: lowpass(snare_hit(0.80, 9), 6600)), 0.56, sid=sid)
                add("rim", at(t0, b_ + 0.25), cached("rim", rim), 0.40, sid=sid)
            hats(sid, t0, 0.36, 0.0, open_on=(4,))

    def arr_particle(sid):
        for i, t0 in bars(sid):
            ch = progs[2][i % 4]
            bed(sid, t0, ch, 0.38)
            notes = ch_notes[ch]
            for k in range(8):
                if k in (0, 2, 3, 5, 7):
                    m = notes[k % len(notes)] + 12
                    add("bell", at(t0, k / 2), cached(("pbell", m), lambda mm=m: fm_bell(mm, 1.30, idx=1.1, ratio=3.0)), 0.30, pan=-0.25 + 0.07 * k, sid=sid)
            add("pad", t0, cached(("ppad", ch), lambda n=notes: pad_chord(n, bar * 1.05, bright=0.58, seed=3)), 0.36, sid=sid)
            bass_bar(sid, t0, ch, ((0, 1.6), (2.5, 1.0)), 0.68)
            kick_at(at(t0, 0), 0.76, sid=sid)
            kick_at(at(t0, 2.5), 0.62, soft=True, sid=sid)
            for b_ in (1, 3):
                add("rim", at(t0, b_), cached("rim", rim), 0.46, sid=sid)
            for k in range(16):
                add("hat", at(t0, k / 4), cached(("hat16", k % 2), lambda s=8 + k % 2: hat(False, seed=s)),
                    0.28 if k % 4 == 0 else 0.15, pan=0.18 if k % 2 else -0.18, sid=sid)

    def arr_gallery_warm(sid):
        for i, t0 in bars(sid):
            ch = progs[0][i % 4]
            bed(sid, t0, ch, 0.36)
            keys_chord(sid, t0, ch, 0.58)
            notes = ch_notes[ch]
            for k, b_ in enumerate((0.5, 1.5, 2.5, 3.25)):
                m = notes[k % len(notes)] + 12
                add("piano", at(t0, b_, 0.03), cached(("wpn", m), lambda mm=m: piano_note(mm, beat * 1.1, 0.46, seed=mm)), 0.64, pan=-0.16 + 0.1 * k, sid=sid)
            bass_bar(sid, t0, ch, ((0, 1.6), (2, 1.2), (3.5, 0.5)), 0.66)
            kick_at(at(t0, 0), 0.74, soft=True, sid=sid)
            kick_at(at(t0, 2), 0.64, soft=True, sid=sid)
            for b_ in (1, 3):
                add("brush", at(t0, b_), cached("btap", lambda: brush_tap(0.85, 5)), 0.62, sid=sid)
                add("rim", at(t0, b_), cached("rim", rim), 0.36, sid=sid)
            hats(sid, t0, 0.30, 0.04)

    def arr_keynote_epic(sid, climax=False):
        for i, t0 in bars(sid):
            ch = progs[3][i % 4]
            bed(sid, t0, ch, 0.44 if climax else 0.38)
            notes = ch_notes[ch]
            add("pad", t0, cached(("kpad", ch), lambda n=notes: pad_chord(n, bar * 1.05, bright=0.74 if climax else 0.60, seed=11)), 0.44 if climax else 0.36, sid=sid)
            for k in range(8):
                m = notes[k % 4] + (12 if k % 3 == 0 else 0)
                add("pluck", at(t0, k / 2), cached(("kplk", m), lambda mm=m: pluck(mm, 0.22, 0.86, seed=mm + 3)), 0.60 if climax else 0.50, pan=-0.24 + 0.07 * k, sid=sid)
            bass_bar(sid, t0, ch, ((0, 1.0), (1.5, 0.5), (2, 1.0), (3, 0.5), (3.5, 0.5)), 0.84 if climax else 0.74)
            for b_ in range(4):
                kick_at(at(t0, b_), 0.88 if b_ in (0, 2) else (0.68 if climax else 0.52), soft=(b_ in (1, 3)), sid=sid)
            for b_ in (1, 3):
                add("clap", at(t0, b_), cached("clap", clap), 0.58 if climax else 0.46, sid=sid)
                add("snare", at(t0, b_), cached("ksn", lambda: lowpass(snare_hit(0.78, 11), 7500)), 0.50 if climax else 0.38, sid=sid)
            hats(sid, t0, 0.42 if climax else 0.36, 0.0, open_on=(2, 6) if climax else (6,))

    def arr_editorial_jazz(sid):
        for i, t0 in bars(sid):
            ch = progs[2][i % 4]
            bed(sid, t0, ch, 0.28)
            notes = ch_notes[ch]
            for j, m in enumerate(notes):
                add("piano", t0 + 0.02 * j, cached(("jpn", m), lambda mm=m: piano_note(mm, bar * 0.75, 0.52, seed=mm)), 0.74, pan=-0.12, sid=sid)
            for b_ in (1.5, 3.0):
                m = notes[(i + int(b_)) % len(notes)] + 12
                add("piano", at(t0, b_, 0.08), cached(("jpn_hi", m), lambda mm=m: piano_note(mm, beat * 0.9, 0.44, seed=mm + 5)), 0.64, pan=0.14, sid=sid)
            r = roots[ch]
            for b_ in range(4):
                add("bass", at(t0, b_), cached(("up", r + (b_ % 2) * 7), lambda mm=r + (b_ % 2) * 7: upright(mm - 12, beat * 0.92, 0.78)), 0.76, sid=sid)
            kick_at(at(t0, 0), 0.60, lofi=True, sid=sid)
            for b_ in (1, 3):
                add("brush", at(t0, b_), cached("bswp", lambda: brush_sweep(0.26, 3)), 0.64, sid=sid)
                add("rim", at(t0, b_), cached("rim", rim), 0.38, sid=sid)
            hats(sid, t0, 0.30, 0.08)

    def arr_darkroom(sid):
        for i, t0 in bars(sid):
            ch = progs[3][i % 4]
            bed(sid, t0, ch, 0.34)
            keys_chord(sid, t0, ch, 0.48)
            bass_bar(sid, t0, ch, ((0, 1.8), (2.75, 1.0)), 0.76)
            kick_at(at(t0, 0), 0.82, lofi=True, sid=sid)
            kick_at(at(t0, 2.5), 0.68, lofi=True, sid=sid)
            for b_ in (1, 3):
                add("snare", at(t0, b_), cached("dsn", lambda: lowpass(snare_hit(0.76, 7), 5000)), 0.56, sid=sid)
            hats(sid, t0, 0.32, 0.06, open_on=(7,))

    def arr_popflat_bounce(sid):
        for i, t0 in bars(sid):
            ch = progs[0][i % 4]
            bed(sid, t0, ch, 0.34)
            notes = ch_notes[ch]
            for k in range(8):
                if k in (0, 1, 3, 4, 6, 7):
                    m = notes[k % 4] + 12
                    add("pluck", at(t0, k / 2), cached(("pplk", m), lambda mm=m: pluck(mm, 0.20, 0.92, seed=mm + 9)), 0.64, pan=-0.2 + 0.06 * k, sid=sid)
            bass_bar(sid, t0, ch, ((0, 0.8), (1.5, 0.7), (2, 0.8), (3.5, 0.5)), 0.80)
            for b_ in range(4):
                kick_at(at(t0, b_), 0.84 if b_ in (0, 2) else 0.60, soft=(b_ in (1, 3)), sid=sid)
            for b_ in (1, 3):
                add("clap", at(t0, b_), cached("clap", clap), 0.56, sid=sid)
            hats(sid, t0, 0.40, 0.0, open_on=(4, 6))

    def arr_outro(sid):
        a, b_end = sec[sid]
        n_bars = max(1, int((b_end - a) / bar))
        for i, t0 in bars(sid):
            if i >= n_bars - 2:
                if i == n_bars - 2:
                    rd = max(2.8, b_end - t0)
                    for j, m in enumerate(ch_notes["F"] + [77]):
                        add("keys", t0 + 0.03 * j, ep_key(m, rd, 0.56), 0.76)
                    add("sub", t0, sub_tone(roots["F"] - 12, rd), 0.68)
                    add("pad", t0, string_pad(ch_notes["F"][:4], rd, attack=0.8, bright=0.38), 0.64)
                    add("bell", t0 + beat, fm_bell(84, 3.0, idx=1.0, ratio=3.0), 0.36)
                continue
            ch = progs[0][i % 4]
            bed(sid, t0, ch, 0.42)
            notes = ch_notes[ch]
            for k, m in enumerate([notes[0], notes[2], notes[4], notes[2], notes[1] + 12, notes[2], notes[4], notes[3]]):
                add("piano", at(t0, k / 2, 0.03), cached(("opn", m), lambda mm=m: piano_note(mm, beat * 1.2, 0.44, seed=mm + 2)), 0.78, pan=-0.1, sid=sid)
            bass_bar(sid, t0, ch, ((0, 1.5), (2, 1.4)), 0.56)
            kick_at(at(t0, 0), 0.58, soft=True, sid=sid)
            add("rim", at(t0, 2), cached("rim", rim), 0.36, sid=sid)

    # Compose BGM per scene
    dispatch = {
        "s01_hook": arr_gallery_open,
        "s04_photo_light": arr_gallery_warm,
        "s05_native_4k": lambda s: arr_keynote_epic(s, climax=False),
        "s06_typography": arr_editorial_jazz,
        "s07_edit_lock": arr_darkroom,
        "s08_relight_style": arr_popflat_bounce,
        "s09_multiref": lambda s: arr_keynote_epic(s, climax=True),
        "s10_outro": arr_outro,
    }
    trans_sfx = {
        "s01_hook": "shutter",
        "s04_photo_light": "shutter",
        "s05_native_4k": "whip",
        "s06_typography": "slash",
        "s07_edit_lock": "shutter",
        "s08_relight_style": "glitch",
        "s09_multiref": "iris",
        "s10_outro": "shutter",
    }
    entry_notes = {
        "s01_hook": 74, "s04_photo_light": 76,
        "s05_native_4k": 79, "s06_typography": 74, "s07_edit_lock": 72, "s08_relight_style": 81,
        "s09_multiref": 86, "s10_outro": 77,
    }

    for sid in scenes:
        dispatch[sid](sid)
        t0 = start[sid]
        if t0 > 0.45:
            add("fx", t0 - 0.44, cached("rswell", lambda: lowpass(reverse_swell(0.48), 9000)), 0.48)
            add("bell", t0 + 0.01, cached(("eb", entry_notes[sid]), lambda m=entry_notes[sid]: fm_bell(m, 1.9, idx=1.2, ratio=3.5)), 0.38, pan=0.18)
            tk = trans_sfx[sid]
            if tk == "slash":
                add_sfx(t0 - 0.08, cached("sfx_slash", lambda: whoosh(0.36, 0.88, 380.0, 5800.0, seed=11)), 0.76)
            elif tk == "iris":
                add_sfx(t0 - 0.04, cached("sfx_imp", impact), 0.78)
                add_sfx(t0 - 0.14, cached("sfx_irisw", lambda: whoosh(0.32, 0.72, 260.0, 4400.0, seed=19)), 0.56)
            elif tk == "shutter":
                add_sfx(t0, cached("sfx_ap", lambda: aperture(0.26, seed=7)), 0.78)
            elif tk == "whip":
                add_sfx(t0 - 0.08, cached("sfx_whip", lambda: whoosh(0.28, 0.92, 520.0, 6400.0, seed=23)), 0.78)
            elif tk == "glitch":
                add_sfx(t0, cached("sfx_gl", pixel_burst), 0.68)

    # ---- V4 Frame-Locked Signature Foley Hits in hits.wav (8-Scene Pure Showcase Cut!) ----

    # 1) s01_hook: clean musical pulse on b0 + gentle smooth reveal on b2 (no loud boom slam) + subtle b3/b4 cues
    add_sfx(b_time("s01_hook", 2, 0), cached("sfx_softw", lambda: whoosh(0.42, 0.65, 240.0, 3200.0, seed=17)), 0.28)
    add("bell", b_time("s01_hook", 2, 4), fm_bell(81, 1.6, idx=0.9, ratio=3.0), 0.28)
    add_sfx(b_time("s01_hook", 3, 2), cached("sfx_slash", lambda: whoosh(0.36, 0.88, 380.0, 5800.0, seed=11)), 0.34)
    add("bell", b_time("s01_hook", 3, 4), fm_bell(86, 1.8, idx=1.0, ratio=3.5), 0.32)
    add_sfx(b_time("s01_hook", 4, 4), cached("stmp2", lambda: stamp_thud(8)), 0.38)

    # 4) s04_photo_light (6 beats: b[1] F01 loupe, b[4] new 4-photo quad, b[5] fjord finale)
    add_sfx(b_time("s04_photo_light", 1, 8), cached("lping", lambda: sonar_ping(1560.0, echoes=1, gap=0.14)), 0.38, pan=0.15)
    add_sfx(b_time("s04_photo_light", 1, 20), cached("stmp", lambda: stamp_thud(3)), 0.56)

    # 5) s05_native_4k (6 beats: b[1] cathedral loupe, b[2] forest 3.5x loupe, b[4] 10-shot rapid art montage!)
    for bi in (1, 2):
        add_sfx(b_time("s05_native_4k", bi, 6), cached("lping", lambda: sonar_ping(1560.0, echoes=1, gap=0.14)), 0.38, pan=0.15)
    add_sfx(b_time("s05_native_4k", 2, 18), cached("stmp2", lambda: stamp_thud(8)), 0.64)
    # Subtle musical pulse hits across b[4] (no raspy shutter bursts)
    s5_b4_dur = max(90, b_dur("s05_native_4k", 4))
    s5_step = max(8, s5_b4_dur // 10)
    for idx in (0, 4, 8):
        th = b_time("s05_native_4k", 4, idx * s5_step)
        add("fx", th, cached("imp_s", impact), 0.30)

    # 6) s06_typography (10 beats: b[1] WAKE uP, b[3] smooth glide to DenseQuad, b[4] D01 loupe, b[5..7] A/B wipes, b[8] D02 loupe, b[9] trio!)
    add_sfx(b_time("s06_typography", 1, 6), cached("stmp", lambda: stamp_thud(3)), 0.66)
    add_sfx(b_time("s06_typography", 3, 2), cached("lwipe", lambda: whoosh(0.55, 0.72, 280.0, 4400.0, seed=31)), 0.34)
    for bi in (4, 8):
        add_sfx(b_time("s06_typography", bi, 8), cached("lping", lambda: sonar_ping(1560.0, echoes=1, gap=0.14)), 0.40, pan=0.15)
    for bi in (5, 6, 7):
        add_sfx(b_time("s06_typography", bi, 12), cached("lwipe", lambda: whoosh(0.55, 0.72, 280.0, 4400.0, seed=31)), 0.62)
        add_sfx(b_time("s06_typography", bi, 24), cached("stmp", lambda: stamp_thud(3)), 0.56)
    add_sfx(b_time("s06_typography", 9, 4), cached("stmp2", lambda: stamp_thud(8)), 0.66)

    # 7) s07_edit_lock (6 beats: b[1..5] 5 pixel-lock wipes incl. b[5] Guilin ink wash!)
    for bi in (1, 2, 3, 4, 5):
        add_sfx(b_time("s07_edit_lock", bi, 6), cached("lwipe", lambda: whoosh(0.55, 0.72, 280.0, 4400.0, seed=31)), 0.60)
    add_sfx(b_time("s07_edit_lock", 5, 22), cached("stmp2", lambda: stamp_thud(8)), 0.68)

    # 8) s08_relight_style (6 beats: b[1..5] 10 relight/restyle wipes + mid-b[5] second dual wipe!)
    for bi in (1, 2, 3, 4, 5):
        add_sfx(b_time("s08_relight_style", bi, 6), cached("lwipe", lambda: whoosh(0.55, 0.72, 280.0, 4400.0, seed=31)), 0.62)
    b5_half = int(b_dur("s08_relight_style", 5) * 0.50)
    add_sfx(b_time("s08_relight_style", 5, b5_half), cached("sfx_whip", lambda: whoosh(0.28, 0.92, 520.0, 6400.0, seed=23)), 0.68)

    # 9) s09_multiref (8 beats: b[1] m09, b[2] m13 +30f loupe, b[3] m03, b[4] 5-shot rapid cross, b[5] m26, b[6..7] 4-ref climax!)
    for bi in (1, 3, 5, 6):
        td = b_time("s09_multiref", bi, 16)
        add_sfx(td - 0.28, cached("f_sw", lambda: whoosh(0.30, 0.82, 320.0, 5200.0, seed=41)), 0.56)
        add_sfx(td, cached("sfx_imp", impact), 0.80)
        add("bell", td + 0.02, cached(("fbell", bi), lambda n=81 + bi: fm_bell(n, 1.6, idx=1.2, ratio=3.0)), 0.44)
    # b[2] m13 3.5x loupe cut at +28f
    add_sfx(b_time("s09_multiref", 2, 28), cached("lping", lambda: sonar_ping(1560.0, echoes=1, gap=0.14)), 0.42)
    add_sfx(b_time("s09_multiref", 2, 28), cached("sfx_gl", pixel_burst), 0.54)
    # b[4] 5-shot multi-ref subtle musical pulse (no raspy shutter bursts)
    s9_b4_dur = max(90, b_dur("s09_multiref", 4))
    s9_step = max(16, s9_b4_dur // 5)
    for idx in (0, 2, 4):
        th = b_time("s09_multiref", 4, idx * s9_step)
        add("fx", th, cached("imp_s", impact), 0.30)
    # b[7] 4->1 climax starburst slam!
    add_sfx(b_time("s09_multiref", 7, 4), cached("stmp2", lambda: stamp_thud(8)), 0.78)
    add_sfx(b_time("s09_multiref", 7, 4), cached("sfx_imp", impact), 0.74)

    # Mixdown BGM
    levels = {
        "keys": 0.74, "piano": 1.28, "pluck": 0.70, "bell": 0.52, "pad": 0.58,
        "bass": 0.48, "sub": 0.30, "kick": 0.66, "snare": 0.52, "clap": 0.46,
        "rim": 0.46, "hat": 0.34, "brush": 0.86, "fx": 0.44,
    }
    mix, buses = mixdown(
        song, bus, kicks, levels,
        duck={"keys": 0.24, "pluck": 0.24, "bass": 0.30, "pad": 0.30},
        echo={"bell": (beat * 0.75, 0.30)},
        ir=reverb_ir(2.2),
        drive=1.16,
        fade_out=2.6,
        out_gain=0.88,
    )
    mix = highpass(lowpass(mix, 13000, order=1), 40)
    peak = float(np.abs(mix).max())
    if peak > 0.0:
        mix *= 0.90 / peak

    export(OUT_DIR, song, mix, buses, ev)

    # Normalize & export hits.wav
    sfx_clean = highpass(lowpass(sfx_buf, 14000, order=1), 45)
    sp = float(np.abs(sfx_clean).max())
    if sp > 0.0:
        sfx_clean *= 0.88 / sp
    write_wav_stereo(OUT_DIR / "hits.wav", sfx_clean)

    rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)  # noqa: E731
    for name, (a, b) in sec.items():
        seg = mix[:, int(a * SR):int(b * SR)]
        print(f"{name:18s} {a:6.1f}-{b:6.1f}s  rms {rms(seg):6.1f} dBFS")
    print(f"wrote {OUT_DIR / 'music.wav'} + hits.wav ({length:.1f}s @ 128 BPM, bgm peak {20*np.log10(np.abs(mix).max()):.1f} dBFS)")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--init", action="store_true", help="Write 1s silent placeholders before initial --dry")
    args = ap.parse_args()
    if args.init:
        write_placeholders()
    else:
        build_all()
