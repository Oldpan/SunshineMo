// Blueprint interlude: timers (7 beats). Layout follows the article's Figure 3 exactly:
// Run →1 Set a timer→ Timers (database table: Thu 18:00 follow-up / Fri 09:00 schedule) →2 Find what's due→
// Scheduler →3 Add an event→ Event inbox →4 Start the run→ Run. Labels: Chinese first, figure English small.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {Abs, at, BlueprintBg, BpBox, clamp01, COL, Drift, Label, LoopPacket, Mono, Packet, PrimNav, prog, rise, Sans, Src, useDurs, Wire, Zzz} from './common';

const Y = COL.yellow;
const INK = '#E8F2FF';
const EN_FONT = 'Inter, "Noto Sans SC", sans-serif';

const L: React.FC<{children: React.ReactNode; size?: number; w?: number; c?: string; style?: React.CSSProperties}> = ({children, size = 30, w = 700, c = INK, style}) => (
  <Sans size={size} w={w} color={c} style={{lineHeight: 1.25, ...style}}>
    {children}
  </Sans>
);
const En: React.FC<{children: React.ReactNode; c?: string; size?: number; inline?: boolean}> = ({children, c = COL.bpFaint, size = 24, inline}) =>
  inline ? (
    <span style={{marginLeft: 10, fontFamily: EN_FONT, fontSize: size, fontWeight: 500, color: c, whiteSpace: 'nowrap'}}>{children}</span>
  ) : (
    <div style={{fontFamily: EN_FONT, fontSize: size, fontWeight: 500, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'}}>{children}</div>
  );

/** Blueprint clock: ticks, hour hand at `h`:00, sweeping second hand; `repeat` adds the circular arrow (schedule). */
const Clock: React.FC<{x: number; y: number; r: number; h: number; p: number; repeat?: boolean; spin?: number; dim?: number}> = ({x, y, r, h, p, repeat, spin = 0, dim = 0}) => {
  const frame = useCurrentFrame();
  if (p <= 0) return null;
  const ha = ((h % 12) / 12) * Math.PI * 2 - Math.PI / 2;
  const sa = (frame / 30) * (Math.PI / 15) - Math.PI / 2;
  const per = 2 * Math.PI * r;
  const rr = r + 15;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none', opacity: 1 - 0.5 * dim}}>
      <circle cx={x} cy={y} r={r} fill="rgba(255,197,49,0.06)" stroke={Y} strokeWidth={4.5} strokeDasharray={`${per} ${per}`} strokeDashoffset={per * (1 - clamp01(p))} transform={`rotate(-90 ${x} ${y})`} />
      <g opacity={clamp01(p * 2 - 1)}>
        {Array.from({length: 12}).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          const r1 = r - (i % 3 === 0 ? 12 : 8);
          return <line key={i} x1={x + Math.cos(a) * r1} y1={y + Math.sin(a) * r1} x2={x + Math.cos(a) * (r - 3)} y2={y + Math.sin(a) * (r - 3)} stroke={Y} strokeWidth={i % 3 === 0 ? 4 : 2.2} />;
        })}
        <line x1={x} y1={y} x2={x + Math.cos(ha) * r * 0.5} y2={y + Math.sin(ha) * r * 0.5} stroke={Y} strokeWidth={7} strokeLinecap="round" />
        <line x1={x} y1={y} x2={x} y2={y - r * 0.74} stroke={Y} strokeWidth={4.5} strokeLinecap="round" />
        <line x1={x} y1={y} x2={x + Math.cos(sa) * r * 0.8} y2={y + Math.sin(sa) * r * 0.8} stroke={COL.bpRed} strokeWidth={2.5} strokeLinecap="round" />
        <circle cx={x} cy={y} r={5} fill={Y} />
        {repeat && (
          <g transform={`rotate(${spin} ${x} ${y})`}>
            <path d={`M${x + rr * Math.cos(-1.2)} ${y + rr * Math.sin(-1.2)} A${rr} ${rr} 0 1 1 ${x + rr * Math.cos(-1.75)} ${y + rr * Math.sin(-1.75)}`} fill="none" stroke={Y} strokeWidth={4.5} strokeLinecap="round" />
            <path d={`M${x + rr * Math.cos(-1.2)} ${y + rr * Math.sin(-1.2)} l-16 -9 l2 18 z`} fill={Y} stroke={Y} strokeWidth={2} strokeLinejoin="round" />
          </g>
        )}
      </g>
    </svg>
  );
};

