"""Accents for agent-proactive-shorts. Sounds and placement: shared/stickersfx.py (run order is explained there).

  $PY sfx.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "shared"))
from stickersfx import run  # noqa: E402

# scene → "beat.chunk+offset sound" (w1 w2 w3 = wood, t1 t2 t3 = tick, th = thud, di = ding)
MAP = {"w1": ("wood_a", -22), "w2": ("wood_b", -22), "w3": ("wood_c", -22), "t1": ("tick1", -23), "t2": ("tick2", -23), "t3": ("tick3", -23), "th": ("thud", -22), "di": ("ding", -21)}
CUES = {
    "hook": "0.0+2 th, 0.0+8 w1, 0.1+2 t1, 0.2+4 w2, 0.2+12 t2, 0.3+2 t1, 0.3+28 t2, 0.4+2 t3, 1.0+2 w1, 1.1+2 w2, 2.0+3 w1, 2.0+8 t1, 2.1+2 w2, 2.2+2 w1, 2.3+2 w2, 2.4+2 th",
    "code": "0.0+4 w1, 0.1+2 w2, 0.1+32 th, 0.2+2 w1, 0.2+20 w2, 0.3+2 th, 0.3+18 w3, 0.3+32 di, 1.0+4 w1, 1.1+2 w2, 1.2+2 th, 1.3+2 t1, 1.4+2 t2, 1.4+24 t3, 1.5+2 w1, 1.5+6 th, 1.6+2 w2, 1.6+36 di",
    "iface": "0.0+4 w1, 0.1+2 w2, 0.1+14 t1, 0.2+4 th, 1.0+2 w1, 1.1+2 w1, 1.2+2 w2, 1.3+2 w3, 1.4+2 di, 2.0+2 w1, 2.1+4 th, 2.2+2 w2, 2.3+2 t1, 3.0+2 w1, 3.1+2 w2, 3.2+2 th, 3.3+2 w1, 3.3+16 t1, 3.3+30 t2, 3.4+2 th",
    "thin": "0.0+3 w1, 0.1+2 w2, 0.2+2 di, 1.0+2 w1, 1.1+2 w2, 1.2+2 w3, 1.3+2 w1, 1.5+2 t1",
    "sweep": "0.0+2 w1, 0.1+2 w2, 0.1+16 w3, 0.1+30 t1, 0.2+2 w1, 0.3+2 w2, 0.4+2 th, 1.0+2 w1, 1.1+4 th, 1.2+2 w2, 1.3+4 t1, 1.3+20 di, 2.0+2 w1, 2.1+2 th",
    "wake": "0.0+4 w1, 0.1+2 w2, 0.2+2 w2, 0.2+20 w3, 0.3+2 di, 1.0+2 w1, 1.1+2 w1, 1.2+2 w2, 1.3+2 w3, 2.0+2 w1, 2.1+2 th, 2.2+8 t1, 2.2+34 t2, 2.3+4 t3, 2.3+22 t1, 2.3+40 t2, 3.0+2 w1, 3.1+2 w2, 3.2+2 di, 3.3+2 w3",
    "know": "0.0+4 w1, 0.0+18 t1, 0.1+2 w2, 0.2+2 w1, 0.2+26 w2, 0.3+2 t1, 0.3+12 t2, 1.0+2 w1, 1.1+2 t1, 1.1+16 w2, 1.2+2 th, 1.3+2 t2, 2.0+3 w1, 2.1+2 w2, 2.1+22 di, 3.0+4 w1, 3.0+12 w2, 3.1+2 th, 3.1+17 di",
    "speak": "0.0+4 w1, 0.1+2 w2, 0.2+2 w3, 0.3+2 w1, 0.4+2 th, 1.0+2 w1, 1.1+2 t1, 1.2+2 di, 1.3+2 th, 1.4+2 th, 1.5+2 w2, 1.5+14 t2, 2.0+3 w1, 2.0+36 t1, 2.1+2 w2, 2.2+2 di, 3.0+2 w1, 3.1+4 w2, 3.1+11 t1, 3.2+2 th, 3.2+16 w3",
    "two": "0.0+2 w1, 0.1+2 w2, 0.2+2 w1, 0.3+2 w2, 0.4+2 t1, 0.4+8 w3, 0.6+2 di",
    "learn": "0.0+3 w1, 0.1+2 w2, 0.2+2 t1, 0.3+2 w1, 0.3+16 t1, 0.4+2 w2, 0.4+16 t2, 0.5+2 w3, 0.5+16 t3, 1.0+2 w1, 1.2+2 w2, 1.2+14 t1, 1.3+2 th, 2.0+3 w1, 2.1+2 t1, 2.2+2 t2, 2.2+34 di, 3.0+2 w1, 3.1+4 th, 3.2+2 w2, 3.3+2 w1, 3.3+22 w3",
    "priv": "0.0+3 w1, 0.1+4 t1, 0.1+12 t2, 0.2+2 w2, 0.3+2 w1, 0.3+20 w2, 1.0+3 w1, 1.1+2 t1, 1.2+2 th, 2.0+2 w1, 2.1+2 t1, 2.2+2 th, 2.3+2 w3",
    "outro": "0.0+7 w1, 0.1+2 th, 0.2+2 t1, 0.3+2 di, 0.3+12 t1, 0.3+22 t2, 0.3+32 t3, 0.4+16 t1, 0.4+30 t2, 1.0+4 w1, 1.1+2 w2, 1.2+2 di",
    "all": "0.0+2 w1, 0.1+2 w1, 0.1+14 w2, 0.1+28 w3, 0.2+2 w1, 0.2+16 w2, 0.3+2 w1, 0.3+36 w2, 0.3+50 w3, 0.4+2 w1, 0.5+2 di, 1.0+2 w1, 1.1+2 th, 1.2+2 w1, 1.3+2 w2, 1.4+2 w3, 1.5+2 di, 2.0+3 th, 2.0+9 w1, 2.0+16 w2",
}
EXTRA = []
for scene, cues in CUES.items():
    for c in cues.split(", "):
        at, k = c.split(" ")
        beat, rest = at.split(".")
        chunk, off = rest.split("+")
        EXTRA.append((scene, int(beat), int(chunk), int(off), *MAP[k]))

if __name__ == "__main__":
    run(HERE, EXTRA)
