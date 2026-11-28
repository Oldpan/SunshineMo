"""Pre-mix raw TTS quality & stutter detector for narrated episodes.

Inspects individual unmixed speech WAVs (before BGM masks mid-word pauses from
stutter.py), ASR errors, speaking-rate outliers, and high-risk text patterns in
script.yaml / spoken text. Run with the article-to-video Python venv:

  third_party/article-to-video/.venv/bin/python video/tools/check_tts.py <episode-dir>
  third_party/article-to-video/.venv/bin/python video/tools/check_tts.py --wav clip.wav --spoken "..." [--cer 0.09]
"""
from __future__ import annotations

import argparse
import json
import re
import statistics
import sys
from dataclasses import dataclass
from pathlib import Path

import numpy as np
import soundfile as sf
import yaml

PUNCT = set("，。！？；：、,.;:!?—…")
UNIT_SPACE_RE = re.compile(
    r"([零一二三四五六七八九十百千万点])\s+([BMKGbmkg]{1,2})\s+([\u4e00-\u9fff])"
)
REPEATED_NUM_UNIT_RE = re.compile(
    r"(\d+(?:\.\d+)?[BMKGbmkg]{1,2}|[零一二三四五六七八九十百千万点]{2,}[BMKGbmkg]{1,2}).{1,12}\1"
)
PUNCT_IN_ACRONYM_RE = re.compile(r"[A-Za-z][、，,][A-Za-z]")
SPACED_ACRONYM_RE = re.compile(
    r"(?<![A-Za-z])(?:[A-Z]\s+[A-Z]|v\s+L)(?:\s+[A-Za-z0-9一二三四五六七八九])?(?![A-Za-z])"
)
QWEN_RISKY_READINGS = {
    "种子",
    "长裤",
    "重绘",
    "重排",
    "重洗",
    "处于",
    "要数",
    "将近",
    "同行",
    "背包",
    "主角",
    "还余",
    "还顺手",
    "还加测",
    "单图",
}


@dataclass
class Issue:
    severity: str  # "ERROR" | "WARN"
    code: str
    beat_id: str
    summary: str
    detail: str = ""
    wav: Path | None = None
    listen_needed: bool = False


def tokenize_spoken(spoken: str) -> list[tuple[float, str, bool]]:
    """Tokenize spoken text into (approx_char_weight, token, is_punct)."""
    tokens: list[tuple[float, str, bool]] = []
    i = 0
    n = len(spoken)
    while i < n:
        ch = spoken[i]
        if ch.isspace():
            i += 1
            continue
        if ch in PUNCT:
            tokens.append((0.0, ch, True))
            i += 1
        elif re.match(r"[A-Za-z0-9]", ch):
            j = i
            while j < n and re.match(r"[A-Za-z0-9\-']", spoken[j]):
                j += 1
            word = spoken[i:j]
            weight = 1.1 if len(word) == 1 else max(1.3, len(word) * 0.48)
            tokens.append((weight, word, False))
            i = j
        else:
            tokens.append((1.0, ch, False))
            i += 1
    return tokens


def punct_fractions(tokens: list[tuple[float, str, bool]]) -> tuple[list[float], float]:
    """Return normalized positions (0..1) of internal punctuation and total weight."""
    total_w = sum(t[0] for t in tokens)
    if total_w <= 0:
        return [], 0.0
    cum = 0.0
    fracs: list[float] = []
    for w, _tok, is_punct in tokens:
        if is_punct and 0 < cum < total_w:
            fracs.append(cum / total_w)
        cum += w
    return fracs, total_w


def context_at_frac(tokens: list[tuple[float, str, bool]], frac: float) -> str:
    """Build a short surrounding text snippet around a voiced-time fraction."""
    if not tokens:
        return "(no spoken text)"
    total_w = sum(t[0] for t in tokens)
    target = frac * total_w
    cum = 0.0
    split_idx = 0
    for idx, (w, _tok, _is_p) in enumerate(tokens):
        if cum >= target:
            split_idx = idx
            break
        cum += w
        split_idx = idx
    left = "".join(t[1] for t in tokens[max(0, split_idx - 6) : split_idx])
    right = "".join(t[1] for t in tokens[split_idx : min(len(tokens), split_idx + 6)])
    return f"{left} [GAP] {right}"


