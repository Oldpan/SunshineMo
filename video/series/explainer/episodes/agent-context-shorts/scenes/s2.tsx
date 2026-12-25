// flow 工作流 · code 写代码 · plan 先列计划
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Bars, bob, BusI, C, CallP, CardP, clamp01, ClawdAt, COL, CrossI, DateI, DEEP, DotAt, ease, ForkI, Head, Hint, HotelI, Lens, Mo, Node, Pill, PillP, Pin, RES, Robot, Routes, S, Sheet, slap, Slot, TagP, TickI, Tx, useBeats, useSub, WANT,
} from './kit';

const Mini: React.FC<{children: React.ReactNode; bg?: string; size?: number}> = ({children, bg = '#fff', size = 36}) => <div style={{background: bg, border: `5px solid ${S.ink}`, borderRadius: 18, height: 76, padding: '0 22px', display: 'flex', alignItems: 'center', boxSizing: 'border-box'}}><Tx size={size}>{children}</Tx></div>;
const Go: React.FC<{two?: boolean}> = ({two}) => <svg width={two ? 74 : 58} height={40} viewBox={`0 0 ${two ? 74 : 58} 40`} fill="none" stroke={S.ink} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round"><path d={two ? 'M10 20H64M50 7L64 20L50 33M24 7L10 20L24 33' : 'M6 20H50M36 7L50 20L36 33'} /></svg>;

