# explainer · 讲透

engine: narrated

把一篇文章、博客、论文或产品更新讲清楚的中文讲解片：Qwen 龙安欢配音，字幕跟着配音走，Remotion 画面，1920×1080 / 30fps。
引擎是子模块 `third_party/article-to-video`。这里只放每期的内容，引擎改动在它自己的仓库提交。

## 每期目录

```
episodes/<slug>/        slug = Remotion 的 composition id：小写字母、数字、短横线
  video.yaml            标题、引擎、风格、交付清单；sm publish 在末尾写回 Drive 记录
  script.yaml           旁白脚本，写法见 article-to-video 的 references/script.md
  source/               article.md（原文和所有用到的资料）、video.md（# 标题 + 按 Notion「写新闻短贴」风格写的完整介绍：不限 100–200 字，默认 900–999 字、用 **【...】** 分节，原样作为 `介绍和文案.md` 传 Drive，不加参考链接和话题标签）、小配图
  scenes/               自定义场景：index.tsx 导出 id = '<slug>' 和 registry，场景文件和它同级，用 '@atv/lib/...' 引用渲染器
  out/                  不进 git
```

## 流程

```bash
source env.sh
./sm new <slug> --series explainer --title "标题" --source <URL>
# 写 source/article.md、script.yaml；通用版式不够时再写 scenes/
./sm build <slug> --dry              # 按字数估时长，先看画面
./sm build <slug> --preview          # 配音 + 半分辨率
./sm build <slug>                    # 正式 1080p + 封面（synth 后自动跑 check_tts）
./sm verify <slug>                   # check_tts + check_beats + 成片按时间轴回听、截图拼板 + stutter
./sm publish <slug>                  # 上传 Drive，写回 video.yaml
```

工作方法、版式、画风、品牌素材和审片标准都以 article-to-video 的 `SKILL.md` 和 `LESSONS.md` 为准，开工前读一遍。
画风：`style:` 先用渲染器自带的 `flat` / `paper` / `pixel` / `crayon`（每个场景也能在 `script.yaml` 里单独指定）；想换别的画风先看 `.claude/skills/README.md`。

## 集数

