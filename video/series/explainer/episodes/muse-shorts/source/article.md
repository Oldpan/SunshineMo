# Muse 个人助理是怎么运转的：云端 VM、三层记忆与 Mac 客户端解析

> 来源：用户 Notion「发布话题总表 / Muse 个人助理机制解析」里的文章正文（https://app.notion.com/p/4351081a28be811ab635c3b1beabfab5），2026-12-14 抓取。视频只讲机制，不提分析方法；配图（图 1–7）略。复核事实只认这份。

Muse 是 Meta 发布的个人 AI 助理，由 Muse Spark 驱动。

实际看下来，它没有把模型装进用户本地电脑，而是给每位用户配了一台常驻云端 Linux VM 当大脑，Mac 或手机端只作为手和眼睛来进行操作。

然后 Mac 客户端里没有任何大模型权重，只通过端到端加密的 Noise 长连接连上云端 VM，再把日历、邮件、备忘录和桌面操作接过去。

从 Mac 客户端和一台单用户 VM 数据库的长期记录来看，这套系统超过 99% 的内部请求都在做存储、动作和自我维护，用户对话只占千分之一左右，记忆、推荐和主动触达的真实运转也有不少和直观预期不太一样的地方。

> 补充背景：Muse 于 2026 年 9 月 8 日发布（11 月 24 日扩展国家，12 月 7 日开放欧盟），覆盖 muse.ai 网页端与 iOS、Android、Mac 端。本文对照 12 月 13 日获取的 Mac 16.1（build 1137910674，180.46 MB 通用包）及单用户 VM 库（2026-09-24–12-13，self_improvement 留 30 天、job_runs 留 7 天）。服务端源码不可见。

## 1 整体架构：云端 VM 大脑与本地客户端

### 1.1 Mac 端为什么没有本地模型权重

Muse Mac 端（bundle ID com.meta.endo）是个不带本地大模型权重的客户端，主程序为 x86_64（98.0 MB）和 arm64（82.4 MB）双架构通用包。安装包里找不到任何 .mlmodel、.mlpackage、.pte、.pt 或 .onnx 文件，Resources 下的 46 个 .bin 全是多语言包 fbt_language_pack.bin，端侧用到的 AI 相关框架各管一摊，和对话大模型本身没关系：

- 屏幕识字：调用系统 Vision 框架的 VNRecognizeTextRequest 给 Set-of-Mark（SoM）做端侧 OCR，日文环境直接跳过，自带崩溃熔断。
- 音视频媒体：静态链接的 PyTorch、XNNPACK 和 KleidiAI 只服务于 WebRTC 实时通话，包括视频质量打分 UVQ、音频降噪 ASE-NS、丢包隐藏 ASE-PLC 和码率预测 concerto，模型权重在运行时下载。
- 语音听写：原生层默认走云端 Voyager ASR（wss://shortwave.facebook.com/voyager/v1/asr/duplex）双工上行 Opus 音频，另外也留了一条经 Noise 隧道发回用户 VM 的通道。

桌面端真正占体积的是 40 MB 的 54 语言本地化资源，以及内嵌的 Resources/hatch/index.html（45.8 MB）。这个单文件 Web 包内含 988 个 rolldown chunk，启动时在本地零网络加载，和 muse.ai 网页端共用同一套 React 前端。

### 1.2 三条通道与 VM 里的六个服务

云端和本地之间靠三条通道配合，分工很清楚。登录、VM 租用或唤醒、token 签发以及 85 个 MobileConfig 远程开关（76 个有调用点）走控制面（https://muse.ai/api/... 与后端 Stefi 服务），前端共有 279 个 /api/ 路径字面量。

业务数据主要走第二条通道，也就是 wss://hatch.metaaivm.com/v1/noise（或各 VM 独立子域）的 Noise 加密隧道。Web 层用 Noise_XX_25519_AESGCM_SHA256 握手，原生端 HatchClient 则用支持混合后量子的 Noise_NXhfs+skem1_448+MLKEM768_AESGCM_SHA512，里面套两层 protobuf 按 HTTP 语义搬运请求与响应体（64 KiB 分片传输帧、14 条 NDJSON 订阅流、支持 zstd 压缩）。

全表 493 条 gateway 路由里，有 195 条（39.55%，其中 main 隧道 185 条、media 通道 10 条）标了 noiseOnly，严禁退回明文 REST，避免对话和文件经过 Meta 控制面时变成明文。原生层还会另外再建一条同构的 Noise 连接，专门用来跑本机设备 Node 注册和六源数据同步。

