// check 先检查再执行 · loop 循环和刹车
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Barrier, Blocks, BLOCKS, BrakeI, Bubble, C, Cal, CardP, clamp01, ClawdAt, CoffeeI, CrossI, DEEP, DotAt, ease, fade, Head, Hint, Lens, Mo, MuseAt, Pill, PillP, Pin, S, Sheet, Show, slap, Slot, TagP, TickI, TurnP, Tx, useBeats, useSub, Win,
} from './kit';

// ------------------------------------------------------------------ check
export const Check: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const back = b[1];
  const how = b[2];
  const ask = b[3];
  const hole = b[4];
  const again = b[5];
  const open = ease(sub(0, 3), 4, 16);
  const mv = ease(sub(4, 1), 4, 26);
  return (
    <Sheet id="gate" foot={hole >= 0 ? '用课堂代码里的小日历跑过：只改开始时间，它确实照收' : ask >= 0 ? '动手前问不问、问哪些，可以自己定' : back >= 0 ? '报错是课堂代码里那个小日历的原话；写错再改，是我们排的例子' : '检查什么，照作业 5.1 节'}>
      <Head f={again >= 0 ? again : hole >= 0 ? hole : ask >= 0 ? (sub(3, 2) >= 0 ? sub(3, 2) : ask) : how >= 0 ? how : back >= 0 ? back : f} size={84}>{again >= 0 ? '改完，再读一遍' : hole >= 0 ? '收下了，也可能是错的' : ask >= 0 ? (sub(3, 2) >= 0 ? '拿不准，就问' : '动手前，先问你') : how >= 0 ? '报错，原样写回去' : back >= 0 ? '日历退回来了' : '先检查，再执行'}</Head>
      <Blocks f={f} n={3} g={f - 4} />
      {back < 0 && <>
        <Pin x={530} y={636} r={24} anim={slap(f, 6, -0.6, 1.15)}><div style={{background: S.ink, borderRadius: 24, padding: '20px 32px'}}><Mo size={42} color="#fff">update_event(id, start, end)</Mo></div></Pin>
        <Pin x={286} y={930} anim={slap(f, 10, -1)}><Barrier w={360} open={open * 0.78} /></Pin>
        <DotAt who="alfred" x={196} y={1140} w={130} f={f} anim={slap(f, 14, -4)} />
        {[['工具名，有这个吗？', sub(0, 1)], ['参数，缺不缺？', sub(0, 2)]].map(([t, g], i) => (g as number) < 0 ? <Slot key={i} x={490} y={744 + i * 160} w={470} h={132} r={28} f={f - 6 - i * 3} gone={-1} /> : <CardP key={i} x={490} y={744 + i * 160} w={470} h={132} r={28} bg="#fff" anim={slap(g as number, 0, i ? 1 : -1, 1.2)}><B x={26} y={38}><Tx size={42}>{t}</Tx></B><B x={396} y={42}><TickI s={48} p={ease(g as number, 12, 22)} /></B></CardP>)}
        {sub(0, 3) >= 0 ? <TagP x={725} y={1140} size={60} bg={S.green} color="#fff" anim={slap(sub(0, 3), 6, -3)}>放行</TagP> : <Slot x={560} y={1076} w={330} h={124} r={30} f={f - 12} gone={-1}><Hint y={36} size={46}>放行吗？</Hint></Slot>}
      </>}
      {back >= 0 && ask < 0 && <>
        <Slot x={100} y={580} w={860} h={96} r={22} f={back} gone={sub(1, 1)}><Hint y={24} size={38}>它写的时间……</Hint></Slot>
        <TurnP y={580} h={96} g={sub(1, 1)} who="模型"><Tx size={42}>开始时间：</Tx><Mo size={46}><span style={{background: '#FFB9B2', borderRadius: 10, padding: '2px 12px'}}>3:30pm</span></Mo></TurnP>
        <Slot x={100} y={700} w={860} h={156} r={26} f={back - 4} gone={sub(1, 2)}><Hint y={52}>日历会收下吗？</Hint></Slot>
        {sub(1, 2) >= 0 && <CardP x={100} y={700} w={860} h={156} r={26} bg="#FFE1DD" anim={slap(sub(1, 2), 0, 0.5, 1.15)}><B x={24} y={18}><Tx size={40} color={DEEP}>日历报错：只收 15:30 这种写法</Tx></B><B x={24} y={88}><Mo size={29} color={DEEP}>start must be HH:MM (24-hour), got '3:30pm'</Mo></B></CardP>}
        {how < 0 && <>
          <Slot x={100} y={900} w={860} h={320} r={36} f={back - 8} gone={sub(1, 2)}><Hint y={134}>哪种写法才收？</Hint></Slot>
          {sub(1, 2) >= 0 && <><CardP x={100} y={900} w={414} h={320} r={36} bg="#fff" anim={slap(sub(1, 2), 10, -1.2, 1.15)}><B x={54} y={64}><Mo size={76}>3:30pm</Mo></B><B x={172} y={192}><CrossI s={70} p={ease(sub(1, 2), 20, 32)} /></B></CardP><CardP x={546} y={900} w={414} h={320} r={36} bg={S.mint} anim={slap(sub(1, 2), 16, 1.2, 1.15)}><B x={86} y={64}><Mo size={76}>15:30</Mo></B><B x={172} y={192}><TickI s={74} p={ease(sub(1, 2), 28, 38)} /></B></CardP></>}
        </>}
        {how >= 0 && <>
          {['直接崩掉', '替它猜一个'].map((t, i) => <Pin key={t} x={307 + i * 446} y={946} r={26} anim={fade(slap(how, 2 + i * 14, i ? 1 : -1, 1.2), sub(2, 1) >= 0 ? 0.55 : 1)}><div style={{width: 414, height: 116, background: S.grey, border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}><Tx size={46}>{t}</Tx><CrossI s={44} p={ease(how, 12 + i * 14, 24 + i * 14)} /></div></Pin>)}
          <Slot x={100} y={1040} w={860} h={96} r={22} f={how - 4} gone={sub(2, 1)} />
          <TurnP y={1040} h={96} g={sub(2, 1)} who="程序" bad><Tx size={40} color={DEEP}>日历报错：只收 15:30 这种写法</Tx></TurnP>
          <Slot x={100} y={1152} w={860} h={96} r={22} f={how - 8} gone={sub(2, 2)} />
          <TurnP y={1152} h={96} g={sub(2, 2)} who="模型" ok><Tx size={42}>开始时间：</Tx><Mo size={46}>15:30</Mo><TickI s={46} p={ease(sub(2, 2), 10, 20)} /></TurnP>
          {sub(2, 1) >= 0 && <><Pin x={826} y={1020} anim={slap(sub(2, 1), 0, 4)}><Pill bg={S.yellow} size={42}>原样写回去</Pill></Pin></>}
        </>}
      </>}
      {ask >= 0 && hole < 0 && <>
        <Slot x={100} y={580} w={860} h={300} r={30} f={ask} gone={sub(3, 0) - 2} />
        <Pin x={440} y={732} r={26} anim={slap(ask, 0, -0.6, 1.12)}><Win w={680} h={300} bar={S.lemon} title={sub(3, 1) >= 0 ? '要这样改吗？' : '要改东西了'} ts={38}><div style={{padding: '20px 28px'}}>
          {sub(3, 1) < 0 ? <div style={{display: 'flex', gap: 18, paddingTop: 34}}>{['改日历', '发消息'].map((t, i) => <div key={t} style={slap(ask, 6 + i * 16, 0, 1.2)}><Pill bg={i ? S.sky : S.peach} size={56}>{t}</Pill></div>)}</div>
            : <><Tx size={42} style={{display: 'block'}}>和 John 喝咖啡，改到</Tx><Mo size={44}>15:30–16:00</Mo><div style={{display: 'flex', gap: 22, marginTop: 16}}><Pill bg={sub(3, 1) > 26 ? S.green : S.grey} color={sub(3, 1) > 26 ? '#fff' : S.ink} size={46}>可以</Pill><Pill size={46}>不行</Pill></div></>}</div></Win></Pin>
        <MuseAt x={866} y={760} w={180} anim={slap(ask, 6, 4)} flip />
        <Slot x={100} y={924} w={860} h={300} r={30} f={ask - 6} gone={sub(3, 2)}><Hint y={124}>要是它拿不准呢？</Hint></Slot>
        {sub(3, 2) >= 0 && <><CardP x={100} y={924} w={860} h={300} r={30} bg="#fff" anim={slap(sub(3, 2), 0, 0.4, 1.12)} /><ClawdAt x={230} y={1050} s={190} anim={slap(sub(3, 2), 4, -3)} pose={{eyes: f % 60 < 30 ? 'left' : 'right'}} />
          <Pin x={630} y={1022} anim={slap(sub(3, 2), 10, 1)}><Bubble size={44} tail="l">周三有两杯咖啡，<br />挪哪一杯？</Bubble></Pin>
          {sub(3, 3) >= 0 && <PillP x={600} y={1168} size={42} bg={C.check} anim={slap(sub(3, 3), 0, -1)}>专门用来问你的工具</PillP>}</>}
      </>}
      {hole >= 0 && <>
        <Pin x={530} y={862} r={30} anim={slap(hole, 0, 0.4, 1.12)}><Cal rowH={104} from={900 + 30 * mv} to={mv >= 1 ? 930 : 930} hot={S.peach} /></Pin>
        {sub(4, 1) >= 0 && again < 0 && sub(4, 2) < 0 && <TagP x={300} y={1180} size={46} bg={S.yellow} anim={slap(sub(4, 1), 4, -3)}>只改了开始</TagP>}
        {sub(4, 2) >= 0 && again < 0 && sub(4, 4) < 0 && <TagP x={330} y={1180} size={46} bg={S.yellow} anim={slap(sub(4, 2), 0, -3)}>结束还是 15:30</TagP>}
        {sub(4, 3) >= 0 && again < 0 && <TagP x={770} y={1180} size={46} bg={S.mint} anim={slap(sub(4, 3), 0, 3)}>日历：收下了</TagP>}
        {sub(4, 4) >= 0 && again < 0 && <><Pin x={170} y={1186} anim={slap(sub(4, 4), 0, -6)}><CoffeeI w={106} f={f} empty={ease(sub(4, 4), 2, 16)} /></Pin><TagP x={420} y={1180} size={62} bg={S.tomato} color="#fff" anim={slap(sub(4, 4), 6, -3)}>0 分钟</TagP></>}
        {again >= 0 && <><div style={{position: 'absolute', left: 757 + 6 * Math.sin(again / 9), top: 882 + 5 * Math.cos(again / 9), ...slap(again, 0, -8)}}><Lens w={250} c="rgba(233,248,255,0)" /></div><ClawdAt x={190} y={1192} s={150} anim={slap(again, 4, -3)} pose={{eyes: 'right'}} /><TagP x={610} y={1190} size={48} bg="#fff" anim={slap(again, 8, 1)}>开始、结束，都对吗？</TagP></>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ loop
const Node: React.FC<{x: number; y: number; w?: number; h?: number; bg: string; hot?: boolean; anim?: React.CSSProperties; children: React.ReactNode}> = ({x, y, w = 300, h = 130, bg, hot, anim, children}) => (
  <Pin x={x} y={y} r={30} anim={anim}><div style={{width: w, height: h, background: bg, border: `${hot ? 10 : 6}px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>{children}</div></Pin>
);
const Meter: React.FC<{x: number; y: number; t: string; g: number; full: number; children: React.ReactNode; bg?: string}> = ({x, y, t, g, full, children, bg = '#fff'}) => g < 0 ? null : (
  <CardP x={x} y={y} w={414} h={310} r={34} bg={bg} anim={slap(g, 0, x > 300 ? 1 : -1, 1.18)}><B x={28} y={22}><Tx size={42}>{t}</Tx></B><B x={28} y={96}>{children}</B>{full >= 0 && <B x={298} y={194}><div style={slap(full, 0, 6, 1.4)}><BrakeI w={92} /></div></B>}</CardP>
);
export const Loop: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const walk = b[1];
  const real = b[2];
  const stop = b[3];
  const brake = b[4];
  const five = b[5];
  const T: [number, '你' | '模型' | '程序', React.ReactNode, ('bad' | 'ok')?][] = [
    [walk - 2, '你', '周三的咖啡，往后推半小时'],
    [sub(1, 1), '模型', '查周三的日程'],
    [sub(1, 1) - 24, '程序', <>和 John 喝咖啡，<Mo key="a" size={34}>15:00–15:30</Mo></>],
    [sub(1, 2), '模型', <>改到 <Mo key="a" size={34}>3:30pm</Mo></>],
    [sub(1, 3), '程序', <>日历报错：只收 <Mo key="a" size={34}>15:30</Mo> 这种写法</>, 'bad'],
    [sub(1, 3) - 22, '模型', <>改到 <Mo key="a" size={34}>15:30–16:00</Mo></>],
    [sub(1, 3) - 40, '程序', <>改成 <Mo key="a" size={34}>15:30–16:00</Mo> 了</>],
    [sub(2, 0), '模型', '再读一遍周三的日程'],
    [sub(2, 1), '程序', <>和 John 喝咖啡，<Mo key="a" size={34}>15:30–16:00</Mo></>, 'ok'],
  ];
  const phase = Math.floor(Math.max(0, f) / 22) % 3;
  return (
    <Sheet id="ring" foot={five >= 0 ? undefined : brake >= 0 ? '前三条照作业 5.3 节，第四条是 OpenHands 的做法；次数可以自己定' : stop >= 0 ? undefined : walk >= 0 ? '模型的话是我们排的，日历的回应真跑过；动手前问你那步没画' : undefined}>
      <Head f={five >= 0 ? five : brake >= 0 ? brake : stop >= 0 ? (sub(3, 1) >= 0 ? sub(3, 1) : stop) : real >= 0 ? real : walk >= 0 ? walk : f} size={84}>{five >= 0 ? '最小的 Harness' : brake >= 0 ? '四种情况，都得停' : stop >= 0 ? (sub(3, 1) >= 0 ? '停了，不等于办成了' : '不要工具，就停') : real >= 0 ? '这回真的变了' : walk >= 0 ? '再走一遍那杯咖啡' : '一圈一圈转起来'}</Head>
      {five < 0 && <Blocks f={f} n={brake >= 0 ? 5 : 4} cur={brake >= 0 ? 4 : 3} g={brake >= 0 ? brake : f - 4} />}
      {walk < 0 && <>
        {([[260, 956, 398, 716, sub(0, 1), 0], [662, 716, 800, 952, sub(0, 2), 1], [632, 1060, 440, 1060, sub(0, 3), 2]] as const).map(([x1, y1, x2, y2, g, k]) => <Arr key={k} x1={x1} y1={y1} x2={x2} y2={y2} p={g >= 0 ? ease(g, 2, 14) : 0} w={13} bend={k === 2 ? 0 : 0.2} color={sub(0, 4) >= 0 && phase === k ? S.green : S.ink} />)}
        <ClawdAt x={530} y={690} s={230} anim={slap(f, 4, -2)} pose={{eyes: phase === 0 ? 'open' : 'right'}} />
        <Node x={260} y={1060} w={330} h={190} bg="#fff" anim={slap(f, 10, -1.5)} hot={sub(0, 4) >= 0 && phase === 2}><div><Tx size={50} style={{display: 'block', textAlign: 'center'}}>对话</Tx><Tx size={34} w={800} style={{display: 'block', marginTop: 10}}>一条条往后接</Tx></div></Node>
        {sub(0, 2) >= 0 ? <Node x={800} y={1060} w={320} h={190} bg={C.check} anim={slap(sub(0, 2), 0, 1.5)} hot={sub(0, 4) >= 0 && phase === 1}><div><Tx size={50} style={{display: 'block', textAlign: 'center'}}>程序</Tx><Tx size={34} w={800} style={{display: 'block', marginTop: 10}}>检查、执行</Tx></div></Node> : <Slot x={640} y={965} w={320} h={190} r={30} f={f - 10} gone={-1} />}
        <TagP x={530} y={812} size={42} bg={S.peach} anim={slap(f, 8, -1)}>模型</TagP>
        {sub(0, 1) >= 0 && <PillP x={226} y={800} size={38} anim={slap(sub(0, 1), 4, -3)}>整段交给它</PillP>}
        {sub(0, 2) >= 0 && <PillP x={840} y={800} size={38} bg={S.yellow} anim={slap(sub(0, 2), 4, 3)}>要用工具</PillP>}
        {sub(0, 3) >= 0 && <PillP x={530} y={1184} size={38} bg={S.mint} anim={slap(sub(0, 3), 4, -1)}>结果接在后面</PillP>}
        {sub(0, 4) >= 0 && <TagP x={530} y={944} size={48} bg={S.yellow} anim={slap(sub(0, 4), 0, -2)}>下一圈</TagP>}
      </>}
      {walk >= 0 && stop < 0 && T.map(([g, who, t, k], i) => g < 0 ? <Slot key={i} x={100} y={570 + i * 75} w={860} h={69} r={20} f={walk - i * 2} gone={-1} /> : <TurnP key={i} y={570 + i * 75} h={69} g={g} rot={i % 2 ? 0.3 : -0.3} who={who} bad={k === 'bad'} ok={k === 'ok'}><Tx size={38} color={k === 'bad' ? DEEP : S.ink}>{t}</Tx>{k === 'ok' && <TickI s={42} p={ease(g, 8, 18)} />}</TurnP>)}
      {stop >= 0 && brake < 0 && <>
        <CardP x={100} y={580} w={860} h={190} r={34} bg="#fff" anim={slap(stop, 0, -0.4, 1.12)}><B x={36} y={62}><Tx size={46}>不要工具，直接回话</Tx></B><B x={506} y={76}><Arrow2 /></B><B x={640} y={30}><div style={slap(stop, 20, 4, 1.4)}><BrakeI w={126} c={S.greyDk} /></div></B></CardP>
        <Slot x={100} y={806} w={860} h={420} r={36} f={stop - 6} gone={sub(3, 2)}>{sub(3, 1) >= 0 ? <Tx size={64} style={{position: 'absolute', left: 190, top: 168, ...slap(sub(3, 1), 0, -1.5, 1.3)}}>那，办成了吗？</Tx> : <Hint y={180}>停了，然后呢？</Hint>}</Slot>
        {sub(3, 2) >= 0 && <><CardP x={100} y={806} w={860} h={420} r={36} bg="#fff" anim={slap(sub(3, 2), 0, 0.4, 1.12)} /><ClawdAt x={236} y={916} s={180} anim={slap(sub(3, 2), 4, -3)} /><Pin x={630} y={908} anim={slap(sub(3, 2), 8, 1)}><Bubble size={56} tail="l">好的，改好了</Bubble></Pin>
          {sub(3, 3) >= 0 && <><Pin x={440} y={1112} r={20} anim={slap(sub(3, 3), 0, -0.6)}><div style={{display: 'flex', gap: 24, alignItems: 'center', background: '#FFE1DD', border: `6px solid ${S.ink}`, borderRadius: 20, padding: '20px 28px'}}><Tx size={42}>日历上，还是</Tx><Mo size={48} color={DEEP}>15:00</Mo></div></Pin><Pin x={840} y={1100} anim={slap(sub(3, 3), 10, 8)}><BrakeI w={130} c={S.greyDk} /></Pin></>}</>}
      </>}
      {brake >= 0 && five < 0 && <>
        {[0, 1, 2, 3].map((i) => <Slot key={i} x={100 + (i % 2) * 446} y={574 + Math.floor(i / 2) * 334} w={414} h={310} r={34} f={brake - i * 2} gone={[sub(4, 1), sub(4, 1) - 26, sub(4, 3), sub(4, 4)][i]}><Hint y={124}>{['转太多轮？', '花太多？', '格式老写错？', '原地打转？'][i]}</Hint></Slot>)}
        <Meter x={100} y={574} t="最多转几轮" g={sub(4, 1)} full={sub(4, 2)}><div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 46px)', gap: 12, marginTop: 6}}>{Array.from({length: 10}, (_, i) => <div key={i} style={{width: 46, height: 46, borderRadius: 46, border: `5px solid ${S.ink}`, boxSizing: 'border-box', background: ease(sub(4, 1), i * 2.4, 4 + i * 2.4) > 0.5 ? (sub(4, 2) >= 0 ? S.tomato : S.mint) : '#fff'}} />)}</div></Meter>
        <Meter x={546} y={574} t="花多少 token" g={sub(4, 1) - 26} full={sub(4, 2)}><div style={{width: 340, height: 62, border: `6px solid ${S.ink}`, borderRadius: 20, overflow: 'hidden', background: '#fff', boxSizing: 'border-box', marginTop: 10}}><div style={{width: `${100 * clamp01((sub(4, 1) - 26) / 34)}%`, height: '100%', background: sub(4, 2) >= 0 ? S.tomato : S.peach}} /></div></Meter>
        <Meter x={100} y={908} t="格式连错三次" g={sub(4, 3)} full={sub(4, 3) - 24}><div style={{display: 'flex', gap: 26, marginTop: 8}}>{[0, 1, 2].map((i) => <CrossI key={i} s={62} p={ease(sub(4, 3), 4 + i * 6, 12 + i * 6)} />)}</div></Meter>
        <Meter x={546} y={908} t="同样的动作和结果" g={sub(4, 4)} full={sub(4, 5) - 14}><div style={{display: 'flex', gap: 12, marginTop: 8}}>{[0, 1, 2, 3].map((i) => <div key={i} style={{width: 78, height: 84, borderRadius: 16, border: `5px solid ${S.ink}`, boxSizing: 'border-box', background: '#fff', overflow: 'hidden', opacity: ease(sub(4, 4), 4 + i * 14, 9 + i * 14)}}><div style={{height: 20, background: S.tomato, borderBottom: `5px solid ${S.ink}`, boxSizing: 'border-box'}} /><Tx size={32} style={{display: 'block', textAlign: 'center', marginTop: 8}}>查</Tx></div>)}</div></Meter>
      </>}
      {five >= 0 && <>
        <CardP x={100} y={490} w={860} h={740} r={44} bg="rgba(255,255,255,0.78)" anim={slap(five, 0, 0, 1.1)} />
        <ClawdAt x={530} y={650} s={250} anim={slap(five, 2, -2)} hop wave={8} /><TagP x={252} y={560} size={52} bg={S.ink} color="#fff" anim={slap(five, 4, -4)}>Harness</TagP>
        {BLOCKS.map((k, i) => { const x = 254 + (i % 3) * 276 + (i > 2 ? 138 : 0); const y = 896 + Math.floor(i / 3) * 184; return <Pin key={i} x={x} y={y} r={28} anim={slap(five, 6 + i * 4, [-2, 1, 2, 1.5, -1.5][i], 1.3)}><div style={{width: 250, height: 152, boxSizing: 'border-box', background: k.c, border: `6px solid ${S.ink}`, borderRadius: 28, textAlign: 'center', paddingTop: 12}}><Mo size={52}>{i + 1}</Mo><Tx size={46} style={{display: 'block', marginTop: 6}}>{k.t}</Tx></div></Pin>; })}
      </>}
    </Sheet>
  );
};
const Arrow2: React.FC = () => <svg width={110} height={50} viewBox="0 0 110 50" fill="none" stroke={S.ink} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round"><path d="M8 25H98M78 8L98 25L78 42" /></svg>;
void Show;
