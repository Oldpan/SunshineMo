// 3 · X 数字粒子 · Block Attention Residuals, Rank-64 4-way cross-pass gates & Goodfire d2027 beacon (Particle #05090C).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats, useScene} from '@atv/lib/timing';
import {INK_POOL, PT, VS} from './common';
import {LaserScanWipeOut, ParticleAssembleIn, subStart, TitleMaskReveal} from './transitions';

const {clamp01, EASE, prog, rise, shakeAt, useSub} = VS;
const {Center, Field, G, Mono, Panel, Tag, Q} = PT;

const BLOCKS = [
  ['Block 0', 'Embed'],
  ['Block 1', '1–6 层'],
  ['Block 2', '7–12 层'],
  ['Block 3', '13–18 层'],
] as const;

export const AttnRes: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();
  const sub = useSub();

  const b1 = b[1];
  const b2 = b[2];
  const s10 = sub(1, 0);
  const s11 = sub(1, 1);
  const s20 = sub(2, 0);
  const s21 = sub(2, 1);

  const d2027PeakFrame = subStart(scene, 2, 1);
  const sh = shakeAt(frame, [d2027PeakFrame], 10);

  // Rank-64 gate live ratios smoothly oscillating so the mix equation breathes every frame
  const kappa = (1.18 + 0.32 * Math.sin(frame * 0.08)).toFixed(2);
  const gamma = (0.42 + 0.24 * Math.cos(frame * 0.08 + 0.8)).toFixed(2);
  const gateP = EASE(prog(s11, 18));

  // Goodfire d2027 lifecycle: surges high at Layer 18, spikes to 46%, then drops cleanly to 0 near Pass 3 end
  const b2Dur = scene.beats[2]?.duration ?? 240;
  const dCycle = b2 >= 0 ? Math.max(0, b2) : 0;
  const surge = EASE(prog(dCycle, 22, 4));
  const dropOff = b2 >= 0 ? EASE(prog(dCycle, 24, Math.max(48, b2Dur - 44))) : 0;
  const beaconPct = Math.round(46 * surge * (1 - dropOff));
  const beaconRMS = (32.4 * surge * (1 - dropOff)).toFixed(1);

  return (
    <Field pool={INK_POOL} bloom={0.8} shake={sh}>
      {/* Subtle dark backdrop behind headline so scrolling number rain never interferes */}
      <Center y={326}>
        <div style={{background: 'rgba(5,9,12,0.82)', borderRadius: 16, padding: '8px 20px', display: 'inline-block'}}>
          <Tag color={Q.green}>FIG.2 // BLOCK ATTNRES · CROSS-PASS RELAY</Tag>
        </div>
      </Center>
      <Center y={376}>
        <TitleMaskReveal f={frame} dur={12}>
          <G size={48} glow={0.45} color={Q.ink} style={{background: 'rgba(5,9,12,0.75)', padding: '2px 16px', borderRadius: 12}}>
            每轮从头起跑，线索如何跨轮接力？
          </G>
        </TitleMaskReveal>
      </Center>

      {/* PANEL 1: Block Attention Residuals (grounded from frame 0) */}
      <Panel
        x={100}
        y={456}
        w={860}
        h={210}
        color={Q.cyan}
        style={{padding: '18px 26px', background: 'rgba(6,16,12,0.93)', ...rise(frame, 2, 14)}}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Mono size={24} color={Q.cyan}>STEP 1 · 源自 KIMI · 每 6 层汇总成一块</Mono>
          <Mono size={24} color={Q.green}>BLOCK ATTNRES</Mono>
        </div>
        <div style={{display: 'flex', gap: 14, marginTop: 18}}>
          {BLOCKS.map(([title, rngLabel], i) => {
            const p = prog(frame, 10, 4 + i * 4);
            const activeTarget = b1 >= 0 && i >= 2;
            const pulse = activeTarget ? 0.55 + 0.45 * Math.sin(frame / 5 - i) : 0;
            return (
              <div
                key={title}
                style={{
                  flex: 1,
                  minWidth: 0,
                  background: activeTarget ? `rgba(0,255,163,${0.12 + 0.14 * pulse})` : 'rgba(79,227,255,0.08)',
                  border: `2.5px solid ${activeTarget ? Q.green : Q.cyan}`,
                  borderRadius: 14,
                  padding: '14px 10px',
                  textAlign: 'center',
                  opacity: p,
                  transform: `translateY(${(1 - EASE(p)) * 18}px)`,
                }}
              >
                <Mono size={24} color={activeTarget ? Q.green : Q.cyan}>{title}</Mono>
                <G size={28} color={Q.ink} style={{display: 'block', marginTop: 6}}>{rngLabel}</G>
              </div>
            );
          })}
        </div>
      </Panel>

      {/* PANEL 2: Q/K/V/MoE 4-Way Read + Rank-64 Gate Controller */}
      <Panel
        x={100}
        y={686}
        w={860}
        h={254}
        hot={b1 >= 0}
        color={b1 >= 0 ? Q.green : Q.deep}
        style={{
          padding: '18px 26px',
          background: 'rgba(6,16,12,0.94)',
          opacity: b1 >= 0 ? clamp01(prog(b1, 12) * 2.2) : 0.36,
          transform: b1 >= 0 ? `translateY(${(1 - EASE(prog(b1, 14))) * 20}px)` : undefined,
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Mono size={24} color={Q.green}>STEP 2 · 4-WAY CROSS-PASS GATING</Mono>
          <span style={{background: 'rgba(0,255,163,0.16)', border: `2px solid ${Q.green}`, borderRadius: 8, padding: '2px 12px'}}>
            <Mono size={24} color={Q.green}>RANK-64 门控</Mono>
          </span>
        </div>

        <div style={{display: 'flex', gap: 14, marginTop: 16}}>
          {['Q 读上轮', 'K 读上轮', 'V 读上轮', 'MoE 读上轮'].map((label, i) => {
            const p = b1 >= 0 ? prog(s10, 10, i * 3) : 0.6;
            const flow = b1 >= 0 ? 0.5 + 0.5 * Math.sin(frame / 4.5 - i * 0.8) : 0;
            return (
              <div
                key={label}
                style={{
                  flex: 1,
                  minWidth: 0,
                  background: `rgba(0,255,163,${0.10 + 0.14 * flow})`,
                  border: `2.5px solid ${Q.green}`,
                  borderRadius: 12,
                  padding: '12px 6px',
                  textAlign: 'center',
                  opacity: p,
                  transform: `scale(${0.88 + 0.12 * EASE(p)})`,
                }}
              >
                <G size={28} color={Q.green}>{label}</G>
              </div>
            );
          })}
        </div>

        <div style={{marginTop: 18, background: 'rgba(5,9,12,0.88)', border: `1.5px solid ${Q.deep}`, borderRadius: 12, padding: '12px 18px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <G size={26} color={Q.ink}>
              x′ = <span style={{color: Q.cyan}}>κ({kappa})</span>·输入 + <span style={{color: Q.green}}>γ({gamma})</span>·跨轮消息
            </G>
            <Mono size={24} color={Q.mint}>动态混入</Mono>
          </div>
          <div style={{marginTop: 10, height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.08)', display: 'flex', overflow: 'hidden'}}>
            <div style={{width: `${58 * gateP}%`, background: Q.cyan}} />
            <div style={{width: `${(22 + 12 * Math.sin(frame * 0.08)) * gateP}%`, background: Q.green}} />
          </div>
        </div>
      </Panel>

      {/* PANEL 3: Goodfire d2027 Beacon Dimension Oscilloscope (opaque background blocks rain bleed!) */}
      <Panel
        x={100}
        y={960}
        w={860}
        h={272}
        hot={b2 >= 0}
        color={beaconPct > 10 ? Q.yellow : Q.deep}
        style={{
          padding: '18px 26px',
          background: 'rgba(6,16,12,0.95)',
          opacity: b2 >= 0 ? clamp01(prog(b2, 12) * 2.2) : 0.34,
          transform: b2 >= 0 ? `translateY(${(1 - EASE(prog(b2, 14))) * 20}px)` : undefined,
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Mono size={24} color={Q.yellow}>GOODFIRE 实测 · 第 2027 维路标灯</Mono>
          <span style={{border: `2px solid ${beaconPct > 10 ? Q.red : Q.dim}`, borderRadius: 8, padding: '2px 12px', background: beaconPct > 10 ? 'rgba(255,59,107,0.16)' : undefined}}>
            <Mono size={24} color={beaconPct > 10 ? Q.red : Q.mint}>
              {beaconPct > 10 ? `第 18 层亮灯指路` : b2 >= 0 && dropOff > 0.5 ? `三轮结束 · 自动清零` : `STANDBY`}
            </Mono>
          </span>
        </div>

        <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 16}}>
          <div style={{minWidth: 210}}>
            <G size={64} num color={Q.yellow} glow={beaconPct > 10 ? 0.9 : 0.2}>d2027</G>
            <Mono size={24} color={Q.mint} style={{display: 'block', marginTop: 6}}>
              RMS +{beaconRMS}
            </Mono>
          </div>

          <div style={{flex: 1, minWidth: 0}}>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 8}}>
              <G size={26} color={Q.ink}>单维占整向量的平方范数</G>
              <G size={34} num color={beaconPct > 10 ? Q.red : Q.mint}>{beaconPct}%</G>
            </div>
            <div style={{height: 68, display: 'flex', alignItems: 'flex-end', gap: 6, background: 'rgba(5,9,12,0.88)', borderRadius: 10, padding: '8px 12px'}}>
              {Array.from({length: 24}, (_, i) => {
                const isBeacon = i === 15;
                const h = isBeacon
                  ? Math.max(6, (beaconPct / 46) * 52)
                  : 6 + 6 * Math.abs(Math.sin(frame * 0.12 + i * 0.7));
                return (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: h,
                      borderRadius: 3,
                      background: isBeacon ? (beaconPct > 10 ? Q.red : Q.green) : 'rgba(79,227,255,0.42)',
                      boxShadow: isBeacon && beaconPct > 10 ? `0 0 16px ${Q.red}` : undefined,
                    }}
                  />
                );
              })}
            </div>
            <G size={24} color={Q.mint} style={{display: 'block', marginTop: 8}}>
              {dropOff > 0.4 ? '指路第 2/3 轮直读 Block 3 → 完成自动归零' : '跑到 18 层瞬间亮起 → 引导跨轮读取 Block 3'}
            </G>
          </div>
        </div>
      </Panel>

      {s20 >= 0 && s20 < 30 && <VS.Ring x={210} y={1090} f={s20} color={Q.yellow} max={280} width={7} />}
      {s21 >= 0 && s21 < 28 && <VS.Sparkles x={850} y={1030} f={s21} n={7} color={Q.yellow} r={90} />}

      <ParticleAssembleIn dur={12} />
      <LaserScanWipeOut win={10} />
    </Field>
  );
};
