---
name: openmotion
description: Open-source Agentic Video Studio (Claude Motion alternative)
---
# OpenMotion Skill

调用此 Skill 使用 OpenMotion 渲染高能片头、转场或动效序列。

## 调用方式
/openmotion <任务描述>

## 默认规则
1. 仅限 3–15s 高能片段（片头/转场/粒子特效）。
2. 调用前确保已在 `video.yaml` 中配置 `engine: skill:openmotion`。
3. 渲染结果需注入 `remotion` 主管线进行混音与字幕合成。
