#!/bin/bash
# Timeline + hand-cut subtitles + sounds, in the order they depend on each other. Run after synth.py (source env.sh first).
set -e
E=$(cd "$(dirname "$0")" && pwd); R=$(git -C "$E" rev-parse --show-toplevel)
PY=$R/third_party/article-to-video/.venv/bin/python; BT=$R/third_party/article-to-video/scripts/build_timeline.py; SH=$R/video/series/explainer/shared
$PY "$BT" "$E" | tail -1; $PY "$SH/subs.py" "$E"; $PY "$E/sfx.py" | tail -1; $PY "$BT" "$E" | tail -1; $PY "$SH/subs.py" "$E"
