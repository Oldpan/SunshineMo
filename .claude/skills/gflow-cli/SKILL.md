---
name: gflow-cli
description: Generate AI images (Nano Banana / Imagen 4) and videos (Veo 3.1 / Omni) via Google Flow using the local `gflow` CLI or MCP server. Use when generating visual assets, B-roll clips, character sheets, or I2V/R2V/T2V/T2I/I2I media for SunshineMo episodes.
---

# gflow-cli (Google Flow 生图 & 生视频插件)

本仓库已接入 `gflow-cli`（通过 `uv tool install gflow-cli` 安装，`~/.local/bin/gflow` 已在 `PATH` 中），并在项目根目录配置了 `.mcp.json`（`gflow mcp run`）。

## 1. 前置检查与登录

生成前先确认已登录 Google Flow（首次使用或会话过期时需要用户在终端交互登录）：

```bash
gflow auth status
# 若未登录，请用户在本地终端运行（会拉起真实 Chrome 窗口）：
gflow auth login --browser chrome
```

查看当前模型、额度与健康状态：

```bash
gflow models
gflow credits
gflow capabilities
```

> [!IMPORTANT]
> 调用 `gflow image` / `gflow video` 会消耗用户的 Google Flow 额度（credits）。大批量生成或不确定风格时，先确认提示词、模型和数量；仅做只读查询时可用 `gflow mcp run --no-spend`。

## 2. 常用生图命令（Imagen / Nano Banana）

支持模型：`NARWHAL`（Nano Banana 2.1，别名 `nano2`、`nano2.1`，ref cap 10）、`GEM_PIX_2`（Nano Banana Pro，`nano-pro`，ref cap 10）、`IMAGEN_3_5`（Imagen 4，`imagen4`，ref cap 3）、`HARBOR_SEAL`（Nano Banana 2 Lite，`nano2-lite`，ref cap 3）。
支持画幅：`16:9`、`9:16`、`1:1`、`4:3`、`3:4`。

```bash
# 文生图 (t2i)
gflow image t2i -p "提示词" --aspect 16:9 --model nano-pro -o out/img.png

# 图生图 / 参考图生图 (i2i)
gflow image i2i -p "提示词" -i ref1.png -i ref2.png --aspect 16:9 -o out/img.png

# 批量生图 / 放大
gflow image batch manifest.json
gflow image upscale <media-id> --resolution 2k
```

## 3. 常用生视频命令（Veo / Omni）

支持模型：`omni_1_2_flash`（别名 `omni-1.2`，最长 15s，ref cap 7）、`veo_3_1_lite`（`veo-lite`，最长 8s，ref cap 3）、`veo_3_1_fast`（`veo-fast`，8s，ref cap 3）、`veo_3_1_quality`（`veo-quality`，8s，ref cap 0）。
支持画幅：`16:9`、`9:16`。

```bash
# 文生视频 (t2v)
gflow video t2v -p "提示词" --model veo-lite --aspect 16:9 -o out/clip.mp4

# 图生视频 (i2v：首帧图 + 运动提示词)
gflow video i2v -i first_frame.png -p "镜头缓慢推进..." --model veo-lite --aspect 16:9 -o out/clip.mp4

# 参考图生视频 (r2v / ingredients)
gflow video r2v -p "提示词" -i ref1.png -i ref2.png --model omni-1.2 --aspect 16:9 -o out/clip.mp4

# 续接片段 / 链式长镜头 / 放大到 1080p
gflow video chain manifest.jsonl -o out/chained.mp4
gflow video upscale <media-id> -o out/clip_1080p.mp4
```

## 4. 角色一致性与本地后期（无额度消耗）

```bash
# 创建/查看角色资产
gflow character create ...
gflow character list

# 本地拼接 / 字幕（不消耗 Flow 额度）
gflow video assemble clip1.mp4 clip2.mp4 -o out/assembled.mp4
gflow video captions out/clip.mp4 --srt subs.srt -o out/captioned.mp4
```

## 5. 与 SunshineMo 流程配合

- 生成的素材放到对应剧集的 `assets.nosync/` 或 `build/` 目录（避免大媒体文件直接进 Git）。
- 成片与交付仍统一走 `./sm build` / `./sm verify` / `./sm publish`。
- 完整内置文档可通过 `gflow docs` 或 `gflow <cmd> --help` 查阅。