def scan_wav_gaps(wav_path: Path, spoken: str) -> tuple[float, list[tuple[float, float, float, str]], str | None]:
    """Return (duration, internal_gaps, empty_error) for a raw mono/stereo speech WAV."""
    try:
        y, sr = sf.read(str(wav_path), dtype="float32")
    except Exception as exc:
        return 0.0, [], f"failed to read WAV: {exc}"

    if y.ndim > 1:
        y = y.mean(axis=1)
    if sr <= 0 or len(y) == 0:
        return 0.0, [], "empty audio buffer"

    dur = len(y) / sr
    win = int(0.02 * sr)
    hop = int(0.01 * sr)
    if dur < 0.2 or len(y) < win or hop <= 0:
        return dur, [], f"clip too short/empty (dur={dur:.2f}s)"

    frames = np.lib.stride_tricks.sliding_window_view(y, win)[::hop]
    rms = np.sqrt(np.mean(frames ** 2, axis=1) + 1e-12)
    p98 = float(np.percentile(rms, 98))
    if p98 < 1e-4:
        return dur, [], f"nearly silent clip (p98_rms={p98:.2e})"

    db = 20.0 * np.log10(rms / (p98 + 1e-12))
    silent = db < -32.0

    raw_gaps: list[tuple[float, float, float]] = []
    i = 0
    n = len(silent)
    while i < n:
        if silent[i]:
            j = i
            while j < n and silent[j]:
                j += 1
            t0 = i * hop / sr
            t1 = (j * hop + win) / sr
            if t0 > 0.08 and t1 < dur - 0.08 and (t1 - t0) >= 0.22:
                raw_gaps.append((t0, t1, t1 - t0))
            i = j
        else:
            i += 1

    tokens = tokenize_spoken(spoken)
    pfracs, total_w = punct_fractions(tokens)
    total_gap = sum(g[2] for g in raw_gaps)
    voiced_total = max(dur - total_gap, 0.1)

    gaps: list[tuple[float, float, float, str]] = []
    gap_acc = 0.0
    for t0, _t1, gdur in raw_gaps:
        v_frac = (t0 - gap_acc) / voiced_total
        gap_acc += gdur
        dist = min((abs(v_frac - pf) * total_w for pf in pfracs), default=999.0)
        gaps.append((t0, gdur, dist, context_at_frac(tokens, v_frac)))
    return dur, gaps, None


def lint_text_patterns(beat_id: str, say: str, spoken: str, wav_path: Path | None) -> list[Issue]:
    """Static checks for spacing/repetition patterns that cause TTS pauses."""
    issues: list[Issue] = []
    candidates = [s for s in (say, spoken) if s]

    for s in candidates:
        m = UNIT_SPACE_RE.search(s)
        if m:
            issues.append(
                Issue(
                    severity="WARN",
                    code="MID_PHRASE_UNIT_SPACE",
                    beat_id=beat_id,
                    summary=f'space around unit in "{m.group(0)}" can trigger TTS mid-word pause',
                    detail='remove space (e.g. "二十七B") or spell out ("二十七亿") in say:/lexicon:',
                    wav=wav_path,
                )
            )
            break

    for s in candidates:
        compact = re.sub(r"\s+", "", s)
        m = REPEATED_NUM_UNIT_RE.search(compact)
        if m:
            issues.append(
                Issue(
                    severity="WARN",
                    code="REPEATED_NUM_UNIT",
                    beat_id=beat_id,
                    summary=f'close repeated numeric token "{m.group(1)}" in "{m.group(0)}" increases stutter risk',
                    detail="rephrase to avoid repeating the exact numeric abbreviation within the same clause",
                    wav=wav_path,
                )
            )
            break

    for s in candidates:
        m = PUNCT_IN_ACRONYM_RE.search(s)
        if m:
            issues.append(
                Issue(
                    severity="ERROR",
                    code="PUNCT_IN_ACRONYM",
                    beat_id=beat_id,
                    summary=f'punctuation inside acronym "{m.group(0)}" splits letter prosody',
                    detail="write compact acronym (e.g. 'DGX Spark') in say:/lexicon: instead of inserting pauses",
                    wav=wav_path,
                    listen_needed=True,
                )
            )
            break

    for s in candidates:
        m = SPACED_ACRONYM_RE.search(s)
        if m:
            issues.append(
                Issue(
                    severity="WARN",
                    code="SPACED_ACRONYM",
                    beat_id=beat_id,
                    summary=f'spaced acronym "{m.group(0)}" risks artificial letter-by-letter pauses',
                    detail="use compact token (e.g. 'DGX Spark', 'FP8', 'GTA') and verify by ear",
                    wav=wav_path,
                    listen_needed=True,
                )
            )
            break

    return issues


