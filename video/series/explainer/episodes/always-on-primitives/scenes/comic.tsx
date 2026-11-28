// inbox_pain · 美漫波普插曲：为什么不能让每个事件源直接调用 agent（反模式 · 示意）。
// 6 拍：b0 标题 + 睡着的 agent「怎么安全地叫醒它？」→ b1 四个唤醒源逐个弹出 → b2 每个源直接连线调用 agent
// → b3 两个事件同时到达，分裂成两轮互相竞争的运行（星标）→ b4 重复干活 / 互相覆盖结果 → b5 一次崩溃，事件丢失。
// 画面文字只用原文 §Event inbox 的说法（webhooks / scheduled tasks / background jobs、competing runs、
// duplicating work or overwriting each other、a crash can lose an event entirely）。
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {Clawd} from '@atv/lib/brand/claude';
import {Abs, at, Banner, Bubble, Burst, CP, Drift, FONT_MONO, FONT_ZH, HalftoneBg, INK, InkPanel, InkStamp, Packet, prog, rise, Src, Sweat, useDurs, Wire, Zzz} from './common';

type Pt = [number, number];

// ------------------------------------------------------------------ little inked icons for the wake-up sources
const IconChat: React.FC = () => (
  <svg width={64} height={64} viewBox="0 0 64 64">
    <path d="M8 12 H56 V42 H28 L16 54 V42 H8 Z" fill="#fff" stroke={CP.ink} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={22} cy={27} r={3.5} fill={CP.ink} />
    <circle cx={32} cy={27} r={3.5} fill={CP.ink} />
    <circle cx={42} cy={27} r={3.5} fill={CP.ink} />
  </svg>
);
const IconHook: React.FC = () => (
  <svg width={64} height={64} viewBox="0 0 64 64">
    <circle cx={32} cy={16} r={9} fill="#fff" stroke={CP.ink} strokeWidth={5} />
    <circle cx={14} cy={46} r={9} fill="#fff" stroke={CP.ink} strokeWidth={5} />
    <circle cx={50} cy={46} r={9} fill="#fff" stroke={CP.ink} strokeWidth={5} />
    <path d="M28 24 L19 38 M23 46 H41 M36 24 L45 38" stroke={CP.ink} strokeWidth={5} strokeLinecap="round" />
  </svg>
);
const IconClock: React.FC = () => (
  <svg width={64} height={64} viewBox="0 0 64 64">
    <circle cx={32} cy={34} r={24} fill="#fff" stroke={CP.ink} strokeWidth={5} />
    <path d="M32 20 V34 L42 40" stroke={CP.red} strokeWidth={5} strokeLinecap="round" fill="none" />
    <path d="M22 6 H42" stroke={CP.ink} strokeWidth={5} strokeLinecap="round" />
  </svg>
);
const IconJob: React.FC = () => (
  <svg width={64} height={64} viewBox="0 0 64 64">
    <rect x={8} y={10} width={48} height={14} rx={3} fill="#fff" stroke={CP.ink} strokeWidth={5} />
    <rect x={8} y={30} width={48} height={14} rx={3} fill="#fff" stroke={CP.ink} strokeWidth={5} />
    <rect x={8} y={30} width={30} height={14} rx={3} fill={CP.yellow} stroke={CP.ink} strokeWidth={5} />
    <path d="M14 54 H50" stroke={CP.ink} strokeWidth={5} strokeLinecap="round" />
  </svg>
);

const SOURCES: {zh: string; en: string; icon: React.FC; bg: string}[] = [
  {zh: '用户消息', en: 'User message', icon: IconChat, bg: '#FFFFFF'},
  {zh: 'Webhook 回调', en: 'Webhooks', icon: IconHook, bg: CP.panel},
  {zh: '定时任务', en: 'Scheduled tasks', icon: IconClock, bg: '#FFFFFF'},
  {zh: '后台作业', en: 'Background jobs', icon: IconJob, bg: CP.panel},
];