// card layout offsets (relative to the card's top)
const CK = {clock: 64, clockR: 44, time: 124, divider: 300, bottom: 312};

/** One timer card inside the table (figure 3's ticket): time + what, dashed divider, kind + who set it. */
const TimerCard: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  fSlot: number;
  fKind: number;
  fTop: number;
  time: string;
  what: string;
  whatEn: string;
  kind: string;
  kindEn: string;
  who: string;
  whoEn: string;
  hot?: number;
  done?: number;
  next?: number;
}> = ({x, y, w, h, fSlot, fKind, fTop, time, what, whatEn, kind, kindEn, who, whoEn, hot = 0, done = 0, next = 0}) => {
  const slot = prog(fSlot, 18);
  const kindP = prog(fKind, 22);
  const topP = prog(fTop, 16);
  if (slot <= 0) return null;
  return (
    <>
      <BpBox x={x} y={y} w={w} h={h} p={slot} dashed={kindP <= 0} />
      {kindP <= 0 && (
        <Abs x={x} y={y + h / 2 - 56} w={w} style={{textAlign: 'center', opacity: slot}}>
          <Mono size={80} color={COL.bpFaint} w={700}>
            ?
          </Mono>
        </Abs>
      )}
      {hot > 0 && <div style={{position: 'absolute', left: x - 8, top: y - 8, width: w + 16, height: h + 16, border: `4px solid ${Y}`, opacity: hot, boxShadow: `0 0 26px ${Y}66`}} />}
      {/* top: time + what */}
      <Abs x={x} y={y + CK.time} w={w} style={{transform: `translateY(${(1 - topP) * 14}px)`, textAlign: 'center', opacity: topP * (1 - 0.5 * done)}}>
        <div style={{position: 'relative', display: 'inline-block'}}>
          <Mono size={58} w={800} color={Y} style={{lineHeight: 1.1}}>
            {time}
          </Mono>
          {next > 0 && <div style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 5, background: COL.bpRed, transform: `scaleX(${next})`, transformOrigin: 'left'}} />}
        </div>
        <div style={{marginTop: 8}}>
          <L size={34} w={800}>
            {what}
          </L>
        </div>
        <En size={25}>{whatEn}</En>
      </Abs>
      {/* divider */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <line x1={x + 24} y1={y + CK.divider} x2={x + w - 24} y2={y + CK.divider} stroke={COL.bpFaint} strokeWidth={2} strokeDasharray="8 7" opacity={kindP} />
      </svg>
      {/* bottom: kind + who */}
      <Abs x={x} y={y + CK.bottom} w={w} style={{transform: `translateY(${(1 - kindP) * 12}px)`, textAlign: 'center', opacity: kindP * (1 - 0.5 * done)}}>
        <div>
          <L size={36} w={900} c={Y}>
            {kind}
          </L>
          <En inline c={INK} size={28}>
            {kindEn}
          </En>
        </div>
        <div style={{marginTop: 2}}>
          <L size={30} w={700}>
            {who}
          </L>
        </div>
        <En size={25}>{whoEn}</En>
      </Abs>
    </>
  );
};

/** Stamp-like tag laid on a card (scheduler outcome). */
const Tag: React.FC<{x: number; y: number; w: number; f: number; children: React.ReactNode; color?: string; rot?: number}> = ({x, y, w, f, children, color = COL.termOk, rot = -2}) => {
  const p = prog(f, 12);
  if (p <= 0) return null;
  return (
    <Abs x={x} y={y} w={w} style={{display: 'flex', justifyContent: 'center', opacity: p, transform: `rotate(${rot}deg) scale(${1.25 - 0.25 * p})`}}>
        <div
          style={{
            border: `4px solid ${color}`,
            borderRadius: 10,
            padding: '2px 14px',
            background: 'rgba(15,76,138,0.94)',
            fontFamily: '"Noto Sans SC", sans-serif',
            fontSize: 24,
            fontWeight: 900,
            color,
            whiteSpace: 'nowrap',
          }}
        >
        {children}
      </div>
    </Abs>
  );
};

const Glow: React.FC<{x: number; y: number; w: number; h: number; o: number}> = ({x, y, w, h, o}) =>
  o > 0 ? <div style={{position: 'absolute', left: x - 9, top: y - 9, width: w + 18, height: h + 18, border: `4px solid ${Y}`, boxShadow: `0 0 28px ${Y}55`, opacity: o}} /> : null;