def audit_beat(
    beat_id: str,
    wav_path: Path | None,
    spoken: str,
    say: str = "",
    text: str = "",
    asr: str = "",
    cer: float | None = None,
    cps: float | None = None,
    median_cps: float | None = None,
) -> list[Issue]:
    """Run all 4 TTS checks on a single beat."""
    issues: list[Issue] = []
    issues.extend(lint_text_patterns(beat_id, say, spoken, wav_path))

    if wav_path is None or not wav_path.is_file():
        issues.append(
            Issue(
                severity="ERROR",
                code="MISSING_WAV",
                beat_id=beat_id,
                summary=f"missing raw WAV: {wav_path}",
            )
        )
        return issues

    dur, gaps, empty_err = scan_wav_gaps(wav_path, spoken)
    if empty_err:
        issues.append(
            Issue(
                severity="ERROR",
                code="EMPTY_WAV",
                beat_id=beat_id,
                summary=empty_err,
                wav=wav_path,
                listen_needed=True,
            )
        )
        return issues

    for t0, gdur, dist, ctx in gaps:
        if gdur >= 0.75:
            issues.append(
                Issue(
                    severity="ERROR",
                    code="LONG_INTERNAL_SILENCE",
                    beat_id=beat_id,
                    summary=f"internal silence {gdur:.2f}s at t={t0:.2f}s (dist={dist:.1f}u) | {ctx}",
                    wav=wav_path,
                    listen_needed=True,
                )
            )
        elif dist >= 3.0 and gdur >= 0.45:
            issues.append(
                Issue(
                    severity="ERROR",
                    code="MID_CLAUSE_STUTTER",
                    beat_id=beat_id,
                    summary=f"mid-clause stutter pause {gdur:.2f}s at t={t0:.2f}s (dist={dist:.1f}u) | {ctx}",
                    wav=wav_path,
                    listen_needed=True,
                )
            )
        elif dist >= 2.5 and gdur >= 0.28:
            issues.append(
                Issue(
                    severity="WARN",
                    code="MID_CLAUSE_PAUSE",
                    beat_id=beat_id,
                    summary=f"notable mid-clause pause {gdur:.2f}s at t={t0:.2f}s (dist={dist:.1f}u) | {ctx}",
                    wav=wav_path,
                    listen_needed=True,
                )
            )

    if cer is not None and cer > 0.05:
        issues.append(
            Issue(
                severity="WARN",
                code="HIGH_CER",
                beat_id=beat_id,
                summary=f"ASR cer={cer:.3f} (> 0.050)",
                detail=f'text="{text or spoken}"  asr="{asr}"',
                wav=wav_path,
                listen_needed=True,
            )
        )

    eff_cps = cps
    if eff_cps is None and spoken and dur > 0:
        unit_chars = len(re.sub(r"[\s" + re.escape("".join(PUNCT)) + r"]+", "", spoken))
        eff_cps = unit_chars / max(dur, 0.1)

    if eff_cps is not None:
        if eff_cps < 3.5 or eff_cps > 9.0:
            issues.append(
                Issue(
                    severity="ERROR",
                    code="EXTREME_CPS",
                    beat_id=beat_id,
                    summary=f"implausible speaking rate cps={eff_cps:.2f} (expected 3.5..9.0, dur={dur:.2f}s)",
                    wav=wav_path,
                    listen_needed=True,
                )
            )
        elif eff_cps < 4.5 or (median_cps is not None and eff_cps < median_cps - 1.3):
            extra = f", median={median_cps:.2f}" if median_cps is not None else ""
            issues.append(
                Issue(
                    severity="WARN",
                    code="SLOW_CPS",
                    beat_id=beat_id,
                    summary=f"slow delivery outlier cps={eff_cps:.2f}{extra} (dur={dur:.2f}s)",
                    wav=wav_path,
                    listen_needed=True,
                )
            )

    return issues


