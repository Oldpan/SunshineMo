// hook 它自己冒出来一句 · code 写一段跑一下 · iface 给它用的工具 · thin 外壳越来越薄
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Badge, Big, Bubble, C, CallCard, CardP, ClawdAt, count, DEEP, Draw, ease, EyeI, Flow, Halves, Head, Hint, Ink, Ledger, Lens, LineP, Mid, Mo, Mono, MuseAt, Num, PdfI, Person, Pill, Pin, Pop, Robot, S, Sheet, slap, Slot, TagP, Term, Three, Tx, useBeats, useSub,
} from './kit';

// ------------------------------------------------------------------ hook
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const [, how, two] = useBeats();
  const sub = useSub();
  const n = sub(0, 4) >= 0 ? 3 : sub(0, 3) >= 0 ? (sub(0, 3) > 26 ? 2 : 1) : 0;
  const g = sub(0, 4) >= 0 ? sub(0, 4) : sub(0, 3) > 26 ? sub(0, 3) - 27 : sub(0, 3);
  const h = two >= 0 ? (sub(2, 4) >= 0 ? sub(2, 4) : sub(2, 1) >= 0 ? sub(2, 1) : two) : how >= 0 ? how : sub(0, 2) >= 0 ? sub(0, 2) : f;
  return (
    <Sheet id="desk" foot={two >= 0 ? undefined : '照第 19 讲 PDF 第 49 页的例子改的，数字和这句话是示意'}>
      <Head f={h} size={84}>{two >= 0 ? (sub(2, 4) >= 0 ? '卡在同一件事上' : sub(2, 1) >= 0 ? 'Agent 分两种' : '最后一集') : how >= 0 ? '它凭什么？' : sub(0, 2) >= 0 ? '十二份 PDF，手填' : '你没叫它，它来了'}</Head>
      {two < 0 && <>
        <Pin x={410} y={582} r={34} anim={slap(f, 0, -1.2, 1.1)}><Pop w={620} size={70}>要不要我替你填？</Pop></Pin>
        <ClawdAt x={862} y={590} s={210} pose={{eyes: 'open', arms: how < 0 && f < 40 ? 'up' : 'down'}} anim={slap(f, 2, 3)} seed={2} />
      </>}
      {how < 0 && <>
        <Slot x={340} y={730} w={620} h={500} r={30} f={f - 4} gone={sub(0, 2)}><div style={{opacity: 0.2}}><Ledger w={610} h={490} rows={4} n={0} f={20} size={56} /></div><Mid w={620} y={270}><Tx size={56} color={C.sub}>你正在干什么？</Tx></Mid></Slot>
        <MuseAt x={206} y={1112} w={216} anim={slap(f, 5, 0)} />
        {sub(0, 2) >= 0 && <>
          <Pin x={650} y={980} r={26} anim={slap(sub(0, 2), 3, 0.6, 1.08)}><Ledger w={620} h={500} rows={4} n={n} g={g} f={f} size={56} /></Pin>
          {[0, 1, 2].map((i) => <Pin key={i} x={166 + i * 36} y={816 + i * 20} o={5} anim={slap(sub(0, 2), i * 3, -8 + i * 7)}><PdfI w={128} /></Pin>)}
          <TagP x={190} y={938} size={46} bg={S.ink} color="#fff" anim={slap(sub(0, 2), 10, 5)}>12 份</TagP>
        </>}
      </>}
      {how >= 0 && two < 0 && <>
        <CardP x={100} y={740} w={860} h={230} r={38} anim={slap(how, 1, -0.5, 1.1)}><B x={40} y={56}><EyeI w={170} /></B><B x={256} y={52}><Tx size={70}>怎么知道</Tx><Tx size={46} color={C.sub} style={{marginTop: 8}}>你在填表格？</Tx></B></CardP>
        <Slot x={100} y={1000} w={860} h={230} r={38} f={how - 3} gone={sub(1, 1)}><Hint y={84} size={50}>还有一问</Hint></Slot>
        {sub(1, 1) >= 0 && <CardP x={100} y={1000} w={860} h={230} r={38} bg={C.badBg} anim={slap(sub(1, 1), 0, 0.5, 1.1)}><B x={52} y={32}><Person w={150} f={f} /></B><B x={256} y={52}><Tx size={70}>凭什么来打扰</Tx><Tx size={46} color={C.sub} style={{marginTop: 8}}>偏偏是现在？</Tx></B></CardP>}
      </>}
      {two >= 0 && sub(2, 2) < 0 && <>
        <ClawdAt x={530} y={680} s={340} anim={slap(two, 1, 0)} wave={12} hop seed={2} />
        <TagP x={530} y={900} size={72} bg={S.ink} color="#fff" anim={slap(two, 5, -2)}>第 11 集</TagP>
        {sub(2, 1) >= 0 && <CardP x={100} y={980} w={860} h={250} r={40} bg={S.yellow} anim={slap(sub(2, 1), 0, -0.4, 1.12)}><Mid w={860} y={26}><Tx size={68}>能自己动手干活的 AI</Tx></Mid><Mid w={860} y={130}><Tx size={62} color={C.sub}>就叫 Agent</Tx></Mid></CardP>}
      </>}
      {two >= 0 && sub(2, 2) >= 0 && <>
        {(['l', 'r'] as const).map((k, i) => { const gg = sub(2, 2 + i); const x = 100 + i * 440; return <React.Fragment key={k}><Slot x={x} y={490} w={420} h={520} r={38} f={sub(2, 2) - i * 3} gone={gg}><Hint y={230} size={50}>第{i ? '二' : '一'}种</Hint></Slot>{gg >= 0 && <CardP x={x} y={490} w={420} h={520} r={38} bg={i ? C.it : S.lemon} anim={slap(gg, 0, i ? 0.7 : -0.7, 1.12)}><Mid w={420} y={26}><Tx size={64}>{i ? '你没喊' : '你喊了'}</Tx></Mid><Mid w={420} y={398}><Tx size={52} color={C.sub}>{i ? '它自己来' : '它才动'}</Tx></Mid></CardP>}
          {gg >= 0 && (i ? <><Pin x={x + 210} y={680} r={34} anim={slap(gg, 6, -2)}><Pop w={350} size={38}>要不要我替你填？</Pop></Pin><ClawdAt x={x + 210} y={812} s={160} anim={slap(gg, 8, 0)} hop={gg < 40} seed={3} /></> : <><Pin x={x + 210} y={646} r={26} anim={slap(gg, 6, 2)}><Bubble w={340} size={42} tail="bl"><span style={{whiteSpace: 'nowrap'}}>帮我改段代码</span></Bubble></Pin><MuseAt x={x + 116} y={766} w={150} anim={slap(gg, 5, 0)} /><ClawdAt x={x + 300} y={790} s={170} anim={slap(gg, 8, 0)} pose={{eyes: 'open'}} seed={1} /></>)}</React.Fragment>; })}
        <Slot x={100} y={1040} w={860} h={190} r={38} f={sub(2, 2) - 5} gone={sub(2, 4)}><Hint y={64} size={50}>都卡在哪儿？</Hint></Slot>
        {sub(2, 4) >= 0 && <CardP x={100} y={1040} w={860} h={190} r={38} bg={S.yellow} anim={slap(sub(2, 4), 0, -0.4, 1.12)}><Mid w={860} y={0} h={174}><Tx size={78}>看出该干什么</Tx></Mid></CardP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ code
const TL = [['$ edit fact.py'], ['$ python test.py'], ['test_5 failed', '#FF9C8F'], ['$ edit fact.py'], ['$ python test.py'], ['all passed', '#8CF0BE']] as const;
const STEP = ['写一段', '跑一下', '看报错', '再改'] as const;
const PAIR = [['写法全变', ['if n <= 1: return 1', 'return n * f(n - 1)'], 23, true], ['漏了“加一”', ['for i in range(2, n):', '    result *= i'], 86, false]] as const;
export const Code: React.FC = () => {
  const f = useCurrentFrame();
  const [, why] = useBeats();
  const sub = useSub();
  const at = [sub(0, 2), sub(0, 2) - 18, sub(0, 3), sub(0, 3) - 16];
  const n = at.filter((x) => x >= 0).length;
  const lines = n === 0 ? 0 : n + (at[3] > 12 ? 1 : 0) + (at[3] > 24 ? 1 : 0);
  const std = sub(1, 3), test = sub(1, 5), own = sub(1, 6);
  const h = why >= 0 ? (own >= 0 ? own : test >= 0 ? test : sub(1, 3) >= 0 ? sub(1, 3) : why) : sub(0, 1) >= 0 ? sub(0, 1) : f;
  return (
    <Sheet id="term" foot={why >= 0 ? '第 18 讲 PDF 第 29 页；像不像，用的是 BLEU 分，满分 100' : '第 18 讲 PDF 第 7 页的循环；命令是示意'}>
      <Head f={h} size={84} dark>{why >= 0 ? (own >= 0 ? '跑一下，才知道改哪儿' : test >= 0 ? '得跑测试' : sub(1, 3) >= 0 ? '光比像不像呢？' : '为什么非得跑？') : sub(0, 1) >= 0 ? '循环，搬进命令行' : '写代码的 Agent'}</Head>
      {why < 0 && <>
        <Halves cur={0} f={f} />
        <Pin x={530} y={776} r={26} anim={slap(f, 5, -0.4, 1.08)}><Term h={432} lines={TL} n={lines} f={f} size={42} lh={1.32} title="命令行" /></Pin>
        <ClawdAt x={832} y={900} s={176} anim={slap(f, 9, 3)} pose={{eyes: 'open', arms: n > 0 && n < 4 && f % 24 < 12 ? 'up' : 'down'}} seed={2} />
        {n === 0 && sub(0, 1) >= 0 && <Pin x={450} y={800} r={34} anim={slap(sub(0, 1), 30, -2, 1.12)}><div style={{background: S.yellow, border: `6px solid ${S.ink}`, borderRadius: 34, padding: '12px 40px 22px'}}><Tx size={56}>第 4 集那个循环</Tx></div></Pin>}
        {STEP.map((t, i) => { const x = 100 + i * 220; return <React.Fragment key={t}><Slot x={x} y={1034} w={200} h={120} r={28} f={f - 8 - i} gone={at[i]} dark><Mid w={200} y={0} h={106}><Tx size={50} color="#CFC6EA">？</Tx></Mid></Slot>{at[i] >= 0 && <CardP x={x} y={1034} w={200} h={120} r={28} bg={i === 2 ? C.bad : i === 3 ? S.yellow : '#fff'} anim={slap(at[i], 0, 0, 1.12)}><Mid w={200} y={0} h={106}><Tx size={50}>{t}</Tx></Mid></CardP>}</React.Fragment>; })}
        <Flow d="M860 1160Q860 1214 780 1214H500Q420 1214 420 1168" f={f} c={S.yellow} p={at[3] >= 0 ? ease(at[3], 4, 12) : 0} />
        {at[3] >= 0 && <Arr x1={420} y1={1192} x2={420} y2={1164} p={ease(at[3], 8, 14)} color={S.yellow} w={10} />}
      </>}
      {why >= 0 && <>
        {std < 0 || test >= 0 ? <Pin x={530} y={566} r={30} anim={slap(test >= 0 ? test : why, 2, -0.3, 1.06)}><div style={{width: 860, height: 152, boxSizing: 'border-box', background: test >= 0 ? S.yellow : C.it, border: `6px solid ${S.ink}`, borderRadius: 30, padding: '0 34px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', whiteSpace: 'nowrap'}}><Tx size={56}>{test >= 0 ? '测一下' : '题目：算阶乘'}</Tx><Mo size={test >= 0 ? 62 : 44}>{test >= 0 ? '5! = 120' : '5! = 1×2×3×4×5'}</Mo></div></Pin>
          : <><Pin x={530} y={566} r={26} anim={slap(std, 0, -0.3, 1.08)}><CallCard w={860} h={152} size={44} lines={['for i in range(2, n + 1):', '    result *= i']} hot={['n + 1']} bg="#3A3060" /></Pin>
            <TagP x={840} y={612} size={42} bg={S.yellow} anim={slap(std, 5, 3)}>标准答案</TagP></>}
        {PAIR.map(([t, code, score, ok], i) => { const g = sub(1, 1 + i), y = 668 + i * 288, s = sub(1, 4) - i * 22, mend = i === 1 && own >= 36, good = ok || mend; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={270} r={34} f={why - 4 - i * 3} gone={g} dark><Hint y={100} dark size={50}>{i ? '另一份' : '一份答案'}</Hint></Slot>{g >= 0 && <CardP x={100} y={y} w={860} h={270} r={34} bg={!i && own >= 0 ? C.idle : '#fff'} anim={slap(g, 0, i ? 0.4 : -0.4, 1.1)}>
          <B x={30} y={18}><Tx size={52}>{t}</Tx></B>
          <B x={26} y={96}><div style={{width: 548, height: 142, boxSizing: 'border-box', background: C.term, borderRadius: 20, padding: '12px 22px'}}>{code.map((l, k) => <div key={l} style={{height: 58, display: 'flex', alignItems: 'center', whiteSpace: 'pre'}}>{i && !k && mend ? <Mono size={33} color="#fff" style={{whiteSpace: 'pre'}}>for i in range(2, <span style={{background: S.yellow, color: S.ink, borderRadius: 8, padding: '0 5px'}}>n + 1</span>):</Mono> : <Mono size={38} color="#fff" style={{whiteSpace: 'pre'}}>{l}</Mono>}</div>)}</div></B>
          <B x={600} y={14} w={230} h={110}><div style={{width: 230, height: 110, boxSizing: 'border-box', border: s >= 0 ? `5px solid ${S.ink}` : `5px dashed ${S.greyDk}`, borderRadius: 22, background: s >= 0 ? S.lemon : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, position: 'relative'}}>{s >= 0 ? <><Tx size={38} color={C.sub}>像</Tx><Mo size={72}>{score}</Mo><Tx size={38} color={C.sub}>分</Tx></> : <Tx size={42} color={S.greyDk}>像不像</Tx>}{test >= 0 && <svg width={230} height={110} style={{position: 'absolute', left: -5, top: -5}}><path d="M18 92L212 18" stroke={S.tomato} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(test, i * 4, 8 + i * 4)} /></svg>}</div></B>
          <B x={600} y={134} w={230} h={106}><div style={{width: 230, height: 106, boxSizing: 'border-box', border: `5px solid ${S.ink}`, borderRadius: 22, background: good ? C.good : C.bad, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, transform: test >= 0 ? `scale(${1 + 0.08 * Math.max(0, Math.sin(Math.min(1, test / 14) * Math.PI))})` : undefined}}><Badge ok={good} s={60} />{test >= 0 ? <Mo size={62}>{good ? 120 : 24}</Mo> : <Tx size={46}>{ok ? '算对' : '算错'}</Tx>}</div></B>
        </CardP>}</React.Fragment>; })}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ iface
const WAYS = [['搜几个文件，直接改', 8, 0], ['进命令行，自己翻', 33, 0], ['再配专门的工具', 54, 0]] as const;
const RULES = [['一次只看一百行', S.sky], ['太多？换个词再搜', S.lemon], ['语法写错，当场退回', C.bad]] as const;
export const Iface: React.FC = () => {
  const f = useCurrentFrame();
  const [, exp, gap, fix] = useBeats();
  const sub = useSub();
  const h = fix >= 0 ? (sub(3, 3) >= 0 ? sub(3, 3) : fix) : gap >= 0 ? (sub(2, 2) >= 0 ? sub(2, 2) : sub(2, 1) >= 0 ? sub(2, 1) : gap) : exp >= 0 ? exp : sub(0, 2) >= 0 ? sub(0, 2) : sub(0, 1) >= 0 ? sub(0, 1) : f;
  const big = sub(0, 1), few = sub(0, 2);
  return (
    <Sheet id="shell" foot={fix >= 0 ? (sub(3, 3) >= 0 ? 'SWE-agent 论文表 3，同一个模型，同样 300 题' : 'SWE-agent 论文，2024 年') : gap >= 0 ? '照 SWE-agent 论文图 6 改的，约 1,079 行，命令是示意' : exp >= 0 ? 'SWE-agent 论文，GPT-4 Turbo；后两组都多给了一份示范' : 'SWE-bench 论文，按 2,294 道题平均，不算测试文件'}>
      <Head f={h} size={84}>{fix >= 0 ? (sub(3, 3) >= 0 ? sub(3, 4) >= 0 ? '看多看少，都更差' : '一次给它看多少？' : '给它用的，得这样') : gap >= 0 ? (sub(2, 2) >= 0 ? '改上了没有？' : sub(2, 1) >= 0 ? '一口气，一千多行' : '命令行是给人用的') : exp >= 0 ? '三百道真题' : few >= 0 ? '要改的，就一两个' : big >= 0 ? '三千多个文件' : '真干起来，难多了'}</Head>
      {exp < 0 && <>
        <Slot x={100} y={490} w={860} h={170} r={34} f={f - 2} gone={big}><Hint y={54} size={50}>一个项目多少文件？</Hint></Slot>
        {big >= 0 && <CardP x={100} y={490} w={860} h={170} r={34} anim={slap(big, 0, -0.4, 1.08)}><Mid w={860} y={0} h={154}><Mo size={120}>{Number(count(big, 24, 3010)).toLocaleString('en-US')}</Mo><Tx size={56}>个文件</Tx></Mid></CardP>}
        <Pin x={530} y={956} r={24} anim={slap(f, 4, 0, 1.05)}><div style={{width: 860, height: 548, boxSizing: 'border-box', background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 24, overflow: 'hidden'}}><svg width={848} height={536} viewBox="0 0 848 536"><defs><pattern id="fl" width={12} height={12.2} patternUnits="userSpaceOnUse"><rect x={2.2} y={1.8} width={7.6} height={8.6} rx={2} fill="#A9B8E8" /></pattern></defs><g transform="translate(4 5)"><rect width={840} height={524.6 * (big >= 0 ? ease(big, 0, 20) : 0.06)} fill="url(#fl)" /></g></svg></div></Pin>
        {few >= 0 && <><Ink><circle cx={640} cy={1008} r={74} fill="#fff" stroke={S.ink} strokeWidth={8} opacity={ease(few, 0, 6)} /><rect x={612} y={976} width={26} height={34} rx={5} fill={S.tomato} stroke={S.ink} strokeWidth={5} opacity={ease(few, 3, 8)} /><rect x={648} y={1002} width={26} height={34} rx={5} fill={S.tomato} stroke={S.ink} strokeWidth={5} opacity={ease(few, 6, 11)} /><Draw d="M694 1062L752 1120" p={ease(few, 4, 10)} w={22} /></Ink><TagP x={430} y={1010} size={54} bg={S.tomato} color="#fff" anim={slap(few, 4, -3)}>改这儿</TagP></>}
        <Pin x={866} y={1118} anim={slap(f, 8, 2)}><Robot w={170} f={f} mood={few >= 0 ? 'busy' : 'dizzy'} /></Pin>
      </>}
      {exp >= 0 && gap < 0 && WAYS.map(([t, n], i) => { const g = sub(1, 1 + i), y = 490 + i * 250; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={236} r={34} f={exp - i * 3} gone={g}><Hint y={86} size={50}>{['第一种给法', '第二种', '第三种'][i]}</Hint></Slot>{g >= 0 && <CardP x={100} y={y} w={860} h={236} r={34} bg={i === 2 ? C.goodBg : '#fff'} anim={slap(g, 0, i % 2 ? 0.4 : -0.4, 1.1)}><B x={32} y={8}><Tx size={50}>{t}</Tx></B><B x={34} y={70}><Three n={n} g={i < 2 ? g - 8 : sub(1, 4)} s={13} gap={2.6} /></B><B x={530} y={20} w={298}><Tx size={42} color={C.sub} style={{textAlign: 'right'}}>300 道，做对</Tx><div style={{display: 'flex', justifyContent: 'flex-end', alignItems: 'baseline', marginTop: 4}}>{(i < 2 || sub(1, 4) >= 0) ? <Big n={count(i < 2 ? g - 8 : sub(1, 4), 14, n)} u="道" size={i === 2 ? 128 : 112} /> : <Tx size={96} color={S.greyDk}>？</Tx>}</div></B></CardP>}</React.Fragment>; })}
      {gap >= 0 && fix < 0 && <>
        <Pin x={530} y={668} r={26} anim={slap(gap, 1, -0.3, 1.08)}><div style={{position: 'relative', width: 860, height: 356, boxSizing: 'border-box', background: C.term, border: `6px solid ${S.ink}`, borderRadius: 26, overflow: 'hidden'}}><div style={{padding: '20px 30px', position: 'relative', zIndex: 2, background: C.term}}><Mono size={44} color="#fff">$ cat parser.py</Mono></div>{sub(2, 1) >= 0 && <svg width={848} height={270} style={{position: 'absolute', left: 0, top: 90}}><g transform={`translate(0 ${-((sub(2, 1) * 9) % 240)})`}>{Array.from({length: 24}, (_, i) => <rect key={i} x={34 + ((i * 3) % 4) * 26} y={i * 24} width={210 + ((i * 97) % 330)} height={12} rx={6} fill={['#8E7FC4', '#5E9BD6', '#6FB894', '#8E7FC4'][i % 4]} />)}</g></svg>}</div></Pin>
        {sub(2, 1) >= 0 && <TagP x={500} y={770} size={62} bg={S.tomato} color="#fff" anim={slap(sub(2, 1), 4, 3)}>约 {Number(count(sub(2, 1), 30, 1079)).toLocaleString('en-US')} 行</TagP>}
        <Slot x={100} y={880} w={860} h={350} r={26} f={gap - 5} gone={sub(2, 2)}><Hint y={146} size={50}>改完一行，会怎样？</Hint></Slot>
        {sub(2, 2) >= 0 && <Pin x={530} y={1055} r={26} anim={slap(sub(2, 2), 0, 0.3, 1.08)}><div style={{position: 'relative', width: 860, height: 350, boxSizing: 'border-box', background: C.term, border: `6px solid ${S.ink}`, borderRadius: 26}}><div style={{padding: '20px 30px'}}><Mono size={44} color="#fff">$ sed -i 's/a/b/' parser.py</Mono><div style={{marginTop: 30, display: 'flex', alignItems: 'center', gap: 16}}><Mono size={44} color="#fff">$</Mono><span style={{width: 22, height: 44, background: '#fff', opacity: f % 30 < 16 ? 0.9 : 0}} /></div></div><B x={34} y={258}><Tx size={46} color="#CFC6EA">没有一点回音</Tx></B></div></Pin>}
        {sub(2, 1) < 0 ? <Pin x={820} y={730} anim={slap(gap, 5, 2)}><Person w={186} f={f} /></Pin> : sub(2, 2) < 0 ? <Pin x={850} y={730} anim={slap(sub(2, 1), 0, 2)}><Robot w={170} f={f} mood="dizzy" /></Pin> : <Pin x={836} y={1112} anim={slap(sub(2, 2), 4, 2)}><Robot w={190} f={f} mood="dizzy" /></Pin>}
        {sub(2, 3) >= 0 && <TagP x={470} y={1066} size={54} bg={S.yellow} anim={slap(sub(2, 3), 0, -3)}>到底改上没？</TagP>}
      </>}
      {fix >= 0 && <>
        {RULES.map(([t, c], i) => { const g = i ? sub(3, i) : fix, y = 490 + i * 164; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={146} r={32} f={fix - i * 3} gone={g} />{g >= 0 && <LineP y={y} h={146} g={g} rot={i % 2 ? 0.4 : -0.4} bg="#fff" size={58} icon={<Num n={i + 1} s={74} bg={c} color={S.ink} />} right={i === 0 ? <Lens w={92} /> : i === 1 ? undefined : <Badge ok={false} s={72} />}>{t}</LineP>}</React.Fragment>; })}
        {(([['整个摊开', 38], ['一百行', 54], ['三十行', 43]] as const)).map(([t, n], i) => { const g = sub(3, 3) - i * 14, v = i === 1 ? 0 : sub(3, 4), x = 100 + i * 293; return <React.Fragment key={t}><Slot x={x} y={994} w={274} h={236} r={34} f={fix - 9 - i} gone={g}><Mid w={274} y={0} h={220}><Tx size={64} color={S.greyDk}>？</Tx></Mid></Slot>{sub(3, 3) >= 0 && g >= 0 && <CardP x={x} y={994} w={274} h={236} r={34} bg={i === 1 ? C.good : v >= 0 ? C.badBg : '#fff'} anim={slap(g, 0, i - 1, 1.12)}><Mid w={274} y={20}><Tx size={48}>{t}</Tx></Mid><Mid w={274} y={92} h={120}>{v >= 0 ? <span style={i === 1 ? undefined : slap(v, i * 3, 0, 1.12)}><Tx size={46} style={{display: 'inline'}} color={i === 1 ? S.ink : DEEP}>对 </Tx><Big n={n} u="道" size={88} c={i === 1 ? S.ink : DEEP} /></span> : <Tx size={72} color={S.greyDk}>？</Tx>}</Mid></CardP>}</React.Fragment>; })}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ thin
export const Thin: React.FC = () => {
  const f = useCurrentFrame();
  const [, why] = useBeats();
  const sub = useSub();
  const lean = sub(0, 1), good = sub(0, 2), str = sub(1, 1), tr = sub(1, 2), cmp = sub(1, 3), pts = sub(1, 5);
  const h = why >= 0 ? (cmp >= 0 ? (pts >= 0 ? pts : cmp) : tr >= 0 ? tr : str >= 0 ? str : why) : good >= 0 ? good : lean >= 0 ? lean : f;
  return (
    <Sheet id="thin" foot={why >= 0 ? (cmp >= 0 ? '第 4 集：七个模型，各配三套外壳，编程任务' : '第 18 讲 PDF 第 70、73 页的解释') : good >= 0 ? 'SWE-bench Verified；配的是 Gemini 3 Pro，2025 年 11 月' : 'mini-SWE-agent，2025 年；约一百行只算 Agent 主体'}>
      <Head f={h} size={84}>{why >= 0 ? (cmp >= 0 ? (pts >= 0 ? '只差几个百分点' : '同一个模型，换外壳') : tr >= 0 ? '好办法，拿去练模型' : str >= 0 ? '模型强了' : '为什么能这么薄？') : good >= 0 ? '照样好使' : lean >= 0 ? '核心约一百行' : '2025 年，又写一个'}</Head>
      {why < 0 && <>
        <CardP x={100} y={490} w={420} h={500} r={38} bg="#9FB0E8" anim={slap(f, 1, -0.6, 1.1)}><Mid w={420} y={14}><Tx size={50}>2024 年</Tx></Mid><B x={48} y={92}><div style={{width: 312, height: 236, boxSizing: 'border-box', background: '#fff', border: '30px solid #6F85D6', outline: `6px solid ${S.ink}`, borderRadius: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Robot w={150} f={f} /></div></B><Mid w={420} y={340}><Pill size={40}>看文件</Pill><Pill size={40}>搜索</Pill></Mid><Mid w={420} y={410}><Pill size={40}>改代码</Pill><Pill size={40}>命令行</Pill></Mid></CardP>
        <Slot x={540} y={490} w={420} h={500} r={38} f={f - 5} gone={lean}><Hint y={220} size={50}>2025 年呢？</Hint></Slot>
        {lean >= 0 && <CardP x={540} y={490} w={420} h={500} r={38} bg="#CFE0FF" anim={slap(lean, 0, 0.6, 1.1)}><Mid w={420} y={14}><Tx size={50}>2025 年</Tx></Mid><B x={48} y={92}><div style={{width: 312, height: 236, boxSizing: 'border-box', background: '#fff', border: '6px solid #6F85D6', outline: `6px solid ${S.ink}`, borderRadius: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Robot w={150} f={f} mood="busy" /></div></B><Mid w={420} y={342}><Tx size={50}>约 100 行</Tx></Mid><Mid w={420} y={412}><Pill size={40}>命令行</Pill></Mid></CardP>}
        <Slot x={100} y={1020} w={860} h={210} r={38} f={f - 8} gone={good}><Hint y={74} size={50}>还好使吗？</Hint></Slot>
        {good >= 0 && <CardP x={100} y={1020} w={860} h={210} r={38} bg={C.good} anim={slap(good, 0, -0.4, 1.1)}><B x={34} y={34}><Tx size={50}>另一套题，500 道</Tx><Tx size={42} color={C.sub} style={{marginTop: 14}}>换了模型，不跟 54 道比</Tx></B><B x={530} y={30} w={296}><div style={{display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 14}}><Tx size={44}>对</Tx><Mo size={116}>{count(good, 18, 74)}%</Mo></div></B></CardP>}
      </>}
      {why >= 0 && <>
        <CardP x={100} y={490} w={370} h={340} r={38} bg="#CFE0FF" anim={slap(why, 1, -0.6, 1.1)}><Mid w={370} y={22}><Tx size={66}>外壳</Tx></Mid><Mid w={370} y={126} h={180}><div style={{width: 216, height: 160, border: `${Math.round(40 - 32 * (str >= 0 ? ease(str, 4, 30) : 0))}px solid #6F85D6`, boxSizing: 'border-box', borderRadius: 32, background: '#fff', outline: `6px solid ${S.ink}`}} /></Mid></CardP>
        <CardP x={590} y={490} w={370} h={340} r={38} bg={S.lemon} anim={slap(why, 4, 0.6, 1.1)}><Mid w={370} y={22}><Tx size={66}>模型</Tx></Mid><Mid w={370} y={120} h={190}><div style={{transform: `scale(${0.8 + 0.24 * (str >= 0 ? ease(str, 0, 16) : 0)})`}}><Robot w={164} f={f} mood={str >= 0 ? 'busy' : 'ok'} /></div></Mid></CardP>
        {str >= 0 && tr < 0 && <Arr x1={582} y1={600} x2={480} y2={600} p={ease(str, 2, 10)} color={S.tomato} w={14} />}
        {tr >= 0 && <Arr x1={478} y1={716} x2={580} y2={716} p={ease(tr, 2, 10)} color={S.green} w={14} />}
        <Slot x={100} y={856} w={860} h={146} r={34} f={why - 5} gone={str}><Hint y={44} size={50}>讲义怎么说？</Hint></Slot>
        {str >= 0 && <LineP key={tr >= 0 ? 't' : 's'} y={856} h={146} g={tr >= 0 ? tr : str} rot={tr >= 0 ? 0.4 : -0.4} bg={tr >= 0 ? C.goodBg : C.badBg} size={62}>{tr >= 0 ? '好办法，拿去练新模型' : '模型强了，不用处处照看'}</LineP>}
        <Slot x={100} y={1034} w={860} h={196} r={36} f={why - 9} gone={cmp}><Hint y={68} size={50}>那外壳还要紧吗？</Hint></Slot>
        {cmp >= 0 && <CardP x={100} y={1034} w={860} h={196} r={36} bg="#fff" anim={slap(cmp, 0, 0.3, 1.1)}><B x={30} y={30}><div style={{display: 'flex', gap: 12}}>{[20, 12, 5].map((w, i) => <div key={i} style={{width: 122, height: 122, boxSizing: 'border-box', border: `${w}px solid #6F85D6`, outline: `5px solid ${S.ink}`, borderRadius: 24, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Robot w={74} f={f + i * 9} /></div>)}</div></B><B x={450} y={24} w={380}>{pts >= 0 ? <div style={{...slap(pts, 0, 0, 1.12), textAlign: 'center'}}><Tx size={44} color={C.sub}>成功率，平均</Tx><Tx size={52} style={{marginTop: 6}}>只差几个百分点</Tx></div> : <Tx size={54} color={S.greyDk} style={{textAlign: 'center', marginTop: 34}}>差多少？</Tx>}</B></CardP>}
      </>}
    </Sheet>
  );
};
