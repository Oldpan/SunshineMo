// Scene 1: s01_hook (4 beats: b[0]..b[3], v2 streamlined) · ProdStage16 + comic impact badges.
// Covers 330/330 zero-crash marathon & 3 core pillars, 128 GB unified memory MemAvailable levels
// (r3 >= 35.273 GiB, r5-cn 4-ref 4K >= 23.2 GiB / ~80% whole-system usage), and 4 category portrait mosaics.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  A,
  Chip,
  EASE,
  FONT_MONO,
  FONT_NUM,
  FONT_ZH,
  lerp,
  MediaFrame16,
  PAL,
  PP,
  ProdCard,
  ProdStage16,
  prog,
  rise,
  SceneHead16,
  ShutterFlashOut,
  SrcCaption16,
  StampSlam,
  subStart,
  useBeats,
  useImpactShake,
  useScene,
} from './vfx';
import catGame from './figs/cat_game_01.jpg';
import catLandscape from './figs/cat_landscape_01.jpg';
import catLight from './figs/cat_light_01.jpg';
import catGirl from './figs/cat_girl_01.jpg';

const MOSAICS = [
  {src: catGame, title: '游戏场景', badge: '30张×2', caption: '原神 / GTA / LOL'},
  {src: catLandscape, title: '自然风景', badge: '25张×2', caption: '漓江 / 张家界 / 西藏'},
  {src: catLight, title: '光影摄影', badge: '25张×2', caption: '丁达尔 / 霓虹 / 焦散'},
  {src: catGirl, title: '人像街拍', badge: '40张×2', caption: '图书馆 / 羽球 / 外滩'},
];

