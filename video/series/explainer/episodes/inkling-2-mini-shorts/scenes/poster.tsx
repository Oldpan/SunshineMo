// Covers for inkling-2-mini-shorts (ZERO electric blue!):
// Variant A (default): Gallery 黑金展厅聚光灯风 (matching MiniMax H3 prestige cover aesthetic)
// Variant B: Keynote 曜石黑 × 熔岩琥珀硬核芯片风
// Centered strictly inside the 1260px 6:7 band and SAFE width x 100..960.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {VS} from './common';

const {Mono, Num, Sans, Serif, useSerif, V} = VS;

export const poster: React.FC<{w: number; h: number; variant?: 'A' | 'B'}> = ({w, h, variant = 'A'}) => {
  useSerif();
  const top = (h - 1260) / 2;
  const cx = w / 2;
  const x0 = w === 1080 ? 100 : (w - 860) / 2;

  if (variant === 'B') {
    return (
      <AbsoluteFill style={{background: V.obsidian, overflow: 'hidden'}}>
        <AbsoluteFill
          style={{
            backgroundImage: 'linear-gradient(rgba(238,242,248,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(238,242,248,0.05) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <AbsoluteFill style={{background: `radial-gradient(circle at 78% ${top + 260}px, rgba(255,122,47,0.28) 0%, rgba(11,13,18,0) 56%)`}} />
        <AbsoluteFill style={{background: `radial-gradient(circle at 20% ${top + 960}px, rgba(82,196,255,0.18) 0%, rgba(11,13,18,0) 54%)`}} />

        <div style={{position: 'absolute', left: x0, width: 860, top: top + 58, textAlign: 'center'}}>
          <div style={{display: 'inline-block', border: `3px solid ${V.amber}`, borderRadius: 99, padding: '8px 30px', background: 'rgba(255,122,47,0.12)'}}>
            <Mono size={30} color={V.amberHi} w={700} style={{letterSpacing: 4}}>
              ARCH TEARDOWN · THINKING MACHINES 开源
            </Mono>
          </div>
        </div>

        <div style={{position: 'absolute', left: x0, width: 860, top: top + 160, textAlign: 'center', lineHeight: 1.15}}>
          <Sans size={64} w={900} color={V.titanium} style={{display: 'block'}}>
            24 层权重，跑出 <span style={{color: V.amber}}>48 层深度</span>
          </Sans>
          <Num size={104} color={V.amberHi} style={{display: 'block', marginTop: 10, textShadow: '0 0 42px rgba(255,122,47,0.45)'}}>
            Inkling 2 Mini
          </Num>
        </div>

        <div
          style={{
            position: 'absolute',
            left: x0,
            top: top + 422,
            width: 860,
            height: 556,
            background: V.panelDark,
            border: `3px solid ${V.amber}`,
            borderRadius: 24,
            padding: '32px 36px',
            boxShadow: '0 30px 70px rgba(0,0,0,0.65)',
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Sans size={36} w={900} color={V.titanium}>核心循环架构 × 混合精度切分</Sans>
            <span style={{background: V.amber, color: V.obsidian, borderRadius: 12, padding: '6px 18px', fontSize: 28, fontWeight: 900}}>
              约 20GB
            </span>
          </div>

          <div style={{display: 'flex', gap: 14, marginTop: 28}}>
            <div style={{flex: 5, background: 'rgba(255,122,47,0.18)', border: `3px solid ${V.amber}`, borderRadius: 16, padding: '20px 22px'}}>
              <Mono size={24} color={V.amberHi}>前 20 层专家（循环 3× 在内）</Mono>
              <Sans size={34} w={900} color={V.titanium} style={{display: 'block', marginTop: 8}}>原生 4-bit NVFP4</Sans>
            </div>
            <div style={{flex: 3, background: 'rgba(82,196,255,0.16)', border: `3px solid ${V.ice}`, borderRadius: 16, padding: '20px 22px'}}>
              <Mono size={24} color={V.ice}>最后 4 层</Mono>
              <Sans size={34} w={900} color={V.titanium} style={{display: 'block', marginTop: 8}}>8-bit MXFP8</Sans>
            </div>
          </div>

          <div style={{marginTop: 26, background: 'rgba(255,255,255,0.05)', border: '2px solid rgba(238,242,248,0.2)', borderRadius: 18, padding: '22px 26px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div>
              <Sans size={34} w={900} color={V.titanium}>正面对决 千问 27B ＆ Flash-Next</Sans>
              <Sans size={28} w={700} color={V.slateDim} style={{display: 'block', marginTop: 8}}>AA 同为 20 分 · DeepSWE 48.2% vs 42.2%</Sans>
            </div>
            <div style={{textAlign: 'right'}}>
              <Num size={72} color={V.ice} style={{textShadow: '0 0 28px rgba(82,196,255,0.45)'}}>−2.8×</Num>
              <Sans size={24} w={700} color={V.amberHi} style={{display: 'block'}}>单任务算力</Sans>
            </div>
          </div>
        </div>

        <div style={{position: 'absolute', left: x0, width: 860, top: top + 1044, textAlign: 'center'}}>
          <div style={{display: 'inline-block', border: `3px solid ${V.ice}`, borderRadius: 99, padding: '10px 34px', background: 'rgba(82,196,255,0.12)'}}>
            <Sans size={34} w={800} color={V.titanium}>3 分钟讲透运行原理 · 算力对比 · 1M 避坑</Sans>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{background: V.wall, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 65% 44% at ${cx}px ${top + 310}px, rgba(255,236,200,0.22) 0%, rgba(22,20,18,0) 70%)`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.62) 100%)'}} />

      <div style={{position: 'absolute', left: x0, width: 860, top: top + 58, textAlign: 'center'}}>
        <div style={{display: 'inline-block', border: `3px solid ${V.gold}`, padding: '8px 30px', background: 'rgba(12,11,10,0.85)'}}>
          <Sans size={34} w={800} color={V.goldHi} style={{letterSpacing: 3}}>
            Thinking Machines 开源 · 架构深拆
          </Sans>
        </div>
      </div>

      <div style={{position: 'absolute', left: x0, width: 860, top: top + 162, textAlign: 'center', lineHeight: 1.14}}>
        <Num size={106} color={V.goldHi} style={{display: 'block', textShadow: '0 0 40px rgba(233,201,135,0.45)'}}>
          Inkling 2 Mini
        </Num>
        <Serif size={66} w={900} color={V.cream} style={{display: 'block', marginTop: 10}}>
          24 层权重跑出 <span style={{color: V.goldHi}}>48 层深度</span>
        </Serif>
      </div>

      {/* Museum framed exhibition plate matching MiniMax H3 gallery prestige */}
      <div
        style={{
          position: 'absolute',
          left: x0,
          top: top + 416,
          width: 860,
          height: 580,
          background: '#11100E',
          outline: `3px solid ${V.gold}`,
          border: '12px solid #0C0B0A',
          boxSizing: 'border-box',
          boxShadow: '0 36px 70px rgba(0,0,0,0.75)',
          padding: '30px 34px',
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `2px solid ${V.wall2}`, paddingBottom: 18}}>
          <Serif size={38} w={900} color={V.goldHi}>循环架构 × 本地 20GB</Serif>
          <Mono size={28} color={V.cream}>6 + 3×12 + 6 = 48</Mono>
        </div>

        <div style={{display: 'flex', gap: 18, marginTop: 26}}>
          <div style={{flex: 1, background: '#1D1A16', border: `2px solid ${V.gold}`, padding: '20px 22px'}}>
            <Mono size={24} color={V.gold}>WEIGHTS / ACTIVE</Mono>
            <Num size={66} color={V.cream} style={{display: 'block', marginTop: 6}}>5.4B</Num>
            <Sans size={24} w={700} color={V.goldHi} style={{whiteSpace: 'nowrap'}}>26.4B 总重 · 32GB Mac 可跑</Sans>
          </div>
          <div style={{flex: 1, background: '#1D1A16', border: `2px solid ${V.gold}`, padding: '20px 22px'}}>
            <Mono size={24} color={V.gold}>VS QWEN3.8-27B</Mono>
            <Num size={66} color={V.goldHi} style={{display: 'block', marginTop: 6}}>2.8×</Num>
            <Sans size={24} w={700} color={V.cream} style={{whiteSpace: 'nowrap'}}>AA 同为 20 分 · 算力更省</Sans>
          </div>
        </div>

        <div style={{marginTop: 26, background: V.goldHi, padding: '20px 26px', color: '#1A1A1A'}}>
          <Serif size={32} w={900} color="#1A1A1A" style={{whiteSpace: 'nowrap'}}>
            正面对决：千问 3.8-27B ＆ Flash-Next (180B)
          </Serif>
          <Sans size={24} w={700} color="#3D342B" style={{display: 'block', marginTop: 8, whiteSpace: 'nowrap'}}>
            DeepSWE 48.2% vs 42.2% · 48 组缓存与 1M 显存避坑
          </Sans>
        </div>
      </div>

      <div style={{position: 'absolute', left: x0, width: 860, top: top + 1060, textAlign: 'center'}}>
        <Serif size={40} w={700} color={V.cream}>
          循环机理 · 跨轮路标 · 本地实测选型指南
        </Serif>
      </div>
    </AbsoluteFill>
  );
};
