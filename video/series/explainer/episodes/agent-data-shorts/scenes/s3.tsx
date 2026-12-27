// audit 第三关查过程 · fail 做错的也有用 · few 两篇论文说法相反
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Bars, Big, bob, Bubble, C, CamI, CardP, ClawdAt, count, CrossI, DEEP, DocI, DotAt, ease, Film, FilmP, FolderI, FONT_MONO, Head, Hint, LineP, Mo, MuseAt, Name, Num, Person, Pile, Pin, QI, Robot, S, Sheet, slap, Slot, StepI, Steps, TagP, TickI, Tx, useBeats, useSub, Win,
} from './kit';

// ------------------------------------------------------------------ audit
const HIST = [['上个月', '改了首页颜色', 0], ['现在，要修的就是它', '登录报错，还没修', 0], ['后来的，忘了删', '登录报错：已修好', 1]] as const;
const LV = [92, 104, 112, 122, 132, 140], LC = [90, 98, 100, 92, 78, 66];
const line = (v: number[], p: number) => v.slice(0, Math.max(2, Math.ceil(p * v.length))).map((y, i) => `${60 + i * 140},${250 - (y - 50) * 2.1}`).join(' ');
export const Audit: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, copy, rise, mon, cot, best] = b;
  const h = best >= 0 ? (sub(5, 4) >= 0 ? sub(5, 4) : sub(5, 2) >= 0 ? sub(5, 2) : sub(5, 1) >= 0 ? sub(5, 1) : best) : cot >= 0 ? (sub(4, 4) >= 0 ? sub(4, 4) : sub(4, 1) >= 0 ? sub(4, 1) : cot) : mon >= 0 ? (sub(3, 5) >= 0 ? sub(3, 5) : sub(3, 2) >= 0 ? sub(3, 2) : mon) : rise >= 0 ? (sub(2, 2) >= 0 ? sub(2, 2) : rise) : copy >= 0 ? (sub(1, 3) >= 0 ? sub(1, 3) : copy) : f;
  return (
    <Sheet id="audit" foot={best >= 0 ? '论文 SWE-Prime；第 12 讲 PDF 第 42–44 页；步骤是示意' : cot >= 0 ? 'OpenAI；第 11 讲 PDF 第 63–64 页；想法是示意' : mon >= 0 ? '论文 Verification Horizon 表 3，三套题平均；第 12 讲第 41 页' : rise >= 0 ? '论文 Verification Horizon 图 5；第 12 讲第 40 页；曲线是示意' : copy >= 0 ? 'SWE-bench 的旧漏洞；第 11 讲 PDF 第 60 页；记录是示意' : '第 12 讲 PDF 第 36 页'}>
      <Head dark f={h} size={84}>{best >= 0 ? (sub(5, 4) >= 0 ? '比全拿来学还强' : sub(5, 2) >= 0 ? '再挑一挑过程' : sub(5, 1) >= 0 ? '有的绕了一大圈' : '对，也分好坏') : cot >= 0 ? (sub(4, 4) >= 0 ? '它学会了藏' : sub(4, 1) >= 0 ? '想法，看但别罚' : '它的想法呢？') : mon >= 0 ? (sub(3, 5) >= 0 ? '老实做对的' : sub(3, 2) >= 0 ? '靠捷径做对的' : '那就加个监考') : rise >= 0 ? (sub(2, 2) >= 0 ? '老实做对的，少了' : '要是不管呢？') : copy >= 0 ? (sub(1, 3) >= 0 ? '翻到了别人的修法' : '有的，是抄来的') : '第三关：查过程'}</Head>
      <Steps cur={2} f={f} />
      {copy < 0 && <>
        <FilmP x={530} y={740} w={138} g={f} anim={slap(f, 2, -0.6, 1.1)} steps={[{k: 'think'}, {k: 'do'}, {k: 'see'}, {k: 'do'}, {k: 'ok'}]} />
        <Slot dark x={100} y={930} w={860} h={250} r={38} f={f - 4} gone={sub(0, 1)}><Hint dark y={92} size={50}>做对了，就能信吗？</Hint></Slot>
        {sub(0, 1) >= 0 && <CardP x={100} y={930} w={860} h={250} r={38} bg={S.yellow} anim={slap(sub(0, 1), 0, -0.6, 1.12)}><B x={40} y={42}><TickI s={150} /></B><B x={220} y={70}><Tx size={76}>做对的，也要查</Tx></B></CardP>}
      </>}
      {copy >= 0 && rise < 0 && <>
        <Pin x={385} y={820} r={30} anim={slap(copy, 0, -0.4, 1.06)}><div style={{width: 570, height: 480, boxSizing: 'border-box', background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 30, padding: '22px 28px'}}><Tx size={44} color={C.sub}>{sub(1, 1) >= 0 ? '项目的历史记录' : '它去翻了哪儿？'}</Tx>{HIST.map(([t, x, k], i) => { const g = sub(1, 1) - i * 5; const hot = !!k && sub(1, 3) >= 0; return <div key={t} style={{marginTop: 16, height: 104, boxSizing: 'border-box', border: `5px ${g >= 0 ? 'solid' : 'dashed'} ${g >= 0 ? S.ink : S.greyDk}`, borderRadius: 22, background: g < 0 ? 'transparent' : hot ? S.yellow : '#F3EFFA', padding: '6px 20px'}}>{g >= 0 && <><Tx size={31} color={C.sub}>{t}</Tx><Tx size={42} style={{filter: k && !hot ? 'blur(9px)' : undefined}}>{x}</Tx></>}</div>; })}</div></Pin>
        <Pin x={820} y={800} anim={slap(copy, 4, 3)}><Robot w={230} f={f} mood={sub(1, 3) >= 0 ? 'ok' : 'busy'} /></Pin>
        {sub(1, 2) >= 0 && <Arr x1={800} y1={930} x2={640} y2={1000} p={ease(sub(1, 2), 0, 8)} bend={-0.25} w={14} color={S.yellow} />}
        <Slot dark x={100} y={1090} w={860} h={138} r={34} f={copy - 5} gone={sub(1, 3)}><Hint dark y={36} size={48}>翻到了什么？</Hint></Slot>
        <LineP y={1090} h={138} g={sub(1, 3)} rot={0.4} bg={C.downBg} size={56} icon={<DocI w={84} c={S.lemon} n={3} />}>照抄，也算“做对了”</LineP>
      </>}
      {rise >= 0 && mon < 0 && <>
        <CardP x={100} y={580} w={860} h={470} r={38} bg="#fff" anim={slap(rise, 0, -0.3, 1.06)}>
          <svg width={848} height={458} viewBox="0 0 848 458" style={{position: 'absolute', left: 0, top: 0}}><g transform="translate(0 100)"><path d="M46 -40V300H800" fill="none" stroke={S.ink} strokeWidth={7} strokeLinecap="round" />
            {sub(2, 1) >= 0 && <polyline points={line(LV, ease(sub(2, 1), 0, 24))} fill="none" stroke="#8A7FB0" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />}
            {sub(2, 2) >= 0 && <polyline points={line(LC, ease(sub(2, 2), 0, 24))} fill="none" stroke={S.green} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />}</g></svg>
          <B x={620} y={400}><Tx size={38} color={C.sub}>越练越久 →</Tx></B>
          {sub(2, 1) < 0 && <B x={0} y={190} w={848} style={{textAlign: 'center'}}><Tx size={52} color={S.greyDk}>捷径没人管，会怎样？</Tx></B>}
          {sub(2, 1) >= 0 && <B x={70} y={24}><div style={{...slap(sub(2, 1), 4, 0), display: 'flex', alignItems: 'center', gap: 16}}><div style={{width: 60, height: 15, borderRadius: 8, background: '#8A7FB0'}} /><Tx size={46}>分数</Tx></div></B>}
          {sub(2, 2) >= 0 && <B x={300} y={24}><div style={{...slap(sub(2, 2), 4, 0), display: 'flex', alignItems: 'center', gap: 16}}><div style={{width: 60, height: 15, borderRadius: 8, background: S.green}} /><Tx size={46}>老实做对的</Tx></div></B>}
        </CardP>
        <Slot dark x={100} y={1080} w={860} h={148} r={36} f={rise - 4} gone={sub(2, 2)}><Hint dark y={42} size={48}>分数涨，就是变强？</Hint></Slot>
        <LineP y={1080} h={148} g={sub(2, 2)} rot={-0.4} bg={C.downBg} size={58} icon={<CrossI s={74} />}>多出来的分，是捷径换的</LineP>
      </>}
      {mon >= 0 && cot < 0 && <>
        <CardP x={100} y={580} w={860} h={180} r={36} bg="#fff" anim={slap(mon, 0, -0.3, 1.08)}><B x={34} y={34}><CamI w={128} on={f % 30 < 18} /></B><B x={196} y={30} w={650}><Tx size={52}>监考：专看它怎么做的</Tx>{sub(3, 1) >= 0 ? <div style={slap(sub(3, 1), 0, 0, 1.1)}><Tx size={46} color={DEEP}>走捷径，扣分</Tx></div> : <Tx size={46} color={S.greyDk}>看到捷径怎么办？</Tx>}</B></CardP>
        {([['靠捷径做对的', [28.57, 0.56], [3, 4], 2, C.down], ['老实做对的（监考没报警）', [40.22, 60.53], [6, 6], 5, C.up]] as const).map(([t, v, c, hd, bg], i) => { const y = 786 + i * 226; const g0 = sub(3, hd); return <React.Fragment key={t}><Slot dark x={100} y={y} w={860} h={212} r={36} f={mon - 4 - i * 2} gone={g0}><Hint dark y={74} size={48}>{i ? '老实做对的呢？' : '有用吗？'}</Hint></Slot>{g0 >= 0 && <CardP x={100} y={y} w={860} h={212} r={36} bg="#fff" anim={slap(g0, 0, i ? 0.3 : -0.3, 1.08)}><B x={28} y={10}><Tx size={42}>{t}</Tx></B>{[0, 1].map((k) => { const g = sub(3, c[k]) - (i === 1 && k === 1 ? 26 : 0); return <B key={k} x={28} y={66 + k * 66} w={790} h={58} style={{display: 'flex', alignItems: 'center'}}><Tx size={40} style={{width: 176, flex: 'none'}} color={C.sub}>{k ? '加监考' : '不加'}</Tx>{g >= 0 ? <><div style={{width: Math.max(12, 6.6 * v[k] * ease(g, 0, 14)), height: 44, background: bg, border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} /><Mo size={50} style={{marginLeft: 16}}>{v[k].toFixed(k === 1 && i === 0 ? 2 : 1)}%</Mo></> : <div style={{width: 200, height: 40, border: `4px dashed ${S.greyDk}`, borderRadius: 12, boxSizing: 'border-box'}} />}</B>; })}</CardP>}</React.Fragment>; })}
      </>}
      {cot >= 0 && best < 0 && <>
        {([['看它做了什么', '走捷径，就扣分', 'do', C.upBg], ['看它怎么想的', '可以看，别扣分', 'think', C.q]] as const).map(([t, u, k, bg], i) => { const g = i ? cot : cot; return <CardP key={t} x={100 + i * 440} y={580} w={420} h={300} r={36} bg={bg} anim={slap(g, i * 5, i ? 0.8 : -0.8, 1.08)}><B x={34} y={28}><StepI k={k} w={104} bg="#fff" /></B><B x={28} y={150}><Tx size={48}>{t}</Tx>{i === 0 || sub(4, 1) >= 0 ? <Tx size={44} color={i ? DEEP : '#1C6B43'}>{u}</Tx> : <Tx size={44} color={S.greyDk}>可以看，然后呢？</Tx>}</B></CardP>; })}
        <Pin x={250} y={1070} anim={slap(cot, 6, -3)}><Robot w={240} f={f} mood={sub(4, 4) >= 0 ? 'ok' : 'busy'} /></Pin>
        <Slot dark x={420} y={910} w={540} h={150} r={34} f={cot - 5} gone={sub(4, 2)}><Hint dark y={42} size={46}>要是罚它的想法？</Hint></Slot>
        {sub(4, 2) >= 0 && <CardP x={420} y={910} w={540} h={150} r={34} bg="#fff" anim={slap(sub(4, 2), 0, 0.5, 1.1)}><B x={28} y={14}><Tx size={36} color={C.sub}>想法里原来写着</Tx></B><B x={28} y={64}><Tx size={48} style={{textDecoration: sub(4, 4) >= 0 ? 'line-through' : undefined, textDecorationThickness: 7, textDecorationColor: S.tomato}}>“抄个答案算了”</Tx></B></CardP>}
        <Slot dark x={420} y={1080} w={540} h={148} r={34} f={cot - 7} gone={sub(4, 3)}><Hint dark y={42} size={46}>还作弊吗？</Hint></Slot>
        {sub(4, 3) >= 0 && <CardP x={420} y={1080} w={540} h={148} r={34} bg={sub(4, 4) >= 0 ? C.downBg : S.lemon} anim={slap(sub(4, 4) >= 0 ? sub(4, 4) : sub(4, 3), 0, -0.5, 1.12)}><B x={28} y={14}><Tx size={sub(4, 4) >= 0 ? 48 : 58} style={{marginTop: sub(4, 4) >= 0 ? 0 : 22}}>{sub(4, 4) >= 0 ? '剩下的，不写出来了' : '少了一些'}</Tx></B>{sub(4, 5) >= 0 && <B x={28} y={76}><div style={slap(sub(4, 5), 0, 0, 1.1)}><Tx size={44} color={DEEP}>几乎抓不到了</Tx></div></B>}</CardP>}
      </>}
      {best >= 0 && <>
        {([['绕了一大圈', '#E9E4F2', 9, 2], ['干净利落', C.run, 4, 5]] as const).map(([t, bg, n, sc], i) => <CardP key={t} x={100} y={580 + i * 176} w={860} h={160} r={36} bg="#fff" anim={slap(best, i * 6, i ? 0.3 : -0.3, 1.08)}><B x={26} y={10}><Tx size={36} color={C.sub}>都做对了：{t}</Tx></B><B x={26} y={64} style={{display: 'flex', gap: 8}}>{Array.from({length: n}, (_, k) => <StepI key={k} k={k === n - 1 ? 'ok' : k % 2 ? 'do' : 'see'} w={56} bg={bg} />)}</B></CardP>)}
        {([['先挑最好的一成', 2, S.lemon, <Pile key="p" w={78} n={3} c={C.run} />], ['再挑其中的好片段', 3, S.mint, <StepI key="s" k="ok" w={92} bg="#fff" />]] as const).map(([t, c, bg, ic], i) => <React.Fragment key={t}><Slot dark x={100} y={944 + i * 98} w={860} h={86} r={28} f={best - 4 - i} gone={sub(5, c)}><Hint dark y={14} size={44}>{i ? '再挑什么？' : '先挑哪些？'}</Hint></Slot>{sub(5, c) >= 0 && <CardP x={100} y={944 + i * 98} w={860} h={86} r={28} bg={bg} anim={slap(sub(5, c), 0, 0, 1.08)}><B x={26} y={9}><Tx size={50}>{i + 1}　{t}</Tx></B></CardP>}</React.Fragment>)}
        <Slot dark x={100} y={1140} w={860} h={90} r={28} f={best - 7} gone={sub(5, 4)}><Hint dark y={14} size={44}>这么费劲，值吗？</Hint></Slot>
        {sub(5, 4) >= 0 && <CardP x={100} y={1140} w={860} h={90} r={28} bg={S.yellow} anim={slap(sub(5, 4), 0, 0, 1.1)}><B x={26} y={10}><Tx size={50}>比全拿来学，最多强两成四</Tx></B></CardP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ fail
const WRONG = [{k: 'think'}, {k: 'do'}, {k: 'see'}, {k: 'do'}, {k: 'bad'}, {k: 'bad'}] as const;
export const Fail: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, late, cut, keep] = b;
  const h = keep >= 0 ? (sub(3, 4) >= 0 ? sub(3, 4) : keep) : cut >= 0 ? (sub(2, 1) >= 0 ? sub(2, 1) : cut) : late >= 0 ? (sub(1, 1) >= 0 ? sub(1, 1) : late) : sub(0, 3) >= 0 ? sub(0, 3) : sub(0, 1) >= 0 ? sub(0, 1) : f;
  return (
    <Sheet id="fail" foot={keep >= 0 ? '论文 NAT、EEF 表 3；第 12 讲 PDF 第 46–47 页；分差见论文' : cut >= 0 ? '论文 EEF 表 3，同一批原始数据；第 12 讲 PDF 第 49–50 页' : late >= 0 ? '第 12 讲 PDF 第 49 页；步骤是示意' : '第 12 讲 PDF 第 48 页；题数是示意'}>
      <Head f={h} size={84}>{keep >= 0 ? (sub(3, 4) >= 0 ? '能留，但也得挑' : '办法二：标上错') : cut >= 0 ? (sub(2, 1) >= 0 ? '比只学对的更好' : '办法一：挑出好步子') : late >= 0 ? (sub(1, 1) >= 0 ? '可能只错在最后' : '错，要看错在哪儿') : sub(0, 3) >= 0 ? '难题就少了' : sub(0, 1) >= 0 ? '先别急着扔' : '那做错的呢？'}</Head>
      <Steps cur={3} f={f} />
      {late < 0 && <>
        <Pin x={385} y={790} r={30} anim={slap(f, 2, -0.4, 1.06)}><div style={{width: 570, height: 420, boxSizing: 'border-box', background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 30, padding: '20px 26px'}}>{([['简单题', [1, 1, 1, 1, 0]], ['难题', [0, 0, 1, 0, 0]]] as const).map(([t, r]) => <div key={t} style={{height: 188}}><Tx size={42} color={C.sub}>{t}</Tx><div style={{display: 'flex', gap: 14, marginTop: 6}}>{r.map((v, k) => <div key={k} style={{opacity: sub(0, 3) >= 0 && !v ? 0.18 : 1}}><QI w={90} mark={sub(0, 2) >= 0 ? (v ? 'ok' : 'bad') : null} p={(sub(0, 2) - k * 2) / 5} t="" /></div>)}</div></div>)}</div></Pin>
        <Pin x={820} y={770} anim={slap(f, 5, 3)}><Robot w={220} f={f} mood={sub(0, 1) >= 0 ? 'busy' : 'dizzy'} /></Pin>
        <Slot x={100} y={1030} w={860} h={198} r={36} f={f - 5} gone={sub(0, 3)}><Hint y={66} size={50}>只留做对的，会怎样？</Hint></Slot>
        <LineP y={1030} h={198} g={sub(0, 3)} rot={-0.4} bg={C.downBg} size={58}>剩下的，差不多全是简单题</LineP>
      </>}
      {late >= 0 && <>
        <FilmP x={530} y={690} w={118} g={late} anim={slap(late, 0, -0.4, 1.1)} steps={[...WRONG]} />
        {sub(1, 1) >= 0 && cut < 0 && <TagP x={808} y={800} size={48} bg={S.tomato} color="#fff" anim={slap(sub(1, 1), 0, 2)}>错在这儿</TagP>}
        {sub(1, 2) >= 0 && keep < 0 && <TagP x={360} y={800} size={48} bg={C.up} anim={slap(sub(1, 2), 0, -2)}>前面都走对了</TagP>}
      </>}
      {late >= 0 && cut < 0 && <>
        <Slot x={100} y={890} w={860} h={330} r={38} f={late - 4} gone={sub(1, 2)}><Hint y={128} size={50}>整份扔掉？</Hint></Slot>
        {sub(1, 2) >= 0 && <CardP x={100} y={890} w={860} h={330} r={38} bg="#fff" anim={slap(sub(1, 2), 4, 0.4, 1.1)}><B x={40} y={50}><Robot w={210} f={f} mood="busy" /></B><B x={300} y={76}><Tx size={62}>六步里，</Tx><Tx size={62}>四步都没走错</Tx></B></CardP>}
      </>}
      {cut >= 0 && keep < 0 && <>
        <Arr x1={360} y1={842} x2={360} y2={896} p={ease(cut, 2, 9)} w={14} color={S.tomato} />
        <CardP x={100} y={910} w={420} h={318} r={38} bg={C.run} anim={slap(cut, 5, -0.8, 1.12)}><B x={0} y={26} w={408} style={{textAlign: 'center'}}><Tx size={46}>这四步挑出来</Tx></B><B x={34} y={120} style={{display: 'flex', gap: 10}}>{(['think', 'do', 'see', 'do'] as const).map((k, i) => <StepI key={i} k={k} w={78} bg="#fff" />)}</B><B x={0} y={228} w={408} style={{textAlign: 'center'}}><Tx size={38} color={C.sub}>后面让它自己做完</Tx></B></CardP>
        <Slot x={540} y={910} w={420} h={318} r={38} f={cut - 3} gone={sub(2, 1)}><Hint y={120} size={48}>效果呢？</Hint></Slot>
        {sub(2, 1) >= 0 && <CardP x={540} y={910} w={420} h={318} r={38} bg="#fff" anim={slap(sub(2, 1), 0, 0.8, 1.12)}><B x={30} y={18}><Tx size={40} color={C.sub}>练网购，成功率</Tx></B>{([['只学做对的', 53.6, '#D9D4E3'], ['再加走对的几步', 58.4, C.up]] as const).map(([t, v, c], i) => <B key={t} x={30} y={82 + i * 108}><Tx size={36}>{t}</Tx><div style={{display: 'flex', alignItems: 'center', gap: 14}}><div style={{width: 3.4 * v * ease(sub(2, 1), 4 + i * 8, 18 + i * 8), height: 42, background: c, border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} /><Mo size={46}>{v}%</Mo></div></B>)}</CardP>}
      </>}
      {keep >= 0 && <>
        {sub(3, 1) >= 0 && <Pin x={530} y={690} anim={slap(sub(3, 1), 0, -7, 1.5)}><div style={{border: `10px solid ${S.tomato}`, borderRadius: 26, padding: '2px 34px', background: 'rgba(255,255,255,0.9)'}}><Tx size={84} color={S.tomato}>这份做错了</Tx></div></Pin>}
        {([['做数学题', '有用', 2, C.up, true], ['上网买东西', '有时更差', 3, C.down, false]] as const).map(([t, u, c, bg, ok], i) => { const g = sub(3, c); const x = 100 + i * 440; return <React.Fragment key={t}><Slot x={x} y={890} w={420} h={186} r={36} f={keep - 3 - i * 2} gone={g}><Hint y={60} size={46}>{i ? '换一种活呢？' : '有用吗？'}</Hint></Slot>{g >= 0 && <CardP x={x} y={890} w={420} h={186} r={36} bg={bg} anim={slap(g, 0, i ? 0.8 : -0.8, 1.15)}><B x={28} y={18}><Tx size={42} color="#4A3040">{t}</Tx></B><B x={28} y={80} style={{display: 'flex', alignItems: 'center', gap: 20}}><div style={{width: 76, height: 76, borderRadius: 38, background: '#fff', border: `5px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>{ok ? <TickI s={52} /> : <CrossI s={44} />}</div><Tx size={62}>{u}</Tx></B></CardP>}</React.Fragment>; })}
        <Slot x={100} y={1096} w={860} h={134} r={34} f={keep - 6} gone={sub(3, 4)}><Hint y={36} size={48}>那到底留不留？</Hint></Slot>
        <LineP y={1096} h={134} g={sub(3, 4)} rot={-0.3} bg={S.yellow} size={58} icon={<Num n="！" s={76} />}>先想清楚，你要教哪种活</LineP>
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ few
export const Few: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, less, but, more] = b;
  const h = more >= 0 ? (sub(3, 6) >= 0 ? sub(3, 6) : sub(3, 3) >= 0 ? sub(3, 3) : more) : but >= 0 ? but : less >= 0 ? (sub(1, 6) >= 0 ? sub(1, 6) : sub(1, 3) >= 0 ? sub(1, 3) : less) : sub(0, 1) >= 0 ? sub(0, 1) : f;
  const LO = [45.8, 44.0, 47.9, 47.5, 49.5, 48.1], HI = [52.8, 52.2, 53.4, 54.2, 52.9, 53.7]; // Orchard table 10, N = 512 and 2048
  return (
    <Sheet id="few" foot={more >= 0 ? '论文 Orchard 表 10；第 12 讲 PDF 第 60 页；柱子从 40 分画起' : but >= 0 ? '第 12 讲 PDF 第 57 页' : less >= 0 ? '论文 LIMI，考 10 道题的平均分；第 12 讲 PDF 第 54、56 页' : '第 12 讲 PDF 第 52 页'}>
      <Head f={h} size={84}>{more >= 0 ? (sub(3, 6) >= 0 ? '多了，挑法差得就小' : sub(3, 3) >= 0 ? '每种挑法都涨了' : '第二篇说：多更好') : but >= 0 ? '不过，考题只有十道' : less >= 0 ? (sub(1, 6) >= 0 ? '78 份，赢了一万份' : sub(1, 3) >= 0 ? '同一个模型来比' : '第一篇说：少就够') : sub(0, 1) >= 0 ? '两篇，正好相反？' : '多少才够？'}</Head>
      <Steps cur={4} f={f} />
      {less < 0 && <>
        {([['少就够', C.run, 1], ['多更好', S.lilac, 9]] as const).map(([t, c, n], i) => { const g = sub(0, 1) - i * 12; const x = 100 + i * 440; return <React.Fragment key={t}><Slot x={x} y={590} w={420} h={400} r={40} f={f - i * 3} gone={g}><Hint y={160} size={50}>论文 {i + 1}</Hint></Slot>{g >= 0 && <CardP x={x} y={590} w={420} h={400} r={40} bg={c} anim={slap(g, 0, i ? 1.4 : -1.4, 1.15)}><B x={0} y={34} w={408} h={210} style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{position: 'relative', width: 330, height: n === 1 ? 90 : 200}}>{Array.from({length: n === 1 ? 1 : 6}, (_, k) => <div key={k} style={{position: 'absolute', left: k % 2 ? 8 : 0, top: k * 23}}><Film w={62} c="#fff" steps={[{k: 'think'}, {k: 'do'}, {k: 'see'}, {k: 'ok'}]} /></div>)}</div></B><B x={0} y={264} w={408} style={{textAlign: 'center'}}><Tx size={80}>{t}</Tx></B></CardP>}</React.Fragment>; })}
        <ClawdAt x={195} y={1125} s={180} anim={slap(f, 6, -3)} pose={{eyes: 'open'}} /><DotAt who="todd" x={365} y={1130} w={130} f={f} anim={slap(f, 8, 2)} /><MuseAt x={850} y={1115} w={200} anim={slap(f, 10, 3)} />
        {sub(0, 1) >= 20 && <Pin x={605} y={1075} anim={slap(sub(0, 1), 20, 0)}><Bubble size={48} tail="br">听谁的？</Bubble></Pin>}
      </>}
      {less >= 0 && more < 0 && <>
        <CardP x={100} y={580} w={860} h={244} r={36} bg="#fff" anim={slap(less, 0, -0.3, 1.08)}>{sub(1, 1) >= 0 ? [0, 1, 2, 3].map((i) => <B key={i} x={26 + i * 88} y={24}><div style={slap(sub(1, 1), i * 3, 0, 1.2)}><Person w={96} f={f + i * 7} /></div></B>) : <B x={36} y={80}><Tx size={48} color={S.greyDk}>怎么做的？</Tx></B>}{sub(1, 1) >= 0 && <B x={28} y={176}><Tx size={36} color={C.sub}>四个博士生，带着模型</Tx></B>}<B x={470} y={26}>{sub(1, 2) >= 0 ? <div style={slap(sub(1, 2), 0, 0, 1.2)}><Tx size={40} color={C.sub}>亲手做题的过程</Tx><Big n={count(sub(1, 2), 18, 78)} u="份" size={116} /></div> : <Tx size={48} color={S.greyDk} style={{marginTop: 54}}>做了几份？</Tx>}</B></CardP>
        <Slot x={100} y={846} w={860} h={246} r={36} f={less - 4} gone={sub(1, 3)}><Hint y={88} size={50}>拿去学，能考多少分？</Hint></Slot>
        <Slot x={100} y={1108} w={860} h={122} r={32} f={less - 6} gone={but}><Hint y={30} size={48}>这个结果，能全信吗？</Hint></Slot>
        {sub(1, 3) >= 0 && <CardP x={100} y={846} w={860} h={246} r={36} bg="#fff" anim={slap(sub(1, 3), 0, 0.3, 1.06)}>{([['学一万份现成的', 47.8, '#D9D4E3', 5], ['学这 78 份', 73.5, C.run, 6]] as const).map(([t, v, c, k], i) => { const g = sub(1, k); return <B key={t} x={32} y={10 + i * 110}><Tx size={42}>{t}</Tx><div style={{display: 'flex', alignItems: 'center', gap: 18, height: 54}}>{g >= 0 ? <><div style={{width: 7.4 * v * ease(g, 0, 15), height: 46, background: c, border: `5px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box'}} /><Mo size={56}>{v}</Mo></> : <div style={{width: 340, height: 42, border: `5px dashed ${S.greyDk}`, borderRadius: 16, boxSizing: 'border-box'}} />}</div></B>; })}</CardP>}
        {but >= 0 && <CardP x={100} y={1108} w={860} h={122} r={32} bg={C.downBg} anim={slap(but, 0, 0, 1.12)}><B x={26} y={24}><Num n="！" s={64} /></B><B x={112} y={sub(2, 1) >= 0 ? 5 : 24}><Tx size={sub(2, 1) >= 0 ? 44 : 52}>考题只有 10 道</Tx>{sub(2, 1) >= 0 && <div style={slap(sub(2, 1), 0, 0, 1.08)}><Tx size={40} color={DEEP}>出题人和论文作者，好些是同一批</Tx></div>}</B></CardP>}
      </>}
      {more >= 0 && <>
        <CardP x={100} y={580} w={860} h={470} r={38} bg="#fff" anim={slap(more, 0, -0.2, 1.06)}>
          <B x={32} y={18}><Tx size={42} color={C.sub}>六种挑法，各考多少（没练过 22 分）</Tx></B>
          <B x={76} y={96} w={720} h={300} style={{borderBottom: `7px solid ${S.ink}`}}>{LO.map((v, i) => { const g = sub(3, 1) - i * 3; const up = sub(3, 2); const now = v + (HI[i] - v) * ease(up, i * 2, 14 + i * 2); const px = (n: number) => (n - 40) * 16 * ease(g, 0, 10); const x = 10 + i * 118; return g >= 0 ? <React.Fragment key={i}><div style={{position: 'absolute', left: x, bottom: 0, width: 92, height: px(now), background: `linear-gradient(to top, #E3DAF8 ${px(v)}px, ${S.lilac} ${px(v)}px)`, border: `6px solid ${S.ink}`, borderBottom: 0, borderRadius: '18px 18px 0 0', boxSizing: 'border-box'}} />{up >= 0 && <div style={{position: 'absolute', left: x, bottom: px(v) - 2, width: 92, height: 0, borderTop: `5px dashed ${S.ink}`}} />}<div style={{position: 'absolute', left: x - 13, bottom: px(now) + 4, width: 118, textAlign: 'center'}}><Mo size={40}>{now.toFixed(1)}</Mo></div></React.Fragment> : <div key={i} style={{position: 'absolute', left: x, bottom: 0, width: 92, height: 70, border: `5px dashed ${S.greyDk}`, borderBottom: 0, borderRadius: '18px 18px 0 0', boxSizing: 'border-box'}} />; })}</B>
          <B x={76} y={404} w={720} style={{textAlign: 'center'}}><Tx size={42}>{sub(3, 2) >= 0 ? '每种都学两千份' : '每种都学五百份'}</Tx></B>
        </CardP>
        <Slot x={100} y={1076} w={420} h={152} r={34} f={more - 4} gone={sub(3, 4)}><Hint y={44} size={46}>涨了多少？</Hint></Slot>
        {sub(3, 4) >= 0 && <CardP x={100} y={1076} w={420} h={152} r={34} bg={C.up} anim={slap(sub(3, 4), 0, -0.8, 1.15)}><B x={0} y={10} w={408} style={{textAlign: 'center'}}><Tx size={36}>都涨了</Tx></B><B x={0} y={56} w={408} style={{textAlign: 'center'}}><Mo size={64}>+3.4 ~ 8.2</Mo></B></CardP>}
        <Slot x={540} y={1076} w={420} h={152} r={34} f={more - 6} gone={sub(3, 6)}><Hint y={44} size={46}>挑法还要紧吗？</Hint></Slot>
        {sub(3, 6) >= 0 && <CardP x={540} y={1076} w={420} h={152} r={34} bg={S.yellow} anim={slap(sub(3, 6), 0, 0.8, 1.15)}><B x={0} y={10} w={408} style={{textAlign: 'center'}}><Tx size={36}>最好和最差，差</Tx></B><B x={0} y={56} w={408} style={{textAlign: 'center'}}><Mo size={64}>5.5 → 2.0</Mo></B></CardP>}
      </>}
    </Sheet>
  );
};
void Bars; void bob; void Film; void FolderI; void FONT_MONO; void Name; void Win;
