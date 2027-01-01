"""Accents for agent-data-shorts. Sounds and placement: shared/stickersfx.py (run order is explained there).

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
    "hook": "0.1+2 w1, 0.2+2 di, 0.2+16 th, 1.1+2 t1, 1.2+2 w1, 1.3+2 w2, 1.4+2 th, 2.1+2 w1, 2.2+2 t1, 2.3+2 t2, 2.4+8 th, 3.1+2 w1, 3.1+14 w2, 3.2+2 di, 3.2+24 w3, 3.4+2 t1, 3.4+17 t2, 3.4+32 t3, 3.5+2 w1",
    "two": "0.2+2 w1, 0.2+18 w2, 0.3+2 w3, 0.3+16 t1, 0.4+2 di, 1.1+2 w1, 1.1+18 w2, 1.2+2 w3, 1.3+8 t1, 1.3+21 t2, 1.3+34 di, 2.1+4 t1, 2.1+11 t2, 2.1+18 t3, 2.2+7 di, 3.1+2 w1, 3.1+12 w2, 3.2+2 th, 3.3+2 t1, 3.4+2 w1",
    "dig": "0.1+2 w1, 0.2+2 t1, 0.3+2 di, 0.3+16 th, 1.1+2 w1, 1.2+2 w2, 1.2+18 w3, 1.3+8 di, 1.4+2 t1, 1.5+2 t2, 1.5+22 di, 2.1+2 w1, 2.2+2 w2, 2.3+2 di",
    "make": "0.1+2 t1, 0.2+2 th, 0.3+2 t2, 0.3+8 t3, 0.4+2 di, 0.5+2 w1, 1.0+6 t1, 1.0+26 di, 1.1+2 w1, 2.1+2 w1, 2.1+16 w2, 2.2+2 t1, 2.3+2 th",
    "check": "0.1+2 w1, 0.2+2 di, 1.1+2 w1, 1.2+2 w2, 1.3+2 w3, 2.1+2 w1, 2.2+2 th, 2.3+2 w2, 2.4+2 di, 3.1+4 t1, 3.1+12 t2, 3.2+4 t1, 3.2+12 t2, 3.2+20 t3, 3.2+28 t1, 3.3+2 th, 4.1+2 w1, 4.2+2 w2",
    "level": "0.2+2 t1, 0.2+16 th, 0.3+2 t2, 0.3+16 th, 0.4+2 t3, 0.4+16 di, 1.2+2 w1, 1.3+2 t1, 1.3+20 w2, 1.4+2 w3, 1.5+2 t2, 1.6+2 th, 2.0+2 t1, 2.0+9 t2, 2.0+16 t3, 2.1+2 w1, 2.2+2 th, 2.3+2 w2, 3.1+8 di, 3.1+18 th, 3.2+2 w1, 3.3+2 t1, 3.4+2 w1, 3.4+9 w2, 3.4+16 w3",
    "audit": "0.1+2 w1, 1.1+2 t1, 1.2+2 w1, 1.3+2 th, 2.1+4 w1, 2.2+4 th, 3.1+2 t1, 3.2+2 w1, 3.3+2 t2, 3.4+2 di, 3.5+2 w2, 3.6+2 t1, 3.6+28 di, 4.1+2 w1, 4.2+2 th, 4.3+2 w2, 4.4+2 w3, 4.5+2 t1, 5.1+2 t1, 5.2+2 w1, 5.3+2 w2, 5.4+2 di",
    "fail": "0.1+2 w1, 0.2+2 t1, 0.2+8 t2, 0.3+2 th, 1.1+2 th, 1.2+2 di, 2.0+7 w1, 2.1+6 t1, 2.1+14 di, 3.1+2 th, 3.2+2 di, 3.3+2 w1, 3.4+2 w2",
    "few": "0.1+2 w1, 0.1+14 w2, 1.1+2 t1, 1.2+2 w1, 1.3+2 w2, 1.5+2 t2, 1.6+4 di, 2.0+2 w1, 2.1+2 th, 3.1+2 t1, 3.1+10 t2, 3.1+18 t3, 3.2+4 w1, 3.4+2 di, 3.6+2 w2",
    "both": "0.1+2 w1, 0.2+2 w2, 0.4+2 t1, 0.4+16 t2, 0.5+2 w3, 0.7+4 di, 1.1+2 w1, 1.2+2 th, 1.4+2 di, 1.5+2 t1, 2.2+2 th, 2.2+10 w1, 3.1+2 w1, 3.2+2 t1, 3.3+2 di, 3.4+2 th, 3.5+2 w2, 4.1+2 w1, 4.2+2 t1, 4.3+2 w2, 4.4+2 th",
    "outro": "0.1+2 w1, 0.2+2 w2, 0.3+2 di, 1.1+2 t1, 1.1+20 t2, 1.2+2 t3, 1.3+2 w1, 1.4+2 di, 2.1+2 w1, 2.2+2 di",
}
EXTRA = []
for scene, cues in CUES.items():
    for c in cues.split(", "):
        at, k = c.split(" ")
        beat, rest = at.split(".")
        chunk, off = rest.split("+")
        EXTRA.append((scene, int(beat), int(chunk), int(off), *MAP[k]))

if __name__ == "__main__":
    run(HERE, EXTRA, hold=(("outro", 3),))  # the sign-off keeps the last screen
