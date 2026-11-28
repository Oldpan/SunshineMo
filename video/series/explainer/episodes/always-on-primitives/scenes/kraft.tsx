// outbox · 牛皮纸插曲：发件箱 Outbox，怎么对外说话、什么时候闭嘴。照 fig6 还原。
// 7 拍：b0 标题 + 两个问题 → b1 后台干活，多数时候一个 send 工具直发就够 → b2 何时才需要正式发件箱（节奏 / 从错误恢复），
// 待发消息表 + 投递器落下 → b3 三种结局 Nothing to say / Send / Ask the user，send 写入 pending 行 → b4 Ask 的两条路
// （As a message 进表；Or in your own interface 直达用户；Either route works）→ b5 Dispatcher 读取、决定、送达
// → b6 发多少要调：太吵 / 太少，evals 找平衡；先保持安静，再赢得注意力。
import React from 'react';
import {useBeats} from '@atv/lib/timing';
import {Abs, at, Drift, FONT_MONO, FONT_ZH, KRAFT, KraftBg, KraftBox, lerp, LoopPacket, Packet, prog, rise, Src, Stamp, StepNum, useDurs, Wire, Zzz} from './common';

type Pt = [number, number];
type St = 'wait' | 'lit' | 'done';
const SUB = '#6B5640';

/** Node slip: zh name + English label(s) from fig6. */
const NodeSlip: React.FC<{x: number; y: number; w: number; h: number; f: number; state?: St; zh: string; en?: string[]; color?: string; rot?: number; slot?: number}> = ({
  x,
  y,
  w,
  h,
  f,
  state = 'lit',
  zh,
  en = [],
  color = KRAFT.ink,
  rot = 0,
  slot = -1,
}) =>
  state === 'wait' ? (
    slot >= 0 ? <div style={{opacity: prog(slot, 12)}}><KraftBox x={x} y={y} w={w} h={h} f={f} state="wait" rot={rot} /></div> : null
  ) : (
  <KraftBox x={x} y={y} w={w} h={h} f={f} state={state} rot={rot} style={{padding: '10px 14px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
    <div style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color, lineHeight: 1.2, whiteSpace: 'nowrap'}}>{zh}</div>
    {en.map((t, i) => (
      <div key={i} style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: i === 0 ? 800 : 600, color: i === 0 ? color : SUB, lineHeight: 1.3, whiteSpace: 'nowrap'}}>
        {t}
      </div>
    ))}
  </KraftBox>
  );

/** Outbox table row on a paper slip (fig6 text verbatim). */
const KRow: React.FC<{x: number; y: number; w: number; h?: number; f: number; time: string; text: string; status?: string; sent?: boolean; dashed?: boolean; faint?: boolean; flash?: number}> = ({
  x,
  y,
  w,
  h = 50,
  f,
  time,
  text,
  status,
  sent = false,
  dashed = false,
  faint = false,
  flash = -1,
}) => {
  const p = prog(f, 14);
  const glow = flash >= 0 ? Math.max(0, 1 - flash / 24) : 0;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: w,
          height: h,
          borderRadius: 8,
          background: faint ? 'rgba(251,246,234,0.7)' : dashed ? 'rgba(251,246,234,0.92)' : '#FBF6EA',
          border: dashed ? `3px dashed ${KRAFT.red}` : '2px solid rgba(60,35,15,0.22)',
          boxShadow: `0 ${2 + 4 * glow}px ${4 + 14 * glow}px rgba(179,38,30,${0.1 + 0.4 * glow})`,
          display: 'flex',
          alignItems: 'center',
          padding: '0 12px',
          boxSizing: 'border-box',
          opacity: p,
          transform: `translateX(${(1 - p) * -24}px)`,
        }}
      >
        <span style={{width: 90, flex: 'none', fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: faint ? '#9A8A72' : SUB}}>{time}</span>
        <span style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 600, color: faint ? '#8A7A62' : KRAFT.ink, whiteSpace: 'nowrap'}}>{text}</span>
        {status && <span style={{marginLeft: 'auto', fontFamily: FONT_MONO, fontSize: 24, fontWeight: 800, color: sent ? '#8A7A62' : KRAFT.red}}>{status}</span>}
      </div>
    </>
  );
};

