// Scene 1 · open · 渐变玻璃卡 (shared/glass.tsx), picked by the user.
// Three movements on one pastel stage:
//   b0–b2  the 24-hour dial: "always awake?" → mostly asleep, with short runs (article §The cycle)
//   b3–b6  why now: better judgment + cheaper intelligence; −78% / −40% bars (article intro, 官方自报)
//   b7     the five primitives as product tiles
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {Clawd} from '@atv/lib/brand/claude';
import {Abs, at, clamp01, FONT_MONO, FONT_ZH, GL, GlassBg, GlassCard, lerp, Orb, PRIMS, prog, rise, Tile, useDurs, Zzz, Drift} from './common';

const WARM = '#F0643C'; // run / awake colour on the glass stage
const CX = 470; // dial centre
const CY = 540;
const R = 250;

/** 24h dial. awake: 0..1 how much of the ring is "awake" (start: full ring). runs: 0..1 short run ticks appearing. */
const Dial: React.FC<{awake: number; runs: number; sleep: number; f: number}> = ({awake, runs, sleep, f}) => {
  const frame = useCurrentFrame();
  const c = 2 * Math.PI * R;
  const ticks = [18, 92, 150, 232, 300]; // degrees: where the short runs sit (illustrative)
  const hand = (frame * 0.6) % 360;
  const p = prog(f, 18);
  const S = (R + 60) * 2;
  return (
    <div style={{position: 'absolute', left: CX - R - 60, top: CY - R - 60, width: S, height: S, opacity: p, transform: `scale(${0.9 + 0.1 * p})`}}>
      <div style={{position: 'absolute', inset: 30, borderRadius: '50%', background: 'rgba(255,255,255,0.5)', backdropFilter: 'blur(16px)', border: '2px solid rgba(255,255,255,0.85)', boxShadow: '0 24px 60px rgba(90,70,170,0.22)'}} />
      <svg width={S} height={S} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${R + 60} ${R + 60}) rotate(-90)`}>
          <circle r={R} fill="none" stroke="rgba(120,110,160,0.18)" strokeWidth={34} />
          <circle r={R} fill="none" stroke="#B9B0D8" strokeWidth={34} strokeDasharray={`${c * sleep} ${c}`} opacity={0.9} />
          <circle r={R} fill="none" stroke={WARM} strokeWidth={34} strokeDasharray={`${c * awake} ${c}`} strokeLinecap="round" />
          {ticks.map((deg, i) => {
            const k = clamp01(runs * 5 - i);
            return <circle key={deg} r={R} fill="none" stroke={WARM} strokeWidth={34 + 8 * k} strokeDasharray={`${c * 0.022 * k} ${c}`} transform={`rotate(${deg})`} />;
          })}
        </g>
        {Array.from({length: 24}).map((_, i) => {
          const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
          const r1 = R - 34;
          const r2 = R - (i % 6 === 0 ? 56 : 44);
          return <line key={i} x1={R + 60 + Math.cos(a) * r1} y1={R + 60 + Math.sin(a) * r1} x2={R + 60 + Math.cos(a) * r2} y2={R + 60 + Math.sin(a) * r2} stroke="rgba(30,27,46,0.35)" strokeWidth={i % 6 === 0 ? 4 : 2} strokeLinecap="round" />;
        })}
        <line x1={R + 60} y1={R + 60} x2={R + 60 + Math.cos((hand * Math.PI) / 180 - Math.PI / 2) * (R - 70)} y2={R + 60 + Math.sin((hand * Math.PI) / 180 - Math.PI / 2) * (R - 70)} stroke="rgba(30,27,46,0.22)" strokeWidth={3} strokeLinecap="round" />
      </svg>
    </div>
  );
};

/** Glass bar for the cost comparison (v = bar ratio, 0..1). */
const CostBar: React.FC<{label: string; v: number; f: number; hi?: boolean; w?: number}> = ({label, v, f, hi = false, w = 620}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, ...rise(f, 12)}}>
    <span style={{width: 170, fontFamily: FONT_MONO, fontWeight: 800, fontSize: 26, color: hi ? GL.ink : GL.sub}}>{label}</span>
    <div style={{width: w, height: 34, borderRadius: 17, background: 'rgba(255,255,255,0.55)', border: '2px solid rgba(255,255,255,0.9)', overflow: 'hidden'}}>
      <div style={{width: `${v * prog(f, 26, 6) * 100}%`, height: '100%', borderRadius: 17, background: hi ? `linear-gradient(90deg, #8F6BFF, ${GL.accent})` : 'linear-gradient(90deg, #C9C3DD, #ABA3C9)'}} />
    </div>
  </div>
);

export const Open: React.FC = () => {
  const b = useBeats();
  const d = useDurs();
  const frame = useCurrentFrame();

  // movements
  const m1 = 1 - prog(b[3], 16);
  const m2 = prog(b[3], 18, 6) * (1 - prog(b[7], 16));
  const m3 = prog(b[7], 18, 8);

  // dial states
  const flipAt = at(b, d, 2, 0.55); // "其实绝大部分时间都在睡觉"
  const flip = prog(flipAt, 30);
  const awake = lerp(prog(b[0], 40), 0, flip);
  const runs = prog(flipAt - 10, 40);

  const n78 = Math.round(78 * prog(at(b, d, 5, 0.7), 26));
  const n40 = Math.round(40 * prog(b[6], 22));

  return (
    <>
      <GlassBg />
      <Drift zoom={0.025} dy={-12}>
      {/* ---------------- movement 1: the dial ---------------- */}
      <div style={{opacity: m1}}>
        <Dial awake={awake} runs={runs} sleep={flip} f={b[0]} />
        <Abs x={CX - 200} y={CY - 130} w={400} style={{textAlign: 'center'}}>
          <div style={{opacity: 1 - flip, position: 'absolute', left: 0, right: 0, top: 0}}>
            <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 108, color: WARM, lineHeight: 1, ...rise(b[0], 16)}}>24h</div>
            <div style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 34, color: GL.ink, marginTop: 14, ...rise(b[0] - 20, 12)}}>一直醒着？</div>
            <div style={{display: 'flex', justifyContent: 'center', marginTop: 18, ...rise(b[0] - 26, 12)}}>
              <Clawd size={96} pose={{eyes: 'open', arms: 'up'}} />
            </div>
          </div>
          <div style={{opacity: flip, position: 'absolute', left: 0, right: 0, top: 6}}>
            <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 52, color: GL.ink, lineHeight: 1.15}}>大部分时间</div>
            <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 52, color: '#7A6FB0', lineHeight: 1.15}}>在睡觉</div>
            <div style={{display: 'flex', justifyContent: 'center', marginTop: 22}}>
              <Clawd size={96} blink={false} pose={{eyes: 'closed'}} />
            </div>
          </div>
        </Abs>
        <Zzz x={CX + 64} y={CY + 30} on={flip} color="#7A6FB0" size={40} />
        <Abs x={CX - 300} y={CY + R + 52} w={600} style={{display: 'flex', justifyContent: 'center', gap: 30, opacity: runs, fontFamily: FONT_ZH, fontSize: 24, fontWeight: 700, color: GL.sub}}>
          <span>
            <span style={{display: 'inline-block', width: 22, height: 14, borderRadius: 7, background: '#B9B0D8', marginRight: 8}} />
            Asleep · 不花 token
          </span>
          <span>
            <span style={{display: 'inline-block', width: 22, height: 14, borderRadius: 7, background: WARM, marginRight: 8}} />
            Run · 短暂醒来（示意）
          </span>
        </Abs>

        {/* right column: the belief, the source, the twist */}
        <GlassCard x={860} y={170} w={960} h={256} f={b[0]} pad={40}>
          <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: GL.accent}}>ALWAYS-ON AGENT</div>
          <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 70, color: GL.ink, lineHeight: 1.2, marginTop: 8}}>常驻 Agent</div>
          <div style={{position: 'relative', display: 'inline-block', marginTop: 4, ...rise(at(b, d, 0, 0.33), 12)}}>
            <span style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 44, color: flip > 0.5 ? '#9A94B5' : GL.ink}}>= 二十四小时一直醒着？</span>
            <span style={{position: 'absolute', left: -4, top: '55%', height: 5, borderRadius: 3, background: WARM, width: `${prog(flipAt, 14) * 104}%`}} />
          </div>
        </GlassCard>

        {/* dashed frosted slots for cards 2 & 3 on beat 0 so the right column stays balanced without spoiling */}
        <div style={{position: 'absolute', left: 860, top: 452, width: 960, height: 212, borderRadius: 28, border: '3px dashed rgba(108,77,240,0.32)', background: 'rgba(255,255,255,0.22)', opacity: prog(b[0] - 14, 14) * (1 - prog(b[1], 10)), display: 'flex', alignItems: 'center', paddingLeft: 38, boxSizing: 'border-box', fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: 'rgba(108,77,240,0.45)', letterSpacing: 2}}>02 · SOURCE</div>
        <div style={{position: 'absolute', left: 860, top: 690, width: 960, height: 166, borderRadius: 28, border: '3px dashed rgba(108,77,240,0.32)', background: 'rgba(255,255,255,0.22)', opacity: prog(b[0] - 24, 14) * (1 - prog(flipAt, 10)), display: 'flex', alignItems: 'center', paddingLeft: 38, boxSizing: 'border-box', fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: 'rgba(108,77,240,0.45)', letterSpacing: 2}}>03 · REALITY</div>

        <GlassCard x={860} y={452} w={960} h={212} f={b[1]} pad={32} tint="rgba(255,255,255,0.72)">
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <span style={{padding: '4px 16px', borderRadius: 999, background: GL.ink, color: '#fff', fontFamily: FONT_ZH, fontWeight: 800, fontSize: 22}}>Claude 官方 · Best practices</span>
            <span style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: GL.sub}}>2026-11-13</span>
          </div>
          <div style={{fontFamily: FONT_MONO, fontWeight: 800, fontSize: 50, color: GL.ink, marginTop: 10, letterSpacing: -1, lineHeight: 1.3}}>Building always-on agents</div>
          <div style={{fontFamily: FONT_ZH, fontWeight: 700, fontSize: 28, color: GL.sub, marginTop: 4, ...rise(at(b, d, 1, 0.72), 10)}}>作者 William Hu</div>
        </GlassCard>

        <GlassCard x={860} y={690} w={960} h={166} f={flipAt} pad={34} tint="rgba(255,255,255,0.82)">
          <div style={{fontFamily: FONT_MONO, fontWeight: 600, fontSize: 23, color: GL.sub}}>“not actually always on” · “spends most of its time asleep”</div>
          <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 50, color: GL.ink, marginTop: 8}}>
            其实<span style={{color: GL.accent}}>大部分时间都在睡觉</span>
          </div>
        </GlassCard>
      </div>

      {/* ---------------- movement 2: why now ---------------- */}
      <div style={{opacity: m2}}>
        <Abs x={100} y={84} style={rise(b[3], 16)}>
          <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: GL.accent}}>WHY NOW</div>
          <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 64, color: GL.ink, marginTop: 6}}>
            为什么最近<span style={{color: GL.accent}}>重新火了</span>，也更实用了？
          </div>
        </Abs>
        {[262, 570].map((y, i) => (
          <div key={y} style={{position: 'absolute', left: 100, top: y, width: 760, height: i ? 270 : 280, borderRadius: 28, border: '3px dashed rgba(108,77,240,0.35)', background: 'rgba(255,255,255,0.18)', opacity: prog(b[3] - 8 - i * 6, 14) * (1 - prog(i ? at(b, d, 4, 0.6) : b[4], 10)), display: 'flex', alignItems: 'center', paddingLeft: 36, boxSizing: 'border-box', gap: 18}}>
            <span style={{width: 64, height: 64, borderRadius: 32, border: '3px dashed rgba(108,77,240,0.45)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MONO, fontWeight: 800, fontSize: 34, color: 'rgba(108,77,240,0.6)'}}>{i + 1}</span>
            <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 44, color: 'rgba(108,77,240,0.4)'}}>原因 {i ? '二' : '一'}</span>
          </div>
        ))}
        <GlassCard x={100} y={262} w={760} h={280} f={b[4]} pad={36} tint={b[5] >= 0 ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.72)'}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <span style={{width: 64, height: 64, borderRadius: 32, background: GL.accent, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MONO, fontWeight: 800, fontSize: 34}}>1</span>
            <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 52, color: GL.ink}}>判断力更好</span>
          </div>
          <div style={{fontFamily: FONT_ZH, fontWeight: 700, fontSize: 32, color: GL.ink, marginTop: 22, lineHeight: 1.5}}>
            更能读懂用户意图
            <br />
            <span style={{...rise(at(b, d, 4, 0.42), 10), display: 'inline-block'}}>知道什么时候该来问一下</span>
          </div>
        </GlassCard>
        <GlassCard x={100} y={570} w={760} h={270} f={at(b, d, 4, 0.6)} pad={36} tint="rgba(255,255,255,0.72)">
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <span style={{width: 64, height: 64, borderRadius: 32, background: WARM, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MONO, fontWeight: 800, fontSize: 34}}>2</span>
            <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 52, color: GL.ink}}>智能越来越便宜</span>
          </div>
          <div style={{fontFamily: FONT_ZH, fontWeight: 700, fontSize: 32, color: GL.ink, marginTop: 26, ...rise(at(b, d, 4, 0.85), 10)}}>
            <span style={{background: 'rgba(240,100,60,0.16)', padding: '4px 14px', borderRadius: 10}}>长程任务受益最大</span>
          </div>
        </GlassCard>
        <GlassCard x={900} y={262} w={920} h={578} f={b[3] - 10} pad={40} tint="rgba(255,255,255,0.6)">
          <div style={{opacity: 1 - prog(b[5], 10), position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 220, color: 'rgba(108,77,240,0.18)', transform: `translateY(${Math.sin(frame / 20) * 6}px)`}}>?</span>
          </div>
          <div style={{opacity: prog(b[5], 14)}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <span style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 30, color: GL.ink}}>每解决一道题的成本（对比 Opus 5）</span>
              <span style={{padding: '4px 16px', borderRadius: 999, background: WARM, color: '#fff', fontFamily: FONT_ZH, fontWeight: 800, fontSize: 22}}>官方自报</span>
            </div>
            <div style={{marginTop: 28, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between'}}>
              <span style={{fontFamily: FONT_ZH, fontWeight: 700, fontSize: 28, color: GL.sub}}>某个长程编码基准</span>
              <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 96, lineHeight: 1, color: GL.accent, opacity: prog(at(b, d, 5, 0.7), 8)}}>−{n78}%</span>
            </div>
            <div style={{display: 'grid', gap: 12, marginTop: 10}}>
              <CostBar label="Opus 5" v={1} f={b[5] - 8} w={620} />
              <CostBar label="Opus 5.5" v={0.22} f={at(b, d, 5, 0.4)} hi w={620} />
            </div>
            <div style={{opacity: prog(b[6], 12)}}>
              <div style={{marginTop: 28, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between'}}>
                <span style={{fontFamily: FONT_ZH, fontWeight: 700, fontSize: 28, color: GL.sub}}>常规工作负载</span>
                <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 72, lineHeight: 1, color: '#8C84B5'}}>−{n40}%</span>
              </div>
              <div style={{display: 'grid', gap: 12, marginTop: 10}}>
                <CostBar label="Opus 5" v={1} f={b[6]} w={620} />
                <CostBar label="Opus 5.5" v={0.6} f={b[6] - 6} w={620} />
              </div>
            </div>
          </div>
        </GlassCard>
        <Abs x={100} y={862} w={1720} style={{...rise(b[5], 10), fontFamily: FONT_MONO, fontSize: 20, fontWeight: 600, color: GL.sub, textAlign: 'right', whiteSpace: 'nowrap'}}>
          原文：78% less per solved task (one long-horizon coding benchmark) · 40% less on typical workloads
        </Abs>
      </div>

      {/* ---------------- movement 3: five primitives ---------------- */}
      <div style={{opacity: m3}}>
        <Abs x={100} y={150} w={1720} style={{...rise(b[7] - 6, 16), textAlign: 'center'}}>
          <div style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 36, color: GL.sub}}>这套后台系统怎么搭？</div>
          <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 76, color: GL.ink, marginTop: 6, ...rise(at(b, d, 7, 0.28), 14)}}>
            五个核心元语 <span style={{fontFamily: FONT_MONO, color: GL.accent}}>primitives</span>
          </div>
        </Abs>
        {PRIMS.map(([zh, en], i) => {
          const grads: [string, string][] = [
            ['#FF9A76', '#F0643C'],
            ['#FFC36B', '#F29A00'],
            ['#8FB8FF', '#4F7BF0'],
            ['#B79BFF', '#6C4DF0'],
            ['#7FD9B4', '#1E9E5B'],
          ];
          const roles = ['怎么安全地叫醒', '没人找也会醒', '跨轮记住事情', '无人值守的边界', '怎么对外说话'];
          const tf = at(b, d, 7, 0.3) - i * 10;
          return (
            <React.Fragment key={zh}>
              <Tile x={104 + i * 348} y={420} w={320} h={380} f={tf} from={grads[i][0]} to={grads[i][1]} name={zh} tag={`0${i + 1} · ${en}`} />
              <Abs x={104 + i * 348} y={560} w={320} style={{...rise(tf - 14, 12), textAlign: 'center', fontFamily: FONT_ZH, fontWeight: 800, fontSize: 30, color: '#fff', textShadow: '0 2px 10px rgba(40,30,120,0.45)'}}>
                {roles[i]}
              </Abs>
            </React.Fragment>
          );
        })}
        <Orb x={1840} y={940} r={30} c1="#FFE3EC" c2="#F28DB0" />
      </div>
      </Drift>
    </>
  );
};
