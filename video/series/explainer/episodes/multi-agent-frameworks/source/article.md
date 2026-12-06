# 四个多 agent 协同框架：T3 Code、Orca、Paseo、herdr（资料，截至 2026-12-06）

来源全部是官方仓库 README 和官方文档，抓取日期 2026-12-06。这些项目更新很快，以官方当天页面为准。
没有实测，对比里的"优点、短板"一栏只引用官方自己写明的限制，归纳是作者判断，视频里会这样说明。

## T3 Code

来源：https://github.com/pingdotgg/t3code （README）、docs/internals/01_architecture.md、docs/user/permission-modes.md、docs/user/outside-agents.md

- 自我定位："The open-source control plane for coding agents."（编码 agent 的开源控制面）
- "T3 Code runs the coding agents on your machine and gives them one fast interface. Start a thread at your desk, then approve the next step from your phone."
- 支持 Claude Code、Codex、OpenCode、Grok Build、Antigravity、Kiro、Pi、Muse Code、fx，以及任何 ACP agent。机器上装好并登录一个 agent 就能控制。
- "T3 Code does not resell tokens. It drives the agents you are already signed in to."（不转卖 token）
- "Change models in the middle of a thread. Let Claude hand a task to Codex."（线程中途可换模型，可让 Claude 把任务交给 Codex）
- "One server, and every client shows the same threads. There are apps for iOS and Android."（桌面、网页、手机共用一个 server，iOS 和 Android 都有 app）
- 远程：本地网络、Tailscale 或 T3 Connect。
- Git：每个 thread 可以在自己的 worktree 里工作；审 diff，一个按钮提交、推送、开 PR。
- MIT 许可（仅源码；名称和品牌受商标限制）。
- 架构文档：执行留在拥有工作区的环境里（server 管 provider 进程、终端、Git、检查点、持久状态），web、desktop、mobile 通过认证的 RPC 控制。
- 权限模式（thread 级，可在输入框切换）：Supervised（命令和改文件都要批准）、Auto-accept edits、Auto（用 provider 的自动审查）、Full access（不弹批准）。新 thread 的默认值是 Full access，项目可覆盖，管理员可用策略限制。
- 外部 agent 通过 MCP 接入：Claude Code、Codex、ChatGPT 等可以读取项目和 thread、启动并发消息给 thread、监听事件。"Read only" 与 "Supervised → Full access" 两级授权，登录有效期 30 天。
- 贡献：README 写 "We have limited review capacity. Small, focused fixes are the most likely to be merged. Features need an approved discussion first."
- 受 Codex 桌面应用、Conductor、Claude Desktop、Cursor Glass 启发。
- 官方图（视频使用）：.github/readme/hero.webp 桌面界面和手机批准界面；图标 assets/prod/t3-black-web-icon-192x192.png。

## Orca

来源：https://github.com/stablyai/orca （README）、https://orca.dev/docs/model/worktrees 、https://orca.dev/docs/cli/orchestration

