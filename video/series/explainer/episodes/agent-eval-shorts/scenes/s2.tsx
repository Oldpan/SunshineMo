// code 程序判：又快又死板 · judge 请人判，请模型判 · bias 看先后、爱看长的 · fix 四种治法，三种搭着用
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Answer, Arr, B, Big, bob, Bubble, C, CardP, Code, count, CrossI, DEEP, DocI, Dot1, ease, FolderI, Head, Hint, Judges, Lens, Line, LineP, Mid, Mo, Mono, Num, Paper, Person, Pin, Robot, S, Sheet, slap, Slot, Stack, TagP, TickI, Tx, useBeats, useSub, Win,
} from './kit';

const Bar: React.FC<{v: number; g: number; c: string; w: number; h?: number}> = ({v, g, c, w, h = 56}) => <div style={{width: w, height: h, boxSizing: 'border-box', border: `5px solid ${S.ink}`, borderRadius: 18, background: '#EFEBF7', overflow: 'hidden'}}><div style={{width: `${v * ease(g, 0, 16)}%`, height: '100%', background: c, borderRight: g > 2 ? `5px solid ${S.ink}` : undefined, boxSizing: 'border-box'}} /></div>;

// ------------------------------------------------------------------ code
const BAD8 = [7, 19, 24, 38, 51, 66, 72, 93]; // which 8 of the 100 is ours, the count is the paper's 7.8 %
export const CodeS: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, rigid, miss] = b;
  const h = miss >= 0 ? (sub(2, 4) >= 0 ? sub(2, 4) : miss) : rigid >= 0 ? (sub(1, 3) >= 0 ? sub(1, 3) : sub(1, 2) >= 0 ? sub(1, 2) : rigid) : sub(0, 1) >= 0 ? sub(0, 1) : f;
  return (
    <Sheet id="code" foot={miss >= 0 ? '论文 2503.15223，三个平均 7.8%；第 15 讲 PDF 第 8 页' : rigid >= 0 ? 'Anthropic 讲评测的文章；出题人说明：人工改正 8 道，去掉 1 道' : '第 15 讲 PDF 第 13、16 页'}>
      <Head dark f={h} size={84}>{miss >= 0 ? (sub(2, 4) >= 0 ? '约八份，其实是错的' : '它也会漏掉错的') : rigid >= 0 ? (sub(1, 3) >= 0 ? '改完这类毛病' : sub(1, 2) >= 0 ? '差了几位小数，判错' : '可它认死理') : sub(0, 1) >= 0 ? '第一种：写程序判' : '谁来判？有三种'}</Head>
      <Judges cur={rigid >= 0 || miss >= 0 || sub(0, 1) >= 0 ? 0 : -1} f={f} />
      {rigid < 0 && <>
        <Slot dark x={100} y={570} w={860} h={400} r={30} f={f - 2} gone={sub(0, 1)}><Hint dark y={164} size={50}>考完了，谁来打分？</Hint></Slot>
        {sub(0, 1) >= 0 && <Pin x={530} y={770} r={26} anim={slap(sub(0, 1), 0, 0, 1.08)}><Win w={860} h={400} bar={C.code} title="判分程序" ts={38}><div style={{position: 'absolute', left: 50, top: 100}}><Code w={440} n={6} h={24} /></div><div style={{position: 'absolute', left: 560, top: 120, display: 'flex', gap: 26}}><TickI s={110} p={ease(sub(0, 1), 10, 18)} /><CrossI s={110} p={ease(sub(0, 1), 16, 24)} /></div><Tx size={42} color={C.sub} style={{position: 'absolute', left: 560, top: 262}}>对，还是错</Tx></Win></Pin>}
        {(['快', '便宜', '每次都一样'] as const).map((t, i) => { const g = sub(0, 2) - i * 12; const x = [100, 312, 584][i], w = [188, 248, 376][i]; return <React.Fragment key={t}><Slot dark x={x} y={1010} w={w} h={200} r={36} f={f - 4 - i} gone={g} />{g >= 0 && <CardP x={x} y={1010} w={w} h={200} r={36} bg={C.upBg} anim={slap(g, 0, [-2, 1, -1][i], 1.2)}><Mid w={w} y={0} h={188}><Tx size={62}>{t}</Tx></Mid></CardP>}</React.Fragment>; })}
      </>}
      {rigid >= 0 && miss < 0 && <>
        <Slot dark x={100} y={570} w={860} h={150} r={34} f={rigid} gone={sub(1, 1)}><Hint dark y={44} size={48}>标准答案</Hint></Slot>
        <LineP y={570} h={150} g={sub(1, 1)} rot={-0.3} bg="#fff" size={46} right={<Mono size={74}>96.124991…</Mono>}>标准答案</LineP>
        <Slot dark x={100} y={746} w={860} h={150} r={34} f={rigid - 3} gone={sub(1, 2)}><Hint dark y={44} size={48}>它写的</Hint></Slot>
        <LineP y={746} h={150} g={sub(1, 2)} rot={0.3} bg={C.downBg} size={46} right={<div style={{display: 'flex', alignItems: 'center', gap: 30}}><Mono size={74}>96.12</Mono><CrossI s={96} p={ease(sub(1, 2), 8, 16)} /></div>}>它写的</LineP>
        <Slot dark x={100} y={940} w={860} h={290} r={38} f={rigid - 5} gone={sub(1, 3)}><Hint dark y={114} size={48}>都是它的错吗？</Hint></Slot>
        {sub(1, 3) >= 0 && <CardP x={100} y={940} w={860} h={290} r={38} bg="#fff" anim={slap(sub(1, 3), 0, -0.3, 1.08)}><B x={32} y={14}><Tx size={42} color={C.sub}>就是前面 42 变 78 的那套题</Tx></B>{([['改之前', 78, 0, '#B9C6DB'], ['改完', 95, 1, C.up]] as const).map(([t, v, i, c]) => { const g = sub(1, 4) - i * 16; return <B key={t} x={32} y={84 + i * 96} w={790} h={80} style={{display: 'flex', alignItems: 'center', gap: 20}}><Tx size={46} style={{width: 150}}>{t}</Tx><Bar v={v} g={g} c={c} w={420} />{g >= 0 && <Big n={v} u="分" size={72} />}</B>; })}</CardP>}
      </>}
      {miss >= 0 && <>
        <Slot dark x={100} y={570} w={860} h={140} r={34} f={miss} gone={sub(2, 1)}><Hint dark y={40} size={48}>谁交的？</Hint></Slot>
        <LineP y={570} h={140} g={sub(2, 1)} rot={-0.3} bg="#fff" size={54} right={<div style={{display: 'flex', gap: 14}}>{[0, 1, 2].map((i) => <Robot key={i} w={78} f={f + i * 20} c={[C.a, C.b, C.up][i]} />)}</div>}>三个 Agent 交的代码</LineP>
        <Slot dark x={100} y={736} w={540} h={494} r={36} f={miss - 3} gone={sub(2, 2)}><Hint dark y={214} size={48}>判通过的代码</Hint></Slot>
        {sub(2, 2) >= 0 && <CardP x={100} y={736} w={540} h={494} r={36} bg="#fff" anim={slap(sub(2, 2), 0, 0, 1.06)}><div style={{position: 'absolute', left: 24, top: 18, display: 'grid', gridTemplateColumns: 'repeat(10, 40px)', gap: '5px 9px'}}>{Array.from({length: 100}, (_, i) => { const k = BAD8.indexOf(i); const bad = k >= 0 && sub(2, 4) - k * 3 >= 0; return <Dot1 key={i} v={bad ? 0 : 1} s={40} g={sub(2, 2) - 2 - Math.floor(i / 10)} dim={!bad && sub(2, 4) >= 24} />; })}</div></CardP>}
        {([['判通过的', 2, '100 份', C.up], ['测试全跑一遍', 3, '再查一次', S.sky], ['其实是错的', 4, '约 8 份', C.down]] as const).map(([t, c, u, bg], i) => { const g = sub(2, c); const y = 736 + i * 168; return <React.Fragment key={t}><Slot dark x={666} y={y} w={294} h={158} r={32} f={miss - 4 - i} gone={g} />{g >= 0 && <CardP x={666} y={y} w={294} h={158} r={32} bg={bg} anim={slap(g, 0, [1, -1, 1][i], 1.16)}><Mid w={294} y={10}><Tx size={40}>{t}</Tx></Mid><Mid w={294} y={66}><Tx size={i === 1 ? 50 : 60}>{u}</Tx></Mid></CardP>}</React.Fragment>; })}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ judge
export const Judge: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, model, ok] = b;
  const h = ok >= 0 ? (sub(2, 6) >= 0 ? sub(2, 6) : ok) : model >= 0 ? model : sub(0, 3) >= 0 ? sub(0, 3) : sub(0, 2) >= 0 ? sub(0, 2) : f;
  return (
    <Sheet id="judge" foot={ok >= 0 ? '论文 MT-Bench 表 5，不算平局；第 15 讲 PDF 第 45–47 页' : model >= 0 ? '第 15 讲 PDF 第 20–22 页；两个问题是示意' : '第 15 讲 PDF 第 17–19 页'}>
      <Head f={h} size={84}>{ok >= 0 ? (sub(2, 6) >= 0 ? '跟人差不多' : '模型判的，靠谱吗？') : model >= 0 ? '第三种：模型当裁判' : sub(0, 3) >= 0 ? '人和人也不一样' : sub(0, 2) >= 0 ? '可是，又慢又贵' : '第二种：请人判'}</Head>
      <Judges cur={model >= 0 || ok >= 0 ? 2 : 1} f={f} />
      {model < 0 && <>
        {([['最贴近真实感受', 1, C.upBg, 48], ['又慢，又贵', 2, C.downBg, 58]] as const).map(([t, c, bg, sz], i) => { const g = sub(0, c); return <React.Fragment key={t}><Slot x={100 + i * 440} y={570} w={420} h={170} r={36} f={f - 2 - i * 2} gone={g}><Hint y={54} size={46}>{i ? '难在哪？' : '好在哪？'}</Hint></Slot>{g >= 0 && <CardP x={100 + i * 440} y={570} w={420} h={170} r={36} bg={bg} anim={slap(g, 0, i ? 1 : -1, 1.18)}><Mid w={420} y={0} h={158}><Tx size={sz}>{t}</Tx></Mid></CardP>}</React.Fragment>; })}
        <Pin x={530} y={880} r={28} anim={slap(f, 4, -1)}><Answer t="同一份回答" n={3} w={300} /></Pin>
        <Pin x={225} y={1110} anim={slap(f, 6, -2)}><Person w={220} f={f} /></Pin><Pin x={835} y={1110} anim={slap(f, 8, 2)}><div style={{transform: 'scaleX(-1)'}}><Person w={220} f={f + 25} /></div></Pin>
        {sub(0, 3) >= 0 ? <><Pin x={228} y={890} anim={slap(sub(0, 3), 0, -3)}><Bubble size={62} bg={C.upBg} tail="bl">挺好</Bubble></Pin><Pin x={832} y={890} anim={slap(sub(0, 3), 10, 3)}><Bubble size={62} bg={C.downBg} tail="br">不行</Bubble></Pin></> : <><Pin x={228} y={890} anim={slap(f, 10, 0)}><Bubble size={62} tail="bl">……</Bubble></Pin><Pin x={832} y={890} anim={slap(f, 12, 0)}><Bubble size={62} tail="br">……</Bubble></Pin></>}
        {sub(0, 3) >= 0 && <TagP x={530} y={1130} size={58} bg={S.yellow} anim={slap(sub(0, 3), 18, -2)}>听谁的？</TagP>}
      </>}
      {model >= 0 && ok < 0 && <>
        <Pin x={260} y={820} anim={slap(model, 0, -2)}><Robot w={310} f={f} c={C.model} mood={sub(1, 3) >= 0 ? 'ok' : 'busy'} /></Pin>
        <Pin x={260} y={1012} r={26} anim={slap(model, 6, -2)}><div style={{background: C.model, border: `6px solid ${S.ink}`, borderRadius: 26, padding: '2px 34px 8px'}}><Tx size={56}>裁判</Tx></div></Pin>
        {([['邮件写得', '合不合适？', 1, C.q], ['报告有没有', '说到点上？', 2, S.sky]] as const).map(([t, u, c, bg], i) => { const g = sub(1, c); const y = 570 + i * 252; return <React.Fragment key={t}><Slot x={480} y={y} w={480} h={230} r={38} f={model - 3 - i * 2} gone={g}><Hint y={82} size={48}>什么题给它判？</Hint></Slot>{g >= 0 && <CardP x={480} y={y} w={480} h={230} r={38} bg={bg} anim={slap(g, 0, i ? 0.8 : -0.8, 1.12)}><B x={28} y={46}><DocI w={100} n={4} /></B><B x={156} y={38}><Tx size={52}>{t}</Tx><Tx size={52}>{u}</Tx></B></CardP>}</React.Fragment>; })}
        <Slot x={100} y={1086} w={860} h={140} r={36} f={model - 6} gone={sub(1, 3)}><Hint y={40} size={48}>什么时候用？</Hint></Slot>
        <LineP y={1086} h={140} g={sub(1, 3)} rot={-0.4} bg={S.yellow} size={60}>程序判不了的，交给它</LineP>
      </>}
      {ok >= 0 && <>
        <Slot x={100} y={570} w={860} h={116} r={32} f={ok} gone={sub(2, 2)}><Hint y={28} size={46}>怎么比？</Hint></Slot>
        {sub(2, 3) >= 0 ? <LineP key="b" y={570} h={116} g={sub(2, 3)} rot={-0.3} bg="#fff" size={46}>一百回里，挑得一样的（打平不算）</LineP> : <LineP key="a" y={570} h={116} g={sub(2, 2)} rot={0.3} bg={C.q} size={54}>两份回答，挑一份好的</LineP>}
        {([['GPT-4 跟人', 4, 5, 85, C.model], ['人跟人', 6, 6, 81, C.human]] as const).map(([t, c, d, v, bg], i) => { const g = sub(2, c), gv = sub(2, d) - (i ? 10 : 0); const y = 712 + i * 262; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={240} r={38} f={ok - 3 - i * 2} gone={g}><Hint y={88} size={48}>{i ? '人跟人呢？' : '跟人一样吗？'}</Hint></Slot>{g >= 0 && <CardP x={100} y={y} w={860} h={240} r={38} bg="#fff" anim={slap(g, 0, i ? 0.3 : -0.3, 1.08)}><B x={30} y={20} h={110} style={{display: 'flex', alignItems: 'center', gap: 12}}>{i ? <Person w={104} f={f} /> : <Robot w={104} f={f} c={C.model} />}<Person w={104} f={f + 20} /></B><B x={268} y={38}><Tx size={58}>{t}</Tx></B>{gv >= 0 && <B x={610} y={8}><Big n={count(gv, 14, v)} u="回" size={104} /></B>}<B x={30} y={150}><Bar v={v} g={gv} c={bg} w={790} h={62} /></B></CardP>}</React.Fragment>; })}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ bias
const FLIP = Array.from({length: 80}, (_, i) => (i * 29 + 7) % 80 < 37); // 37 of 80, scattered
export const Bias: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, order, long, goal] = b;
  const h = goal >= 0 ? (sub(3, 2) >= 0 ? sub(3, 2) : goal) : long >= 0 ? (sub(2, 3) >= 0 ? sub(2, 3) : long) : order >= 0 ? (sub(1, 3) >= 0 ? sub(1, 3) : sub(1, 2) >= 0 ? sub(1, 2) : order) : f;
  const sw = ease(sub(1, 2), 2, 16); // the two answers trade places
  const pick = sub(1, 2) >= 16 ? 1 : sub(1, 1) >= 8 ? 0 : -1;
  return (
    <Sheet id="bias" foot={goal >= 0 ? '第 13 讲 PDF 第 28 页、第 15 讲第 75 页；三版是示意' : long >= 0 ? '论文 2404.04475 第 4.1 节，22.9% 和 64.3%；第 15 讲第 75、77 页' : order >= 0 ? '论文 2305.17926 表 2，两份水平接近时；第 15 讲第 71 页起' : '第 15 讲 PDF 第 70 页'}>
      <Head f={h} size={84}>{goal >= 0 ? (sub(3, 2) >= 0 ? '可能只学会了啰嗦' : '照着这个分数去改？') : long >= 0 ? (sub(2, 3) >= 0 ? '写长了，就赢得多' : '第二个：爱看长的') : order >= 0 ? (sub(1, 3) >= 0 ? '快一半，变了卦' : sub(1, 2) >= 0 ? '换个先后，再挑' : '让 GPT-4 挑一份') : '可它有偏心'}</Head>
      {order < 0 && <>
        <Pin x={530} y={690} anim={slap(f, 0, 0)}><Robot w={360} f={f} c={C.model} mood="busy" /></Pin>
        {([['第一个：看先后', sub(0, 1), C.a], ['第二个', -1, '#fff']] as const).map(([t, g, bg], i) => <React.Fragment key={t}><Slot x={100} y={930 + i * 156} w={860} h={138} r={36} f={f - 4 - i * 2} gone={g}><Hint y={38} size={50}>第{i ? '二' : '一'}个毛病</Hint></Slot><LineP y={930 + i * 156} h={138} g={g} rot={-0.4} bg={bg} size={62} icon={<Num n={i + 1} s={84} />}>看谁排在前面</LineP></React.Fragment>)}
      </>}
      {order >= 0 && long < 0 && <>
        {(['甲', '乙'] as const).map((t, i) => { const x = 235 + (i ? 1 - sw : sw) * 300; const win = pick >= 0 && i === pick; return <Pin key={t} x={x} y={700 - Math.sin(sw * Math.PI) * (i ? -34 : 34)} r={28} anim={slap(order, i * 6, i ? 1 : -1)}><Answer t={`${t}的答案`} n={4} w={264} h={250} c={win ? C.upBg : '#fff'} /></Pin>; })}
        {(['先看', '后看'] as const).map((t, i) => <B key={t} x={175 + i * 300} y={500} w={120} style={{textAlign: 'center'}}><Tx size={46} color={C.sub}>{t}</Tx></B>)}
        {pick >= 0 && <Pin key={pick} x={235} y={842} r={26} anim={slap(pick ? sub(1, 2) - 16 : sub(1, 1) - 8, 0, -3)}><div style={{background: S.green, border: `6px solid ${S.ink}`, borderRadius: 26, padding: '0 28px 6px'}}><Tx size={50} color="#fff">选它</Tx></div></Pin>}
        <Pin x={830} y={690} anim={slap(order, 6, 2)}><Robot w={220} f={f} c={C.model} mood="busy" /></Pin>
        <CardP x={100} y={904} w={860} h={326} r={38} bg="#fff" anim={slap(order, 6, 0, 1.06)}>
          <div style={{position: 'absolute', left: 28, top: 26, display: 'grid', gridTemplateColumns: 'repeat(16, 27px)', gap: '27px 5px'}}>{FLIP.map((v, i) => { const on = v && sub(1, 3) - (i % 16) >= 0; return <div key={i} style={{width: 27, height: 27, borderRadius: 9, boxSizing: 'border-box', border: `4px solid ${S.ink}`, background: on ? S.tomato : sub(1, 1) >= 8 ? '#CFEBDC' : '#fff'}} />; })}</div>
          <B x={556} y={34} w={280}><Tx size={42} color={C.sub}>八十道题里</Tx>{sub(1, 3) >= 0 ? <div style={slap(sub(1, 3), 4, 0, 1.15)}><Big n={count(sub(1, 3), 18, 37)} u="道" size={128} c={DEEP} /><Tx size={46}>结果变了</Tx></div> : <Tx size={50} color={S.greyDk} style={{marginTop: 40}}>变了几道？</Tx>}</B>
        </CardP>
      </>}
      {long >= 0 && goal < 0 && <>
        <Slot x={100} y={490} w={860} h={120} r={32} f={long} gone={sub(2, 1)}><Hint y={30} size={46}>怎么比？</Hint></Slot>
        <LineP y={490} h={120} g={sub(2, 1)} rot={-0.3} bg="#fff" size={50} icon={<Robot w={88} f={f} />}>同一个模型写，裁判判输赢</LineP>
        {([['叫它写短点', 2, 23, 1, C.a], ['叫它写详细', 3, 64, 7, C.b]] as const).map(([t, c, v, n, bg], i) => { const g = sub(2, c); const x = 100 + i * 440; return <React.Fragment key={t}><Slot x={x} y={640} w={420} h={590} r={40} f={long - 3 - i * 3} gone={g}><Hint y={250} size={48}>{i ? '写长点呢？' : '写短点呢？'}</Hint></Slot>{g >= 0 && <CardP x={x} y={640} w={420} h={590} r={40} bg={bg} anim={slap(g, 0, i ? 0.8 : -0.8, 1.12)}><Mid w={420} y={22}><Tx size={54}>{t}</Tx></Mid><Mid w={420} y={104} h={270}><Answer t="回答" n={n} w={250} /></Mid><B x={26} y={392} w={356} h={168} style={{background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', padding: '4px 0 0 0', textAlign: 'center'}}><Tx size={36} color={C.sub}>一百场里，判它赢</Tx><Big n={count(g - 6, 14, v)} u="场" size={96} c={i ? DEEP : S.ink} /></B></CardP>}</React.Fragment>; })}
      </>}
      {goal >= 0 && <>
        {[1, 3, 5].map((n, i) => { const g = i === 0 ? goal : sub(3, 1) - (i - 1) * 14; const x = 100 + i * 294; return <React.Fragment key={n}><Slot x={x} y={490} w={272} h={460} r={34} f={goal - i * 3} gone={g}><Hint y={196} size={42}>第 {i + 1} 版</Hint></Slot>{g >= 0 && <CardP x={x} y={490} w={272} h={460} r={34} bg="#fff" anim={slap(g, 0, [-1, 1, -1][i], 1.15)}><Mid w={272} y={16}><Tx size={44}>第 {i + 1} 版</Tx></Mid><B x={36} y={92} w={188}>{Array.from({length: n * 2 - 1}, (_, k) => <div key={k} style={{height: 14, borderRadius: 8, background: '#C9C4D6', marginBottom: 14, width: `${[92, 74, 96, 60, 88, 70, 94, 66, 80][k % 9]}%`}} />)}</B><B x={20} y={362} w={220} h={72} style={{background: C.up, border: `5px solid ${S.ink}`, borderRadius: 22, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={40}>{['分数', '分数 ↑', '分数 ↑↑'][i]}</Tx></B></CardP>}</React.Fragment>; })}
        <Slot x={100} y={990} w={860} h={240} r={40} f={goal - 6} gone={sub(3, 2)}><Hint y={86} size={50}>它学会了什么？</Hint></Slot>
        {sub(3, 2) >= 0 && <CardP x={100} y={990} w={860} h={240} r={40} bg={C.downBg} anim={slap(sub(3, 2), 0, -0.4, 1.12)}><B x={36} y={22}><Robot w={172} f={f} mood="dizzy" /></B><B x={250} y={36}><Tx size={64} color={DEEP}>越写越长</Tx><Tx size={50}>没见得越写越好</Tx></B></CardP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ fix
const HUM = [1, 0, 1, 1, 0, 1, 1, 0] as const, JUD = [1, 0, 0, 1, 0, 1, 0, 0] as const;
const Pass: React.FC<{y: number; g: number; t: string; order: [string, string]}> = ({y, g, t, order}) => <CardP x={100} y={y} w={860} h={228} r={38} bg="#fff" anim={slap(g, 0, 0.3, 1.08)}><B x={34} y={70}><Tx size={56}>{t}</Tx></B>{order.map((o, i) => <B key={o} x={240 + i * 196} y={26}><div style={slap(g, 4 + i * 5, 0, 1.12)}><Answer t={o} n={2} w={176} h={166} ts={50} c={o === '甲' && g >= 18 ? C.upBg : '#fff'} /></div></B>)}{g >= 18 && <B x={654} y={64}><div style={{...slap(g, 18, -3, 1.25), background: S.green, border: `6px solid ${S.ink}`, borderRadius: 28, padding: '4px 28px 10px'}}><Tx size={52} color="#fff">选甲</Tx></div></B>}</CardP>;
const Gap: React.FC<{y: number; g: number; t: string; a: number; z: number; d: number; c: string}> = ({y, g, t, a, z, d, c}) => <CardP x={100} y={y} w={860} h={232} r={38} bg="#fff" anim={slap(g, 0, 0.3, 1.08)}>
  <B x={34} y={14}><Tx size={46}>{t}</Tx></B><B x={570} y={4} w={250} style={{textAlign: 'right'}}>{g >= 12 && <div style={slap(g, 12, 0, 1.2)}><Tx size={42} style={{display: 'inline', marginRight: 12}} color={C.sub}>差</Tx><Big n={d} u="场" size={78} c={c} /></div>}</B>
  <B x={48} y={150} w={752} h={14} style={{background: '#E2DCEF', borderRadius: 8}} /><B x={48 + 7.52 * a} y={144} w={7.52 * (z - a) * ease(g, 6, 18)} h={26} style={{background: c, borderRadius: 13}} />
  {([['短', a, C.a, 4], ['长', z, C.b, 14]] as const).map(([n, v, bg, dl]) => g >= dl && <B key={n} x={48 + 7.52 * v - 38} y={118} w={76} h={76} style={{...slap(g, dl, 0, 1.3), background: bg, border: `6px solid ${S.ink}`, borderRadius: 40, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={40}>{n}</Tx></B>)}
</CardP>;
export const Fix: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, len, ask, human, look, mix] = b;
  const h = mix >= 0 ? mix : look >= 0 ? (sub(4, 1) >= 0 ? sub(4, 1) : look) : human >= 0 ? (sub(3, 3) >= 0 ? sub(3, 3) : human) : ask >= 0 ? (sub(2, 4) >= 0 ? sub(2, 4) : sub(2, 2) >= 0 ? sub(2, 2) : ask) : len >= 0 ? (sub(1, 3) >= 0 ? sub(1, 3) : len) : sub(0, 3) >= 0 ? sub(0, 3) : sub(0, 1) >= 0 ? sub(0, 1) : f;
  return (
    <Sheet id="fix" foot={mix >= 0 ? '第 15 讲 PDF 第 23 页' : look >= 0 ? '论文 2410.10934 表 3，三个平均；第 15 讲 PDF 第 64–67 页' : human >= 0 ? '第 15 讲 PDF 第 22、79–82 页；对错是示意' : ask >= 0 ? 'Anthropic 讲 Agent 评测的文章；两个问句是示意' : len >= 0 ? '论文 2404.04475，扣完 41.9% 和 51.6%；第 15 讲第 76–77 页' : '论文 MT-Bench 第 3.4 节；两遍不一样，就算平'}>
      <Head f={h} size={84}>{mix >= 0 ? '三种，搭着用' : look >= 0 ? (sub(4, 1) >= 0 ? '让裁判自己翻文件' : '判一整个项目？') : human >= 0 ? (sub(3, 3) >= 0 ? '差得远，改问法' : '拿人来对一对') : ask >= 0 ? (sub(2, 4) >= 0 ? '允许它说不知道' : sub(2, 2) >= 0 ? '一次只问一条' : '问裁判，也有讲究') : len >= 0 ? (sub(1, 3) >= 0 ? '差距小多了' : '就当两份一样长') : sub(0, 3) >= 0 ? '两遍都选它，才算' : sub(0, 1) >= 0 ? '正反各判一遍' : '怎么治？'}</Head>
      {len < 0 && <>
        {([['正着判', 1, ['甲', '乙']], ['反着判', 2, ['乙', '甲']]] as const).map(([t, c, o], i) => <React.Fragment key={t}><Slot x={100} y={490 + i * 252} w={860} h={228} r={38} f={f - i * 3} gone={sub(0, c)}><Hint y={82} size={50}>第{i ? '二' : '一'}遍</Hint></Slot>{sub(0, c) >= 0 && <Pass y={490 + i * 252} g={sub(0, c)} t={t} order={[o[0], o[1]]} />}</React.Fragment>)}
        <Slot x={100} y={994} w={860} h={236} r={38} f={f - 6} gone={sub(0, 3)}><Hint y={86} size={50}>怎么才算赢？</Hint></Slot>
        {sub(0, 3) >= 0 && <CardP x={100} y={994} w={860} h={236} r={38} bg={C.upBg} anim={slap(sub(0, 3), 0, -0.4, 1.12)}><B x={42} y={48}><TickI s={132} p={ease(sub(0, 3), 4, 12)} /></B><B x={216} y={34}><Tx size={60}>两遍都选甲，甲赢</Tx></B><B x={216} y={124}><Tx size={46} color={C.sub}>不一样，算打平</Tx></B></CardP>}
      </>}
      {len >= 0 && ask < 0 && <>
        <Slot x={100} y={490} w={860} h={220} r={38} f={len} gone={sub(1, 1)}><Hint y={78} size={48}>怎么扣？</Hint></Slot>
        {sub(1, 1) >= 0 && <CardP x={100} y={490} w={860} h={220} r={38} bg={C.q} anim={slap(sub(1, 1), 0, -0.3, 1.1)}><B x={34} y={32}><Paper w={110} c={C.a} t="短" /></B><B x={166} y={32}><Paper w={110} c={C.b} t="长" /></B><B x={320} y={32}><Tx size={52}>就当两份一样长，</Tx><Tx size={52}>它会选谁？</Tx></B></CardP>}
        <Slot x={100} y={738} w={860} h={232} r={38} f={len - 3} gone={sub(1, 2)}><Hint y={84} size={48}>没扣长短</Hint></Slot>
        {sub(1, 2) >= 0 && <Gap y={738} g={sub(1, 2)} t="没扣长短，一百场赢几场" a={22.9} z={64.3} d={41} c={DEEP} />}
        <Slot x={100} y={998} w={860} h={232} r={38} f={len - 5} gone={sub(1, 3)}><Hint y={84} size={48}>扣掉长短</Hint></Slot>
        {sub(1, 3) >= 0 && <Gap y={998} g={sub(1, 3)} t="扣掉长短" a={41.9} z={51.6} d={10} c="#1C6B43" />}
      </>}
      {ask >= 0 && human < 0 && <>
        {([['“这份好不好？”', 1, 0, C.downBg, 'bad', '太笼统'], ['有没有编造？', 3, 0, C.upBg, 'ok', '只问一条'], ['说没说清楚？', 3, 26, C.upBg, 'ok', '只问一条'], ['拿不准：“不知道”', 4, 0, S.yellow, 'ok', '也算答案']] as const).map(([t, c, d, bg, k, r], i) => { const g = sub(2, c) - d; const y = 490 + i * 188; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={168} r={36} f={ask - i * 2} gone={g}><Hint y={54} size={48}>{['笼统地问', '第一问', '第二问', '拿不准呢？'][i]}</Hint></Slot><LineP y={y} h={168} g={g} rot={i % 2 ? 0.4 : -0.4} bg={bg} size={56} icon={i === 1 || i === 2 ? <Num n={i} s={78} /> : k === 'ok' ? <TickI s={84} /> : <CrossI s={84} />} right={<Tx size={38} color={C.sub}>{r}</Tx>}>{t}</LineP></React.Fragment>; })}
      </>}
      {human >= 0 && look < 0 && <>
        <Slot x={100} y={490} w={860} h={232} r={38} f={human} gone={sub(3, 1)}><Hint y={84} size={48}>先请人判</Hint></Slot>
        <Slot x={100} y={746} w={860} h={232} r={38} f={human - 3} gone={sub(3, 2)}><Hint y={84} size={48}>裁判判的呢？</Hint></Slot>
        {([['人判的', 1, HUM, C.human], ['裁判判的', 2, JUD, C.model]] as const).map(([t, c, v, bg], i) => { const g = sub(3, c); return g >= 0 && <CardP key={t} x={100} y={490 + i * 256} w={860} h={232} r={38} bg={bg} anim={slap(g, 0, i ? 0.3 : -0.3, 1.08)}><B x={26} y={42}>{i ? <Robot w={130} f={f} c="#fff" /> : <Person w={130} f={f} />}</B><B x={186} y={18}><Tx size={48}>{t}</Tx></B><B x={186} y={98} style={{display: 'flex', gap: 8}}>{v.map((x, k) => { const diff = i === 1 && x !== HUM[k] && g >= 34; return <div key={k} style={{padding: 5, borderRadius: 40, background: diff ? S.yellow : 'transparent'}}><Dot1 v={x} s={62} g={g - 6 - k * 2.5} /></div>; })}</B></CardP>; })}
        <Slot x={100} y={1004} w={860} h={226} r={38} f={human - 5} gone={sub(3, 3)}><Hint y={80} size={48}>{sub(3, 2) >= 34 ? '八份里差了两份，怎么办？' : '差得多不多？'}</Hint></Slot>
        {sub(3, 3) >= 0 && <CardP x={100} y={1004} w={860} h={226} r={38} bg="#fff" anim={slap(sub(3, 3), 0, -0.3, 1.12)}>{(['改问法', '重新判', '再跟人比'] as const).map((t, i) => { const g = sub(3, 3) - i * 14; return <React.Fragment key={t}>{g >= 0 && <B x={34 + i * 270} y={52}><div style={{...slap(g, 0, 0, 1.15), width: 234, height: 112, boxSizing: 'border-box', background: [S.yellow, C.model, C.human][i], border: `6px solid ${S.ink}`, borderRadius: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={48}>{t}</Tx></div></B>}{i > 0 && g >= 0 && <B x={34 + i * 270 - 38} y={74}><Tx size={46}>→</Tx></B>}</React.Fragment>; })}</CardP>}
      </>}
      {look >= 0 && mix < 0 && <>
        <Pin x={300} y={690} anim={slap(look, 0, -1)}><FolderI w={330} c={S.lemon} /></Pin><Pin x={300} y={850} r={26} anim={slap(look, 4, -1)}><div style={{background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 26, padding: '0 26px 8px'}}><Tx size={46}>一整个项目</Tx></div></Pin>
        <Slot x={530} y={500} w={430} h={390} r={38} f={look - 3} gone={sub(4, 1)}><Hint y={162} size={46}>裁判光看材料？</Hint></Slot>
        {sub(4, 1) >= 0 && <CardP x={530} y={500} w={430} h={390} r={38} bg={C.model} anim={slap(sub(4, 1), 0, 1, 1.1)}><B x={110} y={26}><Robot w={200} f={f} c="#fff" mood="busy" /></B><B x={26} y={252}><DocI w={86} c={S.lemon} n={3} /></B><B x={300} y={252}><DocI w={86} n={4} /></B><B x={138 + bob(f, 40, 50)} y={236}><Lens w={118} /></B></CardP>}
        <Slot x={100} y={920} w={860} h={310} r={38} f={look - 5} gone={sub(4, 2)}><Hint y={122} size={48}>有用吗？</Hint></Slot>
        {sub(4, 2) >= 0 && <CardP x={100} y={920} w={860} h={310} r={38} bg="#fff" anim={slap(sub(4, 2), 0, -0.3, 1.08)}><B x={32} y={16}><Tx size={44} color={C.sub}>跟专家判得一样的</Tx></B>{([['只看材料', 70, 0, '#B9C6DB'], ['自己去翻', 88, 1, C.up]] as const).map(([t, v, i, c]) => { const g = sub(4, 4) - i * 20; return <B key={t} x={32} y={88 + i * 102} w={796} h={86} style={{display: 'flex', alignItems: 'center', gap: 18}}><Tx size={46} style={{width: 194, flex: 'none'}}>{t}</Tx><Bar v={v} g={g} c={c} w={390} />{g >= 0 && <Mo size={68}>{v}%</Mo>}</B>; })}</CardP>}
      </>}
      {mix >= 0 && <>
        {([['程序', '能判的，先给它', 1, C.code, <div key="c" style={{width: 128}}><Win w={128} h={108} bar="#fff"><div style={{padding: '12px 14px'}}><Code w={92} n={3} h={12} /></div></Win></div>], ['模型', '程序判不了的', 2, C.model, <Robot key="r" w={128} f={f} c="#fff" />], ['人', '隔一阵，抽查一遍', 3, C.human, <Person key="p" w={128} f={f} />]] as const).map(([t, u, c, bg, ic], i) => { const g = sub(5, c); const y = 490 + i * 250; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={230} r={40} f={mix - i * 3} gone={g}><Hint y={82} size={50}>{['先给谁？', '判不了的呢？', '人干什么？'][i]}</Hint></Slot>{g >= 0 && <CardP x={100} y={y} w={860} h={230} r={40} bg={bg} anim={slap(g, 0, i % 2 ? 0.5 : -0.5, 1.12)}><B x={36} y={42}>{ic}</B><B x={210} y={26}><Tx size={52} color={C.sub}>{t}</Tx><Tx size={62}>{u}</Tx></B></CardP>}</React.Fragment>; })}
      </>}
    </Sheet>
  );
};
void Arr; void Line; void Stack;
