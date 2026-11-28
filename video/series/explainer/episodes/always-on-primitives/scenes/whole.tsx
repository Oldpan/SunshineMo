// Closing scenes (prodpage master): fit_together (Figure 7 redrawn: three columns, the run in the middle, the answer
// coming back as an event to the inbox in the middle of the left column) and outro (five-primitive checklist, the
// article's opening reasons with its self-reported numbers, source card, sign-off).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {A, Abs, ACC, at, Card, clamp01, FONT_MONO, FONT_ZH, Halo, Head, LoopPacket, Packet, Person, PP, PrimNav, PRIMS, ProdBg, prog, rise, Tray, useDurs, Wire, WireLabel} from './common';

type Pt = [number, number];
type BoxSt = 'wait' | 'lit' | 'set';
const LABEL = '#5E5A53';

/** Figure box: dashed grey slot (wait) → accent outline while it is being talked about (lit) → plain white card (set). */
const Box: React.FC<{x: number; y: number; w: number; h: number; f: number; show: number; st: BoxSt; zh: string; en: string; ink?: boolean}> = ({x, y, w, h, f, show, st, zh, en, ink = false}) => (
  <div style={{opacity: prog(show, 14)}}>
    <Card
      x={x}
      y={y}
      w={w}
      h={h}
      f={st === 'wait' ? show : f}
      state={st === 'wait' ? 'wait' : 'lit'}
      accent={st === 'lit' ? ACC : ink ? PP.ink : PP.line}
      style={st === 'wait' ? {background: 'rgba(255,255,255,0.5)', border: '3px dashed #CFC8BB', opacity: 1} : undefined}
    >
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
        <div style={{fontFamily: FONT_ZH, fontSize: ink ? 42 : 38, fontWeight: 900, color: ink ? PP.ink : ACC, lineHeight: 1.15}}>{zh}</div>
        <div style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 600, color: PP.sub, marginTop: 4}}>{en}</div>
      </div>
    </Card>
  </div>
);

/** Column header drawn inside the top of a tray (Chinese + the figure's English label). */
const ColHead: React.FC<{x: number; y: number; f: number; zh: string; en: string}> = ({x, y, f, zh, en}) => (
  <Abs x={x} y={y} style={rise(f, 10)}>
    <div style={{fontFamily: FONT_ZH, fontSize: 36, fontWeight: 900, color: PP.ink, lineHeight: 1.2}}>{zh}</div>
    <div style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 600, color: PP.sub, marginTop: 2}}>{en}</div>
  </Abs>
);

const lin = (f: number, dur: number) => clamp01(f / dur);

// ------------------------------------------------------------------ fit_together
// geometry (Figure 7 proportions, filling x 100–1820 / y 190–890): trays y 190–815, the answer loop along y 875
const TRAY_Y = 190;
const TRAY_H = 625;
const T1 = {x: 100, w: 370};
const T2 = {x: 500, w: 790};
const T3 = {x: 1320, w: 330};
const TM = {x: 128, y: 300, w: 314, h: 100}; // Timers, centre (285, 350)
const IN = {x: 128, y: 476, w: 314, h: 116}; // Event inbox, centre (285, 534): middle of the left column
const RUN = {x: 700, y: 464, w: 400, h: 140}; // A run, centre (900, 534)
const MEM = {x: 600, y: 702, w: 300, h: 100}; // centre x 750
const PER = {x: 930, y: 702, w: 300, h: 100}; // centre x 1080
const OUT = {x: 1348, y: 476, w: 274, h: 116}; // centre y 534
const UX = 1745; // the user, centre x
const CY = 534; // main row

const P_FIRE: Pt[] = [[285, 400], [285, 473]];
const P_START: Pt[] = [[444, CY], [697, CY]];
const P_FOLLOW: Pt[] = [[1010, 462], [1010, 350], [446, 350]];
const P_MEM: Pt[] = [[750, 608], [750, 698]];
const P_PER: Pt[] = [[1080, 606], [1080, 698]];
const P_SEND: Pt[] = [[1102, CY], [1345, CY]];
const P_USER: Pt[] = [[1624, CY], [1714, CY]];
const P_LOOP: Pt[] = [[UX, 672], [UX, 875], [285, 875], [285, 596]];
const P_CYCLE: Pt[] = [[285, CY], [900, CY], [1485, CY], [UX, CY], [UX, 875], [285, 875], [285, CY]];

