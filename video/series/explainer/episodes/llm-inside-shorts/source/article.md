# 资料底稿：CS329Z 第 2 讲 LLMs for Builders

复核只认这份资料和它指向的原文。页码是讲义 PDF 的物理页码（共 176 页）。
讲义：https://web.stanford.edu/class/cs329z/slides/lecture02.pdf
讲者：Diyi Yang、Michael Ryan、John Yang。课堂视频 https://youtu.be/Vr1NzH8bT44 （字幕没拿到，本集不引用老师口头说法）。
标 [补充] 的不在讲义里，是为了讲清楚另外查的一手资料。

## A. 语言模型（p6–23）

- p2–3：课程站在 LLM 技术栈的最上层（Agent、RAG、聊天机器人），但仍要懂一点底层怎么工作。
- p4 学习目标：理解训练和推理里的核心设计选择；说清这些选择带来的限制怎样影响应用。
- p7–8：一串 token 的概率 = 每个 token 在前文条件下的概率连乘。例句 The class was about agents.，P(The)=0.0377，P(class|The)=0.0001，P(was|…)=0.0344，……连乘得 1.2e-17。
- p13：语言模型是生成式模型，所以可以从里面采样。
- p15–17：The class was about 之后的下一个 token：to 0.3171、as 0.0491、the 0.036、a 0.033、two 0.0147、how 0.0124、getting 0.0101、three 0.01、time 0.0091、“ 0.0081。
- p18：接上 to 之后：be 0.1501、begin 0.0855（讲义选了它）、go 0.0627、start 0.0496……“We don't always have to pick the most likely next token.” 采样策略：greedy、top-p（nucleus）、top-k。
- p19：最后写成 The class was about to begin.
- p20 温度：图是 “I am tired, I will take a __” 在 T=0.1/0.5/1.0/2.0 下的分布，T 越低越集中在第一名，T 越高越平。
  讲义写“把所有概率除以 T 再归一化”，**这句不严谨**：直接除再归一化，分布不变；实际是 softmax 之前把 logits 除以 T。本集只讲效果，不复述这句。
- p22：温度和 top-p/top-k 增加多样性；数学、代码更可预测，用低温；创意写作可能受益于更高的多样性；beam search 时间和内存开销更大。
- [补充] 就算温度设成 0，线上接口也可能给出不同结果：Thinking Machines 用 Qwen3-235B 在温度 0 下生成 1000 次，得到 80 种不同的完整输出。https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/

## B. 架构（p24–91）

- p27–60：Transformer（2017，Attention Is All You Need），只用解码器的版本：词嵌入 + 位置嵌入 → 注意力层 + 前馈层，叠 N 层 → LM Head → softmax 得到概率。
- p35–41：每个 token 的激活乘三个权重矩阵得到 Q、K、V；softmax(QKᵀ/√d) 得到权重，再乘 V。p37 因果掩码：不能看后面的 token。p44–48 多头。
- p61：自注意力每层复杂度 O(n²·d)，顺序操作 O(1)。“O(1) 对 GPU 并行训练是大事”；“O(n²) 意味着长上下文变贵”。
- p63–82 线性注意力：去掉 softmax，先把 K 和 V 乘起来，得到固定大小的状态 S，每来一个 token 更新一次，旧的 K、V 可以丢掉。
- p83：线性注意力更快、更省内存（Transformers are RNNs）。
- p84：但长上下文更吃力（RULER 图：RWKV-v5-7B、Mamba-2.8B 在 1K–4K 都低于 Llama2-7B；到 8K，RWKV 约 13，Llama2 和 Mamba 约 0–1）。RULER 原文：both underperform the Transformer baseline Llama2-7B by large margins up till the length of 4K。
- p85：架构本身没有规定长度上限，限制来自位置嵌入只学过训练时的长度。
- p87 对照：完整注意力 O(n²)，每个 token 能回看所有前文，KV 缓存随长度增长 O(n)；线性注意力 O(n)，新 token 只和压缩过的状态打交道，内存固定，长上下文更难。
- p88–90：实际常混着用。Kimi K3 原文（arXiv 2607.24653，2.1 节）：Each block contains 3 KDA layers followed by 1 Gated MLA layer, giving a 3:1 mixing ratio（KDA = 线性注意力，MLA = 全局注意力）。
- p91 和 Agent 的关系：Agent 会碰到极长的上下文；推理效率是设计时要考虑的；懂架构能帮你选对模型；围绕具体模型的长处和短处做 harness。

