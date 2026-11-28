#!/usr/bin/env python3
"""Export curated, visually audited SenseNova-U1.6-Lite local-test assets (V2: 65+ zero-flaw outputs)
into scenes/figs/ as crisp progressive JPEGs (< 860 KB each for Git hygiene) and emit scenes/media.ts.
"""
import glob
import json
from pathlib import Path
from PIL import Image

EP = Path(__file__).resolve().parent
ZMT = EP.parents[5]  # .../work-station/zmt
FEISHU = ZMT / "local-tests" / "2026-11-23-SenseNova-U1.6-Lite-Feishu-20"
MINIMAX = ZMT / "local-tests" / "2026-11-23-SenseNova-U1.6-Lite-vs-MiniMax-H3-Image"
DENSE = ZMT / "local-tests" / "2026-11-23-SenseNova-U1.6-Lite-Dense-Text-AB"
FIGS = EP / "scenes" / "figs"
FIGS.mkdir(parents=True, exist_ok=True)


def find_ref(stem: str) -> Path:
    for sub in ("inputs/original", "inputs/web-10m", "inputs/normalized"):
        for ext in (".png", ".webp", ".jpg", ".jpeg"):
            p = MINIMAX / sub / f"{stem}{ext}"
            if p.exists():
                return p
        hits = sorted(glob.glob(str(MINIMAX / sub / f"{stem}*")))
        if hits:
            return Path(hits[0])
    raise FileNotFoundError(f"Reference image not found for {stem}")


