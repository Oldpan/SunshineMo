// 8 · E 杂志编辑排版 · Structural takeaway, honest choice guide & MiniMax-H3 hexagonal iris close (Editorial #F6F3EC).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats, useScene} from '@atv/lib/timing';
import {VS} from './common';
import {CameraIrisClose, TitleMaskReveal, WarmExposeIn} from './transitions';

const {Abs, clamp01, EASE, EditorialStage, EKicker, Mono, prog, rise, Sans, Serif, slam, useSerif, useSub, V} = VS;

const PILLARS = [
  ['01', '模型能力', '代码 Agent / 长文'],
  ['02', '权重体积', '26.4B · 20GB 装下'],
  ['03', '计算深度', '7–18 层跑 3× = 48 步'],
] as const;

export const Outro: React.FC = () => {
  useSerif();
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();
  const sub = useSub();

  const b0 = b[0];
  const b1 = b[1];
  const s11 = sub(1, 1);
  const s12 = sub(1, 2);

  // Clean fade-down of body right as iris finishes shutting in final frames
  const irisStart = Math.max(0, scene.duration - 52);
  const signFade = 1 - prog(frame - irisStart, 18);

  return (
    <EditorialStage masthead="">
      <div style={{opacity: Math.max(0.05, signFade)}}>
        <EKicker f={frame} y={332}>VERDICT // 架构解耦 · 按需选型</EKicker>
        <Abs x={100} y={376} w={860}>
          <TitleMaskReveal f={frame} dur={12} underline={V.red} underlineW={280}>
            <Serif size={54} w={900} color={V.ink}>
              能力 · 体积 · 深度，首次拆开设计
            </Serif>
          </TitleMaskReveal>
        </Abs>

        {/* BEAT 0: 3-Pillar Decoupling Strip (grounded from frame 0) */}
        <Abs x={100} y={468} w={860} h={172} style={{display: 'flex', gap: 16}}>
          {PILLARS.map(([num, title, desc], idx) => {
            const p = prog(frame, 12, idx * 5);
            const spread = (idx - 1) * 14 * (1 - EASE(p));
            return (
              <div
                key={num}
                style={{
                  flex: 1,
                  minWidth: 0,
                  background: '#FFFFFF',
                  borderTop: `5px solid ${idx === 2 ? V.red : V.ink}`,
                  borderRight: `2px solid ${V.rule}`,
                  borderBottom: `2px solid ${V.rule}`,
                  borderLeft: `2px solid ${V.rule}`,
                  padding: '16px 18px',
                  boxSizing: 'border-box',
                  boxShadow: '6px 6px 0 rgba(22,22,22,0.08)',
                  opacity: p,
                  transform: `translateX(${spread}px) translateY(${(1 - EASE(p)) * 18}px)`,
                }}
              >
                <Mono size={24} color={idx === 2 ? V.red : V.grey}>{num}</Mono>
                <Serif size={32} w={900} color={V.ink} style={{display: 'block', marginTop: 6}}>{title}</Serif>
                <Sans size={24} w={600} color={V.grey} style={{display: 'block', marginTop: 8}}>{desc}</Sans>
              </div>
            );
          })}
        </Abs>

        {/* BEAT 1: Verdict Cards (Mini vs Flash-Next) + 老潘 Sign-Off */}
        <Abs
          x={100}
          y={666}
          w={860}
          h={174}
          style={{
            border: `3px solid ${V.ink}`,
            background: V.ink,
            padding: '22px 28px',
            boxSizing: 'border-box',
            boxShadow: '8px 8px 0 rgba(22,22,22,0.16)',
            opacity: b1 >= 0 ? clamp01(prog(b1, 12) * 2) : 0.30,
            transform: b1 >= 0 ? `translateY(${(1 - EASE(prog(b1, 14))) * 22}px)` : undefined,
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16}}>
            <Serif size={34} w={900} color={V.paper} style={{whiteSpace: 'nowrap'}}>32GB 本地偏爱代码 Agent → 选 Mini</Serif>
            <Mono size={24} color="#FFD23F" style={{whiteSpace: 'nowrap'}}>LOCAL 20GB</Mono>
          </div>
          <Sans size={26} w={700} color="#CFC8BC" style={{display: 'block', marginTop: 14}}>
            等效只算 5.4B · DeepSWE 48.2% · 单任务总计算量省约 2.8 倍
          </Sans>
        </Abs>

        <Abs
          x={100}
          y={860}
          w={860}
          h={174}
          style={{
            border: `3px solid ${V.ink}`,
            background: '#FFFFFF',
            padding: '22px 28px',
            boxSizing: 'border-box',
            boxShadow: '8px 8px 0 rgba(22,22,22,0.12)',
            opacity: s11 >= 0 ? clamp01(prog(s11, 12) * 2) : 0.30,
            transform: s11 >= 0 ? `translateY(${(1 - EASE(prog(s11, 14))) * 22}px)` : undefined,
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16}}>
            <Serif size={34} w={900} color={V.red} style={{whiteSpace: 'nowrap'}}>128GB 求稳全能天花板 → Flash-Next</Serif>
            <Mono size={24} color={V.grey} style={{whiteSpace: 'nowrap'}}>AA 29 分</Mono>
          </div>
          <Sans size={26} w={700} color={V.ink} style={{display: 'block', marginTop: 14}}>
            大内存可常驻约 180B，闭卷知识与中文多约束输出依然最稳
          </Sans>
        </Abs>

        <Abs x={100} y={1064} w={860 * (s11 >= 0 ? EASE(prog(s11, 18)) : 0.2)} h={4} style={{background: V.red}} />

        <Abs x={100} y={1094} w={860} style={{textAlign: 'center', ...(s12 >= 0 ? slam(s12, 0, 1.2) : rise(b1, 12, 16))}}>
          <Serif size={56} w={900} color={V.ink} style={{display: 'block'}}>我是老潘</Serif>
          <Sans size={34} w={800} color={V.red} style={{display: 'block', marginTop: 10}}>
            我们下期见！
          </Sans>
        </Abs>
      </div>

      <WarmExposeIn dur={8} />
      <CameraIrisClose closeDur={44} />
    </EditorialStage>
  );
};
