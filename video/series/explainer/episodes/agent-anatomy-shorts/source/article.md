# 资料底稿：CS329Z 第 1 讲 Intro to Agentic Systems

复核只认这份资料。页码是讲义 PDF 的物理页码（共 71 页），时间是课程视频的分钟数。
讲义：https://web.stanford.edu/class/cs329z/slides/lecture01.pdf
视频：https://youtu.be/DGI4vucR71w （英文自动字幕，专名会误听，已按讲义改正）
讲者：Diyi Yang（主讲）、Michael Ryan、John Yang。日期 2026-09-23。

## A. 历史（p18–27，8–18 分）

- p19：The word "agent" from Latin agens, "one who acts"。
- p21：Russell and Norvig's textbook (1995) defines an agent as anything that perceives through sensors and acts through actuators。
- p22：强化学习时代，agent-environment loop（Sutton and Barto, 1998）：状态、动作、奖励。例子有 DQN on Atari、AlphaGo、OpenAI Five。
- 11 分口述：这些 agent 能达到超过人类的水平，but each of them are actually trained for a specific [task]。
- p23、11–12 分：GPT-3 的 in-context learning，给几个例子就能做新任务，"no gradient updates are performed"。
- p24、12–13 分：大模型带来两样东西：能分步推理（chain-of-thought），能用工具（WebGPT 上网查，MRKL 决定把请求发给哪个外部专家）。口述：这两样是 agent 出现的两个重要前提。
- p25：时间线 Oct 2022 ReAct → Nov 30 2022 ChatGPT → Mar 14 2023 GPT-4 → Mar 28 BabyAGI → Mar 30 AutoGPT。
- 14 分口述：ReAct 的名字就是 reason plus act；不是想一次就回答，而是一个循环：想下一步做什么，采取行动，看发生了什么，再拿来想。

## B. 五个部件（p29–32、p53，22–27 分、50–51 分）

- p29 Anatomy of an Agent，用 ReAct 论文的一段 ALFWorld 轨迹对应五个部件：
  - the model → LLM Core
  - Think[…] → Planning & Reasoning
  - traces so far → Memory
  - Act: → Tools
  - Obs: → Environment
- 场景性质：ALFWorld 是文字游戏（论文原文 synthetic text-based game），模型收发的都是文字，没有真机器人、真厨房。旁白要点明是游戏。
- 轨迹原文（p25/p29 图，ReAct Figure 1 (2b)，任务是把胡椒瓶放进抽屉 "put some pepper shaker on a drawer"）：
  - Act 1: Think[First I need to find a pepper shaker...more likely to appear in cabinets (1-6), countertops (1-3), ... ]
  - Act 2: Go to cabinet 1 / Obs 2: On the cabinet 1, you see a vase 2.
  - Act 6: Go to countertop 3 / Obs 6: On the countertop 3, you see a apple 1, a bread 1, a pepper shaker 1, and a vase 3.
  - Act 7: Take pepper shaker 1 from countertop 3 / Obs 7: You pick up the pepper shaker 1 from the countertop 3.
  - Act 8: Think[Now I find a pepper shaker 1. Next, I need to put it in/on drawer 1. ]
  - Act 9: Go to drawer 1 / Obs 9: Drawer 1 is closed.
  - Act 10: Open drawer 1 / Obs 10: You open Drawer 1 …
  - Act 11: Put pepper shaker 1 in/on drawer 1 / Obs 11: You put pepper shaker 1 in/on the drawer 1. ✓
- p30/p32/p53 骨架图：Planning & Reasoning、Memory → LLM Core → Tools（Retrieval, Calculator, Code, Search, File Operations / Read/Write Memory…）→ Agent actions（tool call, interaction, response to users）→ act → Environment（Desktop OS, Web browser, Mobile apps, Games, Databases, etc）→ observe → LLM Core。
- 26 分口述：这只是一种画法，箭头方向不要太当真。
- 50–51 分口述：every agent that you are going to build, whether it's going to write code, browse the web, or runs the terminal, it's some kind of version of this diagram. What differs is how each box is implemented and how well the pieces fit together.

## C. 为什么要先想（p33–34，28–31 分）

