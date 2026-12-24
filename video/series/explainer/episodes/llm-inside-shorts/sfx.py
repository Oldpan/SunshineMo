"""Accents for llm-inside-shorts. Sounds and placement: shared/stickersfx.py (run order is explained there).

  $PY sfx.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "shared"))
from stickersfx import run  # noqa: E402

EXTRA = [
    ("hook", 0, 2, 0, "tick1", -24), ("hook", 1, 1, 0, "wood_a", -23), ("hook", 4, 1, 4, "tick3", -24),
    ("next", 1, 1, 0, "tick1", -24), ("next", 1, 2, 8, "tick2", -24), ("next", 3, 1, 4, "wood_a", -22), ("next", 3, 3, 4, "wood_c", -24),
    ("sample", 4, 1, 2, "tick2", -24), ("sample", 4, 2, 2, "tick4", -24), ("next", 4, 0, 4, "tick3", -23), ("next", 4, 1, 20, "tick4", -23),
    ("sample", 0, 1, 2, "ding", -24), ("sample", 1, 1, 2, "wood_a", -23), ("sample", 1, 2, 2, "wood_b", -22), ("sample", 1, 2, 24, "ding", -22),
    ("sample", 2, 1, 6, "tick1", -23), ("sample", 3, 1, 12, "tick2", -24), ("sample", 3, 2, 12, "tick4", -24),
    ("train", 0, 2, 4, "thud", -22), ("train", 1, 1, 4, "wood_b", -23), ("train", 1, 4, 10, "ding", -23), ("train", 2, 0, 22, "thud", -21), ("train", 2, 3, 10, "tick3", -24),
    ("post", 0, 1, 4, "wood_b", -23), ("post", 2, 0, 12, "tick2", -24), ("post", 3, 1, 4, "ding", -23), ("post", 4, 1, 18, "thud", -22), ("post", 4, 2, 24, "ding", -23),
    ("attn", 1, 2, 4, "ding", -23), ("attn", 2, 1, 4, "wood_a", -23), ("attn", 2, 2, 4, "wood_b", -23), ("attn", 2, 3, 4, "wood_c", -23),
    ("attn", 3, 3, 8, "tick3", -23), ("attn", 4, 2, 2, "thud", -21), ("attn", 5, 2, 4, "thud", -19),
    ("serve", 0, 2, 2, "wood_b", -23), ("serve", 1, 1, 6, "tick1", -24), ("serve", 1, 1, 20, "tick2", -24), ("serve", 2, 1, 6, "tick3", -23),
    ("serve", 3, 0, 28, "tick1", -24), ("serve", 3, 0, 42, "tick2", -24), ("serve", 3, 0, 56, "tick3", -24), ("serve", 4, 1, 4, "ding", -23), ("serve", 5, 4, 4, "thud", -20),
    ("linear", 0, 1, 4, "wood_a", -23), ("linear", 1, 1, 4, "wood_c", -23), ("linear", 1, 3, 4, "tick3", -23),
    ("think", 1, 1, 4, "tick1", -24), ("think", 1, 1, 34, "tick2", -24), ("think", 2, 2, 4, "wood_a", -21), ("think", 2, 3, 52, "ding", -22),
    ("think", 3, 2, 14, "tick1", -24), ("think", 3, 2, 28, "tick3", -24), ("think", 4, 1, 32, "ding", -23), ("think", 4, 3, 8, "ding", -23),
    ("format", 0, 3, 2, "wood_a", -23), ("format", 1, 3, 14, "tick3", -23), ("format", 2, 2, 12, "thud", -20), ("format", 3, 2, 2, "tick2", -23), ("format", 4, 1, 2, "wood_a", -21),
    ("context", 1, 1, 2, "wood_a", -24), ("context", 1, 2, 2, "wood_b", -24), ("context", 2, 4, 4, "tick2", -23), ("context", 3, 1, 2, "ding", -23), ("context", 3, 2, 34, "thud", -19),
    ("rules", 0, 4, 2, "wood_a", -24), ("rules", 1, 1, 22, "thud", -21), ("rules", 2, 3, 18, "wood_a", -20), ("rules", 3, 2, 18, "thud", -21), ("rules", 4, 2, 6, "tick2", -23), ("rules", 4, 3, 10, "ding", -23), ("rules", 5, 1, 8, "tick3", -23),
    ("outro", 0, 2, 4, "tick1", -23), ("outro", 1, 1, 4, "tick2", -23), ("outro", 2, 1, 4, "tick3", -23), ("outro", 3, 2, 4, "ding", -23), ("outro", 5, 0, 6, "confetti", -22),
]

if __name__ == "__main__":
    run(HERE, EXTRA)
