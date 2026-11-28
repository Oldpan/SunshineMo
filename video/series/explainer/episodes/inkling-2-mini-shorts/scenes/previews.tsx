// Phase 1 Visual Alignment v2 — ZERO electric-blue popflat!
// Follows MiniMax-H3 multi-palette cinema style sequence:
//   hook (gallery) -> loop_run (blueprint) -> attn_res (particle) -> moe_precision (keynote)
//   -> arch_vs_qwen (editorial) -> bench_advantage (data) -> local_deploy (darkroom) -> outro (editorial)
// Every element sits strictly inside SAFE (x 100–960, y 330–1290) and every text >= 24px.
import React from 'react';
import {useScene} from '@atv/lib/timing';
import {INK_POOL, PT, VS} from './common';

const isAlt = (sc: ReturnType<typeof useScene>) => Boolean((sc.data as Record<string, unknown> | undefined)?.alt);

const IllusBadge: React.FC<{x?: number; y?: number; border?: string; color?: string}> = ({
  x = 838,
  y = 1232,
  border = 'rgba(255,255,255,0.45)',
  color = 'rgba(255,255,255,0.75)',
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      border: `2px solid ${border}`,
      color,
      borderRadius: 8,
      padding: '2px 12px',
      fontFamily: '"Noto Sans SC", sans-serif',
      fontWeight: 700,
      fontSize: 24,
      transform: 'rotate(-4deg)',
    }}
  >
    示意
  </div>
);

