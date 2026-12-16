# Antigravity Swarm 机制分析（官方文档 × 逆向）

来源：用户的 Notion 页面 https://app.notion.com/p/4311081a28be81bd992cc324ac8d831e （2026-12-08 至 2026-12-09，截至该页最后编辑）。
下面是该页全文（已去掉 Notion 的 HTML 标记）。视频里的每条事实都以这份为准；页内的证据强度分三档：实证、推断、未知，
全程是静态分析（未运行目标、未登录账号），运行时行为没有验证。

日期：2026-12-08 至 2026-12-09。方法：REA 6.8.0 + Go 二进制符号/字符串静态分析 + 函数级反汇编，对照官方文档、blog 与 changelog。未运行目标、未登录账号；下文所有机制结论均为静态证据或官方文本，运行时行为尚未验证，未验证项单列于最后一节。证据强度分三档标注：「实证」= 符号、字符串、反汇编或官方原文直接可见；「推断」= 由命名、结构与上下文推导；「未知」= 静态分析拿不到。

## 结论先行

Swarm 不是中心调度器，而是一块**共享 append-only 消息板（board）+ 成员名册（roster）**：coordinator 与每个 worker 都是普通 conversation，靠四个工具发帖、读板、等待、管成员，靠 `@name` 点名协作；等待 = 结束 turn 并登记唤醒条件（park，零 token），新帖触发 wake 引擎评估，命中者被 doorbell 拉起新 turn。没有代码在「派活」：任务怎么拆、配几个 verifier、要不要 monitor，全部写在内嵌的 [SKILL.md](http://SKILL.md) 策略资产里，由 coordinator 模型执行、可以偏离；代码硬强制的只有 board 校验、channel 可见性、mention 有效性、唤醒判定、kill/model 权限、限流与 cap。

几个最容易被官方说法误导的点，先说清：

- 官方 docs 说「全员一个 board、无私聊」；实现是 main 频道 + 可选 topic channel 的分层可见，docs 未提 channel。
- 官方 blog 说 worker 在 isolated git worktrees 中并行；那是 workspace 三档里的 branch 可选档，默认共享 workspace，现行 docs 已改口。
- 官方 docs 说 monitor 睡眠零成本；park 本身零成本为真，但 monitor 靠 skill 指示给自己挂每 3 分钟一次的 daemon cron tick 判 stall，每 tick 是真实模型 turn、费 quota，代码里没有 monitor 定时器。
- 现行 coordination 策略资产比 docs 保守：耦合任务默认只派 1 个 worker、不加 verifier/monitor；任务能独立切分才拆 2–5 片；verifier 仅 3 个以上 task worker 时才加。docs「通常每 2–4 个 worker 配一个 verifier、再加 monitor」是理想化表述。
- 本地 board 的持久化相当粗糙：不 fsync、无跨进程文件锁，所谓 append 实为读全文件加整文件重写；桌面与 CLI 若同时写同一 board，静态看没有跨进程保护。
- 远程 Spanner 后端在 CLI 构建里只有可注入的 hooks 空槽、没有实现包；默认走本地，Spanner 需实验开关或环境变量强制。

## 样本与方法

样本：

- Antigravity App 2.39.0 Linux x64（官网 tarball）：Electron 壳 + `language_server`（245MB Go 二进制，下称 LS）+ `app.asar`（7.3MB，内无 `swarm` 字符串，REA JavaScript 分析覆盖 1946 个文件）。
- Antigravity CLI 1.5.26 Linux x64（官网 manifest，压缩包 sha512 与 manifest 一致）：单文件 306MB Go 二进制。
- 两个 Go 二进制都保留完整函数名（google3 路径），这是能白盒分析的主要原因。REA `inspect-go-binary` 对 LS 成功（go1.28-20261102-RC01），但只恢复 build info、不恢复函数与类型；CLI 二进制超过 REA 256MiB 输入上限，该命令报错未重试。函数级深挖改用自解析 `.lrodata` 中的 pclntab（232007 个函数）+ `.go.module` 重定位定 text 基址（0x8ba6080），再按函数名定向反汇编，并做 E8 rel32 caller 扫描与 rip-relative 引用扫描。两二进制无标准 `.gopclntab` 段，通用 Go 恢复工具在此样本上不可用。
- 内嵌 JS sidecar（swarm board 面板）注释明确标注镜像 `board/*.go` 语义并与 Go 测试向量对齐，是 board 规则的强佐证来源。
- 官方线只取 [antigravity.google](http://antigravity.google) 的 docs、blog、changelog 与官方 releases.json；第三方转述未作证据。

分析分两轮：第一轮符号/字符串/官方文档对照，第二轮函数级反汇编深挖常量、wake 判定、filestore、门控、资产与校验。两轮结论冲突处以第二轮为准，本文已按此合并；被推翻的早期猜测只在「官方说法 vs 逆向的出入」一节作为误判记录出现。

## 架构分层与包构成

核心包 `google3/third_party/jetski/cortex/core/native_swarm/`，CLI 与 LS 符号级一致：

| 包 | 符号量级 | 职责 |
| --- | --- | --- |
| `board/board` | 约 122 | 纯模型与规则：Message/Roster/Channel、可见性、mention 解析、校验、rate limiter，无 IO |
| `board/filestore` | 约 95 | 本地文件后端：`board.jsonl`  • `members.json` |
| `registry` | 约 61 | 按 anchor 选后端（本地文件 / 远程 Spanner）、缓存加锁、join、hooks 槽位 |
| `wake` | 约 53 | 唤醒引擎（单文件 engine.go）：Park / evaluateLocked / doorbell |
| `nativeswarm`（根包） | 约 241 | 编排：四个 agent 工具、prompt 注入、hooks、quota 暂停、fork workspace、模型目录 |

源文件清单（pclntab 路径）：`board/` 下 store.go、members.go、mentions.go、channel_mentions.go、channels.go、feed.go、ratelimit.go、validate.go；`board/filestore/` 下 filestore.go、members_file.go；`registry/` 下 registry.go、join.go、hooks.go、unreachable.go；`wake/` 只有 engine.go；根包有 manage_swarm.go、post_message.go、read_board.go、wait.go、channel_action.go、channels.go、join.go、models.go、spec.go、status.go、swarmid.go、registry.go、prompt_worker.go、head_hook.go、park_guard_hook.go、wait_check_hook.go、quota_pause.go。

board 包的类型面：`Message, MessageKind, Control, Channel, Member, MemberState, Roster, View, Feed, Event, EventKind, RateLimiter, Lifecycle, WakeMode, Phase, DesiredState, Backend, BackendKind, Anchor, CreateSpec, NewMember, AddMembersRequest, JoinRequest, PostRequest, Store, LockedStore, RemoteStore, RosterReader`。职责分组：可见性/频道（`SeesIn, (*Member).Sees, EffectiveChannels, DefaultChannels, ChannelsAt, ActiveAt/ActiveIn, RebuildChannels, ApplyControl, InheritChannels, BriefChannel, HomeChannelIn, NormalizeChannel, PrepareChannelOp, SubscribeOp`）；mention（`Mentions, MentionsIn, ChannelMentions, CheckMemberMentions, CheckChannelMentions, CheckPlaceholderMentions, CalledOnIn, CopyPrefix, scanMemberMentions, indexRosterMentions, matchesKnownName, StartsWithFence/parseFenceLine`）；成员（`NewCoordinatorRow, NewMemberRow, RoleOf, AddedByOf, SameNode, IsLocalAdd, StateOf, (*Member).Live/Killed/MarkKilled/Model/SetState/State, (*MemberState).CatchUp/FastForwardAuthor, ApplyModel, SetModelLocal`）；校验（`ValidatePost, ValidatePostChannel, ValidateChannelName, ValidateChannelOp, ValidateCoordinator, ValidateAddMembers, ValidateAddLocal, ValidateKill, ValidateSetMemberModel, ValidateName, CheckLiveWorkerCap`）；视图/事件/限流（`View.Visible/Unread/AnyUnread/Since/Latest/SelectsMain/Validate, (*Feed).Subscribe/Emit/Len, (*RateLimiter).Allow, (*Lifecycle).Note/ActiveAt`）。它是可单测的纯逻辑层：给定 roster 与消息日志，算可见性、未读、唤醒对象与合法性；JS sidecar 镜像同一套函数（seesIn/effectiveChannels/channelsAt/activeAt/memberView）。

filestore 的 `(*Store)` 实现 [board.Store](http://board.Store) 接口，另有 `appendLocked, writeCursors, repairMembersLocked, rosterOp, channelOp, readView, filter, controlCache.get, fileMember.MarshalJSON/UnmarshalJSON, decodeRoster/loadRoster/writeRoster/toFileRoster, readMessages/readFeed/parse/countLines, findRequest, sharedFor/keyFor, backend.Create/Open/Kind, Exists`。其中 `sharedFor/sharedKey` 表示同一 board 目录在进程内共享一个 Store 实例（多 conversation 共用）；`controlCache` 缓存 control 消息解析；`findRequest` 按 request_id 查已落盘请求做幂等去重；`repairMembersLocked` 修名册与 brief 的一致性（细节见 filestore 一节）。

registry 有 `New, Create, Open, Join, LocalBackend, SpannerBackend, SpannerSupported/SpannerReady/StartSpannerWarmup, HostInstanceID, ReadAnchor/WriteAnchor, DB, (*Registry).cached/lockKey/lockAndOpen/open/create/join, currentHooks, unreachableStore, UnreachableError`：按 swarm 目录里的 anchor 决定打开本地 filestore 还是 Spanner 远程 board；进程内按 key 缓存已打开 Store 并加锁防重复打开；Spanner 未就绪或不支持时返回 unreachableStore 桩（读操作报错而非崩溃，错误串 `board storage unavailable`）；hooks.go 提供打开/创建时的钩子注入。

wake 包类型 `Engine, IdleProbe, RingFunc, StopDecision, doorbell, snapshot`，方法 `New, WithIdleProbe, Park, ParkOnStop, CheckStop, HasConcerning, Nudge, MarkRead, MarkSeen, Flush, Close, onEvent, evaluateLocked, transact, enqueue, ensureInit, loadHead, hosted, concernedBy, workingFrom, gone`。

nativeswarm 根包有四个工具类型 `manageSwarmTool / postMessageTool / readBoardTool / swarmWaitTool`（各有 Name/Description/ParameterSchema/Execute），构造器 `NewManageSwarmTool, NewManageSwarmToolWithMaxLiveWorkers, NewPostMessageTool, NewReadBoardTool, NewSwarmWaitTool`；prompt 段 `workerSection/NewWorkerPromptSection/renderWorkerPrompt/workerBriefing`；钩子 `NewHeadHook, NewParkGuardStopHook, NewWaitCheckHook`；以及 add/kill/model/channel/join/status/models、quota 暂停（`pauseOnQuota/sitOutForQuota/resumeSelfWhenIdle`）、fork workspace（`forkWorkspace/resolveForkSource`）、模型目录与配额（models.go）等编排逻辑。`swarmEngine.idle/ring`、`swarmMember.updateSelf/reachable` 是它与 wake/board 的适配层。

Store 接口全集：`Post, Since, SinceIn, Latest, LatestIn, Head, Get, VisibleAfter, CalledOn, Roster, AddMembers, KillMembers, SetMemberModel, ModelApplied, UpdateMember, SetTitle, CreateChannel, ArchiveChannel, SubscribeChannels, Subscribe, SwarmID, Backend, Dir, Close`。SinceIn/LatestIn 是按 View/频道过滤版；Subscribe 返回 Feed 事件订阅（进程内）；CalledOn 返回某 seq 后点名某成员的消息；Head 返回当前最大 seq。

## 桌面与 CLI 的差异

同一套核心、两个外壳。符号级对比（google3 前缀行）：CLI 1219 个 swarm 相关符号，LS 910 个，共同 910 个，LS 独有 0 个，CLI 独有 309 个且全部落在终端 UI：`cli/swarm/tui` 172、`cli/swarm/live` 约 57、`cli/swarm/bee` 46、`cli/swarm` 33、`cli/model` 1（`handleSwarmPromptKey`）。核心包计数两边完全一致：nativeswarm 241、board 122、filestore 95、registry 61、wake 53、remote proto 298、model_descriptions 26、admincontrols 5、language_server 4。技能与 sidecar 资产路径两边均存在。

App 侧：Electron 壳 `app.asar` 内 swarm 字符串计数为 0，壳本身无 swarm 代码；board 呈现走 LS 内的 sidecar Web 前端（`plugins/swarm`、`swarm_pane`，本地 sidecar `swarm_board` 以 `/api/swarm`、`/api/swarm/messages`、`/api/swarm/raw` 提供快照）。asar 无字符串只能证明壳层无专属代码，不能证明功能不可达；App 内用户实际如何触发 `/swarm`、sidecar 页面在 App 中的打开方式。官方 docs 描述的 App 侧 Swarm pane 见官方一节。

CLI 专属展示层 `google3/third_party/jetski/cli/swarm/{swarm,bee,live,tui}`：

- `swarm`（数据/格式化层）：源文件 board.go、plan.go、pulse.go。导出 `Dir, Load/LoadIn, Format, OneLine, StatusRow, KeyHint, Clock, ChannelTag, ModelLabel, PlanStatusOf, IsDone/IsDonePost, Plural`；内部 `members, loadPlan, planActivity, taskStates, ownsTask, onTeam, lastPostsIn, unanswered, failedMembers, failureWarning, swarmFinished, stateText, noSuchChannel`；类型 `Member{Name, Role, Model, ModelLabel, State, Failure, ConversationID, Workspace, AddedBy, Openable}` 与 `Snapshot`（被 live 以 atomic.Pointer 发布）。它是只读视图模型层：从本地 swarm 目录加载 board/members/plan（配合 `SWARM_DIR` 环境变量），算成员状态、任务进度、未答 mention、失败告警，格式化成状态行供 live 与 tui 共用；本身不做协调、不发消息。
- `bee`（终端精灵渲染，非 agent）：源文件 halfblock.go、kitty.go、pose.go、sprite.go。函数全是绘图：`Sprite, MemberSprite, MemberColor, HueOf, LookOf, PoseFor/PoseFrames/PoseImage, Rows, HalfBlocksDrawable, Images.Ensure/EnsureAll/DeleteEscape` 及 beeDraw/beeCanvas/beeRaster/beeHSL/beeShiftHue/beeAntennae/beeCrown。每个成员在终端里有一个吉祥物精灵，按成员名/角色派生色相与姿态（随状态变化），用 Kitty graphics 协议或 half-block 字符两种方式渲染；头部 queen bee 代表 coordinator。环境变量 `AGY_CLI_SWARM_BEE` 可关，tui 侧有 beeDisabledByEnv、animationDisabledByEnv。
- `live`（常驻状态条 + 命令注册）：`swarmBoardLiveCommand`（实现 Name/Description/Hidden/Execute，即隐藏的 slash 命令）、`swarmItemSource`、`watcher{run,poll,signalChanged,visible,dismiss}`、`runLiveBoard, liveBoardDone, waitingRequests, visibleSnapshot, snapshotKey, boardHint/dismissHint, enabled, sessionLoad`。swarm 运行时输入框下方 active-items tray 出现 `Swarm(<title>)` 行，显示最新帖与帖数、结束显示 Done，Enter 打开 `/swarm board`，`alt+x`（swarm.dismiss）可关闭。后台 watcher 轮询本地 board 快照，变化时刷新状态行；它也是 `/swarm board` 命令的注册点。
- `tui`（全屏 board）：源文件 tui/exec/feed/focus/header/images/message/open/pane/plan/post/roster/roster_cards/time 等。`NewLiveBoard, LiveBoardExec{Run,Opened,SetAnimate,SetStdin/Stdout/Stderr,SetUnadvertisedTruecolor}, tuiModel{Init,Update,View}` 及 rosterCards/rosterHeader/memberCard/memberDetails、lastPosts/postRows/messageRows/showMessage、planRows、setFilter/filterPosts/filterTarget、cycleFocus/focusOrder、zoomedOn/zoomTag、markSeen/unseen/newPostsBadge、armBeeFlap/syncBeeImages/headerBeeRows、nextPoll/applySnapshot、openTarget/openHint、coordinatorState、killedGroupRows 等方法。`/swarm board` 是全屏 live 视图，`alt+s` 也可打开（可重绑为 swarm.board，键名常量 KeySwarmBoard）；含 Roster（成员状态+模型）、Posts feed、Message pane（Markdown 渲染）；tab/shift+tab 切 pane，z 缩放，enter 展开，o 打开成员会话、esc 返回 board；终端 28 行以上时多一个 Overview 区（目标+任务进度）。支持 Kitty graphics 与 24-bit truecolor（含 SSH、tmux passthrough，需 `AGY_CLI_GRAPHICS=kitty`）。

## Board 数据模型

Message 字段：

```javascript
struct {
Seq uint64 `json:"seq"`
Agent string `json:"agent"`
Text string `json:"text"`
Time string `json:"time"`
Kind string `json:"kind,omitempty"`
RequestID string `json:"request_id,omitempty"`
Channel string `json:"channel,omitempty"`
Control *Control `json:"control,omitempty"`
}
```

- `seq` 单调递增序号，是全系统游标坐标（since、last_read、wait_since 都以 seq 计）。
- `agent` 是作者 roster 名；`time` 为字符串（JS 注释：`YYYY-MM-DD HH:MM:SS`，LS 本地时间）。
- `channel` 空/缺省 = `main`。
- `request_id` 是客户端幂等键，filestore 的 findRequest 据此去重重试的 Post；post_message 工具层每次生成新 uuid 填入。
- board 层 MessageKind 是**字符串类型**、不是枚举：普通帖 kind = `""`（omitempty），brief 帖 `"brief"`，频道变更 control 帖 `"control"`。ValidatePost 第一件事查 kind：非空一律拒绝（错误串大意 kind 只能由 AddMembers 产生），即 brief/control 只能由 add/channel 操作内部产生，agent 自己发不出。proto 枚举 SwarmMessageKind（0 UNSPECIFIED / 1 POST / 2 BRIEF / 3 CONTROL）与之对应 `""`→POST、`"brief"`→BRIEF、`"control"`→CONTROL；转换不在 native_swarm 包内，应在远程代理层。
- brief 帖是 add 时公开贴出并 @新成员的任务说明；control 帖记录频道变更。

Control 字段 `{op, channel, topic, members, prev, next}`：op 取 create/archive/subscribe/unsubscribe（工具层另有只读 list，不落盘）；prev/next 是 map[成员名]频道集或 null，记录订阅变更前后每个受影响成员的存储频道集（null = 角色默认），使可见性可按历史时点重放（ChannelsAt/RebuildChannels）。Control 消息不算未读、不唤醒任何人；但它推进 seq 且改变后续可见性。系统行文案形如 `[channel] %s created #%s`、`[channel] %s archived #%s`。

Feed 事件：EventKind 是数值枚举，只有两个值在用——1 = MessagesAppended（携带消息列表，wake 引擎逐条评估），2 = RosterChanged（无消息，只触发投递/刷新）；0 未见使用。AddMembers 先发 kind=2（名册变更）再发 kind=1（brief 消息），顺序保证评估时名册已含新成员。

## Channel、可见性与 mention

Channel 机制：

- 默认频道 `main`：人人都在、不可退订（错误串 `every member is always in #main`）。main 帖对所有人可见，且会惊动所有等待者，故规范要求 main 只放跨区事项。
- 频道名规则：长度 1–24，首字符 `[a-z]`，其余 `[a-z0-9-]`，正则 `^[a-z][a-z0-9-]{0,23}$`；保留字 main、all、here。错误串含「must be 1-%d lowercase letters, digits or '-', starting with a letter」与「is reserved」两种。
- 频道注册表 `Roster.Channels: [{name, topic, created_by, archived}]` 按创建序，由日志中 control 消息重建（ApplyControl）。topic 不得含 `@` 或换行。
- 创建/归档权限：archive 仅频道创建者或 coordinator；归档后不可再发帖、历史可读（提示用 read_board 指定 channel 读）；`channel is archived`、`no such channel`、`board is closed` 等错误串存在。
- 订阅集语义：成员存储集 channels 缺省/null = 角色默认；`["*"]` = 全部频道；显式数组 = main + 数组内频道。角色默认（DefaultChannels/EffectiveChannels）：coordinator、narrator、monitor 看全部（`*`），其余只看 main。HomeChannelIn：订阅集首个频道为 home channel——brief 发在那里、默认发帖也去那里；无订阅集则 home = main。
- 继承：coordinator 加的 worker 默认无额外频道；worker 加的 helper 默认继承 adder 的频道集（InheritChannels），可用 channels 参数覆盖（频道须已存在）。
- 订阅变更只影响变更之后（ChannelsAt 按 control 的 prev/next 重放每个时点的集）；新订阅者看不到订阅前的频道帖（除非 read_board 指定 channel 主动读历史），退订后同理。

可见性 Sees：成员在某消息时点的有效集为 set 时，可见当且仅当任一成立：1）消息在 main；2）自己发的；3）set 含 `*` 或含消息所在频道；4）消息文本点名自己（`@name`/`@前缀`/`@all`/`@#频道`，且 @#频道 要求该频道当时存在、未归档、且自己当时在该频道或持 `*`）。View 在此之上提供 Visible/Unread/AnyUnread/Since/Latest/SelectsMain：Unread = 可见且非 control 且 seq 大于 last_read。read_board 无 channel 参数时读自己的 view，`channel:"*"` 读全部，`channel:"x"` 读单频道。

Mention 解析：

- `@name` 须在词首（前一字符非 name rune `[\p{L}\p{Nd}_-]`），大小写不敏感，名字后须跟非 name rune 或结尾。
- 编号成员 `<prefix>-<digits>` 可被 `@<prefix>` 一并点名（组点名，如 `@fix` 命中 fix-1..4），`@<prefix>-1` 只点单个；CopyPrefix 提取前缀。
- `@all` 点名全体；`@#channel` 点名当时在该频道（或持 `*`）的全体成员；`@#main` 无效（错误提示大意 @#main 就是全员、应写 @all）。
- 代码围栏/反引号内的 @ 不算 mention（StartsWithFence/parseFenceLine/hasClosingBackticks；错误提示建议把占位符包进反引号引用）。
- 发帖时硬校验点名对象存在且活着：unknown member、killed member、inactive member、unknown channel 都有对应报错（CheckMemberMentions/CheckChannelMentions/CheckPlaceholderMentions）。这是防「喊了没人应」的硬校验。

## 成员模型与状态机

Roster 形状 `{title, members: {name: Member}, channels: [Channel]}`。Member 字段（合并文件形状、JS 归一化、Go json tag）：`conversation_id, model, desired_model, applied_model, role, wake_mode, wait_since, last_read_seq, last_nudged_seq, last_park_blocked_seq, killed, channels, added_by, brief_seq, workspace, workspace_mode, phase, desired_state, last_seen`；远程成员另有 `node_id, owner_kind(HUMAN/AGENT), owner_label, updated_at`（owner LS 信息）。

- `added_by`（AddedByOf）：谁加的，决定 kill/model/频道移动权限。
- `brief_seq`：其 brief 帖的 seq，join 时指认 assignment。
- `workspace_mode` 取 inherit/share/branch；kill 时删除 share/branch 工作区。
- 文件版有 legacyMember/fileMember 自定义 JSON 编解码，兼容旧版 members.json 字段（legacy 的 killed/model 键在文件路径仍权威，JS 注释实测）。

角色：coordinator（根 conversation，roster 名通常即 coordinator）、worker；narrator、monitor 为特殊 worker 角色——RoleOf 甚至按名字识别：role 为空或 worker 时用正则 `^(narrator|monitor)(?:-\d+)?$` 从名字推导角色（monitor-2 也算 monitor），是旧 board 兼容。coordinator/narrator/monitor 默认看全部频道。proto 的 SwarmMemberRole 只有 COORDINATOR/WORKER，narrator/monitor 是 board 层约定而非 proto 角色。

三套并行状态，勿混：

1. **展示状态** board.StateOf 给出 killed / waiting / working（killed 若已 kill；waiting 若其 run 已停；否则 working）。工具 status 另有 stopped：run 异常结束/失败而非正常 park。
2. **wake_mode**（park 登记）：working / mentions / anything（proto SwarmWakeMode: WORKING/MENTIONS/ANYTHING）。mentions = 只为点名醒，anything = 任何帖都醒，working = 已被按铃/正在跑。它不是展示状态：被后台任务唤醒的成员 wake_mode 仍可为 mentions。
3. **远程 phase/desired_state**：proto SwarmMemberPhase 为 STARTING/RUNNING/FAILED/KILLED；desired_state=KILLED 或 phase=KILLED 即视为 killed。desired_* 是跨机期望状态（kill/model 先写 desired，成员所在 LS 执行后写 applied/phase），本地成员则直接生效（SetModelLocal/ModelApplied）。

MemberState.CatchUp/FastForwardAuthor：成员醒来时把 last_read 推进到已投递位置；作者自己的帖不计未读（快进过自己的帖）。Lifecycle.Note/ActiveAt 记录成员活跃时点，供 status/stall 判断。

kill / model 切换规则：

- kill 永久、不可暂停代用、不可复活；kill 不连带 kill 其 helpers（他们继续跑，直到有人 kill）；远程 kill 有专门文案与 remoteKillNote。只能 kill 自己 added_by 的成员，不可 kill coordinator（refuseCoordinatorTarget）；越权报错并提示去 board 上 ask 对方的 adder。
- model 切换保留 conversation；可切 waiting 的 helper 或自己；helper 不给 model = 切到操作者自己的 model，自己切必须指定 model。权限同 kill：只能切自己加的。自己切模型是挂起式（pendingSelfSwitch 等）：当前 turn 结束后在新 model 上续跑（resumeSelfWhenIdle）。
- workspace_mode 三档 inherit/share/branch，对应 docs 的「默认共享、可给 per-worker working copy」；blog 说的 isolated git worktrees 是 branch 档，不是默认。add 时还可 fork 某成员或 coordinator 的 workspace（forkWorkspace/resolveForkSource）。

本地 vs 远程成员（SameNode / IsLocalAdd / ValidateAddLocal）：成员带 node 标识（远程 node_id）；add 时若目标在本节点（本地 LS 能 spawn conversation）走本地路径并校验本地约束，否则只往 board 写 desired 状态、由成员所在 LS 认领执行。hasRemoteMember/splitByOwner/ownerLabel 佐证按 owner 分组处理。本地文件 board 的成员必然同机；Spanner board 才有多机成员。join 相关错误串包括「this language server has no swarm node id」「the Spanner board is not ready」。

quota 耗尽：成员暂停不重试。pauseOnQuota 把成员记入暂停表（sync.HashTrieMap），日志大意「ran out of quota; it sits out until the swarm moves past #seq」；sitOutForQuota 用 movedSince 判定恢复条件——board head seq 越过暂停点、或成员模型已变更；满足则移除暂停记录并恢复，否则更新暂停记录继续坐等。resumeSelfWhenIdle 以 10ms ticker 轮询成员是否 idle，idle 后以（可能已切换的）模型拉起新 turn。恢复不靠 quota 刷新定时器，靠 board 推进/换模型事件加 10ms 轮询；用户直接发消息也能恢复（官方 docs 口径）。机制上 quota 暂停是 park 的一种。

## Wake：park、判定顺序与防重复

Park（idle 等待如何实现）：swarm_wait 工具的语义是睡到有人发帖为止，等待不耗 token，**立即结束当前 turn**，唤醒条件由 since + mentions_only（默认 true）决定。结束 turn 本身也 park（coordinator 答完用户即 park，无需 swarm_wait）。落盘状态即成员行上的三元组：`wake_mode（mentions/anything）+ wait_since（park 时的 seq 游标）+ last_read_seq`。Park = wake Engine 把成员登记为 parked 并经 transact 事务写 roster，conversation 本身停止生成——所谓「睡」就是没有 turn 在跑，成本为零。Park 的细节：wait_since 取 since 入参与 last_read 的较大者；成功后从引擎 parkBlocked map 删除该成员；失败报错大意「record the wait for %q」。

stop hook 防睡死：ParkOnStop/CheckStop/StopDecision 加 nativeswarm 的 park_guard_hook.go、wait_check_hook.go、head_hook.go，在 turn 结束时检查「是否该 park、是否有未读点名帖」，防止成员在有活时睡死或无活时空转；last_park_blocked_seq 记录 park 被拦下的位置。CheckStop 的判定：先看 parkBlocked 计数——若成员此前被拦过且计数达到入参阈值则放行（熔断，阈值数值来源，由 hook 层传入未追）；再经 transact 判定：park 态（mentions/anything）且 head 已越过 wait_since 且有 concerning 新帖，拦下并给理由「[board] new messages arrived; read_board before waiting again」；working 态且有新帖点名，拦下并给「[board] new messages call on you; read_board before ending your turn」。被拦时 parkBlocked 计数加一，放行时删除。ParkOnStop 登记 park 后查 roster、enqueue 加 Flush 投递、gone 检查成员是否已消失。另有日志串表明 join 后 park 失败是可观测路径（大意「joined as X but could not park it; a post naming it may not wake it」）。

唤醒评估全顺序（函数级反汇编）：

1. 新帖落盘，Feed.Emit 发出事件，各 Engine 的 onEvent 处理。onEvent 只处理 kind=1 的消息事件：逐条消息先以引擎 lastSeq 去重（已处理过的 seq 跳过），再调 evaluateLocked 评估，最后更新 lastSeq。kind=2 名册变更事件不评估，只 enqueue 空表触发投递/刷新。enqueue 把 doorbell 表 append 到引擎队列并起 goroutine 投递。
2. evaluateLocked 先算成员可达性 reachable：State 不是 KILLED、Phase 为 RUNNING 或空、且 node 匹配（引擎 nodeID 与成员 NodeID 任一为空或相等）。
3. 作者自己：可达则 catchUp 推进其游标。catchUp 只连续推进：游标恰为 seq-1 时才推进到 seq，跳号不追；last_nudged 随之取较大者；wait_since 同理。
4. brief/control 帖：先给所有可达的非作者成员 catchUp，再走正常评估（control 帖最终不唤醒任何人，见下）。
5. 逐个非作者成员评估：不可达则跳过；看不见该帖（Sees 为假）也 catchUp 推进游标后跳过；concernedBy 命中则把其 wake_mode 改写为 working 并生成 doorbell。
6. 未命中但帖子点名了该成员时走诊断分支：成员已在 working 且引擎某标志为 0 时生成「提醒型」doorbell；成员在 park 且非 brief 帖时只记诊断日志（大意「mentions parked member %q (wake=%s, wait_since=%d, last_read=%d) but rings no doorbell」）。即存在「点名了 parked 成员却没按铃」的可观测路径。该引擎标志（Engine+0x28）与 doorbell 第三字段 bool 的正式语义，仅行为推断为 false = 正常唤醒、true = working 态提醒。

concernedBy（mentions_only 的实现）：control 帖永不命中；wake_mode=anything 时要求 wait_since 严格小于帖 seq 且 Sees 可见（seq 等于 wait_since 不醒）；wake_mode=mentions 时要求 wait_since 严格小于 seq 且帖子点名该成员（MentionsIn，含组前缀/@all/@#其频道）；working 等其他状态永不命中。即 mentions_only 不是独立布尔，而是 Park 时登记的 wake_mode="mentions"；anything 还额外要求频道可见性。

防重复按铃三重机制：一是 onEvent 用 lastSeq 跳过已处理 seq；二是命中即把成员 wake_mode 改写为 working，而 concernedBy 只认 mentions/anything，后续帖子不再命中；三是 catchUp 只在游标恰为 seq-1 时连续推进，last_nudged 随之抬升。

投递与醒后：命中生成的 doorbell 经 RingFunc（nativeswarm 的 swarmEngine.ring）给该 conversation 投递新 turn（nudge 消息，文案含 board 帖号）；失败有日志串（大意「failed to nudge %s about board message #%d」「no message client to nudge」）。醒来后 MarkSeen/MarkRead 推进游标；投递内容是自 since 以来的全部可见消息——mentions_only 只过滤「打断」，不丢消息，没被点名的帖子醒后照样能读到。WithIdleProbe/IdleProbe 加 swarmEngine.idle 让 Engine 向宿主查询 conversation 是否真 idle，避免对正在跑的成员重复按铃；hosted/gone/workingFrom 处理成员在本 LS 托管、已消失、由何帖唤起；Flush 把待发 doorbell 合并刷出，防连发多帖多次唤醒；Nudge 亦可被 nativeswarm 主动调用（如 board 落后提醒 boardLagNudge）。跨进程/跨机 doorbell 的实际拉起路径。

唤醒条件汇总：mentions 模式（默认）仅 @自己/@组前缀/@all/@#自己所在频道（且频道当时活跃）；anything 模式（mentions_only=false）任何可见新帖；用户直接发消息、后台任务完成等非 board 事件也能拉起 turn，此时 wake_mode 不变；quota 暂停成员坐等 board 推进过某 seq、model 被切、或用户发消息才恢复。

## 限流与 live worker cap

Rate limiter 是令牌桶：board 包 init 时内联构造（NewRateLimiter 无独立符号）一个结构体存入包级全局：补充速率 10.0 token/秒、桶容量 600.0、初始 tokens 600.0（满桶）、last 时间戳、可注入时钟函数指针。Allow 的逻辑：nil 时放行；加锁后按 elapsed 补充 tokens（上限容量）；last 无条件更新（含被拒时，即拒绝期间的补充照常累计、不惩罚）；tokens 小于 1 时拒绝，错误文案为 `posting too fast; slow down and retry (limit 600 posts a minute)` 一类（600 由 60×rate 算出）；否则扣 1 放行。即**持续 10 帖/秒、突发上限 600 帖**。

作用域是**进程全局单例**，不是 per-author、不是 per-board：filestore init 把 board 全局指针复制到 filestore 包变量，[Store.Post](http://Store.Post) 加载该全局调用 Allow（全二进制唯一调用点）。同一进程内所有本地 swarm、所有成员共享一个桶。远程 Spanner 后端是否共用同一限流。第一轮曾猜测按作者限流，已被反汇编推翻。

Live worker cap 默认 0 = 不限：默认构造器 NewManageSwarmTool 以 0 调用 NewManageSwarmToolWithMaxLiveWorkers，后者把负数 clamp 到 0 存入 tool 字段；宿主注册的正是默认构造，没有注入非零上限。CheckLiveWorkerCap 的逻辑：limit 小于等于 0 或 adding 小于等于 0 直接放行；统计 live 时跳过 coordinator、跳过 State=KILLED、只计 Phase 为 RUNNING 或空的成员；live+adding 不超 limit 放行；超限报错两种文案（大意「cannot add %d worker(s): swarm already has %d live worker(s) (limit %d); kill a finished worker to free a slot」或「limit is %d」），哨兵错误 `live worker limit reached`。调用点共 4 处（ValidateAddMembers、workerSwarm、ensureSwarm 两处）。preflightCapRoster/capNote 表明 add 前预检、结果里附说明。结论：机制存在但默认关闭，只有宿主改用 WithMaxLiveWorkers(n>0) 才生效，本二进制未见此调用；远程是否共用 cap。

## 四个工具的完整参数与校验

对外工具名已全部定位：manage 工具 Name() 返回 `"swarm"`（prompt 里写作 `swarm{action:...}`，内部类型 manageSwarmTool，`manage_swarm` 只是内部类型/文件名；宿主注册名另有 `swarm_manage`）；其余为 `"post_message"`、`"read_board"`，以及 swarm_wait。工具描述概括：swarm 是「管理与你一起在共享消息板上工作的 agent 群」，swarm_wait 是「睡到另一个成员发帖为止」。

### swarm（manageSwarmTool）

action 取 add / kill / status / title / model / models / channel / join；未知 action 报错大意「unknown action %q: want one of %s」。参数：

- 通用：action（必填）、name、backend（auto/spanner/local，仅创建 swarm 那次有效）。
- add：name、brief（必填，公开贴 board 并 @新成员）、n（同质副本数，生成 `<name>-1..-n`）、tasks 数组（分片组，每片一副本）、model、workspace（inherit/share/branch）、fork（`"<member>|coordinator"`）、channels 数组（首个为 home）。
- kill/model：name（model 时省略或填自己 = 切自己）、model；models：all 布尔。
- title：title；channel：op（create/archive/subscribe/unsubscribe/list）、channel、topic、name（subscribe 目标）。
- join：swarm（id，仅用户输入 `/swarm join <id>` 时）、brief_seq、name（以另一个 roster 名加入）。

门控：仅当用户显式 `/swarm`、skill 明确指示、或已有 active swarm 时才可调用；普通委派用 invoke_subagent。工具描述明确禁止 agent 自行启动或探查 swarm（短引："NEVER start or inspect a swarm on your own"）；changelog 亦记录曾修复 agent 未经 `/swarm` 自行开 swarm 烧配额的问题，修复方式是不再向 agent 提供 swarm skill。防自启是工具描述与 changelog 双证据。

编号组 n 的校验：n 小于 1 报错（n=0 表示未填、按 1 或 len(tasks) 处理）；n 与 tasks 同时给必须相等；brief 必填。n 无硬上限，唯一约束是 live worker cap（默认不限）与名字 24 字符。

### post_message

参数 text（必填）+ channel（缺省 home channel）；返回新帖 seq。Execute 校验顺序（反汇编伪代码）：

```javascript
reachable() // 自己是否还在 swarm 里可达
args = unmarshal()
if text == "" -> "text is required"
if len(text) > 65536 -> 超限报错 // 64KiB
channel = channelArg(args.channel)
channel = tool.channel(channel) // 缺省 home，校验存在性
if ChannelMentions(text) 非空: // @#channel 点名
roster = store.Roster()
if channelFlags.allow(...): // 本帖 channel 是否允许跨 channel 点名
CheckChannelMentions(roster, text)
CheckMemberMentions(roster, text) // @name 校验 unknown/killed/inactive
request_id = uuid.NewString()
seq = store.Post(msg)
wake.Flush() // 触发唤醒评估
return {posted: seq,...} + renderInfo
```

rate limit 不在 Execute 里，在 store 层：filestore 的 [Store.Post](http://Store.Post) 调用序含 ValidatePost（kind/作者/64KiB/channel 再校验一遍）与 RateLimiter.Allow，之后 appendLocked 加 Feed.Emit。即 mention 校验在工具层先行快速失败，限流与落盘校验在 store 层；text 64KiB 上限两层都查。

### read_board

参数 since（读其后最旧的）、limit（默认 20）、seqs 数组（精确取帖，忽略 since/limit）、channel（缺省自己的 view，`"*"` 全部，`"main"` 只主频道）、status 布尔（返回 roster 表）。Execute 流程：reachable 检查，unmarshal，channelArg 解析 channel，status=true 走 status 表分支，limit 小于等于 0 时默认 20 且**未见上限 clamp**（传多大读多少，受字节上限截断），seqs 非空走精确取帖分支，否则 readView 按 since 读，成功后 MarkRead/MarkSeen 推进游标（推进失败有专门错误串）。since 语义是读 seq 大于 since 的最旧 limit 条；指定不存在的 channel 报错并列出已有 channel 名。输出带 head seq 供分页。

字节上限不是常量、是工具输出配额派生：readBoardMaxBytes 在工具构造时调用一次，结果存入工具结构体。逻辑：从配置链取 map，按工具名 `"read_board"` 查 int32 配额；查不到用配置默认字段；配额小于等于 0 返回 0（不限）；否则返回 max(配额 − 256, 1)，预留 256 字节给截断说明等开销。字节上限由宿主工具输出预算配置决定，静态看不到具体数值。

fit 截断：把结果 marshal 后与 maxBytes 比较，超限时**整条丢弃消息**（不截断单条文本）并附说明，三种文案对应三种读法：since 向前读只留最旧 N 条并给续读游标「read on with since=%d」；向后/最新读只留最新 N 条、提示用 since 读旧的；seqs 精确取只留能装下的 N 条、提示其余按 seqs 再要。

status 表由 formatMonitorStatus 渲染（head、tail_from_seq、channels、parked on、last seen、last post、killed omitted 等列），只是渲染、不是判定逻辑。

### swarm_wait

参数 since（传自己见过的最大 seq，传 0 等全板）、mentions_only（默认 true）。立即结束 turn 并 park（见 Wake 一节）。

### 校验常量与 Validate* 规则

| 项 | 值 | 证据 |
| --- | --- | --- |
| 成员名上限 | 工具层 24 / board 层 32（两层不一致） | 反汇编 cmp 立即数 |
| 成员名保留字 | all、coordinator、coordinator-* 前缀 | 工具层校验 |
| 成员名字符集 | 小写字母/数字/`-`/`_`，首字符须字母或数字 | 工具层正则 |
| channel 名 | 1–24，`[a-z][a-z0-9-]*`，保留 all/here/main | ValidateChannelName |
| brief 上限 | 262144 字节（256KiB） | ValidateAddMembers |
| post text 上限 | 65536 字节（64KiB），工具层与 store 层双查 | post_message / ValidatePost |
| read_board limit | 默认 20（小于等于 0 时），无上限 clamp | read_board Execute |
| read_board 字节上限 | 工具配额 − 256，配额来自宿主配置 | readBoardMaxBytes |
| 编号组 n | 大于等于 1，无硬上限（受 live cap 约束） | workerNames |
| 限流 | 令牌桶 10/秒、容量 600、初始满桶、进程全局 | board init / Allow |
| live worker cap | 默认 0 = 不限，未启用 | 构造器入参 |
| EventKind | 1 MessagesAppended / 2 RosterChanged | EventKind.String |

成员名两层细节：board 层 ValidateName 只查空名、长度大于 32 报错、保留字只有 all，不查字符集、不查 coordinator。工具层 validateWorkerName 查保留字 all（广播 token）、coordinator、coordinator- 前缀，长度大于 24 报错，字符集为小写字母/数字/`-`/`_` 且首字符须字母或数字。编号组每个生成名（`%s-%d`）都再过一遍工具层校验，所以组名加后缀总长不超过 24。

ValidateAddMembers 顺序：先 validateLiveMember 校验添加者，空列表报错「no members to add」，逐个成员查 ValidateName、role 特判（narrator/monitor）、workspace mode 须为 share/branch/inherit、channel 校验（validateActiveChannel，main 特殊处理）、brief 字节上限 256KiB、重名「appears twice」、无 conversation ID 报错；最后 CheckLiveWorkerCap 与 ValidatePostChannel。成员名 coordinator 在此层也被拦。

其余 Validate* 规则：ValidateName 含重名「name already used in this swarm」、root 名不可给 worker；ValidateCoordinator 含「only the coordinator may do this」「no swarm yet; only the coordinator can start one」；ValidateAddMembers/AddLocal 含 brief 必填（大意 worker 干净启动、没有 brief 什么都不做）、被 kill 者不能加人、cap 预检；ValidateKill 含只能 kill 自己加的、不可 kill coordinator；ValidateSetMemberModel 含只能切自己加的、切自己须给 model；ValidatePost/PostChannel 含作者须为活成员、频道存在且未归档、mention 对象有效、限流；ValidateChannelName/Op 含命名/保留字/权限（archive 限创建者或 coordinator；subscribe 可动自己或自己管的 worker，coordinator 可动任何 worker）。

代表性错误文案：`live worker limit reached`、`posting too fast; slow down and retry`、mention 的 unknown/killed/inactive/channel 变体、「you may %s only the workers you added, not %s; ask @%s on the board」、`only the coordinator may do this`、channel 名格式与保留字、`every member is always in #main`、`board storage unavailable`、`backend must be auto, spanner or local, got %q`、brief 必填、「unknown channel op %q: want one of create, archive, subscribe, unsubscribe, list」。

## Slash 命令文法

全集只有三种形态：

```javascript
/swarm <task...> # skill 调用，task 为自由文本，当前会话变 coordinator
/swarm join <id> # 同一 skill 调用，agent 据此调 swarm{action:"join", swarm:<id>}
/swarm board [--channel <name> | --channel=<name> | #<name> | <name>]
```

注册位置：没有 swarmCommand 类型，cli/commands 包 280 个函数中无 swarm 命令。`/swarm <task>` 是动态 skill 命令：native_swarm/coordination 资产 frontmatter 写 name: swarm 加 disable-model-invocation: true，即只能用户 slash 触发、模型不能自调，与防自启设计一致。命令表由 commands.NewRegistry 建：先注册约 35 个内置命令，再遍历全局表 RegisterSkillSubcommand，动态命令经 Registry.SetDynamicCommands 与 backend 的 GetSlashCommands 注入。`/swarm board` 是 skill 子命令：cli/swarm/live 的 init 把父名 swarm、子名 board 追加进全局子命令表，NewRegistry 统一注册（小写化、建 map、syncSkillSubcommands）。命令实现 swarmBoardLiveCommand：Name 返回 "swarm board"，Hidden 查 flag `enable-native-swarm` 决定是否隐藏，Execute 解析 channel、conversationID，读本地快照开 tui；无 swarm 时报错提示用 /swarm <task> 启动。

join 不是独立解析的命令：工具描述要求 agent 仅当用户输入该形态时才调 join 且必须第一个调；缺 id 时工具层报错。即 join 的识别靠模型读 skill/工具描述，非硬解析。board 参数由 live.boardChannel 硬解析：0 参 = main；1 参接受 `#name` 或 `--channel=name`；2 参接受 `--channel name`（name 可带 #）；其余报 usage。无 status/kill/stop/list 等其他子命令；二进制中 "swarm status" 出现处均为工具动作名或状态文案，非 slash 命令。

触发链：用户输入 `/swarm <task>`，CLI/LS 把 coordinator 角色与 native_swarm_coordination skill 注入当前会话，coordinator 通过核心层四工具建 board、加成员；`/swarm board`/`alt+s` 只打开只读看板，不创建 swarm。

## 内嵌 skill 资产：协调策略在哪里

资产以 Go embed 文件表形式存在（每条为 name、data、hash 三元组），五份 [SKILL.md](http://SKILL.md) 已提取核对长度与完整性：

| 资产 | 长度（字节） | 行数 | frontmatter 要点 |
| --- | --- | --- | --- |
| native_swarm | 20850 | 375 | name: swarm |
| native_swarm_coordination | 24288 | 425 | name: swarm，disable-model-invocation |
| swarm_monitor | 5897 | 117 | disable-slash-command |
| swarm_narrator | 11674 | 229 | disable-slash-command |
| swarm_pane | 2066 | 52 | disable-slash-command |

另有资产路径 `assets/shared/skills/<name>/SKILL.md`（native_swarm 与 coordination 还带 logo.svg）、`assets/shared/plugins/swarm/plugin.json` 与 sidecars/swarm_board 一组文件（main.mjs、app.js、board_cache.mjs、channels.mjs、hive.js、hive.css、gif.js、narrator_bootstrap.js、index.html、styles.css、sidecar.json、package.json、[README.md](http://README.md)），即本地 HTTP 后端加前端的 "Native swarm board sidecar"（hive 蜂巢主题与 bee 呼应）。`native_swarm/proto/model_descriptions.proto`（ModelDescription\{Name,Notes,QuotaBucket\}、ModelDescriptions\{Models,QuotaBuckets\}、QuotaBucketDescription\{Notes\}）是给 coordinator 选模型用的内嵌模型说明数据，配合 swarm 工具的 models 动作，属资产化数据而非协调逻辑。nativeswarm.workerBuiltinSkills 表明 worker 会被注入一组 builtin skills。资产查找走 builtin.LookupSkillAsset（ParseRegistryKey 后 skills.Lookup，未命中查 map 再回退相对路径）；LookupNativeSwarmCoordinationSkillAsset 是内联薄包装。解析出的 skill 列表若缺 coordination 资产会报错（大意 missing native_swarm coordination skill asset），说明协调 skill 是必需件而非可选装饰。

以下为各资产策略要点概括（不复制原文）：

**native_swarm_coordination**——现行 coordinator 主策略，经 `native-swarm-coordination` flag 门控注入：

- 角色：coordinator 只协调不做技术活；只用 swarm/post_message/read_board/swarm_wait 四工具，禁用 subagent 工具处理 swarm 切片。
- 拆分先二选一：耦合任务默认 1 个 worker（inherit workspace，不加 verifier/monitor/explorer）；真正独立才拆 2–5 个垂直切片 worker，一人一交付物、共享接口先定、重型构建限并发。brief 公开自包含：所有权/禁区、逐字约束、检查命令与 done 标准。
- verifier：仅 3 个以上 task worker 或用户要求时加，约每 3–4 个作者一个；全契约测试、缺陷按 @name 批量回报作者、每批修复后全量重跑；verifier 不改产品文件。1 个 worker 靠自身验证收尾，2 个 worker 由 coordinator 跑集成测试。
- narrator/monitor：skill 在列表中才加；narrator 总是同回合加，monitor 仅 2 个以上 task worker 时加；名字固定 narrator/monitor，kill 后用 -2/-3 替代。
- 汇报：引用 #seq 不复制报告；用 [checkpoint]/[done] 标记；结束时 post 一行无 @ 的 [done] 摘要再答用户；kill 前先 land share/branch 工作区。
- channel：约 8 个以上 worker 或多工作区才拆频道；main 只放跨区事项。@mention 是 doorbell 不是 CC，禁止礼貌性 cc。
- quota：耗尽切模型保留会话，不 kill 重加；无自动重启。

**native_swarm**——同一策略的另一版：结构相同但少了 Objective 与 Finish and clean up 两节，拆分规则更朴素（一文件/一问题一 worker、每 2–4 个 worker 一个 verifier）。两版并存是灰度/实验分组：coordination 版经 flag 门控注入，native_swarm 为基础版。

**swarm_monitor**——stall monitor（机制细节见下一节）：自带 cron 定时器每 3 分钟 tick，其余时间 park；stall 判定与归因四类；防重复与休眠规则。

**swarm_narrator**——Overview 维护者：永不 post_message、不做活；输出是文件——swarm_view/view.json（事实）、[prefs.md](http://prefs.md)（用户偏好）、可选 view.html。循环：swarm_wait mentions_only=false，read_board 追赶，有用户相关变化才原子重写 view.json（tmp 加 rename，64KB 上限）。view.json 结构含 headline、phase、attention（按 decision、failure、review、stuck、quota、fyi 排序）、workstreams、milestones、risks；每项必须引用至少一个 #seq 或成员，不推断 done。

**swarm_pane**——coordinator 写给 Swarm UI 的两件小事：plan.json（goal 标题 4–8 词、tasks 每 worker 一句、threads 1–6 个按成果分组；成员变动时重写，状态不写进 plan，UI 从 board 取）；截图时间线（UI 类任务让 worker 在 post 中以固定格式行标记截图，存各自 brain 目录）。注意此资产明确说不要加 narrator、Overview 替代之，与 coordination 版「总是加 narrator」冲突。pane 与 narrator 是两代 Overview 方案，按 flag 二选一（enable-swarm-overview、enable-swarm-narrator 等 flag 字符串并存）。

结论：swarm 协调是「硬编码机制 + prompt 策略」混合——board 存储、mention 路由、wake/park、成员生命周期、配额暂停是代码；任务拆分、brief 写法、monitor/narrator 编排、综合方式由内嵌 [SKILL.md](http://SKILL.md) 资产驱动，且可通过 customizations 机制解析/替换。

## Monitor / narrator / pane 的实际机制

Monitor 没有代码定时器：native_swarm 全域 525 个函数只有 3 处 time.NewTicker 调用，分别在 waitSpannerReady、resumeSelfWhenIdle、waitSpannerWarmup，与 monitor 无关；无 time.After/NewTimer/Sleep。wake 引擎 evaluateLocked 与 formatMonitorStatus 均无时间调用、无 "monitor" 字面比较。全二进制无 stall/quiet 相关函数（除 proto 的 GetQuiet 字段）。

monitor 的全部机制在 swarm_monitor skill 资产里：

- monitor 是普通 worker（coordinator 用 swarm add、name=monitor 加入，替换者 monitor-2、-3…），启动后按 skill 指示用通用 schedule 工具给自己挂一个 **daemon cron，每 3 分钟 tick 一次**（`*/3 * * * *`），同时 swarm_wait mentions_only=true park。唤醒来源只有 cron tick 或被 @mention。
- 每 tick：read_board since 追赶加 read_board status=true 拿成员表（state/parked on/read/last post），按规则判定，最多发一帖，然后重新 park。
- stall 判定（prompt 规则，非代码）：除 monitor 外所有 live 成员（含 coordinator）都是 waiting 或 stopped 且任务未完成；有人 working 即非 stall。细分情形：结果帖没 @任何人、coordinator 结束 turn 时有未读帖、@mention 无人应答、成员互相等待成链、其他全员等待。处置是 @点名能推进的那一个人，帖子带 [stall] 前缀和 #seq 引用；每 tick 最多 post 一条、只 @ 一个成员。
- 防刷屏：同一 stall 不连报；有变化或再过 3 个 tick（约 10 分钟）才重报；报 3 次无响应就停。
- 休眠：coordinator 发 [done]、只剩 monitor+narrator、或无人 working 且 board head 连续 5 tick（约 15 分钟）无变化时，monitor 杀掉自己的 cron，改 swarm_wait mentions_only=false 纯 park，任何新帖或 coordinator 的 resume 唤醒后重建 cron。

代码侧与 monitor 相关的只有三处：RoleOf 按名字正则推导角色；EffectiveChannels 给 monitor/narrator 全 channel 可见；ValidateAddMembers 加成员时的角色特判。formatMonitorStatus 只是 status 表渲染。结论：quiet 窗口 = 3 分钟 cron 周期，判定条件与处置全是 prompt 策略；代码只提供 status 表和全 channel 可见性。monitor 每次 tick 都是一次真实模型 turn（费 quota），不是零成本——零成本的只有 tick 之间的 park。

narrator 与 pane 的机制见上一节资产要点：narrator 以 anything 模式 park、被任何新帖唤醒后维护 view.json；pane 资产要求 coordinator 维护 plan.json 与截图时间线。两者是两代 Overview 方案，flag 二选一。narrator 的 view.json/view.html、[prefs.md](http://prefs.md) 写在 narrator 成员自己的目录下，不是 board 本体。

## 本地持久化与 filestore 细节

文件布局：本地 board 目录为 `<appData>/brain/<coordinatorConv>/.system_generated/swarm/`。

| 文件 | 内容 |
| --- | --- |
| `board.jsonl` | append-only 日志，一行一条 Message JSON |
| `members.json` | roster 快照（title、members）；只是日志的缓存投影，可由 control 日志重建频道集，打开时校准 |
| `swarm.json` | anchor：backend、swarm_id、db 等字段 |
| `view.json` / `view.html` / `prefs.md` | narrator 写的概览（非 board 本体） |

关于 swarm.json 何时存在，两轮证据不一致：第一轮 JS sidecar 注释称仅远程（Spanner）board 有 anchor、本地 board 无此文件（有 members.json 即本地）；第二轮反汇编显示 registry 的 create 与 join 都调用 WriteAnchor 落 anchor。运行时看一眼本地 swarm 目录即可裁定（见最后一节清单）。

写路径：Post 在锁内 append 一行并分配 seq（appendLocked），随后更新游标/roster（writeCursors/writeRoster），再 Feed.Emit 事件唤醒订阅者。countLines/parse/readMessages 表明读是整文件或增量解析 jsonl；无独立索引文件证据。

锁：进程内 sync.RWMutex，无文件锁。[Store.Post](http://Store.Post) 全程在同一把写锁内（checkOpen、加写锁、readFeed、findRequest、loadRosterOrEmpty、countLines、ValidatePost、RateLimiter.Allow、appendLocked、UpdateMemberLocked、Feed.Emit、writeCursors，defer 解锁），seq 分配与 append 原子于进程内。AddMembers 同样单次写锁，内含 appendLocked、repairMembersLocked、writeRoster/writeCursors。锁的共享：sharedFor 用全局 sync.Mutex 保护一张 map，key 为 FS 身份加路径字符串；同一目录的多个 Store 句柄共享同一个 shared 结构（含 RWMutex 与 Feed）；backend.Create/Open 都经 sharedFor 取共享体。无跨进程文件锁：全二进制 caller 扫描，flock 的调用方只有 cli/updater 两处，filestore/fs 包内无 flock、LockFile 调用。推论：两个进程（桌面 LS + CLI）同时写同一本地 board 没有文件级互斥，靠 append 单行加读时容错兜底；实际竞态后果需运行时。

fsync：不调用。appendLocked 做 time.Format、json.Marshal、拼 board.jsonl 路径、调 fs.Path.AppendFile，无 Sync 调用。而 AppendFile 本身是「读全文件 + 内存拼接 + 整文件重写」，不是 O_APPEND 追加写——board 越大每次发帖 IO 越重。全二进制 os.File.Sync 的调用方仅 8 处（log、lumberjack、凭据、setup 等），无一在 filestore/fs 路径；fs 接口本身也无 Sync 方法。但代码自称 durable：writeCursors 失败日志大意「board change is durable but member cursors were not saved」——durable 指已落 board.jsonl（write 系统调用完成），非 fsync 语义。断电/崩溃可丢尾部帖子，靠读时容错。

损坏处理不对称：board.jsonl 读时静默跳过坏行——parse 按行切、TrimSpace、空行跳过，逐行 Unmarshal 出错直接 continue 静默丢弃，不报错、不截断文件、不回写修复；readFeed 读文件不存在返回空，其余读错误才上报。members.json 损坏则是硬错误：loadRosterOrEmpty 只对文件不存在返回空名册，decodeRoster 的 JSON 解析错误向上传播。repairMembersLocked 修的不是文件损坏，而是名册与 brief 的一致性：逐个查成员是否已在名册，缺失的用 InheritChannels 加 NewMemberRow 补行（brief 已发帖但成员没加上时的补救，错误文案大意「brief #seq is posted but its members could not be added」），然后 writeRoster、Feed.Emit、writeCursors；调用方只有 AddMembers。

members.json 原子 rename 写：writeRoster 组装 fileMember map、MarshalIndent、MkdirAll、AtomicWrite 写 members.json。AtomicWrite 生成 uuid 临时名（`%s.%s.tmp`）、WriteFile 临时文件、Rename、失败清理临时文件；无目录 fsync。对照：backend.Create 初始化 board.jsonl 用普通 WriteFile（Stat 不存在才写）；anchor swarm.json 用 AtomicWrite。

## Registry、join 与远程 Spanner

后端选择：[Registry.open](http://Registry.open) 先 ReadAnchor 读 swarm.json，按 anchor.Backend 字符串分派：`"local"` 走 filestore 打开（Stat board.jsonl 判存，错误大意「open local swarm board」）；`"spanner"` 取 SpannerBackend 工厂，在 2 秒 context 超时内打开，超时错误「the spanner board did not open within %v (warming up?)」，已删错误「the swarm was deleted」，其余「open spanner swarm board」，失败一律包 unreachableStore 桩；未知 backend 报「unknown board backend %q, from a newer version」。Registry.create 对 backend=local 特判并写 anchor（含 RFC3339 时间戳）；join 打开已有 board 后同样 WriteAnchor 落 anchor；DB() 从 store 接口断言取 db 标识。anchor 结构字段含 Backend、DB、Channel、Members 等 json 字段；WriteAnchor 做 Marshal、MkdirAll、AtomicWrite。

创建时选后端在 nativeswarm.chooseBackend：参数 backend 须 auto/spanner/local；auto 时看 SpannerWanted；spanner 不可用时有「board is local」一类降级提示串；显式 spanner 失败报「cannot create the board in Spanner」。SpannerWanted 的逻辑：环境变量 `JETSKI_SWARM_BACKEND`（TrimSpace 加 ToLower）等于 local 返回 false、等于 spanner 返回 true；否则查 feature map key `native-swarm-spanner-board` 的 bool，缺失或非 bool 返回 false。即默认本地，Spanner 需实验开关或 env 强制。warmup：maybeStartSpannerWarmup 仅在 SpannerWanted 时 StartSpannerWarmup；waitSpannerWarmup 以超时加 ticker 轮询。相关 flag 名还有 `native-swarm-channels-spanner`、`native-swarm-channels-local`。字符串里另有 `SWARM_BACKEND`、`SWARM_NODE_LABEL` 环境变量名与「this swarm is not on the Spanner board, or this LS has no node id」「Remote boards (swarms with members on several machines)」「the swarm dir of a remote swarm holds only the anchor」等注释类字符串。

Spanner 实现不在 CLI 二进制内：registry 包只有 hooks 槽位——currentHooks 在全局 RWMutex 读锁下拷贝 4 个 func 字段；SpannerReady 取第 2 个、nil 时返回错误「spanner boards are not supported in this build」；StartSpannerWarmup 取第 3 个、nil 静默；HostInstanceID 取第 4 个、nil 返回空串；第 1 个应为工厂（SpannerFactory 类型名存在）。Registry.SpannerBackend 在工厂字段为 nil 时报 not supported；SpannerSupported 就是该字段非空判定。RegisterSpannerBackend 仅出现在类型元数据，无独立函数体（被内联进注册方）。函数表按包统计：jetski 下含 spanner/swarm/board 的包只有 native_swarm 及其子包、cli/swarm 系列、cli/onboarding，没有 spanner store 实现包；字符串里也无 swarm 表名/SQL。结论：CLI 构建里 Spanner 后端是可注入的空槽，实际实现应在 LS/云端构建中注入；本机 CLI 默认只能 local，env 强制 spanner 会走到 not-supported/降级路径。Spanner 表结构、订阅方式（change stream/轮询）、跨机 wake 传输，本二进制无证据。

远程 board 的本地痕迹：roster 与消息在 Spanner，本地 swarm 目录只有 anchor；成员记录含 owner LS 的 node_id/owner_kind/owner_label。读取经 CLI viewer 模式 `<cli> swarm --json --watch [--db <db>] <swarm_id>` 输出 NDJSON 快照/增量（JS 注释实测，属工具面外围）。

## Proto 层：SwarmContext、pod、capsule 与 RPC

远程层在 `google3/google/gca/aicode/v1main_remote_agent_proxy_go_proto`，proto 包名 `google.gca.aicode.v1main`，服务 JetskiRemoteAgentProxyService。HTTP 映射字符串：`/{$api_version}/remote:getSwarmOverview`、`remote:listSwarmMembers`、`remote:listSwarmMessages`。即远程 swarm 的只读查询面走 remote agent proxy（云端代理），而非本地文件。

消息类型（字段由 Get 方法恢复）：

- `SwarmContext`：SwarmId、Title、State、Depth、RootSwarmId、ParentSwarmId、CoordinatorConversationId、RootCoordinatorConversationId、ParentCoordinatorConversationId、ParentMember、MemberName、Role。即一个 conversation 在 swarm 树中的坐标：所属 swarm、深度、根/父 swarm、本级/父级/根级 coordinator 的 conversation id 链、本人在父 swarm 中的成员名与角色。说明 swarm 可嵌套（子 swarm）。
- `GetConversationResponse.GetSwarmContext`（字段 swarm_context）：普通取会话响应可携带 SwarmContext；同响应还有 GetPinnedCapsuleId、GetPinnedModel、GetExecutionIdentity、GetResumeToken。远程/云端会话在被打开或恢复时，客户端靠它判断这个 conversation 是某 swarm 的 coordinator/worker、位于第几层，从而恢复协调身份与 UI 呈现；本地 native_swarm 靠本地目录文件识别，不依赖此字段。
- `SwarmCounts`：TotalMembers、LiveMembers、FailedMembers、StoppedMembers、PodCount、ActivePodCount。
- `SwarmVmSummary`：CapsuleId 及 Total/Live/Starting/Waiting/Working/Stopped/Failed 成员计数——一个 capsule（远程执行环境/VM）上承载的成员计数；GetSwarmOverviewResponse 的 GetMaxMembersPerCapsule、GetUnplacedMembers（尚未放置到 capsule 的成员）佐证成员会被调度/放置到 capsule 上，有单 capsule 上限。
- `SwarmPodSummary`：SwarmId、Title、Depth、State、ParentMember、ParentChannel、HeadSeq、Total/Live/Starting/Waiting/Working/Stopped/Failed/Unplaced 成员计数、DescendantPodCount、Vms、Create/Update/LatestActivityTime。pod = 一个（子）swarm 节点本身（可嵌套，父成员/父频道指明它挂在父 swarm 的哪个成员下）；VM/capsule 是承载成员的执行单元。一个 pod 的成员可分布在多个 capsule 上。
- `SwarmMemberSummary`：Name、Role、Phase、WakeMode、Model、ConversationId、CapsuleId、LastReadSeq、UpdateTime。
- `SwarmBoardMessage`：Seq、Author、Channel、IsDefaultChannel、Text、Mentions、Kind、Ref、CreateTime——与本地 board 的 Message 同构但多了频道/mention/kind/ref。
- `SwarmChannelSummary`：Name、MessageCount、LatestSeq、IsDefaultChannel。
- `SwarmBreadcrumb`：SwarmId、Title、Depth、State、ParentMember（祖先链导航）。
- `SwarmModelSummary`：Model 加各状态计数（按模型聚合）。
- `SwarmFailingPod`：SwarmId、Title、Depth、AncestorTitles、Total/Live/Failed 成员计数。
- RPC：GetSwarmOverview（入参 SwarmId、IncludeVms、PodPageSize、PodPageToken；响应含 Title、State、Depth、Root/ParentSwarmId、CoordinatorConversationId、Breadcrumbs、Channels 与 ChannelsWindowed、HeadSeq、TreeCounts、SubtreeCounts、PodCounts、Pods 与 NextPodPageToken、Vms 与 VmsTruncated、Models 与 ModelsTruncated、Starting/Waiting/Working/UnplacedMembers、FailingPods 与 FailingPodCount、MaxMembersPerCapsule、Create/Update/LatestActivityTime）；ListSwarmMembers（SwarmId、PhaseFilters、PageSize、PageToken）；ListSwarmMessages（SwarmId、ChannelName、ChannelFilterMode、PageSize、PageToken；响应 Messages、HeadSeq、NextPageToken）。

这套 proto 是为「大 swarm 观测」设计的聚合/分页查询面：tree/subtree/pod 三级计数、pod 分页、VM 列表截断标记、failing pod 汇总，说明远程 swarm 可嵌套成树、规模可达需要分页与聚合的量级，远超本地单机 board 的文件模型。

枚举（数值由内嵌 descriptor 原始字节恢复）：

| 枚举 | 值 |
| --- | --- |
| SwarmState | 0 UNSPECIFIED，1 ACTIVE，2 CLOSED |
| SwarmMemberPhase | 0 UNSPECIFIED，1 STARTING，2 RUNNING，3 FAILED，4 KILLED |
| SwarmMemberRole | 0 UNSPECIFIED，1 COORDINATOR，2 WORKER |
| SwarmWakeMode | 0 UNSPECIFIED，1 WORKING，2 MENTIONS，3 ANYTHING |
| SwarmChannelFilterMode | 0 UNSPECIFIED，1 ALL，2 DEFAULT_MAIN，3 TOPIC |
| SwarmMessageKind | 0 UNSPECIFIED，1 POST，2 BRIEF，3 CONTROL |

注：计数里的 starting/waiting/working/stopped 是聚合桶，不等于 MemberPhase（phase 只有 starting/running/failed/killed）；waiting/working 更接近 WakeMode 语义。

RPC 消费方：CLI 函数表中 GetSwarmOverview/ListSwarmMembers/ListSwarmMessages 相关函数全部位于 proto 包内（类型、Unimplemented server、Handler），包外为 0；无 JetskiRemoteAgentProxyService client stub 类型。GetMaxMembersPerCapsule getter 在代码中直接调用点为 0，字段名仅出现在 proto descriptor。HTTP 路径字符串仅出现于 descriptor 注解，sidecar JS 资产中无引用。LS 侧 strings 中三 RPC 名各出现 1 次（descriptor），但有 UI flag：enable-remote-swarm-pill、enable-swarm-overview、enable-swarm-graph-tab、enable-swarm-raw-tab、enable-swarm-narrator、enable-swarm-monitor；CLI 中 live 运行时读 enable-swarm-overview flag，说明 overview 门控在本地 UI 层。结论：这两个二进制内没有 proto swarm 查询 RPC 的消费方；它们是云端 remote agent proxy 的服务端 API，消费方应在 App 前端/云控制台等不在样本内的组件，或尚未启用（remote swarm pill flag 暗示远程 swarm 入口在 UI 层灰度）。MaxMembersPerCapsule 是服务端在 overview 响应中下发的只读字段，数值由云端配置决定，本地二进制无常量、无引用，静态分析无法得其数值。App 2.39.0 changelog 的 remote swarm panel 对应这一层。

本地与远程的划分：同一套 native_swarm 核心有两种 board 后端——本地文件后端（单机 filestore）与远程后端（Spanner board，成员跨多机/云 capsule）；本地目录只留 anchor。proto 层是云端对远程 swarm 的观测/聚合 API，本地 swarm 不经过它。成员 conversation 本身可跑在本地 LS 或远程 capsule 上，由 CapsuleId/owner LS 标识归属。Spanner board 的读写协议、成员跨机唤醒的传输（是否经 remote agent proxy 的其他 RPC）、capsule 调度策略。

## 门控、admin 与 teamwork 的关系

门控实际是 feature map（实验/远程配置下发的 map）加 admin proto 两套。第一轮曾概括为「admin disableNativeSwarm → config.nativeSwarmEnabled → 资产注入」三层，其中 admin 层已被第二轮修正（见下）。

主开关 `enable-native-swarm`：config.nativeSwarmEnabled 无独立函数体，被内联进 config.buildDefaultAgent。模式是每个 swarm 组件（swarm_manage、swarm_post_message、swarm_read_board、swarm_wait、swarm_board_head/wait_check/park_guard、swarm_narrator、swarm_capsules、swarm_pane、swarm_monitor、swarm_overview 等）都经 feature checker 接口查 key `enable-native-swarm`，为真才把组件名填入声明式配置，为假填空。另有子开关 `enable-swarm-monitor`、`enable-swarm-narrator`、`enable-swarm-overview`。二进制内无硬编码默认值：checker 实现不在此函数内，key 缺失时取舍由 feature 服务决定，服务端默认值。同理 `native-swarm-coordination`、`native-swarm-spanner-board`、`native-swarm-channels-local/spanner`、`native-swarm-suggested-models` 都是 feature key。

协调 skill 注入开关：customizations 的 nativeSwarmCoordinationEnabled 先查 Manager 配置 feature map 的 key `native-swarm-coordination` 布尔值；map 无此 key 时回退到实验客户端接口以同 key 查询；接口也为 nil 则 false。唯一调用方 discoverBuiltinPaths：为真才把 skills/native_swarm_coordination 资产路径加入发现列表。禁用行为 = 不注入协调 skill，agent 拿不到 swarm 策略（与防自启一致），无报错文案。

admin 层无独立 swarm 开关：MultiagentControls proto 只有两个 bool——`boost_command_disabled`、`teamwork_preview_command_disabled`，没有独立的 swarm admin 开关。teamworkDisabled 与 boostDisabled 分别读这两个字段，nil controls 时为 false（默认不禁用）。overrideMultiagentControls 在 teamwork 或 boost 任一禁用时进入；teamwork 禁用分支同时做两件事：feature map 写 `enable-teamwork-subagent`=false，并调用 disableNativeSwarm(config)。即企业管理员关 teamwork 预览命令 = 连带关 native swarm。disableNativeSwarm 本身是配置手术：对声明式配置的 4 个 NamedItem 切片加 1 个 PromptSectionItem 切片做 DeleteFunc，谓词经 MatchesComponent 匹配 swarm 组件（含 "swarm_worker" 串），再对字符串切片 DeleteFunc（等于 "swarm" 或 skill 名在禁用 map 中）。禁用行为 = 组件/工具/skill 从 agent 配置中被摘除，用户侧表现为 /swarm 不可用、无专门报错串。admincontrols 包里 disableNativeSwarm 的四个闭包即这些 DeleteFunc 谓词；同包还有 teamworkDisabled、boostDisabled、disablePluginKind、overrideMultiagentControls、MultiagentControlsConfig。

teamwork 与 native_swarm 并存、独立开关、非二选一：buildDefaultAgent 里 teamwork 组件由 key `enable-teamwork-subagent` 门控，native swarm 组件由 `enable-native-swarm` 门控，两组组件在同一声明式配置里各自填/空，无互斥分支。资产层并存：builtin/teamwork 包（AllAgents、swe_team/document_review/duo_discover 等子包，其文本用 subswarm/blackboard 措辞）与 native_swarm_coordination skill 同时在二进制内；teamwork agent 经 agents.TeamworkAgentWithConfig 构造，与 swarm 的四工具无关。teamwork 是上一代多 agent 方案（blackboard 文件 + subswarm），native_swarm 是新一代（board 频道 + mention + wake）。唯一的耦合在 admin 层：teamwork_preview_command_disabled 一并摘除 native swarm 组件——历史包袱式耦合，说明 swarm 在管理面被归入 teamwork 预览命令的管辖。两个 feature key 的服务端下发策略（是否按账号分组互斥开启）。

## 官方说法全貌（docs / blog / changelog）

来源统一为 [antigravity.google](http://antigravity.google)；docs 页 [https://antigravity.google/docs/swarm/](https://antigravity.google/docs/swarm/) 标注 Available on: Antigravity App、Antigravity CLI（无 IDE extensions）。

### Docs 要点

角色与流程：运行 `/swarm <task>` 后当前对话成为 coordinator；它给 swarm 命名、把任务拆成不冲突的块（如一 worker 一文件/一 package）、为每块加具名 worker（如 @parser、@api-tests、@docs），同类 worker 可用编号组（如 @fix-1 至 @fix-4）。Coordinator 本人不做技术活，只分派、评判回报、向用户汇报，以便 worker 运行时仍能响应用户。每个 worker 以干净 context 在自己的 conversation 中启动；brief 写明它负责什么、不得碰什么、done 的标准，并贴到 board 上供全员可见。Verifier：coordinator 通常每 2–4 个 worker 配一个 @verifier；verifier 读 diff、跑测试，把问题报回写代码的 worker 修复。Monitor：coordinator 还会加一个 @monitor worker；swarm 有进展时它保持睡眠，仅当所有成员在完工前都安静下来时才发帖，点名能推动进展的人（防死锁/停滞的看门狗）。Board：分派、worker 间提问、diff 摘要、测试结果都贴到共享 board，用 @name / @group / @all mention；worker 之间不私聊，团队对话集中一处、按序排列。空闲等待：无事可做的 worker 或等回报的 coordinator 在 board 上睡眠、不耗 token，被其他成员 mention 时自动唤醒。

Models 与 workspaces：worker 默认与用户对话同模型；可在 prompt 里要求某个/全部 worker 用不同模型（如 verifier 用异模型），所求模型须是 model picker 里可选的；也可事后请 coordinator 把等待中的 worker 换到另一模型，worker 保留其 conversation 继续。Workspaces 默认共享用户 workspace；多 worker 同时编辑/构建时，coordinator 可给每人一份仓库 working copy；移除 worker 会删除其 working copy，故 coordinator 会先让 worker 落地（land）改动。

Member states 与 quota：三种状态 Active (working)（跑 turn：思考/跑工具/等模型）、Waiting（在 board 上睡眠、零 token、直到帖子 mention 它）、Killed（被移出 swarm，不可复活，coordinator 改加新 worker）。Quota 耗尽时成员暂停而非重试：quota 错误只显示一次，成员保持暂停，直到 board 有新帖、模型被切换、或用户给它发消息；quota 刷新后不会自启。

启动、监控与 steer：App 中在项目对话输入 `/swarm` 按 Tab（或 Enter）插入命令后描述任务；coordinator 加 worker 并在回复末尾给 "Open the Swarm UI" 链接；swarm 运行期间用户可继续与 coordinator 对话、问状态、下新指令。用户应描述要建/答什么及如何验证，拆分方式由 coordinator 决定。Swarm pane 是侧边栏面板，跟随当前查看的 coordinator/worker 对话；也可经 Overview > Plugins > Swarm 打开；swarm 未启动时显示 "No swarm in this conversation"。头部显示 swarm 标题与 Live 指示，三 tab：Board（帖子实时流：sender、recipients、编号、时间，当前成员未读帖在 "New" 分隔线下，可 Search/Filters、开关 Follow 自动滚动）；Members（coordinator 在前，worker 分 Active / Standing by，移除者在可折叠 Retired 组；每行显示状态、model ID、最新帖编号、正在做什么/最后帖内容；点击成员打开其 conversation）；Graph（谁 mention 谁的图，箭头按帖数加权；可 replay 步进/播放全部帖子，或点 Live 回到当前）。Steer：coordinator 是主要联系点，范围/优先级/计划变更告诉它，它再贴到 board 给相应 worker；直聊单个 worker（如回答其提问、批准工具调用）则像给 subagent 发消息一样，从 Members tab 或侧边栏 Overview 的 Subagents 打开 worker 的 conversation 直接输入，该消息只给该 worker、不上 board。收尾：完工后 coordinator 向用户汇报；Waiting worker 不耗 token、无需停止，但可请 coordinator 移除无事可做的 worker；移除是永久性的。

示例场景（docs 给的四类）：按文件并行实现、跨模型编码+验证（verifier pin 到第二模型审 race/跑 go test -race）、并行代码库调查（只读 investigator 贴证据互查）、多 package 测试修复（按包分 worker、verifier 重跑全套）。共同点：任务可干净拆分、且写明验证方式。

与 subagents / boost / teamwork 对比（docs 对照表概括）：

| 维度 | Subagents | Boost `/boost` | Swarm `/swarm` | Teamwork `/teamwork` |
| --- | --- | --- | --- | --- |
| 适用 | 聚焦的旁路任务（调研、浏览器检查、跑测试） | 难 bug、race、算法、棘手重构（深推理） | 可干净拆到独立文件/package/调查线的宽任务 | 多里程碑项目、仓库级迁移、模拟、深研 |
| 协调方式 | 后台运行、向启动它的 agent 汇报 | orchestrator 跑迭代 pipeline：实现→挑战→修复→再验证 | coordinator 拆给具名 worker + verifier，共享 board 对话 | Sentinel + Project Orchestrator 按里程碑计划 + review gates |
| 启动 | 自动委派或 @subagent mention | `/boost <task>` 立即开始 | `/swarm <task>` 立即开始 | `/teamwork <goal>` 后先 scoping interview |
| Workspace | 当前 workspace（或按需隔离 branch/working copy） | 当前 workspace、隔离的 subagent context | 默认当前 workspace，或 per-worker working copies | 专属项目目录、文件独占 |
| 验证 | parent agent 查 subagent 回复 | improvement worker 试图攻破前作 + 跑真测试，orchestrator 抽查 | 专职 @verifier 审 diff + 跑测试后 sign-off | Critic/Challenger/Auditor/Success Auditor 里程碑门禁 |
| 典型时长 | 秒–分钟 | 秒–小时 | 分钟–小时 | 小时–天 |
| Plan tier | All plans | Paid plans | All plans | Paid plans |

### Blog（2026-11-10）说法

官方 blog 于 2026-11-10 与 Gemini 4 Carbon 一同宣布 rollout（[https://antigravity.google/blog/gemini-4-carbon-in-google-antigravity/）。说法要点：](https://antigravity.google/blog/gemini-4-carbon-in-google-antigravity/%EF%BC%89%E3%80%82%E8%AF%B4%E6%B3%95%E8%A6%81%E7%82%B9%EF%BC%9A)`/swarm` 以 preview 与 Carbon 同日 rollout 到 App 与 CLI；定位是把动态 subagent 的「单 coordinator context 瓶颈」换成专门 agent 并行 plan/build/verify 的协调系统。Coordinator 拉起在 isolated git worktrees 中的并行 worker（短引："so edits never collide"）与 adversarial verifiers（跑测试、挑战 diff，复数表述）；全员在共享的 append-only message board 上直接协作，空闲零 token parking、需要输入时即时激活。Swarm UI：App 侧边 pane 的 Live Board、Roster（Members）、Graph replay；CLI 有全屏终端 board，入口 `/swarm board` 或 Alt+S。模型 pin：swarm 内 agent 可 pin 到不同模型以按角色配智能（如 Carbon 做 coordinator/架构/安全审计/对抗验证，轻快模型做并行改文件），并提到 dynamic model hot-swapping。内部 dogfooding 五周（多 package 迁移、跨子系统根因调查、架构重设计）；警告并行多 agent 即使空闲零 token 也比普通 chat 快得多地吃 quota。Getting started 只限定 Carbon 当时先给 Google AI Ultra（App/CLI/IDE extensions），swarm 本身只说 preview rollout 到 App 与 CLI，未限定 plan tier。

### Changelog 版本演进

版本/日期以官方机器可读索引 [https://antigravity.google/api/releases.json](https://antigravity.google/api/releases.json) 为准，条目正文见 [https://antigravity.google/docs/changelog/（App](https://antigravity.google/docs/changelog/%EF%BC%88App) 条目正文可查；CLI 仅有 releases.json 的 description 摘要）。

App（hub）：

| 版本 | 日期 | swarm 相关内容 |
| --- | --- | --- |
| 2.31.0 | 2026-11-09 | 首次出现："/swarm, Font size setting, split-view plugins, and browser download approvals"；正文称可用 `/swarm` 在 message board 上协调多个 subagents 完成 long-horizon 任务 |
| 2.33.0 | 2026-11-17 | Business/enterprise 账号开放 `/swarm` 与 UI plugin panels（受组织 admin 设置约束） |
| 2.35.0 | 2026-11-23 | 大 swarm 打开 board 更快：on-demand message paging、增量 board 更新、隐藏时减少后台轮询 |
| 2.37.0 | 2026-11-30 | 修复 Swarm panel 在数百成员的长跑 swarm 中卡在 Reconnecting |
| 2.39.0 | 2026-12-08 | 桌面端 remote conversations 启用 Swarm panel（remote swarms） |

CLI：

| 版本 | 日期 | swarm 相关内容（releases.json description） |
| --- | --- | --- |
| 1.5.5 | 2026-11-10 | 首次出现："Added agent swarms preview, `/swarm board`, Gemini 4 Carbon support, and plugin import fixes." |
| 1.5.6 | 2026-11-11 | "Swarm board visuals, …"（board 视觉改进） |
| 1.5.14 | 2026-11-21 | "…, swarm board overview, …"（board overview） |

注：App 2.31.0 在 releases.json 记 2026-11-09，blog 宣布日为 2026-11-10，CLI 1.5.5 亦 2026-11-10；changelog 页头提醒新版本渐进 rollout、可能数日才到所有用户。演进主线：发布（App 2.31.0 / CLI 1.5.5 preview）→ 次日 CLI board 视觉（1.5.6）→ 企业账号开放（App 2.33.0）→ CLI board overview（1.5.14）→ 大 swarm 性能（App 2.35.0 分页/增量/减轮询）→ 百人级长跑重连修复（2.37.0）→ remote swarm panel（2.39.0）。「数百成员」「message paging」暗示 board 是可分页的消息流、成员规模上限至少在百量级被实际使用。所查 changelog 中未见 swarm 机制本身（角色/board 语义）的后续变更条目，后续均为 UI/性能/账号范围。当前 docs 称 swarm 为 All plans（与 subagents 同级，boost/teamwork 为 Paid plans），且页面未再标 preview；是否已 GA 官方未在所查页面明说，只能记为「现行 docs 不再标 preview」。

### 相关 docs 页的衔接

Subagents（worker 的底座，[https://antigravity.google/docs/subagents）：Parent](https://antigravity.google/docs/subagents%EF%BC%89%EF%BC%9AParent) agent 用 invoke_subagent 工具拉起并发 session（专属 role + 初始 prompt）；workspace 选项三档 inherit（同 parent workspace）、branch（隔离 Git worktree）、share（共享目录存储）——与 swarm 的 workspace_mode 同名同义；context 隔离（不继承 parent 对话史、干净启动）；可并发拉起多个；可在 subagent panel 点击其 conversation 监控（CLI Alt+J）；直聊 subagent 不经 parent。生命周期三状态 Running / Idle / Killed：Idle 是完成任务、已向 parent 发结果消息后暂停，被另一 agent 的消息自动唤醒回 Running 且保留全部 context；Killed 永久终止、不可唤醒，临时 Git worktree 自动清理，历史 transcript 仍可在 JSONL 日志读——与 swarm 的 Active/Waiting/Killed 一一对应（Waiting 约等于 Idle 的 board 版）。Inter-agent communication：agent 以唯一 conversation ID 互发消息，可与 parent/subagent/已知 ID 的 peer 通信；给 idle subagent 发消息自动唤醒；agent 可读彼此 conversation transcript 审计多步流程。这是 board mention 投递的底层原语候选。权限继承：subagent 继承 parent 的终端命令前缀白名单、文件读写目录范围、sandbox 设置；parent 对 subagent workspace（含隔离 worktree）有完全访问；需用户授权的工具调用冒泡到主 UI/subagent panel。自定义 subagent 在三处发现（workspace 的.agents/agents/、全局配置目录、plugin agents/），YAML frontmatter 定义，或会话内 define_subagent 工具建 transient subagent；内置 research/browser/self 三种。Swarm docs 未提 worker 是否可用 custom subagent 定义，官方口径下 worker 是 coordinator 按任务现加的具名成员。该页明确把 swarm 列为三大 orchestrator 之一，并点明区别：subagent 私下向启动者汇报，swarm worker 在共享 board 上 mention 协调、空闲零 token 等 mention。旁证 worker 本质是 subagent conversation：App changelog 首发条目称 `/swarm` 是 coordinate multiple subagents over a message board；swarm docs 说直聊 worker 与给任何 subagent 发消息相同、且可从 Overview 的 Subagents 打开 worker 对话。

Mentions and quoting（[https://antigravity.google/docs/at-mentions）：App](https://antigravity.google/docs/at-mentions%EF%BC%89%EF%BC%9AApp) 中打开 subagent 在其 message box 输入，消息只给该 subagent、不给 parent；subagent 不出现在 @ 菜单；killed 的不能再发。CLI 中 prompt 以 @ 加 subagent 名开头直达。与 board 的关系：board 帖是全员可见的公开协调；直达消息是用户到单个 worker 的私下 steer 通道，绕过 board。

Boost（[https://antigravity.google/docs/boost）：三阶段](https://antigravity.google/docs/boost%EF%BC%89%EF%BC%9A%E4%B8%89%E9%98%B6%E6%AE%B5) pipeline——primary orchestrator 判型（DeepCoder 实现 / DeepInvestigator 根因分析），把用户原话任务加相关对话 context 交 pipeline coordinator，initial worker 实现/调查并跑测试，improvement workers 独立复核、攻破、修复、重跑，orchestrator 独立验证、不过则再开一轮委派。Worker 在隔离 subagent context 中运行、共享当前 workspace；权限继承与授权冒泡同 subagents 规则。与 swarm 的机制差异：boost 是纵深迭代链（轮次+挑战），无共享 board、无具名成员/mention 唤醒语义；swarm 是横向并行分工加 board 协调。两者都建在 subagent 之上，boost 为 Paid plans、覆盖 App/CLI/IDE extensions/IDE（面比 swarm 宽）。

Teamwork（[https://antigravity.google/docs/teamwork）：角色](https://antigravity.google/docs/teamwork%EF%BC%89%EF%BC%9A%E8%A7%92%E8%89%B2) Sentinel（接管协调、汇报、收尾拉 Success Auditor）、Project Orchestrator（拆里程碑、委派、里程碑间换新 successor 防 context 退化）、Explorers（只读）、Workers（非重叠 track 实现）；验证门禁 Critic/Challenger/Auditor/Success Auditor。两阶段：Phase 1 scoping interview 产出可审 prompt artifact，用户确认后 Phase 2 自治执行；协调靠 workspace 内结构化 artifact（request/plan/progress）交接，而非 message board。隔离：专属项目目录、文件独占所有权、per-agent scratch 目录；可在 UI subagent panel / CLI status bar 监控。与 swarm 对照：teamwork 是「里程碑 + artifact 交接 + 多重审计门」的小时–天级重型版；swarm 是「board + mention 唤醒」的分钟–小时级轻量版，无 scoping interview、无专属目录。Paid plans，覆盖 App/CLI/IDE extensions/IDE。

Slash commands 总览（[https://antigravity.google/docs/slash-commands）：](https://antigravity.google/docs/slash-commands%EF%BC%89%EF%BC%9A)`/swarm` 一行定义为把任务拆给具名 agents 与 verifier、在共享 message board 协调；All plans；仅 App、CLI（对比 /boost、/teamwork 为 Paid plans 且含 IDE extensions）。与 swarm docs 对照表一致。

## 官方说法 vs 逆向的出入

1. **Board 结构**：docs 说全员一个 board、无私聊；实现有 channel 分层可见（main + 可选 topic channel、角色默认可见集、订阅历史重放），docs 未提 channel。可能是未公开或 UI 不暴露。
2. **Workspace 隔离**：blog 说 worker 在 isolated git worktrees、编辑不冲突；现行 docs 改为默认共享 workspace、冲突风险高时才给 per-worker working copy（且用 working copy 而非 git worktree 一词）。逆向确认 worktree 是 workspace_mode 的 branch 可选档、默认共享。blog 说法可能是发布期实现或营销简化。
3. **Append-only**：blog 明说 append-only，docs 未用此词，只说帖子集中一处按序、带编号。逆向确认 append-only 为真（board.jsonl 一行一条 + seq 全序），但落盘实现是整文件重写、且不 fsync，耐久性弱于「append-only 日志」的通常暗示。
4. **Monitor 成本**：docs 说 monitor 睡眠零成本、仅全员安静时发帖。park 零成本为真，但 monitor 靠 3 分钟 cron tick 判 stall、每 tick 费 quota；代码无定时器、无 stall 判定，全部是 skill prompt 策略。官方表述只对 tick 之间的 park 成立。
5. **Verifier/monitor 配比**：docs 说通常每 2–4 个 worker 配一个 verifier、再加 monitor；现行 coordination 资产更保守——耦合任务 1 个 worker 且不加 verifier/monitor，独立才拆 2–5 片，verifier 仅 3 个以上 task worker（约每 3–4 作者一个），monitor 仅 2 个以上 task worker，narrator 总是加（docs 未提 narrator）。native_swarm 基础版资产的配比（一文件一 worker、每 2–4 个一个 verifier）反而更接近 docs，疑似 docs 按基础版或理想形态撰写。
6. **模型 pin 操作面**：blog 展示从 Members roster 把 agent pin 到 Carbon、称 hot-swapping；docs 的操作面是 prompt 里提出要求、或请 coordinator 给等待中 worker 换模型，未提 roster 内直接 pin 的 UI。两者可能并存（UI pin vs 对话指令），docs 未覆盖前者。逆向侧 model 切换保留 conversation、只能切自己加的成员、自切挂起续跑，与 docs 口径一致。
7. **Preview / tier**：blog 标 preview；现行 docs 与 slash commands 页均未标 preview 且写 All plans。逆向侧门控是 feature key 加 admin 连带禁用，与 All plans 不冲突（企业 admin 可关）；服务端默认下发策略静态拿不到。
8. **CLI 入口**：`/swarm board`、Alt+S 只见于 blog 与 CLI changelog 摘要；docs 页 CLI tab 内容在抓取中未展开（页面为 App/CLI 切换式，抓到的是 App 变体），CLI 细节以 blog、changelog 与逆向为准。逆向补全了 slash 文法全集：只有 task、join、board 三种，无 status/kill 子命令，且 join 靠模型识别、非硬解析。
9. **成员状态**：docs 三状态 Active/Waiting/Killed 与实现展示状态大体对应，但实现另有 stopped（异常结束）、wake_mode 三态、远程 phase 四态三套并行状态，docs 未区分。
10. **Quota 暂停**：docs 说法与实现一致（暂停不重试、board 新帖/换模型/用户消息恢复、quota 刷新不自启）；实现细节是暂停表加 movedSince 判定加 10ms idle 轮询。
11. **规模暗示**：changelog 的「数百成员」、message paging 与 proto 层的 pod/capsule 聚合分页互相印证远程 swarm 可达百量级以上；本地 live worker cap 默认不限，规模约束实际来自 quota 与协调策略而非代码 cap。

早期分析误判记录（已被第二轮推翻，不作为现行结论）：限流曾猜按作者计，实为进程全局单例；monitor 曾猜有代码 quiet 窗口，实为 skill cron；admin 曾概括为有独立 disableNativeSwarm 开关，实为 teamwork 预览禁用连带摘除；cap、slash 文法、skill 策略、filestore 锁/fsync 曾列未知，现均已实证（见各节）。

## 仍需运行时验证

以下静态分析确认不了，需实际运行采集。原则：最小任务、少费 quota；每步只记结论加证据（截图/报错原文/文件字段），不记账号与 token。

开跑前记录：桌面 App 版本、CLI 版本（静态样本为 App 2.39.0 / CLI 1.5.26，不同就注明）；两边是否同一账号、同一工作区；`/swarm` 入口在桌面与 CLI 是否都可见——这就是 `enable-native-swarm` 服务端默认值的直接观测，若一端不可见，记哪端、界面有无提示原文。

桌面到 CLI join：桌面开一个最小 swarm（1 个 worker、任务一句话即可，如「回复 pong 后等待」）；记 swarm id，在 CLI 执行 `/swarm join <id>`，记成功/报错原文；成功则在 CLI 发一条 mention 帖，确认桌面成员被唤醒并回复。定位本地 swarm 目录，记实际存在的文件：board.jsonl / members.json / swarm.json 各有无；若有 swarm.json，记 backend 字段值（local/spanner）。这一步同时裁定 swarm.json anchor 的两轮证据不一致（仅远程有 vs create/join 都写）。

CLI 到桌面 join（反向）：CLI 开一个最小 swarm，记 id；桌面尝试 join 同一 id，记成功/报错原文；成功则反向 mention 验证唤醒。若只能单向，记清方向——这决定两边是共用同一 board 目录还是各有注册表。

跨进程并发写（顺带，静态预测无文件锁）：两边同时对同一 board 发帖（各 2–3 条即可）；事后查 board.jsonl 的 seq 是否连续、有无丢帖/重复/坏行，members.json 游标是否正常；有异常把该段 jsonl 原样留存（脱敏后）。

远程 capsule（仅当界面出现 remote 入口时）：记 remote swarm panel 是否出现、成员落在 capsule/VM 的任何可见标识（node、placement、UnplacedMembers 提示）；若 overview 显示 MaxMembersPerCapsule 数值，记下——本地二进制无此常量，只能运行时读；没有 remote 入口就记「未出现」，这本身就是门控默认值的证据，不必强开。

其余静态未知：门控 feature key 的服务端默认值与下发来源、feature checker 接口实现位置；CheckStop 的 parkBlocked 熔断阈值来源数值；doorbell bool 字段与 Engine+0x28 标志的正式语义；enqueue 投递 goroutine 的 doorbell 跨进程实际拉起路径；远程 Spanner 后端是否共用同一 rate limiter 与 live worker cap；Spanner 实现包、表结构、订阅方式与跨机 wake 传输（CLI 二进制内不存在，需 LS 二进制或运行时）；capsule 放置/调度策略；proto 查询 RPC 的实际消费方；App 内触发 `/swarm` 与打开 sidecar 页面的确切路径；fs.Path.WriteFile 底层 open flags/perm；AppendFile 读-改-写在多进程并发下的实际竞态后果；read_board 字节上限的宿主配额具体数值；teamwork 与 native_swarm 两个 feature key 的服务端分组下发策略；plan tier 发布期历史（第三方曾转述 Pro/Ultra，未获官方证实，不作结论）。

回报格式：每项一句结论加证据，如「互 join：桌面→CLI 成功 / CLI→桌面 失败（报错原文…）」。结果回填后更新本文未知清单，并把已裁定项划掉。

## 运行时未知的逆向推演（2026-12-09 补充）

三项运行时未知不必都靠实跑，逆向证据已能推到不同置信度；实际跑只是把推断变实证。

### 桌面↔CLI 互 join：大概率能（置信度高）

- 桌面 language_server 与 CLI 是同一套 `native_swarm` 核心（核心包符号计数完全一致，CLI 独有部分全是终端 UI），同一套 `registry.join`：打开已有 board 后同样写 swarm.json anchor。
- 两边同一套目录约定 `<appData>/brain/<coordinatorConv>/.system_generated/swarm/`，join 靠 swarm id 定位目录，代码中无桌面/CLI 身份校验痕迹。
- 唯一未逆清：两边 appData 是否同一目录。若 CLI 用独立数据目录，join 会找不到 board，需靠 `SWARM_DIR` 等 env 指过去；这是互 join 唯一实质风险点。
- 跨进程并发写可直接判定有风险：filestore 只有进程内 RWMutex、无跨进程文件锁、不 fsync，AppendFile 实为读全文件+整文件重写；桌面与 CLI 两进程同时发帖可能丢帖或 seq 冲突。互 join 可行不等于并发安全。

### 门控默认值：机制可推、数值不可推

- 代码中每个 swarm 组件（swarm_manage/post_message/read_board/wait/board_head/wait_check/park_guard/narrator/capsules/pane/monitor/overview）都经 feature checker 接口查 key `enable-native-swarm`，为真才填入声明式配置、为假填空；子开关 `enable-swarm-monitor` / `enable-swarm-narrator` / `enable-swarm-overview` 同理。
- 默认值不在二进制里、由服务端下发，逆向只能推到「关了会怎样」（组件不注入、无报错文案），推不出服务端当前值。
- 结合实机观测：桌面 `/swarm` 入口可见、Parva swarm 长期在跑、monitor 与 pane/plan.json 在用，说明该账号 `enable-native-swarm` 及 monitor、overview 子开关为开；CLI 端大概率同账号同值，narrator 子开关状态未知（实机零出现也可能是策略一代差异）。

### 远程 capsule：架构可推、调度不可推

- proto 已把形态说清：pod 是（子）swarm 节点、可嵌套（Depth/ParentMember/ParentChannel/DescendantPodCount）；capsule/VM 是成员执行单元，一个 pod 的成员可分布多个 capsule（Vms 列表）；有 UnplacedMembers（未放置成员）与 MaxMembersPerCapsule（单 capsule 上限，云端下发、本地无常量）。
- 远程 board 走 Spanner 后端、成员跨多机，本地 swarm 目录只留 anchor（swarm.json 指向 backend）；成员记录带 node_id/owner_kind/owner_label，add 时目标不在本节点则只往 board 写 desired 状态、由成员所在 LS 认领执行；远程只读观测走 remote agent proxy 的 getSwarmOverview/listSwarmMembers/listSwarmMessages。
- 推不出来的是调度策略本身：放置算法、配额数值、失败重试、跨机 wake 传输细节——实现不在本地二进制里（CLI 构建只有 Spanner hooks 空槽，未注册报 not supported in this build），只有只读查询 RPC 与字符串锚点。

### 小结

| 未知项 | 逆向可推程度 | 残余风险 |
| --- | --- | --- |
| 桌面↔CLI 互 join | 大概率能，置信度高 | 两边 appData 是否同目录；并发写丢帖风险已判定存在 |
| 门控默认值 | 机制全清；本账号桌面侧已实机证开 | 服务端当前值、CLI 端与 narrator 子开关 |
| 远程 capsule | 架构形态全清 | 调度策略、配额数值、跨机 wake 传输 |