| 集 | 标题 | 成片 |
|---|---|---|
| kimi-k31-pro | 开源旗舰逼近 Opus：Kimi K3.1 Pro 全拆解 | Drive video_from_opus/Kimi K3.1 Pro 拆解 |
| fold-subagents | 快约 2 倍：Claude 官方教你把 subagent 并回主循环 | Drive video_from_opus/subagent 并回主循环 |
| managed-agents | Anthropic 把 Agent 的脑和手拆开了：Managed Agents 架构全拆解 | Drive video_from_opus/脑手分离 |
| hf-reverse-engineering | DeepSeek 带 4 个 Qwen 小模型逆向程序：主管还给手下改了 harness | Drive video_from_opus/大模型带小模型逆向 |
| spec-decoding | 加快 LLM 速度最快 6 倍，五种投机解码全解析 | Drive video_from_opus/五种投机解码 |
| claude-code-diet | 怎么别让 Claude Code 越用越蠢？提示词要大减负 | Drive video_from_opus/Claude Code 提示词减负 |
| claude-code-diet-shorts | （竖屏 · 小白向）Claude Code 自家提示词删了八成，官方称核心测试成绩没掉 | Drive video_from_opus/Claude Code 提示词减负（竖屏） |
| ai-jobs-safe | AI 裁员潮里，哪些工作还安全？（综艺答题卡通 + 真实新闻和照片，7 分钟） | Drive video_from_opus/AI 裁员潮里哪些工作还安全 |
| super-agent | 一个人通常只能盯 3–5 个 Session：DeepSeek Harness 团队的 Super-agent 架构全拆解 | Drive video_from_opus/Super-agent架构 |
| qwen4-preview | Qwen4 还没发，架构已经开源两个月了 | Drive video_from_opus/Qwen4前瞻 |
| weight-space-programming | 只改 0.016% 的权重，Qwen 数学从 7.9% 涨到 48.1%：大模型开始直接读写神经网络权重 | Drive video_from_opus/权重空间编程 |
| weight-space-programming-shorts | （竖屏 · 非技术向）AI 给 AI 动手术：只改 0.016% 的数字，千问数学答对率 7.9% 涨到 48.1% | Drive video_from_opus/权重空间编程（竖屏） |
| agent-manager | Claude Code 团队的 Addy Osmani：天天用 AI 写代码，你已经是个经理了 | Drive video_from_opus/AI 让你成了经理 |
| minimax-h3-image-shorts | （竖屏 · 非技术向）MiniMax 开源生图模型：一张 4K 图十来秒 | Drive video_from_opus/MiniMax H3-Image（竖屏） |
| agent-critical-thinking-shorts | （竖屏）当 agent 替你干活时，别交出判断：Addy Osmani 谈 agent 时代的批判性思维（贴纸炸弹 + Clawd，约 68 秒） | 待上传 Drive video_from_opus/当 agent 替你干活时，别交出判断（竖屏） |
| multi-agent-frameworks | （横版）T3 Code、Orca、Paseo、herdr：四个多 agent 框架怎么选（贴纸炸弹 16:9，浅色 / 深色场景交替，官方 Logo 和界面截图，约 5 分钟） | Drive video_from_opus/T3 Code、Orca、Paseo、herdr：四个多 agent 框架怎么选 |
| antigravity-swarm-shorts | （竖屏）Antigravity Swarm 没有中心调度器：一块消息板，协调一群 agent（贴纸炸弹竖版，浅色 / 深色场景交替，原创小蜜蜂 + 便利贴 + 门铃，约 7 分钟） | 待上传 Drive video_from_opus/Antigravity Swarm 没有中心调度器：一块消息板，协调一群 agent（竖屏） |
| harness-loop-graph-shorts | （竖屏）Harness、Loop 和 Graph：怎么让 AI Agent 真正把活干完（贴纸竖版，深浅交替，Clawd / Grok Bot / dots / Muse 官方形象客串、不介绍，约 8 分钟） | Drive video_from_opus/Harness、Loop 和 Graph：怎么让 AI Agent 真正把活干完（竖屏） |
| always-on-primitives | 别让常驻 Agent 真的一直醒着：Claude 官方拆解背后五个核心元语 | Drive video_from_opus/常驻Agent五个元语 |
| inkling-2-mini-shorts | （竖屏）24层权重跑出48层深度！Inkling 2 Mini 怎么循环推理，对比千问 27B 和 Flash-Next 强在哪？ | Drive video_from_opus/Inkling 2 Mini 循环架构与千问对比（竖屏） |
| agent-anatomy-shorts | （竖屏）Agent 到底由什么组成？五个部件和一个循环（「从零搭 Agent」系列第 1 集，CS329Z 第 1 讲；标题写“从零搭 Agent 01｜…”，封面左上角贴“第 1 集”，后面各集照此编号；贴纸竖版，18 段各换一张主题底纸，Clawd 演 Agent、Muse 演用户、dots 演帮手，约 6 分钟） | Drive video_from_opus/Agent 到底由什么组成？一次讲清五个部件和一个循环（竖屏） |
| llm-inside-shorts | （竖屏）大模型到底怎么工作？从猜下一个词讲到上下文（「从零搭 Agent」系列第 2 集，CS329Z 第 2 讲；开头三个问题，讲完一个打一个勾：问两遍答案不一样、越聊越慢越贵、塞得越多越容易答错；贴纸竖版，13 段，约 6 分钟） | Drive video_from_opus/大模型到底怎么工作？从猜下一个词，讲到上下文（竖屏） |
| rag-search-shorts | （竖屏）RAG 到底怎么查资料？从切块、检索，讲到 Agent 自己查（「从零搭 Agent」系列第 3 集，CS329Z 第 3 讲；全集盯住一个数“漏掉的比例”，补来历、两种一起找、重排各降一截，5.7% 到 1.9%；向量、字面、重排、找到、漏掉各用一种颜色；贴纸竖版，13 段，约 6 分钟） | Drive video_from_opus/RAG 到底怎么查资料？从切块、检索，讲到 Agent 自己查（竖屏） |
| agent-tools-shorts | （竖屏）怎么让模型真的动手？从工具调用，搭出一个最小的 Harness（「从零搭 Agent」系列第 4 集，CS329Z 第 4、5 讲加第一份作业的 Harness 部分；全集用“把周三的咖啡往后推半小时”一个例子，顶部进度条逐块点亮五块：约好写法、工具说明、先检查、循环、刹车；贴纸竖版，12 段，约 5 分半） | Drive video_from_opus/怎么让模型真的动手？从工具调用，搭出一个最小的 Harness（竖屏） |
| agent-context-shorts | （竖屏）对话太长，装不下了怎么办？Agent 每一圈该给模型看什么（「从零搭 Agent」系列第 5 集，CS329Z 第 6 讲加第一份作业 5.7 节；全集用“办一次团建”一个例子，盯着预算和地点两条要求丢没丢，顶部标签分两半：少让它绕、每圈少带；token 模拟是自己写的，没调真模型；贴纸竖版，11 段，约 5 分半） | Drive video_from_opus/对话太长，装不下了怎么办？Agent 每一圈该给模型看什么（竖屏） |
| agent-memory-shorts | （竖屏）换个对话，它怎么就不记得了？Agent 的记忆和分工（「从零搭 Agent」系列第 6 集，CS329Z 第 7、8 讲加第一份作业 5.8 节；全集带着一张记忆卡“老地方 = 博尔德那家酒店”走，顶部标签分记忆、分工两半；讲三种长期记忆、过时的怎么改、开场给它看多少，再讲该不该加人、四种摆法、怎么递活、为什么会砸，以及 16 个 Claude 写编译器的做法；贴纸竖版，10 段，约 6 分钟） | Drive video_from_opus/换个对话，它怎么就不记得了？Agent 的记忆和分工（竖屏） |
| agent-optimize-shorts | （竖屏）它老出错，该改提示词，还是再训练？Agent 的优化（「从零搭 Agent」系列第 7 集，CS329Z 第 9 讲加第 5 讲的邮件演示；从“20 封只对 11 封”讲起，顶部标签分改提示词、训练、交给 Agent 三段；先备题、打分和要改的东西，再讲放示范、看错题、照着老师学、请教练逐字打分，最后讲 Agent 改自己和它怎么骗过检查；老师和学生用无品牌机器人，角色只在猜题和片尾出场；贴纸竖版，10 段，约 6 分钟） | Drive video_from_opus/它老出错，该改提示词，还是再训练？Agent 的优化（竖屏） |
| agent-data-shorts | （竖屏）好题从哪儿来？多少才够？Agent 的数据（「从零搭 Agent」系列第 8 集，CS329Z 第 11、12 讲；从一道修对了也拿不到分的 SWE-bench 题讲起，顶部标签先分四条来源，再分验题、挑难度、查过程、做错的、多少够；老师和团队都用无品牌小人和机器人，角色只在开头、猜题和片尾出场；对比都注明数据口径和例外；贴纸竖版，11 段，约 5.5 分钟） | Drive video_from_opus/好题从哪儿来？多少才够？Agent 的数据（竖屏） |
| agent-eval-shorts | （竖屏）分数涨了，它真的变强了吗？Agent 的评测（「从零搭 Agent」系列第 9 集，CS329Z 第 13、15 讲，穿插第 10 讲；从“什么都不干也拿 38 分”讲起，订酒店的例子串起考试四样，再分程序、人、模型三种判法讲偏心和治法，接着讲考几遍、差几分才算真、自己出卷子、过时和泄题；老师和 Agent 都用无品牌小人和机器人，角色只在开头、订酒店和片尾出场；自己算的和编的都在页脚注明；贴纸竖版，12 段，约 6 分钟） | Drive video_from_opus/分数涨了，它真的变强了吗？Agent 的评测（竖屏） |
| agent-safety-shorts | （竖屏）有人存心骗它，怎么办？Agent 的安全（「从零搭 Agent」系列第 10 集，CS329Z 第 17 讲；从“看一眼留言，工资上了网”讲起，先讲没人使坏也会办砸的四个毛病，再讲提示词注入、为什么光提醒和过滤不够、三种搭法，接着是它自己走歪和 2026 年 7 月的事故、上线前后怎么管、你能做什么；谁的字固定用颜色分：你的话黄、外面的字粉、私事紫、规矩绿；泄密、攻击和事故都用无品牌小人和机器人，角色只在按钮、确认框和片尾出场；贴纸竖版，14 段，约 6 分钟） | Drive video_from_opus/有人存心骗它，怎么办？Agent 的安全（竖屏） |
| agent-proactive-shorts | （竖屏）你没叫它，它该不该来？写代码的和会主动的 Agent（「从零搭 Agent」系列第 11 集，最后一集，CS329Z 第 18、19 讲；全集用“照着十二份 PDF 往表格里填数字，它冒出来问要不要替你填”一个例子；顶部标签分“你喊它”“你没喊它”两半：先讲命令行里的循环、给它用的工具、外壳变薄、不说哪儿有毛病就看不出来，再讲怎么醒、怎么猜你在干什么、该不该开口那笔账、先问再动手、一个看着一个干活、从反应里学、隐私，最后把十一集合成一张图；论文和产品的数字旁边只用无品牌小人和机器人；贴纸竖版，13 段，约 6 分钟） | Drive `video_from_opus/你没叫它，它该不该来？写代码的和会主动的 Agent（竖屏）` |

