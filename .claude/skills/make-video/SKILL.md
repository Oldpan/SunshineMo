---
name: make-video
description: Start here for any video in this repo — explainer with narration, vibe short, mini-drama, MV, or a new style. Picks the engine and series, then drives the episode through ./sm (new, build, verify, publish to Google Drive).
---

# Make a video

Everything goes through `./sm` at the repo root (`./sm --help`). Each episode is
`video/series/<series>/episodes/<slug>/` with a `video.yaml` that names its engine, style and what to deliver.

## 1. Set up

```bash
source env.sh      # picks the cloud or mac profile; cloud: cloud TTS/ASR through the proxy
./sm doctor        # what this machine can run; fix any [--] line it names
```

In a cloud session the SessionStart hook (`scripts/session_start.sh`) has already installed both engines and fetched
the style skills. `third_party/article-to-video` is a private submodule: the session needs that repo added.

## 2. Pick the engine and series

| The ask | Series | Engine | Then read |
|---|---|---|---|
| Explain an article, paper, blog or release; Chinese narration | `explainer` | narrated (article-to-video) | `video/series/explainer/README.md`, then `third_party/article-to-video/SKILL.md` and `LESSONS.md` |
| Vibe short, mini-drama, beat-synced MV; no voice, 60fps | an existing series, or a new one | code (`video/core`) | `.claude/skills/code-video/SKILL.md`, then the series README |
| A look neither engine has yet | either of the above | either | `.claude/skills/README.md` (third-party style skills) |

`./sm list` shows every episode. Which look? `docs/styles.md` lists every style we have (series, 讲透 kits, per-scene interludes, third-party skills) and the order to choose in; the user picks the look, never choose it alone. **Always show visual previews when aligning on style — never present a text-only style table**: run `./sm build <slug> --dry` and render actual preview stills (`cd third_party/article-to-video/renderer && node stills.mjs <ep> <out-dir> <scene:beat> ...`) so the user can see each candidate style drawn out before full TTS and rendering.

## 3. Make it

```bash
./sm new <slug> --series <series> --title "标题" [--source URL]
./sm build <slug> --dry        # narrated: timeline from text length, no TTS
./sm build <slug> --preview    # narrated: half-size render; code: a few stills
./sm build <slug>              # full render + covers (runs check_tts right after synth)
./sm verify <slug>             # check_tts + check_beats + verify_video + stutter
```

Anything after `--` goes to the engine (`./sm build <slug> -- --range 56 64` for a code preview clip).

### Narrated TTS quality gate (`check_tts.py` + direct listening)

- **Clean `say:` / `lexicon:` phrasing**: keep `text:` clean for subtitles and write speech-safe `say:` when needed. Never put spaces around unit letters inside a Chinese phrase (write `二十七B` or `二十七亿`, never `二十七 B 稠密`), and avoid repeating the same numeric abbreviation within one clause (`27B 稠密的千问 27B`) — both cause Qwen TTS mid-word pauses.
- **Pre-mix raw WAV acoustic scan**: `video/tools/stutter.py` checks the final mixed MP4, where continuous BGM masks speech pauses. `video/tools/check_tts.py` runs automatically right after `synth.py` in `./sm build` and inside `./sm verify` to scan **unmixed raw speech WAVs** (`build/beats.<voice>.json`) for mid-clause pauses (`>= 0.36s` away from punctuation), extreme silences (`>= 0.75s`), slow `cps` outliers, and `cer > 0.05`.
- **Mandatory direct audio listening**: never dismiss a `HIGH_CER` (`cer > 0.05` / `<-- CHECK`), `MID_CLAUSE_PAUSE`, or `SLOW_CPS` flag by reading the ASR text alone (e.g. assuming `B→币` or `省约→型约` is benign). Call `read_file` directly on the flagged `.wav` to listen with your own ears. After redoing any beat, listen directly to **both** the new raw `.wav` and the corresponding segment extracted from the final mixed MP4.

## 4. Deliver

- Write the publishing copy following the user's Notion **「写新闻短贴」** (`https://app.notion.com/p/3f81081a28be816994c6d264927b0887`) and **「中文去 AI 味与文案润色」** (`https://app.notion.com/p/40b1081a28be815aae15e1d2a1ac14e3`) guidelines (no forced 100–200 char cap):
  - First line `# 标题` (one core hook, no exclamation marks or clickbait question marks), blank line, then the introduction body.
  - Default target **900–999 visible characters** (excluding `# 标题`, Markdown `**`/`\`` markers, and whitespace — fits within 1,000-char platform limits): lead paragraph answering the title with key caveats right beside core numbers, 3–5 result-oriented standalone bold `**【...】**` headers, short plain paragraphs covering mechanisms, comparisons (both wins and losses/conditions), and local deploy boundaries shown in the video.
  - No `#`/`##` headings in the body, bullet lists, blockquotes, exclamation marks, semicolons, summary clichés, alternative titles, reference links, or hashtags. Narrated episodes keep it in `source/video.md` (`sm new` delivers it as `介绍和文案.md`); code episodes write `介绍和文案.md` in the episode. `sm publish` checks non-empty title, minimum non-empty body (`>= 50` chars), and absence of `#` / `>` / list prefixes (without a 100–200 char cap).
- `./sm publish <slug>` delivers every file in `deliver.files`, depending on where it runs (`SM_PROFILE` from `env.sh`):
  - cloud: uploads to Drive `deliver.drive` (default `video_from_opus/<标题>/`), checks each size, writes the folder
    link and file ids back into `video.yaml`, and in a cloud thread also copies them to `/mnt/project-files/<标题>/`.
    Commit `video.yaml`.
  - Mac: copies them to the iCloud video library `$SM_ICLOUD_VIDEO/<deliver.drive 的最后一级>/` (default
    `~/Library/Mobile Documents/com~apple~CloudDocs/work-station/zmt/video/`, the same library article-to-video uses).
    Nothing goes to Drive unless you add `--drive`.
- Then register the video in the user's Notion 发布话题总表 with the Notion connector (one row per topic; a
  `## 视频` section with the 16:9 cover, the introduction and the Drive links). Steps: `docs/notion.md`.
- Drive needs `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` and a refresh token (`GOOGLE_REFRESH_TOKEN`, or
  `scripts/gdrive_auth.py`; see `docs/google-drive-api.md`).

## Where things belong

- Git holds code, `video.yaml`, scripts, copy and lessons. Videos, covers, audio and anything over 1 MB go to Drive;
  `.gitignore` and `.githooks/pre-commit` enforce it.
- A change to how narrated videos are made (TTS, ASR, timeline, Remotion layouts, styles) is an engine change: commit it
  in Oldpan/article-to-video, then bump the submodule here. Episode content never goes into that repo.
- A technique a second code series could use moves down into `video/core/` (see code-video).