## C. 训练（p92–118）

- p94–100：拿一段真实文字，让模型猜下一个 token，正确答案的概率越低，损失越大（交叉熵）。例子：正确答案是 how，模型只给 0.0124。
  讲义写 -log(0.0124)=1.907，用的是以 10 为底；训练里通常用自然对数，约 4.39。本集不念这个数。
- p102–106 预训练数据：抽文字 → 规则过滤 → 去重 → 质量过滤。DCLM（arXiv 2406.11794 图 4）：DCLM-Pool 有 2000 亿份文档；19.9% 过了规则清洗，13.7% 去重后留下，最后 DCLM-Baseline 只剩 1.4%。50.8% 是被英语过滤器去掉的（不是英文）。百分比都以原始文档总数为分母。
- p107–111 数据配比和中期训练（midtraining）：在预训练后段提高目标领域（数学、代码等）数据的比例。
- p113 指令微调：用大量任务的问答训练，能推广到没见过的任务（Flan：1.8K 个任务）。
- p114–115 人类偏好（RLHF）：人给多个回答排序，训练奖励模型，再用强化学习优化。问题：标注的人不一定可靠；每个人偏好不同；会带来讨好（sycophancy）、装权威；数据来源可能不道德。
- p116 可验证奖励的强化学习：单元测试、Lean 证明、精确匹配、系统状态。适合数学和代码；验证器的设计要小心。
- p117–118 专门为 Agent 训练：SWE-smith（arXiv 2504.21798）在 128 个真实 GitHub 仓库里自动造 bug，得到 5 万道带可运行环境的修 bug 任务；用它训练的 SWE-agent-LM-32B 在 SWE-bench Verified 上是 40.2%（原文写比训练前 +33.4）。

## D. 推理（p119–148）

- p123–133 prefill 和 decode：prefill 把提示词一次并行处理；decode 一个一个生成 token，复用前面算好的 K、V（KV 缓存）。
- p134 屋顶线模型：decode 落在受内存带宽限制的一侧，prefill 落在受算力限制的一侧。
- p135 指标：prefill 决定第一个 token 要等多久（time to first token）；decode 决定每个输出 token 的间隔（time per output token）。
- p136–137 推测解码：小模型先打草稿，大模型一次检查好几个。Chinchilla 上快 2–2.5 倍（arXiv 2302.01318）。本集不讲，时长所限。
- p139 思维链：苹果题，直接答 27（错），写出步骤答 9（对）。
- p140 推理模型例子：80 美元的夹克，涨价 25%，再打 25% 折扣，是多少？80→100→75，不是 80。
- p142–144 推理强度：low / medium / high 可以调，GPT-OSS 写在系统提示里；训练时对 token 用量加不同惩罚（Inkling），或者每档各训一个老师再合并（Kimi K3，原文档位 low/high/max）。
- p145–146 多次采样：生成很多份，用验证器（单元测试、证明检查）挑。Large Language Monkeys（arXiv 2407.21787）：SWE-bench Lite 上，采 1 次解决 15.9%，采 250 次解决 56%（只要有一次对就算）。
- p147–148 没有验证器就投票：Self-Consistency（arXiv 2203.11171），多次采样取出现最多的答案。表 3：ARC-Challenge，PaLM-540B 85.2→88.7，LaMDA-137B 55.1→59.8。

## E. 给 Agent 用（p149–173）

