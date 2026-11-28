// 7 · F 胶片暗房 · Local Mac/vLLM/SGLang entry points & live 48-KV 1M VRAM surge trap (Darkroom #0D0807).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats, useScene} from '@atv/lib/timing';
import {VS} from './common';
import {SafelightFlashIn, subStart, TitleMaskReveal, WarmExposeOut} from './transitions';

const {Abs, clamp01, DarkroomStage, DKicker, EASE, Grease, lerp, Mono, Num, prog, rise, Sans, Serif, shakeAt, slam, useSerif, useSub, V} = VS;

export const LocalDeploy: React.FC = () => {
  useSerif();
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();
  const sub = useSub();

  const b0 = b[0];
  const b1 = b[1];
  const b2 = b[2];

  const kvExplosionFrame = subStart(scene, 1, 1);
  const sh = shakeAt(frame, [kvExplosionFrame], 12);

  // Live KV memory bar surging from 32K -> 128K -> 1M (32.16 GiB) across Beat 1
  const kvSurge = b1 >= 0 ? EASE(prog(sub(1, 1), 24)) : 0;
  const currentGiB = (1.16 + 31.0 * kvSurge).toFixed(2);
  // Visual ratio relative to a 32GB VRAM card cap (32.16 GiB bursts slightly over 100%)
  const barPct = clamp01((1.16 + 31.0 * kvSurge) / 34.0) * 100;

  return (
    <DarkroomStage shake={sh}>
      <DKicker f={frame} x={100} y={332}>DEPLOYMENT AUDIT // 本地跑法 ＆ 1M 显存警示</DKicker>
      <Abs x={100} y={372} w={860}>
        <TitleMaskReveal f={frame} dur={12}>
          <Serif size={52} w={900} color={V.warm}>
            本地怎么跑？小心 <span style={{color: V.safe}}>1M 显存陷阱</span>
          </Serif>
        </TitleMaskReveal>
      </Abs>

      {/* BEAT 0: Mac Ollama/llama.cpp + GPU vLLM/SGLang dedicated images */}
      <Abs
        x={100}
        y={458}
        w={860}
        h={262}
        style={{
          background: 'rgba(26,17,16,0.92)',
          border: '2px solid rgba(255,177,153,0.42)',
          borderRadius: 16,
          padding: '18px 26px',
          boxSizing: 'border-box',
          ...rise(frame, 2, 14),
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Sans size={30} w={900} color={V.peach} style={{whiteSpace: 'nowrap'}}>已有现成本地入口（务必选 Mini 专用分支）</Sans>
        </div>
        <div style={{display: 'flex', gap: 16, marginTop: 16}}>
          <div style={{flex: 1, minWidth: 0, background: 'rgba(255,255,255,0.05)', border: '2px solid rgba(255,243,234,0.24)', borderRadius: 12, padding: '16px 20px', boxSizing: 'border-box'}}>
            <Sans size={28} w={900} color={V.warm}>32GB 苹果芯片 Mac</Sans>
            <Sans size={24} w={700} color={V.peach} style={{display: 'block', marginTop: 10}}>Ollama Preview · GGUF</Sans>
            <Sans size={24} w={600} color="#C9A89D" style={{display: 'block', marginTop: 6}}>llama.cpp b12600 已支持</Sans>
          </div>
          <div style={{flex: 1, minWidth: 0, background: 'rgba(255,90,60,0.1)', border: `2px solid ${V.safe}`, borderRadius: 12, padding: '16px 20px', boxSizing: 'border-box'}}>
            <Sans size={28} w={900} color={V.warm}>GPU / Linux 服务器</Sans>
            <Sans size={24} w={700} color={V.safe} style={{display: 'block', marginTop: 10}}>vLLM / SGLang 专用镜像</Sans>
            <Sans size={24} w={700} color={V.peach} style={{display: 'block', marginTop: 6}}>⚠ 老版 Small 分支不兼容</Sans>
          </div>
        </div>
      </Abs>

      {/* BEAT 1: Live 48-group KV BF16 memory explosion up to 32.16 GiB */}
      <Abs
        x={100}
        y={738}
        w={860}
        h={314}
        style={{
          background: 'rgba(26,17,16,0.95)',
          border: `3px solid ${b1 >= 0 ? V.safe : 'rgba(255,90,60,0.35)'}`,
          borderRadius: 16,
          padding: '20px 26px',
          boxSizing: 'border-box',
          opacity: b1 >= 0 ? clamp01(prog(b1, 12) * 2) : 0.25,
          transform: b1 >= 0 ? `translateY(${(1 - EASE(prog(b1, 14))) * 24}px)` : undefined,
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Sans size={30} w={900} color={V.safe} style={{whiteSpace: 'nowrap'}}>BF16 下 48 组逻辑 KV 缓存实算</Sans>
          <Mono size={24} color={V.peach} style={{whiteSpace: 'nowrap'}}>单序列 · 不含 20GB 权重</Mono>
        </div>

        <div style={{display: 'flex', gap: 14, marginTop: 16}}>
          {[
            ['32K 上下文', '约 1.16 GiB', 'rgba(255,243,234,0.28)', V.warm],
            ['128K 上下文', '约 4.16 GiB', 'rgba(255,177,153,0.45)', V.peach],
            ['1M 满载', '约 32.16 GiB', V.safe, V.safe],
          ].map(([len, mem, bd, col], idx) => (
            <div key={len} style={{flex: 1, minWidth: 0, background: idx === 2 ? 'rgba(255,90,60,0.16)' : 'rgba(255,255,255,0.04)', border: `2.5px solid ${bd}`, borderRadius: 10, padding: '14px 10px', textAlign: 'center'}}>
              <Sans size={24} w={700} color={V.warm}>{len}</Sans>
              <Sans size={30} w={900} color={col} style={{display: 'block', marginTop: 8}}>{mem}</Sans>
            </div>
          ))}
        </div>

        {/* Live surging VRAM bar crashing past 32GB boundary */}
        <div style={{marginTop: 18}}>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 8}}>
            <Sans size={24} w={800} color={V.peach}>KV 显存占用爬升示意</Sans>
            <Num size={32} color={kvSurge > 0.6 ? V.safe : V.warm}>{currentGiB} GiB / 32GB 红线</Num>
          </div>
          <div style={{position: 'relative', height: 32, background: '#261412', borderRadius: 8, overflow: 'hidden'}}>
            <div
              style={{
                height: '100%',
                width: `${barPct}%`,
                background: kvSurge > 0.55 ? `linear-gradient(90deg, ${V.peach}, ${V.safe})` : V.peach,
                boxShadow: kvSurge > 0.6 ? `0 0 20px ${V.safe}` : undefined,
              }}
            />
            <div style={{position: 'absolute', left: `${(32.0 / 34.0) * 100}%`, top: 0, bottom: 0, width: 4, background: '#FFFFFF'}} />
          </div>
        </div>
      </Abs>

      {/* BEAT 2: RTX 5090 32K–64K Reality Check */}
      {b2 >= 0 && (
        <Abs
          x={100}
          y={1070}
          w={860}
          h={168}
          style={{
            background: 'rgba(255,90,60,0.14)',
            border: `3px solid ${V.peach}`,
            borderRadius: 16,
            padding: '20px 28px',
            boxSizing: 'border-box',
            ...slam(b2, 4, 1.3),
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Sans size={32} w={900} color={V.warm}>RTX 5090 单卡官方配方：上限卡在 32K–64K</Sans>
          </div>
          <Sans size={26} w={700} color={V.peach} style={{display: 'block', marginTop: 14, whiteSpace: 'nowrap'}}>
            权重 (~20GB) ＋ KV 同卡抢显存，32GB 卡无法原生跑满 1M
          </Sans>
        </Abs>
      )}

      {/* Hand-drawn red grease-pencil oval circling the 1M = 32.16 GiB trap card */}
      {b1 >= 0 && <Grease cx={798} cy={862} rx={144} ry={58} p={prog(sub(1, 1), 18, 4)} color={V.safe} width={7} />}

      <SafelightFlashIn dur={10} />
      <WarmExposeOut win={10} />
    </DarkroomStage>
  );
};
