// Prodpage scenes, part 1: cycle (fig 1, the run cycle) and inbox_arch (fig 2, the event inbox).
// Both redraw the article's own figures with their labels (English as in the figure, Chinese gloss beside it), and
// light one piece per sentence: cards go wait -> lit -> done, wires draw in when their step is spoken, a packet
// carries the event along the wire that is being talked about.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {
  A,
  Abs,
  ACC,
  at,
  Card,
  Chip,
  clamp01,
  DbRow,
  FONT_MONO,
  FONT_ZH,
  Halo,
  Head,
  lerp,
  Node,
  Packet,
  PP,
  PrimNav,
  ProdBg,
  prog,
  rise,
  Src,
  StepNum,
  Tray,
  useDurs,
  Wire,
  WireLabel,
  Zzz,
  Drift,
} from './common';

/** wait -> lit -> done between two frame marks (frames-since values). */
const st = (on: number, off: number): 'wait' | 'lit' | 'done' => (on < 0 ? 'wait' : off >= 0 ? 'done' : 'lit');

/** Swap headline: first title until `swap`, then the second. */
const SwapHead: React.FC<{eyebrow: string; f: number; swap: number; a: React.ReactNode; b: React.ReactNode; size?: number}> = ({eyebrow, f, swap, a, b, size = 60}) => {
  const k = prog(swap, 14);
  return (
    <>
      <div style={{opacity: 1 - k}}>
        <Head eyebrow={eyebrow} f={f} size={size}>
          {a}
        </Head>
      </div>
      <div style={{opacity: k}}>
        <Head eyebrow={eyebrow} f={swap} size={size}>
          {b}
        </Head>
      </div>
    </>
  );
};

// =================================================================== cycle (fig 1)
const BAR = {x: 100, y: 236, w: 1720, h: 84};
const SEGS: {k: 'a' | 'r'; x0: number; x1: number}[] = [
  {k: 'a', x0: 100, x1: 560},
  {k: 'r', x0: 560, x1: 640},
  {k: 'a', x0: 640, x1: 1180},
  {k: 'r', x0: 1180, x1: 1260},
  {k: 'a', x0: 1260, x1: 1820},
];
const RUN_ORANGE = '#EFB48C';

const StepCard: React.FC<{x: number; y: number; w: number; h: number; f: number; state: 'wait' | 'lit' | 'done'; n: number; en: string; zh: string}> = ({x, y, w, h, f, state, n, en, zh}) => (
  <Card x={x} y={y} w={w} h={h} f={f} state={state}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
      <StepNum n={n} on={state === 'lit'} size={42} color={state === 'lit' ? ACC : '#9A968E'} />
      <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 34, color: state === 'lit' ? ACC : PP.ink}}>{zh}</span>
    </div>
    <div style={{fontFamily: FONT_ZH, fontWeight: 700, fontSize: 26, color: PP.sub, marginTop: 12, whiteSpace: 'nowrap'}}>{en}</div>
  </Card>
);