（之前的 10 期在 article-to-video 的 `projects/` 里，留在原处。）

## 共用场景套件

`shared/stickerv.tsx`：贴纸炸弹的竖版 + 深色贴纸板（`Stage dark`、主题 `stickerdark`）和便宜的圆角贴纸 `Pin r=`，antigravity-swarm-shorts 首用；原创蜜蜂、便利贴、门铃等零件在该集的 `scenes/kit.tsx`。

`shared/stickersheet.tsx`：贴纸竖版的“按主题换底纸”层，从 qwen4-local-deploy-shorts 提取，agent-anatomy-shorts 首用。`makeSheets(前缀, 定义)` 一次注册全集的底纸（颜色 + 缓慢漂移的小图案 + 对应主题），另有虚线占位 `Slot`、跟随旁白出现的 `Show`、标题 `Head`（深色底用 `dark`）等零件。配套音效在 `shared/stickersfx.py`，剧集的 `sfx.py` 只写自己的重音表。

`shared/stickercast.tsx`：「从零搭 Agent」系列共用的角色和零件，从 agent-anatomy-shorts 提取：`ClawdAt` / `DotAt` / `MuseAt`、没有品牌的 `Robot` / `Person`（讲某家产品的成绩或事故时用它们，别让另一家的吉祥物站在旁边）、窗口 `Win`、箭头 `Arr`、压在彩色卡片上的深红 `DEEP`。每集自己的 `scenes/kit.tsx` 只注册底纸和放本集独有的零件。

`shared/stickerparts.tsx`：同一系列再往下一层的零件，从 agent-tools-shorts 提取，agent-context-shorts 起共用：模型写出的调用 `CallCard`、一行行的对话、小道具、带虚线占位的条形图和自己画出来的箭头。第 4 集的 `scenes/kit.tsx` 只做转出口，画面没变。

`shared/subs.py`：手工断字幕。引擎按标点贪心地拼字幕，半句话可能粘到上一条。在 `script.yaml` 的句子里加 `subs:`，用 `|` 分条、`/` 换行，字幕里就能保留正常逗号。引擎的 `build_timeline.py` 不认识 `subs:`，每跑一次都会把断句冲掉，所以 llm-inside-shorts、rag-search-shorts 改完旁白后要跑该集的 `timeline.sh`（时间线、断句、音效按依赖顺序各跑一遍），别直接 `./sm build`。

`shared/mascots.tsx`：AI 吉祥物客串组件（`Clawd`、`GrokBot`、`Dot`、`MuseChar`、`MuseLogo`），素材在仓库素材库 `video/assets/mascots/`，全部取自官方素材，出处见 `video/assets/README.md`；harness-loop-graph-shorts 首用。用它们演角色时要在画面或旁白里说明不代表各家产品真这么工作。

`shared/claudeblog.tsx`：Claude 博客风（象牙底 + 陶土色）的版式和小组件，fold-subagents 和 managed-agents 都从这里取，每期的 `scenes/common.tsx` 只做 re-export 再加本期专用的零件。

