# 四个多 agent 框架怎么选：T3 Code、Orca、Paseo、herdr

T3 Code、Orca、Paseo 和 herdr 都不是模型，管的是你电脑上已经登录好的 Claude Code、Codex 这类 agent。四个都支持多家 agent，也都有手机端，区别在于把控制权放在哪一层：统一界面、并行工作台、一体化环境，还是终端运行时。内容只来自四个项目的官方 README 和文档，截至 2026 年 12 月，没有做实测。

**【T3 Code：统一的控制面】**

官方自称编码 agent 的开源控制面，MIT 许可。它驱动已登录的 agent，不转卖 token。一个 server 对应桌面、网页和手机，每个 thread 可以有独立的 worktree，审完 diff 一个按钮提交、推送、开 PR。权限分四档，新 thread 默认是完全放开的 Full access。官方也写明审查精力有限，新功能要先在讨论区通过。

**【Orca：以 worktree 为核心的工作台】**

MIT 许可，任何命令行 agent 都能跑，Chat 界面和原生终端可以来回切。每个任务一份独立的仓库副本，审查时能在 diff 的具体一行写批注，再发回给 agent。协调 agent 可以拆任务、拉起 worker，默认嵌套四层，不过文档把这块标成了实验功能。Bots 能在 Slack、Linear 或 GitHub 里接需求，用你自己的 Claude Code 或 Codex 做出 PR。

**【Paseo 和 herdr：一个重编排，一个重终端】**

Paseo 是 Apache-2.0 的开发环境，本机跑 daemon，桌面、手机、网页和命令行都是客户端。agent 能自己建 worktree、拉起别的 agent，还能跨 provider 对话，自带交接、顾问、委员会三个 skill。官方说明项目由一个人开发，插件只装信任的。herdr 同为 Apache-2.0，分成 herdr-core、桌面 app 和手机端，手机通过 SSH 直连，不需要账号。终端由 core 托管，关掉窗口照样运行，状态由程序通过 OSC 7501 协议自己上报，agent 之间用 hc 命令拉起、发消息、等结果。文档版本还停在 0.9.x。

**【怎么选】**

要统一好用的界面，看 T3 Code。想把派活、审 diff、提 PR 放进一个工具，看 Orca。想让 agent 自己调度 agent，再用手机盯着，看 Paseo。本来就长在终端里，看 herdr。这是按官方文档做的归纳，项目更新很快，以官方文档为准。