export const Cycle: React.FC = () => {
  const b = useBeats();
  const d = useDurs();
  const frame = useCurrentFrame();

  // b0: one solid "always on" bar, struck at "不是底层的实现"; b1: it breaks into asleep / run segments
  const strike = prog(at(b, d, 0, 0.7), 14);
  const seg = prog(b[1], 20);

  // playhead: idles in the first asleep stretch, reaches run 1 on b2, sits there through the run (b3–b4),
  // walks into the next asleep stretch on b5, then on to run 2 and beyond on b6 ("无限重复").
  const ph = (() => {
    let x = lerp(220, 470, prog(b[1], d[1] + 4));
    x = lerp(x, 600, prog(b[2], 26));
    x = lerp(x, 1110, prog(b[5], 50));
    x = lerp(x, 1220, prog(at(b, d, 6, 0.62), 40));
    x = lerp(x, 1520, prog(at(b, d, 6, 0.85), 40));
    return x;
  })();
  const inRun1 = b[2] >= 0 && b[5] < 0;
  const run2 = Math.abs(ph - 1220) < 40;

  // four step cards (b3: ① then ②; b4: ③ then ④)
  const s1 = b[3];
  const s2 = at(b, d, 3, 0.43);
  const s3 = b[4];
  const s4 = at(b, d, 4, 0.41);
  const end = b[5];
  const steps: [number, number, number, string, string][] = [
    [1, s1, s2, 'An event arrives', '事件到达'],
    [2, s2, s3, 'A session starts', '开启会话'],
    [3, s3, s4, 'The agent loop runs', 'agent 循环干活'],
    [4, s4, end, 'The run writes back', '写回状态'],
  ];
  const TR = {x: 100, y: 404, w: 1720, h: 248};
  const cw = 404;
  const cx = (i: number) => TR.x + 22 + i * (cw + 16);
  const SS = {x: 100, y: 730, w: 1720, h: 96};

  const trayOn = prog(b[2] - 10, 16);
  const trayDim = 1 - 0.45 * prog(b[5], 16) * (1 - prog(b[6], 14));

  return (
    <>
      <ProdBg />
      <Drift zoom={0.025} dy={-12}>
      <SwapHead
        eyebrow="底层运行模型 · THE CYCLE"
        f={b[0]}
        swap={b[1]}
        a={
          <>
            “常驻”只是对外的<A>体验</A>
          </>
        }
        b={
          <>
            底下是<A>睡眠 + 唤醒</A>的离散循环
          </>
        }
      />
      <PrimNav cur={-1} f={b[0]} />

      {/* ---- b0/b1: experience vs implementation (leaves when the run tray arrives) ---- */}
      <div style={{opacity: 1 - prog(b[2] - 4, 14)}}>
        <Card x={100} y={380} w={820} h={430} f={b[0] - 6} state={st(b[0] - 6, b[1])}>
          <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: PP.sub}}>对外的体验 · USER EXPERIENCE</div>
          <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 88, color: PP.ink, marginTop: 20, lineHeight: 1.1}}>一直在线</div>
          <div style={{fontFamily: FONT_ZH, fontWeight: 700, fontSize: 32, color: PP.sub, marginTop: 22}}>“always on” 只是在描述用户体验</div>
          <div style={{position: 'absolute', left: 32, right: 32, bottom: 28, padding: '16px 22px', borderRadius: 14, background: '#F5F2EC', fontFamily: FONT_ZH, fontWeight: 700, fontSize: 26, color: PP.sub}}>
            不是在描述底层实现 · not the implementation
          </div>
        </Card>
        <Card x={1000} y={380} w={820} h={430} f={b[1]} state={st(b[1], b[2])}>
          <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: ACC}}>底层的实现 · UNDERNEATH</div>
          <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 88, color: ACC, marginTop: 20, lineHeight: 1.1}}>睡眠 + 唤醒</div>
          <div style={{fontFamily: FONT_ZH, fontWeight: 700, fontSize: 32, color: PP.ink, marginTop: 22, lineHeight: 1.4}}>大部分时间在睡，隔一阵醒来干一段活</div>
          <div style={{position: 'absolute', left: 32, right: 32, bottom: 28, padding: '16px 22px', borderRadius: 14, background: '#FBEAE4', fontFamily: FONT_ZH, fontWeight: 800, fontSize: 26, color: ACC}}>
            睡着不花算力 · wakes briefly for a run
          </div>
        </Card>
        <Abs x={924} y={554} style={{...rise(b[1] - 6, 10), fontFamily: FONT_ZH, fontWeight: 900, fontSize: 64, color: PP.sub}}>≠</Abs>
      </div>

      {/* ---- timeline bar ---- */}
      <div style={{position: 'absolute', left: BAR.x, top: BAR.y, width: BAR.w, height: BAR.h, borderRadius: 14, overflow: 'hidden', ...rise(b[0], 14)}}>
        {/* b0: the user-facing "always on" bar */}
        <div style={{position: 'absolute', inset: 0, background: ACC, opacity: 1 - seg, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <span style={{position: 'relative', fontFamily: FONT_ZH, fontWeight: 900, fontSize: 38, color: '#fff'}}>
            Always on · 对外看起来一直在线
            <span style={{position: 'absolute', left: -6, top: '52%', height: 5, background: PP.ink, borderRadius: 3, width: `${strike * 104}%`}} />
          </span>
        </div>
        {/* b1+: what actually runs */}
        {SEGS.map((s, i) => {
          const isRun = s.k === 'r';
          const hot = isRun && ((i === 1 && inRun1) || (i === 3 && run2));
          const zero = !isRun && i === 2 && b[5] >= 0;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: s.x0 - BAR.x,
                top: 0,
                width: s.x1 - s.x0,
                height: BAR.h,
                background: isRun ? (hot ? ACC : RUN_ORANGE) : '#E2DED5',
                opacity: seg * (i === 4 ? 1 : 1),
                display: 'flex',
                alignItems: 'center',
                paddingLeft: isRun ? 0 : 30,
                boxSizing: 'border-box',
                gap: 12,
                maskImage: i === 4 ? 'linear-gradient(90deg, black 70%, transparent)' : i === 0 ? 'linear-gradient(90deg, transparent, black 25%)' : undefined,
                WebkitMaskImage: i === 4 ? 'linear-gradient(90deg, black 70%, transparent)' : i === 0 ? 'linear-gradient(90deg, transparent, black 25%)' : undefined,
              }}
            >
              {!isRun && (
                <>
                  <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 32, color: PP.ink}}>Asleep</span>
                  <span style={{fontFamily: FONT_ZH, fontWeight: 600, fontSize: 24, color: PP.sub}}>no tokens spent</span>
                  {zero && (
                    <span style={{marginLeft: 10, padding: '2px 16px', borderRadius: 999, background: PP.ink, color: '#fff', fontFamily: FONT_ZH, fontWeight: 900, fontSize: 28, opacity: prog(b[5] - 20, 12)}}>0 token</span>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
      {/* playhead */}
      <Abs x={ph - 16} y={BAR.y - 30} style={{opacity: seg}}>
        <svg width={32} height={24}>
          <path d="M2 2 L30 2 L16 22 Z" fill={PP.ink} />
        </svg>
      </Abs>
      <div style={{position: 'absolute', left: ph - 1.5, top: BAR.y - 6, width: 3, height: BAR.h + 12, background: PP.ink, opacity: seg * 0.6}} />
      <Zzz x={ph + 18} y={BAR.y - 6} on={seg * (inRun1 && b[5] < 0 ? 0 : 1) * (run2 ? 0 : 1)} size={30} />

      {/* event arriving into run 1 (b2) */}
      <Packet pts={[[600, 150], [600, BAR.y + 4]]} t={prog(b[2] - 4, 22) * (b[2] < 40 ? 1 : 0)} label="event" />

      {/* zoom callout from run 1 down to the run tray */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: trayOn * (1 - 0.6 * prog(b[5], 16))}}>
        <path d={`M560 ${BAR.y + BAR.h} L${TR.x} ${TR.y} M640 ${BAR.y + BAR.h} L${TR.x + TR.w} ${TR.y}`} stroke={ACC} strokeWidth={2.5} strokeDasharray="8 7" fill="none" opacity={0.7} />
      </svg>

      {/* ---- run tray with four steps ---- */}
      <div style={{opacity: trayDim}}>
        <Tray x={TR.x} y={TR.y} w={TR.w} h={TR.h} f={b[2] - 10} title="Run · 一次运行" sub="awake briefly · 有事件进来才醒，醒一小会儿" on={inRun1 && b[3] >= 0} />
        {/* session chip (b6) */}
        <Abs x={TR.x + TR.w - 760} y={TR.y + 14} w={740} style={{...rise(b[6], 12), display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 12}}>
          <Chip tone="accent" size={24}>
            session · 会话
          </Chip>
          <span style={{fontFamily: FONT_ZH, fontWeight: 700, fontSize: 26, color: PP.ink, opacity: prog(at(b, d, 6, 0.43), 12)}}>= 消息 + 工具调用的记录</span>
        </Abs>
        {steps.map(([n, on, off, en, zh], i) => trayOn <= 0 ? null : (
          <StepCard key={n} x={cx(i)} y={TR.y + 74} w={cw} h={152} f={on} state={st(on, off)} n={n} en={en} zh={zh} />
        ))}
      </div>

      {/* ---- stored state ---- */}
      <div style={{position: 'absolute', left: SS.x, top: SS.y, width: SS.w, height: SS.h, borderRadius: 20, background: '#ECE7DD', display: 'flex', alignItems: 'center', gap: 22, paddingLeft: 30, boxSizing: 'border-box', ...rise(s2 + 6, 14), border: `3px solid ${b[5] >= 0 ? ACC : 'transparent'}`}}>
        <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 36, color: PP.ink}}>Stored state</span>
        <span style={{fontFamily: FONT_ZH, fontWeight: 700, fontSize: 28, color: PP.ink}}>存下的状态</span>
        <span style={{fontFamily: FONT_ZH, fontWeight: 600, fontSize: 24, color: PP.sub}}>Carries over between runs · 跨轮保留</span>
        <span style={{marginLeft: 'auto', marginRight: 30, opacity: prog(at(b, d, 5, 0.7), 12)}}>
          <Chip tone="accent" size={26}>
            睡着时只留它跨轮存活
          </Chip>
        </span>
      </div>
      <Halo x={SS.x} y={SS.y} w={SS.w} h={SS.h} f={at(b, d, 5, 0.7)} on={b[6] < 0} />
      {/* read (step 2) and write (step 4) */}
      <Wire pts={[[cx(1) + cw / 2, SS.y - 4], [cx(1) + cw / 2, TR.y + TR.h + 4]]} p={prog(s2 + 4, 16)} color={b[5] >= 0 ? '#9A968E' : ACC} w={5} />
      <WireLabel x={cx(1) + cw / 2 + 16} y={TR.y + TR.h + 22} f={s2 + 8} color={b[5] >= 0 ? '#9A968E' : ACC}>
        read · 读出上下文
      </WireLabel>
      <Wire pts={[[cx(3) + cw / 2, TR.y + TR.h + 4], [cx(3) + cw / 2, SS.y - 4]]} p={prog(s4 + 4, 16)} color={b[5] >= 0 ? '#9A968E' : ACC} w={5} />
      <WireLabel x={cx(3) + cw / 2 + 16} y={TR.y + TR.h + 22} f={s4 + 8} color={b[5] >= 0 ? '#9A968E' : ACC}>
        write · 写回
      </WireLabel>
      <Packet pts={[[cx(1) + cw / 2, SS.y - 4], [cx(1) + cw / 2, TR.y + TR.h + 4]]} t={prog(s2 + 10, 20)} />
      <Packet pts={[[cx(3) + cw / 2, TR.y + TR.h + 4], [cx(3) + cw / 2, SS.y - 4]]} t={prog(s4 + 10, 20)} />

      {/* b6: the loop repeats */}
      <Abs x={1560} y={BAR.y + BAR.h + 8} w={260} style={{...rise(at(b, d, 6, 0.74), 12), textAlign: 'right'}}>
        <span style={{display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: FONT_ZH, fontWeight: 900, fontSize: 28, color: ACC}}>
          <span style={{display: 'inline-block', transform: `rotate(${frame * 4}deg)`}}>↻</span> 无限重复
        </span>
      </Abs>
      <Src f={b[0]}>重绘自原文 Fig. 1（Building always-on agents · Claude）</Src>
      </Drift>
    </>
  );
};

