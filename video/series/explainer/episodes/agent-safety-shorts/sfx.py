"""Accents for agent-safety-shorts. Sounds and placement: shared/stickersfx.py (run order is explained there).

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
    "hook": "0.0+4 w1, 0.0+9 w2, 0.1+2 th, 0.2+2 t1, 1.0+2 w1, 1.0+10 t1, 1.1+2 w2, 1.2+2 t1, 1.3+2 t2, 1.4+2 t3, 2.0+2 w1, 2.1+2 w2, 2.2+2 t1, 2.2+16 t2, 2.3+2 th, 3.0+2 t1, 3.0+16 t2, 3.1+2 w1, 3.2+2 th",
    "map": "0.0+4 w1, 0.1+2 t1, 0.2+2 w2, 0.3+14 t2, 0.3+28 th, 1.1+2 w1, 1.2+2 w2, 1.3+2 w3, 1.4+2 w1, 1.5+2 t1, 1.6+4 di",
    "goal": "0.0+4 w1, 0.1+2 w2, 0.3+2 w1, 0.3+18 t1, 0.4+2 th, 1.1+2 w1, 1.2+2 w2, 1.3+2 th, 2.0+2 w1, 2.1+2 w2, 2.2+2 w3, 2.3+2 t1, 2.4+2 t2, 2.4+22 di",
    "over": "0.1+2 w1, 0.2+2 t1, 0.3+2 w2, 0.4+2 t1, 0.4+7 t2, 0.4+12 t3, 0.5+4 th, 1.0+2 w1, 1.0+15 th, 2.1+2 w1, 2.2+2 w2, 2.2+8 di, 2.3+2 w3, 2.4+4 th",
    "leak": "0.1+2 w1, 0.2+2 t1, 0.2+10 t2, 0.3+4 di, 1.0+2 w1, 1.1+2 w2, 1.2+2 th, 1.3+2 w3, 1.4+2 t1, 2.0+2 w1, 2.0+9 t1, 2.1+2 w2, 2.2+2 t1, 2.3+2 t2, 2.4+16 t3, 2.5+2 w1, 2.6+4 t1, 2.7+4 di",
    "claim": "0.1+2 w1, 0.1+14 t1, 0.2+4 th, 1.0+2 w1, 1.1+2 t1, 1.1+24 t2, 1.2+2 w2, 1.3+2 di",
    "inject": "0.0+4 w1, 0.1+2 w2, 0.1+14 th, 0.2+2 t1, 0.2+18 t2, 0.2+34 t3, 0.3+2 w1, 0.4+2 t1, 1.0+2 w1, 1.0+7 w2, 1.1+2 th, 2.0+2 w1, 2.0+10 t1, 2.1+2 t2, 2.2+2 t3, 2.3+2 th, 2.5+2 w1, 3.1+2 w1, 3.1+12 th, 3.2+2 w2, 3.2+18 t1",
    "adapt": "0.0+4 w1, 0.1+2 w2, 0.1+6 t1, 1.0+2 w1, 1.2+2 t1, 1.2+9 t2, 2.1+2 t1, 2.2+2 th, 2.3+2 w1, 3.1+2 w1, 3.2+2 w2, 3.2+14 di",
    "design": "0.0+4 w1, 0.1+2 w2, 0.2+2 t1, 0.2+16 t2, 0.3+5 w3, 0.4+2 w1, 0.4+13 th, 1.1+2 w1, 1.1+20 w2, 1.2+2 w3, 1.3+4 th, 1.4+2 w1, 2.1+2 w1, 2.2+2 w2, 2.3+2 t1, 2.4+7 di, 3.0+2 w1, 3.1+2 t1, 3.2+2 t2, 3.2+28 t3, 3.3+2 w2, 3.3+14 th, 3.4+2 di, 3.5+2 w3, 3.6+2 t1, 3.7+2 t2",
    "insider": "0.0+4 w1, 0.1+2 w2, 0.2+2 w1, 0.3+2 w2, 0.5+2 th, 0.6+2 w3, 1.0+2 w1, 1.1+2 t1, 1.1+7 t2, 1.1+12 t3, 1.2+2 th, 1.3+2 w2, 1.4+2 t1, 1.5+2 di",
    "swarm": "0.0+3 th, 0.1+2 w1, 0.2+2 w2, 0.3+2 w3, 0.4+2 w1, 0.4+12 t1, 1.0+2 w1, 1.1+2 w2, 1.2+2 t1, 1.2+11 t2, 1.2+20 t3, 1.4+2 w1, 1.5+2 w2, 2.0+2 w1, 2.1+2 th, 2.2+2 t1, 2.4+2 th, 3.0+2 w1, 3.1+2 w2, 3.2+2 th, 3.3+2 w1, 3.4+4 di",
    "watch": "0.0+4 w1, 0.1+2 w2, 0.1+12 t1, 0.2+2 t2, 0.2+12 t3, 0.3+2 w1, 0.4+2 th, 1.1+2 w1, 1.3+2 t1, 1.4+2 w2, 1.4+8 di, 1.5+2 w3, 1.6+2 th, 2.0+2 w1, 2.2+2 w2, 2.3+2 t1, 2.4+2 th, 2.4+13 th, 2.5+2 di",
    "you": "0.1+2 w1, 0.2+2 w2, 0.3+2 w3, 0.4+2 th, 0.5+2 w1, 0.5+12 di, 1.0+4 w1, 1.0+18 w2, 1.1+2 t1, 1.1+8 t2, 1.1+14 t3, 1.2+2 w1, 1.3+2 t1, 1.3+11 t2, 1.3+20 t3, 1.4+2 th, 2.1+2 w1, 2.2+2 w2, 2.3+2 th, 2.4+2 di",
    "outro": "0.0+4 w1, 0.1+2 w2, 0.2+2 th, 0.3+2 w1, 0.4+6 t1, 0.4+16 di, 1.0+2 w1, 1.0+10 w2, 1.0+18 w3, 1.1+2 th, 1.2+2 t1, 1.3+2 di",
}
EXTRA = []
for scene, cues in CUES.items():
    for c in cues.split(", "):
        at, k = c.split(" ")
        beat, rest = at.split(".")
        chunk, off = rest.split("+")
        EXTRA.append((scene, int(beat), int(chunk), int(off), *MAP[k]))

if __name__ == "__main__":
    run(HERE, EXTRA, hold=(("outro", 2),))  # the sign-off keeps the last screen