- `Shell` 的 `drift` 让点阵底纹和内容整场缓慢移动，长句停留时画面也不会被 freezedetect 判成静帧；`bg` / `dots` 换底色，夜景主题 `claudenight` 用它。大块白卡片会盖住点阵，这类场景要靠内容自己动（数字滚动、进度条用线性填满整句），别指望底纹。漂移幅度很小，成片不能再转码：拼接修补过的片段再压一次，点阵的亚像素移动会被压掉，静帧检测一下冒出几十处，只能整片重渲。
- `rise()` / `pop()` 返回的 style 自带 `opacity`。同一个对象里再写淡出的 `opacity` 要放在展开**之后**，并乘上入场进度；写在前面会被覆盖，元素永远不消失（managed-agents 的报错卡片就压在了下一拍的代码上）。

`shared/iso/`：等距信息图（lemo iso 引擎，Canvas 2D），spec-decoding v1 首用（v2 已换成下面的打字特写 + 扁平结构图）。每期的 `scenes/world.tsx` 放本期的 `IsoScene` 和零件。

- `IsoScene` 给每个场景加 3% 的缓慢推镜、整幅画面上滑 12 px，底纹点阵每帧漂 0.4 px：等距画面的卡片和方块都是静止的，没有这两样，长句停留会被 freezedetect（n=0.0005 d=0.5）判成静帧，第一次成片查出一百多处。
- `camAt()` 按 1920×1080 算；3:4 封面要把目标点按两种画幅中心的差平移。整站变暗用 `iso.desat`，用 `alpha` 会露出内面。
- 大块扁平盒子（底板、传送带）要放 `{layer: 0}`，否则深度排序会把上面的方块盖住；中文写在方块顶面上看不清，字要竖直画在屏幕空间。
- 审片里最常见的必须改是“借来的数字没交代口径”：别家论文测的基线、不同批量 / 链式与树、博客自训的对照，旁白和卡片都要写明谁测的、在什么设置下。
- 「参」不在多音字表里，`readings` 标不了；读错时给那一句加 `say`，用同音字（餐数）。

`shared/whiteboard.tsx`：白板手绘（网格纸 + rough.js 马克笔逐笔画出 + 霞鹜文楷），claude-code-diet 首用。

- `b[i]` 是本拍开始后的帧数，`f = b[i] + n` 会让元素**提前** n 帧出现；延迟一律写 `b[i] - n`。
- 画面里自己编的示例（CLAUDE.md 内容、终端输出、步骤清单）都要盖 `Illus`「示意」，复核会把它当事实错误。

`shared/gameshow.tsx`：综艺答题扁平卡通（借 lemo-opuscar `game-show` 风格的画法，MIT），ai-jobs-safe 首用。糖果色布景（条纹 / 圆点 / 放射，整场都在动）、8 px 墨线、硬投影、跟节拍跳的豆子选手（`Bean`，可换帽子、道具，`kind="bot"` 是机器人）、关卡卡片 `RoundCard`、判定词 `Judge`、彩纸 `Confetti`、拍点轻推 `Punch`；真实照片放进 `Screen`（LED 框 + 慢推镜 + 出处）。

- 子画面用本期 `common.tsx` 里的 `At`（`<Sequence from={at[k]} layout="none">`）包起来，里面的 `Pop` / `Stamp` / `Judge` 的 `f0` 就按这一拍算。直接在场景里写相对帧，元素会在出场时已经弹完，看不到入场动画。
- 每个场景都有持续运动（布景图案、豆子跳、推镜），全片不靠漂移补救也过 freezedetect。
- 真实素材：国会图书馆 Highsmith 合集是公有领域，JSON API 要带说明身份的 UA；Wikimedia 在云端被限流，Pexels / Pixabay 403。新闻截图用 Playwright 拒 cookie 后按 h1 位置裁。
- 封面别写成片撑不住的话：「AI 抢不走」改成「不容易被 AI 替代」（第二关只是短期安全）。
- 豆子名牌贴在肚子上（`NameTag y=-64`）：放在脚下会压进底部字幕区。豆子不说台词：说明文字用 `Sticker`，不用带尾巴的 `Bubble`，真人的话做成标了出处的转述卡。
- 示意图（走势线、柱子、计件、价格曲线）都加「示意」角标，数值关系要和旁白一致（例如两条线最后正好差 19%）。纵轴从 0 起算，不要截断放大差距；角标不能被判定词、印章盖住。
- 旁白只说资料能证明的：媒体标题里的归因要说「据报道」，不能安到公司头上；研究的口径（描述性、非因果）要讲出来。
- 「得 děi」不在 polyphones.py 的检查里，旁白一律写成「要 / 该」。印章、贴纸放好后都要出放大帧看一遍，不能互相压字。
`shared/console.tsx`：暗色控制台 / IDE 风（`THEMES.console`，深底 + 蓝色强调），super-agent 首用。`Shell` 画标签栏、状态栏（带运行时钟）、行号栏，并让网格、扫光、行号整场缓慢移动来过 freezedetect；`Head` / `Chapter` / `Win` / `Node` / `Wire` / `Packet` 等是通用零件，每期的 `scenes/common.tsx` re-export 后再加本期零件。