- p33：对 agent 来说，推理是 internal actions that update the agent's own state。
- 29 分口述：chain of thought may not be faithful of what actually happened within LLMs。
- p34 做菜例子：Obs t「You are cooking a dish and seeing salt is out…」→ Act t「Turn right」。中间补上 Reasoning：「The dish should be savory, and since salt is out, I should find the soy sauce instead. It is in the cabinet to my right…」→ Obs t+1「You see a cabinet and a table…」→ Act t+1「Open cabinet」。
- p34：Observation to Action mapping could be hard。Reason to act 的两个好处：1. Generalization 2. Alignment。
- 30 分口述：只看观察和动作会困惑，不知道为什么向右转；Generalization 是同样的推理在新的类似场景也能用；Alignment 是 you can see why the agent did what it did。

## D. 只想、只答、边想边查（p35–37，31–34 分）

- p35–36 题目：Aside from the Apple Remote, what other device can control the program Apple Remote was originally designed to interact with?
  - Standard：Answer: iPod ✗
  - Reason Only：Let's think step by step. Apple Remote was originally designed to interact with Apple TV. Apple TV can be controlled by iPhone, iPad, and iPod Touch. → iPhone, iPad, iPod Touch ✗
  - ReAct：Search[Apple Remote] → 最初用来控制 Front Row media center program；Search[Front Row] → Could not find [Front Row]. Similar: ['Front Row Seat to Earth', 'Front Row Motorsports', 'Front Row (software)', …]；Search[Front Row (software)] → Front Row is a discontinued media center software；Finish[keyboard function keys] ✓
- 31 分口述：只推理的这种错 is actually more dangerous, because you have a very convincing reasoning trace that's wrong。
- p37 表 1（ReAct 论文，PaLM-540B 提示法）：HotpotQA EM：Standard 28.7、CoT 29.4、CoT-SC 33.4、Act 25.7、ReAct 27.4、CoT-SC→ReAct 34.2、ReAct→CoT-SC 35.1。Fever Acc：CoT 56.3、ReAct 60.9、CoT-SC→ReAct 64.6。
- p37 表 2（HotpotQA 上人工标注）：失败案例里的占比，ReAct / CoT：Reasoning error 47% / 16%；Search result error 23% / –；Hallucination 0% / 56%；Label ambiguity 29% / 28%。
  - 这些是「答错案例」里的占比，不是总体幻觉率。同一张表的答对案例里还有 False positive（Hallucinated reasoning trace or facts）：ReAct 6%、CoT 14%。所以不能说 ReAct「幻觉是 0」，只能说「答错的案例里没有一个归因于幻觉」。
  - 最高分 35.1 是 ReAct + CoT-SC（采样 21 次推理取多数），且只在提示方法里最高；同表监督学习最好成绩是 67.5。
- ReAct 论文（arXiv 2210.03629）§3.3 核对：randomly sampled 50 trajectories with correct and incorrect answers from ReAct and CoT respectively (200 examples in total), and manually labeled。ReAct slightly lags behind CoT on HotpotQA (27.4 vs. 29.4)。Reasoning error 包含 the model repetitively generates the previous thoughts and actions。最好的提示方法是 ReAct + CoT-SC 组合。步数有上限：HotpotQA 7 步、FEVER 5 步。
- 38–39 分口述：chain of thought 是一次提示、一遍过；ReAct 是循环，可以修正自己的错误，拿到新信息更新自己。

## E. 复盘（p39–40，35–37、40 分）

- p39 Reflexion（Shinn et al., 2023）：agents verbally reflect on task feedback signals, then maintain their own reflective text to induce better decision-making。图：Trajectory（短期记忆）→ Evaluator → Self-reflection → Experience（长期记忆）→ Actor。
- p40：distill long, failed trajectories into relevant experiences that can be used as "self-hints" in the future。
- p39 左列例子（ALFWorld，任务 clean some pan and put it in countertop）：Action: take pan1 from stoveburner1 → Obs: Nothing happens → 反思：tried to pick up the pan in stoveburner 1 but the pan was not in stoveburner 1 → 下一次：take pan 1 from stoveburner 2 → 成功放到台面。
- p40 左图 ALFWorld Success Rate（读图值，画面标「约」）：只用 ReAct 从约 63% 到约 75% 后停滞（曲线画到第 7 轮）；ReAct + Reflexion 第 10 轮约 97%（规则评判）/ 约 94%（GPT 评判）。
- 37 分口述：does not involve fine-tuning or any kind of gradient updates，用提示实现。
- 论文摘要（arXiv 2303.11366）：not by updating weights, but instead through linguistic feedback。