第三条通道是按需懒建的 media 辅助 WebSocket。只要遇到图片渲染、文件缩略图、语音合成或预览流这类标记了 channel: "media" 的 21 条路由（4.26%），客户端就会另起一条独立 WS 并重走完整 Noise 握手，把单路响应预算从主连接的 64 MiB 放宽到 256 MiB，防止大媒体把聊天主通道堵死。在 Shared Agent 模式下，这条辅助连接会被直接禁用。

进到用户的云端 VM 里面，这 493 条路由由 ServiceType 0 到 5 的六个服务承接：

- daemon（447 条）：agent 主体，覆盖聊天、目标、定时任务、记忆、子 agent、Feed、Spaces、浏览器任务和连接器。
- sentinel（23 条）：出口安全代理与审批队列，对 agent 的联网、发消息、购物动作做 MITM/SNI 检查并推送审批卡。
- authd（18 条）：凭据保险库和 OAuth 回调服务，让模型在不知道密码明文的情况下调用第三方账号。
- vault（2 条）与 yolk（1 条）：分别负责磁盘 LUKS 加密状态检查和核心密钥的迁移导入导出。
- ssh_access（2 条）：给运维或开发者开调试 SSH 开关。

## 2 三层记忆系统：文件、向量索引与数据库实证

### 2.1 从 Markdown 到本地向量和 Claim

官方文档把 Muse 的记忆描述为可查看、可编辑、可遗忘的结构化系统。从一台 9 月 25 日起连续运行的单用户 VM 文件布局和 muse.db 只读查询结果来看，它的存储分成三层，真相源其实都在 Markdown 文件里。

第一层是文件层。~/MEMORY.md 只有 51 行，每轮对话都会全量注入上下文，所以刻意控制体积。按天落盘的 ~/memory/YYYY-MM-DD.md 一共有 53 份（从 9 月 25 日起），用来保存对话和事件轨迹。

另外还有 ~/memory/bank/ 四个只读主题库、~/memory/people/ 与 groups/ 的亲密度索引头部，以及 USER.md、SOUL.md、IDENTITY.md、AGENTS.md 和夜间反思生成的 ~/dreams/（含 ALIGNMENT_SYNTHESIS.md）。这些身份和规则文件大多在每轮全量注入，相当于改文件就直接改了 agent 行为。

第二层是 memory.entries 和 embeddings 构成的检索索引层。数据库里一共切出 1,301 块，其中来自每日日记的 daily 占 1,261 块（96.93%），来自 MEMORY.md 的 memory_md 占 40 块（3.07%）。

这一层的向量化全在 VM 本地跑，不调云端 embedding 接口。memory.metadata 显示召回用的是 Qdrant/all-MiniLM-L6-v2-onnx（384 维 cosine，100% 覆盖 1,301 块），重排用的是 jinaai/jina-reranker-v1-turbo-en。不过个人平时写中文内容比较多，这个英文重排模型对中文记忆的排序效果还没实测。

而且这 1,301 块的创建时间全部落在同一批 maintenance.reindex 重建时刻，说明索引层是可随时删掉重建的，Markdown 文件才是源头。

第三层是 memory.claims 结构化断言表，9 月 25 日到 12 月 9 日累计产出 229 条去重 claim（来自 104 个 run_id，平均每次运行产出 2.20 条），其中 211/229（92.14%）附带原话引用。来源上，208 条（90.83%）归为 user，21 条（9.17%）归为 observed（工具或环境观察），0 条来自 assistant 自述。并且全部 37 个 source_path 只指向日记文件（53 份日记里 37 份产出过 claim，占 69.81%），没有一条指向 MEMORY.md，因为 MEMORY.md 每轮本来就会直接塞进上下文，不需要进断言图再检索一次。

### 2.2 数据库里看到的四处落差

第一处是知识图谱其实没怎么“修图”，而是只增不改。工具说明里写新 claim 可以 supersede 旧 claim，多次提到还会 reinforce 强化，但在 229 条实证数据里，supersedes_claim_id 全部为 NULL（0%），reinforced_at > first_seen 是 0 条，只有 3 条（1.31%）event 设过 valid_until 并变成 expired。新旧记忆冲突目前并不是靠图结构替换，而是检索时一起召回，留给模型在当前轮自己判断。

第二处是 confidence 并不是独立打出来的概率。把 salience 和 confidence 做交叉统计，只存在三个严丝合缝的格子：high 对应 0.9（74 条，32.31%）、medium 对应 0.7（145 条，63.32%）、low 对应 0.5（10 条，4.37%），没有任何例外，实质上只有重要性这一个三档信号。