// ------------------------------------------------------------------ flow
export const Flow: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const five = b[1];
  const pick = b[3];
  const real = b[4];
  const own = sub(0, 4);
  const ROWS: {t: string; e: string; c: string; g: number; d: React.ReactNode}[] = [
    {t: '接力', e: 'chaining', c: S.sky, g: sub(1, 1), d: <><Mini>写邀请信</Mini><Go /><Mini>翻译</Mini></>},
    {t: '分流', e: 'routing', c: S.lemon, g: sub(1, 2), d: <><Mini bg="#EFEBF7">问题</Mini><Go /><Mini>报销</Mini><Tx size={34}>或</Tx><Mini>行程</Mini></>},
    {t: '并行', e: 'parallel', c: S.mint, g: sub(1, 4), d: <>{[HotelI, ForkI, BusI].map((I, i) => <div key={i} style={{transform: `translateY(${bob(f, 3, 40, i * 13)}px)`}}><I w={i === 2 ? 108 : 84} /></div>)}<Tx size={38}>同时查</Tx></>},
    {t: '派活', e: 'orchestrator', c: S.peach, g: sub(2, 0), d: <><Mini bg="#EFEBF7">一个模型</Mini><Go />{[0, 1, 2].map((i) => <div key={i} style={{width: 72, height: 76, border: `5px ${sub(2, 1) >= i * 6 ? 'solid' : 'dashed'} ${sub(2, 1) >= i * 6 ? S.ink : S.greyDk}`, background: sub(2, 1) >= i * 6 ? '#fff' : undefined, borderRadius: 18, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mo size={40} color={sub(2, 1) >= i * 6 ? S.ink : S.greyDk}>?</Mo></div>)}</>},
    {t: '写和评', e: 'evaluator', c: S.lilac, g: sub(2, 2), d: <><Mini>一个写</Mini><Go two /><Mini>一个挑毛病</Mini></>},
  ];
  const TB: [string, string, string, string][] = [['数学题', 'GSM8K', '91.5', '88–91'], ['常识题', 'CommonSenseQA', '84.0', '74.5–83.5']];
  const after = sub(3, 4);
  return (
    <Sheet id="rail" foot={real >= 0 ? 'CRITIC；第 6 讲 PDF 第 42 页' : pick >= 0 ? '每套 200 题，三种问法；第 6 讲 PDF 第 41 页' : five >= 0 ? '例子是我们配的；第 6 讲 PDF 第 15–20 页' : '例子是我们配的；工作流见第 6 讲 PDF 第 9–12 页'}>
      <Head f={real >= 0 ? real : pick >= 0 ? (after >= 0 ? after : pick) : five >= 0 ? five : own >= 0 ? own : f} size={84}>{real >= 0 ? '拿着结果，再来挑' : pick >= 0 ? (after >= 0 ? '光靠自己，反倒低了' : '挑毛病，得有依据') : five >= 0 ? '常见的五种' : own >= 0 ? '只看自己那份材料' : '流程写死：工作流'}</Head>
      {five < 0 && <>
        <Routes cur={0} f={f} t="工作流" />
        {['挑场地', '写通知', '发出去'].map((t, i) => { const g = sub(0, 1) - i * 9; return <React.Fragment key={t}>{g >= 0 ? <Node x={222 + i * 308} y={670} w={236} h={120} size={48} bg={S.lemon} anim={slap(g, 0, [-1.5, 1, -1][i])}>{t}</Node> : <Slot x={104 + i * 308} y={610} w={236} h={120} r={24} f={f} gone={-1} />}{i < 2 && <Arr x1={346 + i * 308} y1={670} x2={402 + i * 308} y2={670} p={ease(g, 6, 14)} w={11} />}</React.Fragment>; })}
        {sub(0, 2) >= 0 && <TagP x={530} y={790} size={46} bg={S.ink} color="#fff" anim={slap(sub(0, 2), 0, -1.5)}>顺序由代码定，不用它想</TagP>}
        {[0, 1, 2].map((i) => own >= 0 ? <CardP key={i} x={104 + i * 308} y={880} w={236} h={230} r={26} bg="#fff" anim={slap(own, i * 6, [1, -1, 1.5][i], 1.2)}><B x={22} y={18}><Tx size={34}>{['报价单', '定好的场地', '写好的通知'][i]}</Tx></B>{[150, 180, 120].map((w, k) => <B key={k} x={22} y={86 + k * 38} w={w} h={18} style={{background: [RES, S.peach, S.lemon][i], borderRadius: 8}} />)}</CardP>
          : <Slot key={i} x={104 + i * 308} y={880} w={236} h={230} r={26} f={f - 4} gone={-1}><B x={0} y={62} w={232} style={{textAlign: 'center'}}>{sub(0, 3) >= 0 && <Tx size={40} color="#6B5E86" style={{display: 'block', lineHeight: 1.3}}>这一步也<br />要问模型</Tx>}</B></Slot>)}
        {sub(0, 5) >= 0 && <PillP x={530} y={1184} size={46} bg={S.mint} anim={slap(sub(0, 5), 0, -1)}>对话滚不大</PillP>}
      </>}
      {five >= 0 && pick < 0 && ROWS.map((r, i) => <React.Fragment key={r.t}>
        <Slot x={100} y={478 + i * 152} w={860} h={134} r={30} f={five - i * 2} gone={r.g} />
        {r.g >= 0 && <CardP x={100} y={478 + i * 152} w={860} h={134} bg="rgba(255,255,255,0.86)" anim={slap(r.g, 0, i % 2 ? 0.4 : -0.4, 1.12)}>
          <B x={0} y={0} w={224} h={122} style={{background: r.c, borderRight: `6px solid ${S.ink}`, borderRadius: '22px 0 0 22px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}><Tx size={58}>{r.t}</Tx></B>
          <B x={248} y={22} style={{display: 'flex', alignItems: 'center', gap: 14, height: 78}}>{r.d}</B></CardP>}
      </React.Fragment>)}
      {pick >= 0 && real < 0 && <>
        <Pin x={200} y={574} anim={slap(pick, 0, -3)}><Robot w={164} f={f} mood="ok" /></Pin>
        <Pin x={620} y={574} r={28} anim={slap(pick, 5, 0.6)}><div style={{width: 640, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 28, padding: '20px 30px', boxSizing: 'border-box'}}><Tx size={44} style={{display: 'block'}}>GPT-4 Turbo</Tx><Tx size={40} color="#5B5470">{sub(3, 3) >= 0 ? '只凭自己，再查一遍' : '推理模型出来之前的实验'}</Tx></div></Pin>
        <div style={{position: 'absolute', left: 420, top: 690, width: 540, display: 'flex', justifyContent: 'space-between', opacity: ease(sub(3, 2), 0, 6)}}><Tx size={36} color="#4A4260" style={{width: 220, textAlign: 'center'}}>不查</Tx><Tx size={36} color="#4A4260" style={{width: 280, textAlign: 'center'}}>自己重查后</Tx></div>
        {TB.map(([t, e, x, y], i) => sub(3, 2) >= 0 ? <CardP key={t} x={100} y={748 + i * 182} w={860} h={160} r={32} bg="#fff" anim={slap(sub(3, 2), 4 + i * 5, i ? 0.4 : -0.4, 1.12)}>
          <B x={30} y={26}><Tx size={48}>{t}</Tx></B><B x={30} y={92}><Tx size={30} color="#5B5470">{e}</Tx></B><B x={334} y={42} w={200} style={{textAlign: 'center'}}><Mo size={62}>{x}</Mo></B>
          <B x={534} y={30} w={302} h={88} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', background: after >= 0 ? '#FFD9D4' : undefined, border: after >= 0 ? undefined : `5px dashed ${S.greyDk}`, borderRadius: 18}}>{after >= 0 ? <Mo size={y.length > 6 ? 46 : 56} color={DEEP}>{y}</Mo> : <Mo size={52} color={S.greyDk}>?</Mo>}</B></CardP>
          : <Slot key={t} x={100} y={748 + i * 182} w={860} h={160} r={32} f={pick - 4} gone={-1}><Hint y={56}>{i ? '常识题' : '数学题'}</Hint></Slot>)}
        {sub(3, 5) >= 0 ? <PillP x={530} y={1176} size={46} bg={S.mint} anim={slap(sub(3, 5), 0, -0.8)}>现在的推理模型：边想边改</PillP> : null}
      </>}
      {real >= 0 && <>
        {([['跑一下代码', '看报不报错', <svg key="a" width={130} height={110} viewBox="0 0 130 110"><rect x="6" y="8" width="118" height="92" rx="16" fill={S.ink} /><path d="M26 36L46 52L26 68M58 70H92" fill="none" stroke={S.mint} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></svg>], ['查一下资料', '对对得上不', <Lens key="b" w={116} />]] as const).map(([t, d, ic], i) => { const g = i ? sub(4, 1) : real; return <React.Fragment key={t}><Slot x={100} y={490 + i * 216} w={860} h={190} r={34} f={real} gone={g} />{g >= 0 && <CardP x={100} y={490 + i * 216} w={860} h={190} r={34} bg="#fff" anim={slap(g, 0, i ? 0.5 : -0.5, 1.15)}><B x={40} y={34}>{ic}</B><B x={216} y={28}><Tx size={56}>{t}</Tx></B><B x={216} y={108}><Tx size={40} color="#5B5470">{d}</Tx></B></CardP>}</React.Fragment>; })}
        <Arr x1={530} y1={910} x2={530} y2={980} p={ease(sub(4, 1), 12, 22)} w={13} />
        <DotAt who="alfred" x={230} y={1100} w={190} f={f} anim={slap(real, 6, -4)} />
        {sub(4, 1) >= 0 && <TagP x={654} y={1090} size={56} bg={S.lilac} anim={slap(sub(4, 1), 18, 1.5)}>拿着结果，再挑毛病</TagP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ code
const PY = ['prices = {}', 'for h in hotels:', '    prices[h] = ask(h)', 'print(min(prices, key=prices.get))'];
export const Code: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const one = b[1];
  const paper = b[2];
  const walk = sub(0, 3);
  const n = walk < 0 ? 0 : Math.min(4, 1 + Math.floor(walk / 15));
  const chat = (rows: [string, string][], g: number, h: number) => <CardP x={530} y={640} w={430} h={h} r={30} bg="#fff" anim={slap(g, 2, 0.5, 1.1)}><B x={24} y={18}><Tx size={40}>对话</Tx></B>{rows.map(([t, c], i) => <B key={i} x={24} y={78 + i * 55} w={370} h={46} style={{background: c, border: `4px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', paddingLeft: 16}}><Tx size={32}>{t}</Tx></B>)}</CardP>;
  return (
    <Sheet id="code" foot={paper >= 0 ? '17 个模型有 12 个用代码成功率最高（含并列）；论文表 3' : '酒店的例子是我们配的'}>
      <Head f={paper >= 0 ? (sub(2, 4) >= 0 ? sub(2, 4) : paper) : one >= 0 ? (sub(1, 2) >= 0 ? sub(1, 2) : one) : walk >= 0 ? walk : f} size={84}>{paper >= 0 ? (sub(2, 4) >= 0 ? '做对更多，圈数更少' : '论文 CodeAct') : one >= 0 ? (sub(1, 2) >= 0 ? '一圈就够' : '写一段代码') : walk >= 0 ? '每查一家，就是一圈' : '必须绕，也能少绕'}</Head>
      {paper < 0 && <Routes cur={0} f={f} t={one >= 0 ? '写成代码' : '一家一家查'} />}
      {one < 0 && <>
        {['A', 'B', 'C', 'D'].map((t, i) => { const x = 206 + (i % 2) * 190; const y = 730 + Math.floor(i / 2) * 230; const g = f - 8 - i * 6; const on = i < n; return <React.Fragment key={t}><Slot x={x - 80} y={y - 95} w={160} h={190} r={26} f={f} gone={g} />{g >= 0 && <Pin x={x} y={y} anim={slap(g, 0, i % 2 ? 2 : -2)}><HotelI w={150} t={t} c={on ? S.lemon : S.sky} /></Pin>}{on && <Pin x={x + 62} y={y - 78} r={40} anim={slap(walk, i * 15, 0)}><div style={{width: 66, height: 66, borderRadius: 40, background: S.tomato, border: `5px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mo size={40} color="#fff">{i + 1}</Mo></div></Pin>}</React.Fragment>; })}
        {chat([['四家酒店，比比价', S.mint] as [string, string], ...Array.from({length: n}, (_, i) => [[`问 ${'ABCD'[i]} 多少钱`, S.peach], ['一整张价目表', RES]] as [string, string][]).flat()], f, 590)}
        {n > 0 && <TagP x={300} y={1150} size={56} bg={S.tomato} color="#fff" anim={slap(walk, 0, -2)}>转了 {n} 圈</TagP>}
      </>}
      {one >= 0 && paper < 0 && <>
        <CallP x={100} y={566} w={860} h={284} size={37} lines={PY} hot={['for h in hotels:']} hot2={['min(prices, key=prices.get)']} cut={Math.floor(clamp01(one / 30) * 96)} caret={one < 34} anim={slap(one, 0, -0.4, 1.12)} />
        <CardP x={100} y={870} w={500} h={350} r={32} bg="#EFEBF7" anim={slap(one, 8, -0.5, 1.1)}><B x={26} y={18}><Tx size={40}>程序里</Tx></B>
          {[0, 1, 2, 3].map((i) => sub(1, 1) >= i * 5 && <B key={i} x={32 + i * 112} y={92} w={98} h={128} style={{background: i === 1 && sub(1, 1) >= 30 ? S.yellow : '#fff', border: `5px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box', padding: '8px 10px'}}><Mo size={34}>{'ABCD'[i]}</Mo>{[0, 1, 2].map((k) => <div key={k} style={{height: 9, marginTop: 9, borderRadius: 4, background: RES}} />)}</B>)}
          {sub(1, 3) >= 0 && <B x={32} y={254}><Tx size={40} color={DEEP}>四张价目表，留在这儿</Tx></B>}</CardP>
        <CardP x={632} y={870} w={328} h={350} r={32} bg="#fff" anim={slap(one, 12, 0.6, 1.1)}><B x={26} y={18}><Tx size={40}>对话</Tx></B>
          <B x={24} y={88} w={268} h={58} style={{background: S.peach, border: `4px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={34}>一段代码</Tx></B>
          {sub(1, 4) >= 0 ? <B x={24} y={164} w={268} h={72} style={{...slap(sub(1, 4), 0, 0, 1.2), background: S.yellow, border: `4px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={38}>B 最便宜</Tx></B> : <B x={24} y={164} w={268} h={72} style={{border: `4px dashed ${S.greyDk}`, borderRadius: 12, boxSizing: 'border-box'}} />}</CardP>
        {sub(1, 2) >= 0 && <TagP x={800} y={1178} size={48} bg={S.mint} anim={slap(sub(1, 2), 0, -3)}>转了 1 圈</TagP>}
      </>}
      {paper >= 0 && <>
        <Pin x={210} y={560} anim={slap(paper, 0, -3)}><Robot w={150} f={f} /></Pin>
        <Pin x={630} y={556} r={28} anim={slap(paper, 4, 0.6)}><div style={{width: 620, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 28, padding: '18px 30px', boxSizing: 'border-box'}}><Tx size={48} style={{display: 'block'}}>82 道题</Tx><Tx size={38} color="#5B5470">{sub(2, 2) >= 0 ? '同一个 GPT-4 Turbo' : sub(2, 1) >= 0 ? '大多要连着用好几个工具' : '人工挑的'}</Tx></div></Pin>
        {sub(2, 3) < 0 && <>
          <CardP x={100} y={680} w={860} h={250} r={36} bg="#fff" anim={slap(paper, 8, -0.3, 1.1)}>{Array.from({length: 82}, (_, i) => <B key={i} x={32 + (i % 21) * 37.4} y={36 + Math.floor(i / 21) * 42} w={30} h={34} style={{opacity: ease(paper, 10 + i * 0.45, 14 + i * 0.45), background: S.lemon, border: `4px solid ${S.ink}`, borderRadius: 8, boxSizing: 'border-box'}} />)}</CardP>
          <Slot x={100} y={966} w={860} h={250} r={36} f={paper - 6} gone={sub(2, 1)}><Hint y={96} size={46}>怎么做这些题？</Hint></Slot>
          {sub(2, 1) >= 0 && <CardP x={100} y={966} w={860} h={250} r={36} bg="#fff" anim={slap(sub(2, 1), 0, 0.3, 1.12)}><B x={34} y={20}><Tx size={42}>一道题，要接着用</Tx></B><B x={34} y={98} style={{display: 'flex', alignItems: 'center', gap: 20}}>{['工具 1', '工具 2', '工具 3'].map((t, i) => <React.Fragment key={t}><div style={{...slap(sub(2, 1), 8 + i * 9, 0, 1.2), width: 200, height: 104, background: C.turn, border: `6px solid ${S.ink}`, borderRadius: 24, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={48}>{t}</Tx></div>{i < 2 && <Go />}</React.Fragment>)}</B></CardP>}
        </>}
        {sub(2, 3) >= 0 && <CardP x={100} y={680} w={860} h={310} r={36} bg="#fff" anim={slap(sub(2, 3), 0, -0.3, 1.1)}><B x={34} y={20}><Tx size={42}>做对多少</Tx></B><B x={34} y={86}><Bars full={360} max={100} lw={250} rh={98} size={42} rows={[{t: '逐个调用', v: 53.7, g: sub(2, 3), c: RES}, {t: '写代码', v: 74.4, g: sub(2, 4), c: C.turn, hot: true}]} /></B></CardP>}
        {sub(2, 3) >= 0 && <CardP x={100} y={1014} w={860} h={216} r={36} bg="#fff" anim={slap(sub(2, 3), 4, 0.3, 1.1)}><B x={34} y={20}><Tx size={42}>平均几圈</Tx></B><B x={34} y={92} style={{display: 'flex', alignItems: 'center', gap: 34}}>{sub(2, 5) >= 0 ? <><Mo size={80} color="#5B5470">7.7</Mo><Go /><Mo size={104}>5.5</Mo><Tx size={46} color={DEEP}>少转约两圈</Tx></> : <Mo size={80} color={S.greyDk}>? → ?</Mo>}</B></CardP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ plan
const TODO: [string, React.FC<{w: number}>][] = [['查酒店', HotelI], ['问餐厅', ForkI], ['订大巴', BusI], ['排日程', DateI]];
export const Plan: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const paper = b[1];
  const now = b[2];
  const cont = sub(0, 2);
  const par = sub(2, 2);
  const out = sub(2, 3);
  const nx = sub(2, 5);
  const fire = sub(2, 4);
  return (
    <Sheet id="plan" foot={now >= 0 ? (par >= 0 ? '第 6 讲 PDF 第 54 页' : '例子是我们配的') : paper >= 0 ? '和 ReAct 比，gpt-3.5-turbo；论文表 2，PDF 第 49 页' : 'ReWOO；第 6 讲 PDF 第 47–48 页'}>
      <Head f={now >= 0 ? (par >= 0 ? par : now) : paper >= 0 ? (sub(1, 2) >= 0 ? sub(1, 2) : paper) : cont >= 0 ? cont : f} size={84}>{now >= 0 ? (par >= 0 ? '一圈里，同时发出去' : '计划赶不上变化') : paper >= 0 ? (sub(1, 2) >= 0 ? 'token 少用 64%' : '到底省多少？') : cont >= 0 ? '不用每次从头想' : '先把计划列完'}</Head>
      {par < 0 && <Routes cur={0} f={f} t="先列计划" />}
      {paper < 0 && <>
        <CardP x={100} y={572} w={414} h={650} r={36} bg="#fff" anim={slap(f, 4, -0.6, 1.12)}><B x={30} y={22}><Tx size={46}>计划</Tx></B>
          {TODO.map(([t, I], i) => <B key={t} x={28} y={100 + i * 106} style={{display: 'flex', alignItems: 'center', gap: 18, height: 96, opacity: ease(f, 10 + i * 7, 16 + i * 7)}}><div style={{width: 92, display: 'flex', justifyContent: 'center'}}><I w={74} /></div><Tx size={44}>{t}</Tx><TickI s={46} p={ease(sub(0, 1), 4 + i * 8, 12 + i * 8)} /></B>)}
          {sub(0, 1) >= 38 && <B x={28} y={548}><Pill size={40} bg={S.yellow}>查完了，一起看</Pill></B>}</CardP>
        <CardP x={546} y={572} w={414} h={650} r={36} bg="#EFEBF7" anim={slap(cont, 0, 0.6, 1.12)}><B x={30} y={22}><Tx size={46}>边想边查</Tx></B>
          {([['新查的', S.tomato], ['前面带来的', RES]] as const).map(([t, c], i) => <B key={t} x={32} y={92 + i * 48} style={{display: 'flex', alignItems: 'center', gap: 12, opacity: ease(cont, 10, 16)}}><div style={{width: 34, height: 34, background: c, border: `4px solid ${S.ink}`, borderRadius: 9, boxSizing: 'border-box'}} /><Tx size={32}>{t}</Tx></B>)}
          {[1, 2, 3, 4].map((n, i) => <B key={n} x={34 + i * 90} y={540 - n * 100} w={72} style={{opacity: i ? ease(sub(0, 3), i * 7 - 5, i * 7 + 1) : ease(cont, 10, 16)}}>{Array.from({length: n}, (_, k) => <div key={k} style={{height: 88, marginBottom: 12, background: k === 0 ? S.tomato : RES, border: `4px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} />)}</B>)}
          <B x={30} y={560}><Tx size={36} color={DEEP}>{sub(0, 3) >= 0 ? '越往后，带的越多' : ''}</Tx></B></CardP>
        <Slot x={546} y={572} w={414} h={650} r={36} f={f} gone={cont}><Hint y={290} size={44}>不这么做呢？</Hint></Slot>
      </>}
      {paper >= 0 && now < 0 && <>
        <Pin x={220} y={680} anim={slap(paper, 0, -3)}><Robot w={180} f={f} /></Pin><Pin x={630} y={670} r={28} anim={slap(paper, 4, 0.6)}><div style={{width: 600, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 28, padding: '22px 30px', boxSizing: 'border-box'}}><Tx size={52} style={{display: 'block'}}>论文 ReWOO</Tx><Tx size={42} color="#5B5470">六套题，取平均</Tx></div></Pin>
        <CardP x={100} y={810} w={860} h={290} r={36} bg="#fff" anim={slap(paper, 8, -0.3, 1.1)}><B x={34} y={20}><Tx size={42}>用掉的 token</Tx></B><B x={440} y={28}><Tx size={32} color="#5B5470">把“边想边查”算作 100</Tx></B><B x={34} y={82}><Bars full={380} max={100} lw={250} rh={94} size={42} rows={[{t: '边想边查', v: 100, g: sub(1, 1), c: RES, s: '100'}, {t: '先列计划', v: 36, g: sub(1, 2), c: C.turn, s: '36', hot: true}]} /></B></CardP>
        {sub(1, 3) >= 0 ? <PillP x={530} y={1172} size={50} bg={S.mint} anim={slap(sub(1, 3), 0, -0.8)}>六套题，答对的都没变少</PillP> : <Slot x={200} y={1128} w={660} h={88} r={34} f={paper} gone={-1}><Hint y={20} size={40}>答对的呢？</Hint></Slot>}
      </>}
      {now >= 0 && par < 0 && <CardP x={100} y={572} w={860} h={650} r={36} bg="#fff" anim={slap(now, 0, -0.4, 1.1)}><B x={36} y={22}><Tx size={50}>计划</Tx></B>
        {TODO.map(([t, I], i) => { const bad = i === 0 ? sub(2, 0) - 40 : sub(2, 1) - i * 6; return <B key={t} x={36} y={108 + i * 130} w={776} h={114} style={{display: 'flex', alignItems: 'center', gap: 30, background: bad >= 0 ? (i === 0 ? '#FFD9D4' : '#ECE8F4') : '#fff', border: `5px solid ${S.ink}`, borderRadius: 24, boxSizing: 'border-box', padding: '0 28px'}}><div style={{width: 100, display: 'flex', justifyContent: 'center', opacity: i && bad >= 0 ? 0.35 : 1}}><I w={80} /></div><Tx size={50} color={i && bad >= 0 ? S.greyDk : S.ink}>{t}</Tx><div style={{flex: 1}} />{bad >= 0 && (i === 0 ? <Tx size={48} color={DEEP}>满了！</Tx> : <CrossI s={54} p={ease(bad, 0, 10)} />)}</B>; })}</CardP>}
      {par >= 0 && <>
        <ClawdAt x={530} y={580} s={220} anim={slap(par, 0, -2)} pose={{eyes: 'open'}} />
        {([HotelI, ForkI, BusI] as const).map((I, i) => { const x = 220 + i * 310; return <React.Fragment key={i}>
          <Arr x1={530 + (i - 1) * 90} y1={690} x2={x} y2={790} p={ease(fire, 0, 12)} w={11} />
          <Slot x={x - 125} y={806} w={250} h={210} r={30} f={par} gone={out - 6} />
          {out >= 6 && <CardP x={x - 125} y={806} w={250} h={210} bg={C.turn} anim={slap(out, 6, [-1.5, 0.5, 1.5][i], 1.2)}><B x={i === 2 ? 50 : 68} y={20}><I w={i === 2 ? 140 : 100} /></B><B x={0} y={144} w={238} style={{textAlign: 'center'}}><Tx size={38}>{['查酒店', '问餐厅', '订大巴'][i]}</Tx></B></CardP>}
          <Arr x1={x} y1={1028} x2={530 + (i - 1) * 110} y2={1112} p={ease(nx, 0, 10)} w={11} /></React.Fragment>; })}
        {nx >= 0 ? <TagP x={530} y={1172} size={52} bg={S.yellow} anim={slap(nx, 8, -1)}>看了结果，再定下一步</TagP> : <Slot x={230} y={1124} w={600} h={96} r={26} f={par} gone={-1}><Hint y={24} size={40}>下一步？</Hint></Slot>}
      </>}
    </Sheet>
  );
};
void COL; void WANT;
