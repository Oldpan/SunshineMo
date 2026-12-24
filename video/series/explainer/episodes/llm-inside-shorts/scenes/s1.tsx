// hook 三个问题 · next 猜下一个 token · sample 怎么选
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  B, bob, Bubble, CardP, C, ClawdAt, clamp01, Crown, Dice, DotAt, ease, fade, Head, lerp, Mo, MuseAt, NEXT, Pill, PillP, Pin, QCard, S, Scissors, Sheet, Show, slap, Slot, Solved, TagP, Tok, TokP, Tx, useBeats, useSub,
} from './kit';

// ------------------------------------------------------------------ hook
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const open = ease(sub(0, 2), 0, 14); // the four outer parts step back
  const P = [{t: '推理', x: 330, y: 536, c: S.sky}, {t: '工具', x: 750, y: 536, c: S.lilac}, {t: '环境', x: 790, y: 742, c: S.peach}, {t: '记忆', x: 290, y: 742, c: S.mint}];
  return (
    <Sheet id="chat" foot="卡通角色只负责演示">
      <Head f={b[1] >= 0 ? b[1] : f} size={84}>{b[1] >= 0 ? '先留三个问题' : '拆开正中间的大模型'}</Head>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: ease(f, 2, 12) * (1 - 0.72 * open)}} fill="none">
        <ellipse cx={540} cy={644} rx={296} ry={124} stroke="#fff" strokeWidth={28} /><ellipse cx={540} cy={644} rx={296} ry={124} stroke={S.ink} strokeWidth={14} strokeDasharray="26 18" strokeDashoffset={-f * 1.4} />
      </svg>
      {P.map((p, i) => <Pin key={p.t} x={p.x} y={p.y} r={24} anim={fade(slap(f, 4 + i * 4, i % 2 ? 3 : -3), 1 - 0.6 * open)}><Pill bg={p.c} size={46} style={p.t === '环境' ? {borderStyle: 'dashed'} : undefined}>{p.t}</Pill></Pin>)}
      <ClawdAt x={540} y={624 - 6 * open} s={196 + 30 * open} anim={slap(f, 2, -2)} hop={open > 0.5} />
      <TagP x={540} y={724} size={44} bg={C.model} anim={slap(sub(0, 1), 0, -2)}>大模型</TagP>
      {[0, 1, 2].map((i) => <React.Fragment key={i}>
        <QCard i={i as 0 | 1 | 2} y={824 + i * 144} h={132} g={f - 12 - i * 5} ask={i === 0 ? sub(1, 1) : b[i + 1]} hot />
      </React.Fragment>)}
      <MuseAt x={168} y={640 + bob(f, 4, 50)} w={132} anim={slap(b[1], 6, -4)} />
      {b[4] >= 0 && <Pin x={822} y={634} anim={slap(b[4], 4, 3)}><Bubble size={40} tail="l">跟我走一遍</Bubble></Pin>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ next
export const Bars: React.FC<{x: number; y: number; rows: {t: string; p: number; g: number; hot?: boolean; n?: string}[]; rh?: number; full?: number; g0?: number}> = ({x, y, rows, rh = 74, full = 0.34, g0}) => (
  <>
    {rows.map((r, i) => {
      const k = ease(r.g, 0, 18);
      return (
        <div key={r.t + i} style={{position: 'absolute', left: x, top: y + i * rh, height: rh, display: 'flex', alignItems: 'center', opacity: ease(g0 ?? r.g, g0 === undefined ? 0 : i * 4, g0 === undefined ? 6 : 6 + i * 4)}}>
          <div style={{width: 150, display: 'flex', justifyContent: 'flex-end', paddingRight: 18, boxSizing: 'border-box'}}>{r.t === '…' ? <Tx size={40}>……</Tx> : <Tok size={34} bg={r.hot ? S.yellow : '#fff'}>{r.t}</Tok>}</div>
          {r.t !== '…' && (r.g < 0 ? <><div style={{width: 200, height: 40, border: `5px dashed ${S.greyDk}`, borderRadius: 12, boxSizing: 'border-box'}} /><Mo size={40} color={S.greyDk} style={{marginLeft: 14}}>?</Mo></>
            : <><div style={{width: Math.max(10, 440 * (r.p / full) * k), height: 40, background: r.hot ? S.tomato : '#FFB3AA', border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} />
            <Mo size={40} style={{marginLeft: 14}}>{r.n ?? `${Math.round(r.p * 100)}%`}</Mo></>)}
        </div>
      );
    })}
  </>
);
const CHAIN = ['to', 'begin', '.'];
export const Next: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const pick = b[4];
  const n = pick >= 0 ? Math.min(3, 1 + Math.floor(Math.max(0, pick - 40) / 34)) : 0;
  const words = ['The', 'class', 'was', 'about'];
  const wx = [178, 334, 482, 648];
  const ww = [132, 156, 120, 188];
  const chain = b[2] >= 0;
  return (
    <Sheet id="domino" foot={chain ? `概率出自 CS329Z 第 2 讲讲义第 ${n >= 2 ? 18 : 16} 页；角色只负责演示` : b[1] >= 0 ? '切法是示意，各家模型不一样' : undefined}>
      <Head f={pick >= 0 ? pick : chain ? b[2] : b[1] >= 0 ? b[1] : f} size={82}>{pick >= 0 ? '接上去，再猜下一个' : chain ? '后面该接什么？' : b[1] >= 0 ? 'token：文字的小块' : '只做一件事：猜'}</Head>
      {!chain && <>
        <ClawdAt x={330} y={650} s={280} anim={slap(f, 4, -4)} pose={{eyes: f % 70 < 35 ? 'right' : 'open'}} />
        <Pin x={720} y={600} anim={slap(sub(0, 2), 0, 3)}><Bubble size={50} tail="l">下一个是……</Bubble></Pin>
        <Slot x={100} y={832} w={860} h={396} r={36} f={f - 6} gone={sub(0, 1)} />
        <CardP x={100} y={832} w={860} h={396} r={36} bg="#fff" anim={slap(sub(0, 1), 0, -0.6, 1.2)}>
          <B x={32} y={26}><Pill bg={C.ctx} size={34}>前面的文字</Pill></B>
          <B x={540} y={26}><Show g={sub(0, 2)}><Pill bg={C.model} size={34}>下一个 token</Pill></Show></B>
        </CardP>
        {['今天', '天气', '真'].map((t, i) => <TokP key={t} x={[196, 342, 464][i]} y={968} size={48} anim={slap(sub(0, 1), 6 + i * 5, i % 2 ? 2 : -2)}>{t}</TokP>)}
        <TokP x={694} y={968} size={48} w={150} ghost anim={slap(sub(0, 2), 0, 0)}>？</TokP>
        {b[1] >= 0 && <Pin x={222} y={1080} r={18} anim={slap(sub(1, 1), 0, -1)}><Tok size={40} w={160} bg={S.lemon}>class</Tok></Pin>}
        {b[1] >= 0 && <Tx size={32} w={800} style={{position: 'absolute', left: 416, top: 1058, opacity: ease(sub(1, 1), 4, 10)}}>→ 一整个词</Tx>}
        {b[1] >= 0 && <><Pin x={204 - 4 * ease(sub(1, 2), 8, 20)} y={1168} r={18} anim={slap(sub(1, 2), 0, 1)}><Tok size={40} w={124} bg={S.sky}>play</Tok></Pin><Pin x={330 + 8 * ease(sub(1, 2), 8, 20)} y={1168} r={18} anim={slap(sub(1, 2), 4, 1)}><Tok size={40} w={110} bg={S.sky}>ing</Tok></Pin></>}
        {b[1] >= 0 && <Tx size={32} w={800} style={{position: 'absolute', left: 416, top: 1146, opacity: ease(sub(1, 2), 8, 14)}}>→ 各算半个词</Tx>}
      </>}
      {chain && <>
        <CardP x={76} y={478} w={908} h={236} r={34} bg="#fff" anim={slap(b[2], 0, -0.4, 1.15)}>
          <B x={36} y={148}>{b[3] >= 0 && sub(3, 2) < 0 ? <Show g={b[3]}><Tx size={42}>每个候选，都算一个概率</Tx></Show> : pick < 0 && <Show g={sub(3, 2)}><Tx size={42}>{sub(3, 4) >= 0 ? '接 how：课讲的是怎么……' : '接 to：课正要……'}</Tx></Show>}</B>
        </CardP>
        {words.map((t, i) => <TokP key={t} x={wx[i]} y={560} size={44} w={ww[i]} anim={slap(b[2], 4 + i * 4, 0)}>{t}</TokP>)}
        {n === 0 && <TokP x={834} y={560} size={44} w={130} ghost anim={slap(sub(2, 2), 0, 0)}>？</TokP>}
        {CHAIN.map((t, i) => n > i && <TokP key={t} x={[806, 196, 330][i]} y={i === 0 ? 560 : 650} size={44} w={[106, 168, 88][i]} bg={S.yellow} anim={slap(pick - (i ? 40 + (i - 1) * 34 + 34 : 0), 0, 0, 1.9)}>{t}</TokP>)}
        <CardP x={100} y={744} w={860} h={492} r={36} bg="#fff" anim={slap(b[2], 8, 0.5, 1.15)}>
          <B x={30} y={22}><Tx size={36}>{n >= 2 ? '每接一个，就重算一遍概率' : '词表里每个 token 的概率'}</Tx></B>
          {n < 2 ? <Bars x={6} y={84} g0={b[2] - 14} rows={[
            {t: 'to', p: 0.3171, g: b[3] < 0 ? -1 : b[3] - 30, hot: sub(3, 1) >= 0}, {t: 'as', p: 0.0491, g: b[3] < 0 ? -1 : b[3] - 36}, {t: 'the', p: 0.036, g: b[3] < 0 ? -1 : b[3] - 42}, {t: '…', p: 0, g: b[3]}, {t: 'how', p: 0.0124, g: b[3] < 0 ? -1 : b[3] - 48, hot: sub(3, 3) >= 0},
          ]} /> : <Bars x={24} y={84} full={0.34} rows={[
            {t: 'be', p: 0.1501, g: pick - 74}, {t: 'begin', p: 0.0855, g: pick - 78, hot: true, n: '9%'}, {t: 'go', p: 0.0627, g: pick - 82}, {t: 'start', p: 0.0496, g: pick - 86}, {t: '…', p: 0, g: pick - 90},
          ]} />}
        </CardP>
        <ClawdAt x={846} y={1126} s={150} anim={slap(b[2], 16, 4)} wave={pick >= 0 ? 9 : undefined} />
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ sample
export const Sample: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const T = b[3] >= 0;
  // one chart for the whole scene; heights follow the active setting
  const lo = ease(sub(3, 1), 4, 22);
  const hi = ease(sub(3, 2), 4, 24);
  const back = ease(b[4], 0, 14);
  const temp = b[4] >= 0 ? lerp(lerp(lerp(2.6, 1, back), 0.35, ease(sub(4, 1), 2, 16)), 2.6, ease(sub(4, 2), 2, 18)) : lerp(lerp(1, 0.35, lo), 2.6, hi);
  const raw = NEXT.slice(0, 6).map(([, p]) => Math.pow(p, 1 / temp));
  const sum = raw.reduce((a, x) => a + x, 0);
  const pr = raw.map((x) => x / sum);
  const kp = b[2] >= 0 && !T ? sub(2, 1) - 20 : -1; // top-p takes over from top-k
  const cutK = b[2] >= 0 && !T ? ease(sub(2, 1) + 34, 0, 12) * (1 - ease(kp, 0, 8)) : 0;
  const cutP = b[2] >= 0 && !T ? ease(kp, 0, 12) : 0;
  const drop = b[2] >= 0 && !T ? ease(sub(2, 0), 34, 50) : 0;
  const roll = b[1] >= 0 && b[2] < 0;
  const win = roll ? (sub(1, 1) < 0 ? Math.floor(b[1] / 4) % 6 : sub(1, 2) < 0 ? 0 : 1) : -1;
  const CX = (i: number) => 180 + i * 134;
  const base = 936;
  const H = 430;
  return (
    <Sheet id="dice" foot="柱子按讲义第 16 页前 6 名重画，温度的变化是示意">
      <Head f={T ? b[3] : b[2] >= 0 ? b[2] : roll ? b[1] : f} size={82}>{T ? '温度：保守还是大胆' : b[2] >= 0 ? '先去掉太冷门的' : roll ? '按概率抽签' : '怎么选下一个？'}</Head>
      <CardP x={100} y={472} w={860} h={552} r={36} bg="#fff" anim={slap(f, 2, -0.4, 1.12)} />
      {pr.map((p, i) => {
        const h = Math.max(12, H * p);
        const out = drop * (i >= 5 ? 1 : 0) + cutK * (i >= 3 ? 1 : 0) + cutP * (i >= 4 ? 1 : 0);
        const on = b[0] >= 0 && !roll && b[2] < 0 && i === 0 && b[0] > 20;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: CX(i) - 34, top: base - h * ease(f, 6 + i * 2, 24 + i * 2), width: 68, height: h * ease(f, 6 + i * 2, 24 + i * 2), background: win === i || on ? S.tomato : '#FFB3AA', border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box', opacity: 1 - 0.78 * clamp01(out)}} />
            <div style={{position: 'absolute', left: CX(i) - 75, top: base + 14, width: 150, textAlign: 'center', opacity: 1 - 0.7 * clamp01(out)}}><Mo size={34}>{NEXT[i][0]}</Mo></div>
          </React.Fragment>
        );
      })}
      {b[1] < 0 && <><Pin x={CX(0)} y={base - 318} anim={slap(f, 26, -4)}><Crown w={84} /></Pin><TagP x={462} y={600} size={46} bg={S.lemon} anim={slap(sub(0, 1), 0, -2)}>贪心：总拿第一名</TagP></>}
      {roll && <><Pin x={330 + bob(f, 5, 20)} y={600} anim={slap(b[1], 0, -8)}><Dice w={110} n={1 + (Math.floor(Math.min(b[1], sub(1, 2) >= 0 ? sub(1, 2) + 200 : b[1]) / 5) % 6)} /></Pin>
        <PillP x={600} y={572} size={38} bg="#fff" anim={slap(sub(1, 1), 0, -1)}>第一遍：to</PillP><PillP x={746} y={650} size={38} bg={S.yellow} anim={slap(sub(1, 2), 0, 2)}>第二遍：as</PillP></>}
      {cutK > 0 && <><div style={{position: 'absolute', left: CX(2) + 48, top: 560, width: 0, height: 440 * cutK, borderLeft: `8px dashed ${S.tomato}`}} /><Pin x={CX(2) + 52} y={546} anim={{opacity: cutK, transform: 'rotate(90deg)'}}><Scissors w={76} /></Pin></>}
      {cutP > 0 && <div style={{position: 'absolute', left: CX(0) - 46, top: base - 326, width: (CX(3) - CX(0) + 92) * cutP, height: 328, border: `7px dashed ${S.blue}`, borderRadius: 24, boxSizing: 'border-box'}} />}
      {b[2] >= 0 && !T && <><TagP x={330} y={1100} size={42} bg={S.peach} anim={slap(sub(2, 1) + 30, 0, -1.5)}>top-k：留前几名</TagP><TagP x={740} y={1178} size={42} bg={S.sky} anim={slap(kp, 0, 1.5)}>top-p：概率凑够数就停</TagP></>}
      {T && b[4] < 0 && <CardP x={100} y={1050} w={860} h={186} r={34} bg={S.lemon} anim={slap(b[3], 0, 0.5, 1.2)}>
        <B x={34} y={20}><Tx size={36}>低：更爱选第一名</Tx></B><B x={500} y={20}><Show g={sub(3, 2)}><Tx size={36}>高：冷门机会变大</Tx></Show></B>
        <div style={{position: 'absolute', left: 60, top: 116, width: 728, height: 18, borderRadius: 9, background: `linear-gradient(90deg, ${S.sky}, ${S.tomato})`, border: `4px solid ${S.ink}`}} />
        <div style={{position: 'absolute', left: 60 + 728 * (0.4 - 0.32 * lo + 0.82 * hi) - 26, top: 98, width: 54, height: 54, borderRadius: 54, background: '#fff', border: `7px solid ${S.ink}`, boxSizing: 'border-box'}} />
      </CardP>}
      {b[4] >= 0 && <>
        <CardP x={100} y={1050} w={420} h={186} r={34} bg={S.sky} anim={slap(b[4], 0, -1, 1.2)}><B x={30} y={24}><Tx size={44}>写代码、算数学</Tx></B><B x={30} y={96}><Tx size={52}>低一点</Tx></B></CardP>
        <Slot x={540} y={1050} w={420} h={186} r={34} f={b[4]} gone={sub(4, 2)} />
        <CardP x={540} y={1050} w={420} h={186} r={34} bg={S.peach} anim={slap(sub(4, 2), 0, 1, 1.2)}><B x={30} y={24}><Tx size={44}>写故事</Tx></B><B x={30} y={96}><Tx size={52}>高一点</Tx></B></CardP>
      </>}
      {b[2] < 0 && <>
        <Slot x={100} y={1050} w={860} h={186} r={34} f={f - 8} gone={sub(1, 1)} />
        {roll && <CardP x={100} y={1050} w={860} h={186} r={34} bg={S.lemon} anim={slap(sub(1, 1), 0, 0.5, 1.2)}><B x={226} y={26}><Tx size={42}>同一个问题，问两遍</Tx></B><B x={226} y={94}><Show g={sub(1, 2)}><Tx size={42} color="#A5150F">一个不同，后面全跟着变</Tx></Show></B></CardP>}
        {roll && <MuseAt x={212} y={1144} w={150} anim={slap(sub(1, 1), 4, -3)} />}
        <Solved n={1} x={850} y={1052} g={sub(1, 2) - 24} />
      </>}
      <DotAt who="iggy" x={868} y={T || b[2] >= 0 ? 560 : 780} w={120} f={f} anim={fade(slap(f, 12, 5), roll ? 0 : 1)} />
    </Sheet>
  );
};