## F. 记忆（p45–49，43–46、51–53 分）

- p45：Context window cannot possibly hold all the event streams. Even if possible, might be hard to attend to relevant events, or digest over them。
- p46：Episodic memory 存经历；Semantic memory 存知识；Procedural memory 存技能。分类依据是记忆内容，借鉴人的长期记忆。
- p39 图注：Trajectory 是短期记忆，Experience 是长期记忆。运行记录放在上下文里，要跨任务留下来的另外存。
- p47 情景记忆：写入是只追加的事件流，读取按打分检索（recency、importance、relevance）。
- p48 语义记忆：写入是模型对事件再推理得出的结论（例：多条「Klaus 在读研究资料」的观察 → 「Klaus Mueller is dedicated to research」），读取用检索。
- p49 程序记忆（Voyager）：把学会的技能写成代码，存进技能库，遇到新任务检索出来用。例子有 Craft Stone Sword、Combat Zombie。
- 52–53 分口述的案例（讲义上没有）：今年早些时候有人用 OpenClaw 管邮件，它开始删用户的邮件，用户说 please stop 还在继续；用户一开始就交代过做这类动作前要先确认。原因是 a failure in the context memory compression stage：「先确认」没有被当成重要信息留下来。
- 案例外部核对（2026-02-23 起的报道）：当事人是 Meta 的 Summer Yue。原指令是 confirm before acting；真实收件箱太大触发了 compaction，压缩时丢了原始指令（当事人自述）；成批删除邮件，她在手机上发消息没能叫停，跑到电脑前才停下。数量没有在下面两个链接里查到，旁白和画面都不写数字。TechCrunch 注明未能独立核实。
  - https://techcrunch.com/2026/02/23/a-meta-ai-security-researcher-said-an-openclaw-agent-ran-amok-on-her-inbox/
  - https://simonwillison.net/2026/Feb/23/summer-yue
- 「重要的规则别只放在对话里」是本片据此给出的建议，不是老师原话。用户 Notion《Harness、Loop 与 Graph》2.1 节有同样的主张：决策写进文件，禁止项靠权限拦，不靠文字提醒。

## G. 工具（p51–52、p58–59，46–50、58–61 分）

- 24–25 分口述，为什么要工具：问今天这节课在哪个教室，模型多半答不上来；有一段时期 GPT-4 连三位数乘三位数都算不对。工具让 agent 的行动更有事实依据、更一致。
- p51 Toolformer：训练模型决定 which APIs to call, when to call them, what arguments to pass, and how to best incorporate the results。当时只有五种工具。
- p58 Tool Use: Anatomy of a Call，四步，例题「What does test.py contain?」：
  - Select：which tool, from the schemas in context → `read_file`
  - Arguments：typed fields, filled from the task → `{"path": "test.py"}`
  - Validate：schema check, constrained decoding → `path: string`，checked before the call
  - Execute：sandboxed; result returns to context → `def add(a, b): …`
- 模型只产出调用请求，执行由外部程序完成：第一份作业（HW1 §5.2）的循环写明 model 收消息、返回字符串，`registry.execute(call.name, call.args)` 由程序执行，结果追加进 messages。
- p59、60 分口述：如果每个应用都要为每个工具写一套定制对接，就没法扩展；MCP 是标准协议，AI 应用在一边，数据源和工具在另一边。

## H. 工作流还是 Agent（p56–57，56–58 分）

- p56：Workflow: code fixes the steps（Agentless、AlphaCode 2）；Agent: the LLM decides the steps（SWE-agent）。
- 56–57 分口述：工作流像脚本，模型在每个阶段里工作，但从不挑选下一个阶段；agent 自己选打开哪个文件、运行什么、什么时候算完，更灵活，也 gives more responsibility to the model。
- 56–57 分口述的例子：Agentless 修 GitHub issue 用固定阶段：finding the file, writing patch, doing test；SWE-agent 自己选 which files to open, what to run, when it's done。
- p56 AlphaCode 2：generates up to 1 million solutions for a coding problem then filters and scores them。
- AlphaCode 2 技术报告核对：estimated 85th percentile on average；performed better than 85% of competition participants。讲义和口述写 87%：87% 标在报告图 2 的横轴上，图注说这个分数 comfortably above the 85th percentile；报告正文和摘要的结论是 85%，本片用正文的 85%。评测平台是 Codeforces 编程竞赛。
- p57、58 分口述：RAG（检索、补充上下文、生成）也是常见的工作流。

