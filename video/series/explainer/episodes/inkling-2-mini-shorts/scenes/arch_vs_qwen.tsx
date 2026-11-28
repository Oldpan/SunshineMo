// 5 · E 杂志编辑排版 · Architecture comparison vs Qwen3.8-27B & Qwen3.8-Flash-Next (Editorial #F6F3EC).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {VS} from './common';
import {EditorialSlideIn, MatchCutPushOut, TitleMaskReveal} from './transitions';

const {Abs, clamp01, EASE, EditorialStage, EKicker, Grease, Mono, Num, prog, rise, Sans, Serif, slam, useSerif, V} = VS;

export const ArchVsQwen: React.FC = () => {
  useSerif();
  const frame = useCurrentFrame();
  const b = useBeats();

  const b1 = b[1];
  const b2 = b[2];

  const bar27 = EASE(prog(frame, 20, 4));
  const bar180 = b1 >= 0 ? EASE(prog(b1, 22, 4)) : 0;
  const barMini = b2 >= 0 ? EASE(prog(b2, 20, 4)) : 0;

  return (
    <EditorialStage masthead="">
      <EKicker f={frame} y={332}>ARCHITECTURE SHOWDOWN · 三条路线横评</EKicker>
      <Abs x={100} y={376} w={860}>
        <TitleMaskReveal f={frame} dur={12} underline={V.red} underlineW={280}>
          <Serif size={52} w={900} color={V.ink}>
            对比两款千问 · 三条路线高下立判
          </Serif>
        </TitleMaskReveal>
      </Abs>

      {/* CARD 1 (Beat 0): Qwen3.8-27B Dense — grounded cleanly from frame 0 */}
      <Abs
        x={100}
        y={466}
        w={860}
        h={186}
        style={{
          background: '#FFFFFF',
          borderTop: `5px solid ${V.ink}`,
          borderRight: `2px solid ${V.rule}`,
          borderBottom: `2px solid ${V.rule}`,
          borderLeft: `2px solid ${V.rule}`,
          padding: '18px 26px',
          boxSizing: 'border-box',
          boxShadow: '6px 6px 0 rgba(22,22,22,0.08)',
          ...rise(frame, 2, 14),
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16}}>
          <Serif size={34} w={900} color={V.ink} style={{whiteSpace: 'nowrap'}}>Qwen3.8-27B · 稠密全量</Serif>
          <Mono size={24} color={V.grey} style={{whiteSpace: 'nowrap', letterSpacing: 0.5}}>64 层顺序 · DeltaNet</Mono>
        </div>
        <Sans size={26} w={700} color={V.grey} style={{display: 'block', marginTop: 8}}>
          每个字都跑满 27B 稠密激活 · Gated DeltaNet 控长文
        </Sans>
        <div style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 14}}>
          <div style={{flex: 1, height: 22, background: '#EAE4D9', borderRadius: 4, overflow: 'hidden'}}>
            <div style={{height: '100%', width: `${82 * bar27}%`, background: '#4A4640'}} />
          </div>
          <Mono size={24} color={V.ink} style={{whiteSpace: 'nowrap', letterSpacing: 0.5}}>激活 27B (100%)</Mono>
        </div>
      </Abs>

      {/* CARD 2 (Beat 1): Qwen3.8-Flash-Next (fixed zero text collision!) */}
      <Abs
        x={100}
        y={672}
        w={860}
        h={198}
        style={{
          background: '#FFFFFF',
          borderTop: `5px solid ${b1 >= 0 ? '#1F4B7A' : V.ink}`,
          borderRight: `2px solid ${V.rule}`,
          borderBottom: `2px solid ${V.rule}`,
          borderLeft: `2px solid ${V.rule}`,
          padding: '18px 26px',
          boxSizing: 'border-box',
          boxShadow: '6px 6px 0 rgba(22,22,22,0.08)',
          opacity: b1 >= 0 ? clamp01(prog(b1, 12) * 2.2) : 0.34,
          transform: b1 >= 0 ? `translateY(${(1 - EASE(prog(b1, 14))) * 22}px)` : undefined,
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16}}>
          <Serif size={34} w={900} color="#1F4B7A" style={{whiteSpace: 'nowrap'}}>Qwen3.8-Flash-Next</Serif>
          <Mono size={24} color={V.grey} style={{whiteSpace: 'nowrap', letterSpacing: 0.5}}>总重 ≈180B · 6B 激活</Mono>
        </div>
        <Sans size={26} w={700} color={V.grey} style={{display: 'block', marginTop: 8}}>
          125B 主体 + 51B 词表 + 4B 预测头（本地门槛极高）
        </Sans>
        <div style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 14}}>
          <div style={{flex: 1, height: 22, background: '#EAE4D9', borderRadius: 4, display: 'flex', overflow: 'hidden'}}>
            <div style={{width: `${(125 / 180) * 100 * bar180}%`, background: '#1F4B7A'}} />
            <div style={{width: `${(51 / 180) * 100 * bar180}%`, background: '#5A85B5'}} />
            <div style={{width: `${(4 / 180) * 100 * bar180}%`, background: V.red}} />
          </div>
          <Mono size={24} color="#1F4B7A" style={{whiteSpace: 'nowrap', letterSpacing: 0.5}}>总参数 180B</Mono>
        </div>
      </Abs>

      {/* CARD 3 (Beat 2): Inkling 2 Mini 26.4B vs 180B */}
      <Abs
        x={100}
        y={890}
        w={860}
        h={206}
        style={{
          background: '#FFF8EA',
          borderTop: `6px solid ${V.red}`,
          borderRight: `3px solid ${V.red}`,
          borderBottom: `3px solid ${V.red}`,
          borderLeft: `3px solid ${V.red}`,
          padding: '18px 26px',
          boxSizing: 'border-box',
          boxShadow: '8px 8px 0 rgba(178,42,29,0.2)',
          opacity: b2 >= 0 ? clamp01(prog(b2, 12) * 2.2) : 0.34,
          transform: b2 >= 0 ? `translateY(${(1 - EASE(prog(b2, 14))) * 22}px)` : undefined,
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16}}>
          <Serif size={34} w={900} color={V.red} style={{whiteSpace: 'nowrap'}}>Inkling 2 Mini · 轻装循环</Serif>
          <Mono size={24} color={V.red} style={{whiteSpace: 'nowrap', letterSpacing: 0.5}}>总重 26.4B · 5.4B 激活</Mono>
        </div>
        <Sans size={26} w={800} color={V.ink} style={{display: 'block', marginTop: 8}}>
          激活接近 Flash-Next，但总权重缩小至近七分之一！
        </Sans>
        <div style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 14}}>
          <div style={{flex: 1, height: 24, background: '#EFE6D5', borderRadius: 4, overflow: 'hidden', position: 'relative'}}>
            <div style={{height: '100%', width: `${(26.4 / 180) * 100 * barMini}%`, background: V.red}} />
          </div>
          <Mono size={24} color={V.red} style={{whiteSpace: 'nowrap', letterSpacing: 0.5}}>26.4B / 180B</Mono>
        </div>
      </Abs>

      {/* Bottom punchy broadsheet verdict */}
      {b2 >= 0 && (
        <Abs x={100} y={1122} w={860} h={108} style={{background: V.ink, padding: '20px 28px', boxSizing: 'border-box', boxShadow: '6px 6px 0 rgba(178,42,29,0.3)', ...slam(b2, 6, 1.35)}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Sans size={30} w={900} color={V.paper} style={{whiteSpace: 'nowrap'}}>
              同为 5–6B 单字激活 · <span style={{color: '#FFD23F'}}>本地内存门槛差出好几档</span>
            </Sans>
            <Num size={40} color="#FFD23F">≈ 7×</Num>
          </div>
        </Abs>
      )}

      {/* Cleanly frames "26.4B / 180B" right metric with full border & digit clearance */}
      {b2 >= 0 && <Grease cx={841} cy={1028} rx={110} ry={26} p={prog(b2, 18, 6)} color={V.red} width={5.5} />}

      <EditorialSlideIn dur={10} />
      <MatchCutPushOut win={10} />
    </EditorialStage>
  );
};