// =================================================================== inbox_arch (fig 2)
const TB = {x: 320, y: 376, w: 840, h: 372};
const RX = 340;
const RW = 800;
const RY = [478, 542, 616, 678];
const HN = {x: 560, y: 228, w: 380, h: 100};
const WK = {x: 320, y: 806, w: 340, h: 90};
const RN = {x: 880, y: 806, w: 280, h: 90};

type Practice = {t: string; en: string; body: string};
const PRACTICES: Practice[] = [
  {t: '快速确认', en: 'acknowledge quickly', body: '有些来源（如 webhook）把慢响应当失败；深度检查（如提示词注入）放进运行里做'},
  {t: '按唯一 ID 去重', en: 'deduplicate', body: '每个事件追加成一行、跟踪状态；ID 来自事件源'},
  {t: '合并成批', en: 'batch pending events', body: '用户连发几条，合并进一轮运行，只需回复一次'},
  {t: '唯一事实来源 · 单 worker', en: '', body: 'worker 挂了，新的接手重试；同一时间只跑一个'},
];

export const InboxArch: React.FC = () => {
  const b = useBeats();
  const d = useDurs();
  const frame = useCurrentFrame();

  // event timeline
  const evIn = b[1]; // event → handler
  const write1 = at(b, d, 1, 0.55); // write the event (row 14:02)
  const dupe = b[2] + 30; // duplicate delivered
  const drop = at(b, d, 2, 0.72);
  const ev2 = b[3] - 4; // the user's message lands (row 14:05)
  const wake = b[3] + 24;
  const read = at(b, d, 3, 0.53);
  const batch = b[4];
  const start = at(b, d, 4, 0.6);
  const wait = b[5];
  const mark = at(b, d, 5, 0.6);
  const crash = at(b, d, 6, 0.3);
  const retry = at(b, d, 6, 0.72);

  const running = start >= 0 && wait < 20;
  const doneRun = wait >= 20;
  const crashed = crash >= 0 && retry < 0;

  const cols = (when: string, what: string, sess: string) => [
    {text: when, w: 100, mono: true},
    {text: what, w: 410},
    {text: sess, w: 140, mono: true},
  ];
  const pend34 = mark >= 0 ? 'done' : 'pending';

  return (
    <>
      <ProdBg />
      <Drift zoom={0.025} dy={-12}>
      <Head eyebrow="元语 1 · EVENT INBOX" f={b[0]} size={60}>
        事件先进<A>收件箱</A>，再叫醒 agent
      </Head>
      <PrimNav cur={0} f={b[0]} />

      {/* ---- incoming event + handler ---- */}
      <WireLabel x={108} y={258} f={b[0] + 10} color={PP.sub} size={28}>
        An event 事件
      </WireLabel>
      <Wire pts={[[330, 278], [HN.x - 6, 278]]} p={prog(b[0] + 6, 16)} color={PP.ink} w={5} />
      <Node x={HN.x} y={HN.y} w={HN.w} h={HN.h} f={b[0] + 4} name="Handler 接收器" role="HTTP endpoint" on={evIn >= 0 && b[2] < 0} dim={evIn < 0} />
      <Packet pts={[[340, 278], [HN.x, 278]]} t={prog(evIn, 18)} />
      <Packet pts={[[340, 278], [HN.x, 278]]} t={prog(dupe - 22, 18)} color="#9A968E" />
      <Packet pts={[[340, 278], [HN.x, 278]]} t={prog(ev2 - 20, 16)} />

      {/* 1. write the event */}
      <Wire pts={[[760, HN.y + HN.h + 2], [760, TB.y - 4]]} p={prog(write1 - 10, 12)} w={6} />
      <WireLabel x={778} y={HN.y + HN.h + 12} f={write1 - 10}>
        ① 写入事件 Write the event
      </WireLabel>
      <Packet pts={[[760, HN.y + HN.h], [760, RY[2]]]} t={prog(write1 - 4, 18)} />
      <Packet pts={[[760, HN.y + HN.h], [760, RY[1]]]} t={prog(dupe - 4, 16)} color="#9A968E" />
      <Packet pts={[[760, HN.y + HN.h], [760, RY[3]]]} t={prog(ev2, 16)} />

      {/* ---- the inbox table ---- */}
      <Tray x={TB.x} y={TB.y} w={TB.w} h={TB.h} f={at(b, d, 0, 0.45)} title="Event inbox 事件收件箱" sub="Database table · 数据库表" on={b[0] >= 0 && b[1] < 0} />
      <Halo x={TB.x} y={TB.y} w={TB.w} h={TB.h} f={at(b, d, 0, 0.5)} on={b[1] < 0} />
      <Abs x={RX + 22} y={442} w={RW - 44} style={{...rise(at(b, d, 0, 0.5), 10), display: 'flex', fontFamily: FONT_ZH, fontWeight: 800, fontSize: 22, color: PP.sub}}>
        <span style={{width: 100}}>When</span>
        <span style={{width: 410}}>What happened</span>
        <span style={{width: 140}}>Session</span>
        <span style={{marginLeft: 'auto'}}>Status</span>
      </Abs>
      <DbRow x={RX} y={RY[0]} w={RW} h={56} f={at(b, d, 0, 0.55)} state="done" cols={cols('09:00', 'A record changed', '–')} status="done" statusTone="sub" />
      <DbRow x={RX} y={RY[1]} w={RW} h={56} f={dupe} state={dupe < 0 ? 'wait' : drop >= 0 ? 'dropped' : 'new'} cols={cols('09:00', 'Delivered twice, same ID', '–')} status={drop >= 0 ? 'dropped' : 'same ID?'} statusTone={drop >= 0 ? 'sub' : 'bad'} />
      <DbRow x={RX} y={RY[2]} w={RW} h={56} f={write1} state={write1 < 0 ? 'wait' : mark >= 0 ? 'done' : b[2] < 0 ? 'new' : 'pending'} cols={cols('14:02', 'A background job finished', 'Chat ID')} status={pend34} statusTone={mark >= 0 ? 'good' : 'acc'} />
      <DbRow x={RX} y={RY[3]} w={RW} h={56} f={ev2} state={ev2 < 0 ? 'wait' : mark >= 0 ? 'done' : b[4] < 0 ? 'new' : 'pending'} cols={cols('14:05', 'The user sent a message', 'Chat ID')} status={pend34} statusTone={mark >= 0 ? 'good' : 'acc'} />
      {/* drop stamp */}
      <Abs x={RX + 470} y={RY[1] + 8} style={{opacity: prog(drop, 8), transform: `rotate(-6deg) scale(${1.3 - 0.3 * prog(drop, 8)})`}}>
        <span style={{border: `4px solid ${PP.bad}`, color: PP.bad, borderRadius: 8, padding: '0 12px', fontFamily: FONT_ZH, fontWeight: 900, fontSize: 26, background: 'rgba(255,255,255,0.85)'}}>重复 · 丢弃</span>
      </Abs>
      {/* batch bracket around the two Chat ID rows */}
      <div style={{position: 'absolute', left: RX - 8, top: RY[2] - 8, width: RW + 16, height: RY[3] - RY[2] + 56 + 16, borderRadius: 18, border: `4px solid ${ACC}`, opacity: prog(batch, 12) * (mark >= 0 ? 0.4 : 1), boxShadow: `0 0 0 ${4 + 3 * Math.sin(frame / 8)}px ${ACC}22`}} />
      <Wire pts={[[RX + RW + 10, RY[3] + 4], [1186, RY[3] + 4], [1186, 640], [1214, 640]]} p={prog(batch + 6, 14)} w={4} opacity={mark >= 0 ? 0.4 : 1} />

      {/* 2. wake the worker (dashed, round the left side) */}
      <Wire pts={[[620, HN.y + HN.h + 2], [620, 356], [282, 356], [282, WK.y + 45], [WK.x - 6, WK.y + 45]]} p={prog(wake, 26)} dashed w={5} />
      <Packet pts={[[620, HN.y + HN.h + 2], [620, 356], [282, 356], [282, WK.y + 45], [WK.x - 6, WK.y + 45]]} t={prog(wake + 4, 30)} />
      <WireLabel x={96} y={540} w={176} f={wake + 10} align="right">
        ② 唤醒
        <br />
        Wake the worker
      </WireLabel>

      {/* worker + run */}
      <Node x={WK.x} y={WK.y} w={WK.w} h={WK.h} f={b[0] + 12} name={retry >= 0 ? 'Worker（新）' : 'Worker 工作进程'} role="Background service" on={wake + 20 >= 0 && !crashed} dim={wake + 20 < 0 || crashed} size={30} />
      <Node x={RN.x} y={RN.y} w={RN.w} h={RN.h} f={b[0] + 16} name="Run 运行" role="The agent loop" on={running} dim={start < 0} size={30} />
      {running && (
        <Abs x={RN.x + RN.w - 46} y={RN.y + 12}>
          <div style={{width: 28, height: 28, borderRadius: 14, border: `4px solid ${ACC}33`, borderTopColor: ACC, transform: `rotate(${frame * 12}deg)`}} />
        </Abs>
      )}
      {doneRun && (
        <Abs x={RN.x + RN.w - 50} y={RN.y + 10} style={{opacity: prog(wait - 20, 10)}}>
          <StepNum n="✓" size={34} color={PP.good} />
        </Abs>
      )}
      {/* crash mark on the worker (b6) */}
      <Abs x={WK.x + WK.w - 60} y={WK.y - 22} style={{opacity: prog(crash, 8) * (1 - prog(retry, 10)), transform: `rotate(-8deg)`}}>
        <span style={{background: PP.bad, color: '#fff', borderRadius: 8, padding: '2px 12px', fontFamily: FONT_ZH, fontWeight: 900, fontSize: 24}}>挂了 ✗</span>
      </Abs>

      {/* 3. read what's pending / 6. mark done */}
      <Wire pts={[[400, TB.y + TB.h + 2], [400, WK.y - 4]]} p={prog(read, 12)} w={6} />
      <WireLabel x={414} y={TB.y + TB.h + 12} f={read} size={22}>
        ③ 读出 pending
      </WireLabel>
      <Packet pts={[[400, RY[3] + 28], [400, WK.y]]} t={prog(read + 4, 18)} />
      <Packet pts={[[400, RY[3] + 28], [400, WK.y]]} t={prog(retry + 6, 18)} />
      <Wire pts={[[640, WK.y - 4], [640, TB.y + TB.h + 2]]} p={prog(mark, 12)} w={6} color={PP.good} />
      <WireLabel x={654} y={TB.y + TB.h + 12} f={mark} size={22} color={PP.good}>
        ⑥ 标记完成 Mark done
      </WireLabel>
      <Packet pts={[[640, WK.y], [640, RY[3] + 28]]} t={prog(mark + 4, 18)} color={PP.good} />

      {/* 4. start the run / 5. wait for it to finish */}
      <Wire pts={[[WK.x + WK.w + 4, 834], [RN.x - 6, 834]]} p={prog(start, 12)} w={6} />
      <Packet pts={[[WK.x + WK.w + 4, 834], [RN.x - 6, 834]]} t={prog(start + 4, 16)} />
      <WireLabel x={WK.x + WK.w + 18} y={800} f={start} size={22}>
        ④ 启动运行
      </WireLabel>
      <Wire pts={[[RN.x - 6, 872], [WK.x + WK.w + 4, 872]]} p={prog(wait, 12)} w={6} />
      <WireLabel x={WK.x + WK.w + 18} y={842} f={wait} size={22}>
        ⑤ 等它结束
      </WireLabel>

      {/* ---- best practices (article) ---- */}
      {PRACTICES.map((p, i) => {
        const on = [b[1], b[2], b[4], b[6]][i];
        const off = [b[2], b[3], b[5], -1][i];
        const y = 216 + i * 162;
        const state = st(on, off);
        return (
          <Card key={p.t} x={1220} y={y} w={600} h={152} f={on} state={state} style={{padding: '14px 24px'}}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 12}}>
              <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 30, color: state === 'lit' ? ACC : PP.ink, whiteSpace: 'nowrap'}}>{p.t}</span>
              <span style={{fontFamily: 'Inter, "Noto Sans SC", sans-serif', fontWeight: 600, fontSize: 22, color: PP.sub, whiteSpace: 'nowrap'}}>{p.en}</span>
            </div>
            <div style={{fontFamily: FONT_ZH, fontWeight: 600, fontSize: 25, color: PP.ink, marginTop: 6, lineHeight: 1.3}}>{p.body}</div>
          </Card>
        );
      })}
      <Src f={b[0]} x={1220}>
        重绘自原文 Fig. 2 · 右栏为原文 best practices
      </Src>
      </Drift>
    </>
  );
};

export const _unused = clamp01;