- 标语："Bots inside your agent IDE." "Open source. Bring your own everything: your Claude Code or Codex, your local or remote machines, your tools."
- MIT 许可；支持 macOS、Windows、Linux；有 iOS 和 Android 手机端。
- "Works with any CLI agent — if it runs in a terminal, it runs in Orca."（列表含 Claude Code、Codex、Grok、Cursor、GitHub Copilot、OpenCode、Amp、Antigravity、Pi 等三十多个）
- Orca Bots：在 Slack、Linear 或 GitHub 里让 bot 修 bug，回来拿到测试过的 PR；跑在你自己的 Claude Code 或 Codex 上。
- Chat 或终端：任何 agent 可以用 Chat UI 或原始 CLI 运行，对话可以在两者间切换而不丢上下文。
- Orchestrate Agents："Hand a big task to one agent. It splits the work, starts worker agents in their own workspaces, and brings their results back to you."
- 编排文档：结构化多 agent 层，包含 Run（命名空间加协调者收件箱）、Tasks、Dispatches、受监督的 workers、消息和决策关卡；文档标注 "Experimental"，需在 Settings → Experimental 开启；worker 可以再启动 helper worker，嵌套深度默认 4。
- Run Anywhere：配对远程 Orca Server、使用任意 SSH 主机，或给 worktree 配独立云 VM；笔记本休眠时 agent 继续运行。
- 手机端：agent 需要你时推送，在聊天里回复。
- Review AI Output：在 diff 的具体变更行上写批注，把有针对性的反馈发回给 agent。
- Git：根据 diff 起草 commit message 和 PR，把失败的检查或 PR 评论发回 agent 修。
- Parallel Worktrees：把任务拆进隔离环境，多个 agent 并排干活互不干扰。文档："Orca is worktree-native. Instead of branching and stashing on one checkout, every task gets its own on-disk copy of the repo via git worktree."
- 其他：Design Mode（点浏览器里的元素，把 HTML、样式、选择器贴给 agent）、GitHub 与 Linear 原生集成、Orca CLI（agent 能做人能做的事：建 worktree、起 worker、驱动浏览器）、插件、自动化定时任务、Computer Use。
- README 自述："we ship daily, so this list is perpetually behind."（每天发版，清单永远落后）
- 官方图（视频使用）：docs/assets/readme-hero.jpg 协调者加 worker 并行与手机端；图标 resources/build/icon.png（虎鲸）。

## Paseo

来源：https://github.com/getpaseo/paseo （README）、https://paseo.sh/docs/parallel-development 、https://paseo.sh/docs/connectivity

- 定位："Paseo is an open source agentic development environment for desktop, mobile, web, and CLI."：agent、编辑器、终端、diff、PR、浏览器在一个窗口里。
- 架构："Paseo runs a local server called the daemon that manages your coding agents. Clients like the desktop app, mobile app, web app, and CLI connect to it." 桌面应用打开时自动启动 daemon；也可 `npm install -g @getpaseo/cli` 在服务器上跑；有 Docker 镜像。
- 并行：每个任务一个 workspace，带自己的 git worktree 和分支，里面有 agents、文件、diff、终端、浏览器标签。
- 内置编排："Agents in Paseo can create worktrees, launch other agents, and talk to them, across providers."
- Skills（`npx skills add getpaseo/paseo`）：`/paseo-handoff`（在 agent 间交接，作者的用法是 Claude 做计划然后交给 Codex 实现）、`/paseo-advisor`（拉起一个 agent 当顾问，给第二意见但不替你干活）、`/paseo-committee`（组成两个观点对比的 agent 委员会，退一步做根因分析并出计划）。
- 支持 Claude Code、Codex、Copilot、OpenCode、Pi、Antigravity、Muse Code，也能跑 Cursor、Gemini CLI 等。
- 跨设备：iOS、Android、桌面、网页、CLI；"The mobile app is the full app, native on iOS and Android."
- 远程访问：可选的端到端加密 relay；也可直连 TCP、Tailscale 或其他 VPN。
- 隐私："No telemetry, tracking, or forced login."
- 语音控制：可以口述任务。有 TypeScript SDK、插件系统（插件运行在 daemon 上，所有客户端同样显示）。
- 许可：Apache-2.0（README 末尾）。
- 局限（官方自述）：插件 "run with access to your daemon machine and inside connected clients; install only code you trust." README 写 "built by one person and funded by the people who use it."（一个人开发）
- 官方图（视频使用）：https://paseo.sh/hero-mockup.png 桌面界面加手机；Logo packages/website/public/logo.svg。

## herdr

来源：https://github.com/herdrdev/herdr （README，终端版）、https://herdr.dev/ 、https://herdr.dev/core/ 、https://herdr.dev/mobile/ 、https://herdr.dev/guide/ 、https://herdr.dev/docs/concepts/ （文档版本 Latest 0.9.5）

