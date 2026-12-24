"""Accents for rag-search-shorts. Sounds and placement: shared/stickersfx.py (run order is explained there).

  $PY sfx.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "shared"))
from stickersfx import run  # noqa: E402

EXTRA = [
    ("hook", 0, 2, 4, "tick3", -24), ("hook", 1, 2, 4, "tick1", -24), ("hook", 2, 1, 20, "thud", -23), ("hook", 3, 1, 2, "tick2", -23), ("hook", 3, 2, 2, "tick3", -23), ("hook", 3, 3, 6, "ding", -23), ("hook", 4, 1, 2, "wood_a", -22),
    ("why", 0, 1, 4, "wood_b", -23), ("why", 0, 2, 34, "thud", -22), ("why", 1, 3, 4, "ding", -23), ("why", 2, 1, 2, "wood_a", -23), ("why", 2, 2, 6, "ding", -23), ("why", 3, 1, 2, "tick3", -23), ("why", 3, 3, 4, "thud", -21), ("why", 4, 2, 2, "tick2", -23),
    ("map", 0, 2, 4, "wood_c", -23), ("map", 0, 3, 2, "wood_a", -23), ("map", 1, 1, 2, "tick1", -24), ("map", 1, 1, 24, "tick2", -24), ("map", 1, 4, 2, "ding", -24), ("map", 2, 2, 4, "tick3", -24), ("map", 2, 3, 4, "wood_b", -22), ("map", 2, 3, 26, "thud", -22),
    ("chunk", 0, 1, 8, "tick1", -24), ("chunk", 0, 2, 4, "wood_b", -23), ("chunk", 0, 3, 2, "tick4", -24), ("chunk", 2, 0, 22, "wood_a", -20), ("chunk", 2, 1, 2, "tick1", -23), ("chunk", 2, 1, 30, "tick2", -23), ("chunk", 3, 2, 4, "ding", -23), ("chunk", 3, 3, 4, "wood_c", -23),
    ("origin", 0, 3, 26, "tick1", -23), ("origin", 0, 3, 36, "tick2", -23), ("origin", 1, 2, 2, "wood_a", -22), ("origin", 1, 3, 22, "ding", -23), ("origin", 2, 2, 20, "thud", -22), ("origin", 3, 0, 6, "wood_b", -22), ("origin", 3, 1, 6, "ding", -22),
    ("vector", 0, 3, 4, "tick1", -24), ("vector", 0, 4, 4, "tick3", -24), ("vector", 1, 0, 14, "wood_a", -23), ("vector", 1, 1, 4, "ding", -23), ("vector", 2, 1, 4, "tick2", -23), ("vector", 2, 3, 4, "ding", -23), ("vector", 3, 2, 4, "wood_b", -22), ("vector", 3, 3, 4, "tick4", -23), ("vector", 4, 0, 10, "thud", -23),
    ("word", 0, 1, 2, "tick1", -24), ("word", 0, 3, 24, "thud", -21), ("word", 1, 1, 10, "tick2", -23), ("word", 1, 2, 18, "wood_a", -22), ("word", 1, 3, 12, "ding", -23), ("word", 1, 4, 2, "wood_c", -21), ("word", 2, 1, 14, "thud", -22),
    ("merge", 0, 1, 4, "tick1", -24), ("merge", 0, 2, 2, "tick4", -23), ("merge", 1, 0, 12, "wood_a", -23), ("merge", 1, 0, 20, "wood_b", -23), ("merge", 1, 1, 8, "tick2", -23), ("merge", 1, 1, 16, "tick1", -23), ("merge", 2, 1, 6, "ding", -22),
    ("rerank", 0, 2, 6, "tick1", -24), ("rerank", 1, 1, 14, "wood_a", -23), ("rerank", 1, 2, 2, "ding", -23), ("rerank", 1, 2, 12, "wood_c", -23), ("rerank", 2, 2, 40, "thud", -21), ("rerank", 2, 3, 38, "wood_c", -23), ("rerank", 2, 4, 4, "tick3", -22), ("rerank", 3, 1, 14, "wood_b", -23), ("rerank", 3, 2, 2, "tick2", -23),
    ("rerank", 4, 1, 2, "tick1", -23), ("rerank", 4, 1, 10, "tick2", -23), ("rerank", 4, 1, 18, "tick3", -23), ("rerank", 4, 2, 8, "ding", -22), ("rerank", 4, 3, 2, "wood_c", -20),
    ("tree", 1, 2, 2, "tick1", -24), ("tree", 1, 3, 12, "tick2", -24), ("tree", 1, 4, 10, "tick3", -23), ("tree", 2, 0, 8, "wood_a", -23), ("tree", 2, 1, 6, "ding", -23),
    ("agent", 0, 2, 2, "tick1", -24), ("agent", 0, 2, 30, "tick2", -24), ("agent", 0, 3, 2, "tick3", -24), ("agent", 1, 2, 10, "thud", -23), ("agent", 2, 1, 10, "ding", -24), ("agent", 2, 2, 8, "ding", -24), ("agent", 2, 3, 2, "wood_a", -21),
    ("agent", 3, 1, 4, "thud", -23), ("agent", 3, 2, 2, "tick3", -23), ("agent", 3, 4, 2, "wood_b", -23), ("agent", 3, 5, 2, "wood_c", -23), ("agent", 4, 2, 2, "ding", -23), ("agent", 4, 4, 4, "tick2", -23), ("agent", 4, 5, 6, "ding", -22),
    ("fail", 0, 2, 2, "tick1", -24), ("fail", 0, 2, 30, "tick2", -24), ("fail", 0, 2, 48, "tick3", -24), ("fail", 0, 3, 2, "wood_a", -23), ("fail", 1, 2, 4, "ding", -23), ("fail", 1, 3, 4, "thud", -20), ("fail", 1, 4, 4, "tick4", -23),
    ("fail", 2, 1, 38, "thud", -21), ("fail", 3, 2, 6, "tick1", -23), ("fail", 3, 2, 16, "tick2", -23), ("fail", 3, 2, 26, "tick3", -23), ("fail", 3, 3, 4, "thud", -19), ("fail", 4, 2, 4, "thud", -22), ("fail", 4, 4, 2, "ding", -23),
    ("outro", 0, 2, 2, "tick1", -23), ("outro", 0, 2, 22, "tick2", -23), ("outro", 0, 3, 2, "tick3", -23), ("outro", 0, 3, 38, "ding", -23), ("outro", 1, 2, 6, "wood_a", -23), ("outro", 1, 3, 6, "wood_b", -23),
    ("outro", 2, 3, 6, "thud", -22), ("outro", 2, 4, 16, "ding", -22), ("outro", 3, 3, 2, "wood_c", -23), ("outro", 4, 2, 4, "tick2", -23), ("outro", 5, 0, 6, "confetti", -22),
]

if __name__ == "__main__":
    run(HERE, EXTRA)
