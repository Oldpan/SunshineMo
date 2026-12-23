# Qwen4-35B-A3B 本地部署：11 档硬件的速度和体验（事实底稿）

画面和旁白里的每个数字都要能在这里找到。数据截至 2026 年 12 月 22 日，全部取自老潘的 Notion（个人实测、已发布的贴图和文章），2026-12-22 逐条回查过原页。
脚本原稿：Claude Doc「Qwen4-35B-A3B 本地部署方案对比与竖版视频脚本」https://claude.ai/artifact/L5SftNu57gUdQ6CbYrTUzf

**口径**：速度单位是 tok/s（每秒生成的 token 数），没写明时是单路解码。带「投机」的开了投机解码（MTP、DFlash2、DSpark 等），多数在代码任务上测得，是偏高的读数。各组的引擎、量化、任务和上下文都不同，不能直接比快慢。
**出处的说法**：按老潘的要求，成片里不逐条标是谁测的，结尾统一说「数据来自老潘实测和网络实测」。下表的出处只作内部核对用。

## 1 模型结构

- Qwen4-35B-A3B 主模型 35.46B 参数，查找表（PLE，也叫 Engram / n-gram embedding）20.50B，MTP 模块 0.86B，完整权重 56.82B，约 570 亿。35B 指主模型，不是全部权重。
- A3B：每个 token 激活约 3B 参数。
- MoE：每层 256 个路由专家，每个 token 选 8 个，另加 1 个共享专家。
- 查找表约 20B 参数，只在第 2 个解码层使用，每个 token 只读 16 行。Unsloth 的 4-bit GGUF 把它放在单独的分片里，约 11.5 GB，可以留在系统内存或 SSD 按需读取。
- 主干 40 层：30 层 Gated DeltaNet 只维护循环状态，10 层 Qwen Sparse Attention 需要保留 KV 缓存。

来源：老潘《24 GB 显卡跑 Qwen4-35B-A3B，4-bit GGUF 怎么选？》https://app.notion.com/p/4301081a28be8137bfebf151d906680a （引自 Qwen 官方模型卡与 Hugging Face 架构解读）；参数精确值见老潘的 Qwen4 架构长文。

常用专家放显存、其余放内存甚至 SSD，是几乎所有低配方案的共同思路（老潘脚本原稿的归纳；4GB、12GB、16GB 几组的原文都这样写）。

## 2 各档位数据

共二十多组：下面 20 条，4090 有两套配置。

### 第 1 档 纯 CPU
- AMD EPYC 9V74 云机，9 vCPU，9.73 GiB 内存，无 GPU；自研 lamq v11，下载约 20.3 GB，MTP 深度 2（投机）。画 SVG 三档 5.70–6.19 tok/s；推理进程峰值 3.25–3.68 GiB。32,768 token 输入，首 token 1,092 秒（约 18 分钟）。另一道 33 token 输入的画图题，xhigh 思考档等了 29 分 30 秒才出正文。建议输入控制在 16K 以内。（老潘实测，2026-12-20）老潘在脚本原稿里写的体验：日常对话能用，长输入很难等；简单任务先关思考。云服务器说的「9 核」就是 9 vCPU。
- 8 核 Xeon，16 GB 内存，无 GPU；llama.cpp + OpenCode，UD-IQ2_XXS（2-bit），平均 8.3 tok/s，未开投机；17 项代码测试全过，用时 11 分 57 秒。https://app.notion.com/p/4391081a28be81f4b802df449f10fb6e

### 第 2 档 手机
- 骁龙 8 Elite Gen 6，16 GB 内存；MobiInfer v0.5.9，Q2_K（2-bit），128K 上下文配置，64.9 tok/s（投机）。128K 是窗口配置，不是实际输入长度。https://app.notion.com/p/43d1081a28be815db570fb5bccd7394e
- Adreno 850；llama.cpp OpenCL（PR #34622），UD-IQ1_M（1-bit），6.23 → 21.73 tok/s，短序列基准。12 月 21 日已合并进 llama.cpp 主分支。https://app.notion.com/p/43d1081a28be81b7940aef973f3645b9

### 第 3 档 4GB 显卡
- RTX 3050 笔记本 4 GB + 16 GB 内存；FerrousLLM v0.3.1，UD-Q6_K（6-bit，约 51 GB），5.23 tok/s，上下文 1024。专家分显存、内存、SSD 三级存放。https://app.notion.com/p/43d1081a28be818da89bfd3041ed7c50

### 第 4 档 6GB 显卡
- RTX 2060 Max-Q 6 GB + 16 GB 内存；llama.cpp，UD-IQ2_XS（2-bit），8K 上下文 29.5–30 tok/s，64K 上下文 21–23 tok/s，未开投机。作者提到 2-bit 仍会重复输出、JSON 格式错误。https://app.notion.com/p/43d1081a28be81529bfcf2cd710e9002