/* 1. hook: gallery 黑金展厅聚光灯 (alt: keynote 曜石黑琥珀) */
export const Hook: React.FC = () => {
  const sc = useScene();
  const {Abs, Center, GalleryStage, GKicker, KeynoteStage, KKicker, Mono, Num, Placard, Sans, Serif, useSerif, V} = VS;
  useSerif();

  if (isAlt(sc)) {
    return (
      <KeynoteStage>
        <KKicker f={20} y={334}>ARCH TEARDOWN // 备选曜石黑琥珀开场</KKicker>
        <Abs x={100} y={376} w={860}>
          <Sans size={58} w={900} color={V.titanium}>
            24 层权重，跑出 <span style={{color: V.amber}}>48 层深度</span>？
          </Sans>
        </Abs>
        <Abs x={100} y={482} w={860} h={310} style={{background: V.panelDark, border: `3px solid ${V.amber}`, borderRadius: 22, padding: '26px 32px', boxShadow: '0 24px 60px rgba(0,0,0,0.6)'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div>
              <Mono size={26} color={V.amberHi}>THINKING MACHINES · 11.20 开源</Mono>
              <Sans size={44} w={900} color={V.titanium} style={{display: 'block', marginTop: 12}}>Inkling 2 Mini ≈ 20GB</Sans>
              <Sans size={28} w={700} color={V.ice} style={{display: 'block', marginTop: 10}}>32GB Mac / 单张消费卡即可本地运行</Sans>
            </div>
            <div style={{background: 'rgba(255,122,47,0.16)', border: `3px solid ${V.amber}`, borderRadius: 18, padding: '16px 24px', textAlign: 'center'}}>
              <Num size={64} color={V.amberHi}>24→48</Num>
              <Sans size={24} w={700} color={V.titanium} style={{display: 'block'}}>中间 12 层跑 3 遍</Sans>
            </div>
          </div>
        </Abs>
        <Abs x={100} y={822} w={860} h={368} style={{background: 'rgba(255,255,255,0.04)', border: '2px solid rgba(82,196,255,0.45)', borderRadius: 22, padding: '26px 32px'}}>
          <Sans size={30} w={800} color={V.ice}>反直觉对比：等效只算 5.4B，却追平千问 27B 稠密！</Sans>
          <div style={{display: 'flex', gap: 18, marginTop: 18}}>
            <div style={{flex: 1, background: 'rgba(82,196,255,0.1)', border: `2px solid ${V.ice}`, borderRadius: 16, padding: '16px 20px'}}>
              <Mono size={24} color={V.ice}>AA 综合指数</Mono>
              <Num size={58} color={V.titanium} style={{display: 'block', marginTop: 4}}>20 vs 20</Num>
              <Sans size={24} w={700} color={V.amberHi}>单任务总计算量省约 2.8×</Sans>
            </div>
            <div style={{flex: 1, background: 'rgba(255,122,47,0.1)', border: `2px solid ${V.amber}`, borderRadius: 16, padding: '16px 20px'}}>
              <Mono size={24} color={V.amberHi}>正面对决</Mono>
              <Sans size={34} w={900} color={V.titanium} style={{display: 'block', marginTop: 10}}>Qwen3.8-27B</Sans>
              <Sans size={28} w={700} color={V.slateDim} style={{display: 'block', marginTop: 8}}>＆ Flash-Next (180B)</Sans>
            </div>
          </div>
        </Abs>
        <IllusBadge border="rgba(255,184,112,0.5)" color={V.amberHi} />
      </KeynoteStage>
    );
  }

  return (
    <GalleryStage spot={780}>
      <GKicker f={20} y={334}>THINKING MACHINES · 2026.11.20 · 开源</GKicker>
      <Center y={388}>
        <Serif size={60} w={900} color={V.cream}>
          24 层权重，跑出 <span style={{color: V.goldHi}}>48 层深度</span>？
        </Serif>
      </Center>

      {/* Framed dark exhibition display matching MiniMax H3 gallery prestige */}
      <Abs
        x={100}
        y={484}
        w={860}
        h={532}
        style={{
          background: '#11100E',
          outline: `3px solid ${V.gold}`,
          border: '12px solid #0C0B0A',
          boxSizing: 'border-box',
          boxShadow: '0 36px 70px rgba(0,0,0,0.75)',
          padding: '28px 32px',
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `2px solid ${V.wall2}`, paddingBottom: 16}}>
          <Num size={66} color={V.goldHi} style={{textShadow: '0 0 32px rgba(233,201,135,0.4)'}}>Inkling 2 Mini</Num>
          <div style={{textAlign: 'right'}}>
            <Mono size={24} color={V.gold}>OPEN WEIGHTS · 约 20GB</Mono>
            <Sans size={28} w={700} color={V.cream} style={{display: 'block', marginTop: 4}}>32GB Mac 即可本地跑</Sans>
          </div>
        </div>

        <div style={{display: 'flex', gap: 18, marginTop: 26}}>
          <div style={{flex: 1, background: '#1A1714', border: `2px solid ${V.gold}`, padding: '18px 22px'}}>
            <Mono size={24} color={V.gold}>循环等效激活</Mono>
            <Num size={68} color={V.cream} style={{display: 'block', marginTop: 4}}>5.4B</Num>
            <Sans size={26} w={700} color={V.goldHi}>26.4B 总参 · 中间 12 层跑 3 遍</Sans>
          </div>
          <div style={{flex: 1, background: '#1A1714', border: `2px solid ${V.gold}`, padding: '18px 22px'}}>
            <Mono size={24} color={V.gold}>AA 追平千问 27B</Mono>
            <Num size={68} color={V.goldHi} style={{display: 'block', marginTop: 4}}>−2.8×</Num>
            <Sans size={26} w={700} color={V.cream}>同为 20 分 · 单任务计算量更省</Sans>
          </div>
        </div>

        <div style={{marginTop: 24, paddingTop: 18, borderTop: `2px solid ${V.wall2}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14}}>
          <Sans size={28} w={800} color={V.cream} style={{whiteSpace: 'nowrap'}}>对决：千问 3.8-27B ＆ Flash-Next</Sans>
          <Mono size={24} color={V.goldHi} style={{whiteSpace: 'nowrap'}}>6 + 3×12 + 6 = 48</Mono>
        </div>
      </Abs>

      <Placard x={100} y={1048} f={20} title="这期三分钟拆透：循环跑法 × 跨轮门控 × 真实差距" hi />
      <IllusBadge x={838} y={1232} border={V.gold} color={V.goldHi} />
    </GalleryStage>
  );
};

/* 2. loop_run: blueprint 工程蓝图 */
export const LoopRun: React.FC = () => {
  const {Abs, BlueprintStage, BpArrow, BpBox, Mono, Sans, V} = VS;
  return (
    <BlueprintStage sheet="">
      <Abs x={100} y={334}>
        <Mono size={26} color={V.yellow}>FIG.1 // 24 LAYERS → 48 LAYER VISITS</Mono>
      </Abs>
      <Abs x={100} y={376} w={860}>
        <Sans size={58} w={900} color={V.line}>
          三段结构：<span style={{color: V.yellow}}>中间 12 层连跑三遍</span>
        </Sans>
      </Abs>

      <BpBox x={100} y={474} w={860} h={138} p={1} color={V.note}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div>
            <Sans size={36} w={900} color={V.line}>① 前段 Prelude · 第 1–6 层</Sans>
            <Mono size={26} color={V.note}>吃进文本/图片并初始化，仅跑 1 遍</Mono>
          </div>
          <Mono size={34} color={V.yellow}>× 1</Mono>
        </div>
      </BpBox>

      <BpArrow x1={530} y1={614} x2={530} y2={658} p={1} color={V.yellow} />

      <BpBox x={100} y={662} w={860} h={284} p={1} color={V.yellow} fill="rgba(255,224,138,0.1)">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12}}>
          <Sans size={34} w={900} color={V.yellow} style={{whiteSpace: 'nowrap'}}>② 核心循环区 · 第 7–18 层（12 层）</Sans>
          <span style={{border: `3px solid ${V.yellow}`, padding: '4px 14px', borderRadius: 10, color: V.yellow, fontSize: 26, fontWeight: 900, whiteSpace: 'nowrap'}}>
            ↺ 连跑 3 遍
          </span>
        </div>
        <div style={{display: 'flex', gap: 14, marginTop: 22}}>
          {['Pass 1 初探推理', 'Pass 2 读上轮消息', 'Pass 3 深层精炼'].map((lb, i) => (
            <div key={lb} style={{flex: 1, background: i === 2 ? 'rgba(255,224,138,0.22)' : 'rgba(255,255,255,0.08)', border: `2px solid ${V.yellow}`, borderRadius: 12, padding: '14px 14px', textAlign: 'center'}}>
              <Sans size={26} w={800} color={V.line}>{lb}</Sans>
            </div>
          ))}
        </div>
        <div style={{marginTop: 22}}>
          <Sans size={28} w={700} color={V.note}>✦ 每轮重回 Prelude 起点出发，不覆写主干，靠旁路递消息</Sans>
        </div>
      </BpBox>

      <BpArrow x1={530} y1={948} x2={530} y2={992} p={1} color={V.line} />

      <BpBox x={100} y={996} w={860} h={206} p={1} color={V.line}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16}}>
          <Sans size={34} w={900} color={V.line} style={{whiteSpace: 'nowrap'}}>③ 尾段 Coda · 19–24 层</Sans>
          <Mono size={26} color={V.yellow} style={{whiteSpace: 'nowrap'}}>6 + 3×12 + 6 = 48 (×1)</Mono>
        </div>
        <div style={{marginTop: 22, background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: '14px 18px'}}>
          <Sans size={28} w={800} color={V.yellow}>
            官方消融：循环中间段在 28 项评测里赢了循环尾段 27 项！
          </Sans>
        </div>
      </BpBox>
      <IllusBadge x={838} y={1226} border={V.note} color={V.note} />
    </BlueprintStage>
  );
};

/* 3. attn_res: particle 黑绿数字粒子场 */
export const AttnRes: React.FC = () => (
  <PT.Field pool={INK_POOL} bloom={0.8}>
    <PT.Center y={336}>
      <PT.Tag>FIG.2 // ATTENTION RESIDUALS &amp; d2027</PT.Tag>
    </PT.Center>
    <PT.Center y={400}>
      <PT.G size={58} glow={0.5}>每轮从头跑，线索怎么跨轮接力？</PT.G>
    </PT.Center>

    <PT.Panel x={100} y={488} w={860} h={212} color={PT.Q.cyan} style={{padding: '18px 26px'}}>
      <PT.Mono size={26} color={PT.Q.cyan}>STEP 1 · 源自 KIMI 的 BLOCK ATTNRES（每 6 层成块）</PT.Mono>
      <div style={{display: 'flex', gap: 14, marginTop: 18}}>
        {['Block 0\nEmbed', 'Block 1\n1–6 层', 'Block 2\n7–12 层', 'Block 3\n13–18 层'].map((b, i) => (
          <div key={b} style={{flex: 1, background: i >= 2 ? 'rgba(0,255,163,0.14)' : 'rgba(79,227,255,0.1)', border: `2px solid ${i >= 2 ? PT.Q.green : PT.Q.cyan}`, borderRadius: 12, padding: '14px 10px', textAlign: 'center'}}>
            <PT.G size={26} color={PT.Q.ink} style={{whiteSpace: 'pre-line'}}>{b}</PT.G>
          </div>
        ))}
      </div>
    </PT.Panel>

    <PT.Panel x={100} y={724} w={860} h={230} hot color={PT.Q.green} style={{padding: '18px 26px'}}>
      <PT.Mono size={26} color={PT.Q.green}>STEP 2 · 四路读取 + 低秩门控（RANK-64 CONTROLLER）</PT.Mono>
      <div style={{display: 'flex', gap: 14, marginTop: 18}}>
        {['Q 读上轮', 'K 读上轮', 'V 读上轮', 'MoE 读上轮'].map((q) => (
          <div key={q} style={{flex: 1, background: 'rgba(0,255,163,0.16)', border: `2px solid ${PT.Q.green}`, borderRadius: 12, padding: '12px 8px', textAlign: 'center'}}>
            <PT.G size={28} color={PT.Q.green}>{q}</PT.G>
          </div>
        ))}
      </div>
      <div style={{marginTop: 18}}>
        <PT.G size={28} color={PT.Q.ink}>x′ = κ·当前输入 + γ·跨轮消息（动态调节混入比例）</PT.G>
      </div>
    </PT.Panel>

    <PT.Panel x={100} y={978} w={860} h={210} color={PT.Q.yellow} style={{padding: '18px 26px'}}>
      <PT.Mono size={26} color={PT.Q.yellow}>GOODFIRE 发现 · 超强路标维度</PT.Mono>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14}}>
        <PT.G size={62} num color={PT.Q.yellow} glow={0.9}>d2027</PT.G>
        <div style={{flex: 1, marginLeft: 26}}>
          <PT.G size={30} color={PT.Q.ink}>第 18 层高高亮起指路（占 46% 范数）</PT.G>
          <PT.G size={26} color={PT.Q.mint} style={{display: 'block', marginTop: 8}}>指引第 2/3 轮直读 Block 3 · 跑完自动清零</PT.G>
        </div>
      </div>
    </PT.Panel>
    <PT.Illus x={838} y={1216} />
  </PT.Field>
);

/* 4. moe_precision: keynote 曜石黑 × 熔岩琥珀精密拆解 */
export const MoePrecision: React.FC = () => {
  const {Abs, KeynoteStage, KKicker, Mono, Sans, V} = VS;
  return (
    <KeynoteStage>
      <KKicker f={20} y={334}>CHIP TEARDOWN // 剪枝 × 原生低比特 × 48 组缓存</KKicker>
      <Abs x={100} y={376} w={860}>
        <Sans size={56} w={900} color={V.titanium}>
          26.4B 怎么压进 <span style={{color: V.amber}}>20GB</span> 跑得还快？
        </Sans>
      </Abs>

      <Abs x={100} y={472} w={860} h={212} style={{background: V.panelDark, border: '2px solid rgba(238,242,248,0.22)', borderRadius: 20, padding: '22px 28px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Sans size={34} w={900} color={V.titanium}>① MoE 专家剪枝（384 → 128）</Sans>
          <span style={{background: V.amber, color: V.obsidian, borderRadius: 99, padding: '4px 16px', fontSize: 24, fontWeight: 900}}>
            每次仅唤 8 位
          </span>
        </div>
        <Sans size={28} w={700} color={V.ice} style={{display: 'block', marginTop: 14}}>
          单遍激活 3.4B + 额外两轮 2.0B = 等效 5.4B / token
        </Sans>
        <Sans size={24} w={500} color={V.slateDim} style={{display: 'block', marginTop: 8}}>
          midtraining 剪掉三分之二专家 + 1T 蒸馏修复 + 2.2T RL
        </Sans>
      </Abs>

      <Abs x={100} y={708} w={860} h={226} style={{background: V.panelDark, border: `3px solid ${V.amber}`, borderRadius: 20, padding: '22px 28px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Sans size={34} w={900} color={V.amberHi}>② 原生混合低比特训练</Sans>
          <span style={{background: 'rgba(82,196,255,0.16)', border: `2px solid ${V.ice}`, color: V.ice, borderRadius: 99, padding: '4px 16px', fontSize: 24, fontWeight: 800}}>
            无事后量化掉点
          </span>
        </div>
        <div style={{display: 'flex', gap: 16, marginTop: 18}}>
          <div style={{flex: 5, background: 'rgba(255,122,47,0.16)', border: `2px solid ${V.amber}`, borderRadius: 14, padding: '14px 18px'}}>
            <Mono size={24} color={V.amberHi}>LAYERS 0–19 (前 20 层专家)</Mono>
            <Sans size={30} w={900} color={V.titanium} style={{display: 'block', marginTop: 6}}>原生 4-bit NVFP4</Sans>
          </div>
          <div style={{flex: 3, background: 'rgba(82,196,255,0.14)', border: `2px solid ${V.ice}`, borderRadius: 14, padding: '14px 18px'}}>
            <Mono size={24} color={V.ice}>LAYERS 20–23</Mono>
            <Sans size={30} w={900} color={V.titanium} style={{display: 'block', marginTop: 6}}>8-bit MXFP8</Sans>
          </div>
        </div>
      </Abs>

      <Abs x={100} y={958} w={860} h={236} style={{background: 'rgba(255,122,47,0.12)', border: `3px solid ${V.ice}`, borderRadius: 20, padding: '22px 28px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Sans size={34} w={900} color={V.ice}>③ 避坑：省权重 ≠ 省 KV 缓存！</Sans>
          <span style={{background: V.ice, color: V.obsidian, borderRadius: 99, padding: '4px 16px', fontSize: 24, fontWeight: 900}}>
            + DSpark 提速
          </span>
        </div>
        <Sans size={28} w={800} color={V.titanium} style={{display: 'block', marginTop: 14}}>
          每轮输入不同 → 24 层权重必须配 48 组逻辑 KV 与卷积缓存
        </Sans>
        <Sans size={24} w={700} color={V.amberHi} style={{display: 'block', marginTop: 10}}>
          内置 3 层 DSpark 投机草稿头，采样第 [5, 23, 41, 48] 层加快吐字
        </Sans>
      </Abs>
      <IllusBadge x={838} y={1224} border="rgba(255,184,112,0.5)" color={V.amberHi} />
    </KeynoteStage>
  );
};

/* 5. arch_vs_qwen: editorial 瑞士红米白杂志风 (alt: keynote 三列对比) */
export const ArchVsQwen: React.FC = () => {
  const sc = useScene();
  const {Abs, EditorialStage, EKicker, KeynoteStage, KKicker, Mono, Sans, Serif, useSerif, V} = VS;
  useSerif();
  const rows = [
    ['Inkling 2 Mini', '26.4B 总 / 5.4B 激活', '24层→48步 · 中间循环3遍', '1M · 20GB'],
    ['Qwen3.8-27B', '27B 全部稠密激活', '64层顺序 · DeltaNet 混合', '256K(扩1M)'],
    ['Qwen3.8-Flash-Next', '约 180B 总 / 6B 激活', '48层 + 51B n-gram 查表', '262K(扩1M)'],
  ] as const;

  if (isAlt(sc)) {
    return (
      <KeynoteStage>
        <KKicker f={20} y={334}>ARCHITECTURE // 备选曜石黑三列对比</KKicker>
        <Abs x={100} y={376} w={860}>
          <Sans size={58} w={900} color={V.titanium}>三条完全不同的技术路线</Sans>
        </Abs>
        {rows.map(([name, param, arch, ctx], i) => (
          <Abs key={name} x={100} y={476 + i * 214} w={860} h={192} style={{background: i === 0 ? 'rgba(255,122,47,0.14)' : V.panelDark, border: `2px solid ${i === 0 ? V.amber : 'rgba(238,242,248,0.22)'}`, borderRadius: 20, padding: '20px 28px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <Sans size={36} w={900} color={i === 0 ? V.amberHi : V.ice}>{name}</Sans>
              <Mono size={24} color={V.slateDim}>{ctx}</Mono>
            </div>
            <Sans size={32} w={800} color={V.titanium} style={{display: 'block', marginTop: 10}}>{param}</Sans>
            <Sans size={26} w={600} color={V.slateDim} style={{display: 'block', marginTop: 8}}>{arch}</Sans>
          </Abs>
        ))}
        <Abs x={100} y={1130} w={860} h={84} style={{background: 'rgba(82,196,255,0.14)', border: `2px solid ${V.ice}`, borderRadius: 16, padding: '20px 26px'}}>
          <Sans size={28} w={800} color={V.titanium}>💡 激活同为 5–6B，总权重 26.4B 对 180B，门槛差近 7 倍！</Sans>
        </Abs>
      </KeynoteStage>
    );
  }

  return (
    <EditorialStage masthead="">
      <EKicker f={20} y={328}>ARCHITECTURE SHOWDOWN · 架构正面横评</EKicker>
      <Abs x={100} y={376} w={860}>
        <Serif size={56} w={900} color={V.ink}>对比千问：三条技术路线高下立判</Serif>
      </Abs>

      {rows.map(([name, param, arch, ctx], i) => (
        <Abs
          key={name}
          x={100}
          y={468 + i * 212}
          w={860}
          h={188}
          style={{
            background: i === 0 ? '#FFF7E6' : '#FFFFFF',
            borderTop: `5px solid ${i === 0 ? V.red : V.ink}`,
            borderRight: `2px solid ${V.rule}`,
            borderBottom: `2px solid ${V.rule}`,
            borderLeft: `2px solid ${V.rule}`,
            padding: '18px 26px',
            boxShadow: '6px 6px 0 rgba(22,22,22,0.08)',
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Serif size={38} w={900} color={i === 0 ? V.red : V.ink}>{name}</Serif>
            <Mono size={24} color={V.grey}>{ctx}</Mono>
          </div>
          <Sans size={32} w={800} color={V.ink} style={{display: 'block', marginTop: 10}}>{param}</Sans>
          <Sans size={26} w={500} color={V.grey} style={{display: 'block', marginTop: 8}}>{arch}</Sans>
        </Abs>
      ))}

      <Abs x={100} y={1114} w={860} h={92} style={{background: V.ink, padding: '22px 26px', boxShadow: '6px 6px 0 rgba(178,42,29,0.28)'}}>
        <Sans size={28} w={800} color={V.paper} style={{whiteSpace: 'nowrap'}}>
          💡 同为 5–6B 激活，总权重 <span style={{color: '#FFD23F'}}>26.4B 对 180B</span>，内存门槛差近 7 倍！
        </Sans>
      </Abs>
      <Abs x={100} y={1224} w={860}>
        <Mono size={24} color={V.grey}>数据来源：三款模型官方开源仓库与配置文件</Mono>
      </Abs>
    </EditorialStage>
  );
};

/* 6. bench_advantage: data 紫白数据叙事 */
export const BenchAdvantage: React.FC = () => {
  const {Abs, DataStage, HBar, Mono, Sans, V} = VS;
  return (
    <DataStage>
      <Abs x={100} y={334}>
        <Mono size={26} color={V.purple} w={700}>BENCHMARKS // AA 综合同为 20 · 代码长文亮眼</Mono>
      </Abs>
      <Abs x={100} y={376} w={860}>
        <Sans size={56} w={900} color={V.slate}>
          实战跑分：<span style={{color: V.purple}}>2.8 倍算力省哪了？</span>
        </Sans>
      </Abs>

      <Abs x={100} y={468} w={860} h={530} style={{background: '#FAF8FF', border: `4px solid ${V.purple}`, borderRadius: 24, padding: '20px 26px'}}>
        <HBar x={28} y={24} w={620} v={48.2} max={100} p={1} label="DeepSWE v1.1（Mini vs 千问27B 42.2%）" color={V.purple} unit="%" />
        <HBar x={28} y={162} w={620} v={77.9} max={100} p={1} label="SWE-bench Pro Hard（vs 73.8%）" color="#2F9E6A" unit="%" />
        <HBar x={28} y={300} w={620} v={66.9} max={100} p={1} label="LongBench v2 长文（vs 52.3%）" color="#E2603F" unit="%" />
        <Abs x={28} y={442} w={800}>
          <Sans size={24} w={700} color={V.mute}>AA v5.0.1：Mini 20 = 27B 20 ＜ Flash-Next 29 · 评测 harness 有差异</Sans>
        </Abs>
      </Abs>

      <Abs x={100} y={1024} w={860} h={184} style={{background: V.purple, borderRadius: 22, padding: '20px 28px'}}>
        <Sans size={34} w={900} color="#FFFFFF">⚡ 算力省 2.8×（虽多吐 38% 字，激活极低）</Sans>
        <Sans size={26} w={700} color="#FFE08A" style={{display: 'block', marginTop: 12}}>
          ⚠ 短板诚实：无 Python 纯视觉 53.4% &lt; 65.7%，闭卷知识与中文多约束仍弱于 27B
        </Sans>
      </Abs>
      <Abs x={100} y={1224} w={860}>
        <Mono size={24} color={V.mute}>出处：Thinking Machines 官方卡 ＆ AA 独立评测（2026-11-21）</Mono>
      </Abs>
    </DataStage>
  );
};

/* 7. local_deploy: darkroom 红灯胶片暗房审片（带油性笔圈出 1M KV 陷阱！） */
export const LocalDeploy: React.FC = () => {
  const {Abs, DarkroomStage, DKicker, Grease, Mono, Sans, Serif, useSerif, V} = VS;
  useSerif();
  return (
    <DarkroomStage>
      <DKicker f={20} x={100} y={334}>DEPLOYMENT AUDIT // 本地运行与 1M 显存警示</DKicker>
      <Abs x={100} y={380} w={860}>
        <Serif size={58} w={900} color={V.warm}>
          怎么本地跑？小心 <span style={{color: V.safe}}>1M 显存陷阱</span>
        </Serif>
      </Abs>

      <Abs x={100} y={480} w={860} h={290} style={{background: 'rgba(26,17,16,0.9)', border: '2px solid rgba(255,177,153,0.4)', padding: '22px 28px', boxSizing: 'border-box'}}>
        <Sans size={32} w={900} color={V.peach}>✅ 已有运行入口（切记选适配 Mini 专用分支！）</Sans>
        <div style={{display: 'flex', gap: 16, marginTop: 18}}>
          <div style={{flex: 1, minWidth: 0, background: 'rgba(255,255,255,0.06)', border: '2px solid rgba(255,243,234,0.22)', padding: '16px 18px', boxSizing: 'border-box'}}>
            <Sans size={28} w={800} color={V.warm}>32GB+ 苹果 Mac</Sans>
            <Sans size={24} w={700} color={V.peach} style={{display: 'block', marginTop: 10}}>Ollama Preview · inkling-2-mini</Sans>
            <Sans size={24} w={500} color="#C9A89D" style={{display: 'block', marginTop: 8}}>llama.cpp b12600 同步支持</Sans>
          </div>
          <div style={{flex: 1, minWidth: 0, background: 'rgba(255,90,60,0.1)', border: `2px solid ${V.safe}`, padding: '16px 18px', boxSizing: 'border-box'}}>
            <Sans size={28} w={800} color={V.warm}>单卡 GPU 服务器</Sans>
            <Sans size={24} w={700} color={V.safe} style={{display: 'block', marginTop: 10}}>vLLM / SGLang 专用镜像</Sans>
            <Sans size={24} w={500} color={V.peach} style={{display: 'block', marginTop: 8}}>Small 老版 ≠ 支持 Mini</Sans>
          </div>
        </div>
      </Abs>

      <Abs x={100} y={796} w={860} h={390} style={{background: 'rgba(26,17,16,0.94)', border: `3px solid ${V.safe}`, padding: '24px 28px', boxSizing: 'border-box'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12}}>
          <Sans size={32} w={900} color={V.safe} style={{whiteSpace: 'nowrap'}}>⚠ 48 组逻辑 KV 理论占用（BF16）</Sans>
          <Mono size={24} color={V.peach} style={{whiteSpace: 'nowrap'}}>单序列 · 不含 20GB 权重</Mono>
        </div>
        <div style={{display: 'flex', gap: 16, marginTop: 22}}>
          {[
            ['32K 上下文', '约 1.16 GiB', 'rgba(255,243,234,0.28)', V.warm],
            ['128K 上下文', '约 4.16 GiB', 'rgba(255,177,153,0.45)', V.peach],
            ['1M 满载', '约 32.16 GiB', V.safe, V.safe],
          ].map(([len, mem, bd, col], idx) => (
            <div key={len} style={{flex: 1, background: idx === 2 ? 'rgba(255,90,60,0.14)' : 'rgba(255,255,255,0.04)', border: `3px solid ${bd}`, padding: '18px 14px', textAlign: 'center'}}>
              <Sans size={26} w={700} color={V.warm}>{len}</Sans>
              <Sans size={34} w={900} color={col} style={{display: 'block', marginTop: 10}}>{mem}</Sans>
            </div>
          ))}
        </div>
        <Sans size={26} w={700} color={V.peach} style={{display: 'block', marginTop: 24}}>
          所以 RTX 5090 配方先将上限限在 32K–64K · 32GB 卡别指望原生跑满 1M
        </Sans>
      </Abs>
      {/* Hand-drawn red grease-pencil circle emphasizing the 1M KV trap tile */}
      <Grease cx={798} cy={936} rx={136} ry={72} p={1} color={V.safe} width={7} />
      <IllusBadge x={838} y={1216} border={V.safeDim} color={V.peach} />
    </DarkroomStage>
  );
};

/* 8. outro: editorial 杂志社论总结（致敬 MiniMax H3 片尾美学） */
export const Outro: React.FC = () => {
  const {Abs, EditorialStage, EKicker, Mono, Sans, Serif, useSerif, V} = VS;
  useSerif();
  return (
    <EditorialStage masthead="">
      <EKicker f={20} y={328}>VERDICT // 能力 × 体积 × 深度 拆开设计</EKicker>
      <Abs x={100} y={376} w={860}>
        <Serif size={64} w={900} color={V.ink}>
          怎么选才<span style={{color: V.red}}>不踩坑</span>？
        </Serif>
      </Abs>

      <Abs x={100} y={482} w={860} h={176} style={{border: `3px solid ${V.ink}`, background: V.ink, padding: '24px 30px', boxSizing: 'border-box', boxShadow: '8px 8px 0 rgba(22,22,22,0.15)'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16}}>
          <Serif size={34} w={900} color={V.paper} style={{whiteSpace: 'nowrap'}}>32GB 设备 → 选 Inkling 2 Mini</Serif>
          <Mono size={24} color="#FFD23F" style={{whiteSpace: 'nowrap'}}>LOCAL AGENT</Mono>
        </div>
        <Sans size={26} w={700} color="#CFC8BC" style={{display: 'block', marginTop: 18}}>
          代码 Agent 强 · 单任务省算力约 2.8 倍 · 20GB 塞得下
        </Sans>
      </Abs>

      <Abs x={100} y={688} w={860} h={176} style={{border: `3px solid ${V.ink}`, background: '#FFFFFF', padding: '24px 30px', boxSizing: 'border-box', boxShadow: '8px 8px 0 rgba(22,22,22,0.12)'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16}}>
          <Serif size={34} w={900} color={V.red} style={{whiteSpace: 'nowrap'}}>128GB 内存 → 选 Flash-Next / 27B</Serif>
          <Mono size={24} color={V.grey} style={{whiteSpace: 'nowrap'}}>ALL-ROUNDER</Mono>
        </div>
        <Sans size={26} w={700} color={V.ink} style={{display: 'block', marginTop: 18}}>
          AA 综合 29 分天花板更高 · 中文与多约束依然更稳
        </Sans>
      </Abs>

      <Abs x={100} y={916} w={860} h={4} style={{background: V.red}} />

      <Abs x={100} y={958} w={860} style={{textAlign: 'center'}}>
        <Serif size={56} w={900} color={V.ink} style={{display: 'block'}}>我是老潘</Serif>
        <Sans size={34} w={700} color={V.red} style={{display: 'block', marginTop: 14}}>
          下期带来 DGX Spark ＆ 32GB 实机横评，我们下期见
        </Sans>
        <Mono size={24} color={V.grey} style={{display: 'block', marginTop: 18}}>
          PHASE 2 将同步复刻 MiniMax H3 经典片尾光圈闭合转场
        </Mono>
      </Abs>
    </EditorialStage>
  );
};