# (export_key, source_path, max_side)
ASSETS = [
    # ---- Feishu-20 T2I & Posters (all visually verified 10/10) ----
    ("f01_window", FEISHU / "results/base/F01.jpg", 1920),
    ("f02_bubbles", FEISHU / "results/base/F02.jpg", 1920),
    ("f03_ccd", FEISHU / "results/base/F03.jpg", 1920),
    ("f04_clover", FEISHU / "results/base/F04.jpg", 1500),
    ("f05_cats", FEISHU / "results/base/F05.jpg", 1500),
    ("f06_duck", FEISHU / "results/base/F06.jpg", 1500),
    ("f07_trumpet", FEISHU / "results/base/F07.jpg", 1500),
    ("f08_wakeup", FEISHU / "results/base/F08.jpg", 1920),
    ("f17_guixu", FEISHU / "results/base/F17.jpg", 1920),
    ("f18_soda", FEISHU / "results/base/F18.jpg", 1920),
    ("f19_jalopy", FEISHU / "results/base/F19.jpg", 1920),

    # ---- Feishu-20 Single-Image Edits (pixel-locked before/after) ----
    ("f13_before", FEISHU / "results/base/F13.jpg", 1700),
    ("f13_after", FEISHU / "results/edit/F13.jpg", 1700),
    ("f14_before", FEISHU / "results/base/F14.jpg", 1600),
    ("f14_after", FEISHU / "results/edit/F14.jpg", 1600),
    ("f15_before", FEISHU / "results/base/F15.jpg", 1600),
    ("f15_after", FEISHU / "results/edit/F15.jpg", 1600),
    ("f16_before", FEISHU / "results/base/F16.jpg", 1700),
    ("f16_after", FEISHU / "results/edit/F16.jpg", 1700),

    # ---- NEW: Dense-Text-AB (11 visually audited 100% zero-typo infographics, OFF vs ON) ----
    ("d01_off", DENSE / "results/off/D01.jpg", 2048),
    ("d01_on", DENSE / "results/on/D01.jpg", 2048),
    ("d02_off", DENSE / "results/off/D02.jpg", 2048),
    ("d02_on", DENSE / "results/on/D02.jpg", 2048),
    ("d03_off", DENSE / "results/off/D03.jpg", 2048),
    ("d03_on", DENSE / "results/on/D03.jpg", 2048),
    ("d04_off", DENSE / "results/off/D04.jpg", 2048),
    ("d04_on", DENSE / "results/on/D04.jpg", 2048),
    ("d06_on", DENSE / "results/on/D06.jpg", 2048),
    ("d07_off", DENSE / "results/off/D07.jpg", 2048),
    ("d08_on", DENSE / "results/on/D08.jpg", 2048),

    # ---- vs-MiniMax Photography & Real-World T2I Gems ----
    ("t2i_005_lib", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_005.jpg", 1800),
    ("t2i_006_badminton", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_006.jpg", 1600),
    ("t2i_025_pool", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_025.jpg", 1600),
    ("t2i_027_tokyo", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_027.jpg", 1600),
    ("t2i_029_bund", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_029.jpg", 1600),
    ("t2i_054_fjord", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_054.jpg", 1600),

    # ---- vs-MiniMax Native 4K, Volumetric Light & Concept Art Gems ----
    ("t2i_022_cathedral", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_022.jpg", 2048),
    ("t2i_010_forest", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_010.jpg", 2048),
    ("t2i_062_aurora", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_062.jpg", 2048),
    ("t2i_053_iceland", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_053.jpg", 1800),
    ("t2i_052_souls", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_052.jpg", 2048),
    ("t2i_032_inazuma", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_032.jpg", 2048),
    ("t2i_002_cybercar", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_002.jpg", 1600),
    ("t2i_003_lijiang", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_003.jpg", 1600),
    ("t2i_031_windmill", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_031.jpg", 1600),
    ("t2i_033_blade", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_033.jpg", 1600),
    ("t2i_034_icefire", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_034.jpg", 1600),
    ("t2i_041_sunsetcar", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_041.jpg", 1600),
    ("t2i_043_coast", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_043.jpg", 1600),
    ("t2i_044_wild", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_044.jpg", 1600),
    ("t2i_046_dragon", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_046.jpg", 1600),
    ("t2i_047_valkyrie", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_047.jpg", 1600),
    ("t2i_048_treehouse", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_t2i_048.jpg", 1600),

    # ---- vs-MiniMax Single-Image Edit Pairs (11 pairs total!) ----
    ("e14_before", find_ref("r3_t2i_005"), 1600),
    ("e14_after", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_edit_14.jpg", 1600),
    ("e16_before", find_ref("r3_t2i_072"), 1600),
    ("e16_after", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_edit_16.jpg", 1600),
    ("e20_before", find_ref("r3_t2i_053"), 1600),
    ("e20_after", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_edit_20.jpg", 1600),
    ("e21_before", find_ref("r3_t2i_012"), 1600),
    ("e21_after", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_edit_21.jpg", 1600),
    ("e06_before", find_ref("r3_t2i_027"), 1600),
    ("e06_after", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_edit_06.jpg", 1600),
    ("e12_before", find_ref("r3_t2i_054"), 1600),
    ("e12_after", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_edit_12.jpg", 1600),
    ("e13_before", find_ref("r3_t2i_004"), 1600),
    ("e13_after", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_edit_13.jpg", 1600),
    ("e02_before", find_ref("r3_t2i_003"), 1600),
    ("e02_after", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_edit_02.jpg", 1600),
    ("e17_before", find_ref("r3_t2i_003"), 1600),
    ("e17_after", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_edit_17.jpg", 1600),
    ("e22_before", find_ref("r3_t2i_020"), 1600),
    ("e22_after", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_edit_22.jpg", 1600),
    ("e15_before", find_ref("r3_t2i_017"), 1600),
    ("e15_after", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_edit_15.jpg", 1600),

    # ---- vs-MiniMax 2-4 Ref Multi-Image Fusion Outputs (11 masterpieces!) ----
    ("m09_out", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_medit_09.jpg", 1800),
    ("m13_out", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_medit_13.jpg", 2048),
    ("m03_out", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_medit_03.jpg", 1800),
    ("m10_out", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_medit_10.jpg", 1600),
    ("m17_out", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_medit_17.jpg", 1600),
    ("m18_out", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_medit_18.jpg", 1600),
    ("m21_out", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_medit_21.jpg", 1600),
    ("m22_out", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_medit_22.jpg", 1600),
    ("m26_out", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_medit_26.jpg", 2048),
    ("m27_out", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_medit_27.jpg", 2048),
    ("m29_out", MINIMAX / "results/SenseNova-U1.6-Lite/r5cn_medit_29.jpg", 1600),

    # ---- Multi-Ref Input Thumbnails (crisp 800px thumbnails) ----
    ("ref_027_tokyo", find_ref("r3_t2i_027"), 800),
    ("ref_058_snow", find_ref("r3_t2i_058"), 800),
    ("ref_105_studio", find_ref("r3_t2i_105"), 800),
    ("ref_108_outfit", find_ref("r3_t2i_108"), 800),
    ("ref_102_umbrella", find_ref("r3_t2i_102"), 800),
    ("ref_090_hanfu", find_ref("r3_t2i_090"), 800),
    ("ref_103_yukata", find_ref("r3_t2i_103"), 800),
    ("ref_094_sakura", find_ref("r3_t2i_094"), 800),
    ("ref_071_banff", find_ref("r3_t2i_071"), 800),
    ("ref_052_souls", find_ref("r3_t2i_052"), 800),
    ("ref_021_rose", find_ref("r3_t2i_021"), 800),
    ("ref_011_lib", find_ref("r3_t2i_011"), 800),
    ("ref_089_camgirl", find_ref("r3_t2i_089"), 800),
    ("ref_055_swiss", find_ref("r3_t2i_055"), 800),
    ("ref_001_genshin", find_ref("r3_t2i_001"), 800),
]

MAX_BYTES = 850_000  # strictly under 1 MB Git pre-commit limit


def export_jpeg(src: Path, dst: Path, max_side: int) -> tuple[int, int, int]:
    im = Image.open(src).convert("RGB")
    w, h = im.size
    scale = min(1.0, max_side / max(w, h))
    if scale < 1.0:
        im = im.resize((int(round(w * scale)), int(round(h * scale))), Image.Resampling.LANCZOS)
    nw, nh = im.size
    for q in (91, 88, 84, 80, 76, 72):
        im.save(dst, "JPEG", quality=q, optimize=True, progressive=True)
        sz = dst.stat().st_size
        if sz <= MAX_BYTES:
            return nw, nh, sz
    im = im.resize((int(nw * 0.85), int(nh * 0.85)), Image.Resampling.LANCZOS)
    im.save(dst, "JPEG", quality=80, optimize=True, progressive=True)
    return im.size[0], im.size[1], dst.stat().st_size


meta = {}
total_bytes = 0
max_bytes = 0
for key, src, max_side in ASSETS:
    assert src.exists(), f"Missing source: {src}"
    dst = FIGS / f"{key}.jpg"
    nw, nh, sz = export_jpeg(src, dst, max_side)
    assert sz < 950_000, f"Too large: {dst} ({sz} bytes)"
    meta[key] = (nw, nh)
    total_bytes += sz
    max_bytes = max(max_bytes, sz)

lines = ["// Auto-generated by prepare_assets.py — V2 curated zero-flaw SenseNova-U1.6-Lite assets."]
for key, _, _ in ASSETS:
    lines.append(f"import {key} from './figs/{key}.jpg';")
lines.append("")
lines.append("export type MediaItem = {src: string; w: number; h: number};")
lines.append("export const MEDIA = {")
for key, _, _ in ASSETS:
    nw, nh = meta[key]
    lines.append(f"  {key}: {{src: {key}, w: {nw}, h: {nh}}},")
lines.append("} as const satisfies Record<string, MediaItem>;")

(EP / "scenes" / "media.ts").write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"Exported {len(ASSETS)} curated images -> {FIGS} (total {total_bytes/1e6:.1f} MB, max {max_bytes/1024:.1f} KB)")