### 第 5 档 两张 8GB
- RTX 5070 8 GB（笔记本）+ 外接 RTX 2060 Super 8 GB，64 GB 内存；LM Studio，UD-IQ3_XXS（3-bit）。多样编码题中位 47 tok/s，实际输入 101k token 时约 30 tok/s。GPU offload 滑块拉满时，日志显示 41 层里只有 8 层上了 GPU。https://app.notion.com/p/4341081a28be819799abc2911eb35909

### 第 6 档 12GB 显卡
- RTX 3060 12 GB + 16 GB 内存；Betelgeuse，普通解码 69.12 tok/s，DFlash2 投机 149.08，可预测代码峰值 195.33。原文没写量化档。常用专家缓存在显存，其余从内存调入。https://app.notion.com/p/4351081a28be8129bfc6fdf02090c857
- RTX 3060 12 GB + 32 GB 内存；Magnitude 0.3.37，NVFP4，写代码 105 tok/s（投机，4K 输入），21.8 GB 的查找表可以放 SSD。https://app.notion.com/p/43a1081a28be81718053e7b2b993e6ba

### 第 7 档 16GB 显卡
- RTX 5060 Ti 16 GB + 64 GB 内存；RadiSalt-MMAScout v0.1.0，NVFP4（4-bit），307–355 tok/s，尚无独立复现；262K 上下文配置下约 215 tok/s。原文没说这组开没开投机。常用专家放显存，较少用的放内存，冷专家从 SSD 读。https://app.notion.com/p/43d1081a28be818b9b71ecd62e20d7b5
- Xeon Gold 6150 + Intel Arc Pro B50 16 GB；llama.cpp SYCL，UD-Q4_K_M（4-bit），真实技术写作 30.2 tok/s。https://app.notion.com/p/43d1081a28be8104a191daf73944bd59
- RTX 4070 Ti SUPER 16 GB + 94 GB 内存；UD-IQ3_XXS（3-bit），256K 窗口填到约 226K token，首 token：Strata 45 秒，LM Studio 108 秒。https://app.notion.com/p/43b1081a28be81d59f5dfa80ffccd4b3

### 第 8 档 24GB 显卡
- RTX 4090 + 128 GB 内存；llama.cpp，实际读入 120,042 token，MTP 深度 2（投机）。
  - UD-IQ4_XS，专家驻留 GPU：读入（prefill）7,101 tok/s，解码 126.1 tok/s。主分片 20.5 GB ≈ 19.09 GiB，24 GiB 扣除后约剩 4.91 GiB。
  - UD-Q4_K_XL，部分专家放主机内存：读入 1,853 tok/s，解码 89.1 tok/s。主分片 24.7 GB ≈ 23.00 GiB，24 GiB 扣除后约剩 1.00 GiB。
  - 结论：24 GB 卡优先从 UD-IQ4_XS 起步。
  - 两套预设同时改变了专家放置、KV 精度和微批大小，差距是整套配置的差距。
- 来源同第 1 节的 24 GB 文章。

### 第 9 档 32GB 和双卡
- RTX 5090；Ant Kernels SDK 7.0.3，低于 4-bit 的混合量化（24.24 GB），689 tok/s（投机），关掉投机 493 tok/s。SDK 公开，核心内核不开放源码。https://app.notion.com/p/43e1081a28be811ea073c76c0a22b55c
- 2 × RTX 3090；Strata 0.2.37，UD-Q4_K_XL（4-bit），DFlash2（投机），写代码 289.4 tok/s（旧构建 274.9）。两路并发总吞吐从 261 降到 233 tok/s，作者尚未定位原因。https://app.notion.com/p/43e1081a28be81f284fec5eca283184f

### 第 10 档 Mac
- M4 Pro 24 GB；MacFlash，UD-IQ4_XS（4-bit），短提示 27.31 tok/s，未开投机。喂进 257,710 token（约 25.8 万），读入 14 分 16 秒，要求找的 3 个标记一个也没返回。https://app.notion.com/p/43a1081a28be81f6af17ee3c3523825c
- M1 Max 32 GB；llama.cpp，Q4_K_M（4-bit，37.31 GB），专家交给 CPU 时 10.7 tok/s，40 层全部交给 GPU 后 38.1 tok/s，未开投机。跑通前先停掉了后台占约 22 GB 的 Ollama，可用内存从 5.1 GiB 回到 25.6 GiB。https://app.notion.com/p/43b1081a28be814e9acbf6fc8ead424b
- M5 Max 128 GB；MTPLX 3.0，4-bit，写代码 203.4 tok/s（投机）。https://app.notion.com/p/43b1081a28be817192d8d2deab847e09