export const FitTogether: React.FC = () => {
  const b = useBeats();
  const d = useDurs();

  // beat 1: timers fire into the inbox, then the inbox starts the run
  const fStart = at(b, d, 1, 0.55);
  // beat 2: memory, permissions, then the follow-up timer
  const fPer = at(b, d, 2, 0.4);
  const fFollow = at(b, d, 2, 0.71);
  // beat 3: outbox, user, "or says nothing"
  const fUser = b[3] - 40;
  const fQuiet = at(b, d, 3, 0.74);
  // beat 4: the answer comes back along the bottom loop
  const fBack = b[4] - 30;
  const fInboxAgain = b[4] - 100;

  const live = (show: number, until: number): BoxSt => (show < 0 ? 'wait' : until < 0 ? 'lit' : 'set');
  const tmSt: BoxSt = b[1] < 0 ? 'wait' : b[2] < 0 || (fFollow >= 0 && b[3] < 0) ? 'lit' : 'set';
  const inSt: BoxSt = b[1] - 40 < 0 ? 'wait' : b[2] < 0 || (fInboxAgain >= 0 && b[5] < 0) ? 'lit' : 'set';
  const runSt: BoxSt = live(fStart - 8, b[2]);
  const memSt: BoxSt = live(b[2] - 4, fPer);
  const perSt: BoxSt = live(fPer, fFollow);
  const outSt: BoxSt = live(b[3] - 14, b[4]);

  const userOn = prog(fUser - 6, 14);
  const headOut = b[5] >= 0 ? 1 - prog(b[5], 10) : 1;
  const s = 0.65; // user pictogram scale

  return (
    <>
      <ProdBg />
      <PrimNav cur={b[5] >= 0 ? 5 : -1} f={b[0]} />
      <div style={{opacity: headOut}}>
        <Head eyebrow="FIGURE 7 · HOW EVERYTHING FITS TOGETHER" f={b[0]} size={56}>
          五个元语拼在一起：一张<A>全景图</A>
        </Head>
      </div>
      {b[5] >= 0 && (
        <Head eyebrow="EACH RUN IS BRIEF · THE CYCLE KEEPS GOING" f={b[5]} size={56}>
          每轮都很短，循环一直转 → <A>看起来一直在线</A>
        </Head>
      )}

      {/* three trays (skeleton at beat 0; column titles fade in at b0 and brighten when spoken about) */}
      <Tray x={T1.x} y={TRAY_Y} w={T1.w} h={TRAY_H} f={b[0] - 4} title="" on={b[1] >= 0 && b[2] < 0} />
      <Tray x={T2.x} y={TRAY_Y} w={T2.w} h={TRAY_H} f={b[0] - 10} title="" on={b[2] >= 0 && b[3] < 0} />
      <Tray x={T3.x} y={TRAY_Y} w={T3.w} h={TRAY_H} f={b[0] - 16} title="" on={b[3] >= 0 && b[4] < 0} />
      <div style={{opacity: 0.48 + 0.52 * prog(b[1], 10)}}>
        <ColHead x={T1.x + 28} y={TRAY_Y + 16} f={b[0] - 6} zh="启动运行的" en="What starts a run" />
      </div>
      <div style={{opacity: 0.48 + 0.52 * prog(b[2], 10)}}>
        <ColHead x={T2.x + 28} y={TRAY_Y + 16} f={b[0] - 12} zh="运行要打交道的" en="What a run works with" />
      </div>
      <div style={{opacity: 0.48 + 0.52 * prog(b[3], 10)}}>
        <ColHead x={T3.x + 28} y={TRAY_Y + 16} f={b[0] - 18} zh="离开运行的" en="What leaves a run" />
      </div>
      {/* faint guide connectors during beat 0 skeleton so the map structure reads at once */}
      <div style={{opacity: 0.25 * (1 - prog(b[4], 12))}}>
        <Wire pts={P_START} p={prog(b[0] - 30, 18)} color="#B9B2A4" w={4} dashed head={false} />
        <Wire pts={P_SEND} p={prog(b[0] - 36, 18)} color="#B9B2A4" w={4} dashed head={false} />
        <Wire pts={P_USER} p={prog(b[0] - 42, 14)} color="#B9B2A4" w={4} dashed head={false} />
      </div>

      {/* wires (under the boxes) */}
      <Wire pts={P_FIRE} p={prog(b[1] - 12, 18)} color={PP.ink} w={5} />
      <WireLabel x={306} y={420} f={b[1] - 16} color={LABEL} size={28}>到点触发</WireLabel>
      <Wire pts={P_START} p={prog(fStart, 20)} color={ACC} w={6} flow={b[5] >= 0} />
      <WireLabel x={446} y={484} w={250} align="center" f={fStart - 4} color={LABEL} size={28}>启动或恢复</WireLabel>
      <Wire pts={P_MEM} p={prog(b[2] - 8, 16)} color={PP.ink} w={5} both />
      <WireLabel x={768} y={614} f={b[2] - 14} color={LABEL} size={26}>
        <div>读取，</div>
        <div>并写回它学到的</div>
      </WireLabel>
      <Wire pts={P_PER} p={prog(fPer - 4, 16)} color={PP.ink} w={5} />
      <WireLabel x={1098} y={614} f={fPer - 10} color={LABEL} size={26}>
        <div>每次工具调用</div>
        <div>都要检查</div>
      </WireLabel>
      <Wire pts={P_FOLLOW} p={prog(fFollow, 24)} color={PP.ink} w={5} />
      <WireLabel x={578} y={304} w={320} align="center" f={fFollow - 8} color={LABEL} size={28}>设一个跟进</WireLabel>
      <Wire pts={P_SEND} p={prog(b[3] - 6, 18)} color={ACC} w={6} flow={b[5] >= 0} />
      <Abs x={1104} y={456} w={238} style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 800, color: LABEL, textAlign: 'center', whiteSpace: 'nowrap', lineHeight: 1.25}}>
        <div style={rise(b[3] - 8, 8)}>发出，</div>
        <div style={rise(fQuiet, 8)}>或者什么都不说</div>
      </Abs>
      <Wire pts={P_USER} p={prog(fUser, 14)} color={ACC} w={6} flow={b[5] >= 0} />
      <Wire pts={P_LOOP} p={prog(b[4] - 4, 40)} color={PP.ink} w={5} />
      <WireLabel x={715} y={832} w={600} align="center" f={b[4] - 20} color={LABEL} size={28}>用户的回答，作为一条事件</WireLabel>

      {/* boxes */}
      <Box {...TM} f={b[1]} show={b[0] - 16} st={tmSt} zh="定时器" en="Timers" />
      <Box {...IN} f={b[1] - 40} show={b[0] - 22} st={inSt} zh="事件收件箱" en="Event inbox" />
      <Box {...RUN} f={fStart - 8} show={b[0] - 28} st={runSt} zh="一轮运行" en="A run · in a session" ink />
      <Box {...MEM} f={b[2] - 4} show={b[0] - 34} st={memSt} zh="记忆" en="Memory" />
      <Box {...PER} f={fPer} show={b[0] - 38} st={perSt} zh="权限" en="Permissions" />
      <Box {...OUT} f={b[3] - 14} show={b[0] - 44} st={outSt} zh="发件箱" en="Outbox" />

      {/* the user: grey silhouette in the skeleton, inked when the message reaches them */}
      <svg width={110} height={120} style={{position: 'absolute', left: UX - 80 * s, top: 466, opacity: prog(b[0] - 50, 14), overflow: 'visible'}}>
        <Person c={PP.idle} s={s} />
        <g opacity={userOn}>
          <Person c={PP.ink} s={s} />
        </g>
      </svg>
      <Abs x={UX - 100} y={584} w={200} style={{...rise(fUser - 6, 8), textAlign: 'center'}}>
        <div style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 900, color: PP.ink, lineHeight: 1.2}}>用户</div>
        <div style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 600, color: PP.sub}}>The user</div>
      </Abs>

      {/* highlights */}
      <Halo {...IN} f={fInboxAgain} on={fInboxAgain >= 0 && b[5] < 0} />
      <Halo {...RUN} f={b[5]} on={b[5] >= 0} r={20} />

      {/* packets, one move per beat */}
      <Packet pts={P_FIRE} t={lin(b[1] - 26, 26)} />
      <Packet pts={P_START} t={lin(fStart - 14, 30)} r={12} />
      <Packet pts={P_MEM} t={lin(b[2] - 24, 26)} color={PP.ink} r={10} />
      <Packet pts={[...P_MEM].reverse()} t={lin(b[2] - 54, 26)} color={PP.ink} r={10} />
      <Packet pts={P_PER} t={lin(fPer - 20, 26)} color={PP.ink} r={10} />
      <Packet pts={P_FOLLOW} t={lin(fFollow - 20, 36)} color={PP.ink} r={10} />
      <Packet pts={P_SEND} t={lin(b[3] - 22, 26)} r={12} />
      <Packet pts={P_USER} t={lin(fUser - 8, 14)} r={12} />
      <Packet pts={P_LOOP} t={lin(fBack, 80)} r={12} />
      {/* beat 5: the whole cycle keeps turning */}
      {b[5] >= 0 && (
        <>
          <LoopPacket pts={P_CYCLE} f={b[5]} period={150} r={12} />
          <LoopPacket pts={P_CYCLE} f={b[5]} period={150} offset={75} r={12} />
          <LoopPacket pts={P_FOLLOW} f={b[5] - 30} period={75} color={PP.ink} r={9} />
          <LoopPacket pts={P_MEM} f={b[5] - 10} period={50} color={PP.ink} r={9} />
        </>
      )}
    </>
  );
};

