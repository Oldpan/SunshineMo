// make 自己造、模型演 · check 第一关验题 · level 第二关挑难度
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Big, BinI, bob, Bubble, BugI, C, CardP, Code, count, CrossI, DEEP, ease, Film, Head, Hint, LineP, Mo, Name, Num, Pile, PillP, Pin, QI, Roads, Robot, S, Sheet, slap, Slot, Steps, TagP, TickI, Tries, Tx, useBeats, useSub, Win,
} from './kit';

const TEST = ['测试 1', '测试 2', '测试 3', '测试 4'];
// ------------------------------------------------------------------ make
export const Make: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, many, act] = b;
  const h = act >= 0 ? (sub(2, 3) >= 0 ? sub(2, 3) : act) : many >= 0 ? (sub(1, 1) >= 0 ? sub(1, 1) : many) : sub(0, 4) >= 0 ? sub(0, 4) : sub(0, 2) >= 0 ? sub(0, 2) : f;
  const broke = sub(0, 2); const fail = sub(0, 3);
  return (
    <Sheet id="make" foot={act >= 0 ? '第 11 讲 PDF 第 53、75 页；对话是示意' : many >= 0 ? '论文 SWE-smith；第 11 讲 PDF 第 48–49 页' : '论文 SWE-smith；第 11 讲 PDF 第 48 页；题目描述由模型来写'}>
      <Head f={h} size={84}>{act >= 0 ? (sub(2, 3) >= 0 ? '错的，也会学去' : '第四条：让模型演') : many >= 0 ? (sub(1, 1) >= 0 ? '人只花 20 来小时' : '这么造了五万道') : sub(0, 4) >= 0 ? '一道新题，有了' : broke >= 0 ? '故意弄坏一处' : '第三条：自己造'}</Head>
      <Roads cur={act >= 0 ? 3 : 2} f={f} />
      {many < 0 && <>
        <Pin x={345} y={810} r={26} anim={slap(f, 2, -0.4, 1.08)}><Win w={490} h={450} bar={S.sky} title={sub(0, 1) >= 0 ? '好好的项目' : ''} ts={36}><div style={{padding: '40px 34px'}}><Code w={410} n={7} bad={broke >= 0 ? 3 : -1} fix={sub(0, 4) >= 0} h={24} /></div></Win></Pin>
        {broke >= 0 && sub(0, 4) < 0 && <Pin x={520} y={800 + bob(f, 5, 30)} anim={slap(broke, 0, 8, 1.4)}><BugI w={130} /></Pin>}
        <Pin x={785} y={810} r={30} anim={slap(f, 5, 0.4, 1.08)}><div style={{width: 350, height: 450, boxSizing: 'border-box', background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 30, padding: '24px 28px'}}><Tx size={42} color={C.sub}>原有的测试</Tx>{TEST.map((t, i) => { const bad = fail >= 0 && i > 1 && sub(0, 4) < 0; const g = bad ? fail - (i - 2) * 6 : 9; return <div key={t} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 84}}><Tx size={46}>{t}</Tx>{sub(0, 1) >= 0 || broke >= 0 ? bad && g >= 0 ? <div style={slap(g, 0, 0, 1.5)}><CrossI s={56} /></div> : <TickI s={56} /> : <Tx size={46} color={S.greyDk}>？</Tx>}</div>; })}</div></Pin>
        <Slot x={100} y={1070} w={420} h={158} r={34} f={f - 6} gone={sub(0, 4)}><Hint y={46} size={46}>能当题吗？</Hint></Slot>
        <LineP x={100} y={1070} w={420} h={158} g={sub(0, 4)} rot={-0.8} bg={C.q} size={50} icon={<QI w={90} c="#fff" />}>修好它</LineP>
        <Slot x={540} y={1070} w={420} h={158} r={34} f={f - 8} gone={sub(0, 5)}><Hint y={46} size={46}>谁来判分？</Hint></Slot>
        <LineP x={540} y={1070} w={420} h={158} g={sub(0, 5)} rot={0.8} bg={C.upBg} size={46} icon={<TickI s={74} />}>就用原测试</LineP>
      </>}
      {many >= 0 && act < 0 && <>
        <Pin x={300} y={850} anim={slap(many, 0, -2)}><Pile w={250} n={6} /></Pin>
        <CardP x={520} y={590} w={440} h={300} r={36} bg={C.q} anim={slap(many, 4, 1, 1.15)}><B x={34} y={28}><Tx size={46} color={C.sub}>造出来的题</Tx></B><B x={34} y={110}><Big n={Number(count(many - 4, 24, 50137)).toLocaleString('en-US')} size={106} /></B><B x={34} y={226}><Tx size={36} color={C.sub}>拿 128 个项目弄坏的</Tx></B></CardP>
        <Slot x={520} y={920} w={440} h={308} r={36} f={many - 4} gone={sub(1, 1)}><Hint y={114} size={46}>费多少人工？</Hint></Slot>
        {sub(1, 1) >= 0 && <CardP x={520} y={920} w={440} h={308} r={36} bg="#fff" anim={slap(sub(1, 1), 0, -1, 1.15)}><B x={34} y={28}><Tx size={46} color={C.sub}>人花的时间</Tx></B><B x={34} y={110}><Big n="≈20" u="小时" size={106} /></B><B x={34} y={232}><Tx size={36} color={C.sub}>另花 1,360 美元造题</Tx></B></CardP>}
      </>}
      {act >= 0 && <>
        <Pin x={530} y={765} anim={slap(act, 0, 0)}><Robot w={196} f={f} mood="busy" /></Pin><Name x={530} y={893} size={36} anim={slap(act, 3, 0)}>正在练的 Agent</Name>
        {([['演顾客', C.down, 200, '我要退货', -2], ['演网站', S.sky, 860, '下单成功', 2]] as const).map(([t, c, x, say, r], i) => { const g = sub(2, 1) - i * 14; return <React.Fragment key={t}><Slot x={x - 100} y={600} w={200} h={300} r={34} f={act - 3} gone={g}><Hint y={100} size={42}>谁？</Hint></Slot>{g >= 0 && <><Pin x={x} y={765} anim={slap(g, 0, r)}><Robot w={180} f={f + i * 20} c={S.yellow} /></Pin><Name x={x} y={884} size={42} bg={c} anim={slap(g, 3, r)}>{t}</Name></>}{g >= 0 && sub(2, 2) < 0 && <Pin x={i ? 770 : 290} y={612} anim={slap(g, 8, r)}><Bubble size={40} tail={i ? 'br' : 'bl'}>{say}</Bubble></Pin>}</React.Fragment>; })}
        {sub(2, 2) >= 0 && <><Arr x1={318} y1={750} x2={410} y2={750} p={ease(sub(2, 2), 0, 7)} w={12} color={S.tomato} /><Arr x1={742} y1={790} x2={650} y2={790} p={ease(sub(2, 2), 4, 11)} w={12} color={S.tomato} /></>}
        <Slot x={100} y={938} w={860} h={134} r={34} f={act - 5} gone={sub(2, 2)}><Hint y={36} size={48}>能练几遍？</Hint></Slot>
        <LineP y={938} h={134} g={sub(2, 2)} rot={-0.4} bg={C.upBg} size={56} right={<div style={{display: 'flex', alignItems: 'baseline', gap: 10}}><Mo size={64}>{count(sub(2, 2), 60, 9999)}+</Mo><Tx size={44}>遍</Tx></div>}>随便练</LineP>
        <Slot x={100} y={1090} w={860} h={140} r={34} f={act - 7} gone={sub(2, 3)}><Hint y={36} size={48}>演错了呢？</Hint></Slot>
        <LineP y={1090} h={140} g={sub(2, 3)} rot={0.4} bg={C.downBg} size={52} icon={<CrossI s={70} />}>演错了：“退货不用订单号”</LineP>
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ check
const BAD3 = [['判分不准的', '会把它教歪', C.down], ['太难、太简单的', '学不到东西', S.peach], ['来回重复的', '多了也白搭', S.lilac]] as const;
export const Check: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, kinds, gate, six, loose] = b;
  const h = loose >= 0 ? (sub(4, 2) >= 0 ? sub(4, 2) : loose) : six >= 0 ? (sub(3, 3) >= 0 ? sub(3, 3) : six) : gate >= 0 ? gate : kinds >= 0 ? kinds : sub(0, 1) >= 0 ? sub(0, 1) : f;
  const drop = sub(3, 3);
  return (
    <Sheet id="check" foot={loose >= 0 ? '第 12 讲 PDF 第 15、21 页；宽松的那条是讲义的例子' : six >= 0 ? '论文 CodeMidas；第 12 讲 PDF 第 22 页；倒下的那遍是示意' : gate >= 0 ? '第 12 讲 PDF 第 14、22 页' : kinds >= 0 ? '第 12 讲 PDF 第 10 页' : '论文 LEGO-RL；第 12 讲 PDF 第 28–29 页'}>
      <Head f={h} size={84}>{loose >= 0 ? (sub(4, 2) >= 0 ? '开头那题坏在这儿' : '判分也别太死') : six >= 0 ? (drop >= 0 ? '有一遍不对，就扔' : '再防一手碰巧') : gate >= 0 ? '第一关：验题' : kinds >= 0 ? '该扔的有三种' : sub(0, 1) >= 0 ? '一个团队的题库' : '难的是留哪些'}</Head>
      {gate >= 0 && <Steps cur={0} f={gate} />}
      {kinds < 0 && <>
        <Slot x={100} y={490} w={860} h={250} r={40} f={f} gone={sub(0, 1)}><Hint y={92} size={50}>手里有多少？</Hint></Slot>
        {sub(0, 1) < 0 && <Pin x={530} y={868} anim={slap(f, 3, -2)}><Pile w={150} n={4} /></Pin>}
        {sub(0, 1) >= 0 && <CardP x={100} y={490} w={860} h={250} r={40} bg={C.q} anim={slap(sub(0, 1), 0, -0.4, 1.12)}><B x={40} y={30}><Tx size={48} color={C.sub}>候选的题</Tx></B><B x={40} y={98}><Big n={Number(count(sub(0, 1), 20, 36884)).toLocaleString('en-US')} u="道" size={116} /></B><B x={630} y={24}><Pile w={140} n={4} c="#fff" /></B></CardP>}
        {sub(0, 1) >= 0 && <Pin x={530} y={872} anim={slap(sub(0, 1), 6, 0, 1.1)}><svg width={760} height={220} viewBox="0 0 760 220" style={{display: 'block'}}><path d="M10 8H750L470 212H290Z" fill="#fff" stroke={S.ink} strokeWidth={8} strokeLinejoin="round" />{Array.from({length: 14}, (_, i) => { const t = ((f * 0.02 + i / 14) % 1); return <rect key={i} x={380 + (i % 7 - 3) * 92 * (1 - t * 0.74) - 14} y={16 + t * 160} width={28} height={34} rx={5} fill={S.lemon} stroke={S.ink} strokeWidth={4} opacity={i % 7 === 3 || t < 0.55 ? 1 : 0} />; })}</svg></Pin>}
        <Slot x={300} y={1000} w={460} h={228} r={40} f={f - 4} gone={sub(0, 2)}><Hint y={80} size={50}>最后留下几道？</Hint></Slot>
        {sub(0, 2) >= 0 && <CardP x={300} y={1000} w={460} h={228} r={40} bg={C.up} anim={slap(sub(0, 2), 0, 1, 1.3)}><B x={0} y={18} w={448} style={{textAlign: 'center'}}><Tx size={44}>留下</Tx></B><B x={0} y={80} w={448} style={{textAlign: 'center'}}><Big n="2,699" u="道" size={104} /></B></CardP>}
        {sub(0, 2) >= 0 && <Pin x={870} y={1110} anim={slap(sub(0, 2), 10, 4)}><BinI w={140} /></Pin>}
      </>}
      {kinds >= 0 && gate < 0 && BAD3.map(([t, u, c], i) => { const g = sub(1, i + 1); const y = 490 + i * 250; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={230} r={40} f={kinds - i * 3} gone={g}><Hint y={82} size={52}>第 {['一', '二', '三'][i]} 种</Hint></Slot>{g >= 0 && <CardP x={100} y={y} w={860} h={230} r={40} bg={c} anim={slap(g, 0, i % 2 ? 0.5 : -0.5, 1.12)}><B x={36} y={26} w={210} h={166} style={{background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8}}>{i === 0 ? <><TickI s={60} /><Tx size={50}>？</Tx><CrossI s={54} /></> : i === 1 ? <div style={{display: 'flex', flexDirection: 'column', gap: 14}}><Tries r={[1, 1, 1]} g={99} s={48} /><Tries r={[0, 0, 0]} g={99} s={48} /></div> : [0, 1, 2].map((k) => <div key={k} style={{marginLeft: k ? -36 : 0}}><QI w={82} /></div>)}</B><B x={282} y={28}><Tx size={62}>{t}</Tx></B><B x={282} y={122}><div style={slap(g, 16, 0, 1.12)}><Tx size={52} color="#4A2030">{u}</Tx></div></B></CardP>}</React.Fragment>; })}
      {gate >= 0 && six < 0 && <>
        {([['没修过的代码', 1, 2, '不及格', false], ['标准答案', 3, 4, '及格', true]] as const).map(([t, a, z, r, ok], i) => { const g = sub(2, a); const q = sub(2, z); const y = 580 + i * 332; return <React.Fragment key={t}>
          <Slot x={100} y={y} w={860} h={312} r={40} f={gate - i * 3} gone={g}><Hint y={120} size={50}>{i ? '再拿什么考？' : '先拿什么考？'}</Hint></Slot>
          {g >= 0 && <CardP x={100} y={y} w={860} h={312} r={40} bg="#fff" anim={slap(g, 0, i ? 0.4 : -0.4, 1.1)}><B x={36} y={30}><Win w={300} h={240} bar={ok ? C.up : C.down} title={t} ts={29}><div style={{padding: '26px 26px'}}><Code w={240} n={3} bad={1} fix={ok} h={22} /></div></Win></B><B x={366} y={120}><svg width={80} height={60} viewBox="0 0 80 60"><path d="M8 30H66M48 10L68 30L48 50" fill="none" stroke={S.ink} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></svg></B>
            <B x={476} y={40} w={336} h={220} style={{border: `6px ${q >= 0 ? 'solid' : 'dashed'} ${q >= 0 ? S.ink : S.greyDk}`, borderRadius: 34, boxSizing: 'border-box', background: q >= 0 ? (ok ? C.upBg : C.downBg) : 'transparent', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>{q >= 0 ? <div style={{...slap(q, 0, 0, 1.25), textAlign: 'center'}}><Tx size={40} color={C.sub}>必须</Tx><Tx size={84} color={ok ? '#1C6B43' : DEEP}>{r}</Tx></div> : <Tx size={48} color={S.greyDk}>该得什么？</Tx>}</B></CardP>}
        </React.Fragment>; })}
      </>}
      {six >= 0 && loose < 0 && <>
        {([['没修过的代码', 2, false, 100, 330, 1], ['标准答案', 4, true, 450, 510, 2]] as const).map(([t, n, ok, x, w, c], i) => { const g = sub(3, c); return <React.Fragment key={t}>
          <CardP x={x} y={580} w={w} h={450} r={36} bg="#fff" anim={slap(six, i * 3, 0, 1.06)}><B x={0} y={18} w={w - 12} style={{textAlign: 'center'}}><Tx size={42} color={C.sub}>{t}</Tx></B>{Array.from({length: n}, (_, k) => { const q = g - 3 - k * 8; const flip = ok && k === 2 && drop >= 0; const good = ok && !flip; const bx = n === 2 ? 84 : 32 + (k % 2) * 226; const by = n === 2 ? 88 + k * 174 : 88 + Math.floor(k / 2) * 174; return <B key={k} x={bx} y={by} w={n === 2 ? 150 : 208} h={158} style={{border: `6px ${q >= 0 ? 'solid' : 'dashed'} ${q >= 0 ? S.ink : S.greyDk}`, background: q >= 0 ? (good ? C.upBg : flip ? C.down : C.downBg) : 'transparent', borderRadius: 26, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{q >= 0 ? <div style={{...slap(flip ? drop : q, 0, 0, 1.4), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4}}><Tx size={n === 2 ? 40 : 48}>{good ? '及格' : '不及格'}</Tx>{flip ? <div style={{width: 58, height: 58, borderRadius: 29, background: '#fff', border: `4px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><CrossI s={34} /></div> : <TickI s={48} />}</div> : <Tx size={40} color={S.greyDk}>第 {k + 1} 遍</Tx>}</B>; })}</CardP></React.Fragment>; })}
        <Slot x={100} y={1060} w={860} h={168} r={36} f={six - 5} gone={drop}><Hint y={50} size={48}>留，还是扔？</Hint></Slot>
        <LineP y={1060} h={168} g={drop} rot={-0.5} bg={C.downBg} size={60} icon={<BinI w={96} />}>六遍里有一遍不对：扔</LineP>
      </>}
      {loose >= 0 && <>
        <CardP x={100} y={580} w={860} h={310} r={36} bg={C.downBg} anim={slap(loose, 0, -0.4, 1.08)}><B x={34} y={24}><Tx size={52}>太死：警告要一字不差</Tx></B><B x={34} y={112} w={780} h={92} style={{background: S.ink, borderRadius: 20, display: 'flex', alignItems: 'center', paddingLeft: 26, boxSizing: 'border-box'}}><Mo size={38} color={S.yellow}>'copy' param is unused and has…</Mo></B><B x={34} y={224}><Tx size={42} color={DEEP}>题目没提过这句话</Tx></B></CardP>
        <Slot x={100} y={918} w={860} h={310} r={36} f={loose - 4} gone={sub(4, 1)}><Hint y={116} size={50}>那该怎么判？</Hint></Slot>
        {sub(4, 1) >= 0 && <CardP x={100} y={918} w={860} h={310} r={36} bg={C.upBg} anim={slap(sub(4, 1), 0, 0.4, 1.1)}><B x={34} y={24}><Tx size={52}>合适：报了错，就算对</Tx></B><B x={34} y={112} w={780} h={92} style={{background: S.ink, borderRadius: 20, display: 'flex', alignItems: 'center', paddingLeft: 26, boxSizing: 'border-box'}}><Mo size={38} color="#8CF0BE">pytest.raises(ValueError)</Mo></B><B x={34} y={224}><Tx size={42} color="#1C6B43">怎么措辞，题目没要求，就不查</Tx></B></CardP>}
        {sub(4, 2) >= 0 && <TagP x={842} y={606} size={46} bg={S.yellow} anim={slap(sub(4, 2), 0, 4)}>开头那题</TagP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ level
const ROWS = [['四遍全对', [1, 1, 1, 1], '太简单', 2], ['四遍全错', [0, 0, 0, 0], '太难', 3], ['有对有错', [1, 0, 0, 1], '刚刚好', 4]] as const;
export const Level: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, why, left, fresh] = b;
  const same = sub(1, 4);
  const h = fresh >= 0 ? (sub(3, 2) >= 0 ? sub(3, 2) : fresh) : left >= 0 ? (sub(2, 3) >= 0 ? sub(2, 3) : sub(2, 1) >= 0 ? sub(2, 1) : left) : why >= 0 ? (same >= 0 ? same : why) : f;
  const up = sub(3, 1);
  return (
    <Sheet id="level" foot={fresh >= 0 ? '第 12 讲 PDF 第 26、31、33 页；出新题的办法来自论文 WebRL' : left >= 0 ? '论文 LEGO-RL；第 12 讲 PDF 第 28–30 页' : why >= 0 ? '第 12 讲 PDF 第 25 页；说的是强化学习；分数是示意' : '论文 LEGO-RL；第 12 讲 PDF 第 29 页'}>
      <Head f={h} size={84}>{fresh >= 0 ? (sub(3, 2) >= 0 ? '题库也得跟着换' : '它会越练越强') : left >= 0 ? (sub(2, 3) >= 0 ? '没挑的，没涨' : sub(2, 1) >= 0 ? '没挑过的，什么样？' : '两关走完，剩这些') : why >= 0 ? (same >= 0 ? '都一样，就没法学' : '为什么这么挑？') : '第二关：挑难度'}</Head>
      <Steps cur={1} f={f} />
      {why < 0 && ROWS.map(([t, r, u, c], i) => { const g = sub(0, c); const keep = i === 2; return <React.Fragment key={t}><CardP x={100} y={580 + i * 220} w={860} h={200} r={38} bg={g >= 0 ? (keep ? C.up : '#E9E4F2') : '#fff'} anim={g >= 0 ? slap(g, 0, i % 2 ? 0.4 : -0.4, 1.08) : slap(f, 2 + i * 3, 0, 1.08)}><B x={34} y={52}><Tries r={[...r]} g={g >= 0 ? g : -1} s={86} step={4} /></B>
          {g >= 0 ? <B x={490} y={24}><div style={slap(g, 14, 0, 1.12)}><Tx size={54}>{t}</Tx><div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 6}}><Tx size={44} color={keep ? '#0F5A36' : C.sub}>{u}</Tx><div style={{background: keep ? S.yellow : S.tomato, border: `5px solid ${S.ink}`, borderRadius: 22, padding: '0 20px'}}><Tx size={46} color={keep ? S.ink : '#fff'}>{keep ? '留' : '扔'}</Tx></div></div></div></B> : <B x={500} y={62}><Tx size={46} color={S.greyDk}>{sub(0, 1) >= 0 ? '做四遍看看' : '第 ' + (i + 1) + ' 道题'}</Tx></B>}</CardP></React.Fragment>; })}
      {why >= 0 && left < 0 && <>
        <Slot x={100} y={580} w={860} h={300} r={36} f={why} gone={sub(1, 2)}><Hint y={112} size={50}>它是怎么学的？</Hint></Slot>
        {sub(1, 2) >= 0 && <CardP x={100} y={580} w={860} h={300} r={36} bg="#fff" anim={slap(sub(1, 2), 0, -0.3, 1.08)}><B x={32} y={20}><Tx size={42} color={C.sub}>同一道题，四种做法</Tx></B>{([1, 0, 0, 1] as const).map((v, i) => { const g = sub(1, 3); return <B key={i} x={32 + i * 200} y={92} w={184} h={170} style={{border: `5px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', background: g >= 0 ? (v ? C.up : C.downBg) : '#F3EFFA', textAlign: 'center'}}><Tx size={38} style={{marginTop: 14}}>做法 {'甲乙丙丁'[i]}</Tx>{g >= 0 ? <div style={slap(g, i * 4, 0, 1.3)}><Tx size={62}>{v} 分</Tx></div> : <Tx size={56} color={S.greyDk}>？</Tx>}</B>; })}</CardP>}
        {sub(1, 3) >= 0 && same < 0 && <PillP x={530} y={892} size={46} bg={S.yellow} anim={slap(sub(1, 3), 18, -1)}>多学甲和丁那样做</PillP>}
        <Slot x={100} y={930} w={860} h={298} r={36} f={why - 4} gone={same}><Hint y={112} size={50}>要是得分全一样？</Hint></Slot>
        {same >= 0 && <CardP x={100} y={930} w={860} h={298} r={36} bg="#E9E4F2" anim={slap(same, 0, 0.3, 1.08)}>{[0, 1, 2, 3].map((i) => <B key={i} x={32 + i * 200} y={28} w={184} h={130} style={{border: `5px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={slap(same, i * 3, 0, 1.3)}><Tx size={62}>1 分</Tx></div></B>)}{sub(1, 5) >= 0 ? <B x={0} y={178} w={848} style={{textAlign: 'center'}}><div style={slap(sub(1, 5), 0, 0, 1.12)}><Tx size={56} color={DEEP}>{sub(1, 6) >= 0 ? '比不出好坏，没东西可学' : '哪种做法好？比不出'}</Tx></div></B> : <B x={0} y={186} w={848} style={{textAlign: 'center'}}><Tx size={48} color={S.greyDk}>哪种做法好？</Tx></B>}</CardP>}
      </>}
      {left >= 0 && fresh < 0 && <>
        <CardP x={100} y={580} w={860} h={250} r={36} bg="#fff" anim={slap(left, 0, 0, 1.06)}>{([['候选', 36884, '#D9D4E3', 0], ['验过', 21681, C.q, 7], ['挑过难度', 2699, C.up, 14]] as const).map(([t, v, c, d], i) => { const g = left - d; return <B key={t} x={30} y={20 + i * 70} w={790} h={62} style={{display: 'flex', alignItems: 'center'}}><Tx size={40} style={{width: 184, flex: 'none'}}>{t}</Tx><div style={{width: Math.max(10, (420 * v / 36884) * ease(g, 0, 14)), height: 44, background: c, border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} /><Mo size={46} style={{marginLeft: 16}}>{g >= 0 ? v.toLocaleString('en-US') : ''}</Mo></B>; })}</CardP>
        <Slot x={100} y={852} w={860} h={210} r={36} f={left - 4} gone={sub(2, 1)}><Hint y={72} size={48}>没挑难度的题里</Hint></Slot>
        {sub(2, 1) >= 0 && <CardP x={100} y={852} w={860} h={210} r={36} bg="#fff" anim={slap(sub(2, 1), 0, -0.3, 1.08)}><B x={30} y={16}><Tx size={40} color={C.sub}>没挑难度的题里</Tx></B>{sub(2, 2) >= 0 && <B x={420} y={22}><div style={{...slap(sub(2, 2), 12, 0, 1.1), display: 'flex', alignItems: 'center', gap: 12}}><div style={{width: 34, height: 34, borderRadius: 9, border: `4px solid ${S.ink}`, boxSizing: 'border-box', background: C.up}} /><Tx size={34}>有对有错</Tx><div style={{width: 34, height: 34, borderRadius: 9, border: `4px solid ${S.ink}`, boxSizing: 'border-box', background: '#D9D4E3', marginLeft: 18}} /><Tx size={34}>次次都对</Tx></div></B>}<B x={30} y={76} w={788} h={104} style={{display: 'flex', border: `6px solid ${S.ink}`, borderRadius: 24, overflow: 'hidden', boxSizing: 'border-box'}}>{([[72.7, C.down, '次次做错 72.7%'], [13.9, C.up, ''], [13.4, '#D9D4E3', '']] as const).map(([v, c, t], i) => <div key={i} style={{width: `${v}%`, background: sub(2, 2) >= 0 ? c : '#F3EFFA', borderRight: i < 2 ? `5px solid ${S.ink}` : undefined, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{sub(2, 2) >= 0 && t && <div style={slap(sub(2, 2), 0, 0, 1.15)}><Tx size={50}>{t}</Tx></div>}</div>)}</B></CardP>}
        
        <Slot x={100} y={1090} w={860} h={138} r={34} f={left - 6} gone={sub(2, 3)}><Hint y={38} size={48}>拿它们去练呢？</Hint></Slot>
        <LineP y={1090} h={138} g={sub(2, 3)} rot={0.4} bg={C.downBg} size={54} icon={<Robot w={104} f={f} mood="dizzy" />}>没挑过的：练完，成绩没涨</LineP>
      </>}
      {fresh >= 0 && <>
        <CardP x={100} y={580} w={860} h={290} r={38} bg="#fff" anim={slap(fresh, 0, -0.3, 1.08)}><B x={34} y={52}><Robot w={170} f={f} mood="ok" c={up >= 0 ? S.mint : C.bot} /></B><B x={240} y={30}><Tx size={44} color={C.sub}>同一道题，{up >= 0 ? '练强以后' : '刚开始'}</Tx></B><B x={240} y={120}><Tries r={up >= 0 ? [1, 1, 1, 1] : [1, 0, 0, 1]} g={up >= 0 ? up + 6 : fresh} s={104} step={3} /></B></CardP>
        {up >= 0 && <TagP x={810} y={866} size={46} bg={S.tomato} color="#fff" anim={slap(up, 16, 3)}>没得学了</TagP>}
        <Slot x={100} y={930} w={860} h={298} r={38} f={fresh - 4} gone={sub(3, 2)}><Hint y={112} size={50}>题库还能用吗？</Hint></Slot>
        {sub(3, 2) >= 0 && <CardP x={100} y={930} w={860} h={298} r={38} bg={C.q} anim={slap(sub(3, 2), 0, 0.3, 1.08)}><B x={34} y={20}><Tx size={42} color={C.sub}>换新题</Tx></B><B x={44} y={88}>{sub(3, 3) >= 0 ? <div style={{...slap(sub(3, 3), 0, -2, 1.25), textAlign: 'center'}}><QI w={122} mark="bad" /></div> : <div style={{width: 122, height: 146, border: `5px dashed ${S.greyDk}`, borderRadius: 18, boxSizing: 'border-box'}} />}</B><B x={26} y={238}>{sub(3, 3) >= 0 && <Tx size={34}>刚做错的</Tx>}</B><B x={214} y={130}><svg width={100} height={60} viewBox="0 0 100 60"><path d="M8 30H84M64 10L86 30L64 50" fill="none" stroke={sub(3, 4) >= 0 ? S.tomato : S.greyDk} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></svg></B>{[0, 1, 2].map((i) => { const g = sub(3, 4) - i * 7; return <B key={i} x={352 + i * 160} y={88}>{g >= 0 ? <div style={slap(g, 0, [-2, 1, 2][i], 1.25)}><QI w={122} c="#fff" /></div> : <div style={{width: 122, height: 146, border: `5px dashed ${S.greyDk}`, borderRadius: 18, boxSizing: 'border-box'}} />}</B>; })}{sub(3, 4) >= 0 && <B x={352} y={238}><Tx size={34}>差不多的新题</Tx></B>}</CardP>}
      </>}
    </Sheet>
  );
};
void Film; void Num;