### 第 11 档 DGX Spark
- DGX Spark 是 GB10 桌面小主机，128 GB 统一内存；SGLang，NVFP4（4-bit）+ DFlash2（投机），关思考：代码 90.16 tok/s，散文 41.72 tok/s。48 路代码请求合计 595.06 tok/s。启动参数配了 64 路并发，实际同时运行上限 27 路，超出的排队。（老潘实测，2026-12-05）
- Hyperflare v0.6.0，NVFP4，开思考，解码中位均值 75.71 tok/s（投机）。（老潘实测，2026-12-05）

## 3 量化的取舍

- UD-IQ2_M（2-bit）与 Q8_0（8-bit）在 WikiText-2 上的首选 token（top-1）一致率 85.07%。400 道 MMLU-Pro 得分 82.25%，落在 Q8 自己重跑的波动范围内，但这不等于无损。https://app.notion.com/p/43d1081a28be810f8c03e0bf79dd820d

## 4 自己的配置怎么选（第二版结尾，2026-12-23 按发布大集合二十多篇配置归纳）

**各家怎么分配**：几乎都是三层。常用专家（和 KV 缓存）放显存，其余专家放内存，查找表留 SSD 或内存按需读。
- 双 8GB：15 层专家常驻显存，26 层留内存，约 2.8 GB 显存做专家缓存（链接见第 5 档）。
- 6GB RTX 2060：专家放内存，GPU 上约 3.3 GB 专家缓存，查找表 mmap 在 SSD（第 4 档）。
- 12GB RTX 3060 + 32GB 内存：约 41% 的专家在显存，其余在内存，系统内存约占 23 GB。https://app.notion.com/p/43a1081a28be81bb86d1d1d2cbb2fbc0
- 内存也装不下、专家要从 SSD 读，速度就掉下来：4GB RTX 3050 跑 51 GB 的 6-bit 只有 5.23 tok/s（第 3 档）。

**主模型多大**（去掉查找表的主分片，Unsloth GGUF）：UD-IQ2_XS 13.0 GB，UD-IQ3_XXS 17.2 GB，UD-IQ4_XS 20.5 GB；查找表另有约 11.5 GB。来源同第 1 节的 24 GB 文章。画面和旁白说「约 13、17、20 GB 出头」。
「显存加内存比主模型多出几 GB 就能跑」是归纳出来的估算法，多出来的给系统、KV 缓存和计算缓冲，不是某一篇的原话。Mac 和 DGX Spark 是统一内存，只算一次。

**三种配置**（归纳；每一条后面是支撑它的实测）：
1. 内存 16GB，没显卡或显卡不超过 6GB：2-bit，8–30 tok/s。8 核 Xeon + 16GB 8.3；RTX 2060 6GB + 16GB 约 30（8K 上下文）。都没开投机。
2. 内存 32GB：3-bit 或 4-bit。
   - 没独显的笔记本：联想 IdeaPad Pro 5，Ryzen 7 7840HS + 780M 核显，32GB 内存，UD-IQ4_XS，输入 204K–580K 时 28–23.6 tok/s（投机）。https://app.notion.com/p/43f1081a28be81ec98a0ccc426585ed1
   - 8–16GB 显卡，30 起步：单张 RTX 5070 8GB 3-bit 37；Arc Pro B50 16GB 4-bit 30.2；RTX 3060 12GB + 32GB 内存 4-bit 写代码 105（投机）。前两台的内存分别是 64GB 和 176GB，「32GB 内存够用」按主模型体积推算，32GB 内存实测的是 3060 那台。
3. 24GB 显卡，或 32GB 以上的 Mac：4-bit，专家全放得下。RTX 4090 UD-IQ4_XS 专家驻留 GPU，126.1 tok/s（投机）；M1 Max 32GB 40 层全交给 GPU，38.1 tok/s，是专家放 CPU 时（10.7）的 3.6 倍。

**三句提醒**：
1. 能上 3-bit、4-bit 就别用 2-bit（第 3 节）。
2. 看到很高的速度，先问开没开投机解码、测的是不是代码。日常聊天草稿命中率低，会慢下来（Magnitude 作者说明；老潘在 Spark 上测到代码 90.16、散文 41.72）。
3. 装好后用自己最长的输入真跑一遍。上下文开得越大，留给专家的显存往往越少：RTX 4070 Ti SUPER 16GB 在 LM Studio 里窗口从 32K 开到 256K，专家缓存从 10.5 GiB 缩到 4.8 GiB（第 7 档第三条的链接）。Strata 把大部分 KV 放内存，没有这个问题，所以旁白说「往往」。画面上的条是 16 GiB 里专家缓存占的比例，其余笼统标「上下文等」。