const Person: React.FC<{size?: number; color?: string}> = ({size = 80, color = KRAFT.ink}) => (
  <svg width={size} height={size} viewBox="0 0 80 80">
    <circle cx={40} cy={22} r={16} fill={color} />
    <path d="M10 78 C10 52 22 44 40 44 C58 44 70 52 70 78 Z" fill={color} />
  </svg>
);

/** Small paper tag (b0 questions, b2 conditions). */
const Tag: React.FC<{children: React.ReactNode; f: number; rot?: number; red?: boolean; size?: number}> = ({children, f, rot = 0, red = false, size = 30}) => {
  const p = prog(f, 14);
  return (
    <span
      style={{
        display: 'inline-block',
        background: KRAFT.card,
        border: `3px solid ${red ? KRAFT.red : 'rgba(43,33,24,0.55)'}`,
        borderRadius: 6,
        padding: '4px 18px',
        fontFamily: FONT_ZH,
        fontSize: size,
        fontWeight: 800,
        color: red ? KRAFT.red : KRAFT.ink,
        boxShadow: '2px 5px 10px rgba(40,20,5,0.25)',
        whiteSpace: 'nowrap',
        opacity: p,
        transform: `translateY(${(1 - p) * -16}px) rotate(${rot}deg)`,
      }}
    >
      {children}
    </span>
  );
};

// ------------------------------------------------------------------ geometry (fig6 layout)
// Diagram coordinates are design units; the whole diagram is drawn at scale S around (80, 200), so it fills
// x 80–1840, y 200–890 on screen.
const S = 1.1;
const RUN = {x: 80, y: 415, w: 220, h: 130};
const RC = RUN.x + RUN.w / 2;
const BR = {x: 350, w: 300};
const NOTH = {y: 245, h: 120};
const SEND = {y: 415, h: 130};
const ASK = {y: 600, h: 130};
const TR = {x: 692, y: 240, w: 534, h: 512};
const RX = TR.x + 18;
const RW = TR.w - 36;
const DIS = {x: 1255, y: 410, w: 250, h: 140};
const UX = 1592; // the user's centre x
const MID1 = (BR.x + BR.w + TR.x) / 2;
const MID2 = (TR.x + TR.w + DIS.x) / 2;

const W_NOTH: Pt[] = [[RC, RUN.y - 8], [RC, 305], [BR.x - 8, 305]];
const W_SEND: Pt[] = [[RUN.x + RUN.w + 8, 480], [BR.x - 8, 480]];
const W_ASK: Pt[] = [[RC, RUN.y + RUN.h + 8], [RC, 665], [BR.x - 8, 665]];
const W_SEND_TR: Pt[] = [[BR.x + BR.w + 8, 480], [MID1, 480], [MID1, 554], [TR.x - 8, 554]];
const W_ASK_TR: Pt[] = [[BR.x + BR.w + 8, 665], [MID1, 665], [MID1, 715], [TR.x - 8, 715]];
const W_OWN: Pt[] = [[BR.x + 160, ASK.y + ASK.h + 8], [BR.x + 160, 800], [UX, 800], [UX, 586]];
const W_TR_DIS: Pt[] = [[TR.x + TR.w + 8, 554], [MID2, 554], [MID2, 480], [DIS.x - 8, 480]];
const W_DIS_USER: Pt[] = [[DIS.x + DIS.w + 8, 455], [UX - 46, 455]];
const W_DIRECT: Pt[] = [[RUN.x + RUN.w + 8, 480], [UX - 50, 480]];
const GHOST_X = (RUN.x + RUN.w + UX) / 2;

