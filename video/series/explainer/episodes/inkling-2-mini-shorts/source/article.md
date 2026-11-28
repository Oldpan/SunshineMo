# Inkling 2 Mini：循环架构、Qwen 对比与本地部署

> 事实唯一来源（Ground Truth）
> - Notion 正文页：https://app.notion.com/p/41f1081a28be81c1993eff8ae6011004
> - Notion 发布话题总表行：https://app.notion.com/p/41f1081a28be81b68c31f285408f50fc
> - 官方发布博客：https://thinkingmachines.ai/news/inkling-2-mini/

<table-of-contents />

昨天，Thinking Machines Lab 在 2026 年 11 月 20 日开源的 <code>Inkling 2 Mini</code>（架构 ID 为 <code>Inkling2LoopForConditionalGeneration</code>），有一组设计反差很吸引我：它只有 24 层物理权重（总参数 26.4B，单遍 active 参数 3.4B），却让中间第 7–18 层固定循环执行 3 遍，用 48 次层执行和 5.4B 的等效每 token 激活量去换推理深度；同时从预训练到 2.2T tokens 的 RL 阶段全程让前 20 层专家跑在原生 <code>NVFP4</code>、最后 4 层跑在 <code>MXFP8</code>，把带 3 层 DSpark 投机解码器的完整混合精度 checkpoint 压到了约 20GB，单台 32GB 内存的 Apple Silicon Mac 或单张 32GB 消费级显卡就能本地跑起来。[官方介绍](https://thinkingmachines.ai/news/inkling-2-mini/)

从公开评测看，<b>它的直接竞争对手是 Qwen3.8-27B</b>。在 Artificial Analysis 当前同版综合指数（Intelligence Index v5.0.1）里，它和 <code>Qwen3.8-27B (xhigh)</code> 同为 20 分（官方 v5.0 表内同为 20.1），<code>Qwen3.8-Flash-Next</code>（总规模约 180B、主体激活 6B）为 29 分。Mini 的工程看点在于用约五分之一的每 token 激活参数量和约 2.8 倍的计算量节省，在 <code>DeepSWE v1.1</code>（48.2% vs 42.2%）和 <code>SWE-bench Pro v2 Hard</code>（77.9% vs 73.8%）等代码 Agent 任务上追平甚至反超 27B 稠密模型。[AA：Mini](https://artificialanalysis.ai/models/inkling-2-mini/) · [Qwen3.8-27B](https://artificialanalysis.ai/models/qwen3-8-27b) · [Flash-Next](https://artificialanalysis.ai/models/qwen3-8-flash-next)

对于准备在本地部署或做架构选型的团队，更值得细看的是它怎么把层循环、Block Attention Residuals、跨轮 message 门控与原生低比特训练捏合到一起，以及这套“共享权重但不共享各轮 KV 与卷积状态”的设计在实际推理框架（vLLM、SGLang、llama.cpp、Ollama、MLX）和 1M 长上下文显存占用上带来了哪些具体约束。

## 1 模型规格：26.4B、3.4B 和 5.4B 分别指什么

先看主要配置。下表参数来自官方模型说明和发布仓库的 <code>config.json</code>（架构声明为 <code>Inkling2LoopForConditionalGeneration</code>，<code>model_type: "inkling2_loop"</code>，<code>vocab_size: 201024</code>），层号按从 1 开始计数。[官方模型说明](https://thinkingmachines.ai/model-card/inkling-2-mini/) · [配置文件](https://huggingface.co/thinkingmachines/Inkling-2-Mini/blob/main/config.json)

| 项目 | Inkling 2 Mini |
| --- | --- |
| 总参数 | 26.4B |
| 官方 active 参数 | 3.4B |
| 计入重复循环后的 weight activations/token | 5.4B |
| 文本 decoder | 24 层，hidden size 2304 |
| 执行深度 | 第 7–18 层执行三遍，共 48 次层执行 |
| MoE | 每层 128 个 routed experts，top-8，无 shared expert |
| Expert intermediate size | 1152 |
| Attention | 24 个 Q heads、8 个 KV heads，head dim 128 |
| 局部 / 全局注意力 | 每 6 层含 5 层滑窗 attention、1 层 global attention |
| 滑窗大小 | 1024 tokens |
| 视觉编码器 | 23 层 ViT，hidden size 1024 |
| 上下文上限 | 1,048,576 tokens，通常写作 1M |
| 原始 checkpoint | 约 20GB，混合 NVFP4 / MXFP8 |
| 输入 / 输出 | 文本、图片输入，文本输出 |
| 权重许可证 | Apache 2.0 |

<b>26.4B 关系到需要保存多少权重</b>。3.4B 是官方给出的 active 参数量，但中间第 7–18 层（0-indexed 为 <code>core_start: 6</code> 至 <code>core_end: 18</code>）固定循环 3 遍（<code>num_passes: 3</code>），会在首遍基础上额外再跑两轮。官方说明，每多跑一轮约增加 1.0B 的权重激活计算，因此完整前向的实际有效激活参数按 <code>3.4 + 2 × 1.0 = 5.4B</code> 来算。

这里的 <b>5.4B 也不能直接等同于一个 5.4B 稠密模型的延迟</b>。循环拉长了串行执行深度，MoE 带有路由（<code>route_scale: 8.0</code>）和零散权重读取开销，混合注意力（含短卷积 <code>sconv_kernel_size: 4</code>，仅第 6、12、18、24 层为 global attention）还有随上下文变化的计算量。5.4B 这个数字适合衡量单 token 的 FLOPs 计算规模，不能单独拿来推导 decode 吞吐（tok/s）。

配置里还内置了一个 3 层 DSpark（MTP）draft 网络（<code>mtp_config</code> 中 <code>hidden_size: 2304</code>，<code>intermediate_size: 9216</code>，采样特征层 <code>target_layer_ids: [5, 23, 41, 48]</code>），用于 speculative decoding。它与主模型的三轮循环是两套独立的机制：<b>循环发生在 target 模型内部，DSpark 则先提出候选 token，再由 target 验证</b>。[vLLM 实现说明](https://vllm.ai/blog/2026-11-20-inkling2-mini)

## 2 循环架构：共享权重，分别保留计算状态

### 2.1 中间 12 层执行三遍

24 层物理结构按 <code>n_layers_per_attn_res_block: 6</code> 划分为 4 个 block，每组 6 层。首部的 Prelude（第 1 至 6 层，对应 0-indexed <code>0–5</code>）与尾部的 Coda（第 19 至 24 层，对应 <code>18–23</code>）各执行一次，中间两个 block 组成 loop core（第 7 至 18 层，<code>core_start: 6, core_end: 18</code>），固定循环 3 遍（<code>num_passes: 3</code>）。

$$
N_{\mathrm{layer\ visits}}=6+3\times12+6=48
$$

<image source="notion-file-block://41f1081a-28be-81e1-8e98-c7d0c736f84c/efb9bc83-b922-4ea1-970b-2821ed6d8e75?space_id=2c61081a-28be-8189-9c78-0003c810d110&name=01_loop_execution.svg">
图 1：Inkling 2 Mini 的 24 层物理权重与 48 次层执行流程示意；首尾 Prelude（第 1–6 层）与 Coda（第 19–24 层）各执行 1 次，中间第 7–18 层固定循环 3 轮，每轮均从相同的 Prelude 输出出发并通过独立 message 分支传递跨轮状态（依据 Thinking Machines 官方架构说明与 vLLM 实现绘制）。
</image>

这样用 24 层的权重体积，就能跑满 48 次层计算。中间三轮复用同一套权重，不增加额外 24 个独立层的参数存储，但每次前向执行的计算耗时照旧。至于为什么要循环中间段而不是最后段，官方消融实验给出了对照：在 28 项评测中的 27 项上，循环中间 12 层（第 7 至 18 层）的效果都优于循环最后 12 层（第 13 至 24 层），训练到 2,000 步时的等效算力增益达到 <code>1.51-1.91×</code>，而循环最后 12 层只有 <code>1.24-1.36×</code>。和未剪枝的无循环基线相比，无循环版本在 512K-token agentic 轨迹上要多花 140% 的推理算力，才能追平相同的 loss。[HF 架构说明](https://huggingface.co/blog/inkling2mini)

数据流上还有个特别的设计：<b>每一轮都会重新从相同的 Prelude 输出出发</b>。上一轮算出来的结果不会直接覆写主干起点，而是走专门的跨轮 message 分支传给下一轮，参与当前轮各子层的输入计算。画执行图时，这两条信息流必须分开保留。

正式发布的 Mini 固定跑 3 轮，配置里写死了 <code>is_varloop=false</code>。同步开源的 <code>TML-d24-varloop-research</code> 才是用来探索可变循环的权重版本，它在 midtraining 阶段接触过 1 至 5 轮可变循环（以 3 轮为主，RL 阶段固定回 3 轮）。在 Think Fast 测试中，它的无 CoT 时间跨度（no-CoT time horizon）从跑 1 轮的 16 秒拉长到了 3 轮的 37 秒；到了 N-Hop Lookup 串行推理任务上，哪怕外推到 10 轮也还有指标收益。另外要注意，推理时调整 <code>reasoning_effort</code> 和修改底层循环次数是两码事。[官方介绍](https://thinkingmachines.ai/news/inkling-2-mini/) [vLLM 循环选项](https://vllm.ai/blog/2026-11-20-inkling2-mini)

### 2.2 Attention Residuals 和跨轮 message

普通 Transformer 常见的 residual stream，是把各层输出一路累加进同一条主干状态里。Mini 采用了源自 Kimi Team 的 Block Attention Residuals 方案：全网不再维护单一贯穿到底的累积残差流，而是把 Token Embedding 当作额外的 Block 0，随后每个 6 层 block 从零开始累加自身的层输出；各子层再通过学习到的 query，对前面已完成的 block 以及当前 block 的累加值做 RMSNorm 归一化后的 softmax 加权读取。按 Goodfire 的统计，全网共有 56 个深度方向的 reader 权重与 48 个跨轮 reader 权重，合计 104 个 reader。[Goodfire 架构研究](https://www.goodfire.com/research/interpreting-inkling-2-mini/)

这种 attention 沿着模型深度去挑不同 block 的表示，和沿着序列方向读历史 token 的 self-attention 各管各的。有了这套机制，循环之间的通信粒度就细多了：第 2、3 轮可以按需分别读取上一轮 Block 2 和 Block 3 的输出。

<image source="notion-file-block://41f1081a-28be-8196-b406-cb3c70067ec2/3d3021be-b974-4919-9e58-9fc8f9846e03?space_id=2c61081a-28be-8189-9c78-0003c810d110&name=02_attention_residuals.svg">
图 2：深度方向 Block Attention Residuals 与跨轮 message 融合机制；第 2、3 轮中 Q、K、V、MoE 四路输入分别读取上一轮 Block 2 与 Block 3 的累计输出，并经各自独立的 rank-64 门控融合当前输入与跨轮消息（依据 Goodfire 架构研究与数学附录绘制）。
</image>

跨轮读取拆成了四路独立分支。从第 2 轮起，loop core 内每层的 <b>Q、K、V 和 MoE 的输入各自读取 message</b>（每轮 12 层 × 4 路 = 48 条 message），再交给 <code>gate_rank: 64</code> 的低秩门控 controller 融合当前输入与跨轮消息。用 <code>x</code> 表示当前输入、<code>m</code> 表示跨轮消息，计算过程如下：[Goodfire 公式](https://www.goodfire.com/research/interpreting-inkling-2-mini/)

$$
z=P[\operatorname{RMSNorm}(x);\operatorname{RMSNorm}(m)]
$$

$$
\kappa=1-\tanh(Fz),\quad\gamma=\tanh(Gz),\quad x'=\kappa\odot x+\gamma\odot m
$$

其中 keep 项 <code>κ</code> 取值在 $(0,2)$ 之间，用来抑制或放大当前输入；gain 项 <code>γ</code> 取值在 $(-1,1)$ 之间，负责按比例混入或扣减 message。各个子层能靠这组门控挑出自己需要的跨轮信息。Goodfire 在剖析激活空间时还抓到了一个细节：跨轮注意力其实是由极少数巨型离群激活维度驱动的。比如第 2027 维 $d_{2027}$，它的 RMS 归一化均值高达 $+32.4$，单枪匹马占了整个向量平方范数的 46%。每轮跑到第 18 层时，$d_{2027}$ 会打上标记，引导第 2、3 轮优先去读上一轮的 Block 3，等第 3 轮跑完又自动清零。

### 2.3 局部与全局 GQA

Mini 的序列注意力采用 local/global GQA 混合排布：每 6 层里，5 层跑 1024-token 滑窗 GQA，1 层跑全局 GQA，同时配上了学习的相对位置偏置（<code>d_rel: 16, rel_extent: 1024</code>）、attention sink、output gate 以及核大小为 4 的短卷积（<code>sconv_kernel_size: 4</code>）。主文本 decoder 沿用 Inkling 2 的相对位置方案，不用 RoPE；不过独立的 <code>mtp_config</code>（3 层 DSpark draft 模块）依然保留了 RoPE（<code>rope_theta: 1000000.0</code>），看配置时不能把无 RoPE 的说法直接套到所有模块上。[NVIDIA：Mini](https://docs.nvidia.com/nemo/automodel/model-coverage/vision-language-models/thinkingmachines/Inkling-2-Mini) [共享组件说明](https://docs.nvidia.com/nemo/automodel/model-coverage/vision-language-models/thinkingmachines/Inkling-2-Small) [配置文件](https://huggingface.co/thinkingmachines/Inkling-2-Mini/blob/main/config.json)

这套混合方案跟 Qwen 那边的 Gated DeltaNet 路线完全不同。Mini 绝大多数层跑的还是滑窗 softmax attention，只是把读取视野卡在局部窗口内；Gated DeltaNet 则是用线性递推状态来过序列。两条路线都能压长文本开销，但底层的状态维护与算子 kernel 写法差得很远。

引入循环之后，推理引擎还得多管一件事：同一个物理层在不同轮次处理同一个 token 时，输入的 hidden state 已经变了，算出来的 K/V 和短卷积状态自然也不一样。vLLM 为此给每一轮单独开辟缓存，<b>24 层权重对应 48 组逻辑 KV cache 和 48 组 conv-state cache</b>。权重共享省下来的参数显存，并不会顺带替你省掉 KV cache。[vLLM 实现说明](https://vllm.ai/blog/2026-11-20-inkling2-mini)

## 3 原生低比特、专家剪枝与训练

Mini 源自 Thinking Machines 的 24 层 scaling-ladder 主线模型。训练初期每层有 384 个专家、每次激活 8 个（稀疏度 48），在 midtraining 阶段一次性剪掉三分之二专家，保留每层使用率最高的 128 个。剪枝后先用更大的内部 Inkling 模型蒸馏出 1T tokens 做 healing 恢复性能，再做 SFT；公开的 RL 阶段规模为 <b>2.2T tokens、2000 steps</b>，后训练阶段还引入了 on-policy distillation。[官方训练披露](https://thinkingmachines.ai/news/inkling-2-mini/)

<image source="notion-file-block://41f1081a-28be-81cb-b206-fdf8eb7bc6bf/b755e5c0-d4dc-4822-838c-b6cddcfba02c?space_id=2c61081a-28be-8189-9c78-0003c810d110&name=03_training_precision.svg">
图 3：Inkling 2 Mini 的专家剪枝、1T tokens 蒸馏修复（Healing）、SFT 与 2.2T tokens RL 后训练流程，以及前 20 层专家 NVFP4、最后 4 层专家 MXFP8 的原生混合精度分布（数据来源：Thinking Machines 官方训练披露）。
</image>

它并不是把 594B 的 Inkling 2 Small 直接剪枝缩小成 26.4B。两者虽复用了相同组件设计，但独立层数、隐藏维度和专家池规模都不同：Mini 为 24 层、2304 hidden size、每层 128 专家选 8，而 Small 是 48 层、4608 hidden size、每层 384 专家选 8。[HF 对两者的结构说明](https://huggingface.co/blog/inkling2mini)

数值精度也要具体到层和模块。<b>前 20 层（0-indexed 0 至 19）的专家前向采用 4-bit NVFP4，最后 4 层（20 至 23）的专家前向采用 8-bit MXFP8</b>。这套混合低比特方案在 NVIDIA GB300 平台上由专用 kernel 硬件加速，从预训练一直贯穿到 RL，发布的开源权重也直接沿用同一格式（<code>config.json</code> 中标记为 <code>quant_method: "modelopt", quant_algo: "NVFP4"</code>）。这里说的是专家层前向与对应权重精度，不能误以为 attention、梯度和优化器状态全都是 4-bit。[官方训练披露](https://thinkingmachines.ai/news/inkling-2-mini/)

因为专家层在训练时就已经适应了低比特计算，直接加载原始权重包就不必再做一次从 BF16 到 FP4 的事后量化。<b>官方所说的“没有量化转换损失”，指的就是原样沿用这套训练格式</b>；如果转成 IQ4\_NL、UD-Q4 等 GGUF 格式，格式转换与重新量化带来的精度变化仍需单独评估。

从工程实现看，这条路线在训练阶段就把数值格式和底层推理算子绑在了一起。实际跑起来能拿到多少加速，取决于推理引擎有没有适配对应的低比特 kernel，以及手头 GPU 的硬件原生支持情况。权重文件里存着 NVFP4，和任意一张显卡都能高吞吐跑原生 FP4，是两码事。

## 4 与 Qwen3.8-27B、Flash-Next 的对比

### 4.1 三种不同的架构选择

把三款模型放在一起对比，Mini 的架构取舍就很直观了。下表中两款 Qwen 模型的参数均来自各自的官方开源仓库。[Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) / [Qwen3.8-Flash-Next](https://huggingface.co/Qwen/Qwen3.8-Flash-Next)

| 维度 | Inkling 2 Mini | Qwen3.8-27B | Qwen3.8-Flash-Next |
| --- | --- | --- | --- |
| 总参数量 | 26.4B | 27B | 125B 主体，另有 51B n-gram embedding、4B MTP，合计约 180B |
| 激活规模 | 官方 3.4B，计入循环 5.4B | 稠密 27B | 主体约 6B |
| Decoder | 24 层权重，48 次执行 | 64 层 | 48 层（hidden size 2560） |
| 序列模块 | 5 层滑窗 + 1 层全局 GQA | 16 组 × (3 层 Gated DeltaNet + 1 层 Gated Attention) | 3 层 Gated DeltaNet + 1 层 QSA |
| FFN | 128 专家选 8，无共享专家 | 稠密 FFN | 512 专家，10 routed + 1 shared |
| 跨层设计 | Block AttnRes、跨轮 message、共享循环层 | 顺序执行，无此层循环 | Gated Residual、无此层循环 |
| 上下文 | 上限 1,048,576 | 原生 262,144，可扩至 1M | 原生 262,144，可扩至 1M |
| 输入 | 文本、图片 | 文本、图片、视频 | 文本、图片、视频 |
| 许可证名称 | Apache 2.0 | Apache 2.0 | Qwen Community License 1.0 |

<image source="notion-file-block://41f1081a-28be-81cf-97f1-cef029951f14/2c50ea65-17c6-4b58-ad26-11db50f4595f?space_id=2c61081a-28be-8189-9c78-0003c810d110&name=04_architecture_comparison.svg">
图 4：Inkling 2 Mini、Qwen3.8-27B 与 Qwen3.8-Flash-Next 在总参数量、每 token 激活规模、层执行次数、注意力组成与结构特点上的横向对比（数据来源：三款模型官方开源仓库与配置文件）。
</image>

Qwen3.8-27B 与 Mini 的总参数量都在 27B 左右（词表规模同为 248,320），但作为 64 层稠密模型，每个 token 都要走完完整的稠密 FFN。Mini 则靠稀疏专家压低单次层执行的计算开销，再通过中间 12 层的循环复用来补足模型表达深度。因此本地部署时，Mini 很适合拿来和 Qwen3.8-27B 同台对比，实际吞吐与延迟表现取决于具体推理后端的算子效率。

Flash-Next 走的是超大总容量配低激活的路线：48 层主体参数 125B，单 token 仅激活约 6B。它的 QSA（Qwen Sparse Attention）按 micro-block 筛选上下文，官方检索预算设为 512 个 block（即 2048 tokens）；外挂的 51B n-gram embedding 通过 20M bigrams/trigrams 查表扩充知识容量，推理时也方便单独 offload 到主机内存。[Flash-Next 官方说明](https://huggingface.co/Qwen/Qwen3.8-Flash-Next)

<b>Mini 计入循环后的 5.4B 激活量与 Flash-Next 的 6B 看似接近，但两者的显存与内存驻留开销完全不在一个量级。</b>Mini 的总参数只有 26.4B，而 Flash-Next 算上 n-gram embedding 和 4B MTP 合计约 180B。规划本地部署硬件时必须按完整权重的驻留体积来算，不能只盯着单 token 的激活参数量。

### 4.2 公开评测：接近 27B，但没有全面领先

截至 2026 年 11 月 21 日，Artificial Analysis 三个模型页面均采用涵盖 9 项评测的 Intelligence Index v5.0.1，<b>Mini 和 Qwen3.8-27B（xhigh）页面整数分都显示 20（Thinking Machines 官方 v5.0 表内精确到小数点后一位均为 20.1），Flash-Next 为 29。</b>这项综合指标印证了“Mini 达到 27B 级别”的定位，同时也说明 Flash-Next 在整套评测里表现更强。[AA：Mini](https://artificialanalysis.ai/models/inkling-2-mini/) · [27B](https://artificialanalysis.ai/models/qwen3-8-27b) · [Flash-Next](https://artificialanalysis.ai/models/qwen3-8-flash-next)

再看 Thinking Machines 发布时汇总的具体任务得分。Mini 刚放出权重，我还没在本地跑完它和另外两款的同条件横评，下表先整理官方公开数据；需要注意，不同模型评测时的 harness、工具链和 token 预算并未完全统一。[Thinking Machines 评测表](https://thinkingmachines.ai/model-card/inkling-2-mini/)

| 评测 | Inkling 2 Mini | Qwen3.8-27B | 阅读时保留的条件 |
| --- | --- | --- | --- |
| DeepSWE v1.1 | 48.2% | 42.2% | Mini 表中列 mini-swe-agent v2.4.6，Qwen 原卡的 42.2 使用 Claude Code |
| SWE-bench Pro v2 Hard | 77.9% | 73.8% | Hard 51 题，不能与其他 Pro 版本直接拼接 |
| Terminal-Bench v2.1 | 71.6% | 73.0% | Mini 使用 pi v0.83.0，Qwen 原卡列 Terminus |
| LongBench v2 | 66.9% | 52.3% | 长上下文任务，不能代表所有长文输入 |
| OmniDocBench v1.6 | 92.8% | 91.5% | 两列均来自 TML 的 v1.6 表 |
| BabyVision，不用 Python | 53.4% | 65.7% | 不引入 Python 工具 |
| BabyVision，使用 Python | 88.8% | 85.6% | 工具辅助结果，应与上一行分开看 |
| MMMU Pro，Standard 10 | 74.9% | 76.3% | 多模态综合推理 |

<image source="notion-file-block://41f1081a-28be-81a7-b4b1-d264f04ba495/a7771374-521d-41fb-9149-e015aa46cc5f?space_id=2c61081a-28be-8189-9c78-0003c810d110&name=05_benchmark_comparison.svg">
图 5：Inkling 2 Mini 与 Qwen3.8-27B 在 DeepSWE v1.1、Terminal-Bench v2.1、LongBench v2 及 BabyVision（不用 Python）四项代表性公开评测中的得分对比；各模型评测时的 harness、工具与思考预算未完全统一（数据来源：Thinking Machines 官方评测表）。
</image>

从公开分项来看，Mini 在部分代码 agent、长文本和文档解析任务上得分更高，Qwen3.8-27B 则在终端操作和部分纯视觉推理任务上占优。BabyVision 的对比很典型：不带 Python 工具时 Mini 落后（53.4% vs 65.7%），接入 Python 解释器后反而反超（88.8% vs 85.6%）。如果只看 88.8% 这个数字，很容易把工具调用带来的增益当成模型本身的裸视觉能力。

官方博客与官方文档在 <code>Limitations</code> 章节也明确列出了短板边界：Mini 在多轮对话（<code>MultiChallenge</code> 50.0%）和多约束指令跟随（<code>ComplexConstraints v1.1</code> 33.4%）上落后于 Qwen3.8-27B，在闭卷事实知识（<code>AA-Omniscience v1.1</code> 非幻觉率 63.4%，低于 Qwen3.8-27B 的 71.4%）以及中文生成（偶有语汇截断和中英混杂）上也有局限。参数容量小带来的静态知识劣势，主要靠联网搜索与工具调用（如 <code>BrowseComp</code> 79.0% vs 61.6%、<code>MCP Atlas</code> 82.7% vs 77.3%）来找补。

至于 Flash-Next，官方仓库给出的 DeepSWE 成绩是 58.7%，高于 Mini 发布表里的 48.2%，但前者取的是 Claude Code 与 mini-SWE-agent 两种 harness 下的最高分，两边测试条件不同，不能直接横向相减。评估这三个模型的综合水位，建议先看上面同版本的 AA 指数，再按手头的具体任务去对分项。[Qwen 评测与脚注](https://huggingface.co/Qwen/Qwen3.8-Flash-Next)

### 4.3 循环不保证输出 token 更少

循环架构把相当一部分计算压进了单个 token 的内部前向过程。Thinking Machines 在可变循环研究模型 <code>TML-d24-varloop-research</code> 上的对比实验显示，在 <code>GPQA Diamond</code> 各轮均答对的题目子集上，5 轮循环的平均推理长度比 1 轮缩短了一半以上（1,661 vs 3,703 tokens），主要原因是思考链里的回溯与自我纠错词（如 <code>"wait"</code>、<code>"actually"</code>）从平均每题 9.7 次降到了 3.6 次。但同架构内部的这一规律，并不能外推成“Mini 跟其他家族模型比也一定更省输出 token”。[官方循环实验](https://thinkingmachines.ai/news/inkling-2-mini/)

AA 在 11 月 20 日的独立评测专文中统计，跑完整套 Intelligence Index 评测时，<b>Mini 每任务平均输出约 152K tokens（总输出约 161M tokens），Qwen3.8-27B 约 110K tokens（总输出约 128M tokens），前者反而多输出约 38%。</b>不过如果按 AA 的计算量代理指标（<code>active parameters × tokens</code>）折算，Mini 单任务消耗的总计算量依然比 Qwen3.8-27B 低约 2.8 倍。因此在实际评测本地 agent 时，要把任务成功率、总输出 token、工具调用轮数和完成时间放在一起看。[AA 独立评测](https://artificialanalysis.ai/articles/inkling-2-mini)

在单机能效与实际耗时上，Stanford Hazy Research 与 Scaling Intelligence Lab 在单台 <code>NVIDIA DGX Spark (128GB)</code> 上测得的每焦耳智能指标（<code>intelligence per joule</code>）中，Mini（以 MXFP8 精度、low reasoning effort 运行）得分为 0.703，高于 <code>Qwen3.6-35B-A3B</code>（0.430）和 <code>Qwen3.5-27B</code>（0.036）。AA 同时也测出了更短的 API 任务完成时间，但由于线上 API 涉及服务商的集群规模、并发调度和底层硬件差异，云端耗时并不能直接换算成单张本地 GPU 上的加速倍数。同理，官方发布页那张基于 614GB/s 显存带宽推算的 decoding 吞吐对比图，反映的也是理论带宽上限，不能直接当成实机跑分。[AA 说明](https://artificialanalysis.ai/articles/inkling-2-mini) · [官方图注](https://thinkingmachines.ai/news/inkling-2-mini/)

## 5 当前部署支持：可运行路径已有，版本要选对

### 5.1 框架与版本

下面记录的是 2026 年 11 月 21 日的适配状态。模型刚发布，部分推理框架已提供专用镜像或预编译构建，部分支持还在 PR 阶段。<b>安装时要选明确支持 Mini 的版本，支持 Inkling 2 Small 并不等于支持 Mini。</b>

| 框架 / 路径 | 当前可用入口 | 使用时需要留意 |
| --- | --- | --- |
| vLLM | 官方专用镜像 <code>vllm/vllm-openai:inkling-2-mini</code> | Recipe 要求尚未正式发布的 v0.35.0 / nightly；支持 Blackwell、Hopper、DGX Spark，含 DSpark。[Recipe](https://recipes.vllm.ai/thinkingmachines/Inkling-2-Mini) |
| SGLang | <code>lmsysorg/sglang:inkling-2-mini</code> 或模型支持 PR 构建 | 官方 cookbook 已给 GB300、H200、RTX PRO 6000、RTX 5090、Spark 等配方，明确尚未进入正式 release。[Cookbook](https://docs.sglang.io/cookbook/autoregressive/ThinkingMachines/Inkling-2-Mini) |
| Transformers | HF 已给调用示例，需包含 Mini 实现的开发版本 | Mini 专属 PR #51050 在核查时仍为 Open，不能假定已有稳定包包含循环支持。[PR](https://github.com/huggingface/transformers/pull/51050) |
| llama.cpp / Llama App | b12600 预发布已包含 Mini | 官方 ggml-org 提供 IQ4\_NL / Q8\_0 转换权重，选包含新架构的构建。[Release](https://github.com/ggml-org/llama.cpp/releases/tag/b12600) · [HF 说明](https://huggingface.co/blog/inkling2mini) |
| Unsloth | Desktop 和专用 llama.cpp 构建 | 根目录 GGUF 配 <code>b12588-mix-c0c3de8</code>；主线 llama.cpp 使用 <code>Mainline_Support</code> 文件，布局不能混用。[指南](https://unsloth.ai/docs/models/inkling-2-mini) |
| Ollama | Preview 版本，<code>ollama run inkling-2-mini</code> | 当前官方入口要求 Apple silicon Mac、32GB 以上内存。[模型页](https://ollama.com/library/inkling-2-mini) |
| MLX / mlx-lm | HF 给出原生混合精度调用示例，上游继续整合 | PR #2086 核查时为 Draft，支持图文和 TP，明确未包含 DSpark，PP 尚不可用。[PR](https://github.com/ml-explore/mlx-lm/pull/2086) |
| NVIDIA Dynamo | dev recipe 已给部署方案 | 该方案的后端是 SGLang，不能据此认为 TensorRT-LLM 已原生适配。[Recipe](https://docs.dynamo.nvidia.com/dynamo/dev/recipes/inkling-2-mini) |
| TensorRT-LLM | 暂未确认 Mini 专属可运行配方 | 需要看该模型的完整实现，不能用某个 kernel 名称或 Dynamo 的支持代替 |

SGLang 的硬件适配范围比 HF 博客最初展示的 SM103 示例更广。官方 cookbook 与 PR <code>#51927</code> 除了提供 <code>GB300</code>、<code>H200</code>（TP4/EP4）及 AMD <code>MI350X/MI355X</code>（镜像 <code>radixark/sglang:dev-inkling-2-mini-mi35x</code>）、Google <code>TPU7x</code>（镜像 <code>lmsysorg/sglang:inkling-2-mini-tpu</code>）方案外，还给出了单卡 <code>RTX 5090</code>、<code>RTX PRO 6000</code> 和 <code>DGX Spark</code>（设置 <code>MAX_JOBS=4</code> 与 <code>--mem-fraction-static 0.45</code>）的 Balanced 与 DSpark 配方，且在 1,319 道 GSM8K 全量验证中准确率均稳定在 93.6% 至 94.2%。部署时需按具体显卡选择配方，B300 的启动参数不能直接照搬到其他卡上。[SGLang 配方与验证记录](https://github.com/sgl-project/sglang/pull/51927)

其中 <b>RTX 5090 的 Balanced 配方将上下文限制在 65,536 tokens，DSpark 配方限制在 32,768 tokens，用来适配 32GB 显存。</b>同样，vLLM 官方 Recipe 在单卡 <code>GB200</code>（TP1）上可跑满 1,048,576 上下文（开启 DSpark 在 32K agentic 会话下输出吞吐约 4,400 tok/s/GPU），但在 <code>H100</code> 和 <code>DGX Spark</code> 上默认将上下文限制在 262,144 tokens。这些都是各硬件配方的显存水位设定，并非模型本身的上下文上限。[SGLang 硬件配置说明](https://docs.sglang.io/cookbook/autoregressive/ThinkingMachines/Inkling-2-Mini)

官方托管服务 Tinker 也已同步上线，提供在线推理与微调定制入口，适合先快速验证业务任务表现。不过能在托管平台调通 API，并不代表本地推理框架的稳定版已经合入全部支持。[官方模型说明](https://thinkingmachines.ai/model-card/inkling-2-mini/)

### 5.2 NVIDIA 上的启动起点

下面基于 vLLM 官方专用镜像，将初始上下文设为 32K，并只将服务端口映射到本机。该启动命令尚未在本地复测，具体适用硬件以官方 recipe 为准。[vLLM 官方示例](https://vllm.ai/blog/2026-11-20-inkling2-mini)

```bash
docker run --gpus all --ipc=host \
  -p 127.0.0.1:8000:8000 \
  -v ~/.cache/huggingface:/root/.cache/huggingface \
  vllm/vllm-openai:inkling-2-mini \
  thinkingmachines/Inkling-2-Mini \
  --tensor-parallel-size 1 \
  --max-model-len 32768 \
  --reasoning-parser inkling \
  --tool-call-parser inkling --enable-auto-tool-choice
```

基础推理跑通后，可以在同一命令末尾追加官方 DSpark 投机解码参数：

```bash
--speculative-config '{"method":"dspark","num_speculative_tokens":7,"draft_sample_method":"probabilistic"}'
```

这里的 <code>num_speculative_tokens=7</code> 指每次提出的候选 token 数，不是平均接受长度，也不代表单步固定吐出 8 个 token。实际接受率随任务类型、采样温度和上下文变化（例如随机 token 压测几乎不会命中，官方建议用 <code>SPEED-Bench</code> 等真实文本测吞吐）。它的 3 层 DSpark draft 会读取 target 模型在 0-indexed 第 5、23、41 次层访问（即 Prelude 末尾、第二轮末尾、第三轮末尾）以及最终第 48 处归一化输出（对应 <code>target_layer_ids: [5, 23, 41, 48]</code>）的 hidden states，因此推理引擎必须专门适配这套跨轮特征提取布局。[vLLM DSpark 实现](https://vllm.ai/blog/2026-11-20-inkling2-mini)

如果换用 SGLang，开启 DSpark 的参数写作 <code>--speculative-algorithm DSPARK</code>，工具调用解析器名称在 SGLang 主线中是 <code>inkling2</code>，而在 vLLM（及 <code>sglang-torchtpu</code>）中是 <code>inkling</code>。跨框架迁移启动脚本时，这一项参数名也要同步改过来。[SGLang 文档](https://docs.sglang.io/cookbook/autoregressive/ThinkingMachines/Inkling-2-Mini)

### 5.3 Mac 与 GGUF

<b>Mac 可以先走 Ollama Preview，官方当前要求 32GB 以上内存。</b>安装对应的 preview 预发布版本后，启动命令很直接：

```bash
ollama run inkling-2-mini
```

如果使用 Llama CLI 加载官方 GGUF 权重，HF 博客给出的命令如下。它依赖已合入 Mini 循环图支持的新版构建（如 <code>b12600</code>，PR <code>#32694</code>），注意命令写作 <code>llama serve</code>，不要直接把参数照抄到旧版 <code>llama-server</code> 上。[HF 本地运行示例](https://huggingface.co/blog/inkling2mini)

```bash
llama serve -hf ggml-org/Inkling-2-Mini-GGUF:IQ4_NL
```

24GB 显存的桌面显卡可以重点看 GGUF 量化路线，但能否全量放进 GPU 显存，还要连同上下文窗口、视觉编码器输入、draft 模块以及运行时缓冲区一起算。原始混合精度权重官方建议非 Mac / Spark 平台配置 32GB 以上显存；若用 Unsloth 仓库的第三方低比特 GGUF，则要区分仓库根目录（搭配 <code>b12588-mix-c0c3de8</code> 构建并支持 DSpark）与 <code>Mainline_Support</code> 子目录（适配主线 <code>llama.cpp</code>）两种权重布局。[官方硬件建议](https://thinkingmachines.ai/model-card/inkling-2-mini/) · [Unsloth 量化指南](https://unsloth.ai/docs/models/inkling-2-mini)

## 6 显存与速度：1M 上下文需要另外预留空间

约 20GB 描述的是发布 checkpoint 的体积。推理还要放 KV cache、卷积状态、临时 activation、视觉中间结果，以及可选的 draft。直接拿 26.4B 乘 4 bit 也得不到真实占用，因为模型还含 MXFP8 专家、其他精度的张量和量化元数据。

我粗算了一下最基础的 KV 需求。先假设<b>单个文本序列，K/V 都使用 BF16，滑窗层真正只保留最近 1024 tokens</b>，不考虑额外 padding。24 层物理层包含 20 层滑窗注意力与 4 层全局注意力；中间 12 层（含 10 层滑窗、2 层全局）执行 3 轮，首尾 12 层（含 10 层滑窗、2 层全局）执行 1 轮，合计 48 个逻辑层，也就是 40 个 local attention 逻辑层与 8 个 global attention 逻辑层。每个缓存位置、每一层的 K+V 大小为：

$$
2\times8\times128\times2=4096\ \mathrm{bytes}
$$

四个因子分别是 K/V 两份、8 个 KV heads、head dim 128、BF16 每元素 2 bytes。于是序列长度为 <code>L</code> 时：

$$
M_{\mathrm{KV}}(L)=4096\left[8L+40\min(L,1024)\right]\ \mathrm{bytes}
$$

计算依据是官方配置和 vLLM 对独立循环 cache 的说明，下面是理论估算，不是引擎实测峰值。[配置](https://huggingface.co/thinkingmachines/Inkling-2-Mini/blob/main/config.json) · [Cache 实现](https://vllm.ai/blog/2026-11-20-inkling2-mini)

| 文本长度 | BF16 KV 理论占用，单序列 |
| --- | --- |
| 32,768 tokens | 约 1.16 GiB |
| 131,072 tokens | 约 4.16 GiB |
| 1,048,576 tokens | 约 32.16 GiB |

<image source="notion-file-block://41f1081a-28be-81c1-80c2-d05ffa4aca5c/f77dd028-f033-42d7-a26b-698b04222c35?space_id=2c61081a-28be-8189-9c78-0003c810d110&name=06_kv_cache_estimate.svg">
图 6：单序列、batch=1、BF16 K/V 且滑窗层仅保留最近 1024 tokens 假设下，32K、128K 与 1M 上下文长度对应的理论 KV Cache 显存占用（不含模型权重、卷积状态及其他运行时开销；依据官方 config.json 与 vLLM 独立循环缓存机制推算）。
</image>

这个估算没有加入模型权重、conv state、draft、视觉和分配器开销。KV 精度、滑窗回收策略和引擎实现变化，也会改变实际占用。因此<b>模型标注支持 1M，不等于所有 32GB 设备都能按原精度跑满 1M</b>。

性能方面，循环使单个 token 必须经过更多顺序计算，同时每一轮还要维护独立缓存。vLLM 团队在单卡 <code>GB200</code>（TP1，4K 上下文，仅前向）上的实测对比很直接：1 轮、2 轮、3 轮循环的 <code>batch=1</code> 单步 decode 耗时分别为 1.51 ms、2.67 ms、3.85 ms（<code>batch=32</code> 为 3.81 ms、5.92 ms、8.11 ms），对应的可用 KV cache 容量上限从 352K tokens 降至 233K 和 175K tokens；即便在研究版上开启 <code>loop_share_cache: true</code> 让三轮共享同一份 KV cache，由于每轮独立的 <code>conv-state cache</code> 依然保留，可用容量也仅从 175K 微升至 194K tokens。虽然小 hidden size、MoE、低比特 kernel 和 speculative decoding 能分摊一部分开销，但最终是 prefill、decode、内存读取还是调度占主要耗时，仍需在具体机器上实测确认。

第一次对比 Mini 与 Qwen3.8-27B 时，建议先固定硬件、上下文长度、并发、harness 和思考预算，把精度与是否开启 draft 记录下来。吞吐和 ITL 能看出服务效率，<b>任务成功率与总完成时间决定它能否替换现有 agent</b>。中文文档、公式或多约束指令，则单独留一组真实样本，不从综合分数推断专项效果。

部署时有三点容易踩坑：

- 固定 Mini 不能靠随意修改 loop 次数提速。可变循环、共享 loop KV 的实验选项属于独立研究 checkpoint。
- 原始 NVFP4/MXFP8 checkpoint、ggml-org 的 GGUF、Unsloth 的 GGUF 是不同运行路径，选权重时同步选对应构建与 kernel。
- 权重加载成功后，还要检查图片输入、工具调用和长上下文输出。基础文本推理通过，并不能证明这些功能都已经验证。

## 7 最终结论

- Mini 用 24 层权重做 48 次层计算，核心是中间 12 层固定循环三遍，靠 AttnRes 和 message 门控交换信息。
- 官方参数为 26.4B 总量、3.4B active，计入重复计算后是 5.4B；原始混合精度 checkpoint 约 20GB。
- AA 同版综合指数为 Mini 20、Qwen3.8-27B 20、Flash-Next 29。Mini 是 27B 档的有力竞争者，具体任务各有取舍。
- vLLM、SGLang、Ollama、llama.cpp 等已有运行路径，当前需要留意专用构建和预发布状态。1M 上下文的内存要单独预留。

之前我已经在 DGX Spark 上用 Flare 跑过 Qwen3.8-Flash-Next（加载权重约 72.4 GiB，固定 3 drafts 下单流 decode 约 48.8 tok/s），也在 RTX PRO 6000 上测过 Qwen3.8-27B 的 NVFP4 投机解码。接下来准备把 Mini 也拉到 DGX Spark 和 32GB 级设备上，和这两款已经跑熟的基线做同条件下的代码 agent 与图文工具实测；在 128GB 级机器上能直接常驻 Flash-Next 时，还是会看重实际任务交付质量，不会只因为 Mini 激活量小就直接替换。

这次发布也说明，<b>模型能力、权重容量和每个 token 的计算深度可以分开调整</b>。后续评估本地模型，需要同时看这三项，以及推理框架是否完整支持这些机制。

我是老潘，我们下期见\~

关注「oldpan博客」，持续酝酿深度质量文。

## 参考链接

1. [Thinking Machines：Introducing Inkling 2 Mini](https://thinkingmachines.ai/news/inkling-2-mini/)
2. [Inkling 2 Mini 官方模型说明](https://thinkingmachines.ai/model-card/inkling-2-mini/)
3. [官方 Hugging Face 配置与权重](https://huggingface.co/thinkingmachines/Inkling-2-Mini/blob/main/config.json)
4. [Hugging Face：架构与本地推理支持](https://huggingface.co/blog/inkling2mini)
5. [Goodfire：Interpreting Inkling 2 Mini](https://www.goodfire.com/research/interpreting-inkling-2-mini/)
6. [vLLM：Day-0 Support for a Looped Model](https://vllm.ai/blog/2026-11-20-inkling2-mini)
7. [vLLM 官方 serving recipe](https://recipes.vllm.ai/thinkingmachines/Inkling-2-Mini)
8. [SGLang Mini cookbook](https://docs.sglang.io/cookbook/autoregressive/ThinkingMachines/Inkling-2-Mini)
9. [SGLang cookbook PR 与验证记录](https://github.com/sgl-project/sglang/pull/51927)
10. [Qwen3.8-27B 官方说明](https://huggingface.co/Qwen/Qwen3.8-27B)
11. [Qwen3.8-Flash-Next 官方说明](https://huggingface.co/Qwen/Qwen3.8-Flash-Next)
12. [Artificial Analysis：Mini 独立评测](https://artificialanalysis.ai/articles/inkling-2-mini)
13. [AA Mini 模型页](https://artificialanalysis.ai/models/inkling-2-mini/)、[Qwen3.8-27B 模型页](https://artificialanalysis.ai/models/qwen3-8-27b)、[Flash-Next 模型页](https://artificialanalysis.ai/models/qwen3-8-flash-next)
14. [Transformers Mini PR #51050](https://github.com/huggingface/transformers/pull/51050)
15. [llama.cpp b12600 release](https://github.com/ggml-org/llama.cpp/releases/tag/b12600)
16. [Ollama Mini 模型页](https://ollama.com/library/inkling-2-mini)
17. [MLX Mini PR #2086](https://github.com/ml-explore/mlx-lm/pull/2086)
18. [Unsloth Mini 本地运行指南](https://unsloth.ai/docs/models/inkling-2-mini)
19. [NVIDIA Dynamo Mini dev recipe](https://docs.dynamo.nvidia.com/dynamo/dev/recipes/inkling-2-mini)
20. [NVIDIA Mini 架构文档](https://docs.nvidia.com/nemo/automodel/model-coverage/vision-language-models/thinkingmachines/Inkling-2-Mini)、[Small 共享组件说明](https://docs.nvidia.com/nemo/automodel/model-coverage/vision-language-models/thinkingmachines/Inkling-2-Small)
