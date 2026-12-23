"""Accents for agent-anatomy-shorts. Sounds and placement: shared/stickersfx.py (run order is explained there).

  $PY sfx.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "shared"))
from stickersfx import run  # noqa: E402

EXTRA = [
    ("hook", 1, 1, 2, "tick1", -24), ("hook", 1, 1, 18, "tick2", -24), ("hook", 2, 1, 30, "thud", -20),
    ("origin", 0, 1, 2, "wood_a", -23), ("origin", 0, 2, 2, "wood_b", -23), ("origin", 3, 2, 4, "ding", -23),
    ("anatomy", 4, 2, 4, "wood_a", -22), ("anatomy", 6, 0, 8, "tick1", -24), ("anatomy", 6, 0, 20, "tick3", -24),
    ("loop", 1, 1, 6, "tick2", -23), ("loop", 1, 2, 18, "tick4", -23), ("loop", 2, 1, 4, "thud", -20),
    ("why", 1, 2, 4, "wood_a", -22), ("why", 4, 2, 4, "thud", -21),
    ("remote", 3, 0, 54, "wood_a", -21), ("remote", 4, 2, 4, "wood_a", -21), ("remote", 7, 0, 36, "wood_b", -23), ("remote", 8, 0, 36, "ding", -22),
    ("errors", 1, 1, 4, "thud", -21), ("errors", 2, 1, 4, "ding", -23), ("errors", 5, 0, 12, "tick3", -23),
    ("reflect", 1, 1, 4, "wood_a", -21), ("reflect", 1, 2, 28, "ding", -23),
    ("memory", 3, 0, 10, "tick1", -24),
    ("kinds", 0, 1, 2, "wood_a", -23), ("kinds", 0, 1, 14, "wood_b", -23), ("kinds", 0, 1, 26, "wood_c", -23),
    ("lost", 1, 2, 22, "thud", -19), ("lost", 2, 1, 3, "wood_a", -20), ("lost", 3, 1, 6, "ding", -23),
    ("tools", 1, 2, 4, "tick3", -23),
    ("call", 3, 1, 12, "tick3", -23), ("call", 4, 2, 6, "ding", -23),
    ("workflow", 5, 2, 4, "thud", -20),
    ("hard", 1, 2, 16, "thud", -19), ("hard", 2, 0, 12, "wood_a", -23),
    ("trap", 0, 3, 6, "thud", -20), ("trap", 1, 2, 4, "wood_a", -21),
    ("layers", 3, 1, 4, "wood_b", -22),
    ("outro", 0, 2, 4, "tick2", -24), ("outro", 2, 0, 6, "confetti", -22),
]

if __name__ == "__main__":
    run(HERE, EXTRA)