- 原文配图直接放进 `scenes/figs/` 用 `import x from './figs/x.png'` 引入（webpack 处理），放在 `Win` 窗口里当“原图”展示；重画的示意图要标“示意”，别和原图混。
- 多音字读音（`readings`）只给真有风险的词：「调用→掉用」这种同音替换会让 TTS 在词中间停顿，复核时听出来像吞字，宁可改写句子避开。
`spec-decoding/scenes/type.tsx`：打字特写 + 扁平结构图（v2）。上半屏是正在生成的那句话（`Sentence`，token 状态 draft / ok / bad / void / model / mask），下半屏是按论文原图重画的结构图（`Box`、`Stack`、`Arrow`、`TermS`）。`Page` 自带点阵漂移和整场下沉 12 px，所以白底结构图也过得了 freezedetect。

- 讲机制别套比喻世界：v1 的“工厂”多了一步翻译，观众看不清。直接画真实 token 和论文自己的结构。
- 每个模块写「中文 + 论文英文名」（草稿机 draft model、目标模型 target model、核对 verify）。
- 结构图对照论文原图逐条核：输入怎么进 embedding、最后一层怎么到输出头、哪些部件和目标模型共用 / 冻结、核对那一步和「落下的词 → 下一轮」的闭环。第一轮复核查出的必须改，几乎都是这几条漏画。
- 复核加一项「结构图对原图」，并给复核者一份每种方法必须画出的连接清单。
- 箭头别穿过文字：标签放在箭头的一侧，或者把箭头起点挪开；下标用 `<tspan dy>` 或 `<sub>`，别写 `h_k`。
`shared/evidence.tsx`：视觉调查 / 证据墙（lemo `visual-investigation`），qwen4-preview 首用。深色软木墙 + 镜头关键帧，证据是钉上墙的卡片（截图、文字卡、数字），每张卡盖一个章（官方 / 现场转述 / 社区代码 / 社区传闻 / 推断），下面一行写出处，红线把卡片连起来。适合前瞻、传闻核对这类要分清信息来源的题目。

- 卡片坐标都在 3840×2160 的墙面坐标里；`Wall` 的 `cams` 写「第几拍时墙上哪个点在画面中心、缩放多少」，镜头在拍前 26 帧开始移动、拍开始时到位。镜头一直有缓慢推近和横移，长句停留也不会被判静帧。
- 先按内容的包围盒算镜头：要读的卡片宽度 × z 在 1500 px 左右；底部 120 px 留给字幕，重要内容别放进去。第一次按感觉写的镜头大半偏到左上，按包围盒重算后才正。
- 印章不能用 `mix-blend-mode: multiply`：落在深色墙上会被吃成黑色，只有在白卡片上才看得见。
- 截图按段落裁（Playwright 找到包含关键词的 `p`/`li`，用 `fullPage` 坐标截），比整页截图再手工裁可靠；X / Reddit 要登录截不到，改成文字卡并在出处里写明。


`shared/distill.tsx`：Distill 博客风（白底 + 绿色高亮笔、Source Sans 3 + 思源黑体），weight-space-programming 首用。原文的交互图（Setup 表、Prompt 卡、推理逐条亮起、Answer 条、表格）都有现成组件，图上的数字从原文的 JSON 资源和开源日志现算（见那期的 `scenes/data/build.py`），不手抄。

- 白底上点阵很淡，原先的漂移量（0.35 px/帧、整场下沉 10 px）不够，freezedetect（n=0.0005 d=0.5）查出几十处；现在是 0.6 px/帧、点更深一点、整场下沉 22 px，13 分钟成片 0 处。半透明白色蒙层（结论卡压在前面的内容上）会把点阵也盖掉，蒙层别用满不透明。
- 给小白讲的那一期，两轮审片的大头都是“没解释的术语”和“比原文更绝对的说法”（只能 → 基本、不会 → 不容易、在这个例子里）。写稿时就过一遍：每个英文词或行话第一次出现有没有一句白话，原文的 most / can / about 有没有丢。
- 原文场景里有方向的（小车先往右倒车再往左冲），箭头照原文的 JSON 关键帧核对，别凭直觉画。
- 两张并排的格子图（Astra 读的 vs 实测）一张有表头一张没有时会错开一行，读者会以为没对上；没表头的那张补同高的空白。

## 竖屏（抖音 / 小红书 / 视频号）

`shared/popflat.tsx`：扁平动态图形（电光蓝底、大色块、粗黑体、放射光、彩色碎片、冲击环），claude-code-diet-shorts 首用。

- `meta.width: 1080`、`meta.height: 1920` 即竖屏：引擎把字幕抬到底部文案区上方（约 y 1330，宽 ≤ 840），字幕按 15 字宽断句（`meta.sub_max_w` 可改），`covers.mjs` 出 9:16、3:4、6:7 三张封面。
- 关键画面放在 `SAFE`（x 100–960、y 330–1290）：视频号早期按 6:7 显示竖屏，上 230 px 是导航，下 440 px 是标题和文案，右侧中下部是点赞按钮。平台没有官方安全区规范，首片要传私密视频在手机上看一下。
- 开头 5 秒要把核心信息说完、画面上也要有；冲击音效写在 `meta.sfx`（`at: "<场景>:<帧>"`，pop / whoosh）。
- `Stage` 每帧转放射光、飘碎片、整场推镜 1.5%，保证没有静帧。推镜别再加大：满宽卡片（x 100–960）推 3% 会漂出安全线。`useSub()` 按字幕分段给帧数，比按拍更细，适合「一句话里先后出现」的元素。
- 字幕一行放不下时，引擎会在中间附近断一次：优先断在空格、逗号或引号后，其次断在词边界，不会拆开「Claude Code」或「命令」。改旁白时要留意分段数：结尾不足 5 个字宽的分段会并进上一段，`sub(b, i)` 的序号会跟着变（「达标就停」会被并掉，所以写成「达标了就停」）。
- 第一轮审片常见的必须改：画面上的标签挂错主语（片头纸条写的是用户的规矩，却挂在「Claude Code 自己的提示词」下面）；落下来的纸条、飞过的证据纸、回环箭头压住要点字；画面比旁白早 2 秒以上说出答案（标题里的文件名、合并后的结论卡）；自报数据没写「官方自报」。
- `review_sheets.py` 对竖屏输出一行四张 540×960 的小图，不再把竖帧压扁。

