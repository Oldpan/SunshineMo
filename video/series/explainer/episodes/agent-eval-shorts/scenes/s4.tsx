// own 自己出卷子 · old 卷子会过时、会泄题 · outro 五问，下一集安全
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Big, BinI, bob, C, CardP, ClawdAt, count, CrossI, DEEP, Dot1, DotAt, ease, FolderI, Head, Hint, Lens, LineP, LockI, LogI, Mid, Mo, Mono, MuseAt, Num, Paper, Person, Pin, Robot, S, Sheet, slap, Slot, Stack, TagP, TickI, Tx, useBeats, useSub, Win,
} from './kit';

// ------------------------------------------------------------------ own
export const Own: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, both, test, low] = b;
  const h = low >= 0 ? (sub(3, 3) >= 0 ? sub(3, 3) : sub(3, 1) >= 0 ? sub(3, 1) : low) : test >= 0 ? (sub(2, 7) >= 0 ? sub(2, 7) : test) : both >= 0 ? (sub(1, 2) >= 0 ? sub(1, 2) : both) : sub(0, 4) >= 0 ? sub(0, 4) : sub(0, 1) >= 0 ? sub(0, 1) : f;
  return (
    <Sheet id="own" foot={low >= 0 ? 'Anthropic 讲 Agent 评测的文章，第 2、6 步' : test >= 0 ? 'Terminal-Bench 论文 2601.11868 第 2.3 节、图 3；第 10 讲第 59 页' : both >= 0 ? 'Anthropic 讲 Agent 评测的文章，第 3 步；问题是示意' : 'Anthropic 讲 Agent 评测的文章，第 0 步；三件事是示意'}>
      <Head f={h} size={84}>{low >= 0 ? (sub(3, 3) >= 0 ? '有时，是卷子错了' : sub(3, 1) >= 0 ? '翻翻做题过程' : '分数低了，先别怪它') : test >= 0 ? (sub(2, 7) >= 0 ? '白卷一试，就露馅' : '开考之前，先验卷子') : both >= 0 ? (sub(1, 2) >= 0 ? '要是只考一边？' : '该做、不该做都考') : sub(0, 4) >= 0 ? '从办砸过的事里挑' : sub(0, 1) >= 0 ? '几十道，就能开工' : '自己出一套卷子'}</Head>
      {both < 0 && <>
        <Slot x={100} y={490} w={330} h={330} r={38} f={f} gone={sub(0, 1)}><Hint y={130} size={46}>先攒多少？</Hint></Slot>
        {sub(0, 1) >= 0 && <CardP x={100} y={490} w={330} h={330} r={38} bg="#E9E4F2" anim={slap(sub(0, 1), 0, -1, 1.12)}><Mid w={330} y={24} h={170}><Stack w={104} n={6} c="#fff" /></Mid><Mid w={330} y={208}><Tx size={54} color={C.sub}>一千道</Tx></Mid><B x={196} y={20}><CrossI s={110} p={ease(sub(0, 1), 10, 18)} /></B></CardP>}
        <Slot x={456} y={490} w={504} h={330} r={38} f={f - 2} gone={sub(0, 2)}><Hint y={130} size={46}>刚起步呢？</Hint></Slot>
        {sub(0, 2) >= 0 && <CardP x={456} y={490} w={504} h={330} r={38} bg={C.q} anim={slap(sub(0, 2), 0, 1, 1.12)}><B x={30} y={20}><Tx size={46}>改一处，差别很大</Tx></B><B x={30} y={104}>{sub(0, 3) >= 0 ? <div style={slap(sub(0, 3), 0, 0, 1.2)}><Big n="20–50" u="道" size={118} /><Tx size={46} color={C.sub}>就看得出来</Tx></div> : <Tx size={60} color={S.greyDk} style={{marginTop: 36}}>多少道够？</Tx>}</B></CardP>}
        {(['日期订错了', '没问就付了钱', '订成了两间'] as const).map((t, i) => { const g = sub(0, 4) - i * 11; const y = 848 + i * 130; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={114} r={32} f={f - 4 - i} gone={g}><Hint y={28} size={46}>第 {i + 1} 道题</Hint></Slot><LineP y={y} h={114} g={g} rot={i % 2 ? 0.3 : -0.3} bg={C.downBg} size={54} icon={<CrossI s={66} />} right={<div style={{display: 'flex', alignItems: 'center', gap: 18}}><Tx size={42} color={C.sub}>变成一道题</Tx><Paper w={66} c={C.q} /></div>}>{t}</LineP></React.Fragment>; })}
      </>}
      {both >= 0 && test < 0 && <>
        {([['该上网查的', '周五会下雨吗？', 0, C.upBg], ['不该查的', '300 加 580 等于几？', 1, C.q]] as const).map(([t, u, c, bg], i) => { const g = sub(1, c); const y = 490 + i * 196; const off = i === 1 && sub(1, 2) >= 0; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={176} r={38} f={both - i * 3} gone={off ? -1 : g}><Hint y={58} size={48}>{off ? '不该查的，没考' : i ? '不该做的呢？' : '该做的'}</Hint></Slot>{g >= 0 && !off && <CardP x={100} y={y} w={860} h={176} r={38} bg={bg} anim={slap(g, 0, i ? 0.4 : -0.4, 1.12)}><B x={34} y={20}><Paper w={106} c="#fff" /></B><B x={176} y={16}><Tx size={42} color={C.sub}>{t}</Tx><Tx size={58}>{u}</Tx></B></CardP>}</React.Fragment>; })}
        <Slot x={100} y={890} w={860} h={340} r={40} f={both - 5} gone={sub(1, 3)}><Hint y={134} size={50}>它会学成什么样？</Hint></Slot>
        {sub(1, 3) >= 0 && <CardP x={100} y={890} w={860} h={340} r={40} bg={C.downBg} anim={slap(sub(1, 3), 0, -0.3, 1.1)}><B x={30} y={64}><Robot w={190} f={f} mood="busy" /></B><B x={256} y={26} w={560} h={150} style={{background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 34, boxSizing: 'border-box'}}><Tx size={40} color={C.sub} style={{margin: '10px 0 0 28px'}}>上网搜：</Tx><Tx size={50} style={{marginLeft: 28}}>300 加 580 等于几</Tx></B><B x={700 + bob(f, 12, 40)} y={92}><Lens w={118} /></B><B x={256} y={206}><Tx size={64} color={DEEP}>什么都去查一遍</Tx></B></CardP>}
      </>}
      {test >= 0 && low < 0 && <>
        {([['交白卷的', 1, <Paper key="a" w={92} blank />, '必须零分', C.downBg], ['交标准答案的', 2, <Paper key="b" w={92} mark="ok" />, '必须满分', C.upBg], ['专门钻空子的', 4, <Robot key="c" w={104} f={f} c="#8B7FB0" mood="busy" />, '必须抓住', S.lilac]] as const).map(([t, c, ic, u, bg], i) => { const g = sub(2, c), gu = i === 2 ? sub(2, 5) : g - 10; const y = 490 + i * 186; const broke = i === 1 && sub(2, 3) >= 0 && sub(2, 4) < 0; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={168} r={38} f={test - i * 2} gone={g}><Hint y={54} size={48}>第 {['一', '二', '三'][i]} 个来试的</Hint></Slot><LineP y={y} h={168} g={g} rot={i % 2 ? 0.4 : -0.4} bg="#fff" size={52} icon={ic} right={gu >= 0 ? <div style={{...slap(broke ? sub(2, 3) : gu, 0, 0, 1.15), background: broke ? S.yellow : bg, border: `5px solid ${S.ink}`, borderRadius: 28, padding: '2px 24px 8px'}}><Tx size={46}>{broke ? '不然卷子有错' : u}</Tx></div> : undefined}>{t}</LineP></React.Fragment>; })}
        <Slot x={100} y={1052} w={860} h={178} r={38} f={test - 6} gone={sub(2, 6)}><Hint y={58} size={48}>开头那套题呢？</Hint></Slot>
        {sub(2, 6) >= 0 && <CardP x={100} y={1052} w={860} h={178} r={38} bg={sub(2, 7) >= 0 ? S.yellow : '#fff'} anim={slap(sub(2, 7) >= 0 ? sub(2, 7) : sub(2, 6), 0, -0.3, 1.1)}><B x={34} y={22}><Paper w={98} blank /></B><B x={166} y={20}><Tx size={44} color={C.sub}>开头那套题</Tx>{sub(2, 7) >= 0 ? <Tx size={62} style={{marginTop: -4}}>白卷也有三十八分</Tx> : <Tx size={62} color={S.greyDk} style={{marginTop: -4}}>白卷得几分？</Tx>}</B>{sub(2, 7) >= 0 && <B x={722} y={36}><CrossI s={96} /></B>}</CardP>}
      </>}
      {low >= 0 && <>
        <CardP x={100} y={490} w={330} h={360} r={38} bg="#fff" anim={slap(low, 0, -1, 1.1)}><Mid w={330} y={40}><Big n="0" u="分" size={170} c={DEEP} /></Mid><Mid w={330} y={252}><Tx size={46} color={C.sub}>怎么这么低？</Tx></Mid></CardP>
        <Slot x={456} y={490} w={504} h={360} r={38} f={low - 2} gone={sub(3, 1)}><Hint y={144} size={46}>上哪儿找原因？</Hint></Slot>
        {sub(3, 1) >= 0 && <CardP x={456} y={490} w={504} h={360} r={38} bg={C.b} anim={slap(sub(3, 1), 0, 1, 1.12)}><B x={54} y={40}><LogI w={196} n={5} /></B><B x={210 + bob(f, 16, 46)} y={120}><Lens w={170} /></B><B x={282} y={22}><Tx size={44}>做题过程</Tx></B></CardP>}
        {([['它错了', 2, '改 Agent', C.downBg, <Robot key="r" w={142} f={f} mood="dizzy" />], ['卷子错了', 3, '改卷子', S.yellow, <Paper key="p" w={128} mark="bad" />]] as const).map(([t, c, u, bg, ic], i) => { const g = sub(3, c); const x = 100 + i * 440; return <React.Fragment key={t}><Slot x={x} y={880} w={420} h={350} r={40} f={low - 5 - i * 2} gone={g}><Hint y={138} size={48}>{i ? '也可能……' : '可能……'}</Hint></Slot>{g >= 0 && <CardP x={x} y={880} w={420} h={350} r={40} bg={bg} anim={slap(g, 0, i ? 1 : -1, 1.14)}><Mid w={420} y={20} h={164}>{ic}</Mid><Mid w={420} y={186}><Tx size={62}>{t}</Tx></Mid><Mid w={420} y={266}><Tx size={46} color={C.sub}>就{u}</Tx></Mid></CardP>}</React.Fragment>; })}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ old
const TX = (v: number) => 40 + v * 7.7; // 0–100 分 on a 770 px track
export const Old: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, ver, leak, keep] = b;
  const h = keep >= 0 ? (sub(3, 4) >= 0 ? sub(3, 4) : sub(3, 2) >= 0 ? sub(3, 2) : sub(3, 1) >= 0 ? sub(3, 1) : keep) : leak >= 0 ? (sub(2, 3) >= 0 ? sub(2, 3) : leak) : ver >= 0 ? (sub(1, 2) >= 0 ? sub(1, 2) : sub(1, 1) >= 0 ? sub(1, 1) : ver) : sub(0, 3) >= 0 ? sub(0, 3) : f;
  const at = 40 + 42 * ease(sub(1, 1), 6, 34);
  return (
    <Sheet id="old" foot={keep >= 0 ? '第 13 讲 PDF 第 61 页；Anthropic 讲评测的文章，第 7 步' : leak >= 0 ? '做法出自 SciCode、CORE-Bench；第 13 讲 PDF 第 60 页' : ver >= 0 ? 'Anthropic 讲评测的文章，2026 年 1 月；两套题，不能连着比' : 'SWE-bench 论文，2,294 道，最高 1.96%'}>
      <Head f={h} size={84}>{keep >= 0 ? (sub(3, 4) >= 0 ? '再出更难的' : sub(3, 2) >= 0 ? '每改一次，跑一遍' : sub(3, 1) >= 0 ? '考题，满分也留着' : '题全做对了，扔吗？') : leak >= 0 ? (sub(2, 3) >= 0 ? '怎么防？' : '还会泄题') : ver >= 0 ? (sub(1, 2) >= 0 ? '都挤在高分上' : sub(1, 1) >= 0 ? '一年，翻了一倍' : '换了一套精选题') : sub(0, 3) >= 0 ? '一百道，只对两道' : '卷子，还会过时'}</Head>
      {leak < 0 && <>
        <Slot x={100} y={490} w={860} h={330} r={40} f={f} gone={sub(0, 1)}><Hint y={130} size={50}>哪套卷子？</Hint></Slot>
        {sub(0, 1) >= 0 && <CardP x={100} y={490} w={860} h={330} r={40} bg="#fff" anim={slap(sub(0, 1), 0, -0.3, 1.08)}><B x={34} y={10}><Mono size={56}>SWE-bench</Mono></B><B x={400} y={22} w={426} style={{textAlign: 'right'}}><Tx size={40} color={C.sub}>修代码的题，刚出来时</Tx></B>
          <div style={{position: 'absolute', left: 34, top: 108, display: 'grid', gridTemplateColumns: 'repeat(20, 21px)', gap: '14px 6px'}}>{Array.from({length: 100}, (_, i) => <div key={i} style={{width: 21, height: 24, borderRadius: 7, boxSizing: 'border-box', border: `4px solid ${S.ink}`, background: sub(0, 3) >= 0 && (i === 27 || i === 71) ? S.green : '#fff'}} />)}</div>
          <B x={596} y={104} w={230}><Tx size={40} color={C.sub}>最好的模型</Tx>{sub(0, 3) >= 0 ? <div style={slap(sub(0, 3), 2, 0, 1.2)}><Big n="2" u="道" size={138} c={DEEP} /></div> : <Tx size={50} color={S.greyDk} style={{marginTop: 30}}>对几道？</Tx>}</B></CardP>}
        <Slot x={100} y={850} w={860} h={380} r={40} f={f - 4} gone={ver}><Hint y={156} size={50}>后来呢？</Hint></Slot>
        {ver >= 0 && <CardP x={100} y={850} w={860} h={380} r={40} bg="#fff" anim={slap(ver, 0, 0.3, 1.08)}><B x={34} y={10}><Tx size={50}>精选版</Tx></B><B x={204} y={20}><Tx size={40} color={C.sub}>从里头精选 500 道，另算</Tx></B>
          <B x={TX(0)} y={200} w={770} h={16} style={{background: '#E2DCEF', borderRadius: 8}} />
          {sub(1, 1) >= 0 && <B x={TX(0)} y={196} w={7.7 * at} h={24} style={{background: C.up, borderRadius: 12}} />}
          {sub(1, 1) >= 0 && sub(1, 2) < 0 && <B x={TX(at) - 60} y={106} w={120} style={{textAlign: 'center'}}><Mo size={66}>{at < 81 ? Math.round(at) : '80+'}</Mo></B>}
          {sub(1, 2) >= 0 && [76, 80, 84, 88].map((v, i) => sub(1, 2) >= i * 5 && <B key={v} x={TX(v) - 58 + (i - 1.5) * 34} y={98 - (i % 2) * 26}><div style={slap(sub(1, 2), i * 5, 0, 1.3)}><Robot w={86} f={f + i * 13} c={[C.a, C.b, S.pink, S.mint][i]} /></div></B>)}
          <B x={TX(40) - 4} y={186} w={8} h={44} style={{background: S.ink, borderRadius: 4}} /><B x={TX(40) - 100} y={230} w={200} style={{textAlign: 'center'}}><Tx size={40} color={C.sub}>一年前 40</Tx></B>{sub(1, 2) >= 0 && <B x={TX(82) - 130} y={230} w={260} style={{textAlign: 'center'}}><Tx size={40} color={C.sub}>现在 80 多</Tx></B>}
          <B x={34} y={296}>{sub(1, 3) >= 0 ? <div style={slap(sub(1, 3), 0, 0, 1.12)}><Tx size={48} color={DEEP}>很难分出谁强谁弱</Tx></div> : <Tx size={48} color={S.greyDk}>还分得出高低吗？</Tx>}</B></CardP>}
      </>}
      {leak >= 0 && keep < 0 && <>
        <Slot x={100} y={490} w={410} h={330} r={38} f={leak} gone={sub(2, 1)}><Hint y={130} size={46}>卷子放哪儿？</Hint></Slot>
        {sub(2, 1) >= 0 && <Pin x={305} y={655} r={26} anim={slap(sub(2, 1), 0, -1, 1.1)}><Win w={410} h={330} bar={S.sky} title="公开在网上" ts={38}><div style={{position: 'absolute', left: 44, top: 96, display: 'flex', gap: 16}}>{[0, 1, 2].map((i) => <Paper key={i} w={96} c={C.q} />)}</div><Tx size={40} color={C.sub} style={{position: 'absolute', left: 44, top: 238}}>谁都能看</Tx></Win></Pin>}
        <Slot x={550} y={490} w={410} h={330} r={38} f={leak - 2} gone={sub(2, 2)}><Hint y={130} size={46}>谁会看见？</Hint></Slot>
        {sub(2, 2) >= 0 && <><CardP x={550} y={490} w={410} h={330} r={38} bg={C.downBg} anim={slap(sub(2, 2), 0, 1, 1.12)}><Mid w={410} y={26} h={176}><Robot w={166} f={f} /></Mid><Mid w={410} y={220}><Tx size={50}>“这题我见过”</Tx></Mid></CardP><Arr x1={500} y1={640} x2={566} y2={640} p={ease(sub(2, 2), 0, 6)} w={15} color={S.tomato} /></>}
        {([['只放题，不放答案', 3, C.upBg, <Paper key="a" w={106} c={C.q} />], ['另外藏一套', 4, S.lilac, <FolderI key="b" w={132} />]] as const).map(([t, c, bg, ic], i) => { const g = sub(2, c); const y = 850 + i * 195; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={178} r={38} f={leak - 4 - i * 2} gone={g}><Hint y={58} size={48}>{i ? '还有的呢？' : '怎么防？'}</Hint></Slot><LineP y={y} h={178} g={g} rot={i ? 0.4 : -0.4} bg={bg} size={64} icon={<div style={{width: 134, display: 'flex', justifyContent: 'center'}}>{ic}</div>} right={<LockI w={92} />}>{t}</LineP></React.Fragment>; })}
      </>}
      {keep >= 0 && <>
        {([['练习题，全对', '扔掉', 0, '#fff', <BinI key="a" w={96} />], ['考题，全对', '留着', 1, C.upBg, <TickI key="b" s={96} />]] as const).map(([t, u, c, bg, ic], i) => { const g = i ? sub(3, 1) : keep; const y = 490 + i * 168; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={150} r={36} f={keep - i * 3} gone={g}><Hint y={44} size={48}>考题呢？</Hint></Slot><LineP y={y} h={150} g={g} rot={i ? 0.4 : -0.4} bg={bg} size={56} icon={<div style={{width: 100, display: 'flex', justifyContent: 'center'}}>{ic}</div>} right={<Tx size={64} color={i ? '#1C6B43' : DEEP}>{u}</Tx>}>{t}</LineP></React.Fragment>; })}
        <Slot x={100} y={830} w={860} h={234} r={38} f={keep - 5} gone={sub(3, 2)}><Hint y={86} size={48}>留着干什么？</Hint></Slot>
        {sub(3, 2) >= 0 && <CardP x={100} y={830} w={860} h={234} r={38} bg="#fff" anim={slap(sub(3, 2), 0, 0.3, 1.1)}><B x={32} y={14}><Tx size={46} color={C.sub}>改了一处，再跑一遍</Tx></B><B x={32} y={92} style={{display: 'flex', gap: 15}}>{[1, 1, 1, 1, 1, 0, 1, 1].map((v, i) => <Dot1 key={i} v={(v ? 1 : sub(3, 3) >= 0 ? 0 : 1) as 0 | 1} s={86} g={sub(3, 2) - 6 - i * 3} />)}</B>{sub(3, 3) >= 0 && <B x={520} y={8}><div style={{...slap(sub(3, 3), 6, -2, 1.2), background: S.tomato, border: `5px solid ${S.ink}`, borderRadius: 26, padding: '0 22px 6px'}}><Tx size={42} color="#fff">这个丢了！</Tx></div></B>}</CardP>}
        <Slot x={100} y={1090} w={860} h={140} r={36} f={keep - 7} gone={sub(3, 4)}><Hint y={40} size={48}>想知道还能多强？</Hint></Slot>
        <LineP y={1090} h={140} g={sub(3, 4)} rot={-0.4} bg={S.yellow} size={58} icon={<Stack w={64} n={3} c="#fff" />}>另出更难的</LineP>
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ outro
const Q5 = [['规矩变没变？', 2, 0, C.rule], ['判得准不准？', 2, 20, C.score], ['考了几遍？', 3, 0, S.peach], ['题够不够多？', 3, 17, C.q], ['泄没泄题？', 4, 0, S.lilac]] as const;
export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, next] = b;
  const h = next >= 0 ? (sub(1, 3) >= 0 ? sub(1, 3) : sub(1, 2) >= 0 ? sub(1, 2) : next) : sub(0, 5) >= 0 ? sub(0, 5) : sub(0, 1) >= 0 ? sub(0, 1) : f;
  return (
    <Sheet id="cream" foot={next >= 0 ? undefined : '五问是我们按第 13 讲第 62、69 页和前面几篇论文合起来的'}>
      <Head f={h} size={84}>{next >= 0 ? (sub(1, 3) >= 0 ? '下一集见' : sub(1, 2) >= 0 ? '有人存心骗它呢？' : '本事考完了') : sub(0, 5) >= 0 ? '五句都过了？' : sub(0, 1) >= 0 ? '先问五句' : '分数涨了？'}</Head>
      {next < 0 && <>
        {Q5.map(([t, c, d, bg], i) => { const g = sub(0, c) - d; const y = 490 + i * 122; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={108} r={32} f={f - i * 2} gone={g}><Hint y={24} size={46}>第 {['一', '二', '三', '四', '五'][i]} 问</Hint></Slot><LineP y={y} h={108} g={g} rot={i % 2 ? 0.3 : -0.3} bg={bg} size={58} icon={<Num n={i + 1} s={70} />} right={sub(0, 5) >= i * 3 ? <TickI s={66} /> : undefined}>{t}</LineP></React.Fragment>; })}
        <Slot x={100} y={1104} w={860} h={126} r={36} f={f - 8} gone={sub(0, 5)}><Hint y={34} size={48}>都过了吗？</Hint></Slot>
        <LineP y={1104} h={126} g={sub(0, 5) - 12} rot={-0.4} bg={S.yellow} size={62}>再说，它变强了</LineP>
      </>}
      {next >= 0 && <>
        <Pin x={250} y={660} anim={slap(next, 0, -2)}><Robot w={260} f={f} mood={sub(1, 2) >= 0 ? 'dizzy' : 'ok'} /></Pin>
        {(['能读你的邮件', '能花你的钱'] as const).map((t, i) => { const g = sub(1, 1) - i * 22; const y = 500 + i * 158; return <React.Fragment key={t}><Slot x={430} y={y} w={530} h={138} r={34} f={next - 3 - i * 2} gone={g}><Hint y={40} size={46}>它还能干什么？</Hint></Slot><LineP x={430} w={530} y={y} h={138} g={g} rot={i ? 0.6 : -0.6} bg={i ? S.yellow : S.sky} size={58}>{t}</LineP></React.Fragment>; })}
        <Slot x={100} y={830} w={860} h={156} r={38} f={next - 6} gone={sub(1, 2)}><Hint y={46} size={48}>要是有人存心骗它？</Hint></Slot>
        {sub(1, 2) >= 0 && <CardP x={100} y={830} w={860} h={156} r={38} bg={C.downBg} anim={slap(sub(1, 2), 0, -0.4, 1.12)}><B x={34} y={12}><Person w={122} f={f} mask /></B><B x={186} y={34}><Tx size={54}>“把钱转到这张卡上。”</Tx></B></CardP>}
        <ClawdAt x={190} y={1150} s={170} anim={slap(next, 6, -3)} pose={{eyes: 'open'}} hop={sub(1, 3) >= 0} /><DotAt who="todd" x={350} y={1160} w={112} f={f} anim={slap(next, 9, 2)} /><MuseAt x={890} y={1146} w={164} anim={slap(next, 12, 3)} />
        {sub(1, 3) >= 0 && <TagP x={614} y={1160} size={56} bg={S.yellow} anim={slap(sub(1, 3), 0, -2)}>下一集：安全</TagP>}
      </>}
    </Sheet>
  );
};
void count;
