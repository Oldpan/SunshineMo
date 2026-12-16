# 素材库

跨集、跨系列复用的素材。每个文件都注明出处，只放官方原图、从官方原图抠出的版本，或者照官方数据原样还原的矢量，不放凭印象重画的形象。

在 explainer（Remotion）里用：`import {Clawd, GrokBot, Dot, MuseChar, MuseLogo} from '../../../shared/mascots';`（组件见 `video/series/explainer/shared/mascots.tsx`）。code 引擎（Python）直接读下面的 PNG / SVG。

视频里用这些吉祥物时，它们只是来演角色：要在画面或旁白里说明「不代表各家产品真是这么工作的」，也不要给它们配上产品没有的功能。

## mascots/ — AI 产品吉祥物

### clawd/ · Claude Code 的 Clawd

| 文件 | 内容 | 出处 |
|---|---|---|
| `clawd-stirs-pot.svg` | Clawd 搅锅（像素画，8px 一格） | Claude Code 客户端内置的 SVG（`<title>Clawd stirs a steaming pot</title>`），2026-12-15 从 `/opt/claude-code/bin/claude` 中原样取出 |
| `clawd-neutral.svg` | 站姿，双臂平伸 | 用上面那张官方 SVG 的像素网格还原：身体 13×8 格、颜色 `#d77757`、两只 1×2 的黑眼、四条腿，右臂按左臂镜像 |
| `clawd-arm-up.svg` | 一只手举起 | 同上，举起的手照官方搅锅姿势的斜向像素排布 |

Remotion 里优先用引擎自带的 `Clawd` 组件（`@atv/lib/brand/claude`，CLI 终端里的方块字原样照搬，支持 arms / eyes / feet 姿势、眨眼、跳）。`mascots.tsx` 把它再导出了一次。

### grokbot/ · xAI Grok Bot 的头像

| 文件 | 内容 | 出处 |
|---|---|---|
| `grokbot.ts` | 8 个形状的头部路径和两道眼睛的路径、变换矩阵、颜色 | x.ai/news/designing-grok-bot（2026-09-03，「Six shapes, ten coats」）页面内嵌的头像 SVG，渲染后原样取出（idle 状态） |
| `svg/<形状>.svg` | 单个头像的独立 SVG：circle 蓝、blob 橙、squircle 青、pill 红、triangle 粉、hexagon 紫、cloud 橙黄、drop 棕 | 由 `grokbot.ts` 生成，眼睛按原页面裁剪在头部形状内 |
| `png/<形状>.png` | 同上的透明底 PNG，约 350 px | 用 Chromium 渲染官方 SVG 得到 |
| `ref-*.png` | 官网文章封面（「Six shapes, ten coats」和「Introducing Grok Bot 1.0」） | media.x.ai 上的官方封面，只作参考 |

官方文章还说明头像本身就是状态指示（Idle / Working / Waiting / Blocked / Thinking / Done）；`GrokBot` 组件的 `ring` 是我们画的「工作中」转圈，不是官方动效。

### dots/ · OpenAI dots

| 文件 | 内容 | 出处 |
|---|---|---|
| `alfred.png` | 黄色三角，圆框眼镜、领结 | openai.com/index/introducing-dots 页面上的透明底官方图（images.ctfassets.net/…/poster-alfred.webp，转成 PNG、裁掉透明边） |
| `felipe.png` | 蓝色云朵，黑色贝雷帽 | 同上，poster-felipe |
| `iggy.png` | 粉色爱心，圆墨镜 | 同上，poster-iggy |
| `todd.png` | 绿色青蛙，领结 | 同上，poster-todd |
| `ref-dots-artcard.png` | 发布页的横版主视觉（黑底「dots」字 + 四个角色） | 同页 Art Card，只作参考；毛绒边缘在黑底上抠不干净，不要抠来用 |

这四张原图只有 250 px 左右宽，画面里别放大到 300 px 以上。

### muse/ · Meta Muse

| 文件 | 内容 | 出处 |
|---|---|---|
| `muse-wave.png` | 挥手的毛绒 Muse（半身） | ai.meta.com/muse「Chatting with Muse via mobile or Mac」配图，抠掉背景 |
| `muse-travel.png` | 拖着两个行李箱的全身像 | about.fb.com 欧盟发布配图（文件名 Jolly-EU-2-1.png），抠掉背景，缩到 860 px 宽 |
| `muse-bust.png` | 头和肩 | 从 `muse-travel.png` 裁出 |
| `muse-logo.svg` | 蓝色手写「m」 | muse.ai/images/landing/brand/muse-logo.svg |

媒体报道里把这个角色叫 Jolly，但官方页面没有给它起名，视频里只叫「Muse」。

## 用过的集

- muse-shorts（Muse 素材的来源，那一集自己还留着一份副本）
- harness-loop-graph-shorts（四个角色一起客串）