// geometry
const SX = 100;
const SW = 420;
const SH = 118;
const SY = (i: number) => 230 + i * 150; // source panel tops: 230 / 380 / 530 / 680
const AX = 700; // agent panel
const AY = 290;
const AW = 440;
const AH = 400;
const TY = [380, 450, 530, 600]; // where each source wire enters the agent panel
const LANE = [590, 610, 630, 650];
const srcWire = (i: number): Pt[] => {
  const sy = SY(i) + SH / 2;
  return [
    [SX + SW + 4, sy],
    [LANE[i], sy],
    [LANE[i], TY[i]],
    [AX - 8, TY[i]],
  ];
};

/** Small inked chip ("运行 1"). */
const Chip: React.FC<{children: React.ReactNode; bg?: string; color?: string; size?: number; style?: React.CSSProperties}> = ({children, bg = CP.yellow, color = CP.ink, size = 28, style}) => (
  <span style={{display: 'inline-block', background: bg, color, border: `4px solid ${CP.ink}`, borderRadius: 10, padding: '2px 14px', fontFamily: FONT_ZH, fontWeight: 900, fontSize: size, lineHeight: 1.25, whiteSpace: 'nowrap', ...style}}>
    {children}
  </span>
);

export const InboxPain: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useBeats();
  const d = useDurs();

  // ---- timing marks
  const tAwake = at(b, d, 2, 0.55); // packets reach the agent, it wakes
  const tPair = at(b, d, 3, 0.1); // two events leave at the same time
  const tSplit = at(b, d, 3, 0.4); // agent splits into two runs
  const tClash = at(b, d, 3, 0.55);
  const tDup = at(b, d, 4, 0.05);
  const tWriteA = at(b, d, 4, 0.3);
  const tWriteB = at(b, d, 4, 0.5);
  const tOver = at(b, d, 4, 0.68);
  const tCrash = at(b, d, 5, 0.12);
  const tDrop = at(b, d, 5, 0.3);
  const tLost = at(b, d, 5, 0.58);

  const asleep = tAwake < 0;
  const split = tSplit >= 0;
  const crashed = tCrash >= 0;
  const shake = crashed && tCrash < 18 ? Math.sin(tCrash * 2.2) * (18 - tCrash) * 0.7 : 0;
  const bubbleOut = 1 - prog(b[2], 10);
  const bannerOut = 1 - prog(b[4], 10);
  const clashOut = 1 - prog(b[5], 12);
  const stateDim = 1 - prog(tCrash, 12) * 0.5;
  const tagRise = rise(b[2], 10);
  const pairRise = rise(tPair, 10);

  return (
    <>
      <HalftoneBg />
      <Drift zoom={0.018} dy={-6}>
        {/* ---- b0 title */}
        <Banner x={100} y={100} f={b[0]} size={56}>
          元语 ① · 事件收件箱 <span style={{fontSize: 36, fontFamily: FONT_MONO}}>Event inbox</span>
        </Banner>

        {/* ---- b2+ anti-pattern tag (top right, kept below y 110) */}
        <Abs x={1530} y={122} style={{opacity: tagRise.opacity, transform: `${tagRise.transform} rotate(3deg)`}}>
          <Chip bg="#fff" color={CP.red} size={30}>
            反模式 · 示意
          </Chip>
        </Abs>

        {/* ---- b0 empty slots for the wake-up sources (filled in b1) */}
        {SOURCES.map((s, i) => (
          <div key={s.zh} style={{position: 'absolute', left: SX, top: SY(i), width: SW, height: SH, borderRadius: 14, border: `4px dashed rgba(44,50,67,0.45)`, transform: `rotate(${i % 2 ? 1 : -1}deg)`, opacity: prog(at(b, d, 0, 0.55 + i * 0.06), 10) * (1 - prog(at(b, d, 1, [0.28, 0.45, 0.62, 0.8][i]), 6)), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MONO, fontSize: 40, fontWeight: 800, color: 'rgba(44,50,67,0.45)'}}>
            ?
          </div>
        ))}

        {/* ---- b1 wake-up sources, one per mention */}
        {SOURCES.map((s, i) => {
          const f = at(b, d, 1, [0.28, 0.45, 0.62, 0.8][i]);
          const Icon = s.icon;
          const hot = i < 2 && tPair >= 0 && !crashed;
          return (
            <InkPanel key={s.zh} x={SX} y={SY(i)} w={SW} h={SH} f={f} bg={hot ? CP.yellow : s.bg} rot={i % 2 ? 1 : -1} pad={0}>
              <div style={{position: 'absolute', left: 22, top: 22}}>
                <Icon />
              </div>
              <div style={{position: 'absolute', left: 104, top: 12, fontSize: 36, fontWeight: 900, lineHeight: 1.2, whiteSpace: 'nowrap'}}>{s.zh}</div>
              <div style={{position: 'absolute', left: 106, top: 60, fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: '#5A6272', whiteSpace: 'nowrap'}}>{s.en}</div>
            </InkPanel>
          );
        })}

        {/* ---- b2 every source calls the agent directly */}
        {SOURCES.map((_, i) => (
          <Wire key={i} pts={srcWire(i)} p={prog(at(b, d, 2, 0.08 + i * 0.06), 18)} color={CP.ink} w={6} />
        ))}
        {SOURCES.map((_, i) => (
          <Packet key={i} pts={srcWire(i)} t={prog(at(b, d, 2, 0.3 + i * 0.05), 18)} color={CP.red} r={11} />
        ))}
        <div style={{opacity: bannerOut}}>
          <Banner x={600} y={742} f={at(b, d, 2, 0.15)} size={40} bg="#fff" rot={-1.5}>
            诱人的做法：每个事件源<span style={{color: CP.red}}>直接调用</span> agent
          </Banner>
        </div>

        {/* ---- b3 two events at the same time */}
        {[0, 1].map((i) => (
          <Packet key={i} pts={srcWire(i)} t={prog(tPair, 26)} color={CP.red} r={15} />
        ))}
        <Abs x={528} y={218} style={{opacity: (pairRise.opacity as number) * (1 - prog(tCrash, 10)), transform: pairRise.transform}}>
          <Chip bg={CP.red} color="#fff" size={28} style={{transform: 'rotate(-4deg)'}}>
            同时到达！
          </Chip>
        </Abs>

        {/* ---- the agent panel (one sleeping Clawd → two competing runs → one crashes) */}
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${shake}px)`}}>
          <InkPanel x={AX} y={AY} w={AW} h={AH} f={b[0] - 8} bg={split ? CP.panel : '#FFFFFF'} pad={0}>
            <div style={{position: 'absolute', left: 22, top: 14, fontFamily: FONT_MONO, fontSize: 28, fontWeight: 800, letterSpacing: 2}}>AGENT</div>
            {!split ? (
              <>
                <div style={{position: 'absolute', left: 115, top: 150}}>
                  <Clawd size={200} pose={{eyes: asleep ? 'closed' : 'open', arms: asleep ? 'down' : 'up'}} blink={!asleep} hop={!asleep} />
                </div>
                {asleep && <Zzz x={320} y={120} color={CP.ink} size={38} />}
              </>
            ) : (
              [0, 1].map((i) => {
                const pop = prog(tSplit - i * 4, 12);
                const dead = i === 1 && crashed;
                const fall = dead ? prog(tCrash, 20) : 0;
                const jitter = tClash >= 0 && !crashed ? Math.sin((frame + i * 9) / 3) * 3 : 0;
                return (
                  <div key={i} style={{position: 'absolute', left: 36 + i * 200, top: 100, width: 160, textAlign: 'center', opacity: pop, transform: `scale(${0.6 + 0.4 * pop}) rotate(${fall * 24}deg) translateY(${fall * 20}px)`}}>
                    <div style={{filter: dead ? 'grayscale(1) brightness(0.7)' : 'none', display: 'flex', justifyContent: 'center', transform: `translateX(${jitter}px)`}}>
                      <Clawd size={150} pose={{arms: 'up', eyes: i ? 'left' : 'right'}} blink={false} seed={i} />
                    </div>
                    <div style={{marginTop: 18}}>
                      <Chip bg={dead ? '#C9CCD3' : i ? CP.pink : CP.yellow} size={28}>
                        {dead ? '崩溃 ✕' : `运行 ${i + 1}`}
                      </Chip>
                    </div>
                  </div>
                );
              })
            )}
          </InkPanel>
          {/* b4 · both runs do the same work (stamped on the light panel) */}
          <InkStamp x={AX + 90} y={AY + 296} f={tDup} size={48} rot={-6}>
            重复干活
          </InkStamp>
        </div>

        {/* ---- b0 question bubble */}
        <div style={{opacity: bubbleOut}}>
          <Bubble x={1200} y={250} w={580} h={140} f={at(b, d, 0, 0.35)} tx={1090} ty={380} size={46}>
            怎么安全地叫醒它？
          </Bubble>
        </div>

        {/* ---- b3 clash burst */}
        <div style={{opacity: clashOut}}>
          <Burst x={1490} y={320} r={128} f={tClash} size={44}>
            两轮运行
            <br />
            互相竞争！
          </Burst>
        </div>

        {/* ---- b4 the results the runs write: duplicated, then overwritten */}
        <div style={{opacity: stateDim}}>
          <Wire pts={[[AX + AW + 8, 540], [1232, 540]]} p={prog(tWriteA - 6, 10)} color={CP.ink} w={6} />
          <Wire pts={[[AX + AW + 8, 640], [1232, 640]]} p={prog(tWriteB - 6, 10)} color={CP.red} w={6} />
          <InkPanel x={1240} y={470} w={580} h={330} f={tDup} bg="#FFFFFF" rot={1} pad={0}>
            <div style={{position: 'absolute', left: 28, top: 18, fontSize: 36, fontWeight: 900}}>写下的结果</div>
            <div style={{position: 'absolute', left: 28, top: 92, display: 'flex', alignItems: 'center', gap: 16, ...rise(tWriteA, 12)}}>
              <Chip size={26}>运行 1</Chip>
              <span style={{fontSize: 34, fontWeight: 800, position: 'relative'}}>
                写入 结果 A
                <span style={{position: 'absolute', left: -4, right: -4, top: '52%', height: 6, background: CP.red, transformOrigin: 'left', transform: `scaleX(${prog(tOver, 10)})`}} />
              </span>
            </div>
            <div style={{position: 'absolute', left: 28, top: 172, display: 'flex', alignItems: 'center', gap: 16, ...rise(tWriteB, 12)}}>
              <Chip bg={CP.pink} size={26}>运行 2</Chip>
              <span style={{fontSize: 34, fontWeight: 800}}>写入 结果 B</span>
            </div>
          </InkPanel>
          <InkStamp x={1440} y={706} f={tOver} size={46} rot={-5}>
            互相覆盖
          </InkStamp>
          <Sweat x={1090} y={300} f={tOver} />
        </div>

        {/* ---- b5 a crash loses the event */}
        <Burst x={1060} y={300} r={112} f={tCrash} color="#FFFFFF" size={58} points={14}>
          崩溃！
        </Burst>
        {(() => {
          const p = prog(tDrop, 22);
          return (
            <div style={{position: 'absolute', left: 0, top: 0, opacity: p, transform: `translateY(${(1 - p) * -90}px) rotate(${(1 - p) * 10 - 3}deg)`, transformOrigin: '900px 790px'}}>
              <div style={{position: 'absolute', left: 660, top: 734, width: 540, height: 104, background: '#FFFFFF', border: `${INK}px dashed ${CP.ink}`, borderRadius: 14, boxShadow: `8px 8px 0 ${CP.ink}`, boxSizing: 'border-box', padding: '12px 22px', fontFamily: FONT_ZH, color: CP.ink}}>
                <div style={{fontSize: 34, fontWeight: 900, lineHeight: 1.2}}>这条事件</div>
                <div style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: '#5A6272'}}>lost entirely</div>
              </div>
            </div>
          );
        })()}
        <InkStamp x={946} y={742} f={tLost} size={50} rot={-8}>
          彻底丢失
        </InkStamp>
        <Sweat x={1000} y={420} f={tLost} />

        <Src f={b[0]} color={CP.ink}>
          来源：William Hu《Building always-on agents》§Event inbox（Claude 官方，2026-11-13）· 运行与结果为示意
        </Src>
      </Drift>
    </>
  );
};