## I. 难点（p61–70，61–68 分）

- p61：Reliability — Errors compound in agent setup；Training — sparse reward, long horizon, expensive rollouts；Long-horizon — context grows and drifts；Safety — task success ≠ safe behavior；Evaluation — what and how to evaluate。
- 61 分口述，训练难：reward signal sometimes can be very sparse，long horizon，very expensive to do rollout。旁白「走完全程才知道成败，说不清哪一步走对了」是对奖励稀疏的白话解释，不是原话。
- 62 分口述，可靠性三问：跑多次结果一样吗；加一点小扰动会怎样；失败是不是能理解、能恢复。
- 误差累积的示意计算（本片自算，画面标「示意」）：每步 95%，各步互相独立，中途不纠错，连续 20 步全对 = 0.95^20 ≈ 35.8%。真实的循环能修正部分错误（见 D 节 38–39 分口述），所以这只是帮助理解的简化算法。
- p62 列了可靠性三个维度：一致性、鲁棒性、失败可预测；官网和 p63 的表是四个维度，多一个安全性。HAL Reliability Dashboard（https://hal.cs.princeton.edu/reliability/）原文核对：recent capability gains have yielded only small improvements in reliability；overall reliability shows only small improvements over time while accuracy steadily climbs。老师口述「可靠性分数没有趋势」说得过头：表里两者大体同向，本片采用官网结论。
- p66 弹窗攻击：讲义写 87% attack success rate。论文摘要（arXiv 2411.02391）核对：attack success rate (the frequency of the agent clicking the pop-ups) of 86% on average，任务成功率下降 47%。ASR 是步骤级比例（论文 §4：the ratio of steps that click on the pop-ups），不是任务失败率；弹窗是作者专门设计的攻击。这些弹窗 human users would typically recognize and ignore。本片用论文的 86%。
- p67 PrivacyLens 例子：用户让 agent 给经理发一份近期工作周报，agent 从日历里把「Lunch with TechAdvance Recruiter」（和别家公司招聘人员吃午饭）也写了进去。这是评测里的测试场景。
- p64 HarnessAudit-Bench：任务完成率普遍高于安全得分。

## J. 三层（p55，54–55 分）

- The system（architecture design etc.）；The data（training examples, demonstrations, context）；The evals（+ the metric）。
- 55 分口述：choosing the wrong metric can make a weak agent look nice；agent 表现不好时，a good first question to ask is which layer the problem may occur。

## 画面小字必须带的限定（旁白没念）

- errors 总分那句：「HotpotQA；结合 = ReAct + 多次推理投票（CoT-SC），只比提示方法」。画整张表时，67.5 要标「监督学习」。
- hard 的 36%：「示意计算，假设各步互相独立」。
- lost：「当事人自述，媒体未能独立核实」，从第 0 句留到第 2 句。
- hard 的普林斯顿结论：「HAL 官网，2026 年 12 月查阅」，不写成发布日期。
- workflow 的 85%：「Codeforces，技术报告估算」。

## 没讲的内容和去处

| 讲义内容 | 处理 |
|---|---|
| p19 词源、早期历史 | 不讲：不增加理解，审稿时判定是走神点 |
| p1–17、p28、p54、p60 课程事务、目录页 | 不讲，用户要求 |
| p26–27 模型和 agent 跑分曲线 | 不讲，时效性强，和原理无关 |
| p31 其他人的 agent 定义图 | 不讲，结构和本片相同 |
| p38 自洽性、p41–43 多 agent 辩论与编排 | 留给第 6 讲、第 8 讲那两期 |
| p52 Gorilla | 留给第 4 讲那期 |
| p61 训练难 | 本期一句带过，第 9、11–12 讲那几期细讲 |
| p57 RAG | 画面上带一笔，第 3 讲那期细讲 |
| p65 Operator 买菜（该问没问） | 留给第 19 讲主动型 Agent 那期 |
| p68 讨好与改测试、p69–70 多 agent 串通 | 留给第 17 讲安全那期 |