第三处是静默捕获不是实时落盘，而是小时级延迟批处理。session_memory_capture_deadlines 表里留着的待处理任务显示，一条 side_chat_idle 触发的截止延迟是 12,169,977 ms，也就是大约 3.38 小时后才会把这段闲聊整合进记忆。

第四处是长对话压缩 compaction 已经成了高频常规操作。agent.agent_compactions 一共记了 74 次压缩（跨越 48 个 agent），其中系统或任务主动触发的 manual（42 次，56.76%）多于撞上下文阈值的 threshold（32 次，43.24%）。撞阈值那 32 次在触发前平均上下文高达 255,743 tokens，压完平均只剩 21,594 tokens（逐次压缩比均值约 8.7%），会生成 1 万到 1.6 万字符的摘要并保留尾部平均 17.8 条原始消息。

## 3 后台自我改进与调度：一台靠自维护运转的 VM

### 3.1 27 万次请求里，聊天只占千分之一

翻开 muse.db 的 runtime.requests（9 月 24 日起全量，共 274,434 条），这里的 request 是 VM 内部细粒度的操作单位，不能直接等价于模型 token 消耗。即使按操作次数看，排名靠前的几乎全是后台自维护：

- internal.runtime_storage：122,213 条，占总请求 44.53%。
- runtime_action：53,204 条，占总请求 19.39%。
- self_improvement：49,515 条，占总请求 18.04%。
- runtime_monitoring、runtime_recovery 与 scheduler_cron：分别为 20,780（7.57%）、9,426（3.43%）和 6,933（2.53%）。
- external.hatch_chat：只有 370 条，占全部请求 0.135%（占 root 请求 0.14%）。

这台 VM 超过 99% 的操作请求都来自内部维护和后台任务，真正标记为 user_facing 的 root 请求总共只有大约 1,651 条（0.60%），后台管线真正浮到用户面前的请求从 9 月 24 日到 12 月 13 日加起来也就 67 次（self_improvement 40 次加 scheduler_cron 27 次）。

agent.agents 表里的 592 个 agent：后台自我改进是一个合计约 250 个（42.2%）的多角色分工家族（覆盖 packet、bookkeeping、memory、exec、writer 等子类型），再加上 117 个 feed_pulse 和 70 个 browser_task。

调度器 scheduler.jobs 一共有 44 个任务（系统 system-cron.d 26 个、goals 16 个、cron.d 2 个），近 7 天保留窗口（12 月 6 日起）的 471 次 job_runs 全部执行成功，主要由一个平均每 33 分钟跑一次的 cron.d 间隔任务（303 次）和每日系统批任务构成。

### 3.2 九个 Objective 的实测节奏

self_improvement.runs（只保留近 30 天，11 月 13 日至 12 月 13 日共 354 次运行）：成功 194 次（54.80%），跳过 160 次（45.20%），窗口期内 0 失败。

| Objective | 文档节奏 | 30 天运行（成功/跳过） | 跨度日均 | 平均耗时 / 平均排队 | 实测运行特征 |
| --- | --- | --- | --- | --- | --- |
| shopping | 未提 | 175（15 / 160） | 5.78/天 | 1.7s / 20.6s | 每小时尝试，91.43% 在准入阶段被 shopping_daily_cap 拦下 |
| memory | hourly | 43（43 / 0） | 1.54/天 | 193s / 18s | 信号门控，与 relationships 同刻配对，单次最长 998s |
| goals_bookkeeping | 未提 | 42（42 / 0） | 1.39/天 | 81s / 62s | 22 天活跃，固定在 UTC 3/9/15/21 四个 6 小时槽位入队 |
| relationships | hourly | 40（40 / 0） | 1.47/天 | 20s / 2.8s | 跟随 memory 触发，有新对话信号才跑 |
| alignment | nightly | 24（24 / 0） | 0.89/天 | 117s / 75s | 夜间批 03:59 UTC 入队，每个活跃日跑 2 次 |
| skill_improvement | daily | 12（12 / 0） | 0.44/天 | 57s / 220s | 约每 2–3 天随夜间批执行一次 |
| travel | 未提 | 12（12 / 0） | 0.44/天 | 0.1s / 301s | 0.1s 结束，无新信号时直接短路退出 |
| ideas | daily | 4（4 / 0） | 0.19/天 | 1,158s / 13,573s | 最重任务，均耗时 19.30 分钟、均排队 3.77 小时，接近周级 |
| studying | daily | 2（2 / 0） | 0.67/天 | 159s / 372s | 11 月 16 日后停跑，推测被合并或停用 |

