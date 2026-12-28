// frame 现成的框架 · durable 记账、重试、别重复 · test 靠不靠得住 · outro 收尾
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Bars, BLOCKS, Bubble, C, Cal, CardP, clamp01, ClawdAt, Confetti, CrossI, DEEP, DotAt, ease, fade, Flow, Head, Hint, LogI, Mo, MuseAt, Num, Pill, PillP, Pin, Robot, S, Sheet, Show, slap, Slot, TagP, TickI, Tx, useBeats, useSub,
} from './kit';

// ------------------------------------------------------------------ frame
const Ring: React.FC<{x: number; y: number; r?: number; c: string; hot?: boolean; anim?: React.CSSProperties; children: React.ReactNode}> = ({x, y, r = 104, c, hot, anim, children}) => (
  <Pin x={x} y={y} r={r} anim={anim}><div style={{width: r * 2, height: r * 2, borderRadius: r, background: c, border: `${hot ? 12 : 7}px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div></Pin>
);
export const Frame: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const lid = b[1];
  const err = sub(1, 1);
  const see = sub(1, 2);
  const go = sub(0, 3);
  const hop = go >= 0 ? Math.floor(go / 24) % 2 : -1;
  const lift = ease(see, 0, 16);
  return (
    <Sheet id="graph" foot={lid >= 0 ? undefined : '画法照第 5 讲 PDF 第 53–58 页：圈叫节点，箭头叫边'}>
      <Head f={lid >= 0 ? (see >= 0 ? see : lid) : sub(0, 1) >= 0 ? sub(0, 1) : f} size={84}>{lid >= 0 ? (see >= 0 ? '底下还是这五块' : '省事，也藏了细节') : sub(0, 1) >= 0 ? 'LangGraph：画成图' : '也有现成的框架'}</Head>
      {lid < 0 && <>
        <CardP x={100} y={490} w={860} h={736} r={40} bg="#fff" anim={slap(f, 4, -0.3, 1.1)} />
        {sub(0, 1) >= 0 ? <>
          <Arr x1={530} y1={612} x2={360} y2={704} p={ease(sub(0, 2), 26, 36)} w={12} />
          <Arr x1={410} y1={748} x2={650} y2={748} p={ease(sub(0, 2), 32, 42)} w={12} bend={-0.18} color={hop === 0 ? S.green : S.ink} /><Arr x1={650} y1={862} x2={410} y2={862} p={ease(sub(0, 2), 38, 48)} w={12} bend={-0.18} color={hop === 1 ? S.green : S.ink} />
          <Arr x1={320} y1={914} x2={454} y2={1066} p={ease(sub(0, 2), 44, 54)} w={12} />
          <Pin x={530} y={580} r={30} anim={slap(sub(0, 1), 0, -1)}><Pill size={40}>开始</Pill></Pin>
          <Ring x={300} y={805} c={S.peach} hot={hop === 1} anim={slap(sub(0, 1), 6, -2)}><Tx size={58}>模型</Tx></Ring><Ring x={760} y={805} c={C.loop} hot={hop === 0} anim={slap(sub(0, 1), 12, 2)}><Tx size={58}>工具</Tx></Ring>
          <Pin x={530} y={1100} r={30} anim={slap(sub(0, 1), 18, 1)}><Pill size={40}>说完了，结束</Pill></Pin>
          {sub(0, 2) >= 0 && go < 0 && <><TagP x={222} y={968} size={40} bg={S.yellow} anim={slap(sub(0, 2), 0, -3)}>圈：一步</TagP><TagP x={742} y={964} size={40} bg={S.yellow} anim={slap(sub(0, 2), 30, 3)}>箭头：下一步</TagP></>}
          {go >= 0 && <TagP x={530} y={805} size={44} bg={S.yellow} anim={slap(go, 0, -2)}>来回走</TagP>}
        </> : <><ClawdAt x={530} y={780} s={260} anim={slap(f, 6, -2)} /><TagP x={530} y={1040} size={52} bg={S.lemon} anim={slap(f, 12, -1)}>不想自己写？</TagP></>}
      </>}
      {lid >= 0 && <>
        <CardP x={100} y={490} w={860} h={736} r={40} bg="#fff" anim={slap(lid, 0, 0.3, 1.08)} />
        {BLOCKS.map((k, i) => { const y = 606 + i * 126; const bad = err >= 0 && i === 2; return <Pin key={i} x={530} y={y} r={26} shadow={false} anim={{opacity: 1}}><div style={{width: 780, height: 112, background: k.c, border: `${bad && see >= 0 ? 10 : 6}px solid ${bad && see >= 0 ? S.tomato : S.ink}`, borderRadius: 26, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 30, padding: '0 34px'}}><Num n={i + 1} s={68} /><Tx size={52}>{k.t}</Tx></div></Pin>; })}
        <Pin x={530} y={858 - 640 * lift} r={40} anim={{opacity: 1 - ease(see, 10, 18)}}><div style={{width: 860, height: 736, background: S.blue, border: `8px solid ${S.ink}`, borderRadius: 40, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30}}><Tx size={96} color="#fff">框架</Tx><Tx size={46} color="#fff">{err >= 0 ? '里面哪儿坏了？' : '几行就能跑起来'}</Tx></div></Pin>
        {err >= 0 && see < 0 && <Pin x={800} y={610} anim={slap(err, 0, 8)}><div style={{background: '#fff', border: `7px solid ${S.ink}`, borderRadius: 80, padding: 22}}><CrossI s={76} p={ease(err, 2, 14)} /></div></Pin>}
        {see >= 14 && <TagP x={800} y={858} size={44} bg="#fff" anim={slap(see, 14, 4)}>坏在这块</TagP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ durable
const STEP = ['查周三的日程', '改咖啡的时间', '给 John 发消息', '再读一遍日历'];
export const Durable: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const two = b[1];
  const trap = b[2];
  const pay = b[3];
  const re = sub(0, 2);
  const wait = sub(1, 1);
  const wrong = sub(1, 2);
  const fix = sub(1, 3);
  const redo = sub(2, 2);
  const say = sub(2, 3);
  const good = sub(2, 4);
  return (
    <Sheet id="log" foot={pay >= 0 ? '付款的例子出自 Temporal 文档；单号是编的' : trap >= 0 ? '例子是编的；这种“做几遍都一样”，叫幂等' : two >= 0 ? '两种怎么分、等多久，要自己定' : '步骤是编的；做法照第 5 讲 PDF 第 95–98、112–117 页'}>
      <Head f={pay >= 0 ? pay : trap >= 0 ? (say >= 0 ? say : trap) : two >= 0 ? two : re >= 0 ? re : f} size={84} dark>{pay >= 0 ? '付款，带上单号' : trap >= 0 ? (say >= 0 ? '写结果，别写动作' : '办完了，没来得及记') : two >= 0 ? '出错分两种' : re >= 0 ? '从断的地方接着干' : '每做完一步，记一笔'}</Head>
      {two < 0 && <>
        {STEP.map((t, i) => { const y = 566 + i * 172; const broke = i === 2 && re < 0; const redoN = sub(0, 3) - (i - 2) * 24; const done = i < 2 || redoN >= 10; const logd = i < 2 ? sub(0, 1) - i * 12 : redoN - 14; return <Pin key={t} x={530} y={y} r={30} anim={slap(f, 2 + i * 4, [-0.5, 0.5, -0.4, 0.5][i], 1.12)}><div style={{width: 860, height: 148, background: broke ? '#FFD0CB' : i < 2 || (re >= 0 && redoN >= 0) ? '#fff' : '#D5DFDC', border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 26, padding: '0 28px'}}>
          <Num n={i + 1} s={70} /><Tx size={48} style={{flex: 1}}>{t}</Tx>
          {broke ? <Tx size={44} color={DEEP}>断了</Tx> : logd >= 0 ? <div style={slap(logd, 0, 3, 1.4)}><Pill bg={re >= 0 && i < 2 ? S.yellow : S.mint} size={38}>{re >= 0 && i < 2 ? '直接读记录' : '记下了'}</Pill></div> : done && i < 2 ? <TickI s={50} p={ease(f, 10 + i * 8, 20 + i * 8)} /> : null}
        </div></Pin>; })}
        {re >= 0 && sub(0, 3) < 0 && <TagP x={760} y={910} size={48} bg={S.yellow} anim={slap(re, 16, 4)}>重新打开</TagP>}
        {sub(0, 3) >= 0 && <DotAt who="todd" x={908} y={1222} w={110} f={f} anim={slap(sub(0, 3), 8, 5)} />}
      </>}
      {two >= 0 && trap < 0 && <>
        <Slot x={100} y={490} w={860} h={330} r={36} f={two - 2} gone={wait} dark><Hint y={138} dark>一种，等等就好</Hint></Slot><Slot x={100} y={860} w={860} h={366} r={36} f={two - 6} gone={wrong} dark><Hint y={156} dark>另一种，等也没用</Hint></Slot>
        {wait >= 0 && <><CardP x={100} y={490} w={860} h={330} r={36} bg="#fff" anim={slap(wait, 0, -0.4, 1.12)}><B x={36} y={26}><Tx size={50}>断网、超时</Tx></B>
          <B x={36} y={124}><div style={{display: 'flex', alignItems: 'center', gap: 24}}>{[0, 1, 2].map((i) => { const g = wait - 12 - i * 18; return <React.Fragment key={i}>{i > 0 && <div style={{opacity: ease(g, -8, -2)}}><Tx size={36} w={800}>等等</Tx></div>}<div style={{width: 118, height: 118, borderRadius: 60, border: `6px solid ${S.ink}`, boxSizing: 'border-box', background: i === 2 ? S.mint : '#FFD0CB', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ease(g, 0, 5)}}>{i === 2 ? <TickI s={60} p={ease(g, 2, 12)} /> : <CrossI s={54} p={ease(g, 2, 12)} />}</div></React.Fragment>; })}</div></B>
          <B x={36} y={260}><Show g={wait - 44}><Tx size={40} w={800}>程序自己再试，就过了</Tx></Show></B></CardP></>}
        {wrong >= 0 && <><CardP x={100} y={860} w={860} h={366} r={36} bg="#fff" anim={slap(wrong, 0, 0.4, 1.12)}><B x={36} y={26}><Tx size={50}>时间写错了：<Mo size={48} color={DEEP}>3:30pm</Mo></Tx></B>
          <B x={36} y={120}><div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 58px)', gap: 12, opacity: fix >= 0 ? 0.4 : 1}}>{Array.from({length: 10}, (_, i) => <div key={i} style={{width: 58, height: 58, borderRadius: 14, border: `5px solid ${S.ink}`, background: '#FFD0CB', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ease(wrong, 6 + i * 4, 9 + i * 4)}}><CrossI s={28} /></div>)}</div></B>
          <B x={36} y={210}>{fix >= 0 ? <div style={{display: 'flex', alignItems: 'center', gap: 20, ...slap(fix, 0, 0, 1.15), transformOrigin: 'left center'}}><Pill bg="#FFE1DD" size={42}>报错</Pill><svg width={80} height={44} viewBox="0 0 110 50" fill="none" stroke={S.ink} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round"><path d="M8 25H98M78 8L98 25L78 42" /></svg><Pill bg={S.peach} size={42}>交给模型改</Pill></div> : <Tx size={42} w={800}>重试一百遍，还是错</Tx>}</B></CardP>{fix >= 0 && <ClawdAt x={842} y={1140} s={160} anim={slap(fix, 6, 4)} />}</>}
      </>}
      {trap >= 0 && pay < 0 && <>
        {say < 0 ? <>
          <CardP x={100} y={490} w={860} h={230} r={34} bg="#fff" anim={slap(trap, 0, -0.4, 1.12)}><B x={34} y={30}><div style={{display: 'flex', alignItems: 'center', gap: 22}}><Tx size={48}>咖啡挪了半小时</Tx><TickI s={50} p={ease(sub(2, 1), 0, 10)} /></div></B><B x={34} y={132}>{sub(2, 1) >= 0 ? <div style={{display: 'flex', alignItems: 'center', gap: 22}}><Tx size={48} color={DEEP}>还没记上，断了</Tx><CrossI s={46} p={ease(sub(2, 1), 16, 28)} /></div> : null}</B></CardP>
          <Pin x={530} y={1000} r={30} anim={slap(trap, 8, 0.4, 1.1)}><Cal rowH={184} start={15} from={900 + 30 * ease(sub(2, 1), 0, 10) + 30 * ease(redo, 6, 20)} to={930 + 30 * ease(sub(2, 1), 0, 10) + 30 * ease(redo, 6, 20)} hot={redo >= 0 ? S.tomato : S.peach} /></Pin>
          {redo >= 0 && <TagP x={760} y={790} size={50} bg={S.tomato} color="#fff" anim={slap(redo, 14, 4)}>又挪了一次</TagP>}
        </> : <>
          <CardP x={100} y={490} w={860} h={340} r={36} bg="#FFE1DD" anim={slap(say, 0, -0.4, 1.12)}><B x={36} y={26}><Tx size={50}>“往后推半小时”</Tx></B><B x={36} y={122}><div style={{display: 'flex', alignItems: 'center', gap: 18}}>{['15:00', '15:30', '16:00'].map((t, i) => <React.Fragment key={t}>{i > 0 && <Tx size={40} style={{opacity: ease(say, 6 + i * 10, 10 + i * 10)}}>→</Tx>}<div style={{opacity: ease(say, 8 + i * 10, 13 + i * 10)}}><Pill mono bg={i === 2 ? S.tomato : '#fff'} color={i === 2 ? '#fff' : S.ink} size={48}>{t}</Pill></div></React.Fragment>)}</div></B><B x={36} y={246}><Show g={say - 30}><Tx size={42} color={DEEP}>做两遍，就多推了一次</Tx></Show></B></CardP>
          <Slot x={100} y={872} w={860} h={340} r={36} f={say - 4} gone={good} dark><Hint y={142} dark>换个说法呢？</Hint></Slot>
          {good >= 0 && <CardP x={100} y={872} w={860} h={340} r={36} bg="#DDF8EA" anim={slap(good, 0, 0.4, 1.12)}><B x={36} y={26}><Tx size={50}>“改到三点半到四点”</Tx></B><B x={36} y={122}><div style={{display: 'flex', alignItems: 'center', gap: 18}}>{['15:00', '15:30', '15:30'].map((t, i) => <React.Fragment key={i}>{i > 0 && <Tx size={40} style={{opacity: ease(good, 6 + i * 10, 10 + i * 10)}}>→</Tx>}<div style={{opacity: ease(good, 8 + i * 10, 13 + i * 10)}}><Pill mono bg={i ? S.mint : '#fff'} size={48}>{t}</Pill></div></React.Fragment>)}</div></B><B x={36} y={246}><Show g={sub(2, 5)}><Tx size={42}>做几遍，都是三点半</Tx></Show></B></CardP>}
        </>}
      </>}
      {pay >= 0 && <>
        {[['第一次付', pay, '收下，扣款', 'ok'], ['断了，再付一次', sub(3, 1), '这单付过了，不扣', 'no']].map(([t, g, r, k], i) => (g as number) < 0 ? <Slot key={i} x={100} y={490 + i * 378} w={860} h={344} r={36} f={pay - 4} gone={-1} dark><Hint y={138} dark>断了，再付一次？</Hint></Slot> : <CardP key={i} x={100} y={490 + i * 378} w={860} h={344} r={36} bg="#fff" anim={slap(g as number, 0, i ? 0.4 : -0.4, 1.12)}><B x={36} y={26}><Tx size={48}>{t}</Tx></B>
          <B x={36} y={116}><div style={{display: 'flex', gap: 22, alignItems: 'center'}}><Pill size={44}>30 元</Pill><Pill bg={S.yellow} size={44}>单号 <Mo size={44}>K-1027</Mo></Pill></div></B>
          <B x={36} y={234}><Show g={i ? sub(3, 2) : pay - 26}><div style={{display: 'flex', gap: 18, alignItems: 'center'}}>{k === 'ok' ? <TickI s={48} /> : <Num n="!" s={56} bg={S.lemon} color={S.ink} />}<Tx size={46} color={k === 'ok' ? S.ink : DEEP}>{r}</Tx></div></Show></B></CardP>)}
        {sub(3, 1) >= 0 && <TagP x={790} y={844} size={42} bg={S.yellow} anim={slap(sub(3, 1), 10, 4)}>同一个单号</TagP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ test
const KIND = (i: number) => (i < 12 ? 0 : i < 20 ? 1 : i < 29 ? 2 : 3);
const KC = [S.tomato, S.peach, S.lilac, S.sky];
export const Test: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const tau = b[1];
  const why = b[2];
  const no = b[3];
  const all = sub(1, 3);
  const g = [sub(2, 1), sub(2, 2), sub(2, 3), sub(2, 4)];
  return (
    <Sheet id="exam" foot={no >= 0 ? '例子是编的；第 4 讲 PDF 第 60 页的原例，是只给加法却让它算乘法' : why >= 0 ? '同一篇论文 5.2 节：看了 40 次失败，去掉 4 次题目有问题的，剩 36 次' : tau >= 0 ? 'τ-bench 论文，2024 年 6 月，GPT-4o，网店任务 61.2%；是当时的模型' : undefined}>
      <Head f={no >= 0 ? no : why >= 0 ? why : tau >= 0 ? tau : f} size={84} dark>{no >= 0 ? '办不到，就直说' : why >= 0 ? '错在哪儿？' : tau >= 0 ? (all >= 0 ? '做对一遍，不够' : '模拟网店客服') : '遍遍都对，才算'}</Head>
      {tau < 0 && <>
        <CardP x={100} y={490} w={860} h={736} r={40} bg="#fff" anim={slap(f, 4, -0.3, 1.1)}><B x={40} y={34}><Tx size={48}>同一件事：把咖啡改到三点半</Tx></B></CardP>
        {Array.from({length: 8}, (_, i) => { const x = 230 + (i % 4) * 200; const y = 730 + Math.floor(i / 4) * 210; const a = i === 0 ? f - 10 : sub(0, 1) - i * 4; const miss = i === 5; return a < 0 ? <Slot key={i} x={x - 80} y={y - 80} w={160} h={160} r={80} f={f - 6} gone={-1} /> : <Pin key={i} x={x} y={y} r={80} shadow={false} anim={slap(a, 0, 0, 1.3)}><div style={{width: 160, height: 160, borderRadius: 80, background: miss ? '#FFD0CB' : '#DDF8EA', border: `7px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{miss ? <CrossI s={72} p={ease(a, 4, 14)} /> : <TickI s={80} p={ease(a, 4, 14)} />}</div></Pin>; })}
        {sub(0, 2) >= 0 && <TagP x={530} y={1146} size={52} bg={S.yellow} anim={slap(sub(0, 2), 0, -1.5)}>错一遍，就不算靠得住</TagP>}
      </>}
      {tau >= 0 && why < 0 && <>
        <CardP x={100} y={490} w={860} h={300} r={36} bg="#fff" anim={slap(tau, 0, -0.4, 1.12)} /><Pin x={250} y={640} anim={slap(tau, 4, -3)}><Robot w={200} f={f} mood={all >= 0 ? 'dizzy' : 'ok'} /></Pin><Pin x={640} y={630} anim={slap(tau, 10, 1)}><Bubble size={48} tail="l">您好，要退哪一件？</Bubble></Pin>
        <CardP x={100} y={830} w={860} h={396} r={36} bg="#fff" anim={slap(tau, 8, 0.4, 1.12)}><B x={36} y={26}><Tx size={42}>办成了多少</Tx></B><B x={36} y={104}><Bars full={380} max={61.2} lw={216} rh={132} size={44} rows={[{t: '做一遍', v: 61.2, s: '61%', g: sub(1, 1), c: S.green}, {t: '八遍全对', v: 25, s: '<25%', g: all, c: S.tomato, hot: true}]} /></B></CardP>
        {sub(1, 2) >= 0 && all < 0 && <TagP x={730} y={1150} size={42} bg={S.yellow} anim={slap(sub(1, 2), 0, 3)}>同一件事，做八遍</TagP>}
      </>}
      {why >= 0 && no < 0 && <>
        <CardP x={100} y={490} w={860} h={340} r={36} bg="#fff" anim={slap(why, 0, -0.4, 1.12)}><B x={34} y={30}><div style={{display: 'grid', gridTemplateColumns: 'repeat(12, 54px)', gap: 12}}>{Array.from({length: 36}, (_, i) => { const k = KIND(i); const o = ease(g[k], (i % 9) * 1.2, 5 + (i % 9) * 1.2); return <div key={i} style={{width: 54, height: 80, borderRadius: 14, border: `5px solid ${S.ink}`, boxSizing: 'border-box', background: o > 0.4 ? KC[k] : k === 1 && ease(g[0], 14 + (i % 9), 18 + (i % 9)) > 0.4 ? '#FFD9C4' : '#EEF0F6', opacity: ease(why, i * 0.5, 5 + i * 0.5)}} />; })}</div></B></CardP>
        {[['参数填错', 12], ['信息给错', 8], ['没看懂规则', 9], ['只办了一部分', 7]].map(([t, n], i) => g[i] < 0 ? <Slot key={i} x={100 + (i % 2) * 438} y={868 + Math.floor(i / 2) * 184} w={422} h={160} r={30} f={why - 6 - i * 2} gone={-1} dark /> : <CardP key={i} x={100 + (i % 2) * 438} y={868 + Math.floor(i / 2) * 184} w={422} h={160} r={30} bg={KC[i]} anim={slap(g[i], 0, [-1, 1, 0.8, -0.8][i], 1.2)}><B x={26} y={22}><Tx size={46}>{t}</Tx></B><B x={26} y={84}><Mo size={50}>{n}</Mo><Tx size={36} style={{marginLeft: 10}}>次</Tx></B></CardP>)}
      </>}
      {why >= 0 && g[0] >= 20 && g[2] < 0 && <TagP x={722} y={832} size={42} bg={S.yellow} anim={slap(g[0], 20, 2)}>合起来 20 次，一半多</TagP>}
      {no >= 0 && <>
        <CardP x={100} y={490} w={860} h={330} r={36} bg="#fff" anim={slap(no, 0, -0.4, 1.12)} />
        {sub(3, 1) >= 0 ? <><ClawdAt x={250} y={650} s={210} anim={slap(sub(3, 1), 0, -3)} /><Pin x={650} y={610} r={24} anim={slap(sub(3, 1), 6, 1.5)}><div style={{background: C.doc, border: `6px solid ${S.ink}`, borderRadius: 24, padding: '18px 40px'}}><Tx size={52}>查日历</Tx></div></Pin><Tx size={42} w={800} style={{position: 'absolute', left: 510, top: 710, opacity: ease(sub(3, 1), 10, 16)}}>手里只有这一个工具</Tx></> : <ClawdAt x={530} y={650} s={220} anim={slap(no, 4, -2)} />}
        <Slot x={100} y={860} w={860} h={366} r={36} f={no - 6} gone={sub(3, 2)} dark><Hint y={156} dark>让它做别的事呢？</Hint></Slot>
        {sub(3, 2) >= 0 && <><CardP x={100} y={860} w={860} h={366} r={36} bg="#fff" anim={slap(sub(3, 2), 0, 0.4, 1.12)} /><MuseAt x={206} y={956} w={140} anim={slap(sub(3, 2), 4, -3)} /><Pin x={590} y={940} anim={slap(sub(3, 2), 8, 1)}><Bubble size={48} tail="l">帮我订张机票</Bubble></Pin>
          {sub(3, 3) >= 0 ? <><Pin x={440} y={1130} anim={slap(sub(3, 3), 0, -1)}><Bubble size={48} tail="r" bg={S.mint}>我订不了，只能查日历</Bubble></Pin><ClawdAt x={856} y={1130} s={140} anim={slap(sub(3, 3), 4, 4)} /></> : <Slot x={150} y={1064} w={600} h={120} r={30} f={sub(3, 2) - 8} gone={-1} />}</>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ outro
export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const see = b[1];
  const err = b[2];
  const nx = b[3];
  const bye = b[4];
  const FLOW: [string, string, number][] = [['模型：提出要改', S.peach, sub(0, 1)], ['程序：检查', S.grey, sub(0, 2)], ['你：点头', S.mint, sub(0, 2) - 24], ['程序：真的去改', S.grey, sub(0, 3)], ['模型：再读一遍日历', S.peach, sub(0, 4)]];
  const n = Math.min(9, 2 + Math.floor(Math.max(0, nx) / 9));
  return (
    <Sheet id="cream" foot={bye >= 0 ? '卡通角色只负责演示' : undefined}>
      {bye < 0 && <Head f={nx >= 0 ? nx : err >= 0 ? err : see >= 0 ? see : f} size={84}>{nx >= 0 ? '下一集：对话太长了' : err >= 0 ? '出了错，先翻记录' : see >= 0 ? '改没改，看日历' : '回到那杯咖啡'}</Head>}
      {see < 0 && FLOW.map(([t, c, g], i) => { const y = 548 + i * 146; return g < 0 ? <Slot key={t} x={230} y={y - 49} w={660} h={98} r={28} f={f - i * 3} gone={-1} /> : <React.Fragment key={t}>{i > 0 && <Arr x1={560} y1={y - 94} x2={560} y2={y - 54} p={ease(g, 0, 6)} w={10} />}<Pin x={560} y={y} r={30} anim={slap(g, 0, [-0.8, 0.8, -0.6, 0.6, -0.8][i], 1.25)}><div style={{width: 660, height: 98, background: c, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={54}>{t}</Tx></div></Pin></React.Fragment>; })}
      {see < 0 && <><ClawdAt x={148} y={552} s={126} anim={slap(f, 4, -4)} /><DotAt who="alfred" x={150} y={694} w={104} f={f} anim={slap(f, 8, 4)} /><MuseAt x={150} y={840} w={112} anim={slap(f, 12, -3)} /><DotAt who="felipe" x={150} y={986} w={104} f={f + 20} anim={slap(f, 16, -4)} /><ClawdAt x={148} y={1136} s={126} anim={slap(f, 20, 3)} /></>}
      {see >= 0 && err < 0 && <>
        <Pin x={530} y={760} r={30} anim={slap(see, 0, -0.4, 1.1)}><Cal from={930} to={960} hot={S.mint} /></Pin>
        <TagP x={742} y={952} size={46} bg={S.green} color="#fff" anim={slap(see, 18, -3)}>以这里为准</TagP>
        {sub(1, 1) >= 0 ? <><Pin x={560} y={1126} anim={fade(slap(sub(1, 1), 0, 1), 0.75)}><Bubble size={54} tail="l">好的，改好了</Bubble></Pin><ClawdAt x={214} y={1130} s={160} anim={slap(sub(1, 1), 0, -3)} /><TagP x={846} y={1218} size={42} bg={S.tomato} color="#fff" anim={slap(sub(1, 1), 10, 3)}>这句不算数</TagP></> : <Slot x={150} y={1062} w={760} h={156} r={36} f={see - 4} gone={-1}><Hint y={50}>那句话呢？</Hint></Slot>}
      </>}
      {err >= 0 && nx < 0 && <>
        <CardP x={100} y={490} w={860} h={270} r={36} bg="#fff" anim={slap(err, 0, -0.4, 1.12)} /><Pin x={230} y={625} anim={slap(err, 4, -3)}><LogI w={164} n={4} /></Pin>
        {sub(2, 1) >= 0 ? <div style={{position: 'absolute', left: 346, top: 524, width: 600, display: 'flex', flexWrap: 'wrap', gap: 14}}>{BLOCKS.map((k, i) => { const on = sub(2, 3) >= 0 ? i === 1 || i === 2 : sub(2, 2) >= 0 ? i === 1 : true; const st = slap(sub(2, 1), i * 3, 0, 1.2); return <div key={i} style={{...st, opacity: on ? st.opacity : 0.35, width: 190, height: 94, background: k.c, border: `${on && sub(2, 2) >= 0 ? 9 : 5}px solid ${S.ink}`, borderRadius: 22, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={40}>{k.t}</Tx></div>; })}</div> : <Tx size={48} style={{position: 'absolute', left: 370, top: 598}}>每一步都在里面</Tx>}
        {[['选错工具', '改工具说明', C.doc, sub(2, 2)], ['参数老填错', '说明和报错都改', C.check, sub(2, 3)]].map(([t, n2, c, g], i) => (g as number) < 0 ? <Slot key={i} x={100} y={798 + i * 222} w={860} h={196} r={36} f={err - 6 - i * 3} gone={-1}><Hint y={70}>{i ? '参数老填错？' : '选错了工具？'}</Hint></Slot> : <CardP key={i} x={100} y={798 + i * 222} w={860} h={196} r={36} bg="#fff" anim={slap(g as number, 0, i ? 0.4 : -0.4, 1.12)}><B x={36} y={66}><Tx size={52}>{t}</Tx></B><B x={330} y={74}><svg width={90} height={50} viewBox="0 0 110 50" fill="none" stroke={S.ink} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round"><path d="M8 25H98M78 8L98 25L78 42" /></svg></B><B x={444} y={54}><Pill bg={c as string} size={44}>{n2}</Pill></B></CardP>)}
      </>}
      {nx >= 0 && bye < 0 && <>
        {Array.from({length: n}, (_, i) => { const w = 560 + (i * 97) % 200; const y = 1190 - i * 80; return <Pin key={i} x={380 + (i % 2 ? 40 : 0)} y={y} r={20} shadow={i === n - 1} anim={slap(nx - (i < 2 ? 0 : (i - 2) * 9), 0, i % 2 ? 0.8 : -0.8, 1.15)}><div style={{width: w * 0.86, height: 68, background: [S.mint, S.peach, '#fff'][i % 3], border: `5px solid ${S.ink}`, borderRadius: 20, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 20px'}}><div style={{height: 16, width: '74%', borderRadius: 8, background: 'rgba(43,33,64,0.25)'}} /></div></Pin>; })}
        <ClawdAt x={826} y={1080} s={210} anim={slap(nx, 4, 3)} pose={{eyes: sub(3, 2) >= 0 ? 'closed' : 'left'}} />
        {sub(3, 1) >= 0 && <PillP x={816} y={920} size={40} bg={S.yellow} anim={slap(sub(3, 1), 0, 3)}>又长一截</PillP>}
        {sub(3, 2) >= 0 && <TagP x={800} y={680} size={56} bg={S.tomato} color="#fff" anim={slap(sub(3, 2), 0, 4)}>装不下了？</TagP>}
      </>}
      {bye >= 0 && <>
        <Confetti f={bye} />
        <Pin x={530} y={560} r={50} anim={slap(bye, 0, -2, 1.3)}><div style={{background: S.yellow, border: `9px solid ${S.ink}`, borderRadius: 50, padding: '20px 56px 28px'}}><Tx size={112}>我是老潘</Tx></div></Pin>
        <PillP x={530} y={736} size={54} bg="#fff" anim={slap(bye, 8, 1.5)}>我们下集见</PillP>
        <ClawdAt x={530} y={1000} s={300} anim={slap(bye, 6, 0)} wave={7} hop />
        <MuseAt x={214} y={1060} w={200} anim={slap(bye, 10, -4)} /><DotAt who="alfred" x={830} y={1010} w={140} f={f} anim={slap(bye, 12, 5)} /><DotAt who="felipe" x={912} y={1136} w={120} f={f + 20} anim={slap(bye, 15, -4)} />
      </>}
    </Sheet>
  );
};
void clamp01; void Flow;