def load_episode_say_map(ep: Path) -> tuple[str | None, dict[tuple[str, int], str]]:
    """Read voice name and (scene_id, beat_idx) -> say map from script.yaml."""
    script_path = ep / "script.yaml"
    if not script_path.is_file():
        return None, {}
    script = yaml.safe_load(script_path.read_text(encoding="utf-8")) or {}
    voice = (script.get("meta") or {}).get("voice")
    say_map: dict[tuple[str, int], str] = {}
    for sc in script.get("scenes") or []:
        sid = sc.get("id", "")
        for bi, b in enumerate(sc.get("beats") or []):
            if isinstance(b, str):
                say_map[(sid, bi)] = b
            elif isinstance(b, dict):
                say_map[(sid, bi)] = b.get("say", b.get("text", ""))
    return voice, say_map


def lint_script_config(ep: Path, voice_name: str) -> list[Issue]:
    """Check script.yaml readings/lexicon for settings that split phrases in neural TTS."""
    script_path = ep / "script.yaml"
    if not script_path.is_file():
        return []
    script = yaml.safe_load(script_path.read_text(encoding="utf-8")) or {}
    issues: list[Issue] = []

    readings = script.get("readings") or {}
    if isinstance(readings, dict) and voice_name.startswith("qwen") and len(readings) > 0:
        keys = [str(k) for k in readings.keys()]
        risky_hits = [k for k in keys if k in QWEN_RISKY_READINGS]
        if len(readings) > 3 or risky_hits:
            issues.append(
                Issue(
                    severity="WARN",
                    code="QWEN_READINGS_RISK",
                    beat_id="script.yaml",
                    summary=f"{len(readings)} readings override(s) on {voice_name}: {', '.join(keys)}",
                    detail=(
                        "qwen-* models resolve polyphones from context; unnecessary homophone swaps "
                        "(e.g. 肿子/常裤/虫绘) break lexical prosody and split phrases"
                    ),
                )
            )

    lexicon = script.get("lexicon") or {}
    if isinstance(lexicon, dict):
        for k, v in lexicon.items():
            val = str(v)
            m = SPACED_ACRONYM_RE.search(val)
            if m:
                issues.append(
                    Issue(
                        severity="WARN",
                        code="SPACED_LEXICON_VALUE",
                        beat_id="script.yaml",
                        summary=f'lexicon "{k}": "{val}" contains spaced acronym "{m.group(0)}"',
                        detail="spaced letters can induce choppy letter-by-letter pauses in neural TTS",
                    )
                )

    return issues


def resolve_beats_file(ep: Path, voice_arg: str | None, script_voice: str | None) -> Path:
    """Resolve build/beats.<voice>.json, falling back to newest if needed."""
    build_dir = ep / "build"
    preferred_voice = voice_arg or script_voice or "qwen-longanhuan"
    candidate = build_dir / f"beats.{preferred_voice}.json"
    if candidate.is_file():
        return candidate
    if not voice_arg:
        all_beats = sorted(build_dir.glob("beats.*.json"), key=lambda p: p.stat().st_mtime, reverse=True)
        if all_beats:
            return all_beats[0]
    sys.exit(f"check_tts: missing beats file {candidate} (run synth.py first)")


