# Inkling 2 Mini 架构拆解：24 层权重跑出 48 次层计算，对比 Qwen3.8-27B 与 Flash-Next

这期 3 分钟竖屏视频拆解 Thinking Machines 开源的 Inkling 2 Mini（Apache 2.0）。它只存 24 层权重、总参 26.4B，权重约 20GB，32GB Mac 用 Ollama Preview 就能试跑，但 20GB 不含 KV Cache，小内存跑不满 1M 上下文。

**【24 层权重循环跑出 48 次层计算】**

首尾各 6 层只走一遍，中间 12 层固定循环 3 遍，合计 48 次层计算，官方消融里循环中段在 28 项中赢尾段 27 项。每轮从首段输出重新起步，靠 Kimi 团队的 Block Attention Residuals，每层 Q、K、V 和 MoE 四路门控读取上轮状态。Goodfire 还发现第 2027 维在 18 层亮起指路，三轮后归零。

**【原生低比特省权重，省不了 48 组缓存】**

每层专家由 384 剪到 128、每次激活 8 个，单遍 3.4B，计入循环等效 5.4B。前 20 层专家原生跑 NVFP4，后 4 层跑 MXFP8，直接加载无需事后量化。每轮状态不同，vLLM 要开 48 组 KV Cache 和卷积缓存，并配 3 层 DSpark 投机解码。

**【对比两款千问：赢代码 Agent，输纯视觉】**

Qwen3.8-27B 是 64 层稠密模型，Qwen3.8-Flash-Next 总参约 180B、激活约 6B。截至 11 月 21 日，第三方评测 Artificial Analysis 综合指数 v5.0.1 上，Mini 与 27B（xhigh）同为 20 分，Flash-Next 29 分。

官方表里 Mini 在 DeepSWE v1.1（48.2% 对 42.2%，工具链不同）、SWE-bench Pro v2 Hard（77.9% 对 73.8%）和 LongBench v2（66.9% 对 52.3%）更高，但 Terminal-Bench v2.1（71.6% 对 73.0%）、不用 Python 的 BabyVision（53.4% 对 65.7%）以及闭卷知识和中文多约束落后。AA 独立评测测出 Mini 多输出约 38% token，按激活乘 token 折算总计算量仍低约 2.8 倍。

**【本地部署选专用版，32GB 显存跑不满 1M】**

vLLM、SGLang 已发专用镜像，Mac 可用 Ollama Preview 或新版 `llama.cpp`。理论估算单序列 BF16 下 1M 的 48 组 KV Cache 占约 32GB，SGLang 的 RTX 5090 配方把上下文限在 32K 到 64K。32GB 偏爱代码 Agent 可试 Mini，128GB 求更高上限还是选 Flash-Next。