- p150：Agent 的部件图，中间是 LLM。
- p152：系统由多个部件组成，部件之间要有共同的约定（shared contract）。
- p153–154 约束解码：强制模型按指定结构输出。SGLang 原文第 4 节：检索当前状态允许的 token，把不合法 token 的概率设为零。
- p155–156 DSPy Signatures 例子：message = "I'm Sarah(sarah@acme.co). Meet Thursday?"，输出 name="Sarah"，email="sarah@acme.co"，intent="meeting"；intent 只能是 meeting / intro / follow-up。
- p159 工具调用（Toolformer）：模型在文字里写出 [Calculator(400 / 1400) → 0.29] 这样的调用。
- p161–162 上下文工程：上下文里有系统提示、消息历史、记忆、工具结果、附件文件。
- p163–164 上下文腐烂（context rot）：OOLONG（arXiv 2511.02817）。任务是在长文本里逐条找、逐条分类，再统计。表 2，OOLONG-synth，GPT-5：8K 85.56 → 128K 46.36；Claude-Sonnet-4 74.43 → 48.02；Gemini-2.5-Pro 88.13 → 25.06；Gemini-3-Pro 90.94 → 62.42。原文：Most models score below 50% on OOLONG at 128K context；几乎所有被测模型支持至少 200K 上下文。
- p165：没有唯一正确的上下文做法，要自己试。
- p166 避免臃肿：Pi 只有 read、write、edit、bash 四个工具。HarnessTax（https://arena.ai/blog/coding-agents-harness-tax ）：同一批模型放进 Claude Code、Codex、Pi，成功率受 harness 的平均影响，SWE-bench Lite 在 ±2% 内，Terminal-Bench 2.0 约 ±5% 内；成本差别明显，Claude Code 约为 Pi 的 2.0 倍（SWE-bench Lite）和 1.5 倍（Terminal-Bench 2.0）。每个基准只抽 30 道题，每题跑 3 次。Claude Code 的初始上下文平均是 Pi 的 10 倍以上（7 个模型）。Pi 不是每次都最便宜：p166 的图里，4 个模型中有 3 个配 Codex 更便宜。
- p167：用检索找回最相关的记忆和文件（下一讲）。
- p168–169 按顺序往后加：在最前面插一个词，后面所有位置都变了，KV 缓存全部作废。
- [补充] 接口的提示缓存也按前缀匹配。Claude 文档：某一层改了，这一层和后面各层的缓存都失效（tools → system → messages）；读缓存的价格按型号定：Fable 5.2/5.1、Mythos 5.2/5.1 是普通输入的 0.025 倍，Opus 5.6/5.5、Sonnet 5.6/5.5 是 0.05 倍，其余 0.1 倍。本集只说“缓存能省”，不念倍数。https://platform.claude.com/docs/en/build-with-claude/prompt-caching ；OpenAI 文档也写按相同前缀复用。
- p170：上下文怎么放，要用评测去试。
- p171 压缩：留太多，很快又要压；丢太多，会丢掉完成任务必需的内容（OpenClaw 删邮件的例子，第 1 集讲过）。
- p172–173 递归语言模型 RLM（arXiv 2512.24601，博客 https://alexzhang13.github.io/blog/2025/rlm/ ）：长文不直接放进上下文，存成变量，模型写代码去翻，需要时再调用模型读其中一段。OOLONG trec_coarse、约 263K token：GPT-5 34.2%，RLM(GPT-5-mini) 51.1%。
- p175 小结。p176 下一讲是 RAG。

## F. 本集自己的说法（不是讲义原话）

- 开头三个问题、“接龙”“读和写”“只看得到上下文”的比喻。
- “长度翻倍，注意力的计算量大约变成四倍”：由 O(n²) 直接推出。
- “把当前时间写在开头，缓存每次作废”：由前缀匹配推出的例子。
- “格式对，不等于内容对”：约束解码只管格式。
- “模型自己不记得上一句”：模型每次调用只处理这次给它的 token；聊天历史由程序重新带上。
- “按 token 收费”：指调用模型接口；包月产品按额度算。
- 杯子的例句和图书馆的比方（Q 想找什么，K 书脊标签，V 书里内容）；例句里的切词和强弱是示意。
- “步骤写出来，后面才有依据”：由“只看前文接下一个”推出，讲义 p139–140 给的是例子和效果。
- “后面的 K 和 V 都是看着前面算的，开头改了就得重算”：由因果注意力推出，结论同 p168–169。
- “内容越长，注意力越分散；训练时多半在读短的”：[补充] Anthropic《Effective context engineering for AI agents》给的解释：n 个 token 有 n² 对关系，注意力被摊薄；训练数据里短序列更常见。视频里说成“常见的解释”。