`shared/particles.tsx`：数字粒子（黑底、真实权重数字做的雨、薄荷绿发光字、数字粒子从四周飞进来拼成形状），weight-space-programming-shorts 首用；动效借 kinetic-reel 的粒子聚形、lemo-opuscar 的 HUD 锁定框和扫描线。

- 面向非技术观众的竖屏：每段先翻特效库（`.claude/skills/README.md`），在方案里写清楚每段借哪个效果；文案只用白话，数字配一个看得见的对比（柱子冲上去、格子一片变绿）。
- `Field` 每帧滚数字雨、整场推镜 1.8%，冻帧检测 n=0.0005 d=0.5 为 0。粒子用 `Swarm`（`to` 给目标点，`out` 让它们散开），文字要压在粒子上时给文字垫半透明黑底。
- 横屏那期的图（游戏 GIF、热力图、小车、MinAtar 回放）直接从 `../weight-space-programming/scenes/common` 引，不复制数据；浅色的原图放进深色 `Panel` 里当“屏幕”。

`shared/stylemix.tsx`：分场换风格的工具箱，agent-manager 首用。九套 `mx-*` 主题共用一套动效（`rise` / `slideX` / `Drift` 慢推镜）：瑞士排版（米白 + 红色竖条）、象形图标、案卷（牛皮纸夹 + 纸页 + 印章）、终端（`TermWin` + 逐字打出的 `TLine`）、蓝图（`BpBox` 描边画出、`Draw` 画线）、软木板（`Note` 便签）、战术板（`PitchBg` + `MarkerLabel`）、数据叙事、编辑排版（`OrgChart` 你 → agent 组织图）。

`shared/scene-styles.yaml`：分场候选清单（2026-11-10，来自 Drive 参考集）。一个母版（产品页舞台）加 14 种风格插曲，每种写明用在什么内容、不适合什么、一次最长多久、底纹怎么动、对应哪个套件。出分场候选板时从这里挑：每个场景给母版 + 最合适的插曲 + 一个备选。拆解和选风格表见 `docs/reference/ai-news-explainer-style.md`。

`shared/prodpage.tsx`：产品页舞台，参考集里 20 条 AI 新闻讲解的共同母版（奶油 / 淡蓝底 + 点阵缓移 + 白卡片 + 一个强调色），always-on-primitives 首用。`Head` 画等宽小标题 + 粗黑体大标题（`<A>` 染关键词），`Card` 三种状态（`wait` 灰占位 → `lit` 强调色描边 → `done` 变淡，配 `cardState(b, k)` 跟旁白节拍走），还有 `Ghost`、`Chip`、`Struck`（被推翻的旧说法）、`Arrow`、`Num`、`Gauge`、`Bar`、开场用的 `Poster`（两侧大数字）和倒数榜单用的 `RankBadge`。字幕仍由引擎画。
`shared/comicpop.tsx`：美漫波普插曲（青色半调圆点底、5 px 墨线、硬投影、`Burst` 星爆、`Bubble` 气泡、`Banner`、`InkStamp` 红印、`Sweat`），always-on-primitives 首用。只用来表达痛点和吐槽，一次别超过 15 秒。
`shared/notebook.tsx`：螺旋笔记本（`NotebookBg`、`Sticky`、`RedCircle` 红笔一笔圈、`FigTab`）和它的黑底孪生黑板粉笔（`ChalkBg`、`ChalkText` 逐字写出、`ChalkLine`）。
`shared/glass.tsx`：渐变玻璃卡（粉紫蓝渐变 + 漂浮球 + 毛玻璃卡 `GlassCard` + 渐变产品块 `Tile`），产品功能和模型对比用，always-on-primitives 首用。

- 讲解篇可以按内容逐场换风格：先给每场 2–4 个候选画面让用户挑，再按挑中的组合写场景，每场一个文件按风格分组（见 agent-manager/scenes）。
- 配乐跟着画风换编曲：agent-manager/music.py 按 `STYLE` 表给每种风格一套写法，在每小节下垫一层很轻的弦乐 `bed`，避免鼓组空拍正好碰上句间停顿时出现近静音；script.yaml 里 `meta.bgm_db: -11`，人声比配乐高约 9 dB，听得清又不抢。
- 战术板、案卷这类有边框的画面，最后一行字离边框至少留 24 px；印章别压在下一行要出的字上。

`shared/vstyles.tsx`：竖屏分场换风格，minimax-h3-image-shorts 首用。五套主题共用 popflat 的动效：展厅画廊（`GalleryStage` 聚光灯 + 浮尘，`Frame` 金边画框，`Placard` 展签）、胶片暗房（`DarkroomStage` 安全灯闪烁 + 动态颗粒，`FilmFrame` 带齿孔、`dev` 控制显影，`Grease` 油性笔圈）、杂志编辑排版（`EditorialStage` 滑动栏线 + 刊头）、数据叙事（`DataStage` 移动网格，`HBar` 按比例画的横条）、蓝图（`BlueprintStage`、`BpBox`、`BpArrow`），再加 particles 的数字粒子场。