一是“每小时”“每天”只是上限，不是死板定时器。memory 和 relationships 只在有新对话活动的时段成对触发，平均每天约 1.5 次，而且 memory 均耗时 3.22 分钟（最长 16.63 分钟）。daily 任务 ideas 实际 30 天只跑了 4 次，单次平均 19.30 分钟（最长 28.88 分钟，最近一次派了 9 个子 agent），排队平均 3.77 小时，被门控压到了周级。

二是先低成本判准入、再放行重任务。shopping 每小时都尝试触发，175 次里 160 次（91.43%）都在 admission 阶段被 shopping_daily_cap 拦掉，只放行 8.57%，平均 1.7s 结束，travel 没信号也是 0.1s 短路。

三是自我改进配了一套保守的实验测量层。calibration_records 从 9 月 25 日起记了 666 条校准评估，656/666（98.50%）都判成 insufficient（证据不足），只有 ideas 出现过 10 条 confounded。系统宁可不改投影文件，也不轻易把偶发信号写进长期配置。

## 4 Feed、Ideas 与主动触达：开环运转与克制推送

### 4.1 逐帖现写的 Feed 与零反馈的 Ideas

Feed 不是 RSS 聚合器，而是按用户一份自由文本 brief 逐帖现写的编辑管线。76 个本地自然日里一共跑了 341 次 feed.runs，其中系统排程 scheduled 302 次（88.56%）、用户打开页面触发的补发 adhoc_visit 38 次（11.14%），手动重新生成 1 次。成功率 337/341（98.83%），4 次失败全是 pulse:web 超时。

每次 run 平均耗时 203.6s（3.39 分钟），336/341（98.53%）会做实时搜索（平均 3.38 个查询词），最后只产出 1 篇短帖。先跑约 18.9s 的 pulse:pick 决定来源方向（web 占 95.03%），再跑约 165.0s 的 pulse:web 检索写作，输出带 kicker、why_did_i_see_this、reader_link、stake_type 等 20 多个结构化字段的内容（均长约 300 字符）。

345 条 units（含 9 篇 Getting started 种子帖）中，seen 只有 44 条（12.75%），reaction、discuss 和 share 全是 0。preferences_projection 里存着一份 869 字符的口味摘要，但 folded_through_ms 是 0，交互反馈从来没有折叠进去过，口味总结全靠周期任务从主聊天里提炼。

Ideas：ideas.ideas 一共生成了 169 个项目，其中探索组 explore 占 142 个（84.02%），只有 58/169（34.32%）带质量评分且没有任何淘汰记录。bandit_arm_state 在 20 个 domain × lane 臂上累计记下了 4,198 次曝光决策，但 terminal_rewards、terminal_observations、fast_reward_sum 和 fast_observations 四个反馈字段全是 0。用户一直没有点过采纳或明确反馈，bandit 拿不到奖励信号，只能靠 explore_floor = 3 的保底规则把八成以上的配额继续投给探索分支。

### 4.2 三条主动通道和防打扰漏斗

第一条是静默通道，Feed 新帖、Ideas 卡和夜间整理的 Goal briefing 只安静落在各自 Tab，不弹通知也不发聊天消息。第二条是用户授权的定时任务、事件 hooks 和 HEARTBEAT.md 周期清单，结果先以隐藏 handoff 回传主 agent，由主 agent 判断值不值得打扰，App 没开时才发 push（Mac 端没有原生推送权限，主要靠移动端或在线会话提示）。

第三条是系统主动消息 proactive editions。文档里的天花板是普通每天最多 2 期、含时效性最多 3 期、每期最多 8 条，还能依据自然语言写的 PROACTIVE_PREFERENCES.md 调整。

实测：conversation_follow_up_attempts 是空的（0 行），proactivity_changes 在 10 月 6 日到 12 月 8 日约 9 周一共只有 18 条记录（平均 175 字符，全部已认领并投递，大约每周 2 条）。proactivity_researcher 12 月 6 日以来建了 21 个（大约每天 3 个）负责扫描候选话题，真正拍板组版的 proactivity_selector 一共只有 2 个。绝大多数轮次扫完一圈都决定不打扰用户。

## 5 Mac 端如何充当手和眼睛：Node 遥控与数据同步

### 5.1 六源主动同步与 48 条本机命令

Mac 端里的 EndoNodeDataSyncCoordinator 在后台持续把本机数据往云端推。6 个同步源：iMessage、Mail、Calendar、Notes、Reminders 和 Contacts。开启连接器后，客户端会把历史数据分块做 backfill 上传，再用指纹哈希基线做增量 delta 推送。WhatsApp 只允许受限的只读搜索，另外还有按时间水位上传照片和视频的 MediaSync，以及经 Unix socket 连通 Chrome 扩展的本地桥。

