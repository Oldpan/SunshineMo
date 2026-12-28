"""Accents for agent-tools-shorts. Sounds and placement: shared/stickersfx.py (run order is explained there).

  $PY sfx.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "shared"))
from stickersfx import run  # noqa: E402

EXTRA = [
    ("hook", 0, 0, 20, "ding", -24), ("hook", 0, 1, 2, "tick3", -24), ("hook", 1, 1, 6, "tick1", -24), ("hook", 1, 2, 2, "tick2", -24), ("hook", 2, 1, 14, "thud", -21), ("hook", 3, 1, 2, "wood_b", -23), ("hook", 4, 1, 2, "wood_a", -23), ("hook", 4, 2, 2, "thud", -23),
    ("hook", 4, 3, 2, "tick1", -23), ("hook", 4, 3, 7, "tick2", -23), ("hook", 4, 3, 12, "tick3", -23), ("hook", 4, 3, 17, "tick4", -23), ("hook", 4, 3, 22, "ding", -23),
    ("format", 0, 2, 2, "tick1", -23), ("format", 0, 2, 20, "tick2", -23), ("format", 0, 3, 2, "wood_a", -23), ("format", 1, 1, 2, "ding", -23), ("format", 1, 2, 4, "wood_b", -23), ("format", 2, 2, 2, "tick3", -23), ("format", 2, 3, 6, "thud", -21), ("format", 2, 4, 2, "thud", -20), ("format", 2, 4, 28, "wood_c", -22),
    ("manual", 0, 1, 12, "wood_b", -23), ("manual", 0, 3, 2, "tick1", -23), ("manual", 0, 3, 18, "tick2", -23), ("manual", 0, 4, 2, "tick3", -23), ("manual", 2, 1, 4, "thud", -22), ("manual", 2, 2, 4, "tick1", -24), ("manual", 2, 2, 10, "tick2", -24), ("manual", 2, 3, 2, "wood_a", -22), ("manual", 2, 4, 6, "ding", -22), ("manual", 3, 0, 4, "wood_c", -23),
    ("check", 0, 1, 14, "tick1", -23), ("check", 0, 2, 14, "tick2", -23), ("check", 0, 3, 6, "ding", -22), ("check", 1, 1, 2, "tick3", -23), ("check", 1, 2, 2, "thud", -21), ("check", 2, 0, 14, "wood_a", -23), ("check", 2, 0, 28, "wood_b", -23), ("check", 2, 1, 2, "tick1", -23), ("check", 2, 2, 12, "ding", -22),
    ("check", 3, 1, 26, "ding", -23), ("check", 3, 2, 8, "tick4", -23), ("check", 3, 3, 2, "wood_c", -23), ("check", 4, 1, 6, "tick1", -23), ("check", 4, 3, 2, "wood_a", -23), ("check", 4, 4, 8, "thud", -20), ("check", 5, 0, 10, "ding", -23),
    ("loop", 0, 1, 4, "tick1", -24), ("loop", 0, 2, 4, "tick2", -24), ("loop", 0, 3, 4, "tick3", -24), ("loop", 0, 4, 2, "ding", -23), ("loop", 1, 1, 2, "tick1", -24), ("loop", 1, 1, 26, "tick2", -24), ("loop", 1, 2, 2, "tick3", -24), ("loop", 1, 3, 2, "thud", -23), ("loop", 1, 3, 24, "tick4", -23), ("loop", 2, 1, 10, "ding", -21),
    ("loop", 3, 0, 22, "wood_a", -22), ("loop", 3, 1, 2, "thud", -22), ("loop", 3, 3, 4, "thud", -21), ("loop", 4, 1, 4, "tick1", -24), ("loop", 4, 1, 28, "tick2", -24), ("loop", 4, 2, 2, "wood_a", -21), ("loop", 4, 3, 24, "wood_b", -21), ("loop", 4, 5, 14, "wood_c", -21), ("loop", 5, 0, 26, "ding", -21),
    ("learn", 0, 1, 2, "wood_a", -23), ("learn", 0, 2, 2, "wood_b", -23), ("learn", 0, 3, 2, "wood_c", -23), ("learn", 1, 1, 2, "tick1", -23), ("learn", 1, 2, 18, "tick3", -23), ("learn", 2, 1, 2, "tick2", -23), ("learn", 2, 2, 12, "ding", -22), ("learn", 2, 3, 18, "thud", -22), ("learn", 3, 1, 4, "tick1", -23), ("learn", 3, 2, 4, "wood_b", -23), ("learn", 3, 3, 10, "ding", -21),
    ("learn", 4, 0, 12, "tick1", -24), ("learn", 4, 0, 24, "tick2", -24), ("learn", 4, 1, 2, "wood_a", -23), ("learn", 4, 2, 2, "tick3", -23), ("learn", 4, 2, 10, "tick4", -23), ("learn", 4, 3, 18, "ding", -22),
    ("many", 0, 1, 2, "thud", -22), ("many", 0, 2, 4, "tick1", -24), ("many", 0, 3, 4, "tick2", -23), ("many", 0, 3, 12, "tick3", -23), ("many", 0, 3, 20, "tick4", -23), ("many", 0, 4, 12, "ding", -23), ("many", 1, 0, 14, "tick1", -23), ("many", 1, 1, 4, "wood_a", -23), ("many", 1, 1, 18, "wood_b", -23), ("many", 1, 2, 6, "thud", -21),
    ("many", 2, 0, 12, "tick1", -24), ("many", 2, 0, 36, "tick2", -24), ("many", 2, 1, 10, "tick3", -23), ("many", 2, 3, 6, "wood_a", -23), ("many", 2, 3, 11, "wood_b", -23), ("many", 2, 3, 16, "ding", -22),
    ("shell", 0, 2, 2, "tick1", -24), ("shell", 0, 3, 18, "wood_b", -22), ("shell", 1, 1, 10, "ding", -23), ("shell", 2, 2, 4, "tick2", -23), ("shell", 2, 3, 6, "tick3", -23), ("shell", 2, 4, 8, "wood_a", -23), ("shell", 2, 5, 8, "thud", -20), ("shell", 3, 0, 10, "tick1", -23), ("shell", 3, 0, 24, "ding", -23),
    ("frame", 0, 1, 8, "tick1", -24), ("frame", 0, 1, 14, "tick2", -24), ("frame", 0, 2, 4, "wood_a", -23), ("frame", 0, 2, 32, "wood_b", -23), ("frame", 0, 3, 2, "ding", -23), ("frame", 1, 1, 4, "thud", -21), ("frame", 1, 2, 16, "wood_c", -22),
    ("durable", 0, 1, 2, "tick1", -23), ("durable", 0, 1, 14, "tick2", -23), ("durable", 0, 2, 18, "wood_a", -22), ("durable", 0, 3, 14, "tick3", -23), ("durable", 0, 3, 38, "ding", -23), ("durable", 1, 1, 14, "tick1", -24), ("durable", 1, 1, 32, "tick2", -24), ("durable", 1, 1, 50, "ding", -23), ("durable", 1, 2, 10, "thud", -23), ("durable", 1, 3, 4, "wood_b", -22),
    ("durable", 2, 1, 18, "thud", -21), ("durable", 2, 2, 16, "thud", -21), ("durable", 2, 3, 30, "wood_a", -23), ("durable", 2, 4, 10, "tick1", -23), ("durable", 2, 5, 2, "ding", -22), ("durable", 3, 0, 28, "ding", -23), ("durable", 3, 1, 12, "wood_c", -23), ("durable", 3, 2, 4, "tick4", -22),
    ("test", 0, 1, 6, "tick1", -24), ("test", 0, 1, 14, "tick2", -24), ("test", 0, 1, 22, "thud", -23), ("test", 0, 2, 2, "wood_a", -22), ("test", 1, 1, 8, "tick3", -23), ("test", 1, 2, 2, "wood_b", -23), ("test", 1, 3, 8, "thud", -20), ("test", 2, 1, 4, "tick1", -23), ("test", 2, 2, 4, "tick2", -23), ("test", 2, 3, 4, "tick3", -23), ("test", 2, 4, 4, "tick4", -23),
    ("test", 3, 1, 8, "tick1", -23), ("test", 3, 2, 10, "tick2", -23), ("test", 3, 3, 4, "ding", -22),
    ("outro", 0, 1, 2, "tick1", -23), ("outro", 0, 2, 2, "tick2", -23), ("outro", 0, 2, 26, "tick3", -23), ("outro", 0, 3, 2, "tick4", -23), ("outro", 0, 4, 4, "ding", -22), ("outro", 1, 1, 12, "thud", -22), ("outro", 2, 1, 4, "tick1", -24), ("outro", 2, 2, 4, "wood_a", -23), ("outro", 2, 3, 4, "wood_b", -23), ("outro", 3, 1, 4, "wood_c", -23), ("outro", 3, 2, 4, "thud", -22), ("outro", 4, 0, 6, "confetti", -22),
]

if __name__ == "__main__":
    run(HERE, EXTRA)