export const Timers: React.FC = () => {
  const b = useBeats();
  const d = useDurs();
  const frame = useCurrentFrame();

  // geometry (Figure 3 scaled to fill x 100–1820, y 196–862; Src stays at y 872)
  const RUN = {x: 100, y: 352, w: 260, h: 196};
  const TBL = {x: 530, y: 196, w: 860, h: 524};
  const C1 = {x: 551, y: 264, w: 399, h: 440};
  const C2 = {x: 970, y: 264, w: 399, h: 440};
  const SCH = {x: 1592, y: 352, w: 232, h: 196};
  const INB = {x: 740, y: 770, w: 460, h: 92};
  const WY = RUN.y + RUN.h / 2; // 450
  const BY = INB.y + INB.h / 2; // 816

  const w1: [number, number][] = [
    [RUN.x + RUN.w + 4, WY],
    [TBL.x - 6, WY],
  ];
  const w2: [number, number][] = [
    [TBL.x + TBL.w + 6, WY],
    [SCH.x - 6, WY],
  ];
  const w3: [number, number][] = [
    [1708, SCH.y + SCH.h + 4],
    [1708, BY],
    [INB.x + INB.w + 6, BY],
  ];
  const w4: [number, number][] = [
    [INB.x - 6, BY],
    [230, BY],
    [230, RUN.y + RUN.h + 6],
  ];

  // beat cues (same-sentence order via at(b, d, k, frac))
  const fWake1 = b[1];
  const fSlot2 = at(b, d, 1, 0.05);
  const fW1 = at(b, d, 1, 0.12);
  const fKind1 = at(b, d, 1, 0.3);
  const fTop1 = b[2];
  const fInbox = at(b, d, 3, 0.25);
  const fSep = at(b, d, 3, 0.45);
  const fKind2 = b[4];
  const fTop2 = at(b, d, 4, 0.35);
  const fSch = b[5];
  const fW2 = at(b, d, 5, 0.2);
  const fScan = at(b, d, 5, 0.3);
  const fW3 = at(b, d, 5, 0.62);
  const fDone = b[6];
  const fNext = at(b, d, 6, 0.22);
  const fW4 = at(b, d, 6, 0.45);
  const fRunAgain = at(b, d, 6, 0.62);

  const pulse = 0.55 + 0.45 * Math.sin(frame / 8);
  const runGlow = fRunAgain >= 0 ? prog(fRunAgain, 10) * pulse : fWake1 >= 0 && fW1 < 50 ? prog(fWake1, 8) * pulse : 0;
  const zzzOn = fWake1 < 0 ? 1 : fRunAgain >= 0 ? 1 - prog(fRunAgain, 8) : fW1 < 50 ? 1 - prog(fWake1, 8) : prog(fW1 - 50, 12);
  const tableGlow = b[3] >= 0 && b[4] < 0 ? prog(b[3], 12) * (0.4 + 0.4 * Math.sin(frame / 8)) : 0;

  // scanning line across the table (scheduler polls at a fixed interval)
  const scanPeriod = 70;
  const scanT = fScan >= 0 ? (fScan % scanPeriod) / scanPeriod : -1;
  const scanX = TBL.x + 20 + scanT * (TBL.w - 40);
  const dueHot = fW3 >= 0 && fDone < 0 ? (0.5 + 0.5 * Math.sin(frame / 6)) * prog(fW3, 10) : 0;
  const repeatSpin = fTop2 >= 0 ? -frame * 2.2 : 0;

  return (
    <>
      <BlueprintBg />
      <PrimNav cur={1} f={b[0]} dark />
      <Drift zoom={0.01} dy={-5}>
        {/* title */}
        <Abs x={100} y={56}>
          <div style={rise(b[0], 10)}>
            <Label color={COL.bpFaint}>PRIMITIVE 2 / 5 · TIMERS</Label>
          </div>
          <div style={rise(b[0], 16)}>
            <Sans size={58} w={900} color={INK}>
              定时器：没人找，也会自己醒
            </Sans>
          </div>
        </Abs>

        {/* Run */}
        <BpBox x={RUN.x} y={RUN.y} w={RUN.w} h={RUN.h} p={prog(b[0], 22, 8)}>
          <L size={40} w={900} c={runGlow > 0 ? Y : INK}>
            运行
          </L>
          <En size={30} c={runGlow > 0 ? Y : INK}>
            Run
          </En>
          <En size={24}>The agent loop</En>
        </BpBox>
        <Glow {...RUN} o={runGlow} />
        <Zzz x={RUN.x + 170} y={RUN.y - 14} on={clamp01(zzzOn) * prog(b[0], 14, 20)} color={COL.bpFaint} size={40} />

        {/* Timers table frame */}
        <BpBox x={TBL.x} y={TBL.y} w={TBL.w} h={TBL.h} p={prog(b[0], 30, 30)} style={{justifyContent: 'flex-start', padding: '12px 0 0'}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 14, justifyContent: 'center'}}>
            <L size={40} w={900} c={Y}>
              定时器 Timers
            </L>
            <span style={{opacity: prog(b[3], 12)}}>
              <L size={30} w={700} c={INK}>
                · 自己的数据库表
              </L>
            </span>
            <En inline size={26}>
              Database table
            </En>
          </div>
        </BpBox>
        <Glow {...TBL} o={tableGlow} />

        {/* cards */}
        <TimerCard
          {...C1}
          fSlot={fWake1}
          fKind={fKind1}
          fTop={fTop1 - 8}
          time="Thu 18:00"
          what="看看回复到了没有"
          whatEn="Check whether the reply came"
          kind="跟进"
          kindEn="Follow-up"
          who="agent 自己设"
          whoEn="Set by the agent"
          hot={dueHot}
          done={prog(fDone, 14)}
        />
        <Clock x={C1.x + C1.w / 2} y={C1.y + CK.clock} r={CK.clockR} h={18} p={prog(fTop1, 20)} dim={prog(fDone, 14)} />
        <TimerCard
          {...C2}
          fSlot={fSlot2}
          fKind={fKind2}
          fTop={fTop2 - 8}
          time="Fri 09:00"
          what="每日简报"
          whatEn="Daily newsletter"
          kind="周期日程"
          kindEn="Schedule"
          who="用户设定"
          whoEn="Set by the user"
          hot={dueHot * 0.6}
          next={prog(fNext, 12)}
        />
        <Clock x={C2.x + C2.w / 2} y={C2.y + CK.clock} r={CK.clockR - 2} h={9} p={prog(fTop2, 20)} repeat spin={repeatSpin} />

        {/* scan line */}
        {scanT >= 0 && <div style={{position: 'absolute', left: scanX - 2, top: TBL.y + 64, width: 4, height: TBL.h - 80, background: Y, boxShadow: `0 0 18px 4px ${Y}88`, opacity: 0.85 * prog(fScan, 10) * (1 - prog(fDone, 12))}} />}

        {/* wire 1: set a timer */}
        <Wire pts={w1} p={prog(fW1, 18)} color={Y} w={6} flow />
        <Packet pts={w1} t={prog(fW1, 30, 4)} color={Y} r={11} />
        <Abs x={RUN.x + RUN.w} y={WY - 84} w={TBL.x - RUN.x - RUN.w} style={{...rise(fW1, 10), textAlign: 'center'}}>
          <L size={28} w={800} c={Y}>
            ① 设定时器
          </L>
          <En size={22}>Set a timer</En>
        </Abs>

        {/* b0 dashed slots for the two timer cards inside Timers */}
        <BpBox x={C1.x} y={C1.y} w={C1.w} h={C1.h} p={fWake1 >= 0 ? 0 : prog(b[0], 20, 22)} dashed />
        <BpBox x={C2.x} y={C2.y} w={C2.w} h={C2.h} p={fSlot2 >= 0 ? 0 : prog(b[0], 20, 28)} dashed />

        {/* Event inbox (a separate table); dashed slot until b3 */}
        <BpBox x={INB.x} y={INB.y} w={INB.w} h={INB.h} p={fInbox >= 0 ? 0 : prog(b[0], 20, 24)} dashed />
        <BpBox x={INB.x} y={INB.y} w={INB.w} h={INB.h} p={prog(fInbox, 22)} style={{padding: 6}}>
          <div>
            <L size={36} w={900}>
              事件收件箱
            </L>
            <En inline size={26}>
              Event inbox
            </En>
          </div>
          <L size={26} w={600} c={COL.bpFaint}>
            只放已经可以处理的事件
          </L>
        </BpBox>
        <Abs x={TBL.x} y={TBL.y + TBL.h + 8} w={TBL.w} style={{...rise(fSep, 8, 16, fDone), textAlign: 'center'}}>
          <span style={{display: 'inline-block', border: `3px dashed ${COL.bpRed}`, borderRadius: 999, padding: '0 22px'}}>
            <L size={28} w={800} c={COL.bpRed}>
              ↕ 两张表，分开存
            </L>
          </span>
        </Abs>

        {/* scheduler outcomes (b6), placed cleanly below the Timers frame */}
        <Tag x={C1.x} y={TBL.y + TBL.h + 6} w={C1.w} f={fDone}>
          ✓ 跟进：标记完成 done
        </Tag>
        <Tag x={C2.x} y={TBL.y + TBL.h + 6} w={C2.w} f={fNext + 6} color={Y}>
          → 日程：改到下一次时间
        </Tag>

        {/* Scheduler; dashed slot until b5 */}
        <BpBox x={SCH.x} y={SCH.y} w={SCH.w} h={SCH.h} p={fSch >= 0 ? 0 : prog(b[0], 20, 18)} dashed />
        <BpBox x={SCH.x} y={SCH.y} w={SCH.w} h={SCH.h} p={prog(fSch, 22)} style={{padding: 4}}>
          <L size={40} w={900} c={Y}>
            调度器
          </L>
          <En size={28} c={Y}>
            Scheduler
          </En>
          <L size={28} w={600}>
            后台服务
          </L>
          <En size={22}>Background service</En>
        </BpBox>
        <Abs x={1424} y={592} w={264} style={{...rise(fScan, 8), textAlign: 'right'}}>
          <L size={26} w={700} c={COL.bpFaint}>
            按固定间隔扫描
          </L>
        </Abs>

        {/* wire 2: find what's due */}
        <Wire pts={w2} p={prog(fW2, 16)} color={Y} w={6} flow />
        <LoopPacket pts={w2} f={fW2 - 16} period={70} color={Y} r={9} />
        <Abs x={TBL.x + TBL.w} y={WY - 84} w={SCH.x - TBL.x - TBL.w} style={{...rise(fW2, 10), textAlign: 'center'}}>
          <L size={28} w={800} c={Y}>
            ② 找出到期的
          </L>
          <En size={22}>Find what's due</En>
        </Abs>

        {/* wire 3: add an event */}
        <Wire pts={w3} p={prog(fW3, 22)} color={Y} w={6} flow />
        <Packet pts={w3} t={prog(fW3, 34, 6)} color={Y} r={12} />
        <LoopPacket pts={w3} f={fW4 + 40} period={80} color={Y} r={9} />
        <Abs x={INB.x + INB.w + 30} y={BY - 50} w={460} style={rise(fW3, 10)}>
          <L size={28} w={800} c={Y}>
            ③ 往收件箱加一条事件
          </L>
          <En inline size={22}>
            Add an event
          </En>
        </Abs>
        <Abs x={INB.x + INB.w + 24} y={BY + 12} style={{opacity: prog(fW3, 10, 38) * (1 - prog(fDone, 10)), transform: `scale(${0.6 + 0.4 * prog(fW3, 10, 38)})`, background: Y, color: '#0F4C8A', borderRadius: 999, padding: '2px 14px', fontFamily: '"Noto Sans SC", sans-serif', fontWeight: 900, fontSize: 26}}>
          +1 事件
        </Abs>

        {/* wire 4: start the run */}
        <Wire pts={w4} p={prog(fW4, 22)} color={Y} w={6} flow />
        <Packet pts={w4} t={prog(fW4, 34, 6)} color={Y} r={12} />
        <Abs x={250} y={BY - 50} w={470} style={rise(fW4, 10)}>
          <L size={28} w={800} c={Y}>
            ④ 开始运行
          </L>
          <En inline size={22}>
            Start the run
          </En>
        </Abs>
        <Abs x={RUN.x} y={RUN.y - 54} w={RUN.w} style={{...rise(fRunAgain, 10), textAlign: 'center'}}>
          <L size={32} w={900} c={Y}>
            开始下一轮
          </L>
        </Abs>

        <Src f={b[0]} color={COL.bpFaint}>
          来源：Anthropic · William Hu《Building always-on agents》§Timers · Figure 3
        </Src>
      </Drift>
    </>
  );
};