反向：Mac 连上 VM 后会通过 client.register_capabilities 上报自己的 dataSources、deviceCommands（共 48 条）和最多 44 条控制 Muse 自身界面的 hatchAppCommands（如切换页面、改深浅色模式、控制语音通话）。云端 agent 需要动手时，沿着 Noise 隧道下行 client.invoke，交由本机执行后用 client.invoke.result 把结果和 base64 文件传回去。

本机命令例子：files.get_tags、system.notify、camera.snap、email.read、screen.snap；还有 system.run（按程序细粒度授权）、system.run_shell、system.serve_open / serve_stop、git.clone / update、files.rename 以及 computer.session / observe / control。computer.observe 在 Mac 上只传截图，辅助功能 AX 只在本地用来匹配和吸附点击位置，不直接把整棵 UI 树传上云端。

### 5.2 Mac 锁屏后，哪些任务还能继续？

已经交给云端、且不需要本机参与的任务，可以在 Mac 锁屏后继续。需要读取本机文件、操作桌面应用或让用户确认的任务，则取决于 Mac 的连接状态、系统权限和用户授权。没有在真机上逐项验证锁屏后的行为。云端任务仍在运行，不等于 Muse 仍能操作锁屏的 Mac。

## 6 隐私与安全边界：Noise 通道、CVM 与 Vesta

默认的 Standard VM 不会由 Mac 客户端验证云端硬件证明。Confidential VM（CVM）在满足启用条件时，会在客户端验证硬件证明。传输加密和硬件验真解决的是两个问题：前者保护传输中的数据，后者让客户端核实远端运行环境。

Vesta：前端打包了一个 691,866 B 的 Vesta WASM 模块，实现标准的 Ristretto255 OPAQUE 协议，外层再套一层 island HSM。用户设的 PIN 永远不出本地，服务端只拿到经过盲化和 HSM 加密的记录以及剩余尝试次数（默认 10 次），既解不开用户的 32 字节 recovery secret，也无法离线暴力猜 PIN。

agent 在 VM 内部对外发邮件、逛网页买东西的联网动作，全都经过 sentinel 服务做 MITM/SNI 检查，并生成审批卡推回客户端：约 70 个字段，4 种状态（pending、approved、denied、timed_out）、5 种范围（如单域名、整连接器、收件人）和 5 种用户决策（allow_once、allow_session、allow_always、deny、deny_always）。发邮件这类审批卡带 message_revision 乐观锁，允许用户修改正文后再放行；Stripe Link 和 Shopify 等结账卡使用 payment_revision 约束支付选择。

## 7 日常使用与机制里的几个注意点

1. 刚聊完的事不会立刻进结构化记忆图（side_chat_idle 约 3.38 小时）；本地重排用的是英文模型，中文记忆多时排序精度可能受影响，重要偏好最好让它直接写进 MEMORY.md。
2. 长期不给 Feed 或 Ideas 点反馈，推荐就会退化成无反馈循环。
3. 涉及本机文件或桌面操作的任务，先确认已授予哪些权限。需要你确认的步骤，不要当成可以无人值守。
4. 标准 VM 和 CVM 的隐私保证不在一个量级：只有切到 Confidential VM 并设好 Vesta PIN，端到端密钥和硬件报告才会在本地强制校验（前提是在云端开启了 CVM 资格）。

## 8 最终结论

- 云端常驻 VM 才是 agent 本体，Mac 端没有本地大模型权重，只通过 493 条路由（其中 195 条强制 noiseOnly）和六源后台同步充当远程手脚。
- 三层记忆以 Markdown 为唯一真相源，本地 ONNX 向量索引可随时全量重建，但 claim 图目前几乎是只增不改（229 条里 supersedes=0、reinforced=0），side_chat_idle 捕获延迟约 3.38 小时。
- 后台维护才是这台机器的主业，27.4 万次内部请求里用户聊天只占 0.135%，self_improvement 占 18.04%，靠准入限额（shopping 拦截 91.43%）和保守校准（98.50% insufficient）压住高频大开销任务，主动消息克制到约每周 2 条汇报记录。
- Mac 客户端把云端助手接到本机文件和应用上；能做哪些操作，仍取决于设备状态和用户授权。

个人建议：连接器先从只读模式开起，涉及外发邮件、消息或本地 shell 执行保留逐次审批，真的在意对话和记忆隐私再切到 Confidential VM 并设好恢复 PIN。

我是老潘，我们下期见~