// ------------------------------------------------------------------ outro
// frac = where in the beat's sentence the row is named
const ROWS: {desc: string; beat: number; frac: number}[] = [
  {desc: '持久的事件表 · 按唯一标识去重', beat: 1, frac: 0},
  {desc: '自己设的跟进 · 周期性的定时任务', beat: 1, frac: 0.46},
  {desc: '一个文件目录，跨轮次延续', beat: 2, frac: 0},
  {desc: '凭证代理 · 自动模式 · 延迟工具调用', beat: 2, frac: 0.32},
  {desc: '先保持安静，再慢慢赢得注意力', beat: 3, frac: 0},
];
const ROW_X = 100;
const ROW_W = 1020;
const ROW_H = 118;
const ROW_Y0 = 220;
const ROW_PITCH = 132; // 220 … 866

const CheckRow: React.FC<{i: number; y: number; show: number; on: number; off: number}> = ({i, y, show, on, off}) => {
  const frame = useCurrentFrame();
  const [zh, en] = PRIMS[i];
  const lit = on >= 0 && off < 0;
  const tick = prog(on, 10);
  return (
    <div style={{opacity: prog(show, 14)}}>
      <Card x={ROW_X} y={y} w={ROW_W} h={ROW_H} f={show} state={on >= 0 && off >= 0 ? 'done' : 'lit'} accent={lit ? ACC : PP.line}>
        <div style={{position: 'absolute', left: 0, top: 0, width: ROW_W, height: ROW_H, display: 'flex', alignItems: 'center', padding: '0 30px', boxSizing: 'border-box'}}>
          <div
            style={{
              width: 62,
              height: 62,
              flex: 'none',
              borderRadius: 31,
              border: `3px solid ${on >= 0 ? ACC : PP.line}`,
              background: on >= 0 ? ACC : PP.card,
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${on >= 0 ? 0.7 + 0.3 * tick + (lit ? 0.04 * Math.sin(frame / 8) : 0) : 1})`,
              color: '#fff',
              fontFamily: FONT_MONO,
              fontWeight: 900,
              fontSize: 34,
            }}
          >
            {on >= 0 ? '✓' : <span style={{color: PP.sub, fontSize: 28}}>{i + 1}</span>}
          </div>
          <div style={{width: 286, marginLeft: 26, flex: 'none'}}>
            <div style={{fontFamily: FONT_ZH, fontSize: 42, fontWeight: 900, color: PP.ink, lineHeight: 1.12}}>{zh}</div>
            <div style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 600, color: PP.sub}}>{en}</div>
          </div>
          <div style={{...rise(on - 6, 12), fontFamily: FONT_ZH, fontSize: 32, fontWeight: 800, color: lit ? PP.ink : '#3A3833', whiteSpace: 'nowrap'}}>{ROWS[i].desc}</div>
        </div>
      </Card>
    </div>
  );
};

export const Outro: React.FC = () => {
  const b = useBeats();
  const d = useDurs();
  const fStrike = at(b, d, 0, 0.33); // "核心不是让模型死撑着不睡"
  const fRows = at(b, d, 0, 0.6); // "而是把五个元语做成扎实的脚手架"
  const fCheap = at(b, d, 4, 0.3); // "越来越便宜"
  const fPractical = at(b, d, 4, 0.6); // "常驻 agent 正变得越来越实用"
  const strikeP = prog(fStrike - 10, 14);
  const T26: React.CSSProperties = {fontFamily: FONT_ZH, fontSize: 26, fontWeight: 600, color: PP.sub, lineHeight: 1.35};

  return (
    <>
      <ProdBg />
      <PrimNav cur={b[3] >= 0 ? 5 : -1} f={b[0]} />
      <Head eyebrow="TAKEAWAYS" f={b[0]} size={56}>
        不靠模型死撑着不睡，靠<A>五个元语</A>
      </Head>

      {/* beat 0: the wrong idea, struck out (gives way to the evidence card at beat 4) */}
      <Abs x={1180} y={410} w={640} style={rise(fStrike, 20, 16, b[4])}>
        <span style={{position: 'relative', fontFamily: FONT_ZH, fontSize: 54, fontWeight: 900, color: strikeP > 0.5 ? PP.sub : PP.ink}}>
          让模型死撑着不睡
          <span style={{position: 'absolute', left: -8, top: '54%', height: 6, width: `${strikeP * 106}%`, background: PP.ink, borderRadius: 3}} />
        </span>
        <div style={{...rise(fRows, 10), marginTop: 34, fontFamily: FONT_ZH, fontSize: 50, fontWeight: 900, color: PP.ink, lineHeight: 1.3}}>
          <div>→ 把五个元语做成</div>
          <div>
            <A>扎实的脚手架</A>
          </div>
        </div>
      </Abs>

      {/* checklist: five slots at beat 0, ticked at beats 1–3 */}
      {ROWS.map((r, i) => (
        <CheckRow key={i} i={i} y={ROW_Y0 + i * ROW_PITCH} show={fRows - i * 5} on={at(b, d, r.beat, r.frac)} off={b[4]} />
      ))}

      {/* beat 4: what the article's opening says */}
      <Card x={1160} y={220} w={660} h={462} f={b[4]} state={b[4] < 0 ? 'wait' : 'lit'} style={{opacity: prog(b[4], 12)}}>
        <div style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 800, color: ACC}}>原文开头：模型的进步</div>
        <div style={{...rise(b[4] - 6, 10), marginTop: 8}}>
          <div style={{fontFamily: FONT_ZH, fontSize: 36, fontWeight: 900, color: PP.ink, lineHeight: 1.25}}>① 判断力更好</div>
          <div style={T26}>更懂用户意图，知道什么时候该来问一下</div>
        </div>
        <div style={{...rise(fCheap, 10), marginTop: 12}}>
          <div style={{fontFamily: FONT_ZH, fontSize: 36, fontWeight: 900, color: PP.ink, lineHeight: 1.25}}>② 智能更便宜</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 6}}>
            <div style={{fontFamily: FONT_ZH, fontSize: 96, fontWeight: 900, color: ACC, lineHeight: 1, letterSpacing: -2}}>−{Math.round(78 * prog(fCheap - 4, 26))}%</div>
            <div style={{...T26, color: PP.ink, fontWeight: 700, lineHeight: 1.2}}>
              <div>某长程编码基准</div>
              <div>每解决一题的成本</div>
              <div style={{color: PP.sub}}>Opus 5.5 对比 Opus 5</div>
            </div>
          </div>
          <div style={{...rise(fCheap - 20, 10), display: 'flex', alignItems: 'center', gap: 16, marginTop: 10}}>
            <span style={{fontFamily: FONT_ZH, fontSize: 54, fontWeight: 900, color: PP.sub, lineHeight: 1}}>−40%</span>
            <span style={{...T26, fontWeight: 700}}>常规负载</span>
            <span style={{padding: '2px 14px', borderRadius: 999, background: '#EFECE5', color: PP.sub, fontFamily: FONT_ZH, fontSize: 26, fontWeight: 800}}>官方自报</span>
          </div>
        </div>
        <div style={{...rise(fPractical, 10), marginTop: 12, fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: PP.ink}}>
          → 常驻 agent 跑起来<A>更实用了</A>
        </div>
      </Card>

      {/* beat 5: source + sign-off */}
      <Card x={1160} y={704} w={660} h={176} f={b[5]} state={b[5] < 0 ? 'wait' : 'lit'} accent={PP.ink} style={{opacity: prog(b[5], 10)}}>
        <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: PP.ink, lineHeight: 1.3, whiteSpace: 'nowrap'}}>William Hu《Building always-on agents》</div>
        <div style={{...T26, whiteSpace: 'nowrap'}}>来源：Claude 官方 · 2026-11-13</div>
        <div style={{...rise(b[5] - 8, 8), marginTop: 6, fontFamily: FONT_ZH, fontSize: 36, fontWeight: 900, color: ACC}}>我是老潘，下期再见</div>
      </Card>
    </>
  );
};