const IconSay: React.FC<{c?: string}> = ({c = KRAFT.ink}) => (
  <svg width={110} height={96} viewBox="0 0 110 96">
    <path d="M8 8 H102 V64 H44 L22 88 V64 H8 Z" fill={KRAFT.card} stroke={c} strokeWidth={7} strokeLinejoin="round" />
    <path d="M26 28 H84 M26 46 H66" stroke={c} strokeWidth={7} strokeLinecap="round" />
  </svg>
);
const IconHush: React.FC = () => (
  <svg width={110} height={96} viewBox="0 0 110 96">
    <path d="M8 8 H102 V64 H44 L22 88 V64 H8 Z" fill={KRAFT.card} stroke={KRAFT.ink} strokeWidth={7} strokeLinejoin="round" />
    <path d="M26 28 H84 M26 46 H66" stroke={KRAFT.ink} strokeWidth={7} strokeLinecap="round" opacity={0.35} />
    <path d="M20 84 L92 10" stroke={KRAFT.red} strokeWidth={9} strokeLinecap="round" />
  </svg>
);

export const Outbox: React.FC = () => {
  const b = useBeats();
  const d = useDurs();
  const st = (on: number, off?: number): St => (on < 0 ? 'wait' : off !== undefined && off >= 0 ? 'done' : 'lit');

  // ---- timing marks
  const tBg = at(b, d, 1, 0.02); // background work tag
  const tDirect = at(b, d, 1, 0.55); // send tool, straight to the user
  const tNote = at(b, d, 1, 0.22);
  const tPace = at(b, d, 2, 0.14);
  const tRecover = at(b, d, 2, 0.3);
  const tTable = at(b, d, 2, 0.58);
  const tDis = at(b, d, 2, 0.82);
  const directOut = 1 - prog(tTable - 4, 14);
  const tNoth = at(b, d, 3, 0.18);
  const tSend = at(b, d, 3, 0.45);
  const tRows = [0.52, 0.6, 0.68].map((fr) => at(b, d, 3, fr));
  const tAsk = at(b, d, 3, 0.74);
  const tMsg = at(b, d, 4, 0.1);
  const tRow1520 = at(b, d, 4, 0.22);
  const tOwn = at(b, d, 4, 0.45);
  const tEither = at(b, d, 4, 0.78);
  const tRead = at(b, d, 5, 0.08);
  const tDecide = at(b, d, 5, 0.35);
  const tDeliver = at(b, d, 5, 0.6);
  const tSent = [0.66, 0.74, 0.82].map((fr) => at(b, d, 5, fr));
  const tTune = b[6];
  const dimAll = 1 - 0.94 * prog(tTune, 16);

  const pendingRows: [string, string][] = [
    ['14:10', 'No reply yet'],
    ['14:25', 'The invoice is late'],
    ['15:05', 'The report is ready'],
  ];

  return (
    <>
      <KraftBg />
      <Drift zoom={0.016} dy={-6}>
        {/* ---- b0 title + the two questions */}
        <Abs x={92} y={78} style={{...rise(b[0], 18), fontFamily: FONT_ZH, fontSize: 60, fontWeight: 900, color: KRAFT.ink, whiteSpace: 'nowrap'}}>
          元语 ⑤ · 发件箱 <span style={{fontFamily: FONT_MONO, fontSize: 44, color: KRAFT.red}}>Outbox</span>
        </Abs>
        {/* ---- b2 when a formal outbox is needed (screen coordinates, above the scaled diagram) */}
        <div style={{position: 'absolute', inset: 0, opacity: dimAll}}>
          <Abs x={92} y={172} style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <span style={{...rise(tPace, 10), fontFamily: FONT_ZH, fontSize: 30, fontWeight: 800, color: KRAFT.ink}}>只有这两种时候，才需要正式的发件箱：</span>
            <Tag f={tPace} size={28}>
              控制发消息的节奏 <span style={{fontSize: 24, color: SUB}}>pace</span>
            </Tag>
            <Tag f={tRecover} size={28}>
              从错误中恢复 <span style={{fontSize: 24, color: SUB}}>recover from errors</span>
            </Tag>
          </Abs>
        </div>

        <div style={{position: 'absolute', inset: 0, opacity: dimAll, transform: `scale(${S})`, transformOrigin: '80px 200px'}}>
          {/* ---- b0 the two questions, big */}
          {[
            {f: at(b, d, 0, 0.42), zh: '怎么对外说话', icon: <IconSay />, x: 330, rot: -1.5},
            {f: at(b, d, 0, 0.68), zh: '什么时候闭嘴', icon: <IconHush />, x: 900, rot: 1.5},
          ].map((c) => (
            <div key={c.zh} style={{opacity: 1 - prog(b[1], 10)}}>
              <KraftBox x={c.x} y={575} w={500} h={190} f={c.f} rot={c.rot} pin style={{display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px'}}>
                {c.icon}
                <span style={{fontSize: 52, fontWeight: 900, whiteSpace: 'nowrap'}}>{c.zh}</span>
              </KraftBox>
            </div>
          ))}

          {/* ---- Run + the user (stage, b0) */}
          <NodeSlip x={RUN.x} y={RUN.y} w={RUN.w} h={RUN.h} f={at(b, d, 0, 0.2)} state={tNoth >= 0 && tAsk < 0 ? 'lit' : 'done'} zh="运行 Run" en={['The agent loop']} />
          {(() => {
            const p = prog(at(b, d, 0, 0.3), 16);
            const lit = tDeliver >= 0 || (tOwn >= 0 && tRead < 0);
            return (
              <div style={{position: 'absolute', left: UX - 70, top: 396, width: 140, textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>
                <div style={{display: 'flex', justifyContent: 'center'}}>
                  <Person size={88} color={lit ? KRAFT.red : KRAFT.ink} />
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 900, color: KRAFT.ink, lineHeight: 1.2}}>用户</div>
                <div style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 700, color: SUB, lineHeight: 1.2}}>The user</div>
              </div>
            );
          })()}

          {/* ---- b0 ghost route: how does a run talk to the user? */}
          <div style={{opacity: 0.55 * (1 - prog(tDirect, 8))}}>
            <Wire pts={W_DIRECT} p={prog(at(b, d, 0, 0.4), 24)} color={KRAFT.ink} w={4} dashed head={false} />
          </div>
          <Abs x={GHOST_X - 50} y={430} w={100} style={{opacity: prog(at(b, d, 0, 0.55), 12) * (1 - prog(tDirect, 8)), textAlign: 'center'}}>
            <span style={{display: 'inline-block', width: 96, height: 96, lineHeight: '92px', borderRadius: 48, background: KRAFT.card, border: `4px solid ${KRAFT.ink}`, fontFamily: FONT_ZH, fontSize: 60, fontWeight: 900, color: KRAFT.red, boxShadow: '2px 6px 12px rgba(40,20,5,0.3)'}}>?</span>
          </Abs>

          {/* ---- b1 in the background: the user gets the outcome; a send tool straight to the user is usually enough */}
          <div style={{opacity: directOut}}>
            <Wire pts={W_DIRECT} p={prog(tDirect, 22)} color={KRAFT.ink} w={5} flow />
            <LoopPacket pts={W_DIRECT} f={tDirect - 22} period={70} color={KRAFT.red} r={11} />
            <Abs x={GHOST_X - 420} y={414} w={840} style={{...rise(tDirect, 10), textAlign: 'center', fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: KRAFT.ink, whiteSpace: 'nowrap'}}>
              一个 send 工具，直接发给用户 <span style={{fontSize: 26, color: SUB, fontWeight: 700}}>多数时候就够了</span>
            </Abs>
            <KraftBox x={330} y={548} w={1070} h={232} f={tBg} rot={-0.5} style={{padding: '22px 34px', display: 'flex', alignItems: 'stretch', gap: 30}}>
              <div style={{flex: '0 0 400px', opacity: 0.62}}>
                <div style={{fontSize: 30, fontWeight: 900, color: SUB}}>多数 AI agent</div>
                <div style={{fontSize: 30, fontWeight: 800, marginTop: 8, lineHeight: 1.3}}>边生成边推给用户</div>
                <div style={{fontSize: 24, fontWeight: 600, color: SUB, marginTop: 6}}>streamed as it's generated</div>
              </div>
              <div style={{width: 4, background: 'rgba(60,35,15,0.25)', borderRadius: 2}} />
              <div style={{flex: 1, ...rise(tNote, 10)}}>
                <div style={{fontSize: 30, fontWeight: 900, color: KRAFT.red}}>常驻 agent · 大多在后台干活</div>
                <div style={{fontSize: 38, fontWeight: 900, marginTop: 8, lineHeight: 1.25}}>用户拿到：结果 + 少量细节</div>
                <div style={{fontSize: 24, fontWeight: 600, color: SUB, marginTop: 6}}>the outcome and a few details</div>
              </div>
            </KraftBox>
          </div>

          {/* ---- b2 the outbox table (+ the rows already in it) and the dispatcher */}
          {(() => {
            const p = prog(tTable, 18);
            return (
              <div
                style={{
                  position: 'absolute',
                  left: TR.x,
                  top: TR.y,
                  width: TR.w,
                  height: TR.h,
                  borderRadius: 14,
                  background: '#E9DCC0',
                  boxShadow: `3px ${4 + 8 * p}px ${10 + 10 * p}px rgba(40,20,5,0.3)`,
                  opacity: p,
                  transform: `translateY(${(1 - p) * -30}px)`,
                }}
              >
                <div style={{position: 'absolute', left: 20, top: 12, display: 'flex', alignItems: 'baseline', gap: 12, whiteSpace: 'nowrap'}}>
                  <span style={{fontFamily: FONT_ZH, fontSize: 36, fontWeight: 900, color: KRAFT.red}}>发件箱 Outbox</span>
                  <span style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 700, color: SUB}}>Database table</span>
                </div>
                <div style={{position: 'absolute', left: 34, right: 34, top: 66, display: 'flex', fontFamily: FONT_ZH, fontSize: 24, fontWeight: 800, color: SUB}}>
                  <span style={{width: 90, flex: 'none'}}>When</span>
                  <span>What the agent said</span>
                  <span style={{marginLeft: 'auto'}}>Status</span>
                </div>
              </div>
            );
          })()}
          <KRow x={RX} y={340} w={RW} f={tTable - 8} time="• • •" text="Earlier messages" faint />
          <KRow x={RX} y={400} w={RW} f={tTable - 14} time="09:00" text="The export failed" status="sent" sent />
          {/* pending group (orange box in fig6) */}
          <div style={{position: 'absolute', left: RX - 6, top: 460, width: RW + 12, height: 188, borderRadius: 12, border: `4px solid ${KRAFT.red}`, boxSizing: 'border-box', opacity: prog(tRows[0], 12)}} />
          {pendingRows.map(([t, txt], i) => (
            <KRow
              key={t}
              x={RX + 6}
              y={468 + i * 60}
              w={RW - 12}
              f={tTable < 0 ? -99 : tRows[i]}
              time={t}
              text={txt}
              status={tSent[i] >= 0 ? 'sent' : 'pending'}
              sent={tSent[i] >= 0}
              flash={tSent[i] >= 0 ? tSent[i] : tRows[i]}
            />
          ))}
          {/* slots for the rows still to come */}
          {pendingRows.map(([t], i) => (
            <div key={t} style={{position: 'absolute', left: RX + 6, top: 468 + i * 60, width: RW - 12, height: 50, borderRadius: 8, border: '3px dashed rgba(60,35,15,0.25)', boxSizing: 'border-box', opacity: prog(tTable - 16, 10) * (1 - prog(tRows[i], 6))}} />
          ))}
          <Abs x={RX} y={655} style={{...rise(tMsg, 8), fontFamily: FONT_ZH, fontSize: 26, fontWeight: 900, color: KRAFT.red}}>
            作为一条消息 <span style={{fontSize: 24}}>As a message</span>
          </Abs>
          <div style={{position: 'absolute', left: RX, top: 690, width: RW, height: 50, borderRadius: 8, border: '3px dashed rgba(60,35,15,0.25)', boxSizing: 'border-box', opacity: prog(tTable - 16, 10) * (1 - prog(tRow1520, 6))}} />
          <KRow x={RX} y={690} w={RW} f={tRow1520} time="15:20" text="Approve a refund?" status="pending" dashed flash={tRow1520} />

          <NodeSlip x={DIS.x} y={DIS.y} w={DIS.w} h={DIS.h} f={tDis} state={tRead >= 0 ? 'lit' : 'done'} zh="投递器" en={['Dispatcher', 'Background service']} color={tRead >= 0 ? KRAFT.red : KRAFT.ink} rot={1} />

          {/* ---- b3 three ways a run can end */}
          <Wire pts={W_NOTH} p={prog(tNoth - 6, 14)} color={KRAFT.ink} w={5} />
          <NodeSlip x={BR.x} y={NOTH.y} w={BR.w} h={NOTH.h} f={tNoth} state={st(tNoth, tSend)} slot={tTable + 10} zh="什么都不说" en={['Nothing to say']} color="#7A6852" rot={-1} />
          {tNoth >= 0 && <Zzz x={BR.x + BR.w - 46} y={NOTH.y + 46} on={prog(tNoth - 10, 12)} color={KRAFT.ink} size={30} />}

          <Wire pts={W_SEND} p={prog(tSend - 6, 10)} color={KRAFT.ink} w={5} />
          <NodeSlip x={BR.x} y={SEND.y} w={BR.w} h={SEND.h} f={tSend} state={st(tSend, tAsk)} slot={tTable + 10} zh="发送" en={['Send', 'Tool call']} color={KRAFT.red} />
          <Wire pts={W_SEND_TR} p={prog(tRows[0] - 8, 10)} color={KRAFT.red} w={5} flow />
          {pendingRows.map((_, i) => (
            <Packet key={i} pts={W_SEND_TR} t={prog(tRows[i] - 10, 12)} color={KRAFT.red} r={10} />
          ))}

          <Wire pts={W_ASK} p={prog(tAsk - 6, 14)} color={KRAFT.ink} w={5} />
          <NodeSlip x={BR.x} y={ASK.y} w={BR.w} h={ASK.h} f={tAsk} state={st(tAsk, tRead)} slot={tTable + 10} zh="向用户提问" en={['Ask the user', 'Deferred tool call']} rot={1} />

          {/* ---- b4 the ask goes either way */}
          <Wire pts={W_ASK_TR} p={prog(tMsg, 12)} color={KRAFT.red} w={5} />
          <Packet pts={W_ASK_TR} t={prog(tRow1520 - 10, 12)} color={KRAFT.red} r={10} />
          <Wire pts={W_OWN} p={prog(tOwn, 26)} color={KRAFT.ink} w={4} dashed />
          <LoopPacket pts={W_OWN} f={tOwn - 26} period={110} color={KRAFT.ink} r={9} />
          <Abs x={940} y={806} w={640} style={{...rise(tOwn - 8, 8), textAlign: 'right', fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: KRAFT.ink, whiteSpace: 'nowrap'}}>
            或者在你自己的界面里 <span style={{fontSize: 24, color: SUB}}>Or in your own interface</span>
          </Abs>
          <Abs x={1232} y={618} w={330} style={{...rise(tEither, 10), textAlign: 'center', fontFamily: FONT_ZH, color: KRAFT.ink}}>
            <div style={{fontSize: 32, fontWeight: 900}}>两条路都行</div>
            <div style={{fontSize: 24, fontWeight: 600, color: SUB, lineHeight: 1.3}}>Either route works.</div>
            <div style={{fontSize: 24, fontWeight: 600, color: SUB, lineHeight: 1.3}}>It's up to you.</div>
          </Abs>

          {/* ---- b5 the dispatcher reads, decides, delivers */}
          <Wire pts={W_TR_DIS} p={prog(tRead, 12)} color={KRAFT.red} w={5} flow />
          <Wire pts={W_DIS_USER} p={prog(tDeliver, 10)} color={KRAFT.red} w={5} flow />
          <LoopPacket pts={W_TR_DIS} f={tRead - 12} period={48} color={KRAFT.red} r={9} />
          <LoopPacket pts={W_DIS_USER} f={tDeliver - 10} period={36} color={KRAFT.red} r={9} />
          <Abs x={DIS.x + 2} y={252} style={{display: 'flex', flexDirection: 'column', gap: 10}}>
            {[
              [tRead, '读取待发的消息'],
              [tDecide, '决定发哪些'],
              [tDeliver, '送到用户手上'],
            ].map(([f, t], i) => (
              <div key={i} style={{...rise(f as number, 10), display: 'flex', alignItems: 'center', gap: 12, fontFamily: FONT_ZH, fontSize: 28, fontWeight: 800, color: KRAFT.ink, whiteSpace: 'nowrap'}}>
                <StepNum n={i + 1} size={36} color={KRAFT.red} />
                {t as string}
              </div>
            ))}
          </Abs>
        </div>

        {/* ---- b6 how many messages: tune with evals; start quiet */}
        {(() => {
          const f = tTune;
          const slide = at(b, d, 6, 0.08);
          const p1 = prog(slide, 18);
          const p2 = prog(at(b, d, 6, 0.2), 18);
          const p3 = prog(at(b, d, 6, 0.34), 22);
          const pos = p3 > 0 ? lerp(lerp(0.08, 0.92, p2), 0.5, p3) : p2 > 0 ? lerp(0.08, 0.92, p2) : 0.08;
          const BX = 90;
          const BW = 1100;
          return (
            <KraftBox x={330} y={236} w={1260} h={566} f={f} rot={-0.6} state="lit">
              <div style={{fontSize: 56, fontWeight: 900, lineHeight: 1.2}}>发多少也要调</div>
              {/* the balance bar */}
              <div style={{position: 'absolute', left: BX, top: 190, width: BW, height: 14, borderRadius: 7, background: 'linear-gradient(90deg, #B3261E 0%, #E8D2A8 50%, #6B5640 100%)', opacity: prog(f - 4, 12)}} />
              <div style={{position: 'absolute', left: BX - 10, top: 222, ...rise(slide, 10), fontFamily: FONT_ZH}}>
                <div style={{fontSize: 34, fontWeight: 900, color: KRAFT.red}}>太吵 · 招人烦</div>
                <div style={{fontSize: 24, fontWeight: 600, color: SUB}}>sends too many → noisy</div>
              </div>
              <div style={{position: 'absolute', right: 1260 - BX - BW - 10, top: 222, textAlign: 'right', ...rise(at(b, d, 6, 0.2), 10), fontFamily: FONT_ZH}}>
                <div style={{fontSize: 34, fontWeight: 900, color: '#5A4632'}}>太少 · 会漏事</div>
                <div style={{fontSize: 24, fontWeight: 600, color: SUB}}>doesn't send enough → misses things</div>
              </div>
              {/* marker */}
              <div style={{position: 'absolute', left: BX + BW * pos - 22, top: 150, opacity: p1, width: 44, textAlign: 'center'}}>
                <svg width={44} height={40} viewBox="0 0 44 40">
                  <path d="M4 4 H40 L22 34 Z" fill={KRAFT.ink} />
                </svg>
              </div>
              <div style={{position: 'absolute', left: BX + BW * 0.5 - 200, top: 92, width: 400, textAlign: 'center', ...rise(at(b, d, 6, 0.38), 10)}}>
                <span style={{display: 'inline-block', background: KRAFT.ink, color: KRAFT.card, borderRadius: 6, padding: '2px 16px', fontFamily: FONT_ZH, fontSize: 30, fontWeight: 900}}>用评测 evals 找平衡</span>
              </div>
              {/* the recommendation */}
              <div style={{position: 'absolute', left: 60, top: 336, width: 1140, ...rise(at(b, d, 6, 0.55), 12)}}>
                <div style={{fontSize: 38, fontWeight: 900, lineHeight: 1.3}}>官方建议：先保持安静，再慢慢赢得用户的注意力</div>
                <div style={{fontSize: 24, fontWeight: 600, color: SUB, marginTop: 8}}>“start quiet and then earn more of the user's attention over time”</div>
              </div>
              <Stamp x={760} y={448} f={at(b, d, 6, 0.72)} size={44} rot={-7}>
                先保持安静
              </Stamp>
            </KraftBox>
          );
        })()}

        <Src f={b[0]} color={KRAFT.ink}>
          来源：William Hu《Building always-on agents》§Outbox · Figure 6
        </Src>
      </Drift>
    </>
  );
};