def resolve_wav_path(ep: Path, voice_name: str, raw_wav: str) -> Path:
    """Resolve beat WAV path, falling back to episode local cache when moved across machines."""
    p = Path(raw_wav)
    if p.is_file():
        return p
    local = ep / "build" / "tts" / voice_name / p.name
    return local if local.is_file() else p


def format_report(issues: list[Issue], checked: int, median_cps: float | None) -> str:
    lines: list[str] = []
    for iss in issues:
        lines.append(f"[{iss.severity}] {iss.beat_id} ({iss.code}): {iss.summary}")
        if iss.detail:
            lines.append(f"       {iss.detail}")
        if iss.wav and iss.listen_needed:
            lines.append(f"       wav: {iss.wav}")

    if any(iss.listen_needed for iss in issues):
        lines.append(
            "ACTION: listen to each flagged raw WAV directly via read_file before rendering/delivery"
            " — never dismiss ASR/pause flags from text alone."
        )

    errs = sum(1 for i in issues if i.severity == "ERROR")
    warns = sum(1 for i in issues if i.severity == "WARN")
    med_str = f" (median cps={median_cps:.2f})" if median_cps is not None else ""
    lines.append(f"check_tts: {checked} beat(s) checked, {errs} error(s), {warns} warning(s){med_str}")
    return "\n".join(lines)


def main() -> int:
    ap = argparse.ArgumentParser(description="Scan raw TTS clips and scripts for stutters, pauses, and slurs.")
    ap.add_argument("episode", nargs="?", help="Episode directory containing script.yaml and build/beats.*.json")
    ap.add_argument("--voice", help="Voice name matching build/beats.<voice>.json")
    ap.add_argument("--wav", help="Single-clip mode: raw WAV file to inspect")
    ap.add_argument("--spoken", default="", help="Single-clip mode: normalized spoken string")
    ap.add_argument("--cer", type=float, default=None, help="Single-clip mode: ASR CER value")
    ap.add_argument("--strict", action="store_true", help="Exit 1 on warnings as well as errors")
    ap.add_argument("--warn-only", action="store_true", help="Always exit 0")
    args = ap.parse_args()

    issues: list[Issue] = []
    checked = 0
    median_cps: float | None = None

    if args.wav:
        wav_path = Path(args.wav).resolve()
        issues = audit_beat(
            beat_id=wav_path.name,
            wav_path=wav_path,
            spoken=args.spoken,
            say=args.spoken,
            text=args.spoken,
            cer=args.cer,
        )
        checked = 1
    elif args.episode:
        ep = Path(args.episode).resolve()
        script_voice, say_map = load_episode_say_map(ep)
        beats_file = resolve_beats_file(ep, args.voice, script_voice)
        data = json.loads(beats_file.read_text(encoding="utf-8"))
        voice_name = data.get("voice") or script_voice or "qwen-longanhuan"
        issues.extend(lint_script_config(ep, voice_name))
        beats = data.get("beats") or []
        cps_vals = [float(b["cps"]) for b in beats if b.get("cps") is not None]
        if len(cps_vals) >= 5:
            median_cps = statistics.median(cps_vals)
        for b in beats:
            sid = b.get("scene", "?")
            bi = int(b.get("beat", 0))
            beat_id = f"{sid}#{bi}"
            wav_path = resolve_wav_path(ep, voice_name, b.get("wav", ""))
            issues.extend(
                audit_beat(
                    beat_id=beat_id,
                    wav_path=wav_path,
                    spoken=b.get("spoken", ""),
                    say=say_map.get((sid, bi), ""),
                    text=b.get("text", ""),
                    asr=b.get("asr", ""),
                    cer=b.get("cer"),
                    cps=b.get("cps"),
                    median_cps=median_cps,
                )
            )
            checked += 1
    else:
        ap.error("provide either an episode directory or --wav <path>")

    print(format_report(issues, checked, median_cps))
    if args.warn_only:
        return 0
    errs = sum(1 for i in issues if i.severity == "ERROR")
    warns = sum(1 for i in issues if i.severity == "WARN")
    if errs > 0 or (args.strict and warns > 0):
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
