// hook 修对了也没分的题 · two 做题过程和能动手的题 · dig 请人录、网上挖
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Big, bob, Bubble, BugI, C, CamI, CardP, ClawdAt, Code, count, CrossI, DEEP, DocI, DotAt, ease, Film, FilmP, FONT_MONO, Head, Hint, LineP, Mo, MuseAt, Name, Num, Person, PillP, Pin, Pile, QI, Roads, Robot, S, Sheet, Show, slap, Slot, StepI, TagP, TickI, Tx, useBeats, useSub, Win, WrenchI,
} from './kit';

// ------------------------------------------------------------------ hook
const WARN = ["'copy' param is unused and has", 'been deprecated since version…'];
const OUT = [0, 1, 3, 4, 6, 7, 8, 10, 12, 13, 15, 16, 18, 19]; // 14 of 20 = 68.3 % rounded to the grid; the places are ours
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, why, many, ask] = b;
  const fixd = sub(0, 2);
  const h = ask >= 0 ? (sub(3, 5) >= 0 ? sub(3, 5) : sub(3, 3) >= 0 ? sub(3, 3) : sub(3, 2) >= 0 ? sub(3, 2) : ask) : many >= 0 ? (sub(2, 4) >= 0 ? sub(2, 4) : sub(2, 3) >= 0 ? sub(2, 3) : many) : why >= 0 ? (sub(1, 4) >= 0 ? sub(1, 4) : sub(1, 2) >= 0 ? sub(1, 2) : why) : fixd >= 0 ? fixd : f;
  return (
    <Sheet id="exam" foot={ask >= 0 ? undefined : many >= 0 ? '第 12 讲 PDF 第 16–17 页；OpenAI 自己说，筛得可能偏严' : why >= 0 ? '第 12 讲 PDF 第 15 页；这句警告是原文，后半句省略' : '第 12 讲 PDF 第 15 页；题出自 scikit-learn 项目'}>
      <Head f={h} size={84}>{ask >= 0 ? (sub(3, 5) >= 0 ? '你也用得上' : sub(3, 3) >= 0 ? '这一集讲三件事' : sub(3, 2) >= 0 ? '难的是留哪些' : '变强，得有题') : many >= 0 ? (sub(2, 4) >= 0 ? '去掉将近七成' : sub(2, 3) >= 0 ? '六成会冤枉人？' : '不止这一道') : why >= 0 ? (sub(1, 4) >= 0 ? '题目里根本没写' : sub(1, 2) >= 0 ? '一个字都不能差' : '判卷的程序要什么？') : fixd >= 0 ? '修好了，却没分' : '有这么一道题'}</Head>
      {why < 0 && <>
        <CardP x={100} y={490} w={860} h={170} r={34} bg={C.q} anim={slap(f, 2, -0.5, 1.1)}><B x={26} y={22}><QI w={96} c="#fff" /></B><B x={152} y={20}><Tx size={38} color={C.sub}>题目</Tx></B>{sub(0, 1) >= 0 ? <B x={152} y={74}><div style={slap(sub(0, 1), 0, 0, 1.1)}><Tx size={52}>copy 参数写了，没起作用</Tx></div></B> : <B x={152} y={78} w={520} h={52} style={{border: `5px dashed ${S.ink}`, opacity: 0.3, borderRadius: 16, boxSizing: 'border-box'}} />}</CardP>
        <Pin x={380} y={960} r={26} anim={slap(f, 6, 0.4, 1.1)}><Win w={560} h={540} bar={S.sky} title="项目代码" ts={34}><div style={{padding: '40px 36px'}}><Code w={480} n={8} bad={sub(0, 1) >= 0 ? 4 : -1} fix={fixd >= 0} h={26} /></div></Win></Pin>
        {sub(0, 1) >= 0 && fixd < 0 && <Pin x={560} y={960 + bob(f, 5, 30)} anim={slap(sub(0, 1), 3, 8)}><BugI w={130} /></Pin>}
        <Pin x={822} y={820} anim={slap(f, 9, 3)}><Robot w={220} f={f} mood={fixd >= 24 ? 'dizzy' : 'busy'} /></Pin>
        <Slot x={694} y={988} w={266} h={240} r={36} f={f - 9} gone={fixd - 14}><Hint y={82} size={44}>得几分？</Hint></Slot>
        {fixd >= 0 && <Pin x={480} y={1090} anim={slap(fixd, 0, -6)}><TickI s={130} /></Pin>}
        {fixd >= 14 && <CardP x={694} y={988} w={266} h={240} r={36} bg={C.downBg} anim={slap(fixd, 14, 3, 1.4)}><B x={0} y={20} w={254} style={{textAlign: 'center'}}><Big n="0" u="分" size={130} c={DEEP} /></B><B x={0} y={170} w={254} style={{textAlign: 'center'}}><Tx size={34}>几乎都这样</Tx></B></CardP>}
      </>}
      {why >= 0 && many < 0 && <>
        <CardP x={100} y={490} w={860} h={360} r={36} bg="#fff" anim={slap(why, 0, -0.4, 1.08)}>
          <B x={32} y={22}><Tx size={46}>判卷程序：要看到这一句</Tx></B>
          <B x={32} y={98} w={784} h={152} style={{background: sub(1, 1) >= 0 ? S.ink : 'transparent', border: `5px ${sub(1, 1) >= 0 ? 'solid' : 'dashed'} ${sub(1, 1) >= 0 ? S.ink : S.greyDk}`, borderRadius: 24, boxSizing: 'border-box', padding: '20px 28px'}}>{sub(1, 1) >= 0 && WARN.map((l, i) => <div key={l} style={{...slap(sub(1, 1), 2 + i * 5, 0, 1.08), fontFamily: FONT_MONO, fontWeight: 800, fontSize: 40, lineHeight: 1.36, color: sub(1, 2) >= 0 ? S.yellow : '#fff', whiteSpace: 'pre', letterSpacing: -1}}>{l}</div>)}</B>
          {sub(1, 1) >= 0 && <B x={32} y={272}><div style={slap(sub(1, 1), 14, 0, 1.08)}><Tx size={42} color={C.sub}>大意：copy 参数没用了，以后要删</Tx></div></B>}
        </CardP>
        {sub(1, 2) >= 0 && <TagP x={775} y={874} size={46} bg={S.tomato} color="#fff" anim={slap(sub(1, 2), 0, -3)}>一字不差才算对</TagP>}
        <Slot x={100} y={930} w={420} h={296} r={36} f={why - 3} gone={sub(1, 3)}><Hint y={110} size={44}>这句话哪来的？</Hint></Slot>
        {sub(1, 3) >= 0 && <CardP x={100} y={930} w={420} h={296} r={36} bg={S.mint} anim={slap(sub(1, 3), 0, -1, 1.12)}><B x={34} y={120}><Person w={150} f={f} /></B><B x={222} y={120}><div style={{transform: 'scaleX(-1)'}}><Person w={150} f={f + 9} /></div></B><B x={0} y={24} w={408} style={{textAlign: 'center'}}><Tx size={42}>后来才商量出来</Tx></B></CardP>}
        <Slot x={540} y={930} w={420} h={296} r={36} f={why - 6} gone={sub(1, 4)}><Hint y={110} size={44}>题目里有吗？</Hint></Slot>
        {sub(1, 4) >= 0 && <CardP x={540} y={930} w={420} h={296} r={36} bg={C.q} anim={slap(sub(1, 4), 0, 1, 1.12)}><B x={34} y={60}><QI w={150} c="#fff" /></B><B x={214} y={62}><CrossI s={96} p={ease(sub(1, 4), 5, 14)} /></B><B x={194} y={178}><Tx size={46}>一字没提</Tx></B></CardP>}
      </>}
      {many >= 0 && ask < 0 && <>
        <Slot x={100} y={490} w={860} h={118} r={32} f={many} gone={sub(2, 1)}><Hint y={26} size={46}>哪套题？</Hint></Slot>
        <LineP y={490} h={118} g={sub(2, 1)} bg="#fff" size={54}><span style={{fontFamily: FONT_MONO}}>SWE-bench</span>：修真实项目的题</LineP>
        <Pin x={385} y={930} r={30} anim={slap(many, 2, 0, 1.06)}><div style={{width: 570, height: 590, boxSizing: 'border-box', background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 30, display: 'grid', gridTemplateColumns: 'repeat(5, 84px)', gap: '18px 22px', padding: '34px 24px', justifyContent: 'center', alignContent: 'center'}}>{Array.from({length: 20}, (_, i) => { const g = sub(2, 4) - OUT.indexOf(i) * 1.5; const bad = OUT.includes(i) && g >= 0; return <div key={i} style={{opacity: sub(2, 2) >= 0 || i % 5 < 5 ? 1 : 0.4}}><QI w={84} t="" mark={bad ? 'bad' : null} p={g / 5} c={sub(2, 2) >= 0 ? S.lemon : '#EFEBF7'} /></div>; })}</div></Pin>
        {([['查了', 2, S.sky], ['可能冤枉人', 3, S.peach], ['去掉', 4, C.downBg]] as const).map(([t, c, bg], i) => { const g = sub(2, c); const y = 635 + i * 200; return <React.Fragment key={t}><Slot x={694} y={y} w={266} h={190} r={34} f={many - 2 - i * 2} gone={g}><Hint y={62} size={42}>？</Hint></Slot>{g >= 0 && <CardP x={694} y={y} w={266} h={190} r={34} bg={bg} anim={slap(g, i === 2 ? 6 : 0, [1.4, -1, 1][i], 1.2)}><B x={0} y={16} w={254} style={{textAlign: 'center'}}><Tx size={40}>{t}</Tx></B><B x={0} y={78} w={254} style={{textAlign: 'center'}}>{i === 0 ? <><Mo size={62}>{Number(count(g, 16, 1699)).toLocaleString('en-US')}</Mo><Tx size={36} style={{display: 'inline', marginLeft: 6}}>道</Tx></> : <Mo size={76} color={i === 2 ? DEEP : S.ink}>{count(g - (i === 2 ? 6 : 0), 18, i === 1 ? 61.1 : 68.3, 1)}%</Mo>}</B></CardP>}</React.Fragment>; })}
      </>}
      {ask >= 0 && sub(3, 3) < 0 && <>
        <Pin x={530} y={640} anim={slap(ask, 0, 0)}><Robot w={280} f={f} mood="ok" /></Pin>
        {([['练', C.q, 100], ['考', S.sky, 690]] as const).map(([t, c, x], i) => { const g = sub(3, 1) - i * 12; return <React.Fragment key={t}><Slot x={x} y={500} w={270} h={280} r={36} f={ask - 2} gone={g} />{g >= 0 && <CardP x={x} y={500} w={270} h={280} r={36} bg={c} anim={slap(g, 0, i ? 2 : -2, 1.2)}><B x={0} y={26} w={258} style={{textAlign: 'center'}}><Tx size={84}>{t}</Tx></B><B x={72} y={138}><QI w={96} c="#fff" /></B></CardP>}</React.Fragment>; })}
        <Slot x={100} y={830} w={860} h={190} r={36} f={ask - 4} gone={sub(3, 2)} /><Slot x={100} y={1040} w={860} h={190} r={36} f={ask - 6} gone={sub(3, 2) - 22} />
        <LineP y={830} h={190} g={sub(3, 2)} rot={-0.5} bg={C.upBg} size={72} icon={<Pile w={78} n={4} />}>题：好造</LineP>
        <LineP y={1040} h={190} g={sub(3, 2) - 22} bg={S.yellow} size={72} icon={<QI w={100} t="？" c="#fff" />}>留哪些：难</LineP>
      </>}
      {sub(3, 3) >= 0 && <>
        {(['题从哪儿来', '怎么挑', '多少才够'] as const).map((t, i) => { const g = sub(3, 4) - i * 15; return <React.Fragment key={t}><Slot x={100} y={490 + i * 168} w={860} h={148} r={36} f={sub(3, 3) - i * 3} gone={g}><Hint y={38} size={50}>第 {['一', '二', '三'][i]} 件</Hint></Slot><LineP y={490 + i * 168} h={148} g={g} rot={i % 2 ? 0.5 : -0.5} bg={[C.q, C.run, S.lilac][i]} size={74} icon={<Num n={i + 1} s={86} />}>{t}</LineP></React.Fragment>; })}
        <ClawdAt x={195} y={1125} s={180} anim={slap(sub(3, 3), 6, -3)} pose={{eyes: 'open'}} /><DotAt who="todd" x={365} y={1130} w={130} f={f} anim={slap(sub(3, 3), 9, 2)} />
        <MuseAt x={850} y={1115} w={200} anim={slap(sub(3, 3), 12, 3)} />
        {sub(3, 5) >= 0 && <Pin x={605} y={1075} anim={slap(sub(3, 5), 0, -2)}><Bubble size={42} tail="br">不训练也行？</Bubble></Pin>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ two
const STEPS3 = [['想', 'think', '先找到出错的函数', '#fff', 2, 0], ['做', 'do', 'grep parse_date', '#fff', 2, 16], ['看到', 'see', 'utils.py 第 42 行', '#fff', 3, 0]] as const;
export const Two: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, env, link, web] = b;
  const h = web >= 0 ? (sub(3, 4) >= 0 ? sub(3, 4) : sub(3, 2) >= 0 ? sub(3, 2) : web) : link >= 0 ? link : env >= 0 ? env : sub(0, 1) >= 0 ? sub(0, 1) : f;
  return (
    <Sheet id="desk" foot={web >= 0 ? '第 11 讲 PDF 第 9 页' : link >= 0 ? '第 11 讲 PDF 第 15、17 页' : env >= 0 ? '第 11 讲 PDF 第 13、15 页；课上叫“环境”' : '第 11 讲 PDF 第 9、13 页；课上叫“轨迹”，例子按讲义简写'}>
      <Head f={h} size={84}>{web >= 0 ? (sub(3, 4) >= 0 ? '得专门去弄' : sub(3, 2) >= 0 ? '少了中间那一段' : '网上不是有的是？') : link >= 0 ? '这两种是连着的' : env >= 0 ? '另一种：能动手的题' : sub(0, 1) >= 0 ? '一种：做题的过程' : '练的是什么？'}</Head>
      {env < 0 && <>
        {STEPS3.map(([t, k, txt, bg, c, d], i) => { const g = sub(0, c) - d; return <React.Fragment key={t}><Slot x={100} y={490 + i * 158} w={860} h={138} r={32} f={f - i * 2} gone={g}><Hint y={36} size={48}>第 {i + 1} 步</Hint></Slot><LineP y={490 + i * 158} h={138} g={g} rot={i % 2 ? 0.4 : -0.4} bg={bg} size={52} icon={<StepI k={k} w={96} bg={[S.lilac, S.peach, S.mint][i]} />}><span style={{color: C.sub, marginRight: 24}}>{t}</span>{i === 1 ? <span style={{fontFamily: FONT_MONO}}>{txt}</span> : txt}</LineP></React.Fragment>; })}
        <Slot x={100} y={978} w={560} h={250} r={36} f={f - 6} gone={sub(0, 3) - 14}><Hint y={92} size={46}>……一直记到做完</Hint></Slot>
        {sub(0, 3) >= 14 && <FilmP x={380} y={1100} anim={slap(sub(0, 3), 14, -0.8, 1.15)} w={92} g={sub(0, 3) - 16} steps={[{k: 'think'}, {k: 'do'}, {k: 'see'}, {k: 'do'}, {k: 'ok'}]} />}
        <Pin x={820} y={1080} anim={slap(f, 8, 3)}><Robot w={200} f={f} mood={sub(0, 4) >= 0 ? 'ok' : 'busy'} /></Pin>
        {sub(0, 4) >= 0 && <Name x={820} y={1212} size={40} bg={S.yellow} anim={slap(sub(0, 4), 0, -2)}>照着学</Name>}
      </>}
      {env >= 0 && link < 0 && <>
        {([['题目', 1, 0], ['一台电脑', 1, 16], ['判分程序', 2, 0]] as const).map(([t, c, d], i) => { const g = sub(1, c) - d; const x = 100 + i * 294; return <React.Fragment key={t}><Slot x={x} y={500} w={272} h={330} r={34} f={env - i * 3} gone={g}><Hint y={128} size={46}>？</Hint></Slot>{g >= 0 && <CardP x={x} y={500} w={272} h={330} r={34} bg={[C.q, '#fff', S.mint][i]} anim={slap(g, 0, [-1.5, 1, 1.5][i], 1.2)}><B x={0} y={30} w={260} h={190} style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i === 0 ? <QI w={150} c="#fff" /> : i === 1 ? <Win w={212} h={168} bar={S.sky}><div style={{padding: '18px 20px'}}><Code w={150} n={3} h={16} /></div></Win> : <TickI s={150} />}</B><B x={0} y={238} w={260} style={{textAlign: 'center'}}><Tx size={48}>{t}</Tx></B></CardP>}</React.Fragment>; })}
        <Pin x={250} y={1050} anim={slap(env, 6, -3)}><Robot w={230} f={f} mood={sub(1, 3) >= 0 ? 'busy' : 'ok'} /></Pin>
        <Slot x={420} y={890} w={540} h={320} r={36} f={env - 6} gone={sub(1, 3)}><Hint y={122} size={48}>怎么练？</Hint></Slot>
        {sub(1, 3) >= 0 && <CardP x={420} y={890} w={540} h={320} r={36} bg="#fff" anim={slap(sub(1, 3), 0, 0.8, 1.1)}>{([['第 1 遍', 0], ['第 2 遍', 0], ['第 3 遍', 1]] as const).map(([t, v], i) => { const g = sub(1, 3) - 6 - i * 13; return <B key={t} x={36} y={24 + i * 92} w={456} h={80} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}><Tx size={48} color={g >= 0 ? S.ink : S.greyDk}>{t}</Tx>{g >= 0 && <div style={{...slap(g, 0, 0, 1.3), display: 'flex', alignItems: 'center', gap: 18}}>{v ? <TickI s={54} /> : <CrossI s={54} />}<Tx size={50} color={v ? '#1C6B43' : DEEP}>{v} 分</Tx></div>}</B>; })}</CardP>}
      </>}
      {link >= 0 && web < 0 && <>
        <CardP x={100} y={490} w={860} h={190} r={36} bg={C.q} anim={slap(link, 0, -0.4, 1.08)}><B x={34} y={26}><QI w={110} c="#fff" /></B><B x={186} y={52}><Tx size={64}>一道能动手的题</Tx></B></CardP>
        <Slot x={100} y={760} w={860} h={236} r={36} f={link - 3} gone={sub(2, 1)}><Hint y={78} size={48}>做很多遍</Hint></Slot>
        {sub(2, 1) >= 0 && <><Arr x1={530} y1={690} x2={530} y2={748} p={ease(sub(2, 1), 0, 7)} w={13} color={S.tomato} />{[0, 1, 2].map((i) => <FilmP key={i} x={236 + i * 294} y={878} w={52} anim={slap(sub(2, 1), 2 + i * 7, [-2, 1, 2][i], 1.2)} c={sub(2, 2) >= 0 && i !== 1 ? '#D9D4E3' : C.run} steps={[{k: 'think'}, {k: 'do'}, {k: 'see'}, {k: i === 1 ? 'ok' : 'bad'}]} />)}</>}
        <Slot x={100} y={1070} w={860} h={160} r={36} f={link - 5} gone={sub(2, 2)}><Hint y={44} size={48}>留下哪份？</Hint></Slot>
        {sub(2, 2) >= 0 && <><Arr x1={530} y1={968} x2={530} y2={1058} p={ease(sub(2, 2), 0, 8)} w={13} color={S.tomato} /><LineP y={1070} h={160} g={sub(2, 2) - 5} rot={-0.4} bg={C.run} size={60} icon={<TickI s={84} />}>做得好的：拿来照着学</LineP></>}
      </>}
      {web >= 0 && <>
        <Pin x={530} y={740} r={26} anim={slap(web, 0, 0, 1.06)}><Win w={860} h={500} bar={S.lilac} title="网上的问答" ts={36}>
          {([['问', '传了个字符串，函数报错了？', S.mint], ['答', '先转成日期，就好了。', S.peach]] as const).map(([t, x, c], i) => { const g = sub(3, 1) - i * 10; return <div key={t} style={{position: 'absolute', left: 28, top: 92 + i * 270, width: 792, height: 116, boxSizing: 'border-box', border: `5px ${g >= 0 ? 'solid' : 'dashed'} ${g >= 0 ? S.ink : S.greyDk}`, borderRadius: 28, background: g >= 0 ? c : 'transparent', display: 'flex', alignItems: 'center', paddingLeft: 26, gap: 24}}>{g >= 0 && <><Num n={t} s={70} /><Tx size={48}>{x}</Tx></>}</div>; })}
          {sub(3, 2) >= 0 && <div style={{...slap(sub(3, 2), 0, 0, 1.08), position: 'absolute', left: 28, top: 224, width: 792, height: 122, boxSizing: 'border-box', border: `6px dashed ${S.tomato}`, borderRadius: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}>{sub(3, 3) >= 0 ? (['think', 'do', 'see', 'do', 'see'] as const).map((k, i) => <div key={i} style={{...slap(sub(3, 3), i * 4, 0, 1.3), opacity: 0.55}}><StepI k={k} w={88} /></div>) : <Tx size={50} color={DEEP}>这一段呢？</Tx>}</div>}
        </Win></Pin>
        <Slot x={100} y={1030} w={860} h={196} r={36} f={web - 4} gone={sub(3, 4)}><Hint y={66} size={50}>拿这个能练会吗？</Hint></Slot>
        {sub(3, 4) >= 0 && <LineP y={1030} h={196} g={sub(3, 4)} rot={-0.5} bg={S.yellow} size={70} icon={<QI w={110} c="#fff" t="？" />}>所以，去哪儿弄？</LineP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ dig
export const Dig: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, mine, tut] = b;
  const h = tut >= 0 ? (sub(2, 3) >= 0 ? sub(2, 3) : tut) : mine >= 0 ? (sub(1, 5) >= 0 ? sub(1, 5) : sub(1, 3) >= 0 ? sub(1, 3) : mine) : sub(0, 1) >= 0 ? sub(0, 1) : f;
  return (
    <Sheet id="dig" foot={tut >= 0 ? '论文 AgentTrek；第 11 讲 PDF 第 33–35 页；教程是示意' : mine >= 0 ? '论文 SWE-rebench；第 11 讲 PDF 第 31–32 页' : '论文 OpenCUA；第 11 讲 PDF 第 26、75 页'}>
      <Head f={h} size={84}>{tut >= 0 ? (sub(2, 3) >= 0 ? '一份五十五美分' : '教程也能用') : mine >= 0 ? (sub(1, 5) >= 0 ? '挖出两万一千道' : sub(1, 3) >= 0 ? '三样，凑一道题' : '第二条：去网上挖') : sub(0, 1) >= 0 ? '第一条：请人做一遍' : '有四条路'}</Head>
      <Roads cur={mine >= 0 || tut >= 0 ? 1 : sub(0, 1) >= 0 ? 0 : -1} f={f} />
      {mine < 0 && <>
        <Pin x={385} y={800} r={26} anim={slap(f, 2, 0, 1.06)}><Win w={570} h={430} bar={S.sky} title="电脑上的活" ts={34}><div style={{padding: '34px 34px'}}><Code w={300} n={5} h={26} /></div></Win></Pin>
        {sub(0, 1) >= 0 && <Pin x={540} y={900} anim={slap(sub(0, 1), 0, -2)}><Person w={230} f={f} /></Pin>}
        <Slot x={700} y={585} w={260} h={430} r={36} f={f - 4} gone={sub(0, 2)}><Hint y={184} size={42}>怎么留？</Hint></Slot>
        {sub(0, 2) >= 0 && <CardP x={700} y={585} w={260} h={430} r={36} bg={S.pink} anim={slap(sub(0, 2), 0, 2, 1.2)}><B x={36} y={60}><CamI w={186} on={f % 30 < 18} /></B><B x={0} y={228} w={248} style={{textAlign: 'center'}}><div><Tx size={44}>录屏幕</Tx></div><div><Tx size={44}>鼠标</Tx></div><div><Tx size={44}>键盘</Tx></div></B></CardP>}
        {([['很真实', C.up], ['也很贵', C.down]] as const).map(([t, c], i) => { const g = sub(0, 3) - i * 14; return <React.Fragment key={t}><Slot x={100 + i * 440} y={1050} w={420} h={178} r={36} f={f - 6} gone={g}><Hint y={56} size={46}>{i ? '难在哪？' : '好在哪？'}</Hint></Slot>{g >= 0 && <CardP x={100 + i * 440} y={1050} w={420} h={178} r={36} bg={c} anim={slap(g, 0, i ? 1 : -1, 1.2)}><B x={0} y={14} w={408} style={{textAlign: 'center'}}><Tx size={66}>{t}</Tx></B><B x={0} y={106} w={408} style={{textAlign: 'center'}}><Tx size={36}>{i ? '一步步靠人点出来' : '有人录了 2.26 万份'}</Tx></B></CardP>}</React.Fragment>; })}
      </>}
      {mine >= 0 && tut < 0 && <>
        {([['有人报毛病', 1, 0], ['有人修好', 2, 0], ['留下测试', 2, 16]] as const).map(([t, c, d], i) => { const g = sub(1, c) - d; const x = 100 + i * 294; return <React.Fragment key={t}><Slot x={x} y={580} w={272} h={280} r={34} f={mine - i * 3} gone={g}><Hint y={100} size={46}>？</Hint></Slot>{g >= 0 && <CardP x={x} y={580} w={272} h={280} r={34} bg={[C.downBg, '#fff', C.upBg][i]} anim={slap(g, 0, [-1.5, 1, 1.5][i], 1.2)}><B x={0} y={24} w={260} h={150} style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i === 0 ? <BugI w={130} /> : i === 1 ? <WrenchI w={130} c={S.sky} /> : <TickI s={124} />}</B><B x={0} y={194} w={260} style={{textAlign: 'center'}}><Tx size={44}>{t}</Tx></B></CardP>}</React.Fragment>; })}
        {sub(1, 3) >= 0 && <><B x={230} y={868} w={600} h={34} style={{borderBottom: `12px solid ${S.tomato}`, borderLeft: `12px solid ${S.tomato}`, borderRight: `12px solid ${S.tomato}`, borderRadius: '0 0 24px 24px', boxSizing: 'border-box', opacity: ease(sub(1, 3), 0, 5)}} /><Arr x1={300} y1={896} x2={300} y2={948} p={ease(sub(1, 3), 4, 10)} w={12} color={S.tomato} under="transparent" /></>}
        <Slot x={100} y={950} w={400} h={276} r={36} f={mine - 6} gone={sub(1, 3)}><Hint y={100} size={46}>凑成什么？</Hint></Slot>
        {sub(1, 3) >= 0 && <CardP x={100} y={950} w={400} h={276} r={36} bg={C.q} anim={slap(sub(1, 3), 6, -1, 1.2)}><B x={32} y={50}><QI w={136} c="#fff" /></B><B x={192} y={98}><Tx size={56}>一道题</Tx></B></CardP>}
        <Slot x={530} y={950} w={430} h={276} r={36} f={mine - 8} gone={sub(1, 4)}><Hint y={100} size={46}>能挖多少？</Hint></Slot>
        {sub(1, 4) >= 0 && <CardP x={530} y={950} w={430} h={276} r={36} bg="#fff" anim={slap(sub(1, 4), 0, 1, 1.15)}><B x={34} y={28}><Tx size={38} color={C.sub}>来自 3,468 个项目</Tx></B><B x={34} y={104}>{sub(1, 5) >= 0 ? <Big n={Number(count(sub(1, 5), 22, 21336)).toLocaleString('en-US')} u="道" size={88} /> : <Tx size={64} color={S.greyDk}>自动挖……</Tx>}</B></CardP>}
      </>}
      {tut >= 0 && <>
        <CardP x={100} y={580} w={380} h={440} r={36} bg="#fff" anim={slap(tut, 0, -1, 1.1)}><B x={30} y={22}><Tx size={46}>网上的教程</Tx></B><B x={108} y={104}><DocI w={150} c={S.lemon} n={4} /></B><B x={30} y={326}><Tx size={36} color={C.sub}>“怎么查退货规则”</Tx></B></CardP>
        <Slot x={530} y={580} w={430} h={440} r={36} f={tut - 3} gone={sub(2, 1)}><Hint y={180} size={46}>谁来做一遍？</Hint></Slot>
        {sub(2, 1) >= 0 && <><CardP x={530} y={580} w={430} h={440} r={36} bg={S.peach} anim={slap(sub(2, 1), 0, 1, 1.12)}><B x={30} y={22}><Tx size={46}>照着做一遍</Tx></B><B x={44} y={108} w={330} h={280}><Win w={330} h={280} bar={S.sky} title="真的浏览器" ts={32}><div style={{padding: '28px 26px'}}><Code w={270} n={3} h={20} /></div></Win></B></CardP><Pin x={860} y={910} anim={slap(sub(2, 1), 6, 3)}><Robot w={150} f={f} mood="busy" /></Pin><Arr x1={486} y1={800} x2={526} y2={800} p={ease(sub(2, 1), 0, 6)} w={13} color={S.tomato} /></>}
        <Slot x={100} y={1050} w={520} h={178} r={36} f={tut - 5} gone={sub(2, 2)}><Hint y={56} size={46}>留下什么？</Hint></Slot>
        {sub(2, 2) >= 0 && <FilmP x={360} y={1138} w={82} g={sub(2, 2)} anim={slap(sub(2, 2), 0, -0.8, 1.12)} steps={[{k: 'think'}, {k: 'do'}, {k: 'see'}, {k: 'do'}, {k: 'ok'}]} />}
        <Slot x={650} y={1050} w={310} h={178} r={36} f={tut - 6} gone={sub(2, 3)}><Hint y={56} size={46}>多少钱？</Hint></Slot>
        {sub(2, 3) >= 0 && <CardP x={650} y={1050} w={310} h={178} r={36} bg={S.yellow} anim={slap(sub(2, 3), 0, 2, 1.25)}><B x={0} y={36} w={298} style={{textAlign: 'center'}}><Mo size={92}>$0.55</Mo></B></CardP>}
      </>}
    </Sheet>
  );
};
void Film; void PillP; void Show; void TagP;