export const S01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();

  // Impact micro-shakes synced to 330/330 zero-crash (b0 sub 2) and 0 OOM stamp (b3 sub 1)
  const sh = useImpactShake([subStart(scene, 0, 2), subStart(scene, 3, 1)], 8);

  // Smooth 330 counter across Beat 0
  const countP = prog(Math.max(0, frame - 8), 32);
  const totalCount = Math.round(330 * countP);

  // Unified memory gauge: 128 GiB total pool
  // b[1]: r3 MemAvailable min 35.273 GiB -> occupied 92.727 GiB (72.4%)
  // b[2]: r5-cn 4-ref 4K MemAvailable min 23.2 GiB -> occupied 104.8 GiB (81.9%, ~80% whole-system)
  const pEn = prog(b[1], 24);
  const pCn = prog(b[2], 24);
  const memAvail = b[2] >= 0 ? lerp(35.273, 23.2, pCn) : b[1] >= 0 ? lerp(128, 35.273, pEn) : 128;
  const memUsed = Math.max(0, 128 - memAvail);
  const usedPct = (memUsed / 128) * 100;

  // Beat 0 pillar highlight cues aligned with exact spoken phrases
  const cueMem = frame >= subStart(scene, 0, 3);
  const cueSpeed = frame >= subStart(scene, 0, 4);

  return (
    <ProdStage16 chapter={0} shake={sh} accent={PAL.terracotta}>
      <SceneHead16
        eyebrow="EPISODE 01 · DGX SPARK BENCHMARK"
        title={
          <>
            DGX Spark 本地实测：<A>MiniMax H3-Image</A>
          </>
        }
        sub="330 张双轮实测 · 显存 / 速度 / 效果"
        right={
          <Chip tone="ink" size={22}>
            128G 统一内存 · 0 崩溃
          </Chip>
        }
      />

      {/* ---------------- Left Column Top: 330/330 Hero + 3 Core Pillars ---------------- */}
      <ProdCard
        x={88}
        y={192}
        w={760}
        h={222}
        f={Math.max(0, frame)}
        state={b[1] < 0 ? 'lit' : 'done'}
        accent={PAL.terracotta}
        style={{background: '#1B1A19', borderColor: b[1] < 0 ? PAL.terracotta : '#3A3632'}}
      >
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: 6,
                background: '#3FB950',
                boxShadow: '0 0 10px #3FB950',
                opacity: 0.6 + 0.4 * Math.sin(frame / 8),
              }}
            />
            <span style={{fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, color: '#E9C987'}}>
              DGX SPARK · VLLM-OMNI FP8
            </span>
          </div>
          <span
            style={{
              background: 'rgba(63,185,80,0.18)',
              border: '1.5px solid #3FB950',
              color: '#8EF09F',
              fontFamily: FONT_ZH,
              fontSize: 17,
              fontWeight: 800,
              padding: '2px 12px',
              borderRadius: 999,
            }}
          >
            r3 150 + r5-cn 180
          </span>
        </div>

        <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 8}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 10}}>
            <span style={{fontFamily: FONT_NUM, fontSize: 58, fontWeight: 900, color: '#FFFFFF', lineHeight: 1}}>
              {totalCount}
              <span style={{fontSize: 28, color: '#E9C987', marginLeft: 3}}>/330</span>
            </span>
            <span style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 900, color: '#8EF09F'}}>
              全部一次过
            </span>
          </div>
          <span style={{fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: 'rgba(255,255,255,0.68)'}}>
            今日评测三件事 →
          </span>
        </div>

        <div style={{display: 'flex', gap: 10, marginTop: 12}}>
          {[
            {k: '01 显存水位', v: '128G 统一内存', on: cueMem || b[1] >= 0, col: PAL.blue},
            {k: '02 跑的速度', v: '2K 19s / 4K 115s', on: cueSpeed && b[1] < 0, col: PAL.purple},
            {k: '03 真香/翻车', v: '真图 + Prompt', on: cueSpeed && b[1] < 0, col: PAL.terracotta},
          ].map((item) => (
            <div
              key={item.k}
              style={{
                flex: 1,
                background: item.on ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.06)',
                border: `2px solid ${item.on ? item.col : 'rgba(255,255,255,0.12)'}`,
                borderRadius: 10,
                padding: '7px 10px',
              }}
            >
              <div style={{fontFamily: FONT_ZH, fontSize: 18, fontWeight: 900, color: '#FFFFFF'}}>{item.k}</div>
              <div style={{fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700, color: '#E9C987', marginTop: 2}}>
                {item.v}
              </div>
            </div>
          ))}
        </div>
      </ProdCard>

      {/* ---------------- Left Column Bottom: 128 GB Unified Memory Water-Level Gauge ---------------- */}
      <ProdCard
        x={88}
        y={428}
        w={760}
        h={448}
        f={Math.max(0, b[1])}
        state={b[1] >= 0 ? 'lit' : 'done'}
        accent={b[2] >= 0 ? PAL.terracotta : PAL.blue}
      >
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <span style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 900, color: PP.ink}}>
            128G 统一内存水位（CPU + GPU 共用池）
          </span>
          <Chip tone={b[2] >= 0 ? 'accent' : 'plain'} size={18}>
            MemAvailable 遥测
          </Chip>
        </div>

        {/* Proportional 128 GiB stacked gauge */}
        <div style={{marginTop: 14, background: '#F4F1EA', borderRadius: 14, padding: '12px 16px', border: `2px solid ${PP.line}`}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: FONT_MONO, fontSize: 17, fontWeight: 800, color: PP.ink}}>
            <span>整机占用（含系统 + vLLM-Omni FP8 服务）</span>
            <span style={{color: b[2] >= 0 ? PAL.red : b[1] >= 0 ? PAL.blue : PP.sub}}>
              {b[1] >= 0 ? `已占 ~${usedPct.toFixed(1)}% · 余 ${memAvail.toFixed(1)} GiB` : '128.0 GiB 统一内存池'}
            </span>
          </div>

          <div
            style={{
              position: 'relative',
              marginTop: 8,
              height: 40,
              borderRadius: 10,
              background: '#DFECE1',
              border: `2px solid ${PP.ink}`,
              overflow: 'hidden',
            }}
          >
            {/* Occupied fill */}
            <div
              style={{
                width: `${b[1] >= 0 ? usedPct : 14}%`,
                height: '100%',
                background:
                  b[2] >= 0
                    ? 'linear-gradient(90deg, #2F6FEB 0%, #E2603F 65%, #D93829 100%)'
                    : 'linear-gradient(90deg, #2F6FEB 0%, #6D3FE0 100%)',
                display: 'flex',
                alignItems: 'center',
                paddingLeft: 14,
                boxSizing: 'border-box',
              }}
            >
              <span style={{fontFamily: FONT_MONO, fontSize: 17, fontWeight: 800, color: '#FFFFFF', whiteSpace: 'nowrap'}}>
                {b[2] >= 0 ? '整机含系统与服务吃掉约八成!' : b[1] >= 0 ? '英文轮 FP8 跑批已占 ~72%' : '待机基准'}
              </span>
            </div>
            {/* 80% marker tick */}
            <div
              style={{
                position: 'absolute',
                left: '80%',
                top: 0,
                bottom: 0,
                width: 2,
                background: '#1E1C1A',
                opacity: 0.45,
              }}
            />
          </div>

          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 8, fontFamily: FONT_ZH, fontSize: 17, fontWeight: 700, color: PP.sub}}>
            <span>注：MemAvailable 为整机最低可用内存，非单独模型纯显存</span>
            <span style={{fontFamily: FONT_MONO}}>80% 警戒线</span>
          </div>
        </div>

        {/* 3 Numeric Readouts synced cleanly to b1, b2, b3 */}
        <div style={{display: 'flex', gap: 12, marginTop: 14}}>
          {[
            {
              title: '英文轮最低余量',
              val: b[1] >= 0 ? lerp(0, 35.273, EASE(pEn)).toFixed(3) : '35.273',
              unit: 'GiB',
              sub: 'r3 文生图 + 编辑',
              on: b[1] >= 0,
              col: PAL.blue,
            },
            {
              title: '中文 4 图 4K 最低',
              val: b[2] >= 0 ? lerp(35.3, 23.2, EASE(pCn)).toFixed(1) : '23.2',
              unit: 'GiB',
              sub: 'r5-cn 满载叠四图',
              on: b[2] >= 0,
              col: PAL.terracotta,
            },
            {
              title: '全程保底余量',
              val: '≥ 23.2',
              unit: 'GiB',
              sub: '330 张零爆显存',
              on: b[3] >= 0,
              col: PAL.green,
            },
          ].map((m) => (
            <div
              key={m.title}
              style={{
                flex: 1,
                background: m.on ? '#FFFFFF' : '#F6F3EC',
                borderRadius: 12,
                padding: '10px 12px',
                border: `2px solid ${m.on ? m.col : PP.line}`,
                borderTop: `6px solid ${m.on ? m.col : '#D5CFC3'}`,
                opacity: m.on ? 1 : 0.55,
              }}
            >
              <div style={{fontFamily: FONT_ZH, fontSize: 18, fontWeight: 800, color: PP.sub}}>{m.title}</div>
              <div style={{marginTop: 4, display: 'flex', alignItems: 'baseline', gap: 4}}>
                <span style={{fontFamily: FONT_NUM, fontSize: 36, fontWeight: 900, color: PP.ink, lineHeight: 1}}>
                  {m.val}
                </span>
                <span style={{fontFamily: FONT_MONO, fontSize: 17, fontWeight: 800, color: m.col}}>{m.unit}</span>
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 16, fontWeight: 700, color: m.col, marginTop: 4}}>
                {m.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom warning / verdict bar */}
        <div
          style={{
            marginTop: 14,
            height: 76,
            borderRadius: 12,
            background: b[3] >= 0 ? '#FFF0EC' : '#F4F1EA',
            border: `2px solid ${b[3] >= 0 ? PAL.red : PP.line}`,
            padding: '10px 16px',
            paddingRight: b[3] >= 0 ? 236 : 16,
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <div style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 900, color: b[3] >= 0 ? PAL.red : PP.ink}}>
            {b[3] >= 0
              ? '⚠ 4K 多图胃口不小：普通小显存显卡很难直接硬扛！'
              : b[2] >= 0
                ? '切入 4 图 4K 多参考合成，整机内存已经吃到八成'
                : 'DGX Spark 靠 128G 大一统内存池稳稳吃下在线 FP8'}
          </div>
          <div style={{fontFamily: FONT_ZH, fontSize: 17, fontWeight: 600, color: PP.sub, marginTop: 2}}>
            {b[3] >= 0 ? '在线 FP8 虽减半精度仍很吃内存余量' : 'r3 150 张 + r5-cn 180 张全程无 OOM / 无重启'}
          </div>
        </div>
      </ProdCard>

      {/* Stamp for 0 OOM / 0 crash synced to b3 sub 1 */}
      <StampSlam
        x={716}
        y={822}
        f={frame - subStart(scene, 3, 1) + 4}
        text="0 OOM · 0 崩溃"
        tone="green"
        rot={-5}
        size={24}
      />

      {/* ---------------- Right Column Top: Coverage / Honest Boundary / VS Teaser ---------------- */}
      <ProdCard
        x={874}
        y={192}
        w={958}
        h={148}
        f={Math.max(0, frame)}
        state="lit"
        accent={b[3] >= 0 ? PAL.red : PAL.terracotta}
        style={{background: b[3] >= 0 ? '#242936' : PP.card, borderColor: b[3] >= 0 ? '#FFD23F' : PAL.terracotta}}
      >
        {b[3] < 0 ? (
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%'}}>
            <div>
              <div style={{fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, color: PAL.terracotta}}>
                DATASET SCOPE · 330 张实拍全涵盖（文生图 240 + 编辑 90）
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: PP.ink, marginTop: 4}}>
                四大类画质 × 15 对 2K/4K 对照 × 单/多图编辑实看
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 18, fontWeight: 700, color: PP.sub, marginTop: 4}}>
                客观口径：原图目视核查，文字渲染未逐张核查 · 原比例展示绝不拉伸
              </div>
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0}}>
              <Chip tone="accent" size={18}>
                完整 Prompt 原文
              </Chip>
              <Chip tone="plain" size={18}>
                2K vs 4K 逐帧对比
              </Chip>
            </div>
          </div>
        ) : (
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', ...rise(b[3], 0, 12)}}>
            <div style={{flex: 1, background: '#1E9E5B', borderRadius: 12, padding: '10px 18px', border: '3px solid #FFD23F'}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: '#DDF5E6'}}>PROS · 真香现场</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: '#FFFFFF'}}>
                光影 &amp; 风景有多能打？
              </div>
            </div>
            <div style={{width: 72, textAlign: 'center', fontFamily: FONT_NUM, fontSize: 40, fontWeight: 900, color: '#FFD23F'}}>
              VS
            </div>
            <div style={{flex: 1, background: '#E8412F', borderRadius: 12, padding: '10px 18px', border: '3px solid #FFD23F'}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: '#FFE5E0'}}>FAILS · 翻车名场面</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: '#FFFFFF'}}>
                哪些细节当场串台？
              </div>
            </div>
          </div>
        )}
      </ProdCard>

      {/* ---------------- Right Column Bottom: 4 Portrait Category Mosaics (unobstructed) ---------------- */}
      {MOSAICS.map((m, idx) => {
        const cardF = Math.max(0, frame - idx * 6);
        const x = 874 + idx * (228 + 15);
        return (
          <MediaFrame16
            key={m.title}
            x={x}
            y={356}
            w={228}
            h={520}
            src={m.src}
            f={cardF}
            variant="prod"
            state="lit"
            title={m.title}
            badge={m.badge}
            badgeColor={idx % 2 === 0 ? PAL.terracotta : PAL.blue}
            caption={m.caption}
          />
        );
      })}

      <SrcCaption16 f={frame}>
        数据来源：DGX Spark (128 GB LPDDR5x 统一内存) 本地实测归档 · r3 150 + r5-cn 180 = 330 张
      </SrcCaption16>

      <ShutterFlashOut win={10} color="#FFFFFF" />
    </ProdStage16>
  );
};