- 每个 Stage 都自带整场慢推镜和会动的底纹，长句停留不会被判静帧。
- 官方样图配文要对照模型主页的 alt 文字核实画种（这期旁白原写「工笔花鸟、青绿山水」，alt 写的是油画鸳鸯、淡水彩园林、塔罗牌、工笔鹈鹕，渲染前改了旁白重配）。
- `prog()` 已经带缓动，外面再套 `EASE()` 会变成两次 ease-out，开头冲得很快；快门、收缩这类要「慢起快收」的动作直接写幂函数。
- 「某拍之后 N 帧」写成 `b[i] - N`，写成 `+ N` 会提前 N 帧出现（这期改了四处）。

## Mac / iCloud 环境打包与渲染踩坑记录（2026-11-15 · always-on-primitives）

1. **对齐画风必须出实拍静帧，不能只发文字**：
   - 和用户对齐分场画风前，先跑 `./sm build <slug> --dry` 生成按字数估算的时间轴（不调 TTS），再用 `stills.mjs` 把母版和候选插曲画出来嵌入选择板文档给用户看。
2. **iCloud 目录下 Remotion / Webpack 打包与渲染卡死的三重根因与固化修复**：
   - **根因 A（向上越界读 `package.json` 阻塞）**：仓库位于 iCloud 目录（`~/Library/Mobile Documents/com~apple~CloudDocs/work-station/zmt/SunshineMo`），上层目录 `work-station/package.json` 存在仓库外的 iCloud 文件；`browserslist`（`findConfigFile`）、Webpack `enhanced-resolve`（`DescriptionFilePlugin`）以及 Node C++ ESM 解析器向上逐级寻找配置时，一旦对仓库外上层的 `work-station/package.json` 调用 `open()` 就会在内核态 `__open` 永久阻塞。同时注意：拦截时只能对仓库外的**文件**返回 `ENOENT`，绝不能把 `SM_ROOT` 的祖先目录节点（如 `.../work-station`、`.../zmt`）本身的 `stat`/`lstat` 也拦成 `ENOENT`，否则 `enhanced-resolve` 会因父目录不存在而解析失败。
   - **根因 B（Webpack 文件系统缓存锁死）**：`@remotion/bundler` 默认开启 `enableCaching: true`（`type: 'filesystem'`），在 iCloud 目录下读写 `node_modules.nosync/.cache/webpack` 的 packfile 会卡死在 `progress: 6%`。
   - **根因 C（`@remotion/cli` 的 `esbuild --service` 子进程卡死）**：`npx remotion render` 走 `@remotion/cli` 时会起一个 `esbuild --service` 子进程去加载 `remotion.config.ts` 并扫描目录，在 iCloud 目录下卡死在内核态 (`?E`)；而直接调用 `@remotion/bundler` (`bundle`) + `@remotion/renderer` 的 Node ESM API 则 3 秒即可完成打包。
   - **固化方案**：
     - 仓库根目录与 `renderer/` 均保留带 `"browserslist": ["defaults"]` 的 `package.json` 边界；
     - 新增 `third_party/article-to-video/renderer/render.mjs`（直接调用 `bundle()` + `selectComposition()` + `renderMedia()`），`scripts/render.sh` 直接调用 `node render.mjs` 绕开 `@remotion/cli`；
     - `scripts/icloud_fs_guard.cjs` 预加载脚本拦截仓库外 iCloud 文件读写并强制向 `@remotion/bundler` 的 `computeHashAndFinalConfig` 注入 `enableCaching: false`；`env.sh` 与 `./sm` 在 macOS 下已自动注入 `BROWSERSLIST=defaults` 和 `NODE_OPTIONS="--require $SM_ROOT/scripts/icloud_fs_guard.cjs"`；
     - `remotion.config.ts`、`render.mjs`、`covers.mjs`、`stills.mjs` 均已显式设置 `enableCaching: false`。
3. **`stills.mjs` 与 `covers.mjs` 的调用姿势**：
   - 必须在 `third_party/article-to-video/renderer/` 目录下执行（脚本内用相对路径 `src/index.ts` 和 `node_modules`）。
   - `stills.mjs` 只接受**位置参数**：`node stills.mjs <project-dir> <out-dir> <sceneId[:beat[:offsetFrames]]> ...`，不要传 `--project`、`--out` 等命名参数。
4. **套件函数名核对**：
   - `shared/prodpage.tsx` 的字体钩子是内部 `useFonts()`（已在 `ProdPage` / `Poster` 内自动调用），没有导出 `useProdFonts()`；写 `poster.tsx` 时直接用 `<ProdBg>` 和 `PP.sans` / `PP.mono` 即可，或在开跑整片前先跑一次 `node covers.mjs <ep>` 快速验证打包与组件导出无报错。

## TTS 配音防卡顿与强制听审沉淀（2026-11-21 · inkling-2-mini-shorts）

1. **为什么之前没自动拦下**：
   - **文案触发**：`say:` / `lexicon:` 在中文数字与单位字母之间保留了空格（如 `"二十七 B 稠密"`），且同一短句重复出现数字缩写（`"27B 稠密的千问 27B"`），导致 Qwen TTS（`qwen-longanhuan`）在 `"二十七"` 和 `"B"` 之间插入了 0.51 秒词中卡顿；
   - **混音遮蔽盲区**：`video/tools/stutter.py` 只检测混完 BGM 后的最终 MP4（`-45 dBFS`），持续背景音乐会把配音停顿完全垫满，报 `"0 audio dropouts"`；
   - **仅看 ASR 文本放行盲区**：仅凭 `"B→币"` 这类转写字面差异主观判定“同音可放行”，没有直接点开原始 `.wav` 听，导致卡顿和连读吞字（如 `"省约→型约"`）漏到用户侧。
