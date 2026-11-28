// 1 · G 展厅画廊 · Opening hook (Gallery Dark Bronze × Gold) with real kinetic mechanisms and ZoomWarpOut into Blueprint.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useBeats, useScene} from '@atv/lib/timing';
import {VS} from './common';
import {subStart, TitleMaskReveal, warpOutTransform, ZoomWarpOut} from './transitions';

const {Abs, Burst, Center, clamp01, EASE, GalleryStage, GKicker, lerp, Mono, Num, pop, prog, rise, Ring, Sans, Serif, shakeAt, slam, Sparkles, useSerif, useSub, V} = VS;

const PANEL_STYLE: React.CSSProperties = {
  background: '#11100E',
  outline: `3px solid ${V.gold}`,
  border: '10px solid #0C0B0A',
  boxSizing: 'border-box',
  boxShadow: '0 32px 64px rgba(0,0,0,0.72)',
};

export const Hook: React.FC = () => {
  useSerif();
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();
  const sub = useSub();

  // Beat 0 sub-chunks
  const s00 = sub(0, 0);
  const s01 = sub(0, 1);
  const s02 = sub(0, 2);
  const s03 = sub(0, 3);
  // Beat 1 sub-chunks
  const s11 = sub(1, 1);
  const s12 = sub(1, 2);
  const s13 = sub(1, 3);
  // Beat 2 sub-chunks
  const s20 = sub(2, 0);
  const s21 = sub(2, 1);
  const s22 = sub(2, 2);

  // Screen shakes synced to exact scene-local sub-chunk impact frames
  const hitFrames = [subStart(scene, 0, 1), subStart(scene, 1, 3)];
  const sh = shakeAt(frame, hitFrames, 12);

  // Beat crossfades (clean handoff without cluttering the stage)
  const b0Exit = 1 - prog(b[1], 10);
  const b1Enter = prog(b[1], 10);
  const b1Exit = 1 - prog(b[2], 10);
  const b2Enter = prog(b[2], 10);

  // Outgoing warp transform focused on Strip 1's glowing 3-loop emblem (850, 594)
  const warp = warpOutTransform(frame, scene.duration, 10);
  const warpCx = 850;
  const warpCy = 594;

  // Dynamic numbers & animations for Beat 0
  const layerCount = Math.round(24 * EASE(prog(s00, 18)));
  const depthProg = EASE(prog(s01, 22));
  const depthCount = Math.round(lerp(24, 48, depthProg));
  const memProg = EASE(prog(s02, 22, 2));
  const memGB = Math.round(20 * memProg);
  const memRatio = 0.625 * memProg; // ~20GB / 32GB

  // Dynamic numbers & bar duel for Beat 1
  const miniBarP = EASE(prog(s11, 20));
  const qwenBarP = EASE(prog(s12, 24));
  const targetHit = EASE(prog(s12, 12, 10));

  return (
    <GalleryStage spot={780} shake={sh}>
      <AbsoluteFill
        style={{
          transform: warp.scale > 1 ? `scale(${warp.scale})` : undefined,
          transformOrigin: `${warpCx}px ${warpCy}px`,
          opacity: warp.fadeOut,
        }}
      >
        {/* Top Kicker + animated gold rule */}
        <GKicker f={frame} y={330}>
          THINKING MACHINES · 2026.11.20 · 开源
        </GKicker>
        <Abs x={120} y={372} w={840 * EASE(prog(frame, 18))} h={2} style={{background: `linear-gradient(90deg, transparent, ${V.goldHi}, transparent)`, opacity: 0.75}} />

        {/* ============================= BEAT 0: 24 -> 48 & 20GB in 32GB Mac ============================= */}
        {b0Exit > 0.01 && (
          <div style={{opacity: b0Exit}}>
            {/* Headline flips smoothly from "24 物理层权重" to "24层 → 48层深度" on sub(0,1) */}
            <Center y={394} style={{opacity: s01 >= 0 ? 1 - prog(s01, 8) : 1}}>
              <TitleMaskReveal f={s00} dur={12}>
                <Serif size={52} w={800} color={V.cream}>
                  物理权重仅 <span style={{color: V.goldHi, fontFamily: VS.FONT_NUM, fontSize: 66}}>{layerCount}</span> 层
                </Serif>
              </TitleMaskReveal>
            </Center>

            {s01 >= 0 && (
              <Center y={388}>
                <div style={slam(s01, 0, 1.7)}>
                  <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 18}}>
                    <Num size={62} color={V.cream}>24 层</Num>
                    <Sans size={44} w={900} color={V.gold}>→</Sans>
                    <Num size={108} color={V.goldHi} style={{textShadow: '0 0 36px rgba(233,201,135,0.48)'}}>
                      {depthCount} 层深度
                    </Num>
                  </div>
                </div>
              </Center>
            )}

            {/* Left visual: 24 physical layers blade stack (middle 12 light up gold on sub(0,1)) */}
            <Abs x={110} y={536} w={406} h={348} style={{...PANEL_STYLE, padding: '20px 22px', ...rise(s00, 2, 16)}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8}}>
                <Mono size={24} color={V.gold} style={{letterSpacing: 1, whiteSpace: 'nowrap'}}>PHYSICAL · 24层</Mono>
                {s01 >= 0 && (
                  <span style={{background: 'rgba(233,201,135,0.2)', border: `2px solid ${V.goldHi}`, borderRadius: 8, padding: '2px 10px', whiteSpace: 'nowrap', ...pop(s01, 4)}}>
                    <Mono size={24} color={V.goldHi} style={{letterSpacing: 1}}>中段 ×3</Mono>
                  </span>
                )}
              </div>
              <div style={{marginTop: 14, display: 'flex', flexDirection: 'column', gap: 4}}>
                {Array.from({length: 24}, (_, i) => {
                  const rowIn = prog(s00, 8, i * 0.65);
                  const isMid = i >= 6 && i < 18;
                  const pulse = isMid && s01 >= 0 ? 0.55 + 0.45 * Math.sin(frame / 4 - i * 0.45) : 0;
                  const bg = isMid && s01 >= 0 ? `rgba(233,201,135,${0.35 + pulse * 0.55})` : 'rgba(244,236,216,0.22)';
                  return (
                    <div
                      key={i}
                      style={{
                        height: 6,
                        width: `${100 * rowIn}%`,
                        borderRadius: 3,
                        background: bg,
                        boxShadow: isMid && s01 >= 0 ? '0 0 8px rgba(233,201,135,0.45)' : undefined,
                      }}
                    />
                  );
                })}
              </div>
            </Abs>

            {/* Right visual: 48 logical steps unfolding at sub(0,1) */}
            <Abs x={544} y={536} w={406} h={348} style={{...PANEL_STYLE, padding: '20px 24px', ...(s01 >= 0 ? pop(s01, 2, 0.88) : {opacity: 0.28})}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <Mono size={24} color={s01 >= 0 ? V.goldHi : '#7A7267'}>EXECUTION · 48 步</Mono>
                <Num size={36} color={V.goldHi}>{s01 >= 0 ? `${depthCount}` : '--'}</Num>
              </div>
              <div style={{marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 12px'}}>
                {Array.from({length: 48}, (_, i) => {
                  const appear = s01 >= 0 ? prog(s01, 6, i * 0.42) : 0;
                  const isLoopZone = i >= 6 && i < 42;
                  const sweep = isLoopZone && s01 >= 0 ? 0.5 + 0.5 * Math.sin(frame / 3.2 - i * 0.35) : 0;
                  return (
                    <div
                      key={i}
                      style={{
                        height: 6,
                        borderRadius: 3,
                        opacity: 0.14 + 0.86 * appear,
                        background: isLoopZone ? V.goldHi : V.cream,
                        transform: `scaleX(${0.2 + 0.8 * appear})`,
                        transformOrigin: 'left center',
                        filter: sweep > 0.7 ? 'brightness(1.25)' : undefined,
                      }}
                    />
                  );
                })}
              </div>
            </Abs>

            {/* Bottom Mac 32GB / ~20GB Live Fill Card */}
            {s02 >= 0 && (
              <Abs x={110} y={912} w={840} h={316} style={{...PANEL_STYLE, padding: '24px 30px', ...rise(s02, 0, 22)}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <TitleMaskReveal f={s02} dur={12}>
                    <Num size={52} color={V.goldHi} style={{textShadow: '0 0 24px rgba(233,201,135,0.35)'}}>
                      Inkling 2 Mini
                    </Num>
                  </TitleMaskReveal>
                  <div style={{background: 'rgba(233,201,135,0.16)', border: `2px solid ${V.gold}`, borderRadius: 10, padding: '6px 16px', ...pop(s02, 4)}}>
                    <Mono size={26} color={V.goldHi}>权重体积 ≈ {memGB} GB</Mono>
                  </div>
                </div>

                {/* Live 32GB Mac Memory Chassis Meter */}
                <div style={{marginTop: 22}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 8}}>
                    <Sans size={24} w={700} color={V.cream}>32 GB Mac 统一内存占用示意</Sans>
                    <Mono size={24} color={V.gold}>0 → ~20 GB / 32 GB</Mono>
                  </div>
                  <div style={{position: 'relative', height: 48, width: '100%', background: '#1D1915', border: `2px solid ${V.wall2}`, borderRadius: 12, overflow: 'hidden'}}>
                    <div
                      style={{
                        height: '100%',
                        width: `${memRatio * 100}%`,
                        background: `linear-gradient(90deg, ${V.gold}, ${V.goldHi})`,
                        boxShadow: '0 0 22px rgba(233,201,135,0.55)',
                      }}
                    />
                    <div style={{position: 'absolute', left: `${62.5}%`, top: 0, bottom: 0, width: 3, background: '#FFF'}} />
                  </div>
                </div>

                {/* Beat sub(0,3): 32GB Mac fits! */}
                {s03 >= 0 && (
                  <div style={{marginTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', ...rise(s03, 0, 16)}}>
                    <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                      <span style={{background: V.goldHi, color: '#161412', borderRadius: 8, padding: '4px 14px', fontFamily: VS.FONT_ZH, fontWeight: 900, fontSize: 26}}>
                        32GB Mac 直接跑
                      </span>
                      <Sans size={26} w={700} color={V.cream}>留有充足 KV 缓存空间</Sans>
                    </div>
                    <Mono size={24} color={V.gold}>26.4B 总参</Mono>
                  </div>
                )}
              </Abs>
            )}

            {s01 >= 0 && s01 < 36 && <Ring x={540} y={530} f={s01} color={V.goldHi} max={460} width={8} />}
            {s01 >= 0 && s01 < 36 && <Burst x={540} y={520} f={s01} n={16} spread={210} colors={[V.goldHi, V.gold, V.cream]} size={12} />}
            {s01 >= 0 && s01 < 28 && <Sparkles x={860} y={440} f={s01} n={6} color={V.goldHi} r={95} />}
          </div>
        )}

        {/* ============================= BEAT 1: 5.4B vs 27B & 2.8x Savings ============================= */}
        {b[1] >= 0 && b1Exit > 0.01 && (
          <div style={{opacity: b1Enter * b1Exit}}>
            <Abs x={110} y={396} w={840}>
              <TitleMaskReveal f={b[1]} dur={14} underline={V.goldHi} underlineW={320}>
                <Serif size={58} w={900} color={V.cream}>
                  反直觉：算一半不到，直接追平
                </Serif>
              </TitleMaskReveal>
            </Abs>

            {/* Dual efficiency bar duel */}
            <Abs x={110} y={512} w={840} h={382} style={{...PANEL_STYLE, padding: '26px 32px', ...rise(b[1], 4, 18)}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <Mono size={24} color={V.gold}>ACTIVE COMPUTE vs AA SCORE</Mono>
                <span style={{background: 'rgba(233,201,135,0.18)', border: `2px solid ${V.goldHi}`, borderRadius: 8, padding: '4px 12px'}}>
                  <Sans size={24} w={800} color={V.goldHi}>AA 综合指数同为 20 分</Sans>
                </span>
              </div>

              {/* Dashed target pin line on right */}
              <div style={{position: 'relative', marginTop: 26, height: 248}}>
                <div style={{position: 'absolute', right: 32, top: 0, bottom: 0, borderRight: `3px dashed ${V.goldHi}`, opacity: 0.7}} />

                {/* Row 1: Inkling 2 Mini 5.4B */}
                <div style={{marginBottom: 34}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingRight: 48}}>
                    <Sans size={30} w={800} color={V.goldHi}>Inkling 2 Mini（等效激活）</Sans>
                    <Num size={42} color={V.goldHi}>{(5.4 * miniBarP).toFixed(1)}B</Num>
                  </div>
                  <div style={{position: 'relative', marginTop: 10, height: 48, background: '#1C1814', borderRadius: 10, overflow: 'hidden'}}>
                    <div
                      style={{
                        height: '100%',
                        width: `${145 * miniBarP}px`,
                        background: `linear-gradient(90deg, ${V.gold}, ${V.goldHi})`,
                        borderRadius: 10,
                        boxShadow: '0 0 24px rgba(233,201,135,0.6)',
                      }}
                    />
                    {/* Target laser bridging from short bar to AA=20 finish line */}
                    {miniBarP > 0.2 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 145 * miniBarP,
                          top: 22,
                          height: 4,
                          width: Math.max(0, (710 - 145 * miniBarP) * EASE(prog(s11, 14, 6))),
                          background: `repeating-linear-gradient(90deg, ${V.goldHi} 0 12px, transparent 12px 22px)`,
                        }}
                      />
                    )}
                    {targetHit > 0.2 && (
                      <div style={{position: 'absolute', right: 20, top: 10, width: 28, height: 28, borderRadius: 14, background: V.goldHi, transform: `scale(${targetHit})`}} />
                    )}
                  </div>
                </div>

                {/* Row 2: Qwen3.8-27B 27B Dense */}
                <div>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingRight: 48}}>
                    <Sans size={30} w={700} color={V.cream}>Qwen3.8-27B（稠密全参激活）</Sans>
                    <Num size={40} color="#C7BFB0">{(27.0 * qwenBarP).toFixed(1)}B</Num>
                  </div>
                  <div style={{position: 'relative', marginTop: 10, height: 48, background: '#1C1814', borderRadius: 10, overflow: 'hidden'}}>
                    <div
                      style={{
                        height: '100%',
                        width: `${688 * qwenBarP}px`,
                        background: '#6D655B',
                        borderRadius: 10,
                      }}
                    />
                  </div>
                </div>
              </div>
            </Abs>

            {/* Impact callout: 2.8x compute savings */}
            {s13 >= 0 && (
              <Abs x={110} y={922} w={840} h={286} style={{...PANEL_STYLE, outline: `4px solid ${V.goldHi}`, background: '#171410', padding: '26px 32px', ...slam(s13, 0, 1.55)}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 28, height: '100%'}}>
                  <div style={{minWidth: 260, textAlign: 'center', borderRight: `2px solid ${V.wall2}`, paddingRight: 24}}>
                    <Mono size={24} color={V.gold}>TOTAL COMPUTE</Mono>
                    <Num size={116} color={V.goldHi} style={{display: 'block', marginTop: 6, textShadow: '0 0 36px rgba(233,201,135,0.45)'}}>
                      2.8×
                    </Num>
                  </div>
                  <div style={{flex: 1, minWidth: 0}}>
                    <Sans size={40} w={900} color={V.cream} style={{display: 'block'}}>
                      总计算量省约 2.8 倍
                    </Sans>
                    <Sans size={26} w={600} color={V.gold} style={{display: 'block', marginTop: 14, lineHeight: 1.4}}>
                      计入推理输出字数折算（激活×字数），比千问 27B 稠密更省算力
                    </Sans>
                  </div>
                </div>
              </Abs>
            )}

            {s13 >= 0 && <Ring x={540} y={1060} f={s13} color={V.goldHi} max={500} width={10} />}
            {s13 >= 0 && <Burst x={340} y={1050} f={s13} n={18} spread={220} colors={[V.goldHi, V.cream, V.gold]} size={13} />}
          </div>
        )}

        {/* ============================= BEAT 2: Three Agenda Monoliths + ZoomWarpOut ============================= */}
        {b[2] >= 0 && (
          <div style={{opacity: b2Enter}}>
            <Abs x={110} y={394} w={840}>
              <TitleMaskReveal f={b[2]} dur={12} underline={V.goldHi} underlineW={280}>
                <Serif size={56} w={900} color={V.cream}>
                  这期 3 分钟 · 拆透三件事
                </Serif>
              </TitleMaskReveal>
            </Abs>

            {/* Strip 01: Loop Run (ZoomWarpOut locks straight into its spinning orbital icon at right!) */}
            {s20 >= 0 && (
              <Abs
                x={110}
                y={500}
                w={840}
                h={188}
                style={{
                  ...PANEL_STYLE,
                  outline: `3px solid ${V.goldHi}`,
                  background: '#171410',
                  padding: '24px 30px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  ...rise(s20, 0, 16),
                }}
              >
                <div style={{flex: 1, minWidth: 0, paddingRight: 16}}>
                  <Mono size={24} color={V.goldHi}>01 · CORE EXECUTION</Mono>
                  <Sans size={38} w={900} color={V.cream} style={{display: 'block', marginTop: 8}}>
                    24 层如何 3× 循环跑出 48 层
                  </Sans>
                  <Mono size={24} color={V.gold} style={{display: 'block', marginTop: 8}}>
                    Prelude → 7–18 层(×3) → Coda
                  </Mono>
                </div>
                <div style={{width: 120, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width={116} height={116} viewBox="-58 -58 116 116">
                    <circle cx={0} cy={0} r={46} fill="rgba(233,201,135,0.12)" stroke={V.goldHi} strokeWidth={4} strokeDasharray="18 10" transform={`rotate(${frame * 4})`} />
                    <circle cx={0} cy={0} r={30} fill="none" stroke={V.cream} strokeWidth={3} strokeDasharray="10 8" transform={`rotate(${-frame * 6})`} />
                    <text x={0} y={11} textAnchor="middle" fill={V.goldHi} fontSize={32} fontWeight={900} fontFamily={VS.FONT_NUM}>
                      3×
                    </text>
                  </svg>
                </div>
              </Abs>
            )}

            {/* Strip 02: vs Qwen3.8-27B */}
            {s21 >= 0 && (
              <Abs
                x={110}
                y={712}
                w={840}
                h={188}
                style={{
                  ...PANEL_STYLE,
                  padding: '24px 30px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  ...rise(s21, 0, 16),
                }}
              >
                <div style={{flex: 1, minWidth: 0}}>
                  <Mono size={24} color={V.gold}>02 · DENSE vs LOOPED MOE</Mono>
                  <Sans size={38} w={900} color={V.cream} style={{display: 'block', marginTop: 8}}>
                    实测对比 Qwen3.8-27B
                  </Sans>
                  <Mono size={24} color="#CFC6B8" style={{display: 'block', marginTop: 8}}>
                    代码 Agent 与 LongBench 反超点 &amp; 闭卷短板
                  </Mono>
                </div>
                <Num size={46} color={V.goldHi}>5.4B</Num>
              </Abs>
            )}

            {/* Strip 03: vs Flash-Next */}
            {s22 >= 0 && (
              <Abs
                x={110}
                y={924}
                w={840}
                h={188}
                style={{
                  ...PANEL_STYLE,
                  padding: '24px 30px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  ...rise(s22, 0, 16),
                }}
              >
                <div style={{flex: 1, minWidth: 0}}>
                  <Mono size={24} color={V.gold}>03 · LOCAL MEMORY vs CEILING</Mono>
                  <Sans size={38} w={900} color={V.cream} style={{display: 'block', marginTop: 8}}>
                    实测对比 Flash-Next (180B)
                  </Sans>
                  <Mono size={24} color="#CFC6B8" style={{display: 'block', marginTop: 8}}>
                    32GB 本地显存账本 · 1M 上下文陷阱
                  </Mono>
                </div>
                <Num size={46} color={V.cream}>180B</Num>
              </Abs>
            )}
          </div>
        )}

        {/* Footnote kept strictly inside SAFE x <= 950, y <= 1270 */}
        <Abs x={110} y={1246} w={840} style={{opacity: prog(frame, 18, 8)}}>
          <Mono size={24} color="rgba(242,237,226,0.58)" style={{letterSpacing: 0.5}}>
            数据源：Thinking Machines · Goodfire · Artificial Analysis
          </Mono>
        </Abs>
      </AbsoluteFill>

      {/* Shape-continuity warp directly through the 3x loop emblem into S2 Blueprint */}
      <ZoomWarpOut cx={warpCx} cy={warpCy} win={10} targetBg={V.blue} accent={V.goldHi} />
    </GalleryStage>
  );
};