- 现在分三层加一个终端版：
  - herdr-core（命令 `hc`）："A terminal runtime for coding agents. hc runs programs in terminals that stay alive, lets agents start and steer other agents, and lets you attach to any of them and take over. The Herdr app is built on it." 支持 macOS、Linux、Windows。
  - Herdr app：桌面应用，macOS、Windows、Linux。官网："Herdr is an app for running coding agents that you shape by asking." 布局、侧栏、标签、快捷键、主题都是 ~/.config/herdr-app 下的纯文件，里面有 AGENTS.md 说明给 agent 看，让 agent 帮你改。官网展示社区布局 757 个、mod 1507 个（2026-12-06 页面）。
  - 手机端：iPhone、iPad、Android。"Your phone connects to them over SSH, with nothing in between." "There's no Herdr account and no server of ours in between." "Herdr TUI isn't supported."（手机端不支持终端版）收件箱按状态排序：needs you、done、working、idle。
  - Herdr TUI（README 里的版本）：Rust 单一二进制，不用 Electron，在你现有终端里跑；tmux 风格前缀键加鼠标；Apache-2.0。
- 关掉窗口也不停："Every program runs in a terminal that lives in herdr-core, not in a window. Close the app, quit your terminal, update either one: the program keeps going, and you attach to it again where it was." README（TUI）补充：服务器或机器重启后会恢复布局，并可恢复支持的 agent 会话，但原来的进程不会存活。
- 不包装 agent："Herdr runs real terminals, so your agents work the way they do now." README：herdr doesn't wrap or replace them; it owns their terminals.
- 状态来自程序自己报告：core 页写 "herdr-core draws nothing and guesses nothing. A terminal's status (working, done, needs you) is what its program reports through OSC 7501, the open Program Status Protocol. No screen scraping, no list of known agents." 官网写 "Agents that support OSC 7501 ... also show whether they're working, done or need you."
- agent 指挥 agent：`hc run --bg --name review codex "review src/x.rs. Done: hc send $HC_TERMINAL_ID"` 启动，`hc wait review` 等待，`hc read` 读结果，`hc send review "also check the tests"` 追加指令；helper 在启动它的 agent 名下，完成时报告，启动者停止时 helper 也停止。
- 多机器：`hc machine add` 通过 SSH 加服务器、虚拟机或另一台笔记本，它们的终端并入同一个侧栏；Tailscale 也可用。
- 引导文案："Made for your agents. Remade by them."
- worktree：官网 Guide 的示例提示 "One worktree per issue"：开一个 issue 的 worktree，在上面启动 Codex，新的 space 嵌在对应仓库下。
- 许可：Apache-2.0（README）。
- 官方图（视频使用）：https://herdr.dev/assets/og-herdr.png 桌面应用界面；https://herdr.dev/mobile/inbox.webp 手机收件箱；README assets/logo.png（羊角和 `>_` 提示符的羊，吉祥物）。
- 局限（官方自述）：手机端不支持终端版；状态显示依赖程序通过协议上报；文档版本号 0.9.x。

## 共同点（来自上面的原文）

- 都不卖模型，用你自己已经登录的 agent（T3 Code 与 Orca 明写；Paseo "Self-hosted: Agents run on your machine"；herdr "Herdr runs real terminals"）。
- 都支持多家 agent，Claude Code 和 Codex 都在支持列表里。
- 都有手机端：T3 Code（iOS、Android）、Orca（iOS、Android）、Paseo（iOS、Android）、herdr（iPhone、iPad、Android）。
- 都有 agent 指挥 agent 的机制：T3 Code（交接加 MCP）、Orca（Run、Task、worker）、Paseo（内置编排和 skill）、herdr（hc run、send、wait、read）。
- 许可：T3 Code 与 Orca 为 MIT，Paseo 与 herdr 为 Apache-2.0。