2. **新增工具链卡点**：
   - 新增 [`video/tools/check_tts.py`](../../../video/tools/check_tts.py)，并在 [`./sm`](../../../sm) 中同时接入 `./sm build`（`synth.py` 之后立刻拦，不等渲染）与 `./sm verify`（在混音前扫原始 `.wav` 句中非标点停顿、`>= 0.75s` 长静默、`cps` 异常慢速、`cer > 0.05` 及中英空格写法风险）。
3. **写稿与听审三条铁律**：
   - 字幕 `text:`（可带空格便于阅读）与 `say:` / `lexicon:` 分离；句中 `say:` 写 `二十七B` 或 `二十七亿`，不在数字与单位字母之间留空格，不在同短句重复同一个数字缩写。
   - **严禁仅凭 ASR 文本猜测放行 `cer > 0.05` / `<-- CHECK` 或异常停顿告警**：必须用 `read_file` 直接打开原始 `.wav` 听审。
   - 重配任何句子后，必须**同时用 `read_file` 听审新原始 `.wav` 与最终混音 MP4 抽出的对应片段**，确认既不卡顿也不含糊才能交付。

`shared/sticker.tsx` + `shared/ailogos.tsx`：贴纸炸弹（竖屏），agent-critical-thinking-shorts 首用。画面里的一切都是带白边的模切贴纸（`Pin` + `cut()`：8 个方向的 drop-shadow 描白边，再加一层软投影），拍在奶油 / 粉彩的点阵「贴纸板」（`Stage`，点阵缓移 + 整场推镜 1.4%，没有静帧）上。动作词汇：`slap`（放大、带几度旋转拍上去再回弹）、`grow`、`peel`、`squash`、`shakeAt`（命中后抖屏）、`Pow` 火花、`Confetti`。吉祥物 `Mascot` 就是 Clawd（也做成贴纸）。`Agents` 是三个 agent 图标：OpenAI、Gemini 取 Simple Icons 的路径，Grok Bot 用引擎自带的 app 图标，不重画。

- 贴纸要在旁白说到那个词时拍下来：配音出来后，用「静音分段 + 按字数摊时间」估每个分句在拍内的帧数，再排 `slap` 的延迟。按 `--dry` 估的时长排的动画会在拍尾来不及：outro 的第二个 ✓ 排在节拍结束之后，永远不出现，只有出每一拍结尾的静帧才发现。
- 音效不用引擎自带的 `pop`（短促的正弦「噗」，听着廉价，连排更像机关枪）。本期的 `sfx.py` 用代码合成一套：贴纸「啪」（低频闷响 + 带通噪声 + 点击声，三种音高轮用）、绿勾的上行木琴音、重物「咚」、木块「笃」、彩带拉炮，按 `TABLE` 里的「拍内偏移」写进 `meta.sfx`（`sound: build/sfx/*.wav`）。顺序：`python3 sfx.py`（先生成 wav）→ synth → build_timeline → `python3 sfx.py`（按新时间轴改帧数）→ build_timeline。改旁白会改拍长，必须重跑这两步。
- 只换音效不用重渲画面：重跑 build_timeline 得到新的 `build/public/narration.wav`，再 `ffmpeg -i out/x.mp4 -i build/public/narration.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest out/y.mp4`（wav 比视频长 1 秒，要加 `-shortest`）。渲染进行中不要跑 build_timeline：它会重建 `build/public`，而且和渲染抢 CPU 时，背景音闪避里的 `np.convolve` 会慢到几十分钟。
- 白边按像素透明度描：两张贴纸重叠时，上面那张的白边会盖住下面那张的字（封面里「判断」盖住「别交出」的下半截）。标题贴纸之间要留出间距，出放大帧看。
- 封面没有 `useScene`，`Stage` 用不了：`poster.tsx` 自己画点阵底。
- 画面里自编的界面（任务进度板、检查覆盖格）都盖「示意」角标。
- 旁白比原文更满的地方，审稿时再对一遍原文：原文是「如果写测试时犯了跟写功能时一样的错」，旁白曾写成定论；原文是「大部分审查」，旁白曾漏掉「大部分」。
- 英文人名在云端 TTS 里读法不稳（Addy Osmani 同一句两次分别听成 Eddie Ossmani、Eddie O'shaughnessy）：配音用 `say:` 写中文译名（阿迪·奥斯马尼），字幕保留英文；转写差异本身判不了读没读对，仍要人听。
- check_tts 的 SLOW_CPS 多半是冒号 / 逗号处的停顿拉的（实听确认过）。引擎没有单句语速，别动全局 `tempo`（整片都变）：去掉冒号、少一个逗号、「第一层，外包：」写成「第一层外包，」、「还有个」写成「还有一个」，单句能短 8–15%（4.58 → 3.80 秒），告警清零。云端 TTS 同一文本每次合成的时长也会浮动 ±5%，重配后要重新测各分句帧数、重排动画。
- 结尾直接收在最后一句：引擎已经在整片末尾多留 1 秒，再给最后一个场景加 `hold` 会拖得很长，0.4 秒够彩带落完。
- `lexicon: "AI": "A I"` 会触发 check_tts 的 SPACED_LEXICON_VALUE（逐字母停顿）：不加词表，`say:` 里直接写 `AI`，与中文之间不留空格。
