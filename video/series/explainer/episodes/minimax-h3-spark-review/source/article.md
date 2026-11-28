# MiniMax H3-Image DGX Spark 双轮实测全记录（r3 英文轮 + r5-cn 中文轮）

- **唯一事实来源（Notion 原始实测归档）**：
  - 第三轮英文实测 `r3`（2026-11-12）：[MiniMax H3-Image 第三轮实测（DGX Spark）｜2026-11-12](https://app.notion.com/p/4161081a28be813a9bf4fefbad162a21)
    - 分类子页：[游戏场景](https://app.notion.com/p/4161081a28be819c8d02d5ca66cd6739) · [风景](https://app.notion.com/p/4161081a28be81a0b2f0e8a10c44e35b) · [光影](https://app.notion.com/p/4161081a28be81faa072cfba85c0eeb8) · [人物](https://app.notion.com/p/4161081a28be815b84d6db4354e94fbf) · [编辑](https://app.notion.com/p/4161081a28be8110b73ef7779df943ec)
    - 注：`r3` 概览页明确注明「本页不含正在进行的第四轮漏脚测试（r4-feet）」。
  - 中文轮实测 `r5-cn`（2026-11-13）：[MiniMax H3-Image 中文轮实测 r5-cn（DGX Spark）｜2026-11-13](https://app.notion.com/p/4191081a28be81c79925ece65d3f8528)
    - 分类子页：[游戏场景](https://app.notion.com/p/4191081a28be8102b334f193d0fe6822) · [风景](https://app.notion.com/p/4191081a28be81f7a598e8e5f8875bb7) · [光影](https://app.notion.com/p/4191081a28be81c79c32ebd72c28121a) · [人物](https://app.notion.com/p/4191081a28be81fc8ba5e37f42e93e50) · [编辑](https://app.notion.com/p/4191081a28be8139b42cc52a3e58b079) · [多图编辑](https://app.notion.com/p/4191081a28be81e29a15f97fdccba885)
- **本片资产索引**：[manifest.json](file:///Users/oldpan/Library/Mobile Documents/com~apple~CloudDocs/work-station/zmt/SunshineMo/video/series/explainer/episodes/minimax-h3-spark-review/source/manifest.json)（共 32 张已核查本地图像，全部位于 `scenes/figs/`，均已转为 `<= 1.43 MB` 的 `.jpg`）

---

## 1. 服务环境与测试方法

- **部署形态**：DGX Spark 本地运行 **`vLLM-Omni MiniMax-H3-Image`（在线 FP8）**。
- **硬件与内存口径（NVIDIA 官方规格补充）**：NVIDIA DGX Spark 配备 **128 GB LPDDR5x CPU+GPU 统一内存**（CPU 与 GPU 共用同一内存池）。下表 Notion 遥测记录的是 Linux 整机 **`MemAvailable`** 最低剩余量（`r3` 最低 `35.273 GiB`，`r5-cn` 最低 `23.2 GiB`），反映整机系统、`vLLM-Omni` 常驻服务与推理期间合计占用（高负载时整机约占用八成左右，并非孤立模型纯显存数字）。
- **稳定性表现**：
  - `r3`（英文轮）+ `r5-cn`（中文轮）合计 **`330 / 330` 张全部成功，`0` 失败、`0` 崩溃**。
  - `r5-cn` 通宵跑批 180 张期间 **未重启 `vLLM-Omni` 服务**。
- **Prompt 与控制变量设计**：
  - **`r3`（英文轮，150 张）**：英文原版 prompt，文生图 120 张 + 单/双图编辑 30 张（编辑全部基于本轮 `r3` 文生图源图）；内置 **15 对同 prompt、同 seed 的 2K/4K 对照组**（`p01`–`p15`）。
  - **`r5-cn`（中文轮，180 张）**：
    - **第 A 部分（150 张）**：将 `r3` 的 150 条英文 prompt 忠实译为中文，**沿用完全相同的 `seed` 与输出尺寸**，做跨语言对照（其中单图编辑依然喂入 `r3` 同一组源图，仅把指令语言改为中文）。
    - **第 B 部分（30 张）**：新增 30 条**中文多图组合编辑（`multi_edit`）**，每条传入 **2–4 张**参考图，按上传顺序对应 prompt 里的 `<Picture 1>`……`<Picture N>`。官方与 `vLLM-Omni` 的多参考上限均为 **16 张**，本轮未打到该上限。
- **Notion 原图存储口径**：2K 为 Spark 原图 PNG，4K 为同分辨率高质量 JPEG（`quality 95`，用于躲开 Notion 单文件 `20 MiB` 上传限制）；完整 prompt 未改写、未缩写，原样放在对应图片说明文字（caption）里。
- **显式限制声明（必读）**：
  - 原文明确声明：**「以下观察来自本轮验收对照，不是量化指标。文字渲染未做逐张核查，因此不把文字是否正确写成本轮通过项。」**
  - 本地图像逐张目视核查亦发现：`r3_t2i_002`、`r5cn_t2i_002`、`r3_t2i_028`、`multi_r5cn_medit_20` 等街景店铺招牌/自动售货机贴纸确有装饰性拟形伪字，故评测结论严格不吹嘘文字渲染准确率。

---

## 2. 双轮规模、跑批时间与系统资源遥测

| 维度 | 第三轮 `r3`（英文） | 中文轮 `r5-cn` | 双轮合计 / 对比 |
| --- | --- | --- | --- |
| 成功率 | **150 / 150**（0 失败） | **180 / 180**（0 失败） | **330 / 330**（0 失败） |
| 跑批起止（北京时间 `Asia/Shanghai`） | `2026-11-12 12:04`–`15:28`（First log `12:04:03+0800`，Last log `15:28:53+0800`） | `2026-11-12 23:31:34`–`2026-11-13 05:28:40`（最早成功项为冒烟测试 `r5cn_t2i_002`） | 昼间 ~3.5h + 通宵 ~6h |
| 墙钟耗时 | 约 **3 小时 27 分**（SUMMARY：`3.446 h` / `12405 s`） | 约 **5 小时 57 分**（跨夜至 `05:28`） | — |
| 任务构成 | 文生图 120 + 编辑 30 | 文生图 120 + 单图编辑 30 + 多图编辑 30 | 文生图 240 + 编辑 90 |
| 分辨率分布 | 2K 74 张 / 4K 76 张 | 2K 89 张 / 4K 91 张 | 2K 163 张 / 4K 167 张 |
| 文生图均值 | 2K **`19.3s`** / 4K **`114.6s`** | 2K **`19.7s`** / 4K **`115.0s`** | 4K 稳定约为 2K 的 ~5.8 倍 |
| 15 对 2K/4K 耗时比均值 | **`5.83`**（SUMMARY：`5.828`） | **`5.81`** | 两轮极度一致 |
| 单图编辑均值 | 2K **`72s`** / 4K **`209s`** | 2K **`73.4s`**（14 张） / 4K **`210.0s`**（16 张） | 几乎完全一致 |
| 多图编辑均值 | 无 | 2K：2图 `125.7s` / 3图 `184.8s` / 4图 `291.2s`<br>4K：2图 `279.3s` / 3图 `347.5s` / 4图 `455.9s` | 4图 4K 逼近 7.6 分钟/张 |
| `MemAvailable` 最低余量 | **`35.273 GiB`** | **`23.2 GiB`** | 128 GB 统一内存整机口径，始终留有 >23 GiB 余量 |
| 磁盘与服务重启 | 未单列 | `/ai` 剩余最低约 **`195G`**；**未重启 `vLLM-Omni`** | 全程零重启稳态跑完 |

### 各分类计数与编辑子类型

- **`r3` 分类计数（共 150 张）**：游戏场景 `30`（15 2K / 15 4K）、风景 `25`（13 2K / 12 4K）、光影 `25`（12 2K / 13 4K）、人物 `40`（20 2K / 20 4K）、编辑 `30`（14 2K / 16 4K；子类型：`swap_outfit` 6、`relight` 5、`swap_background` 5、`restyle` 5、`add_remove_object` 4、`change_expression_pose` 3、`multi_ref` 2）。
- **`r5-cn` 分类计数（共 180 张）**：

| 分类 | 张数 | 2K | 4K | 说明 |
| --- | --- | --- | --- | --- |
| 游戏场景 | 30 | 15 | 15 | 文生图 |
| 风景 | 25 | 13 | 12 | 文生图 |
| 光影 | 25 | 12 | 13 | 文生图 |
| 人物 | 40 | 20 | 20 | 文生图 |
| 编辑 | 30 | 14 | 16 | 单图编辑，含参考图 |
| 多图编辑 | 30 | 15 | 15 | 2–4 张参考图组合编辑 |

- **`r5-cn` 多图编辑子类型（共 30 张）**：多人合影 `7`、人物进入场景 `5`、人物+服装+道具 `5`、风格迁移 `5`、物体进入场景 `4`、四参考复杂组合 `4`。

---

## 3. 完整客户端耗时明细表

### 3.1 `r3`（英文轮）按 `task × res × size` 延迟（秒）

| task | res | size | n | mean | median | p90 | max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| edit | 2k | 1536x2720 | 6 | 78.66 | 69.74 | 96.73 | 123.61 |
| edit | 2k | 2048x2048 | 2 | 63.83 | 63.83 | 63.89 | 63.91 |
| edit | 2k | 2368x1760 | 2 | 65.11 | 65.11 | 65.27 | 65.31 |
| edit | 2k | 2720x1536 | 4 | 69.57 | 69.58 | 69.75 | 69.79 |
| edit | 4k | 3072x5472 | 8 | 229.1 | 214.62 | 250.42 | 331.05 |
| edit | 4k | 4096x4096 | 4 | 168.77 | 168.85 | 169.17 | 169.22 |
| edit | 4k | 4736x3552 | 1 | 188.54 | 188.54 | 188.54 | 188.54 |
| edit | 4k | 5472x3072 | 3 | 214.54 | 214.02 | 215.5 | 215.87 |
| t2i | 2k | 1536x2720 | 14 | 19.41 | 19.22 | 20.18 | 20.36 |
| t2i | 2k | 1760x2368 | 9 | 19.03 | 19.06 | 19.19 | 19.2 |
| t2i | 2k | 2048x2048 | 14 | 19.58 | 19.55 | 20.1 | 20.48 |
| t2i | 2k | 2368x1760 | 9 | 19.0 | 18.98 | 19.2 | 19.23 |
| t2i | 2k | 2720x1536 | 14 | 19.32 | 19.18 | 19.88 | 19.98 |
| t2i | 4k | 3072x5472 | 14 | 114.83 | 114.58 | 116.55 | 117.38 |
| t2i | 4k | 3552x4736 | 9 | 114.78 | 114.83 | 115.01 | 115.05 |
| t2i | 4k | 4096x4096 | 14 | 113.97 | 113.93 | 114.45 | 114.56 |
| t2i | 4k | 4736x3552 | 9 | 114.77 | 114.67 | 114.99 | 115.07 |
| t2i | 4k | 5472x3072 | 14 | 114.55 | 114.58 | 115.01 | 115.19 |

### 3.2 `r5-cn`（中文轮）文生图按 `size` 延迟（秒）

| task | res | size | n | mean | median | p90 | max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| t2i | 2k | 1536x2720 | 14 | 19.76 | 19.84 | 20.31 | 20.58 |
| t2i | 2k | 1760x2368 | 9 | 19.44 | 19.54 | 19.81 | 19.99 |
| t2i | 2k | 2048x2048 | 14 | 19.83 | 19.95 | 20.27 | 20.67 |
| t2i | 2k | 2368x1760 | 9 | 19.47 | 19.59 | 19.76 | 19.79 |
| t2i | 2k | 2720x1536 | 14 | 19.61 | 19.70 | 20.11 | 20.58 |
| t2i | 4k | 3072x5472 | 14 | 115.24 | 114.88 | 116.76 | 117.79 |
| t2i | 4k | 3552x4736 | 9 | 115.08 | 115.01 | 115.33 | 115.84 |
| t2i | 4k | 4096x4096 | 14 | 114.48 | 114.29 | 114.71 | 117.56 |
| t2i | 4k | 4736x3552 | 9 | 115.01 | 114.91 | 115.41 | 115.48 |
| t2i | 4k | 5472x3072 | 14 | 115.40 | 114.98 | 116.88 | 118.29 |

### 3.3 `r5-cn` 多图编辑按参考图数量均值（秒）

| res | 2 图 | 3 图 | 4 图 |
| --- | --- | --- | --- |
| 2K | 125.7（3 张） | 184.8（6 张） | 291.2（6 张） |
| 4K | 279.3（5 张） | 347.5（8 张） | 455.9（2 张） |

### 3.4 15 对同 prompt、同 seed 的 2K / 4K 配对延迟（`p01`–`p15`）

| pair | 分类 | 题材 | 2K ID | 4K ID | seed | r3 2K(s) | r3 4K(s) | r3 4K/2K | r5-cn 2K(s) | r5-cn 4K(s) | r5-cn 4K/2K |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| p01 | game | genshin_liyue_splash | t2i_007 | t2i_001 | 31001 | 20.48 | 114.56 | 5.59 | 20.67 | 117.56 | 5.69 |
| p02 | game | gta_night_race | t2i_002 | t2i_008 | 31002 | 19.98 | 115.19 | 5.77 | 20.58 | 118.29 | 5.75 |
| p03 | landscape | guilin_li_river | t2i_009 | t2i_003 | 31003 | 19.91 | 115.05 | 5.78 | 20.23 | 117.37 | 5.80 |
| p04 | light | forest_god_rays | t2i_004 | t2i_010 | 31004 | 20.18 | 114.44 | 5.67 | 20.30 | 114.74 | 5.65 |
| p05 | girl | campus_library | t2i_011 | t2i_005 | 31005 | 20.31 | 117.25 | 5.77 | 20.58 | 117.79 | 5.72 |
| p06 | girl | badminton_jump | t2i_006 | t2i_012 | 31006 | 20.36 | 117.38 | 5.77 | 20.42 | 117.35 | 5.75 |
| p07 | game | lol_rift | t2i_013 | t2i_014 | 31013 | 19.92 | 114.19 | 5.73 | 20.09 | 114.21 | 5.69 |
| p08 | game | overwatch_kingsrow | t2i_015 | t2i_016 | 31015 | 19.87 | 114.71 | 5.77 | 20.04 | 114.98 | 5.74 |
| p09 | landscape | zhangjiajie | t2i_017 | t2i_018 | 31017 | 18.92 | 114.06 | 6.03 | 19.07 | 114.92 | 6.03 |
| p10 | landscape | tibet_lake | t2i_019 | t2i_020 | 31019 | 19.07 | 113.29 | 5.94 | 19.31 | 113.83 | 5.90 |
| p11 | light | cathedral_tyndall | t2i_021 | t2i_022 | 31021 | 18.85 | 113.81 | 6.04 | 19.21 | 114.64 | 5.97 |
| p12 | light | neon_puddles | t2i_023 | t2i_024 | 31023 | 18.85 | 113.81 | 6.04 | 18.99 | 114.26 | 6.02 |
| p13 | light | underwater_caustics | t2i_025 | t2i_026 | 31025 | 19.25 | 113.93 | 5.92 | 19.14 | 113.50 | 5.93 |
| p14 | girl | tokyo_street | t2i_027 | t2i_028 | 31027 | 19.77 | 114.87 | 5.81 | 19.88 | 115.04 | 5.79 |
| p15 | girl | shanghai_bund | t2i_029 | t2i_030 | 31029 | 19.82 | 114.80 | 5.79 | 19.79 | 114.96 | 5.81 |

---

## 4. 质量实测观察与翻车名场面（含逐张目视核查结论）

> 以下观察来自 Notion 原始验收对照与本片策展方对 `scenes/figs/` 全部 32 张图片的逐张 `read_file` 目视核查（非自动化量化打分）。**文字渲染未做逐张核查。**

### 4.1 画质与覆盖面（真香基本盘）
- 120 张文生图涵盖游戏（原神璃月/蒙德/稻妻、GTA、LOL、守望先锋等）、风光（桂林漓江、张家界、西藏圣湖、冰岛/挪威/撒哈拉等）、光影（森林丁达尔、哥特教堂彩窗、雨夜霓虹水洼、水下焦散、伦勃朗）与人像（校园、运动、街拍、汉服、漫展），2K 仅需 **~19.5s**、4K **~115s**，整体光影、材质与二次元/写实风格区分度强。
- 本地核查特别发现一个细节漂移：**`r5cn_t2i_012.jpg`**（中文 4K 羽毛球起跳，`seed=31006`）虽然画质写实，但中文 prompt 明写「白色羽毛球」，生成画面上方悬空的却是一颗**圆形白球**且球拍更偏网球拍；对比之下英文 2K 版 **`r3_t2i_006.jpg`** 则准确画出带羽毛的羽毛球与细杆羽拍。

### 4.2 同 prompt 同 seed 的 2K vs 4K 身份漂移（`s04_2k_vs_4k`）
- 原文明确指出：15 对同 prompt、同 seed 对照里，**人物身份并不总是稳定**，尤其以下两组在 2K 与 4K 间甚至不太像同一个人：
  1. **东京街拍 `p14`（`pairs_07.jpg` 下行：`r3_t2i_027.jpg` 2K `19.8s` vs `r3_t2i_028.jpg` 4K `114.9s`，`seed=31027`）**：从 100% 人脸特写裁切可见，2K 与 4K 脸型宽窄、眼距、鼻唇轮廓与眼神明显漂移；同时左侧店铺招牌/暖帘（4K 多出绿檐与黄海报）及右侧砖墙画框也同步重排。
  2. **上海外滩 `p15`（`pairs_08.jpg`：`r3_t2i_029.jpg` 2K `19.8s` vs `r3_t2i_030.jpg` 4K `114.8s`，`seed=31029`）**：2K 人物回头时正后方是**陆家嘴东方明珠/上海中心等现代摩天楼**；4K 不仅人物脸型变幼态、发带角度改变，连整条江岸机位与背景都切成了左侧**老外滩万国建筑群钟楼**与右侧路灯长廊。

### 4.3 中英同 seed 跨语言漂移（`s05_en_vs_cn`）
- 同 seed、同尺寸下，中文版整体画质与英文版相当，但**中文 prompt 不会复现英文同 seed 的构图，只保持主题与风格**：
  - **`cmp_r5cn_t2i_027.jpg`（东京街拍 `t2i_027`，2K `19.9s`）**：人物、波波头、驼色大衣、格纹围巾、纸茶杯、皮背包都在，但街景店铺遮阳帘/暖帘、右侧砖墙海报数量、人物举杯手指高度与巷子透视全变。
  - **`cmp_r5cn_t2i_090.jpg`（江南汉服 `t2i_090`，4K `115.1s`）**：英文版人物站石径左侧、**左手持闭合圆形绢扇（团扇）**、月亮门在左侧白墙；中文版人物站到石桥中央、**左手团扇直接变成一本竖拿的书**，月亮门也跑到了画面最右侧！
  - **`r3_t2i_001.jpg` vs `r5cn_t2i_001.jpg`（原神闪卡 `seed=31001`）**：英文版风之符文阵居中、红灯笼拱桥在右侧；中文版拱桥移到左侧、绿色触媒法球升至右上角。

### 4.4 单图与双参考编辑（`s06_single_edit`）
- **稳健项**：换装（`edits_swap_outfit_03_07.jpg`）、换背景、换光（`edits_relight_13_16.jpg`）、风格化、改表情姿势（`r3_edit_26` 图书馆改笑、`r3_edit_27` 巷子改看取景器、`r3_edit_28` 外滩改面向江景，详见 `r3_edit` 子页）整体能跟上指令；双参考迁移也相当好玩：
  - **`r3_edit_29.jpg`**（源图 `r3_t2i_005.jpg` + `r3_t2i_003.jpg`）：图书馆女生连人带书、穿同款开衫蓝衬衫直接稳稳站上漓江竹筏（并自然补出赤脚踩竹排与深色长裤）。
  - **`r3_edit_30.jpg`**（源图 `r3_t2i_006.jpg` + `r3_t2i_027.jpg`）：羽毛球场上腾空扣杀的女生，空中动作、球拍与羽毛球冻结不变，直接穿上了东京街拍女生的驼色大衣、格纹围巾甚至背上了棕色双肩包（下身仍保留海军蓝百褶裙与球鞋）。
- **翻车名场面——「钉子户」石堆（`r3_edit_22.jpg` vs `r3_t2i_020.jpg`）**：
  - 英文与中文版 prompt 均明确写明 **`"The prayer flags and cairn in the left foreground... Subject 2 is not preserved: the flags and cairn are removed. A small wooden rowboat is added..."`**。
  - 结果经幡彩旗确实撤了、带双桨倒影的木划艇也加到了湖边，但**左前景那堆石头玛尼堆（cairn）纹丝不动留在原地**，成为增删物体不彻底的「钉子户」。

### 4.5 多图组合编辑（`s07_multi_edit`）
- **真香示范**：
  - **`multi_r5cn_medit_05.jpg`**（3 图融合，`5472×3072` 耗时 **`319.0s`**）：把网球场女生（`r3_t2i_095`）、骑单车女生（`r3_t2i_101`）一起放进爱尔兰大西洋海岸（`r3_t2i_065`），去掉球拍与自行车，两人挽手走在草岬上，衣着、面容、海蚀柱与白灯塔高度保真。
  - **`r5cn_medit_18.jpg`**（2 图融合，4K）：将 `r3_t2i_002` 紫色宽体跑车连同洋红底盘灯停上 `r3_t2i_029` 外滩石砌步道，原外滩行人女生被移除、陆家嘴天际线与悬铃木落叶保留，蓝色时刻反光融洽（细节上右前轮略贴近金属栏杆底部）。
  - **`r5cn_medit_22.jpg`**（2 图融合，4K）：用 `r3_t2i_001` 原神闪卡画风重绘 `r3_t2i_003` 桂林漓江，按指令去掉原神主角、保留船夫与喀斯特峰林并加入金边夕光与发光粒子，完成度极高。
- **大型翻车——「男主变群像、橙子进水坑」（`multi_r5cn_medit_20.jpg`）**：
  - 实际传入 **3 张参考图**：`<Picture 1> r3_t2i_041`（奶油色敞篷车）、`<Picture 2> r3_t2i_051`（白衬衫男子拿纸袋走过日间水果市集）、`<Picture 3> r3_t2i_023`（雨夜霓虹水洼），并在 prompt 前景描述中加入「冰块上的橙子、一杯打翻的饮料和最近的水洼」（`r5-cn` 概览简评将这 4 个核心元素概括为「车 + 人物 + 积水霓虹 + 橙子」）。
  - 生成结果（2K `2368×1760`，耗时 **`171.5s`**）：敞篷车、水果摊、壁画、地铁高架与霓虹倒影全部齐全，但 **`r3_t2i_051` 里的白衣男主彻底消失、被替换成街头路人群像（身份丢失）**，而且指令要求的**橙子与冰块直接落进地上的霓虹水洼里泡澡**。

---

## 5. `scenes/figs/` 本地 32 张精选素材清单

> 注：原始 6 张大体积 `.png`（`r3_edit_30.png`、`r3_t2i_002.png`、`r3_t2i_006.png`、`r3_t2i_027.png`、`r3_t2i_029.png`、`r5cn_t2i_002.png`）已全部转为高质量 `.jpg` 并删除原 `.png`；所有 `.jpg` 均控制在 `<= 1.43 MB`、最长边 `<= 2400px`（长条拼图 `edits_swap_outfit_03_07.jpg` 为 `787×3200`）。

| 本地文件名 (`scenes/figs/`) | 归属场景 | 本地像素 (`w×h`) | 原始像素 | 分辨率/类型 | seed | 实测耗时 | 核心说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `cat_game_01.jpg` | `s01_hook` | 1504×2400 | 1920×3064 | collage | — | — | 游戏场景拼图 01（r3 英文轮 12 张精选：原神/GTA/LOL/守望先锋） |
| `cat_girl_01.jpg` | `s01_hook` | 1504×2400 | 1920×3064 | collage | — | — | 人物拼图 01（r3 英文轮 12 张精选：图书馆/羽毛球/东京/外滩/汉服/漫展） |
| `cat_landscape_01.jpg` | `s01_hook` | 1504×2400 | 1920×3064 | collage | — | — | 风景拼图 01（r3 英文轮 12 张精选：漓江/张家界/西藏湖/冰岛/挪威/撒哈拉） |
| `cat_light_01.jpg` | `s01_hook` | 1504×2400 | 1920×3064 | collage | — | — | 光影拼图 01（r3 英文轮 12 张精选：森林丁达尔/教堂彩窗/霓虹水洼/水下焦散） |
| `r5cn_t2i_001.jpg` | `s03_gallery` | 2400×2400 | 4096×4096 | 4k | 31001 | 117.56s | 原神闪卡悬崖（r5-cn 中文 4K · genshin_liyue_splash） |
| `r5cn_t2i_002.jpg` | `s03_gallery` | 2400×1355 | 2720×1536 | 2k | 31002 | 20.58s | GTA 午夜紫夜赛（r5-cn 中文 2K 冒烟首张 · gta_night_race） |
| `r3_t2i_006.jpg` | `s03_gallery` | 1355×2400 | 1536×2720 | 2k | 31006 | 20.4s | 室外羽毛球腾空扣杀（r3 英文 2K · badminton_jump） |
| `r5cn_t2i_012.jpg` | `s03_gallery` | 1347×2400 | 3072×5472 | 4k | 31006 | 117.35s | 室外羽毛球腾空（r5-cn 中文 4K · badminton_jump，注：球与拍漂移） |
| `r3_t2i_003.jpg` | `s03_gallery` | 2400×1347 | 5472×3072 | 4k | 31003 | 115.0s | 桂林漓江喀斯特竹筏（r3 英文 4K 风景 · guilin_li_river） |
| `r5cn_t2i_018.jpg` | `s03_gallery` | 2400×1347 | 5472×3072 | 4k | 31017 | 114.92s | 张家界石英砂岩日出云海（r5-cn 中文 4K 风景 · zhangjiajie） |
| `r5cn_t2i_022.jpg` | `s03_gallery` | 1347×2400 | 3072×5472 | 4k | 31021 | 114.64s | 哥特教堂彩色丁达尔光束（r5-cn 中文 4K 光影 · cathedral_tyndall） |
| `pairs_07.jpg` | `s04_2k_vs_4k` | 2400×1436 | 2560×1532 | collage | — | — | 2K vs 4K 同 seed 对照拼图 07（上 p13 水下焦散 / 下 p14 东京街拍身份漂移） |
| `pairs_08.jpg` | `s04_2k_vs_4k` | 2400×681 | 2560×726 | collage | — | — | 2K vs 4K 同 seed 对照拼图 08（p15 上海外滩人物身份与背景建筑漂移） |
| `r3_t2i_027.jpg` | `s04_2k_vs_4k` | 1355×2400 | 1536×2720 | 2k | 31027 | 19.8s | 东京街拍女孩（r3 英文 2K · pair p14 · tokyo_street） |
| `r3_t2i_028.jpg` | `s04_2k_vs_4k` | 1347×2400 | 3072×5472 | 4k | 31027 | 114.9s | 东京街拍女孩（r3 英文 4K · pair p14 · tokyo_street） |
| `r3_t2i_029.jpg` | `s04_2k_vs_4k` | 2400×1355 | 2720×1536 | 2k | 31029 | 19.8s | 上海外滩蓝调行走（r3 英文 2K · pair p15 · shanghai_bund） |
| `r3_t2i_030.jpg` | `s04_2k_vs_4k` | 2400×1347 | 5472×3072 | 4k | 31029 | 114.8s | 上海外滩蓝调行走（r3 英文 4K · pair p15 · shanghai_bund） |
| `r3_t2i_001.jpg` | `s05_en_vs_cn` | 2400×2400 | 4096×4096 | 4k | 31001 | 114.6s | 原神闪卡悬崖（r3 英文 4K · seed 31001，中英对照 & 多图迁移源图） |
| `r3_t2i_002.jpg` | `s05_en_vs_cn` | 2400×1355 | 2720×1536 | 2k | 31002 | 20.0s | GTA 午夜紫夜赛（r3 英文 2K · seed 31002，中英对照 & 多图迁移源图） |
| `cmp_r5cn_t2i_027.jpg` | `s05_en_vs_cn` | 826×830 | 826×830 | collage | 31027 | 19.9s (CN) / 19.8s (EN) | 中英同 seed 对照 · t2i_027 东京街拍（左英 r3 vs 右中 r5-cn） |
| `cmp_r5cn_t2i_090.jpg` | `s05_en_vs_cn` | 1452×650 | 1452×650 | collage | 31090 | 115.1s (CN) / 115.0s (EN) | 中英同 seed 对照 · t2i_090 江南汉服（左英持团扇 vs 右中变书卷） |
| `edits_swap_outfit_03_07.jpg` | `s06_single_edit` | 787×3200 | 1616×6568 | collage | — | — | 单图编辑 · 换装 03–07 五组对照拼图（r3） |
| `edits_relight_13_16.jpg` | `s06_single_edit` | 948×2400 | 1616×4091 | collage | — | — | 单图编辑 · 换光 13–16 四组对照拼图（r3） |
| `r3_t2i_005.jpg` | `s06_single_edit` | 1347×2400 | 3072×5472 | 4k | 31005 | 117.3s | 大学图书馆女生（r3 英文 4K · r3_edit_29 源图 · campus_library） |
| `r3_edit_29.jpg` | `s06_single_edit` | 1347×2400 | 3072×5472 | 4k | 32029 | — | 多参考编辑 r3_edit_29：图书馆女生移入漓江竹筏（4K） |
| `r3_edit_30.jpg` | `s06_single_edit` | 1355×2400 | 1536×2720 | 2k | 32030 | — | 多参考编辑 r3_edit_30：羽毛球腾空女生穿冬大衣围巾与背包（2K） |
| `r3_t2i_020.jpg` | `s06_single_edit` | 2400×2400 | 4096×4096 | 4k | 31019 | 113.3s | 西藏高原湖泊与经幡玛尼堆（r3 英文 4K · r3_edit_22 源图 · tibet_lake） |
| `r3_edit_22.jpg` | `s06_single_edit` | 2400×2400 | 4096×4096 | 4k | 32022 | — | 增删物体不彻底 r3_edit_22：经幡换木船但石堆「钉子户」仍在（4K） |
| `multi_r5cn_medit_05.jpg` | `s07_multi_edit` | 1276×1310 | 1276×1310 | collage | 52005 | 319.0s (4K 5472x3072) | 多图编辑抽看 · r5cn_medit_05（3 图组合：网球+单车两女孩海岸挽手合影） |
| `r5cn_medit_18.jpg` | `s07_multi_edit` | 2400×1347 | 5472×3072 | 4k | 52018 | — | 多图物体置入 · r5cn_medit_18（2 图组合：GTA 紫色宽体跑车停外滩步道） |
| `r5cn_medit_22.jpg` | `s07_multi_edit` | 2400×2400 | 4096×4096 | 4k | 52022 | — | 多图风格迁移 · r5cn_medit_22（2 图组合：桂林漓江 × 原神闪卡画风） |
| `multi_r5cn_medit_20.jpg` | `s07_multi_edit` | 1276×1510 | 1276×1510 | collage | 52020 | 171.5s (2K 2368x1760) | 多图编辑翻车 · r5cn_medit_20（3 图组合：男主变群像，橙子冰块进水坑） |

---

## 6. Verbatim Prompts 附录（全部原型、对照与编辑条目）

### 文生图 Hero 与中英对照样本

#### t2i_001 / t2i_007 · 原神闪卡悬崖 (`genshin_liyue_splash`, pair p01)

- 参数与来源：seed=31001；`r5cn_t2i_001.jpg` (4K, 117.56s) / `r3_t2i_001.jpg` (4K, 114.6s / 114.56s)；亦作 `r5cn_medit_22` 之 `<Picture 2>`

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > 这张图像是一幅方形的、绘画感动漫关键帧插画，采用《原神》（Genshin Impact）闪卡插画的视觉风格，画面中没有任何 UI，描绘一位原创的年轻旅行者在黄昏时分站在石林港湾上方的悬崖平台上。旅行者是一位原创角色，深青色的头发被风扬起、束成高而短的马尾，披着镶金线的浅色斗篷，围着白色围巾，穿着合身的深色束腰外衣和高筒旅行靴，一颗发着薄荷绿光的风元素（anemo）触媒法球悬浮在左手旁。人物占据画面中央，从头到靴入画，重心落在后脚，右手举起，一圈薄荷绿与金色的风之符文从掌心迸发，叶片与光带绕着前臂旋转。脸以四分之三角度朝向镜头，神情明亮而坚定，眼睛是清澈的青绿色。前景中，开裂的浅色花岗岩和一簇簇白色三叶草沾着轮廓光，左下角有一块落下的马赛克瓷砖和一枚青铜指南针。中景里，一条蜿蜒的石阶和松树向一条蓝色河流落下，木制货船在挂着红灯笼的拱桥下漂流。背景中，层层喀斯特山峰融入桃紫色的夕空，右上方有碧玉色的宫殿屋顶和一群仙鹤。花瓣和发光的花粉在空气中飘散。光线是来自左上方的戏剧性晚间阳光，把斗篷洗成暖金色，向右下方投下修长的冷色阴影，而风术本身是自发光的薄荷色核心，给头发和手指镶上轮廓光。以清晰的赛璐璐风格色块绘制，远处有柔和的喷枪式薄雾，闪亮的粒子高光，电影感 35 毫米视角，饱和度丰富，原创角色而非任何官方具名英雄。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The image is a square, painterly anime key-art illustration in the visual style of Genshin Impact splash art, UI-free, of an original young traveler standing on a cliff terrace above a stone-forest harbor at dusk. The traveler is an original character with wind-tossed dark teal hair in a high short ponytail, a pale cloak lined in gold thread, a white scarf, a fitted dark tunic, and tall travel boots, a glowing mint-green anemo catalyst orb hovering beside the left hand. The figure occupies the center of the frame from head to boots, weight on the back foot, the right hand raised as a spiral of mint-and-gold wind runes bursts from the palm, ribbons of leaves and light circling the forearm. The face is turned three-quarters toward the camera with a bright determined expression and clear teal eyes. In the foreground, cracked pale granite and tufts of white clover catch rim light, with a fallen mosaic tile and a bronze compass at the lower left. In the midground, a winding stone stair and pine trees drop toward a blue river where wooden cargo boats drift under arched bridges hung with red lanterns. In the background, layered karst peaks fade into a peach-and-violet sunset sky, a jade palace roof and a flock of cranes at the upper right. Petals and glowing pollen drift through the air. The lighting is dramatic late-day sun from the upper left, washing the cloak in warm gold and casting long cool shadows to the lower right, while the wind spell is a self-illuminated mint core that rims the hair and fingers. Painted with crisp cel-shaded planes, soft airbrush haze in the distance, sparkling particle highlights, cinematic 35 mm look, rich saturation, original character not a canon named hero.

#### t2i_002 / t2i_008 · GTA 午夜紫夜赛 (`gta_night_race`, pair p02)

- 参数与来源：seed=31002；`r5cn_t2i_002.jpg` (2K, 20.58s，r5-cn 冒烟最早成功项) / `r3_t2i_002.jpg` (2K, 20.0s / 19.98s)；亦作 `r5cn_medit_18` 之 `<Picture 1>`

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > 这张图像是一幅横向的、照片级写实的开放世界游戏内截图，采用《侠盗猎车手》（GTA）的视觉风格，画面中没有任何 UI，表现的是一条湿漉漉的市中心林荫大道上的夜间街头赛车。一辆金属午夜紫色的低趴宽体跑车占据画面左侧偏中的位置，呈四分之三后视角度，霓虹底盘灯在被雨水打湿的沥青路面上投下洋红色的光，后轮扬起一层薄薄的水雾。驾驶者只是有色车窗后的一个剪影。前景中，水洼里清晰地倒映着洋红色的店铺招牌、青色的竖向广告牌和一盏黄色的出租车顶灯，路面上画着车道箭头，右下角附近有一个被压扁的汽水罐。中景里，第二辆对手车——一辆哑光黑色、拖着红色尾灯光痕的汽车——在右侧追平，棕榈树和被棕榈树影覆盖的人行道飞速掠过。种满棕榈树的中央隔离带、一座人行天桥，以及一片由棕榈树和玻璃幕墙公寓楼组成的楼群向港口方向延伸远去。背景中，一片网格状排列的摩天大楼和远处的一座摩天轮在潮湿的靛蓝色夜空下发着光，空中有一层薄薄的海雾。一个井盖里正冒出蒸汽。光线是混合的城市夜景光：上方是冷色的汞灯路灯，画面左侧的店面射出饱和的霓虹光，坚硬的高光沿着湿滑的路面朝镜头方向跳跃，天桥下是深重的阴影，没有额外的正面补光。以约 35 毫米焦距的电影感引擎内镜头拍摄，路灯带有轻微的运动模糊，倒影清晰锐利，照片级写实的 PBR 材质，夜晚的类洛圣都林荫大道。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The image is a horizontal, photoreal open-world in-game screenshot in the visual style of Grand Theft Auto, UI-free, of a night street race on a wet downtown boulevard. A low wide sports coupe in metallic midnight purple occupies the left-center of the frame, three-quarter rear view, neon underglow painting magenta on rain-slick asphalt as rear tires kick a thin spray. The driver is a silhouette behind tinted glass. In the foreground, puddles hold sharp reflections of magenta shop signs, cyan vertical billboards, and a yellow taxi light, with painted lane arrows and a crushed soda can near the lower right. In the midground, a second rival car, matte black with a red taillight streak, pulls even on the right as palm trees and palm-shadowed sidewalks flash by. Palm-lined medians, a pedestrian overpass, and a cluster of palm-and-glass condo towers recede toward a harbor. In the background, a grid of skyscrapers and a distant Ferris wheel glow under a humid indigo sky with a thin marine layer. Steam vents from a manhole. The lighting is mixed city night: cool mercury street lamps from above, saturated neon from shopfronts at camera left, and hard speculars skipping off the wet road toward the camera, with deep shadows under the overpass and no extra frontal fill. Shot as a cinematic in-engine camera around 35 mm, slight motion blur on the streetlights, crisp reflections, photoreal PBR materials, Los Santos-like boulevard at night.

#### t2i_003 / t2i_009 · 桂林漓江 (`guilin_li_river`, pair p03)

- 参数与来源：seed=31003；`r3_t2i_003.jpg` (4K, 115.0s / 115.05s)；亦作 `r3_edit_29` `<Picture 2>` 与 `r5cn_medit_22` `<Picture 1>`

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > 这张图像是一幅横向的、照片级写实的风景照片，拍摄的是桂林漓江在午前时分的景象，视线顺着江流望向两岸陡峭的喀斯特石峰之间。一艘浅色竹筏带着收起的稻草篷，漂在画面左下三分之一处，船夫穿着石板色外套站在船尾，手持长篙，竹筏的倒影碎成碧绿玻璃般的涟漪。前景中，碧玉色的江水含着淡淡的泥沙云，靠近底边漂着几片荷叶，右下角有一块风化的石灰岩巨石，北面长着青苔。中景里，江流在两座悬崖之间转弯，灰白色的石壁呈竖向凹槽，斑驳着深色植被，右岸竹林间藏着一座白墙黛瓦的小小渔村。背景中，一排排后退的喀斯特峰从橄榄色淡成乳蓝色，峰顶被一条柔和的季风薄雾切断，一轮苍白的日盘正好停在画面上方中央的鞍部之上。一只白鹭横过中景。光线是来自右上方的潮湿日光，高而薄的阴云遮住太阳，使山峰左侧面投下修长而清凉的阴影，右侧面有更亮的边缘，江面泛着银色光泽；大气和远景薄雾承担着纵深。使用全画幅相机和 70 毫米镜头、f/8 光圈拍摄，色彩浓郁而自然，风景摄影语言，除了那位小小的船夫外没有其他人。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The image is a horizontal, photorealistic landscape photograph of the Li River at Guilin at mid-morning, looking downstream between sheer karst towers. A pale bamboo raft with a folded straw awning drifts in the lower-left third, a boatman in a slate jacket standing aft with a long pole, the raft's reflection breaking into green-glass ripples. In the foreground, jade water holds clouds of pale silt and a few floating lotus pads near the bottom edge, with a weathered limestone boulder mossed on its north face at the lower right. In the midground, the river bends between two cliffs whose grey-white stone is vertically fluted and patched with dark vegetation, a tiny fishing village of white walls and dark tile roofs tucked on the right bank among bamboo. In the background, receding rows of karst peaks fade from olive to milk-blue, their tops cut by a soft band of monsoon haze, while a pale sun disk sits just above a saddle at the upper center. A white egret crosses the middle distance. The lighting is humid daylight from the upper right, a high thin overcast veiling the sun so shadows are long and cool on the left faces of the peaks, with brighter rims on the right faces and a silver sheen on the water; atmosphere and distance haze carry the depth. Shot on a full-frame camera with a 70 mm lens at f/8, rich but natural color, landscape-photography language, no people except the small boatman.

#### t2i_005 / t2i_011 · 大学图书馆 (`campus_library`, pair p05)

- 参数与来源：seed=31005；`r3_t2i_005.jpg` (4K, 117.3s / 117.25s)；亦作 `r3_edit_29` `<Picture 1>` 与 `r3_edit_14` 源图

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > 这张图像是一幅竖向的、照片级写实的时尚杂志风格照片，拍摄的是一位 18 岁的成年年轻中国女性，她坐在大学图书馆的窗边，画面以半身构图呈现，从头顶到腰部，因此她的脸清晰可见，并在画面中占据较大比例。她位于画面中央，身体以四分之三角度朝向镜头，左手按着一本摊开在橡木书桌上的精装书，右手把一缕散落的黑色长直发从脸颊边拨开，手指放松、纤细且彼此分明，指甲修剪得短而整齐。她有着年轻清新的面容、精致的五官、明亮清澈的眼睛、光滑白皙清透有光泽的皮肤、淡淡的自然妆容和柔和的粉色唇色，双耳各戴一枚小小的银色耳钉，神情平静而专注，仿佛刚刚从书页上抬起头来。她穿着一件奶油色的麻花针织开衫，里面是一件淡蓝色的有领衬衫，戴着一条细细的金色项链，旁边的椅子上放着一只海军蓝帆布托特包，包里露出一本书的书脊。前景中，橡木书桌上有一杯盛在瓷杯里的茶、一支木质铅笔，以及一道横跨书页的窗光。中景里，摆满布面精装书的高大木质书架在右侧向远处延伸。背景中，透过高大的分格窗，可以看到校园草坪和一座红砖钟楼，天空是明亮的阴天。光线是来自画面左侧的柔和北窗光，温和地塑造她的脸部，靠窗一侧的脸颊更亮，另一侧是安静的阴影，书桌带来轻微的反射补光，让眼睛保持清澈。使用全画幅相机和 85 毫米镜头、f/2.2 光圈拍摄，浅景深，焦点清晰地落在她的眼睛上，雅致的校园时尚大片，得体的日常穿搭。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The image is a vertical, photorealistic fashion-editorial photograph of an 18-year-old adult young Chinese woman seated at a university library window, shown half-body from the crown of her head to the waist so her face is clearly visible and large in the frame. She occupies the center, turned three-quarters toward the camera, her left hand holding a hardcover book open on the oak desk and her right hand lifting a loose strand of long straight black hair away from her cheek, fingers relaxed, slender and clearly separated with neat short nails. She has a youthful fresh face, delicate features, bright clear eyes, smooth fair clear luminous skin, light natural makeup and a soft pink lip tint, a small silver stud in each ear, and a calm attentive expression as if she has just looked up from the page. She wears a cream cable-knit cardigan over a pale blue collared shirt, a thin gold chain, and a navy canvas tote with a book spine peeking out on the chair beside her. In the foreground, the oak desk shows a porcelain cup of tea, a wooden pencil, and a strip of window light across the book pages. In the midground, tall wood shelves of clothbound volumes recede on the right. In the background, through tall divided-light windows, a campus lawn and a brick clock tower sit under a bright overcast sky. The lighting is soft north window light from camera left, gently modeling her face with a brighter cheek on the window side and a quiet shadow on the far side, plus a mild bounce from the desk so the eyes stay clear. Shot on a full-frame camera with an 85 mm lens at f/2.2, shallow depth of field, crisp focus on her eyes, tasteful campus editorial, modest everyday outfit.

#### t2i_006 / t2i_012 · 羽毛球腾空 (`badminton_jump`, pair p06)

- 参数与来源：seed=31006；`r3_t2i_006.jpg` (2K, 20.4s / 20.36s) / `r5cn_t2i_012.jpg` (4K, 117.35s；注：中文 4K 版把羽毛球生成了圆球)；`r3_t2i_006` 作 `r3_edit_30` `<Picture 1>`

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > 这张图像是一幅竖向的、照片级写实的运动时尚杂志风格照片，拍摄的是一位 18 岁的成年年轻韩国女性，在傍晚的大学室外羽毛球场上被捕捉到全身起跳的瞬间。她占据画面中央，从头到鞋入画，身体向上舒展，双脚离开淡绿色场地，右臂完全伸过头顶，挥着一支碳素球拍击向右上方的白色羽毛球，左臂向后保持平衡，手掌张开，手指放松且清晰可见。她有着年轻清新的面容、精致的五官、明亮清澈的眼睛、光滑白皙清透有光泽的皮肤、淡淡的自然妆容和柔和的粉色唇色，头发扎成高双马尾，白色发带向后飞起，她抬头看向羽毛球，脸上是专注、微张着嘴的发力神情。她穿着白色短袖运动 Polo 衫，领口有细细的海军蓝条纹，海军蓝百褶运动裙长度得体，白色及踝袜和薄荷色鞋底的室内球场鞋。前景中，场地的白色边界线和一道淡淡的鞋印靠近底边。中景里，绿色场地和一张低网横切画面，左侧长凳上放着另一只球拍包。背景中，铁丝网围栏、一排银杏树和一座红砖体育馆在晴朗天空下向远处退去。光线是来自右上方的温暖夕阳，投下长长的场地阴影，并在双马尾和拍框上勾出明亮的轮廓光，开阔天空的反射足以让她的脸清晰可读。使用全画幅相机和 70 毫米镜头、1/1000 秒、f/4 光圈拍摄，动作被冻结，得体的大学校园运动照片，运动穿搭端庄。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The image is a vertical, photorealistic sports-editorial photograph of an 18-year-old adult young Korean woman captured full-body in mid-jump on an outdoor university badminton court at late afternoon. She occupies the center of the frame from hair to shoes, body stretched upward, both feet off the pale green court, her right arm fully extended overhead swinging a carbon racket toward a white shuttle in the upper right, her left arm back for balance with the hand open, fingers relaxed and clearly visible. She has a youthful fresh face, delicate features, bright clear eyes, smooth fair clear luminous skin, light natural makeup and a soft pink lip tint, her hair in high twin tails tied with white ribbons that fly backward, a focused open-mouthed effort on her face as she looks up at the shuttle. She wears a white short-sleeve athletic polo with a small navy collar stripe, navy pleated sports skirt at modest length, white ankle socks and indoor court shoes with mint soles. In the foreground, the court's white boundary line and a faint shoe scuff sit near the bottom edge. In the midground, the green court and a low net cut the frame, a second racket bag on a bench at the left. In the background, a chain-link fence, a row of ginkgo trees, and a brick gymnasium recede under a clear sky. The lighting is warm late-day sun from the upper right, throwing a long court shadow and a bright rim along her twin tails and the racket edge, with enough open-sky bounce to keep her face readable. Shot on a full-frame camera with a 70 mm lens at 1/1000 s, f/4, frozen motion, tasteful collegiate sports photo, modest athletic outfit.

#### t2i_017 / t2i_018 · 张家界日出云海 (`zhangjiajie`, pair p09)

- 参数与来源：seed=31017；`r5cn_t2i_018.jpg` (4K, 114.92s)；`r3_t2i_017` 为 `r3_edit_15` 换光源图

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > 这张图像是一幅横向的、照片级写实的风景照片，拍摄的是张家界石英砂岩峰林在日出时从云海中升起的景象。数百根直立的石柱占据画面中部和右侧，柱顶像白色水汽里的深色岛屿。左侧一根石柱上有一座小小的观景台，两个成年人的身影作为比例标注。云海在谷地里平滑，在石柱之间倾泻处被撕开。一轮鲑红色的太阳刚停在远处山脊上方。每一座峰顶都攀着松树。前景中，近处石柱带凹槽的岩壁和一棵被风吹弯的松。中景里，云海、成簇的石柱和那座小小的观景台。背景中，更远的山脉淡成蓝色和日出的天空。光线是来自右侧的日出，东侧面有温暖的轮廓，西侧面是冷蓝色阴影，薄雾承担纵深。使用全画幅相机和 70 毫米镜头、f/8 光圈拍摄，风景摄影语言，没有戏剧化的面孔。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The image is a horizontal, photorealistic landscape photograph of the quartz-sandstone pillars of Zhangjiajie rising from a sea of cloud at sunrise. Hundreds of vertical pillars occupy the middle and right, their tops like dark islands in white vapor. A tiny viewing platform with two adult figures is a scale note on a left-hand pillar. The cloud sea is smooth in the valleys and torn where it pours between columns. A salmon sun sits just above a distant ridge. Pine trees cling to every summit. In the foreground, a near pillar's fluted stone and a wind-bent pine. In the midground, the cloud sea, clustered pillars, and the tiny platform. In the background, further ranges fading to blue and the sunrise sky. The lighting is sunrise from the right, warm rims on east faces, cool blue shade on west faces, haze carrying depth. Shot on a full-frame camera with a 70 mm lens at f/8, landscape-photography language, no dramatized faces.

#### t2i_019 / t2i_020 · 西藏高原湖泊 (`tibet_lake`, pair p10)

- 参数与来源：seed=31019；`r3_t2i_020.jpg` (4K, 113.3s / 113.29s)；作 `r3_edit_22` 源图

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > 这张图像是一幅方形的、照片级写实的风景照片，拍摄的是清晨一座高海拔的西藏湖泊，经幡和雪峰同在画面中。绿松石色的湖水占据下半幅，静得能托住倒置的山影。左前景一座石堆玛尼堆上拉着一列被风褪色的经幡，颜色被风吹得发旧。右岸有一座小小的石屋和一群远得像小点的牦牛。远处的山脊是锋利的白色。一轮细月仍留在上方的蓝里。前景中，卵石、玛尼堆，以及落在浅草上的经幡影子。中景里，湖泊、石屋、牦牛和沿岸一条冰带。背景中，雪峰和澄澈的高海拔天空。光线是来自右侧的低位晨阳，经幡影子很长，海拔反差强烈，空气清冽。使用全画幅相机和 35 毫米镜头、f/11 光圈拍摄，自然的色彩，安静的朝圣气氛。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The image is a square, photorealistic landscape photograph of a high Tibetan lake with prayer flags and snow peaks at early morning. Turquoise water occupies the lower half, still enough to hold inverted mountains. A line of faded prayer flags on a stone cairn sits in the left foreground, colors muted by wind. A small stone hut and a herd of yaks as distant dots rest on the right shore. The far range is sharp white. A thin moon remains in the upper blue. In the foreground, pebbles, the cairn, and flag shadows on pale grass. In the midground, the lake, the hut, yaks, and a ribbon of ice along the shore. In the background, the snow peaks and a clear high-altitude sky. The lighting is low morning sun from the right, long flag shadows, intense altitude contrast, crisp air. Shot on a full-frame camera with a 35 mm lens at f/11, natural color, quiet pilgrimage mood.

#### t2i_021 / t2i_022 · 哥特教堂丁达尔光束 (`cathedral_tyndall`, pair p11)

- 参数与来源：seed=31021；`r5cn_t2i_022.jpg` (4K, 114.64s)

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > 这张图像是一幅竖向的、照片级写实的建筑照片，真正的主体是光：彩色阳光的丁达尔（Tyndall）光束穿过哥特式大教堂中殿垂落。左侧三扇高窗投下分明的体积光束——金、玫瑰和一道细绿——打在石地板上，变成拉长的菱形光斑。灰尘让光束显得结实。一排排长椅退入阴影。远处一张长椅上坐着一个穿深色外套的成年人，只是小小的剪影。拱顶肋架接住微弱的反射。没有正面补光；窗户是唯一的主光。前景中，长椅端部、一本落下的赞美诗册，以及最亮的那块地板光斑。中景里，三道光束、中殿柱子和那个坐着的剪影。背景中，幽暗的后殿和一盏未点亮的黄铜吊灯。光线纯粹是左侧彩窗透进的太阳，反差高，彩色的体积，深重的阴影。竖向 35 毫米、f/8，建筑光线摄影，虔敬而安静。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The image is a vertical, photorealistic architectural photograph whose subject is light of Tyndall beams of colored sun dropping through a Gothic cathedral nave. Three tall windows on the left throw distinct volumetric beams — gold, rose, and a thin green — that strike the stone floor as elongated lozenges. Dust makes the beams solid. Pews recede into shade. A single adult in a dark coat sits in a far pew as a small silhouette. The vault ribs catch a weak bounce. No frontal fill; the windows are the only key. In the foreground, a pew end, a fallen hymn book, and the brightest floor lozenge. In the midground, the three beams, the nave columns, the seated silhouette. In the background, the dark apse and a hanging brass lamp unlit. The lighting is purely the sun through stained glass from the left, high contrast, colored volumes, deep shade. Vertical 35 mm, f/8, architectural-light photography, reverent quiet.

#### t2i_027 / t2i_028 · 东京冬日街拍 (`tokyo_street`, pair p14)

- 参数与来源：seed=31027；`r3_t2i_027.jpg` (2K, 19.8s / 19.77s) vs `r3_t2i_028.jpg` (4K, 114.9s / 114.87s) vs `r5cn_t2i_027` (`cmp_r5cn_t2i_027.jpg`, 19.9s / 19.88s)；`r3_t2i_027` 亦作 `r3_edit_30` `<Picture 2>`

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > 这张图像是一幅竖向的、照片级写实的时尚杂志风格照片，拍摄的是一位 18 岁的成年年轻日本女性，半身从头到腰，因此她的脸清晰可见。她位于一条狭窄的东京小巷中央，以四分之三角度朝向镜头，停住脚步，仿佛刚刚注意到摄影师。她有着年轻清新的面容、精致的五官、明亮清澈的眼睛、光滑白皙清透有光泽的皮肤、淡淡的自然妆容和柔和的粉色唇色。头发是带整齐刘海的光泽黑色波波头。她穿着驼色羊毛大衣，里面是奶油色针织毛衣，系铁锈色格纹围巾，背着小小的皮革双肩包。右手握着一杯纸茶杯，手指放松、彼此分明地围着杯子，左手在领口整理围巾。前景中，潮湿的铺路石、一台自动售货机的边缘，以及杯口升起的蒸汽。中景里，店铺暖帘、一辆自行车，以及贴着小小画廊海报的砖墙。背景中，一条更宽的大街、冬天的树木和苍白的阴天。光线是明亮的阴天，均匀而温和地落在她的脸上，路面带来更冷的反射。使用全画幅相机和 50 毫米镜头、f/2.8 光圈拍摄，街头快拍风格的时尚大片，得体的冬日穿搭。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The image is a vertical, photorealistic fashion-editorial photograph of an 18-year-old adult young Japanese woman, shown half-body from head to waist so her face is clearly visible. She occupies the center of a narrow Tokyo side street, turned three-quarters toward the camera, pausing as if she has just noticed the photographer. She has a youthful fresh face, delicate features, bright clear eyes, smooth fair clear luminous skin, light natural makeup and a soft pink lip tint. Her hair is a glossy black bob with neat bangs. She wears a camel wool coat over a cream knit sweater, a rust plaid scarf, and a small leather backpack. Her right hand holds a paper cup of tea, fingers relaxed and clearly separated around the cup, her left hand adjusting the scarf at her collar. In the foreground, wet paving stones, a vending machine edge, and steam from the cup. In the midground, shop noren curtains, a bicycle, and a brick wall with a small gallery poster. In the background, a taller avenue, winter trees, and a pale overcast sky. The lighting is bright overcast, even and kind on her face, with a cooler bounce from the pavement. Shot on a full-frame camera with a 50 mm lens at f/2.8, street-snap editorial, modest winter outfit.

#### t2i_029 / t2i_030 · 上海外滩蓝调 (`shanghai_bund`, pair p15)

- 参数与来源：seed=31029；`r3_t2i_029.jpg` (2K, 19.8s / 19.82s) vs `r3_t2i_030.jpg` (4K, 114.8s / 114.80s)；`r3_t2i_029` 亦作 `r5cn_medit_18` `<Picture 2>`

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > 这张图像是一幅横向的、照片级写实的时尚杂志风格照片，拍摄的是一位 18 岁的成年年轻中国女性，全身走在蓝调时刻的外滩栏杆旁。她沿河岸栏杆朝画面左侧走，回首看向镜头，带着浅浅的微笑，重心落在后脚。她有着年轻清新的面容、精致的五官、明亮清澈的眼睛、光滑白皙清透有光泽的皮肤、淡淡的自然妆容和柔和的粉色唇色。头发是黑色长直发，扎成低马尾，系着丝带。她穿着灰色长款西装大衣、白衬衫、深色长裤和整洁的踝靴。左手搭在钢栏杆上，手指放松且清晰可见，右手插在大衣口袋里。前景中，栏杆、石砌步道和一片落下的悬铃木叶。中景里，她的全身、几个其他成年行人，以及作为深色宽带的江面。背景中，被金色灯光点亮的类浦东塔楼天际线和深蓝色的蓝调时刻天空。光线是蓝调时刻加上对岸的城市辉光，头发上有柔和的轮廓光，开阔天空让脸清晰可读。使用全画幅相机和 35 毫米镜头、f/2 光圈拍摄，夜城时尚大片，得体的大衣与长裤穿搭。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The image is a horizontal, photorealistic fashion-editorial photograph of an 18-year-old adult young Chinese woman, shown full-body walking along the Bund railing at blue hour. She walks toward the left of the frame along the riverside rail, looking back over her shoulder toward the camera with a small smile, weight on her back foot. She has a youthful fresh face, delicate features, bright clear eyes, smooth fair clear luminous skin, light natural makeup and a soft pink lip tint. Her hair is long straight black hair in a low ponytail with a silk ribbon. She wears a long grey tailored coat, a white shirt, dark trousers, and neat ankle boots. Her left hand rests on the steel rail, fingers relaxed and clearly visible, her right hand in the coat pocket. In the foreground, the rail, the stone promenade, and a fallen plane-tree leaf. In the midground, her full figure, a few other adult walkers, and the river as a dark band. In the background, the Pudong-like tower skyline lit in gold and the deep blue hour sky. The lighting is blue hour plus city glow from the far bank, a soft rim on her hair, face readable from open sky. Shot on a full-frame camera with a 35 mm lens at f/2, night-city editorial, modest coat-and-trousers outfit.

#### t2i_090 · 江南园林汉服 (`hanfu_garden`)

- 参数与来源：seed=31090，4K (4736×3552)；`cmp_r5cn_t2i_090.jpg`（EN 115.0s 持团扇 vs CN 115.1s 持书卷）

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > 这张图像是一幅横向的、照片级写实的时尚杂志风格照片，拍摄的是一位 18 岁的成年年轻中国女性，以全身构图站在一座江南园林的石径上，从头到脚入画。她站在画面中央略偏左处，身体转成四分之三角度，低头望着锦鲤池，仿佛在倾听水面。她有着年轻清新的面容、精致的五官、明亮清澈的眼睛、光滑白皙清透有光泽的皮肤、淡淡的自然妆容和柔和的粉色唇色。她的一头长长的黑发梳成半挽发髻，别着一支玉簪，几缕散发垂落。她穿着一件淡薄荷色宽袖汉服，白色内领，衣摆绣着竹子，层次分明、得体端庄。右手轻轻掀起袖口边缘，手指修长而放松，左手在身侧握着一把合上的圆形绢扇。前景中，是长着青苔的石块、落下的山茶花瓣，以及池岸。中景里，是她的全身、一座曲折石桥，以及一株开花的玉兰。背景中，是白墙、一座月亮门，以及柔和天空下的柳树。光线是阴天的园林光，落在石头上偏冷，落在薄荷色丝绸上稍暖一些。使用全画幅相机和 35 毫米镜头、f/4 光圈拍摄，雅致的传统服饰时尚大片。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The image is a horizontal, photorealistic fashion-editorial photograph of an 18-year-old adult young Chinese woman, shown full-body standing on a stone path in a Jiangnan garden. She stands slightly left of center, turned three-quarters, looking down at a koi pond as if listening to the water. She has a youthful fresh face, delicate features, bright clear eyes, smooth fair clear luminous skin, light natural makeup and a soft pink lip tint. Her hair is long black hair in a half-up bun with a jade hairpin and a few loose strands. She wears a pale mint hanfu with wide sleeves, a white inner collar, and embroidered bamboo at the hem, modest and layered. Her right hand lifts a sleeve edge, fingers long and relaxed, her left hand holding a round silk fan closed at her side. In the foreground, mossy stones, fallen camellia petals, and the pond edge. In the midground, her full figure, a zigzag bridge, and a flowering magnolia. In the background, white walls, a moon gate, and willows under a soft sky. The lighting is overcast garden light, cool on stone, a little warmer on the mint silk. Shot on a full-frame camera with a 35 mm lens at f/4, tasteful traditional-fashion editorial.

### 单图与双参考图编辑样本 (`s06_single_edit`)

#### edit_22 · 西藏湖泊经幡换木船（石堆残留「钉子户」）

- 参数与来源：seed=32022，4K (4096×4096)，edit_type=`add_remove_object`，源图 `r3_t2i_020`；同类 4K 4096×4096 编辑均值 168.77s

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > <Picture 1> 中的西藏湖泊、经幡、玛尼堆、石屋、牦牛和雪峰是 <Subject 1>。<Picture 1> 中左前景的经幡和玛尼堆是 <Subject 2>。<Picture 1> 中的湖泊、石屋、牦牛和雪峰是 <Subject 3>。<Subject 3> 完全保留。<Subject 1> 部分保留。<Subject 2> 不出现在目标图像中：经幡和玛尼堆被移除。近岸下方中央添上一艘被拉上岸的小小木制划艇，空着，带着一副船桨，倒影落在绿松石色的水里。目标图像是一幅方形的、照片级写实的风景照片，同一座湖没有经幡，小船作为一件新的安静物件，同样的清晨光线，35 毫米。构图与镜头与源图一致，材质真实可信，整幅画面保持同样克制雅致的基调：绿松石色湖水仍占下半幅，静得能倒映山峰，右岸小石屋和远处如点的牦牛群仍在，远山是锋利的白色，上方蓝天里仍有一弯细月，前景中卵石与浅草上不再有旗影，中景里有湖、石屋、牦牛和沿岸一条冰带，背景中是雪峰与清澈高空，右侧低位晨光、强烈的高原反差、清冽空气，使用全画幅相机和 35 毫米镜头、f/11 光圈拍摄，自然色彩，安静的朝圣气氛，小划艇的木纹和桨叶清晰，接触阴影落在浅滩卵石上，方形取景。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The Tibetan lake, prayer flags, cairn, stone hut, yaks and snow peaks in <Picture 1> are <Subject 1>. The prayer flags and cairn in the left foreground in <Picture 1> are <Subject 2>. The lake, hut, yaks and peaks in <Picture 1> are <Subject 3>. <Subject 3> is fully preserved. <Subject 1> is partially preserved. <Subject 2> is not preserved: the flags and cairn are removed. A small wooden rowboat is added pulled up on the near shore at the lower center, empty, with a pair of oars, its reflection in the turquoise water. The target image is a square, photorealistic landscape photograph of the same lake without flags, with the boat as a new quiet object, same early-morning light, 35 mm. Additional instruction: match the source framing and lens, keep materials believable, and describe the whole target image with the same modest tasteful editorial tone. Additional instruction: match the source framing and lens, keep materials believable, and describe the whole target image with the same modest tasteful editorial tone.

#### edit_29 · 图书馆女生站上漓江竹筏

- 参数与来源：seed=32029，4K (3072×5472)，edit_type=`multi_ref`，源图 `<Picture 1> r3_t2i_005` + `<Picture 2> r3_t2i_003`；同类 4K 3072×5472 编辑均值 229.1s

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > <Picture 1> 中留着黑色长直发、身穿奶油色开衫和淡蓝色衬衫、拿着书、图书馆里神情平静的 18 岁成年年轻中国女性是 <Subject 1>。<Picture 2> 中带有碧玉色江水、竹筏、带凹槽石峰和渔村的漓江喀斯特风景是 <Subject 2>。<Picture 1> 中的图书馆室内是 <Subject 3>。<Subject 1> 在身份、年轻清新的面容、头发、神情、半身取景和得体穿搭上完全保留；她被从图书馆中取出，放入风景里。她的皮肤保持与 <Picture 1> 中相同的柔和、光滑、自然的观感，没有额外的锐化、颗粒或纹理。<Subject 2> 作为环境完全保留，被裁切为江面与山峰的竖向视野。<Subject 3> 不出现在目标图像中。目标图像是一幅竖向的、照片级写实的时尚旅行照片，来自 <Picture 1> 的同一位 18 岁的成年年轻女性站在 <Picture 2> 的竹筏上，仍然握着书，喀斯特山峰在她身后，潮湿的午前光线来自右上方，85 毫米，得体的时尚杂志风格，双手放松地搭在书上。她半身从头到腰入画，身体以四分之三角度朝向镜头，奶油色麻花针织开衫罩着淡蓝色有领衬衫，细金项链，银色小耳钉，黑色长直发顺直垂下，神情仍平静而专注；浅色竹筏带着收起的稻草篷漂在碧玉色江上，江水碎成玻璃涟漪，右岸竹林间白墙黛瓦的小小渔村，远峰从橄榄色淡成乳蓝，季风薄雾切断峰顶，一只白鹭可在中景掠过。光线来自右上方的潮湿日光，高而薄的阴云，山峰左侧面清凉长影、右侧面更亮的边缘，江面银色光泽，她脚下竹筏木板有自然的接触阴影，人物与风景的光照方向和色温一致，没有额外的正面补光，浅景深焦点在眼睛上，雅致的旅行时尚大片，竖向构图。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The 18-year-old adult young Chinese woman with long straight black hair, cream cardigan, pale blue shirt, book and calm library pose in <Picture 1> is <Subject 1>. The Li River karst landscape with jade water, bamboo raft, fluted towers and fishing village in <Picture 2> is <Subject 2>. The library interior of <Picture 1> is <Subject 3>. <Subject 1> is fully preserved in identity, youthful fresh face, hair, expression, half-body framing and modest outfit; she is lifted from the library and placed into the landscape. Her skin keeps the same soft, smooth natural look as in <Picture 1>, with no extra sharpening, grain or texture. <Subject 2> is fully preserved as the environment, cropped to a vertical view of the river and peaks. <Subject 3> is not preserved. The target image is a vertical, photorealistic fashion-travel photograph of the same 18-year-old adult young woman from <Picture 1> standing on the bamboo raft of <Picture 2>, still holding the book, the karst peaks behind her, humid mid-morning light from the upper right, 85 mm, modest editorial, her hands relaxed on the book.

#### edit_30 · 羽毛球腾空扣杀换东京冬装大衣围巾

- 参数与来源：seed=32030，2K (1536×2720)，edit_type=`multi_ref`，源图 `<Picture 1> r3_t2i_006` + `<Picture 2> r3_t2i_027`；同类 2K 1536×2720 编辑均值 78.66s

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > <Picture 1> 中留着高双马尾、身穿白色运动 Polo 衫和海军蓝运动裙、在羽毛球场上全身起跳的 18 岁成年年轻韩国女性是 <Subject 1>。<Picture 2> 中留着光泽黑色波波头、身穿驼色大衣、奶油色毛衣和铁锈色围巾、站在东京街巷里的 18 岁成年年轻日本女性是 <Subject 2>。<Picture 2> 中的驼色大衣、奶油色毛衣、铁锈色围巾和背包是 <Subject 3>。<Picture 1> 中的羽毛球场是 <Subject 4>。<Subject 1> 部分保留；她的身份、年轻清新的面容、双马尾、起跳姿势、球拍和身体姿态保持不变，而穿搭改变。她的皮肤保持与 <Picture 1> 中相同的柔和、光滑、自然的观感，没有额外的锐化、颗粒或纹理。<Subject 3> 被转移到 <Subject 1> 身上：她如今在起跳中穿着 <Picture 2> 的驼色大衣、奶油色毛衣和铁锈色围巾，这是一次略显不太可能但清晰明确的服装替换，衣着得体、遮盖充分。<Subject 2> 本人不出现在目标图像中。<Subject 4> 完全保留。目标图像是一幅竖向的、照片级写实的照片，来自 <Picture 1> 的那位 18 岁的成年年轻韩国女性仍在场地上起跳，如今穿着来自 <Picture 2> 的冬季街头穿搭，同样的傍晚阳光，70 毫米凝固瞬间，雅致得体、克制而不暧昧。她仍占据画面中央，从头到鞋入画，身体向上舒展，双脚离开淡绿色场地，右臂完全伸过头顶挥着碳素球拍，左臂向后保持平衡，手掌张开、手指放松可见，高双马尾白色发带向后飞起，抬头看向右上方，脸上是专注、微张着嘴的发力神情；身上不再是白色 Polo 与海军蓝运动裙，而是驼色羊毛大衣罩着奶油色针织毛衣，铁锈色格纹围巾在跳起时扬起，小小的皮革双肩包仍可在肩上，白色及踝袜和薄荷底室内球场鞋可保留以便动作可读；前景中有场地白线和淡淡鞋印，中景里是绿色场地、低网和左侧长凳上的球拍包，背景中是铁丝网围栏、银杏树和红砖体育馆。光线是来自右上方的温暖夕阳，投下长长的场地阴影，并在双马尾、围巾边和拍框上勾出明亮轮廓光，开阔天空让脸清晰可读，使用全画幅相机和 70 毫米镜头、1/1000 秒、f/4 光圈拍摄，动作被冻结，得体的大学校园运动瞬间与冬季街头大衣的并置清晰可读，覆盖充分、姿态是运动而非摆拍。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The 18-year-old adult young Korean woman with high twin tails, white athletic polo and navy sports skirt, full-body jump on the badminton court in <Picture 1> is <Subject 1>. The 18-year-old adult young Japanese woman with a glossy black bob, camel coat, cream sweater and rust scarf on the Tokyo street in <Picture 2> is <Subject 2>. The camel coat, cream sweater, rust scarf and backpack of <Picture 2> are <Subject 3>. The badminton court of <Picture 1> is <Subject 4>. <Subject 1> is partially preserved; her identity, youthful fresh face, twin tails, jump pose, racket and body stance remain while her outfit changes. Her skin keeps the same soft, smooth natural look as in <Picture 1>, with no extra sharpening, grain or texture. <Subject 3> is transferred onto <Subject 1>: she now wears the camel coat, cream sweater and rust scarf of <Picture 2> during the jump, a slightly unlikely but clear outfit swap, modest coverage. <Subject 2> herself is not in the target. <Subject 4> is fully preserved. The target image is a vertical, photorealistic photograph of the Korean 18-year-old adult young woman from <Picture 1> still jumping on the court, now dressed in the winter street outfit from <Picture 2>, same late-day sun, 70 mm freeze, tasteful and non-sexual.

#### edit_03 · 首尔砖墙女生换装（`edits_swap_outfit_03_07.jpg` #1）

- 参数与来源：seed=32003，2K (2368×1760)，源图 `r3_t2i_089`，拼图实测耗时 65.3s

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > <Picture 1> 中倚靠砖墙、留着齐肩深色头发、偏分、别着细发夹、身穿象牙色衬衫、海军蓝针织背心和炭灰色裤子、双手握着胶片相机、有着年轻清新的面容、精致的五官、明亮清澈的眼睛的 18 岁成年年轻韩国女性是 <Subject 1>。<Picture 1> 中她的象牙色衬衫、海军蓝背心、炭灰色裤子和白色运动鞋是 <Subject 2>。<Picture 1> 中圣水洞风格的砖巷、常春藤、咖啡馆人字招牌和踏板摩托车是 <Subject 3>。<Picture 1> 中她手里的胶片相机是 <Subject 4>。<Subject 1> 完全保留；她的身份、年轻清新的面容、发型、安静的微笑、倚墙的姿势，以及双手握相机的方式都保持不变。她的皮肤保持与 <Picture 1> 中相同的柔和、光滑、自然的观感，没有额外的锐化、颗粒或纹理。<Subject 2> 不出现在目标图像中，被一套得体穿搭取代：铁锈色灯芯绒夹克罩在白色短袖 T 恤外，一条及膝中长牛仔裙，以及棕色乐福鞋。<Subject 3> 完全保留。<Subject 4> 完全保留。目标图像是一幅横向的、照片级写实的时尚杂志风格照片，同一位 18 岁的成年年轻女性在同一条砖巷里，半身入画，一侧肩膀仍倚着砖墙，仍以安静的闭唇微笑看向镜头稍外侧，双手仍在腰际握着同一台胶片相机，手指放松地围着机身和镜头，如今穿着铁锈色灯芯绒夹克、白色 T 恤、及膝牛仔裙和棕色乐福鞋，前景仍是砖墙、窗沿和垂下的常春藤，中景仍有咖啡馆人字招牌和停着的踏板摩托车，背景仍是更多砖仓和一条明亮天空，同样来自白天空的开放阴影光线，砖墙作为温暖的反射，85 毫米的观感，雅致的街头快拍。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The 18-year-old adult young Korean woman with shoulder-length dark hair, a side part, thin hairpin, ivory shirt, navy vest and charcoal trousers, leaning on a brick wall with a film camera in <Picture 1>, is <Subject 1>. Her ivory shirt, navy vest, charcoal trousers and white sneakers in <Picture 1> are <Subject 2>. The Seongsu-like brick lane, ivy, cafe sign and scooter in <Picture 1> are <Subject 3>. The film camera in her hands in <Picture 1> is <Subject 4>. <Subject 1> is fully preserved; her identity, youthful fresh face, hairstyle, quiet smile, pose against the wall, and the way both hands hold the camera remain. Her skin keeps the same soft, smooth natural look as in <Picture 1>, with no extra sharpening, grain or texture. <Subject 2> is not preserved and is replaced by a modest rust corduroy jacket over a white tee, a midi denim skirt, and brown loafers. <Subject 3> is fully preserved. <Subject 4> is fully preserved. The target image is a horizontal, photorealistic fashion-editorial photograph of the same 18-year-old adult young woman in the same brick lane, same lean and camera, now in the rust jacket and denim skirt, same open-shade light, 85 mm look, tasteful street snap.

#### edit_04 · 漫展法师换日常卫衣（`edits_swap_outfit_03_07.jpg` #2）

- 参数与来源：seed=32004，2K (2048×2048)，源图 `r3_t2i_091`，拼图实测耗时 63.8s

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > <Picture 1> 中站在漫展入口、留着深棕色双马尾、扎着金色丝带、身穿原创法师服装（白色高领披肩、海军蓝束腰外衣和木制法杖）、有着年轻清新的面容、精致的五官、明亮清澈的眼睛的 18 岁成年年轻日本女性是 <Subject 1>。<Picture 1> 中的法师服装、披肩、束腰外衣、长度得体的裙子和法杖是 <Subject 2>。<Picture 1> 中的漫展大堂、玻璃门、横幅和模糊的成年参展者是 <Subject 3>。<Subject 1> 完全保留；她的身份、年轻清新的面容、双马尾、明亮的笑容、挥手的动作和站姿都保持不变。她的皮肤保持与 <Picture 1> 中相同的柔和、光滑、自然的观感，没有额外的锐化、颗粒或纹理。<Subject 2> 不出现在目标图像中，被一套得体的漫展观众日常穿搭取代：淡紫色连帽衫、牛仔裤、托特包和运动鞋，法杖消失。<Subject 3> 完全保留。目标图像是一幅方形的、照片级写实的时尚杂志风格照片，同一位 18 岁的成年年轻女性站在同一座大堂里，半身入画，仍面向镜头，带着明亮的展会笑容，左手仍做小小的挥手、手指放松且彼此分开，右手自然垂在身侧，如今穿着淡紫色连帽衫、牛仔裤和运动鞋，髋侧有托特包，法杖不再出现，身后仍是玻璃门、模糊的成年参展者和横幅，厅灯与门外明亮阴天的混合光同样照在脸上，50 毫米，雅致得体。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The 18-year-old adult young Japanese woman with dark brown twin tails, gold ribbons, and an original mage costume with a white capelet, navy tunic and wooden staff at a convention entrance in <Picture 1>, is <Subject 1>. The mage costume, capelet, tunic, modest skirt and staff in <Picture 1> are <Subject 2>. The convention lobby, glass doors, banner and blurred adult attendees in <Picture 1> are <Subject 3>. <Subject 1> is fully preserved; her identity, youthful fresh face, twin tails, bright smile, wave, and stance remain. Her skin keeps the same soft, smooth natural look as in <Picture 1>, with no extra sharpening, grain or texture. <Subject 2> is not preserved and is replaced by modest everyday convention-goer clothes: a lavender hoodie, jeans, a tote bag, and sneakers, the staff gone. <Subject 3> is fully preserved. The target image is a square, photorealistic fashion-editorial photograph of the same 18-year-old adult young woman in the same lobby, waving with the same hand, now in the hoodie and jeans, same bright lobby light, 50 mm, tasteful.

#### edit_05 · 羽毛球跳跃换珊瑚运动外套（`edits_swap_outfit_03_07.jpg` #3）

- 参数与来源：seed=32005，2K (1536×2720)，源图 `r3_t2i_006`，拼图实测耗时 69.9s

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > <Picture 1> 中在羽毛球场上起跳、留着白色发带高双马尾、身穿白色运动 Polo 衫、海军蓝运动裙和薄荷色鞋底球鞋、有着年轻清新的面容、精致的五官、明亮清澈的眼睛的 18 岁成年年轻韩国女性是 <Subject 1>。<Picture 1> 中的 Polo 衫、运动裙、袜子和球场鞋是 <Subject 2>。<Picture 1> 中的室外球场、球网、长凳、围栏、银杏树和体育馆是 <Subject 3>。<Picture 1> 中的球拍和羽毛球是 <Subject 4>。<Subject 1> 完全保留；她的身份、年轻清新的面容、双马尾、专注的神情、全身起跳姿势和双手位置都保持不变。她的皮肤保持与 <Picture 1> 中相同的柔和、光滑、自然的观感，没有额外的锐化、颗粒或纹理。<Subject 2> 不出现在目标图像中，被珊瑚红运动外套、长度得体的黑色跑步短裤和白色运动鞋取代。<Subject 3> 完全保留。<Subject 4> 完全保留。目标图像是一幅竖向的、照片级写实的运动时尚杂志风格照片，同一位 18 岁的成年年轻女性在同一片球场上同样起跳到半空，从头到鞋入画，身体向上舒展，双脚离开淡绿色场地，右臂完全伸过头顶挥着碳素球拍击向右上方的白色羽毛球，左臂向后保持平衡、手掌张开，白色发带向后飞起，脸上仍是专注、微张着嘴的发力神情，如今穿着珊瑚红运动外套、长度得体的黑色跑步短裤和白色运动鞋，身后仍是低网、左侧长凳、铁丝网围栏、一排银杏树和红砖体育馆，同样来自右上方的温暖夕阳投下长长的场地阴影，并在双马尾和拍框上勾出明亮的轮廓光，70 毫米冻结瞬间。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The 18-year-old adult young Korean woman with high twin tails, white ribbons, white athletic polo, navy sports skirt and mint-soled shoes, jumping on a badminton court in <Picture 1>, is <Subject 1>. The polo, sports skirt, socks and court shoes in <Picture 1> are <Subject 2>. The outdoor court, net, bench, fence, ginkgo trees and gymnasium in <Picture 1> are <Subject 3>. The racket and shuttle in <Picture 1> are <Subject 4>. <Subject 1> is fully preserved; her identity, youthful fresh face, twin tails, focused expression, full-body jump pose and hand positions remain. Her skin keeps the same soft, smooth natural look as in <Picture 1>, with no extra sharpening, grain or texture. <Subject 2> is not preserved and is replaced by a coral track jacket, black running shorts of modest length, and white trainers. <Subject 3> is fully preserved. <Subject 4> is fully preserved. The target image is a vertical, photorealistic sports-editorial photograph of the same 18-year-old adult young woman in the same mid-jump on the same court, now in the coral jacket and black shorts, same late-day sun, 70 mm freeze.

#### edit_06 · 东京街拍换深蓝大衣红围巾去背包（`edits_swap_outfit_03_07.jpg` #4）

- 参数与来源：seed=32006，2K (1536×2720)，源图 `r3_t2i_027`，拼图实测耗时 69.6s

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > <Picture 1> 中站在东京小巷里、留着带整齐刘海的光泽黑色波波头、身穿驼色羊毛大衣、奶油色针织毛衣和铁锈色格纹围巾、右手握着纸茶杯、有着年轻清新的面容、精致的五官、明亮清澈的眼睛的 18 岁成年年轻日本女性是 <Subject 1>。<Picture 1> 中的驼色大衣、奶油色毛衣、铁锈色围巾、双肩包和杯子是 <Subject 2>。<Picture 1> 中的窄巷、自动售货机、暖帘、自行车和冬树是 <Subject 3>。<Subject 1> 完全保留；她的身份、年轻清新的面容、波波头、停步的姿势，以及右手握杯的动作都保持不变。她的皮肤保持与 <Picture 1> 中相同的柔和、光滑、自然的观感，没有额外的锐化、颗粒或纹理。<Subject 2> 不出现在目标图像中，被海军蓝双排扣短大衣、红色针织围巾、长度得体的灰色针织连衣裙和同一只杯子取代。双肩包消失。<Subject 3> 完全保留。目标图像是一幅竖向的、照片级写实的街头快拍，同一位 18 岁的成年年轻女性在同一条街上，半身从头到腰，仍以四分之三角度朝向镜头，停住脚步，右手仍握着同一只纸茶杯，手指放松地围着杯身，如今穿着海军蓝双排扣短大衣、红色针织围巾和灰色针织连衣裙，皮革双肩包不再出现，前景仍是潮湿的铺路石、自动售货机边缘和杯口蒸汽，中景仍有店铺暖帘、自行车和砖墙，背景仍是更宽的大街、冬天的树木和苍白阴天，同样明亮均匀的阴天光线，路面带一点更冷的反射，50 毫米。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The 18-year-old adult young Japanese woman with a glossy black bob and bangs, camel coat, cream sweater and rust scarf, holding a paper cup on a Tokyo side street in <Picture 1>, is <Subject 1>. The camel coat, cream sweater, rust scarf, backpack and cup in <Picture 1> are <Subject 2>. The narrow street, vending machine, noren, bicycle and winter trees in <Picture 1> are <Subject 3>. <Subject 1> is fully preserved; her identity, youthful fresh face, bob, pause pose, and the right hand on the cup remain. Her skin keeps the same soft, smooth natural look as in <Picture 1>, with no extra sharpening, grain or texture. <Subject 2> is not preserved and is replaced by a navy peacoat, a red knit scarf, a grey knit dress of modest length, and the same cup. The backpack is gone. <Subject 3> is fully preserved. The target image is a vertical, photorealistic street-snap of the same 18-year-old adult young woman on the same street, same three-quarter turn, now in the navy peacoat and grey dress, same overcast light, 50 mm.

#### edit_07 · 樱花树下换粉色风衣（`edits_swap_outfit_03_07.jpg` #5）

- 参数与来源：seed=32007，4K (3072×5472)，源图 `r3_t2i_094`，拼图实测耗时 214.7s

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > <Picture 1> 中站在樱花下、留着黑色长直发、耳上别着粉色发夹、身穿奶油色有领校园针织衫、海军蓝开衫和帆布托特包、有着年轻清新的面容、精致的五官、明亮清澈的眼睛的 18 岁成年年轻日本女性是 <Subject 1>。<Picture 1> 中的奶油色针织衫、海军蓝开衫和托特包是 <Subject 2>。<Picture 1> 中的樱花隧道、花瓣、石灯笼、大学礼堂和天空是 <Subject 3>。<Subject 1> 完全保留；她的身份、年轻清新的面容、头发、欣喜的仰望神情，以及右手接住花瓣的动作都保持不变。她的皮肤保持与 <Picture 1> 中相同的柔和、光滑、自然的观感，没有额外的锐化、颗粒或纹理。<Subject 2> 不出现在目标图像中，被一件淡粉色风衣罩在长度得体的白色连衣裙外、一只小型珍珠手袋取代托特包。<Subject 3> 完全保留。目标图像是一幅竖向的、照片级写实的春季时尚杂志风格照片，同一位 18 岁的成年年轻女性站在同一片花下，半身入画，仍站在画面中央仰望落下的花瓣，带着安静而欣喜的神情，右手仍举起接住一片花瓣、手指放松，左手改为轻轻扶着小型珍珠手袋，如今穿着淡粉色风衣和白色连衣裙，帆布托特包不再出现，前景仍是沥青上的落英和一只自行车轮的边缘，中景仍是粉色花冠和一座石灯笼，背景仍是更多樱树、红砖大学礼堂和明亮天空，同样穿过花瓣的斑驳春日阳光在发丝上洒下粉色光点，开阔天空让脸清晰可读，50 毫米。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The 18-year-old adult young Japanese woman with long straight black hair and a pink clip, cream university knit, navy cardigan and tote, standing under cherry blossoms in <Picture 1>, is <Subject 1>. The cream knit, navy cardigan and tote in <Picture 1> are <Subject 2>. The sakura tunnel, petals, lantern, university hall and sky in <Picture 1> are <Subject 3>. <Subject 1> is fully preserved; her identity, youthful fresh face, hair, delighted look-up, and the right hand catching a petal remain. Her skin keeps the same soft, smooth natural look as in <Picture 1>, with no extra sharpening, grain or texture. <Subject 2> is not preserved and is replaced by a pale pink trench coat over a white dress of modest length, a small pearl bag instead of the tote. <Subject 3> is fully preserved. The target image is a vertical, photorealistic spring-editorial photograph of the same 18-year-old adult young woman under the same blossoms, same look-up, now in the pink trench and white dress, same dappled sun, 50 mm.

#### edit_13 · 森林丁达尔晨光换满月夜色（`edits_relight_13_16.jpg` #1）

- 参数与来源：seed=32013，2K (2048×2048)，源图 `r3_t2i_004`，拼图实测耗时 63.9s

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > <Picture 1> 中带有花旗松树干、耶稣光、蕨类、薄雾和小溪的原始森林是 <Subject 1>。<Picture 1> 中的日出丁达尔（Tyndall）光束、花粉以及金色与幽暗的对比是 <Subject 2>。<Picture 1> 中的花旗松、圆木、蕨类和小溪是 <Subject 3>。<Subject 3> 完全保留。<Subject 1> 部分保留；树木和地面保持不变。<Subject 2> 不出现在目标图像中，被月夜取代：一轮满月停在左上方树冠缺口里，一道单一的冷银色体积光穿过薄雾，林地面几乎全黑，小溪只有淡淡的高光，冷色、高反差。目标图像是一幅方形的、照片级写实的自然照片，同一片树木处于夜晚，巨大的花旗松树干仍占画面右侧三分之一，腐朽圆木和剑蕨仍在左下深影里，细溪仍在最左侧，满月从左上树冠缺口倾下一柱冷银体积光穿过晨雾般的薄雾，日出的金色耶稣光和燃烧的金色对比消失，林地面沉入近黑，花粉微尘变成月下淡淡银粒，小溪只剩一道微弱高光，月光作为唯一主光，没有额外的正面补光，35 毫米，f/2.8 的长曝光观感，安静的夜之气氛。补充说明：匹配源图的构图与镜头，保持材质可信，并以同样得体雅致的时尚杂志口吻完整描述整幅目标图像。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The old-growth forest with the Douglas fir trunk, god rays, ferns, mist and creek in <Picture 1> is <Subject 1>. The sunrise Tyndall beams, pollen and gold-and-gloom contrast in <Picture 1> are <Subject 2>. The fir, log, ferns and creek in <Picture 1> are <Subject 3>. <Subject 3> is fully preserved. <Subject 1> is partially preserved; trees and ground remain. <Subject 2> is not preserved and is replaced by a moonlit night: a full moon in the canopy gap at the upper left, a single cold silver volume of light through the mist, the forest floor almost black, the creek a faint highlight, cool color, high contrast. The target image is a square, photorealistic nature photograph of the same trees at night, moonlight as the only key, no extra frontal fill, 35 mm, f/2.8 long-exposure feel, quiet nocturnal mood. Additional instruction: match the source framing and lens, keep materials believable, and describe the whole target image with the same modest tasteful editorial tone.

#### edit_14 · 图书馆白天换深夜台灯（`edits_relight_13_16.jpg` #2）

- 参数与来源：seed=32014，4K (3072×5472)，源图 `r3_t2i_005`，拼图实测耗时 214.6s

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > <Picture 1> 中坐在大学图书馆窗边、留着黑色长直发、身穿奶油色开衫和淡蓝色衬衫、有着年轻清新的面容、精致的五官、明亮清澈的眼睛的 18 岁成年年轻中国女性是 <Subject 1>。<Picture 1> 中柔和的北窗日光、橡木书桌、茶和校园景色是 <Subject 2>。<Picture 1> 中的图书馆室内、书架、书桌、书和托特包是 <Subject 3>。<Subject 1> 完全保留；身份、年轻清新的面容、头发、平静的神情、姿势和双手都保持不变。她的皮肤保持与 <Picture 1> 中相同的柔和、光滑、自然的观感，没有额外的锐化、颗粒或纹理。<Subject 3> 完全保留。<Subject 2> 不出现在目标图像中，被夜晚取代：窗外是黑暗的校园和一座亮着灯的钟楼，左侧一盏温暖的台灯成为主光，一小片钨丝灯色落在她的脸和书上，书架沉入阴影，一派台灯阅读的气氛。目标图像是一幅竖向的、照片级写实的杂志风格照片，同一位 18 岁的成年年轻女性在夜晚坐在同一张书桌前，半身从头到腰，仍以四分之三角度朝向镜头，左手仍握着精装书、右手仍把一缕黑色长直发从脸颊边拨开，奶油色麻花针织开衫、淡蓝色有领衬衫和海军蓝托特包都保持不变，得体穿搭没有改动，柔和北窗日光消失，左侧台灯是唯一主光，一小池钨丝暖色停在她的面颊、眼睛和摊开的书页上，高大木质书架落入阴影，分格窗外是夜色校园和亮灯的红砖钟楼，85 毫米，只有台灯光线。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The 18-year-old adult young Chinese woman with long straight black hair, cream cardigan and pale blue shirt, seated at the university library window in <Picture 1>, is <Subject 1>. The soft north window daylight, oak desk, tea and campus view in <Picture 1> are <Subject 2>. The library interior, shelves, desk, book and tote in <Picture 1> are <Subject 3>. <Subject 1> is fully preserved; identity, youthful fresh face, hair, calm expression, pose and hands remain. Her skin keeps the same soft, smooth natural look as in <Picture 1>, with no extra sharpening, grain or texture. <Subject 3> is fully preserved. <Subject 2> is not preserved and is replaced by night: the window shows a dark campus and a lit clock tower, a warm desk lamp at the left becomes the key, a small pool of tungsten on her face and the book, the shelves falling to shadow, a reading-lamp mood. The target image is a vertical, photorealistic editorial photograph of the same 18-year-old adult young woman at the same desk at night, 85 mm, modest outfit unchanged, lamp light only.

#### edit_15 · 张家界日出换暴风雨破云与彩虹（`edits_relight_13_16.jpg` #3）

- 参数与来源：seed=32015，2K (2720×1536)，源图 `r3_t2i_017`，拼图实测耗时 69.7s

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > <Picture 1> 中张家界的石英砂岩柱、云海、观景台和日出天空是 <Subject 1>。<Picture 1> 中鲑鱼色的日出、金色的东侧面和清凉的西侧阴影是 <Subject 2>。<Picture 1> 中的石柱、松树、观景台和云海是 <Subject 3>。<Subject 3> 完全保留。<Subject 1> 部分保留；石柱、观景台与整体构图保持不变，而光线、天空和云海的形态随新的天气改变。<Subject 2> 不出现在目标图像中，被一场暴风雨刚过的午后取代：远山上方一块深紫色的云，右上方云洞里射出一道硬白的阳光，云海更加破碎，湿石头更深，最左侧有一段彩虹碎片。目标图像是一幅横向的、照片级写实的风景照片，同一批石柱处于破开的暴风雨下，数百根直立石英砂岩柱仍占画面中部和右侧，左侧小小观景台和两个成年人身影仍在，峰顶松树仍攀着每一座柱顶，前景仍是近处石柱带凹槽的岩壁和一棵被风吹弯的松，中景云海比日出时更破碎、在柱间倾泻处被撕得更开，湿石头颜色更深，远山上方压着深紫色的云，右上方云洞射出一道硬白阳光，最左侧一段彩虹碎片横过，鲑红色日出和金东冷西的日出光比消失，70 毫米，f/8，没有额外的正面补光，以天气为戏剧。补充说明：匹配源图的构图与镜头，保持材质可信，并以同样得体雅致的时尚杂志口吻完整描述整幅目标图像。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The Zhangjiajie quartz-sandstone pillars, cloud sea, viewing platform and sunrise sky in <Picture 1> are <Subject 1>. The salmon sunrise, gold east faces and cool west shade in <Picture 1> are <Subject 2>. The pillars, pines, platform and cloud sea in <Picture 1> are <Subject 3>. <Subject 3> is fully preserved. <Subject 1> is partially preserved. <Subject 2> is not preserved and is replaced by a storm-clearing afternoon: a dark purple cloud over the far range, a shaft of hard white sun from a hole at the upper right, the cloud sea more torn, wet stone darker, a rainbow fragment at the far left. The target image is a horizontal, photorealistic landscape photograph of the same pillars under the breaking storm, 70 mm, f/8, no extra frontal fill, weather as drama. Additional instruction: match the source framing and lens, keep materials believable, and describe the whole target image with the same modest tasteful editorial tone.

#### edit_16 · 小提琴逆光换左侧暖色练琴台灯（`edits_relight_13_16.jpg` #4）

- 参数与来源：seed=32016，4K (4096×4096)，源图 `r3_t2i_072`，拼图实测耗时 168.2s

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > <Picture 1> 中侧身而立的成年小提琴手、小提琴、琴弓、过曝的窗户和昏暗的排练室是 <Subject 1>。<Picture 1> 中硬朗的银色逆光轮廓光、剪影般的面孔和尘埃光柱是 <Subject 2>。<Picture 1> 中的男子、乐器、乐谱架和房间是 <Subject 3>。<Subject 3> 在姿势与物件上完全保留。<Subject 1> 部分保留。<Subject 2> 不出现在目标图像中，被一盏来自镜头左侧的单一温暖练习灯取代，光线在成年面孔上呈伦勃朗（Rembrandt）式，窗户如今是昏暗的傍晚，轮廓光消失，尘埃更安静，小提琴的木材呈现温暖的棕色。目标图像是一幅方形的、照片级写实的照片，同一位成年小提琴手处于练习灯下，85 毫米，f/2，光线研究，没有额外的美颜主光。构图与镜头与源图一致，材质真实可信，整幅画面保持同样克制雅致的时尚杂志基调：小提琴手仍以侧面朝左站立，黑色衬衫，琴抵下颌，弓毛清晰可见；前景中仍有弓尖、一页乐谱和安静漂浮的微尘；中景里是演奏者、小提琴和如今变暗的窗户；背景中是昏暗房间与隐约的钢琴盖。练习灯从镜头左侧打来，面颊与鼻梁有伦勃朗式三角光，琴板呈温暖棕色木纹，室内气氛收敛而安静，没有额外的正面补光，方形取景，85 毫米浅景深把远处钢琴盖晕开。

- **英文完整 Prompt（Verbatim `r3`）**：
  > The adult violinist in profile, violin, bow, blown window and dark rehearsal room in <Picture 1> are <Subject 1>. The hard silver backlight rim, silhouette face and dust beam in <Picture 1> are <Subject 2>. The man, instrument, music stand and room in <Picture 1> are <Subject 3>. <Subject 3> is fully preserved in pose and objects. <Subject 1> is partially preserved. <Subject 2> is not preserved and is replaced by a single warm practice-lamp from camera left, Rembrandt-like on the adult face, the window now dim evening, the rim gone, the dust quieter, wood of the violin reading as warm brown. The target image is a square, photorealistic photograph of the same adult violinist under the practice-lamp, 85 mm, f/2, light-study, no extra beauty key. Additional instruction: match the source framing and lens, keep materials believable, and describe the whole target image with the same modest tasteful editorial tone.

### 多图组合编辑样本 (`s07_multi_edit`, `r5-cn` 新增)

#### r5cn_medit_05 · 3 图合影：网球女孩 + 单车女孩 + 爱尔兰海岸

- 参数与来源：seed=52005，4K (5472×3072)，拼图实测耗时 **319.0s**；`<Picture 1> r3_t2i_095`、`<Picture 2> r3_t2i_101`、`<Picture 3> r3_t2i_065`（本地拼图：`multi_r5cn_medit_05.jpg`）

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > <Picture 1> 中在红土网球场上准备击球、高马尾穿过白帽、身穿白色 Polo 网球衫和海军蓝百褶运动裙、双手握拍的 18 岁成年年轻中国女性是 <Subject 1>。<Picture 2> 中骑着城市自行车、辫子跳动、身穿白 T 恤浅蓝外套牛仔裤和帆布鞋的 18 岁成年年轻韩国女性是 <Subject 2>。<Picture 3> 中爱尔兰大西洋海岸的草岬、海蚀柱、白色灯塔、白浪和巨大的移动云空是 <Subject 3>。<Subject 1> 部分保留：她的身份、年轻清新的面容、白帽高马尾、白色网球 Polo 衫和海军蓝运动裙保持不变，不再握拍，改为与 <Subject 2> 并肩走在草岬上，右手自然摆动。她的皮肤保持与 <Picture 1> 中相同的柔和、光滑、自然的观感，没有额外的锐化、颗粒或纹理。<Subject 2> 部分保留：她的身份、年轻清新的面容、辫子、白 T 恤、浅蓝外套、牛仔裤和帆布鞋保持不变，不再骑车，左手轻轻挽着 <Subject 1> 的手臂。她的皮肤保持与 <Picture 2> 中相同的柔和、光滑、自然的观感，没有额外的锐化、颗粒或纹理。<Subject 3> 完全保留，作为新的场景。目标图像是一幅横向的、照片级写实的海岸旅行合影：<Subject 1> 在画面左侧、<Subject 2> 在画面右侧，两人走在 <Subject 3> 被风梳理过的草岬上，从头到脚入画，都向镜头回望，浅浅地笑，右侧是立在白浪里的海蚀柱，远处草岬上有一枚白色灯塔。前景是风梳过的草、一根篱桩和崖边一朵小花，中景是两人和翻涌的长浪，背景是远岬和巨大的移动云空。光线是来自左侧的晚间低阳，海面一条银路，海蚀柱兼有金边和阴影，两个人物与场景的光照方向、色温和脚下接触阴影一致。使用全画幅相机和 35 毫米镜头、f/5.6 光圈拍摄，两人的脸清晰对焦，草在风中伏倒，衣角被海风掀起，远处灯塔是一枚白色的小齿，羊群如小点散布在草地上，自然的海风色彩，得体的旅行街拍。

#### r5cn_medit_18 · 2 图置入：GTA 紫色宽体跑车停外滩步道

- 参数与来源：seed=52018，4K (5472×3072)，r5-cn 2 图 4K 均值 279.3s；`<Picture 1> r3_t2i_002`、`<Picture 2> r3_t2i_029`（本地大图：`r5cn_medit_18.jpg`）

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > <Picture 1> 中金属午夜紫色低趴宽体跑车、霓虹底盘灯、四分之三后视角度和有色车窗是 <Subject 1>。<Picture 2> 中外滩石砌步道、钢栏杆、江面深色宽带和金色塔楼天际线是 <Subject 2>。<Subject 1> 部分保留：紫色宽体跑车的外形、车漆和底盘灯保持不变，被雨水打湿的赛车街道不出现，车辆改为停在步道边。<Subject 2> 完全保留，作为停靠场景；<Picture 2> 中的人物不出现在目标图像中。目标图像是一幅横向的、照片级写实的城市夜景：<Subject 1> 的紫色跑车停在画面左侧偏中的 <Subject 2> 外滩步道边，呈四分之三后视，底盘洋红光洒在石板上，江面是深色宽带，对岸塔楼亮着金光。前景是栏杆、一片悬铃木落叶和石板上的水光，中景是车身、江面和几个远处成年行人的小剪影，背景是类浦东天际线和深蓝色的蓝调时刻天空。光线是蓝调时刻加对岸城市辉光，再混入底盘霓虹，车漆上有坚硬高光，轮胎下有接触阴影，没有额外的正面补光。使用全画幅相机约 35 毫米电影感镜头拍摄，照片级写实 PBR 材质，车窗是剪影，江风把落叶吹到轮边，夜色里的外滩与跑车。画面空间层次清楚，前景、中景和背景分明，统一的光线方向与色温，人物或物体脚下有自然的接触阴影，镜头焦段与光圈决定景深，整体气氛完整。

#### r5cn_medit_22 · 2 图风格迁移：桂林漓江 × 原神闪卡画风

- 参数与来源：seed=52022，4K (4096×4096)，r5-cn 2 图 4K 均值 279.3s；`<Picture 1> r3_t2i_003`、`<Picture 2> r3_t2i_001`（本地大图：`r5cn_medit_22.jpg`）

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > <Picture 1> 中桂林漓江碧玉色江水、竹筏船夫、带凹槽的石灰岩峰、白墙黛瓦渔村和退远峰林是 <Subject 1>。<Picture 2> 中《原神》（Genshin Impact）闪卡插画的赛璐璐色块、金色轮廓光、桃紫夕空、发光花粉和电影感 35 毫米构图是 <Subject 2>。<Subject 1> 部分保留：江道、竹筏、渔村和喀斯特峰林的内容保持不变，照片级写实材质改为动漫关键帧。<Subject 2> 部分保留：只取其绘画感动漫闪卡风格、赛璐璐色块、喷枪薄雾和闪亮粒子，旅行者人物不出现在目标图像中。目标图像是一幅方形的、绘画感动漫关键帧插画：<Subject 1> 的漓江峰林以 <Subject 2> 的《原神》（Genshin Impact）闪卡视觉风格重绘，画面中没有任何 UI，竹筏在左下，船夫持长篙，白鹭横过中景，峰顶融入桃紫夕空，空气中有花瓣和发光花粉。前景是荷叶、青苔巨石和玻璃般的碧绿涟漪，中景是转弯的江流和右岸渔村，背景是淡成乳蓝又被金边勾勒的峰林。光线是左上戏剧性晚间阳光，暖金洗过石壁右侧，冷影落向左下，风一样的金色粒子沿江面漂。清晰的赛璐璐风格色块，远处喷枪薄雾，饱和度丰富，35 毫米电影感构图，峰顶松针和渔村瓦片都还能读出形状。画面空间层次清楚，前景、中景和背景分明，统一的光线方向与色温，人物或物体脚下有自然的接触阴影，镜头焦段与光圈决定景深，整体气氛完整。

#### r5cn_medit_20 · 3 图复杂翻车：奶油敞篷 + 日间市集男主 + 霓虹水洼（含冰块橙子指令）

- 参数与来源：seed=52020，2K (2368×1760)，拼图实测耗时 **171.5s**；`<Picture 1> r3_t2i_041`、`<Picture 2> r3_t2i_051`、`<Picture 3> r3_t2i_023`（本地拼图：`multi_r5cn_medit_20.jpg`）

- **中文完整 Prompt（Verbatim `r5-cn`）**：
  > <Picture 1> 中奶油色敞篷车、铬合金保险杠、棕榈树大道和橙色夕阳是 <Subject 1>。<Picture 2> 中水果摊、悬挂的袋子、塔可餐车、墙上壁画和低底盘车穿过人群的日间市集是 <Subject 2>。<Picture 3> 中青色理发转灯、洋红招牌和暖黄面馆灯碎进沥青水洼的霓虹倒影是 <Subject 3>。<Subject 1> 部分保留：奶油色敞篷车停在画面中左车道，夕阳大道本身不出现。<Subject 2> 部分保留：水果摊、塔可餐车和壁画沿人行道排列，正午硬影改为夜晚。<Subject 3> 完全保留，作为路面霓虹倒影和招牌光源。目标图像是一幅横向的、照片级写实的夜市街道：<Subject 1> 的奶油色敞篷车缓缓开过 <Subject 2> 的摊位之间，路面是 <Subject 3> 的湿沥青和水洼，倒映着青、洋红和暖黄。前景是冰块上的橙子、一杯打翻的饮料和最近的水洼，中景是敞篷车铬合金保险杠、壁画和餐车，背景是地铁高架、市中心塔楼和黑暗上层立面。光线只有霓虹与摊灯，饱和混杂，车漆和水果上有高光，轮胎下有接触阴影，没有额外的正面补光。使用全画幅相机和 35 毫米镜头、f/2 光圈拍摄，照片级写实 PBR，画面中没有任何 UI，摊位蒸汽和油膜都清楚，忙碌但可读的夜市。画面空间层次清楚，前景、中景和背景分明，统一的光线方向与色温，人物或物体脚下有自然的接触阴影，镜头焦段与光圈决定景深，整体气氛完整。
