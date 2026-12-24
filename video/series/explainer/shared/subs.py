"""Hand-cut subtitles. build_timeline.py cuts a line at every punctuation mark and packs the pieces greedily, so half a
clause can end up glued to the previous one. A beat in script.yaml may therefore spell its chunks out:

  - text: 它先读，后写。读，是把这些一次处理完。
    subs: 它先读，后写 | 读，是把这些/一次处理完      # "|" = next subtitle, "/" = line break

  python shared/subs.py <episode dir>
rewrites those beats in build/timeline.json and build/props.json. Run it after EVERY build_timeline.py (which cuts them
anew), and before sfx.py, because sounds and scenes are anchored to chunk numbers. Without it the automatic cut stays.
"""
import json
import re
import sys
from pathlib import Path

import yaml


def width(s: str) -> float:
    return sum(0.55 if ord(c) < 128 else 1.0 for c in s)


def bare(s: str) -> str:
    return re.sub(r"[\s，。；：、,.;:!?！？“”|/]", "", s)


def main(ep: Path) -> None:
    script = yaml.safe_load((ep / "script.yaml").read_text(encoding="utf8"))
    tl = json.loads((ep / "build" / "timeline.json").read_text(encoding="utf8"))
    n = 0
    for sc, out in zip(script["scenes"], tl["scenes"], strict=True):
        assert sc["id"] == out["id"]
        for i, (b, o) in enumerate(zip(sc["beats"], out["beats"], strict=True)):
            if not (isinstance(b, dict) and b.get("subs")):
                continue
            if bare(b["subs"]) != bare(b["text"]):
                sys.exit(f"{sc['id']}#{i}: subs do not match text\n  {b['text']}\n  {b['subs']}")
            chunks = [c.strip().replace("/", "\n") for c in b["subs"].split("|")]
            total, acc, subs = sum(width(c) for c in chunks), 0.0, []
            for c in chunks:
                share = width(c) / total
                subs.append({"text": c, "from": o["from"] + round(acc * o["duration"]), "duration": max(1, round(share * o["duration"]))})
                acc += share
            o["subs"] = subs
            n += 1
    (ep / "build" / "timeline.json").write_text(json.dumps(tl, ensure_ascii=False, indent=1), encoding="utf8")
    (ep / "build" / "props.json").write_text(json.dumps({"tl": tl}, ensure_ascii=False), encoding="utf8")
    print(f"[subs] {n} beats cut by hand")


if __name__ == "__main__":
    main(Path(sys.argv[1]).resolve())
