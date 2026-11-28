// 4 · K Keynote · 384->128 MoE expert pruning, native NVFP4/MXFP8 die split & 48 logical KV + DSpark (Keynote #0B0D12).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats, useScene} from '@atv/lib/timing';
import {VS} from './common';
import {EditorialSlideOut, KeynoteLaserIn, subStart, TitleMaskReveal} from './transitions';

const {Abs, clamp01, EASE, KeynoteStage, KKicker, lerp, Mono, Num, prog, rise, Ring, Sans, shakeAt, slam, useSub, V} = VS;

export const MoePrecision: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();
  const sub = useSub();

  const b0 = b[0];
  const b1 = b[1];
  const b2 = b[2];
  const s01 = sub(0, 1);
  const s21 = sub(2, 1);

  const pruneHit = subStart(scene, 0, 1);
  const cacheHit = subStart(scene, 2, 0);
  const sh = shakeAt(frame, [pruneHit, cacheHit], 10);

  // Active 8-of-64 visual experts rotate smoothly on beat (15-frame tick)
  const tick = Math.floor(frame / 14);
  const activeSet = new Set(Array.from({length: 8}, (_, k) => (tick * 11 + k * 7) % 64));
  const effActive = (3.4 + 2.0 * EASE(prog(b0, 24, 10))).toFixed(1);
  const pruneT = EASE(prog(b0, 18, 4));
  const splitT = b1 >= 0 ? EASE(prog(b1, 22)) : 0;

  // DSpark cursor hopping [5, 23, 41, 48] across b[2]
  const draftIdx = Math.floor(Math.max(0, b2) / 14) % 4;
  const draftLayers = [5, 23, 41, 48];

  return (
    <KeynoteStage shake={sh}>
      <KKicker f={frame} x={100} y={330}>CHIP TEARDOWN // 剪枝 × 原生精度 × 48 组缓存</KKicker>
      <Abs x={100} y={372} w={860}>
        <TitleMaskReveal f={frame} dur={12}>
          <Sans size={50} w={900} color={V.titanium}>
            26.4B 怎么压进 <span style={{color: V.amber}}>20GB</span> 跑得还快？
          </Sans>
        </TitleMaskReveal>
      </Abs>

      {/* SECTION 1: 384 -> 128 Expert Pruning Matrix + top-8 active routing */}
      <Abs
        x={100}
        y={458}
        w={860}
        h={254}
        style={{
          background: V.panelDark,
          border: `2.5px solid ${b1 < 0 ? V.amber : 'rgba(238,242,248,0.22)'}`,
          borderRadius: 20,
          padding: '18px 26px',
          boxSizing: 'border-box',
          ...rise(frame, 2, 14),
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Sans size={30} w={900} color={V.titanium} style={{whiteSpace: 'nowrap'}}>
            ① MoE 剪枝：{Math.round(lerp(384, 128, pruneT))} 专家（Top-8 唤醒）
          </Sans>
          <span style={{background: V.amber, color: V.obsidian, borderRadius: 99, padding: '4px 16px', whiteSpace: 'nowrap'}}>
            <Mono size={24} color={V.obsidian}>等效 {effActive}B / 词</Mono>
          </span>
        </div>

        {/* 16x4 live die grid (illustrating 128 surviving routed experts + active 8 amber cores) */}
        <div style={{marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(16, 1fr)', gap: 5}}>
          {Array.from({length: 64}, (_, i) => {
            const hot = activeSet.has(i);
            return (
              <div
                key={i}
                style={{
                  height: 22,
                  borderRadius: 4,
                  background: hot ? V.amberHi : 'rgba(82,196,255,0.22)',
                  border: hot ? '1.5px solid #fff' : '1px solid rgba(238,242,248,0.12)',
                  boxShadow: hot ? `0 0 12px ${V.amber}` : undefined,
                  transform: hot ? 'scale(1.08)' : undefined,
                }}
              />
            );
          })}
        </div>

        <div style={{marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Sans size={24} w={700} color={V.ice} style={{whiteSpace: 'nowrap'}}>3.4B 单遍 + 后两轮 2.0B = 5.4B</Sans>
          <Mono size={24} color={V.slateDim} style={{whiteSpace: 'nowrap'}}>384→128 + 1T 蒸馏</Mono>
        </div>
      </Abs>

      {/* SECTION 2: Native NVFP4 (Layers 0-19) + MXFP8 (Layers 20-23) */}
      <Abs
        x={100}
        y={728}
        w={860}
        h={236}
        style={{
          background: V.panelDark,
          border: `3px solid ${b1 >= 0 && b2 < 0 ? V.amberHi : 'rgba(255,122,47,0.4)'}`,
          borderRadius: 20,
          padding: '18px 26px',
          boxSizing: 'border-box',
          opacity: b1 >= 0 ? clamp01(prog(b1, 12) * 2) : 0.25,
          transform: b1 >= 0 ? `translateY(${(1 - EASE(prog(b1, 14))) * 24}px)` : undefined,
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Sans size={30} w={900} color={V.amberHi} style={{whiteSpace: 'nowrap'}}>② 原生混合低比特训练</Sans>
          <span style={{background: 'rgba(82,196,255,0.16)', border: `2px solid ${V.ice}`, borderRadius: 99, padding: '4px 14px', whiteSpace: 'nowrap'}}>
            <Sans size={24} w={800} color={V.ice}>直接加载无量化掉点</Sans>
          </span>
        </div>

        {/* 24 physical slices animating amber (0..19 NVFP4) + cyan (20..23 MXFP8) */}
        <div style={{display: 'flex', gap: 5, marginTop: 14}}>
          {Array.from({length: 24}, (_, i) => {
            const lit = clamp01(splitT * 24 - i);
            const isHead = i < 20;
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: 36,
                  borderRadius: 5,
                  background: isHead ? `rgba(255,122,47,${0.25 + 0.72 * lit})` : `rgba(82,196,255,${0.25 + 0.75 * lit})`,
                  border: `1.5px solid ${isHead ? V.amber : V.ice}`,
                }}
              />
            );
          })}
        </div>

        <div style={{display: 'flex', gap: 16, marginTop: 14}}>
          <div style={{flex: 5, background: 'rgba(255,122,47,0.14)', borderRadius: 10, padding: '10px 16px', display: 'flex', justifyContent: 'space-between'}}>
            <Mono size={24} color={V.amberHi}>前 20 层专家</Mono>
            <Sans size={26} w={900} color={V.titanium}>4-bit NVFP4</Sans>
          </div>
          <div style={{flex: 3, background: 'rgba(82,196,255,0.14)', borderRadius: 10, padding: '10px 16px', display: 'flex', justifyContent: 'space-between'}}>
            <Mono size={24} color={V.ice}>后 4 层</Mono>
            <Sans size={26} w={900} color={V.titanium}>8-bit MXFP8</Sans>
          </div>
        </div>
      </Abs>

      {/* SECTION 3: 48 Logical KV + Conv Caches & 3-Layer DSpark Speculative Draft */}
      <Abs
        x={100}
        y={980}
        w={860}
        h={244}
        style={{
          background: 'rgba(20,28,42,0.94)',
          border: `3px solid ${b2 >= 0 ? V.ice : 'rgba(82,196,255,0.28)'}`,
          borderRadius: 20,
          padding: '18px 26px',
          boxSizing: 'border-box',
          opacity: b2 >= 0 ? clamp01(prog(b2, 12) * 2) : 0.22,
          transform: b2 >= 0 ? `translateY(${(1 - EASE(prog(b2, 14))) * 24}px)` : undefined,
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Sans size={30} w={900} color={V.ice} style={{whiteSpace: 'nowrap'}}>③ 省权重 ≠ 省 KV！必须开 48 组缓存</Sans>
          <span style={{background: V.ice, color: V.obsidian, borderRadius: 99, padding: '4px 14px', whiteSpace: 'nowrap'}}>
            <Mono size={24} color={V.obsidian}>+ DSpark 草稿</Mono>
          </span>
        </div>

        <div style={{display: 'flex', gap: 18, marginTop: 14, alignItems: 'center'}}>
          <div style={{flex: 1, minWidth: 0, background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: '14px 18px'}}>
            <Sans size={24} w={800} color={V.titanium}>vLLM 逻辑状态倍增</Sans>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 8, whiteSpace: 'nowrap'}}>
              <Num size={34} color={V.slateDim}>24 层</Num>
              <Sans size={26} w={900} color={V.amber}>→</Sans>
              <Num size={40} color={V.ice}>{b2 >= 0 ? Math.round(lerp(24, 48, EASE(prog(b2, 18)))) : 24} 组</Num>
            </div>
            <Mono size={24} color={V.ice} style={{display: 'block', marginTop: 4, letterSpacing: 0.5}}>逻辑 KV + Conv 缓存</Mono>
          </div>

          <div style={{flex: 1, minWidth: 0, background: 'rgba(255,122,47,0.1)', border: `2px solid ${V.amber}`, borderRadius: 12, padding: '14px 18px'}}>
            <Mono size={24} color={V.amberHi}>DSPARK 3 层投机采样点</Mono>
            <div style={{display: 'flex', gap: 8, marginTop: 10}}>
              {draftLayers.map((L, idx) => {
                const active = s21 >= 0 && idx === draftIdx;
                return (
                  <div
                    key={L}
                    style={{
                      flex: 1,
                      padding: '8px 0',
                      borderRadius: 8,
                      textAlign: 'center',
                      background: active ? V.amber : 'rgba(255,255,255,0.08)',
                      color: active ? V.obsidian : V.titanium,
                      fontFamily: VS.FONT_NUM,
                      fontWeight: 900,
                      fontSize: 26,
                    }}
                  >
                    {L}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Abs>

      {s01 >= 0 && s01 < 30 && <Ring x={540} y={580} f={s01} color={V.amberHi} max={340} width={7} />}
      {b2 >= 0 && b2 < 30 && <Ring x={540} y={1100} f={b2} color={V.ice} max={340} width={7} />}

      <KeynoteLaserIn dur={10} />
      <EditorialSlideOut win={10} />
    </KeynoteStage>
  );
};
