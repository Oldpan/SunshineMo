// 6 · V 数据叙事 · AA Index, DeepSWE / SWE-bench Pro v2 / LongBench v2 bars, 2.8x savings & honest caveats (Data #FFFFFF).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useBeats, useScene} from '@atv/lib/timing';
import {VS} from './common';
import {MatchCutPushIn, SafelightFlashOut, subStart, TitleMaskReveal} from './transitions';

const {Abs, clamp01, EASE, DataStage, Mono, Num, pop, prog, rise, Ring, Sans, shakeAt, slam, useSub, V} = VS;

const BARS = [
  ['DeepSWE v1.1', 48.2, 42.2, '+6.0%', V.purple],
  ['SWE-bench Pro v2 Hard', 77.9, 73.8, '+4.1%', '#1F8E5A'],
  ['LongBench v2', 66.9, 52.3, '+14.6%', '#D95334'],
] as const;

export const BenchAdvantage: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();
  const sub = useSub();

  const b1 = b[1];
  const b2 = b[2];
  const b3 = b[3];

  const computeHit = subStart(scene, 2, 1);
  const sh = shakeAt(frame, [computeHit], 10);

  const b2Exit = b3 >= 0 ? 1 - prog(b3, 10) : 1;
  const flashSub = sub(0, Math.min(3, Math.max(0, (scene.beats[0]?.subs?.length ?? 1) - 1)));

  // Continuous horizontal scanner sweep across Beat 1 chart card -> prevents any static white frame freeze!
  const scanX = ((frame * 12) % 1060) - 180;

  return (
    <DataStage>
      <AbsoluteFill style={{transform: `translate(${sh.dx}px, ${sh.dy}px)`}}>
        <Abs x={100} y={332} style={rise(frame, 0, 12)}>
          <Mono size={24} color={V.purple} w={700} style={{letterSpacing: 1.5}}>
            BENCHMARKS // AA 追平 · 代码长文反超 · 诚实边界
          </Mono>
        </Abs>
        <Abs x={100} y={370} w={860}>
          <TitleMaskReveal f={frame} dur={12} underline={V.purple} underlineW={260}>
            <Sans size={50} w={900} color={V.slate}>
              实战成绩：<span style={{color: V.purple}}>强在哪，弱在哪？</span>
            </Sans>
          </TitleMaskReveal>
        </Abs>

        {/* BEAT 0: 2-row AA v5.0.1 Trio Pill Strip — ZERO clipping inside SAFE 100..960 */}
        <Abs
          x={100}
          y={452}
          w={860}
          h={122}
          style={{
            background: '#F7F4FE',
            border: `2.5px solid ${V.purple}`,
            borderRadius: 16,
            padding: '12px 22px',
            boxSizing: 'border-box',
            ...rise(frame, 2, 14),
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Mono size={24} color={V.purple} style={{letterSpacing: 0.5}}>ARTIFICIAL ANALYSIS v5.0.1 综合指数</Mono>
            <Sans size={24} w={700} color={V.mute}>官方同版公开榜</Sans>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 10}}>
            <div style={{flex: 1, background: V.purple, color: '#fff', borderRadius: 10, padding: '8px 10px', textAlign: 'center', ...pop(sub(0, 2), 0)}}>
              <Mono size={24} color="#fff" style={{letterSpacing: 0.5}}>Mini · 20 分</Mono>
            </div>
            <Sans size={28} w={900} color={V.purple}>=</Sans>
            <div style={{flex: 1, background: '#E8E4F3', color: V.slate, borderRadius: 10, padding: '8px 10px', textAlign: 'center', ...pop(sub(0, 2), 6)}}>
              <Mono size={24} color={V.slate} style={{letterSpacing: 0.5}}>千问 27B · 20</Mono>
            </div>
            <Sans size={28} w={900} color={V.mute}>&lt;</Sans>
            <div style={{flex: 1.15, background: '#16181D', color: '#fff', borderRadius: 10, padding: '8px 10px', textAlign: 'center', ...pop(flashSub, 0)}}>
              <Mono size={24} color="#FFE08A" style={{letterSpacing: 0.5}}>Flash-Next · 29</Mono>
            </div>
          </div>
        </Abs>

        {/* BEAT 1: Three Paired Comparison Bars vs Qwen3.8-27B */}
        <Abs
          x={100}
          y={590}
          w={860}
          h={404}
          style={{
            background: '#FAF9FE',
            border: '2.5px solid rgba(109,63,224,0.3)',
            borderRadius: 20,
            padding: '18px 28px',
            boxSizing: 'border-box',
            overflow: 'hidden',
            position: 'relative',
            opacity: b1 >= 0 ? clamp01(prog(b1, 10) * 2.2) : 0.42,
          }}
        >
          {/* Continuous subtle telemetry light sweep so no static white hold fails freezedetect */}
          <div
            style={{
              position: 'absolute',
              left: scanX,
              top: 0,
              bottom: 0,
              width: 180,
              background: 'linear-gradient(90deg, rgba(109,63,224,0), rgba(109,63,224,0.12), rgba(109,63,224,0))',
              pointerEvents: 'none',
            }}
          />
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Mono size={24} color={V.purple} style={{letterSpacing: 0.5}}>代码 AGENT ＆ 长文本实战</Mono>
            <Sans size={24} w={700} color={V.mute}>彩条：Mini ｜ 灰条：千问 27B</Sans>
          </div>

          <div style={{marginTop: 14, display: 'flex', flexDirection: 'column', gap: 18}}>
            {BARS.map(([label, miniVal, qwenVal, delta, col], idx) => {
              const sf = sub(1, Math.min(idx + 1, (scene.beats[1]?.subs?.length ?? 1) - 1));
              const p = b1 >= 0 ? EASE(prog(sf >= 0 ? sf : b1 - idx * 24, 22)) : 0.15;
              const trackW = 540;
              return (
                <div key={label}>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6}}>
                    <Sans size={28} w={900} color={V.slate}>{label}</Sans>
                    <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                      <Mono size={24} color={V.mute} style={{letterSpacing: 0.5}}>vs {qwenVal.toFixed(1)}%</Mono>
                      <span style={{background: `${col}18`, border: `2px solid ${col}`, color: col, borderRadius: 8, padding: '2px 10px', opacity: clamp01(p * 2)}}>
                        <Mono size={24} color={col} style={{letterSpacing: 0.5}}>{delta}</Mono>
                      </span>
                    </div>
                  </div>
                  <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                    <div style={{width: trackW, height: 40, position: 'relative', background: '#ECE9F5', borderRadius: 8, overflow: 'hidden'}}>
                      <div style={{position: 'absolute', left: 0, bottom: 0, width: (qwenVal / 100) * trackW * p, height: 13, background: '#B9B5C4'}} />
                      <div style={{position: 'absolute', left: 0, top: 0, width: (miniVal / 100) * trackW * p, height: 27, background: col, borderRadius: '0 6px 6px 0'}} />
                    </div>
                    <Num size={38} color={col}>{(miniVal * p).toFixed(1)}%</Num>
                  </div>
                </div>
              );
            })}
          </div>
        </Abs>

        {/* BEAT 2: +38% tokens -> 2.8x lower total compute */}
        {b2 >= 0 && b2Exit > 0.01 && (
          <Abs
            x={100}
            y={1010}
            w={860}
            h={220}
            style={{
              background: V.purple,
              borderRadius: 22,
              padding: '24px 32px',
              boxSizing: 'border-box',
              opacity: b2Exit,
              ...slam(b2, 4, 1.3),
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 28, height: '100%'}}>
              <div style={{minWidth: 250, borderRight: '2px solid rgba(255,255,255,0.28)', paddingRight: 22}}>
                <Mono size={24} color="#FFE08A">OUTPUT +38% 字数</Mono>
                <Num size={88} color="#FFFFFF" style={{display: 'block', marginTop: 8}}>−2.8×</Num>
              </div>
              <div style={{flex: 1, minWidth: 0}}>
                <Sans size={34} w={900} color="#FFFFFF" style={{display: 'block'}}>总计算量仍低约 2.8 倍</Sans>
                <Sans size={26} w={600} color="#F2EBFF" style={{display: 'block', marginTop: 12, lineHeight: 1.4}}>
                  虽然独立评测显示 Mini 多输出约三成八字数，乘以 5.4B 激活依然大幅更省
                </Sans>
              </div>
            </div>
          </Abs>
        )}

        {/* BEAT 3: Honest Caveat Drawer (clean single line, ZERO orphan wrap) */}
        {b3 >= 0 && (
          <Abs
            x={100}
            y={1010}
            w={860}
            h={224}
            style={{
              background: '#FFF5F2',
              border: '3px solid #D94E34',
              borderRadius: 22,
              padding: '22px 30px',
              boxSizing: 'border-box',
              ...rise(b3, 0, 16),
            }}
          >
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <Sans size={32} w={900} color="#C9371E">⚠ 诚实短板：不吹万能神机</Sans>
              <Mono size={24} color="#C9371E">靠搜索＋工具找补</Mono>
            </div>
            <Sans size={28} w={800} color={V.slate} style={{display: 'block', marginTop: 16}}>
              拔掉 Python 后：纯视觉 <span style={{color: '#C9371E'}}>53.4% &lt; 千问 27B 65.7%</span>
            </Sans>
            <Sans size={26} w={700} color={V.mute} style={{display: 'block', marginTop: 12, whiteSpace: 'nowrap'}}>
              闭卷知识与中文多约束仍偏弱，适合强工具链 Agent 场景
            </Sans>
          </Abs>
        )}

        {b2 >= 0 && b2 < 28 && <Ring x={230} y={1120} f={b2} color="#FFE08A" max={360} width={8} />}
      </AbsoluteFill>

      <MatchCutPushIn dur={9} />
      <SafelightFlashOut win={10} />
    </DataStage>
  );
};
