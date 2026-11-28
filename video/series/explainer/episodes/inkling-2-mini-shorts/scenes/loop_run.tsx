// 2 · B 蓝图 · True 3-pass loop circuit & Prelude bypass schematic (Blueprint #0F3A6E).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats, useScene} from '@atv/lib/timing';
import {VS} from './common';
import {BlueprintUnfoldIn, ParticleShatterOut, subStart, TitleMaskReveal} from './transitions';

const {Abs, BlueprintStage, BpArrow, BpBox, clamp01, EASE, lerp, Mono, Num, prog, rise, Ring, Sans, shakeAt, slam, Sparkles, useSub, V} = VS;

/** Compute (x, y) along the orbital return loop: exit (652, 836) -> right arc (724, 750) -> enter (652, 668). */
const orbitPoint = (u: number): [number, number] => {
  const ang = lerp(Math.PI * 0.5, -Math.PI * 0.5, u);
  return [652 + Math.cos(ang) * 72, 752 + Math.sin(ang) * 84];
};

export const LoopRun: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();
  const sub = useSub();

  const s01 = sub(0, 1); // 前六层 Prelude 进场初始化
  const s02 = sub(0, 2); // 后六层 Coda 收尾交卷
  const s03 = sub(0, 3); // 中间第七到十八层固定连跑三遍
  const s10 = sub(1, 0); // 六加三乘十二再加六
  const s11 = sub(1, 1); // 共跑四十八次层执行
  const s12 = sub(1, 2); // 消融证明 28赢27
  const s20 = sub(2, 0); // 重从相同的 Prelude 出发
  const s21 = sub(2, 1); // 不覆写主干，走独立旁路往里递消息

  const loopStart = subStart(scene, 0, 3);
  const depth48Frame = subStart(scene, 1, 1);
  const sh = shakeAt(frame, [depth48Frame], 10);

  // Span for the primary 3-pass signal run across Loop (L7..L18) into Coda
  const runSpan = Math.max(88, depth48Frame - loopStart + 14);
  const runT = clamp01(s03 / runSpan);

  // Track packet coordinates (px, py) across Trunk (centered at x=412) and Return Arc
  let px = 412;
  let py = 515;
  let packetColor = '#7CE8FF';
  let activePass = 0; // 0 = prelude, 1..3 = pass, 4 = coda done
  let layerProgress = -1; // 0..1 inside L7..L18 while sweeping downward

  if (s03 < 0) {
    const preP = clamp01(Math.max(0, frame - subStart(scene, 0, 0)) / Math.max(24, loopStart - subStart(scene, 0, 0)));
    py = lerp(478, 560, EASE(preP));
    packetColor = '#8CE8FF';
  } else if (runT < 0.28) {
    activePass = 1;
    layerProgress = runT / 0.28;
    py = lerp(690, 842, layerProgress);
    packetColor = '#7CE8FF';
  } else if (runT < 0.38) {
    activePass = 1;
    const u = (runT - 0.28) / 0.1;
    [px, py] = orbitPoint(u);
    packetColor = V.yellow;
  } else if (runT < 0.64) {
    activePass = 2;
    layerProgress = (runT - 0.38) / 0.26;
    py = lerp(690, 842, layerProgress);
    packetColor = V.yellow;
  } else if (runT < 0.74) {
    activePass = 2;
    const u = (runT - 0.64) / 0.1;
    [px, py] = orbitPoint(u);
    packetColor = '#FFAE52';
  } else if (runT < 0.94) {
    activePass = 3;
    layerProgress = (runT - 0.74) / 0.2;
    py = lerp(690, 842, layerProgress);
    packetColor = '#FFB866';
  } else if (runT < 1.0) {
    activePass = 4;
    const u = (runT - 0.94) / 0.06;
    py = lerp(842, 956, u);
    packetColor = '#FFE999';
  } else {
    // Continuous circulating flow during Beats 1–2 so zero frames ever freeze
    activePass = 4;
    const cyc = ((frame - (loopStart + runSpan)) % 45) / 45;
    if (cyc < 0.65) {
      layerProgress = cyc / 0.65;
      py = lerp(690, 842, layerProgress);
      px = 412;
      packetColor = '#9FE8FF';
    } else {
      const u = (cyc - 0.65) / 0.35;
      [px, py] = orbitPoint(u);
      packetColor = V.yellow;
    }
  }

  // Live logical depth counter: ticks 6 -> 18 -> 30 -> 42 -> 48
  const liveDepth =
    s03 < 0
      ? Math.round(6 * EASE(prog(s01, 14)))
      : runT < 0.28
        ? Math.round(lerp(6, 18, runT / 0.28))
        : runT < 0.38
          ? 18
          : runT < 0.64
            ? Math.round(lerp(18, 30, (runT - 0.38) / 0.26))
            : runT < 0.74
              ? 30
              : runT < 0.94
                ? Math.round(lerp(30, 42, (runT - 0.74) / 0.2))
                : Math.round(lerp(42, 48, (runT - 0.94) / 0.06));

  const passNum = activePass >= 4 ? 3 : activePass;
  const b1Exit = 1 - prog(b[2], 10);
  const b2Enter = prog(b[2], 10);
  const bypassOn = prog(s20, 14);
  const sideMsgOn = prog(s21, 14);

  return (
    <BlueprintStage sheet="" shake={sh}>
      {/* Top Blueprint Title (grounded cleanly from frame 0 during incoming reveal) */}
      <Abs x={108} y={332} style={rise(frame, 0, 12)}>
        <Mono size={24} color={V.yellow}>FIG.1 // 24 PHYSICAL LAYERS → 48 VISITS</Mono>
      </Abs>
      <Abs x={108} y={368} w={844}>
        <TitleMaskReveal f={frame} dur={12}>
          <Sans size={50} w={900} color={V.line}>
            三段结构：<span style={{color: V.yellow}}>中间 12 层连跑三遍</span>
          </Sans>
        </TitleMaskReveal>
      </Abs>

      {/* ============================= MAIN CIRCUIT SCHEMATIC (x=172..652, y=452..1030) ============================= */}
      {/* ① Prelude Box (L1..L6) */}
      <BpBox x={172} y={454} w={480} h={118} p={Math.max(0.35, prog(s01, 14))} color={V.line} fill="rgba(11,46,88,0.78)">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10}}>
          <Sans size={28} w={900} color={V.line} style={{whiteSpace: 'nowrap'}}>① Prelude · 1–6 层</Sans>
          <Mono size={24} color={V.note} style={{letterSpacing: 1, whiteSpace: 'nowrap'}}>仅跑 ×1</Mono>
        </div>
        <div style={{marginTop: 18, display: 'flex', gap: 10}}>
          {Array.from({length: 6}, (_, i) => {
            const lit = s01 >= 0 ? prog(s01, 6, i * 1.6) : 0.3;
            const repulse = s20 >= 0 ? 0.55 + 0.45 * Math.sin(frame / 4 - i * 0.5) : 0;
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: 16,
                  borderRadius: 4,
                  background: `rgba(159,208,255,${0.25 + 0.65 * Math.max(lit, repulse)})`,
                  border: `1.5px solid ${V.line}`,
                }}
              />
            );
          })}
        </div>
      </BpBox>

      {/* Arrow Prelude -> Loop */}
      <BpArrow x1={412} y1={574} x2={412} y2={610} p={Math.max(0.3, prog(s01, 14, 6))} color={V.yellow} />

      {/* ② Core Loop Box (L7..L18 × 3) */}
      <BpBox
        x={172}
        y={612}
        w={480}
        h={256}
        p={Math.max(0.35, prog(s03, 14))}
        color={s03 >= 0 ? V.yellow : V.note}
        fill={s03 >= 0 ? 'rgba(255,224,138,0.10)' : 'rgba(11,46,88,0.55)'}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8}}>
          <Sans size={28} w={900} color={V.yellow} style={{whiteSpace: 'nowrap'}}>② Loop · 7–18 层</Sans>
          <span style={{border: `2px solid ${V.yellow}`, borderRadius: 8, padding: '2px 10px', whiteSpace: 'nowrap'}}>
            <Mono size={24} color={V.yellow} style={{letterSpacing: 1}}>连跑 ×3</Mono>
          </span>
        </div>

        {/* 12 individual horizontal circuit trace bars (L7..L18) */}
        <div style={{marginTop: 16, display: 'flex', flexDirection: 'column', gap: 5}}>
          {Array.from({length: 12}, (_, i) => {
            const norm = i / 11;
            const dist = layerProgress >= 0 ? Math.abs(layerProgress - norm) : 99;
            const hit = dist < 0.22 ? 1 - dist / 0.22 : 0;
            const col = hit > 0.35 ? V.yellow : s03 >= 0 ? 'rgba(232,242,255,0.34)' : 'rgba(159,208,255,0.20)';
            return (
              <div
                key={i}
                style={{
                  height: 8.5,
                  borderRadius: 4,
                  background: col,
                  boxShadow: hit > 0.35 ? `0 0 12px ${V.yellow}` : undefined,
                }}
              />
            );
          })}
        </div>
      </BpBox>

      {/* Arrow Loop -> Coda */}
      <BpArrow x1={412} y1={870} x2={412} y2={906} p={Math.max(0.3, prog(s02, 14))} color={runT >= 0.92 ? V.yellow : V.line} />

      {/* ③ Coda Box (L19..L24) */}
      <BpBox
        x={172}
        y={908}
        w={480}
        h={118}
        p={Math.max(0.35, prog(s02, 14))}
        color={runT >= 0.94 ? V.yellow : V.line}
        fill={runT >= 0.94 ? 'rgba(255,224,138,0.16)' : 'rgba(11,46,88,0.78)'}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10}}>
          <Sans size={28} w={900} color={runT >= 0.94 ? V.yellow : V.line} style={{whiteSpace: 'nowrap'}}>③ Coda · 19–24 层</Sans>
          <Mono size={24} color={V.note} style={{letterSpacing: 1, whiteSpace: 'nowrap'}}>收尾 ×1</Mono>
        </div>
        <div style={{marginTop: 18, display: 'flex', gap: 10}}>
          {Array.from({length: 6}, (_, i) => {
            const glow = runT >= 0.95 ? 0.65 + 0.35 * Math.sin(frame / 4 - i * 0.4) : 0.25;
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: 16,
                  borderRadius: 4,
                  background: `rgba(255,224,138,${glow})`,
                  border: `1.5px solid ${runT >= 0.94 ? V.yellow : V.note}`,
                }}
              />
            );
          })}
        </div>
      </BpBox>

      {/* Right-side Orbital Return Conduit + Left Prelude Bypass Rail + Live Signal Comet SVG */}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
        {/* Return rail on right side of Loop */}
        <path
          d="M 652 836 A 72 84 0 0 0 652 668"
          fill="none"
          stroke={s03 >= 0 ? V.yellow : V.note}
          strokeWidth={5}
          strokeDasharray="14 10"
          strokeDashoffset={-frame * 2.2}
          opacity={s03 >= 0 ? 0.92 : 0.38}
        />
        <polygon points="652,668 670,657 670,679" fill={s03 >= 0 ? V.yellow : V.note} opacity={s03 >= 0 ? 0.95 : 0.4} />

        {/* Side-channel message packets bubbling on Beat 2 */}
        {sideMsgOn > 0.05 &&
          [0.2, 0.55, 0.85].map((off, idx) => {
            const u = (off + (frame * 0.025) % 1) % 1;
            const [mx, my] = orbitPoint(u);
            return <circle key={idx} cx={mx} cy={my} r={9} fill={V.yellow} stroke="#fff" strokeWidth={2} opacity={sideMsgOn} />;
          })}

        {/* Beat 2 Left-Side Bypass Conduit (clean margin x=126..172) */}
        {bypassOn > 0.05 && (
          <>
            <path
              d="M 172 512 H 134 V 668 H 172"
              fill="none"
              stroke="#7CE8FF"
              strokeWidth={5}
              strokeDasharray="360"
              strokeDashoffset={360 * (1 - EASE(bypassOn))}
            />
            <polygon points="172,668 156,658 156,678" fill="#7CE8FF" opacity={bypassOn} />
            <circle cx={134} cy={lerp(512, 668, (frame * 0.04) % 1)} r={8} fill="#FFFFFF" opacity={bypassOn} />
          </>
        )}

        {/* Active traveling compute packet (with glow halo) */}
        <circle cx={px} cy={py} r={22} fill={packetColor} opacity={0.28} />
        <circle cx={px} cy={py} r={12} fill={packetColor} stroke="#FFFFFF" strokeWidth={3} />
      </svg>

      {/* Left pill for Beat 2 Prelude Bypass centered cleanly in left track */}
      {b[2] >= 0 && (
        <Abs x={100} y={562} style={{opacity: bypassOn}}>
          <div style={{background: '#0A284F', border: '2px solid #7CE8FF', borderRadius: 8, padding: '2px 8px'}}>
            <Sans size={24} w={800} color="#7CE8FF">重读</Sans>
          </div>
        </Abs>
      )}

      {/* Right-side Telemetry HUD (x=754..952, strictly inside SAFE <= 960) */}
      <Abs
        x={754}
        y={562}
        w={198}
        h={350}
        style={{
          background: 'rgba(8,29,58,0.88)',
          border: `3px solid ${runT >= 0.94 ? V.yellow : V.note}`,
          borderRadius: 16,
          padding: '18px 18px',
          boxSizing: 'border-box',
          ...rise(frame, 4, 16),
        }}
      >
        <Mono size={24} color={V.note} style={{letterSpacing: 1}}>LOOP PASS</Mono>
        <Num size={52} color={V.yellow} style={{display: 'block', marginTop: 6}}>
          {passNum} / 3
        </Num>
        <div style={{display: 'flex', gap: 8, marginTop: 12}}>
          {[1, 2, 3].map((pIdx) => {
            const on = passNum >= pIdx;
            return (
              <div
                key={pIdx}
                style={{
                  flex: 1,
                  height: 14,
                  borderRadius: 4,
                  background: on ? V.yellow : 'rgba(255,255,255,0.14)',
                  boxShadow: on ? `0 0 10px ${V.yellow}` : undefined,
                }}
              />
            );
          })}
        </div>

        <div style={{marginTop: 22, paddingTop: 18, borderTop: '2px solid rgba(159,208,255,0.28)'}}>
          <Sans size={24} w={700} color={V.note}>有效深度</Sans>
          <Num size={72} color={runT >= 0.94 ? V.yellow : V.line} style={{display: 'block', marginTop: 8}}>
            {liveDepth}
          </Num>
          <Mono size={24} color={V.note}>/ 48 层</Mono>
        </div>
      </Abs>

      {/* ============================= BOTTOM EVIDENCE STAGE (y=1044..1250) ============================= */}
      {b[1] < 0 && (
        <Abs
          x={108}
          y={1054}
          w={844}
          h={154}
          style={{
            background: 'rgba(8,29,58,0.78)',
            border: `2px solid ${V.note}`,
            borderRadius: 16,
            padding: '22px 28px',
            boxSizing: 'border-box',
            ...rise(frame, 8, 16),
          }}
        >
          <Mono size={24} color={V.yellow}>EXECUTION PIPELINE</Mono>
          <Sans size={30} w={800} color={V.line} style={{display: 'block', marginTop: 12, whiteSpace: 'nowrap'}}>
            输入进 Prelude → 中间 12 层连绕 3 圈 → Coda 交卷
          </Sans>
        </Abs>
      )}

      {/* Beat 1: Equation 6 + 3x12 + 6 = 48 & 27/28 Ablation Bar */}
      {b[1] >= 0 && b1Exit > 0.01 && (
        <div style={{opacity: b1Exit}}>
          <Abs
            x={108}
            y={1044}
            w={844}
            h={86}
            style={{
              background: 'rgba(8,29,58,0.88)',
              border: `2px solid ${V.yellow}`,
              borderRadius: 14,
              padding: '0 28px',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              ...rise(s10, 0, 14),
            }}
          >
            <Num size={40} color={V.line}>
              6 <span style={{color: V.note}}>+</span> <span style={{color: V.yellow}}>3 × 12</span> <span style={{color: V.note}}>+</span> 6
            </Num>
            {s11 >= 0 ? (
              <div style={{display: 'flex', alignItems: 'center', gap: 12, ...slam(s11, 0, 1.5)}}>
                <Num size={48} color={V.yellow}>= 48</Num>
                <Sans size={28} w={900} color={V.yellow}>次层执行</Sans>
              </div>
            ) : (
              <Mono size={26} color={V.note}>计算等效层数…</Mono>
            )}
          </Abs>

          {s12 >= 0 && (
            <Abs
              x={108}
              y={1144}
              w={844}
              h={106}
              style={{
                background: 'rgba(8,29,58,0.88)',
                border: `2px solid ${V.note}`,
                borderRadius: 14,
                padding: '14px 28px',
                boxSizing: 'border-box',
                ...rise(s12, 0, 14),
              }}
            >
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <Sans size={26} w={800} color={V.line}>消融实测 · 循环中段 vs 尾段</Sans>
                <Mono size={26} color={V.yellow}>27 / 28 项胜出</Mono>
              </div>
              <div style={{display: 'flex', gap: 6, marginTop: 14}}>
                {Array.from({length: 28}, (_, i) => {
                  const active = prog(s12, 4, i * 0.55);
                  const win = i < 27;
                  return (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: 18,
                        borderRadius: 3,
                        background: win ? `rgba(255,224,138,${0.2 + 0.8 * active})` : 'rgba(255,255,255,0.2)',
                        transform: `scaleY(${0.4 + 0.6 * active})`,
                      }}
                    />
                  );
                })}
              </div>
            </Abs>
          )}
        </div>
      )}

      {/* Beat 2: Prelude Bypass + Non-overwriting Side Messages */}
      {b[2] >= 0 && (
        <Abs x={108} y={1048} w={844} h={198} style={{opacity: b2Enter, display: 'flex', gap: 18}}>
          <div
            style={{
              flex: 1,
              minWidth: 0,
              background: 'rgba(12,48,92,0.88)',
              border: '3px solid #7CE8FF',
              borderRadius: 16,
              padding: '20px 24px',
              boxSizing: 'border-box',
              ...rise(s20, 0, 14),
            }}
          >
            <Mono size={24} color="#7CE8FF">① 不覆写主干</Mono>
            <Sans size={30} w={900} color={V.line} style={{display: 'block', marginTop: 10}}>
              每轮从 Prelude 重跑
            </Sans>
            <Sans size={24} w={600} color={V.note} style={{display: 'block', marginTop: 10, lineHeight: 1.4}}>
              保持底层初始通道稳固，
              <br />
              避免循环状态漂移
            </Sans>
          </div>

          <div
            style={{
              flex: 1,
              minWidth: 0,
              background: 'rgba(255,224,138,0.12)',
              border: `3px solid ${V.yellow}`,
              borderRadius: 16,
              padding: '20px 24px',
              boxSizing: 'border-box',
              ...rise(s21, 0, 14),
            }}
          >
            <Mono size={24} color={V.yellow}>② 独立旁路递消息</Mono>
            <Sans size={30} w={900} color={V.yellow} style={{display: 'block', marginTop: 10}}>
              门控汇总上轮块输出
            </Sans>
            <Sans size={24} w={600} color={V.line} style={{display: 'block', marginTop: 10, lineHeight: 1.4}}>
              Q / K / V 与 MoE 按需把经验塞入 7–18 层
            </Sans>
          </div>
        </Abs>
      )}

      {s11 >= 0 && s11 < 30 && <Ring x={853} y={810} f={s11} color={V.yellow} max={240} width={7} />}
      {s11 >= 0 && s11 < 28 && <Sparkles x={800} y={1086} f={s11} n={7} color={V.yellow} r={90} />}

      {/* Custom incoming transition from Gallery + optional outgoing transition to Particle */}
      <BlueprintUnfoldIn cx={540} cy={740} dur={12} />
      <ParticleShatterOut cx={540} cy={740} win={10} />
    </BlueprintStage>
  );
};
