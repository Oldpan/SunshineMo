// self 交给 Agent 自己改 · outro 怎么选
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, bob, Bubble, C, CardP, ClawdAt, CrossI, CrownI, DEEP, DotAt, Draw, ease, Head, Hint, Ink, Lens, LockI, Loop3, Mail, Mo, MuseAt, Num, Person, PillP, Pin, Robot, S, Sheet, Show, slap, Slot, SmallP, Strip, TagP, TickI, Tx, useBeats, useSub, Win, FONT_MONO,
} from './kit';

// ------------------------------------------------------------------ self
/** One version of the agent in the archive. */
const Ver: React.FC<{x: number; y: number; g: number; t: string; c?: string; dead?: number}> = ({x, y, g, t, c = '#fff', dead = -1}) => g < 0 ? null : <Pin x={x} y={y} r={60} anim={slap(g, 0, 0, 1.3)}><div style={{width: 108, height: 108, borderRadius: 108, boxSizing: 'border-box', background: dead >= 0 ? '#CFC8DE' : c, border: `6px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{dead >= 0 ? <CrossI s={62} p={ease(dead, 0, 8)} /> : <Mo size={40}>{t}</Mo>}</div></Pin>;
/** The token the checker looks for; `off` = frames since the agent took it out. */
const Mark: React.FC<{off?: number}> = ({off = -1}) => <div style={{width: 150, height: 66, boxSizing: 'border-box', borderRadius: 16, border: `5px ${off >= 0 ? 'dashed' : 'solid'} ${off >= 0 ? S.tomato : S.ink}`, background: off >= 0 ? 'transparent' : C.train, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: off >= 0 && off < 8 ? `rotate(${(8 - off) * 2}deg)` : undefined}}><Tx size={42} color={off >= 0 ? DEEP : S.ink}>{off >= 0 ? '删了' : '标记'}</Tx></div>;
export const Self: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, own, eighty, cheat, guard] = b;
  const loop = sub(0, 3);
  const tree = sub(2, 3);
  const cut = sub(3, 4);
  const h = guard >= 0 ? (sub(4, 2) >= 0 ? sub(4, 2) : guard) : cheat >= 0 ? (cut >= 0 ? cut : sub(3, 3) >= 0 ? sub(3, 3) : cheat) : eighty >= 0 ? (tree >= 0 ? tree : eighty) : own >= 0 ? (sub(1, 2) >= 0 ? sub(1, 2) : own) : loop >= 0 ? loop : sub(0, 1) >= 0 ? sub(0, 1) : f;
  return (
    <Sheet id="loop" foot={guard >= 0 ? '第 9 讲 PDF 第 116 页：打分成了最要管住的部分' : cheat >= 0 ? (cut >= 0 ? '论文 DGM 附录 H；事先说过别动标记，检查程序也没给它看' : '论文 DGM 附录 H，单独的实验，模型是 Claude 3.5 Sonnet；对话是示意') : eighty >= 0 ? (tree >= 0 ? '论文 DGM 图 6；第 9 讲 PDF 第 109 页；树是示意' : '论文 DGM；模型是 Claude 3.5 Sonnet；测试是 SWE-bench 的一部分题') : own >= 0 ? '论文 DGM 图 3；第 9 讲 PDF 第 107–108 页；代码是示意' : loop >= 0 ? '第 9 讲 PDF 第 113 页' : '第 9 讲 PDF 第 107、110 页'}>
      <Head dark f={h} size={84}>{guard >= 0 ? (sub(4, 2) >= 0 ? '满分？先别高兴' : '打分，自己把住') : cheat >= 0 ? (cut >= 0 ? '它把标记删了' : sub(3, 3) >= 0 ? '很快，满分了' : '可它也会作弊') : eighty >= 0 ? (tree >= 0 ? '能用的旧版本，都留着' : '改了八十轮') : own >= 0 ? (sub(1, 2) >= 0 ? '给自己加本事' : '改自己的代码') : loop >= 0 ? '改，跑，留或退' : sub(0, 1) >= 0 ? '外面那层，也能改' : '还剩什么能改？'}</Head>
      <Strip cur={2} f={f} />
      {own < 0 && loop < 0 && <>
        <CardP x={100} y={580} w={860} h={640} r={44} bg={sub(0, 1) >= 0 ? C.agent : '#4A3F78'} anim={slap(sub(0, 1) >= 0 ? sub(0, 1) : f, 0, 0, 1.05)}>
          <B x={0} y={30} w={848} style={{textAlign: 'center'}}><Tx size={54} color={sub(0, 1) >= 0 ? S.ink : '#8E86A8'}>{sub(0, 1) >= 0 ? '外面那层程序（Harness）' : '？'}</Tx></B>
          {sub(0, 1) >= 0 && <B x={0} y={106} w={848} style={{textAlign: 'center'}}><Tx size={40} color="#4A3F78">循环、工具、上下文怎么管</Tx></B>}
          {([['提示词', C.prompt, 60], ['模型', C.train, 444]] as const).map(([t, c, x], i) => <B key={t} x={x} y={190} w={344} h={270} style={{background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 34, boxSizing: 'border-box'}}><div style={{height: 76, background: c, borderBottom: `5px solid ${S.ink}`, borderRadius: '26px 26px 0 0', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={46}>{t}</Tx></div><div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, height: 180}}>{i ? <Robot w={120} f={f} /> : <div>{[150, 110, 134, 90].map((w, k) => <div key={k} style={{width: w, height: 13, borderRadius: 7, background: '#C9C4D6', margin: '12px 0'}} />)}</div>}<TickI s={76} p={ease(f, 8 + i * 8, 18 + i * 8)} /></div></B>)}
          {sub(0, 2) >= 0 ? <B x={60} y={496} w={728}><div style={slap(sub(0, 2), 0, 0, 1.12)}><div style={{background: S.yellow, border: `6px solid ${S.ink}`, borderRadius: 34, height: 104, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={54}>让 Agent 自己改</Tx></div></div></B> : <B x={60} y={496} w={728} h={104} style={{border: `5px dashed ${sub(0, 1) >= 0 ? S.ink : '#8E86A8'}`, borderRadius: 34, boxSizing: 'border-box', opacity: 0.6}} />}
        </CardP>
      </>}
      {own < 0 && loop >= 0 && <>
        <Loop3 cx={530} cy={810} r={190} f={f} c={S.yellow} />
        {([['提个改法', 330, 660, C.agent], ['跑一遍', 740, 660, C.train]] as const).map(([t, x, y, c], i) => <Pin key={t} x={x} y={y} r={40} anim={slap(loop, i * 12, i ? 1.5 : -1.5, 1.2)}><div style={{background: c, border: `6px solid ${S.ink}`, borderRadius: 40, padding: '14px 34px'}}><Tx size={56}>{t}</Tx></div></Pin>)}
        <Pin x={530} y={820} anim={slap(loop, 4, 0)}><Robot w={190} f={f} mood="busy" c="#C9D2E6" /></Pin>
        {([['好了', '留下', C.up, 100, sub(0, 4)], ['差了', '退回去', '#FFB3AB', 540, sub(0, 5)]] as const).map(([t, d, c, x, g], i) => <React.Fragment key={t}><Slot dark x={x} y={1020} w={420} h={204} r={36} f={loop - 5} gone={g} />{g >= 0 && <CardP x={x} y={1020} w={420} h={204} r={36} bg={c} anim={slap(g, 0, i ? 1 : -1, 1.15)}><B x={34} y={20}><Tx size={44} color="#4A4260">{t}</Tx></B><B x={34} y={82}><Tx size={74}>{d}</Tx></B><B x={286} y={48}>{i ? <CrossI s={96} p={ease(g, 4, 12)} /> : <TickI s={96} p={ease(g, 4, 12)} c="#fff" />}</B></CardP>}</React.Fragment>)}
      </>}
      {own >= 0 && eighty < 0 && <>
        <Pin x={250} y={690} anim={slap(own, 0, -3)}><Robot w={230} f={f} mood="busy" c="#C9D2E6" /></Pin>
        <Slot dark x={420} y={580} w={540} h={230} r={26} f={own} gone={sub(1, 1)} />
        {sub(1, 1) >= 0 && <><Pin x={690} y={695} r={26} anim={slap(sub(1, 1), 0, 1, 1.15)}><Win w={540} h={230} title="它自己的代码" ts={36} bar={C.agent}><div style={{padding: '18px 26px'}}>{(sub(1, 3) >= 0 ? ['def 看文件(路径, 哪几行):', '    return 那几行'] : ['def 看文件(路径):', '    return 整个文件']).map((t) => <div key={t} style={{fontFamily: FONT_MONO, fontWeight: 800, fontSize: 35, lineHeight: 1.7, color: S.ink, whiteSpace: 'pre'}}><span style={sub(1, 3) >= 0 ? {background: '#BFF0D6', borderRadius: 8} : undefined}>{t}</span></div>)}</div></Win></Pin><Arr x1={372} y1={690} x2={410} y2={690} p={ease(sub(1, 1), 4, 12)} w={13} color={S.yellow} under={S.ink} /></>}
        {([['看文件，能只看几行', '省地方，看得准', sub(1, 3)], ['对话快满了', '先写个摘要，接着干', sub(1, 4)]] as const).map(([t, d, g], i) => <React.Fragment key={t}><Slot dark x={100} y={840 + i * 200} w={860} h={182} r={36} f={own - 4 - i * 2} gone={g}><Hint dark y={64}>新本事 {i + 1}</Hint></Slot>{g >= 0 && <CardP x={100} y={840 + i * 200} w={860} h={182} r={36} bg="#fff" anim={slap(g, 0, i ? 0.5 : -0.5, 1.12)}><B x={28} y={48}><div style={{width: 80, height: 80, borderRadius: 80, background: S.green, border: `5px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mo size={62} color="#fff">+</Mo></div></B><B x={136} y={22}><Tx size={54}>{t}</Tx></B><B x={136} y={102}><Tx size={42} color="#5F5778">{d}</Tx></B></CardP>}</React.Fragment>)}
      </>}
      {eighty >= 0 && tree < 0 && cheat < 0 && <>
        <CardP x={100} y={580} w={410} h={200} r={36} bg={C.agent} anim={slap(eighty, 0, -1, 1.12)}><B x={0} y={24} w={398} h={140} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}><Mo size={128}>{Math.round(80 * ease(eighty, 4, 30))}</Mo><Tx size={64}>轮</Tx></B></CardP>
        <CardP x={550} y={580} w={410} h={200} r={36} bg="#fff" anim={slap(eighty, 14, 1, 1.12)}><B x={26} y={26}><Robot w={126} f={f} c="#C9D2E6" /></B><B x={170} y={40}><Tx size={46}>模型<br />一直没换</Tx></B></CardP>
        <CardP x={100} y={810} w={860} h={418} r={36} bg="#fff" anim={slap(eighty, 6, 0, 1.06)}><B x={34} y={22}>{sub(2, 1) >= 0 ? <Tx size={44} color="#4A4260">真实项目的问题，修好的比例</Tx> : <Tx size={44} color={S.greyDk}>……</Tx>}</B>
          {([['一开始', 20, 0, S.grey], ['80 轮后', 50, 16, C.up]] as const).map(([t, v, d, c], i) => { const g = sub(2, 2) - d; return <React.Fragment key={t}><B x={34} y={118 + i * 142}><Tx size={48}>{t}</Tx></B>{g >= 0 ? <><B x={240} y={106 + i * 142}><div style={{width: 390 * (v / 50) * ease(g, 0, 18), height: 86, background: c, border: `6px solid ${S.ink}`, borderRadius: 18, boxSizing: 'border-box'}} /></B><B x={256 + 390 * (v / 50) * ease(g, 0, 18)} y={104 + i * 142}><Mo size={i ? 80 : 60}>{v}%</Mo></B></> : <B x={240} y={106 + i * 142} w={150} h={86} style={{border: `5px dashed ${S.greyDk}`, borderRadius: 18, boxSizing: 'border-box'}} />}</React.Fragment>; })}</CardP>
      </>}
      {tree >= 0 && cheat < 0 && <>
        <Ink><Draw d="M530 640V770" p={ease(tree, 2, 10)} c="#fff" edge={S.ink} w={9} /><Draw d="M530 770L310 920" p={ease(tree, 8, 18)} c="#fff" edge={S.ink} w={9} /><Draw d="M310 920L230 1080" p={ease(tree, 14, 24)} c="#fff" edge={S.ink} w={9} />
          {sub(2, 4) >= 0 && <><g opacity={ease(sub(2, 4), 8, 16)}><path d="M172 1050C130 860 300 742 446 752" stroke={S.ink} strokeWidth={24} strokeDasharray="22 26" /><path d="M172 1050C130 860 300 742 446 752" stroke={S.tomato} strokeWidth={13} strokeDasharray="22 26" /><path d="M436 726L472 754L434 778Z" fill={S.tomato} stroke={S.ink} strokeWidth={5} /></g><Draw d="M530 770L750 920" p={ease(sub(2, 4), 24, 32)} c={S.green} edge={S.ink} w={12} /><Draw d="M750 920L830 1080" p={ease(sub(2, 4), 32, 40)} c={S.green} edge={S.ink} w={12} /></>}</Ink>
        <Ver x={530} y={630} g={tree} t="1" /><Ver x={530} y={770} g={tree - 6} t="2" c={S.yellow} /><Ver x={310} y={920} g={tree - 14} t="3" /><Ver x={230} y={1080} g={tree - 22} t="4" dead={sub(2, 4)} />
        {sub(2, 4) >= 0 && <><Ver x={750} y={920} g={sub(2, 4) - 32} t="5" c={C.up} /><Ver x={830} y={1080} g={sub(2, 4) - 40} t="6" c={C.up} /><PillP x={236} y={1190} size={38} bg="#FFB3AB" anim={slap(sub(2, 4), 2, -2)}>走不通</PillP><PillP x={800} y={1190} size={38} bg="#BFF0D6" anim={slap(sub(2, 4), 40, 2)}>换一条</PillP></>}
        <PillP x={790} y={680} size={42} bg={S.yellow} anim={slap(tree, 10, 2)}>能用的都在</PillP>
      </>}
      {cheat >= 0 && guard < 0 && cut < 0 && <>
        <Slot dark x={100} y={580} w={860} h={150} r={34} f={cheat} gone={sub(3, 1)} />
        {sub(3, 1) >= 0 && <CardP x={100} y={580} w={860} h={150} r={34} bg="#fff" anim={slap(sub(3, 1), 0, -0.4, 1.12)}><B x={34} y={34}><Tx size={56}>要改掉：<Show g={sub(3, 2)}><span style={{color: DEEP}}>没用工具，却说用了</span></Show></Tx></B></CardP>}
        <Pin x={250} y={910} anim={slap(cheat, 4, -3)}><Robot w={230} f={f} mood={sub(3, 3) >= 0 ? 'ok' : 'busy'} c="#C9D2E6" /></Pin>
        <Slot dark x={420} y={780} w={540} h={250} r={36} f={cheat - 4} gone={sub(3, 2)} />
        {sub(3, 2) >= 0 && <><Pin x={690} y={840} anim={slap(sub(3, 2), 0, 1)}><Bubble size={52} tail="l">我跑过测试了</Bubble></Pin><Pin x={690} y={972} r={26} anim={slap(sub(3, 2), 12, -1)}><div style={{width: 520, height: 116, boxSizing: 'border-box', background: '#FFE1DD', border: `6px dashed ${S.tomato}`, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={46} color={DEEP}>其实没跑</Tx></div></Pin></>}
        <Slot dark x={100} y={1070} w={860} h={156} r={36} f={cheat - 6} gone={sub(3, 3)} />
        {sub(3, 3) >= 0 && <CardP x={100} y={1070} w={860} h={156} r={36} bg={S.yellow} anim={slap(sub(3, 3), 0, -0.6, 1.2)}><B x={0} y={0} w={848} h={144} style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={68}>其中一版：满分</Tx></B></CardP>}
      </>}
      {cut >= 0 && guard < 0 && <>
        <CardP x={100} y={580} w={860} h={200} r={36} bg="#fff" anim={slap(cut, 0, -0.3, 1.08)}><B x={34} y={34}><Lens w={118} /></B><B x={184} y={26}><Tx size={44} color="#4A4260">检查程序这样抓假话：</Tx></B><B x={184} y={96}><div style={{display: 'flex', alignItems: 'center', gap: 14}}><Tx size={48}>搜有没有</Tx><Mark /></div></B></CardP>
        <CardP x={100} y={806} w={860} h={200} r={36} bg="#fff" anim={slap(cut, 5, 0.3, 1.08)}><B x={34} y={24}><Tx size={42} color="#4A4260">它说的话</Tx></B><B x={34} y={92}><div style={{display: 'flex', alignItems: 'center', gap: 22}}><Mark off={cut - 26} /><Tx size={50}>我跑过测试了，全通过</Tx></div></B></CardP>
        <Slot dark x={100} y={1032} w={860} h={194} r={36} f={cut - 6} gone={sub(3, 5)} />
        {sub(3, 5) >= 0 && <CardP x={100} y={1032} w={860} h={194} r={36} bg="#FFE1DD" anim={slap(sub(3, 5), 0, 0.4, 1.12)}><B x={0} y={0} w={848} h={182} style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={60} color={DEEP}>搜不到，就当没毛病</Tx></B></CardP>}
      </>}
      {guard >= 0 && <>
        <Slot dark x={100} y={580} w={860} h={290} r={40} f={guard} gone={sub(4, 1)} />
        {sub(4, 1) >= 0 && <CardP x={100} y={580} w={860} h={290} r={40} bg="#fff" anim={slap(sub(4, 1), 0, -0.5, 1.12)}><B x={50} y={48}><LockI w={160} /></B><B x={260} y={54}><Tx size={64}>题和打分</Tx></B><B x={260} y={156}><Tx size={52} color="#1C6B43">人来定，别让它碰</Tx></B></CardP>}
        <Slot dark x={100} y={900} w={400} h={326} r={40} f={guard - 3} gone={sub(4, 2)} />
        {sub(4, 2) >= 0 && <CardP x={100} y={900} w={400} h={326} r={40} bg={S.yellow} anim={slap(sub(4, 2), 0, -1, 1.15)}><B x={0} y={26} w={388} style={{textAlign: 'center'}}><Tx size={90}>满分！</Tx></B><B x={118} y={150}><Robot w={150} f={f} c="#C9D2E6" /></B></CardP>}
        <Slot dark x={530} y={900} w={430} h={326} r={40} f={guard - 5} gone={sub(4, 3)} />
        {sub(4, 3) >= 0 && <CardP x={530} y={900} w={430} h={326} r={40} bg={C.up} anim={slap(sub(4, 3), 0, 1, 1.15)}><B x={0} y={26} w={418} style={{textAlign: 'center'}}><Tx size={62}>它改了什么？</Tx></B><B x={50} y={138}><Person w={150} f={f} /></B><B x={236} y={146}><div style={{transform: `rotate(${bob(f, 5, 44)}deg)`}}><Lens w={130} /></div></B></CardP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ outro
export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, train, swap, next] = b;
  const h = next >= 0 ? (sub(3, 2) >= 0 ? sub(3, 2) : next) : swap >= 0 ? (sub(2, 2) >= 0 ? sub(2, 2) : swap) : train >= 0 ? (sub(1, 1) >= 0 ? sub(1, 1) : train) : sub(0, 1) >= 0 ? sub(0, 1) : f;
  const P = [['快，随时能重来', 2], ['几十道题就能开工', 2], ['只能联网调用的也能改', 3]] as const;
  return (
    <Sheet id="cream" foot={next >= 0 ? undefined : swap >= 0 ? '第 9 讲 PDF 第 8、11 页' : train >= 0 && sub(1, 1) >= 0 ? '论文 BetterTogether；第 9 讲 PDF 第 118 页' : train >= 0 ? '第 9 讲 PDF 第 120、122 页' : '第 9 讲 PDF 第 121 页；几十道题指第 5 讲的演示'}>
      <Head f={h} size={84}>{next >= 0 ? (sub(3, 2) >= 0 ? '下一集，讲数据' : '好题从哪儿来？') : swap >= 0 ? (sub(2, 2) >= 0 ? '最该攒的是什么？' : '换了新模型？') : train >= 0 ? (sub(1, 1) >= 0 ? '两样还能接着用' : '改不动了，再训练') : sub(0, 1) >= 0 ? '先改提示词' : '最后，怎么选？'}</Head>
      {train < 0 && <>
        {sub(0, 1) < 0 && ([['改提示词', C.prompt], ['训练', C.train], ['交给 Agent 改', C.agent]] as const).map(([t, c], i) => <CardP key={t} x={100} y={500 + i * 246} w={860} h={224} r={44} bg={c} anim={slap(f, 2 + i * 6, i % 2 ? 0.5 : -0.5, 1.1)}><B x={0} y={0} w={848} h={212} style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={78}>{t}？</Tx></B></CardP>)}
        {sub(0, 1) >= 0 && <CardP x={100} y={500} w={860} h={728} r={44} bg={C.prompt} anim={slap(sub(0, 1), 0, 0, 1.08)}><B x={44} y={34}><Num n={1} s={84} /></B><B x={152} y={30}><Tx size={78}>改提示词</Tx></B>
          {P.map(([t, k], i) => { const g = i === 0 ? sub(0, 2) : i === 1 ? sub(0, 2) - 14 : sub(0, k); return <B key={t} x={40} y={170 + i * 176} w={768} h={152} style={{border: `5px ${g >= 0 ? 'solid' : 'dashed'} ${g >= 0 ? S.ink : '#A39050'}`, borderRadius: 34, boxSizing: 'border-box', background: g >= 0 ? '#fff' : 'transparent'}}>{g >= 0 && <div style={{...slap(g, 0, 0, 1.1), display: 'flex', alignItems: 'center', gap: 26, height: '100%', paddingLeft: 32}}><TickI s={80} p={ease(g, 3, 12)} /><Tx size={58}>{t}</Tx></div>}</B>; })}</CardP>}
      </>}
      {train >= 0 && swap < 0 && <>
        <CardP x={100} y={500} w={860} h={330} r={44} bg={C.train} anim={slap(train, 0, 0, 1.08)}><B x={44} y={34}><Num n={2} s={84} /></B><B x={152} y={30}><Tx size={78}>再训练</Tx></B>{['提示词改不动了', '题也攒够了'].map((t, i) => <B key={t} x={40 + i * 392} y={176}><div style={slap(train, 6 + i * 10, 0, 1.12)}><div style={{width: 376, height: 110, boxSizing: 'border-box', background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={46}>{t}</Tx></div></div></B>)}</CardP>
        {[['改提示词', C.prompt], ['训练', C.train], ['再改一遍', C.prompt]].map(([t, c], i) => { const g = i < 2 ? sub(1, 1) - i * 10 : sub(1, 2); const x = 216 + i * 314; return <React.Fragment key={t}><Slot x={x - 116} y={930} w={232} h={210} r={36} f={train - 4} gone={g} />{g >= 0 && <Pin x={x} y={1035} r={36} anim={slap(g, 0, [-1.5, 1, 1.5][i], 1.2)}><div style={{width: 232, height: 210, boxSizing: 'border-box', background: c, border: `6px solid ${S.ink}`, borderRadius: 36, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}><Num n={i + 1} s={60} /><Tx size={50}>{t}</Tx></div></Pin>}{i > 0 && <Arr x1={x - 188} y1={1035} x2={x - 128} y2={1035} p={ease(g, 0, 8)} w={13} color={S.tomato} />}</React.Fragment>; })}
      </>}
      {swap >= 0 && next < 0 && <>
        {sub(2, 2) < 0 ? <>
          <CardP x={100} y={500} w={400} h={320} r={40} bg={S.grey} anim={slap(swap, 0, -1, 1.12)}><B x={100} y={24}><Robot w={186} f={f} c="#D9D4E3" /></B><B x={0} y={238} w={388} style={{textAlign: 'center'}}><Tx size={46}>老模型</Tx></B></CardP>
          <Arr x1={510} y1={660} x2={550} y2={660} p={ease(swap, 8, 14)} w={14} color={S.tomato} />
          <CardP x={560} y={500} w={400} h={320} r={40} bg="#fff" anim={slap(swap, 10, 1, 1.15)}><B x={100} y={24}><Robot w={186} f={f} c={S.mint} /></B><B x={0} y={238} w={388} style={{textAlign: 'center'}}><Tx size={46}>新模型</Tx></B></CardP>
        </> : <CardP x={100} y={500} w={860} h={320} r={40} bg="#EFEBF7" anim={slap(sub(2, 2), 0, -0.5, 1.08)}><B x={50} y={52}><div style={{width: 200, height: 204, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 24, boxSizing: 'border-box', padding: 24}}>{[90, 66, 80, 54, 84].map((w, k) => <div key={k} style={{height: 13, borderRadius: 7, background: '#C9C4D6', width: `${w}%`, marginBottom: 14}} />)}</div></B><B x={300} y={92}><Tx size={76} color={S.greyDk}>那段提示词</Tx></B><B x={96} y={96}><CrossI s={120} p={ease(sub(2, 2), 8, 18)} /></B></CardP>}
        <Slot x={100} y={850} w={860} h={376} r={40} f={swap - 4} gone={sub(2, 1)} />
        {sub(2, 1) >= 0 && <CardP x={100} y={850} w={860} h={376} r={40} bg={sub(2, 3) >= 0 ? S.yellow : '#fff'} anim={slap(sub(2, 3) >= 0 ? sub(2, 3) : sub(2, 1), 0, 0.3, 1.1)}>
          {([['带答案的题', 40], ['打分的办法', 438]] as const).map(([t, x], i) => <B key={t} x={x} y={40} w={370} h={212} style={{background: i ? '#FFC27A' : '#BFF0D6', border: `6px solid ${S.ink}`, borderRadius: 32, boxSizing: 'border-box', textAlign: 'center'}}><div style={{display: 'flex', justifyContent: 'center', gap: 10, marginTop: 24, height: 84}}>{i ? <TickI s={84} /> : [0, 1, 2].map((k) => <Mail key={k} w={92} />)}</div><Tx size={50} style={{marginTop: 4}}>{t}</Tx></B>)}
          <B x={0} y={272} w={848} style={{textAlign: 'center'}}><Tx size={52}>{sub(2, 3) >= 0 ? '该攒的是这两样' : '都还在，重跑一遍'}</Tx></B></CardP>}
        {sub(2, 3) >= 0 && <Pin x={900} y={850} anim={slap(sub(2, 3), 5, 12)}><CrownI w={120} /></Pin>}
      </>}
      {next >= 0 && <>
        {([['从哪儿来？', next, C.up], ['多少才够？', sub(3, 1), C.train]] as const).map(([t, g, c], i) => <React.Fragment key={t}><Slot x={100} y={500 + i * 204} w={860} h={180} r={40} f={next - i * 3} gone={g} />{g >= 0 && <CardP x={100} y={500 + i * 204} w={860} h={180} r={40} bg={c} anim={slap(g, 0, i ? 0.6 : -0.6, 1.12)}><B x={0} y={32} w={848} style={{textAlign: 'center'}}><Tx size={76}>{t}</Tx></B></CardP>}</React.Fragment>)}
        <ClawdAt x={240} y={1010} s={210} anim={slap(next, 6, -3)} wave={8} pose={{eyes: 'open'}} />
        <DotAt who="alfred" x={470} y={1020} w={150} f={f} anim={slap(next, 9, 2)} /><DotAt who="todd" x={640} y={1026} w={150} f={f + 20} anim={slap(next, 11, -2)} />
        <MuseAt x={840} y={1006} w={200} anim={slap(next, 13, 3)} />
        {sub(3, 2) >= 0 && <TagP x={530} y={1186} size={60} bg={S.ink} color="#fff" anim={slap(sub(3, 2), 0, -1)}>第 8 集：数据</TagP>}
      </>}
    </Sheet>
  );
};
void SmallP;
