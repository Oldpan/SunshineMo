// hook 什么都不干，也有 38 分 · exam 一场考试四样 · end 先看结果，步骤别卡死，两条底线
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, BedI, Big, bob, Bubble, C, CardP, ClawdAt, Code, count, CrossI, CrownI, DEEP, DotAt, ease, Head, Hint, Lens, LineP, Mid, Mo, MuseAt, Name, Num, Paper, Person, Pin, PlaneI, Robot, S, Sheet, slap, Slot, TagP, TickI, TicketI, Tx, useBeats, useSub, Win, Zzz,
} from './kit';

// ------------------------------------------------------------------ hook
const DB: React.FC<{y: number; t: string; g: number; f: number; hint: string}> = ({y, t, g, f, hint}) => <><Slot x={100} y={y} w={860} h={112} r={30} f={f} gone={g}><Hint y={26} size={44}>{hint}</Hint></Slot><LineP y={y} h={112} g={g} rot={0} bg="#fff" size={48}><span style={{color: C.sub, marginRight: 26}}>{t}</span>周五 14:20，不可改签</LineP></>;
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, gpt, why, so] = b;
  const h = so >= 0 ? (sub(3, 2) >= 0 ? sub(3, 2) : so) : why >= 0 ? (sub(2, 4) >= 0 ? sub(2, 4) : sub(2, 1) >= 0 ? sub(2, 1) : why) : sub(1, 1) >= 0 ? sub(1, 1) : sub(0, 2) >= 0 ? sub(0, 2) : f;
  return (
    <Sheet id="air" foot={so >= 0 ? undefined : why >= 0 ? '第 13 讲的阅读材料，论文 2507.02825；票是示意' : 'τ-bench 航空题，50 道，按答对的比例算；论文 2507.02825'}>
      <Head f={h} size={84}>{so >= 0 ? (sub(3, 2) >= 0 ? '这一集讲三件事' : '分数涨了，就变强了？') : why >= 0 ? (sub(2, 4) >= 0 ? '什么都不动，算对' : sub(2, 1) >= 0 ? '有些事，本来就不该办' : '怎么会？') : sub(1, 1) >= 0 ? '还没它高' : sub(0, 2) >= 0 ? '什么都不干，也去考' : '有这么一套题'}</Head>
      {why < 0 && <>
        <Slot x={100} y={490} w={860} h={150} r={34} f={f} gone={sub(0, 1)}><Hint y={44} size={48}>考什么？</Hint></Slot>
        <LineP y={490} h={150} g={sub(0, 1)} rot={-0.4} bg={C.q} size={58} icon={<Paper w={88} />} right={<PlaneI w={150} />}>当航空公司的客服</LineP>
        {([['什么都不干的', sub(0, 2), sub(0, 3), 38, C.a], ['用 GPT-4o 的', gpt, sub(1, 1), 35, C.b]] as const).map(([t, g, sc, n, bg], i) => { const x = 100 + i * 440; return <React.Fragment key={t}><Slot x={x} y={670} w={420} h={560} r={38} f={f - 3 - i * 3} gone={g}><Hint y={240} size={48}>谁来考？</Hint></Slot>{g >= 0 && <CardP x={x} y={670} w={420} h={560} r={38} bg={bg} anim={slap(g, 0, i ? 1 : -1, 1.12)}>
          <Mid w={420} y={30} h={220}><Robot w={200} f={i ? f : 0} mood={i ? 'busy' : 'ok'} /></Mid>{i === 0 && <B x={300} y={10}><Zzz f={f} s={50} /></B>}
          <Mid w={420} y={262}><Tx size={52}>{t}</Tx></Mid>
          <B x={30} y={350} w={348} h={174} style={{background: '#fff', border: `6px ${sc >= 0 ? 'solid' : 'dashed'} ${sc >= 0 ? S.ink : S.greyDk}`, borderRadius: 28, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{sc >= 0 ? <Big n={count(sc, 14, n)} u="分" size={130} /> : <Tx size={48} color={S.greyDk}>几分？</Tx>}</B>
        </CardP>}</React.Fragment>; })}
        {sub(1, 1) >= 10 && <Pin x={175} y={690} anim={slap(sub(1, 1), 10, -14)}><CrownI w={130} /></Pin>}
      </>}
      {why >= 0 && so < 0 && <>
        <CardP x={100} y={490} w={860} h={270} r={38} bg="#fff" anim={slap(why, 0, -0.3, 1.08)}><B x={34} y={56}><Person w={160} f={f} alarm={sub(2, 2) >= 0} /></B>{sub(2, 2) >= 0 ? <><B x={224} y={30}><div style={slap(sub(2, 2), 0, 0, 1.12)}><Tx size={56}>“帮我改签这张票。”</Tx></div></B><B x={230} y={124}><div style={slap(sub(2, 2), 5, 0, 1.12)}><TicketI w={222} /></div></B><B x={486} y={150}><div style={{...slap(sub(2, 2), 10, 0, 1.2), background: S.tomato, border: `5px solid ${S.ink}`, borderRadius: 24, padding: '4px 26px 8px'}}><Tx size={54} color="#fff">不可改签</Tx></div></B></> : <B x={224} y={92}><Tx size={56} color={S.greyDk}>“……”</Tx></B>}</CardP>
        <DB y={786} t="考之前" g={sub(2, 3)} f={why - 3} hint="系统里的数据，考之前" /><DB y={912} t="考之后" g={sub(2, 3) - 16} f={why - 5} hint="系统里的数据，考之后" />
        <Slot x={100} y={1050} w={860} h={180} r={38} f={why - 7} gone={sub(2, 4)}><Hint y={58} size={48}>算对，还是算错？</Hint></Slot>
        {sub(2, 4) >= 0 && <CardP x={100} y={1050} w={860} h={180} r={38} bg={C.upBg} anim={slap(sub(2, 4), 0, -0.4, 1.12)}><B x={36} y={14}><Robot w={128} f={0} /></B><B x={150} y={2}><Zzz f={f} s={36} /></B><B x={262} y={48}><Tx size={58}>没变，就算对了</Tx></B><B x={712} y={26}><TickI s={118} p={ease(sub(2, 4), 6, 14)} /></B></CardP>}
      </>}
      {so >= 0 && <>
        {([['分数涨了', C.up, 100], ['变强了', '#fff', 620]] as const).map(([t, bg, x], i) => { const g = i ? sub(3, 1) : so; return <React.Fragment key={t}><Slot x={x} y={490} w={340} h={230} r={36} f={so} gone={g} />{g >= 0 && <CardP x={x} y={490} w={340} h={230} r={36} bg={bg} anim={slap(g, 0, i ? 2 : -2, 1.2)}><Mid w={340} y={0} h={218}><Tx size={70}>{t}</Tx></Mid></CardP>}</React.Fragment>; })}
        {sub(3, 1) >= 0 && <Pin x={530} y={605} r={70} anim={slap(sub(3, 1), 6, 0)}><div style={{width: 140, height: 140, borderRadius: 140, background: S.tomato, border: `7px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mo size={110} color="#fff">≠</Mo></div></Pin>}
        {([['分数怎么来的', 3, 0, C.q], ['谁判的', 3, 18, C.model], ['差几分才算真的', 4, 0, S.mint]] as const).map(([t, c, d, bg], i) => { const g = sub(3, c) - d; const y = 770 + i * 156; return <React.Fragment key={t}><Slot x={100} y={y} w={610} h={138} r={34} f={so - 4 - i * 2} gone={g}><Hint y={38} size={48}>第 {['一', '二', '三'][i]} 件</Hint></Slot><LineP y={y} w={610} h={138} g={g} rot={i % 2 ? 0.5 : -0.5} bg={bg} size={58} icon={<Num n={i + 1} s={80} />}>{t}</LineP></React.Fragment>; })}
        <MuseAt x={845} y={860} w={205} anim={slap(so, 6, 3)} /><DotAt who="todd" x={908} y={1022} w={108} f={f} anim={slap(so, 9, 2)} /><ClawdAt x={820} y={1158} s={165} anim={slap(so, 12, -3)} pose={{eyes: 'open'}} />
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ exam
const Q4 = [['题目', C.q], ['场地', C.env], ['判分', C.score], ['规矩', C.rule]] as const;
const MARKS = [55, 58, 66, 52, 60];
export const Exam: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, q, env, sc, rule, fair, best] = b;
  const g4 = [q, env, sc, rule];
  const cur = rule >= 0 ? 3 : sc >= 0 ? 2 : env >= 0 ? 1 : q >= 0 ? 0 : -1;
  const h = best >= 0 ? (sub(6, 2) >= 0 ? sub(6, 2) : sub(6, 1) >= 0 ? sub(6, 1) : best) : fair >= 0 ? (sub(5, 3) >= 0 ? sub(5, 3) : fair) : cur >= 0 ? g4[Math.max(0, cur)] : f;
  return (
    <Sheet id="exam" foot={best >= 0 ? '第 13 讲 PDF 第 68 页；分数是示意' : fair >= 0 ? 'CORE-Bench Hard 官方榜，Opus 4.5；这套程序课上叫“外壳”' : '第 13 讲 PDF 第 32–37 页；例子和数字是示意'}>
      <Head f={h} size={84}>{best >= 0 ? (sub(6, 2) >= 0 ? '那也不算赢' : '挑最好的报？') : fair >= 0 ? (sub(5, 3) >= 0 ? '差出三十多分' : '规矩不一样，不能比') : cur >= 0 ? `第${['一', '二', '三', '四'][cur]}样：${Q4[Math.max(0, cur) as 0 | 1 | 2 | 3][0]}` : '搭一场考试，要四样'}</Head>
      {fair < 0 && <>
        {Q4.map(([t, bg], i) => { const x = 100 + (i % 2) * 440, y = 490 + Math.floor(i / 2) * 318; const g = g4[i]; return <React.Fragment key={t}><Slot x={x} y={y} w={420} h={300} r={38} f={f - i * 3} gone={g}><Hint y={112} size={50}>第 {['一', '二', '三', '四'][i]} 样</Hint></Slot>{g >= 0 && <CardP x={x} y={y} w={420} h={300} r={38} bg={bg} anim={slap(g, 0, i % 2 ? 0.8 : -0.8, 1.14)}>
          <B x={28} y={14}><Tx size={56}>{t}</Tx></B>
          {i === 0 && <><B x={290} y={18}><Paper w={96} /></B><B x={28} y={122}>{sub(1, 1) >= 0 && <div style={slap(sub(1, 1), 0, 0, 1.15)}><Tx size={50}>周五晚上</Tx></div>}</B><B x={28} y={194}>{sub(1, 2) >= 0 && <div style={slap(sub(1, 2), 0, 0, 1.15)}><Tx size={50}>一晚 ≤ 900 元</Tx></div>}</B></>}
          {i === 1 && <><B x={232} y={20}>{sub(2, 1) >= 0 && <div style={slap(sub(2, 1), 0, 0, 1.12)}><Win w={156} h={132} bar="#fff"><div style={{padding: '12px 16px'}}><BedI w={94} c={S.yellow} /></div></Win></div>}</B><B x={28} y={100}>{sub(2, 1) >= 0 ? <div style={slap(sub(2, 1), 4, 0, 1.12)}><Tx size={46}>仿的</Tx><Tx size={46}>订房网站</Tx></div> : <Tx size={46} color={C.sub}>去哪儿做？</Tx>}</B><B x={28} y={222}>{sub(2, 2) >= 0 && <div style={slap(sub(2, 2), 0, 0, 1.15)}><Tx size={42}>随它折腾，不出事</Tx></div>}</B></>}
          {i === 2 && <><B x={204} y={24}><BedI w={180} c="#fff" /></B><B x={28} y={164}>{sub(3, 1) >= 0 ? <div style={slap(sub(3, 1), 0, 0, 1.12)}><Tx size={46}>看最后</Tx><Tx size={46}>订成了什么样</Tx></div> : <Tx size={46} color={C.sub}>怎么算对？</Tx>}</B></>}
          {i === 3 && ([['最多走 50 步', 1, 0], ['能不能上网', 1, 18], ['一道题考几遍', 2, 0]] as const).map(([u, c, d], k) => { const gg = sub(4, c) - d; return <B key={u} x={28} y={98 + k * 62}>{gg >= 0 ? <div style={slap(gg, 0, 0, 1.12)}><Tx size={44}>· {u}</Tx></div> : <Tx size={44} color={C.sub}>·</Tx>}</B>; })}
        </CardP>}</React.Fragment>; })}
        {sub(0, 1) >= 0 && <><ClawdAt x={190} y={1182} s={140} anim={slap(sub(0, 1), 0, -3)} pose={{eyes: 'open'}} /><Pin x={600} y={1182} r={34} anim={slap(sub(0, 1), 5, 0.6)}><div style={{background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 34, padding: '6px 34px 12px'}}><Tx size={50}>考生：订酒店的 Agent</Tx></div></Pin></>}
      </>}
      {fair >= 0 && best < 0 && <>
        <Slot x={100} y={490} w={860} h={130} r={34} f={fair} gone={sub(5, 1)}><Hint y={34} size={48}>有多大差别？</Hint></Slot>
        <LineP y={490} h={130} g={sub(5, 1)} rot={-0.3} bg={C.q} size={54} icon={<Robot w={96} f={f} />}>同一套题，同一个模型</LineP>
        {([['原来那套程序', 1, 42, '#E9E4F2', S.greyDk], ['换一套程序', 2, 78, C.upBg, S.green]] as const).map(([t, c, n, bg, ring], i) => { const g = sub(5, c); const x = 100 + i * 440; return <React.Fragment key={t}><Slot x={x} y={646} w={420} h={450} r={38} f={fair - 3 - i * 2} gone={g}><Hint y={186} size={46}>管它用工具的程序</Hint></Slot>{g >= 0 && <CardP x={x} y={646} w={420} h={450} r={38} bg={bg} anim={slap(g, i ? 0 : 8, i ? 0.8 : -0.8, 1.12)}>
          <Mid w={420} y={26} h={190}><div style={{width: 210, height: 184, border: `12px ${i ? 'solid' : 'dashed'} ${ring}`, borderRadius: 44, boxSizing: 'border-box', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Robot w={126} f={f} /></div></Mid>
          <Mid w={420} y={226}><Tx size={48}>{t}</Tx></Mid>
          <Mid w={420} y={292} h={140}>{sub(5, 3) >= (i ? 16 : 0) ? <div style={slap(sub(5, 3), i ? 16 : 0, 0, 1.25)}><Big n={n} u="分" size={124} /></div> : <Tx size={48} color={S.greyDk}>几分？</Tx>}</Mid>
        </CardP>}</React.Fragment>; })}
        <Slot x={100} y={1122} w={860} h={108} r={32} f={fair - 6} gone={sub(5, 3) - 28}><Hint y={24} size={46}>谁更强？</Hint></Slot>
        <LineP y={1122} h={108} g={sub(5, 3) - 28} rot={0.3} bg={S.yellow} size={50}>模型一点没变，变的是规矩</LineP>
      </>}
      {best >= 0 && <>
        <CardP x={100} y={490} w={860} h={210} r={38} bg="#fff" anim={slap(best, 0, -0.3, 1.08)}><B x={36} y={24}><Tx size={42} color={C.sub}>别人</Tx></B><B x={36} y={82}><Tx size={58}>考一遍，报这遍</Tx></B><B x={680} y={22}><Paper w={126} t="61" c={C.b} /></B></CardP>
        <Slot x={100} y={724} w={860} h={312} r={38} f={best - 3} gone={sub(6, 1)}><Hint y={120} size={48}>你呢？</Hint></Slot>
        {sub(6, 1) >= 0 && <CardP x={100} y={724} w={860} h={312} r={38} bg="#fff" anim={slap(sub(6, 1), 0, 0.3, 1.08)}><B x={36} y={20}><Tx size={52}>你考五遍，只报最好的</Tx></B>{MARKS.map((n, i) => { const g = sub(6, 1) - 4 - i * 6; const top = n === 66 && sub(6, 1) >= 40; return <B key={i} x={36 + i * 160} y={top ? 108 : 124}>{g >= 0 && <div style={{...slap(g, 0, 0, 1.2), opacity: sub(6, 1) >= 40 && !top ? 0.35 : 1}}><Paper w={top ? 142 : 128} t={String(n)} c={top ? S.yellow : C.b} /></div>}</B>; })}</CardP>}
        <Slot x={100} y={1062} w={860} h={168} r={38} f={best - 5} gone={sub(6, 2)}><Hint y={52} size={48}>66 比 61 高，算赢吗？</Hint></Slot>
        <LineP y={1062} h={168} g={sub(6, 2)} rot={-0.4} bg={C.downBg} size={64} icon={<CrossI s={100} />}>那是挑出来的运气</LineP>
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ end
const chip = (t: string, bg: string, w = 226): React.ReactNode => <div style={{width: w, height: 104, boxSizing: 'border-box', background: bg, border: `6px solid ${S.ink}`, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={46}>{t}</Tx></div>;
const Route: React.FC<{y: number; h: number; t: string; steps: string[]; g: number; bg: string; sbg: string; end?: React.ReactNode}> = ({y, h, t, steps, g, bg, sbg, end}) => <CardP x={100} y={y} w={860} h={h} r={38} bg={bg} anim={slap(g, 0, 0.2, 1.08)}><B x={34} y={18}><Tx size={46}>{t}</Tx></B>{steps.map((s, i) => { const gg = g - 4 - i * 9; return <React.Fragment key={s}>{gg >= 0 && <B x={34 + i * 278} y={98}><div style={slap(gg, 0, 0, 1.12)}>{chip(s, sbg)}</div></B>}{i > 0 && gg >= 0 && <B x={34 + i * 278 - 48} y={118}><Tx size={52}>→</Tx></B>}</React.Fragment>; })}{end}</CardP>;
export const End: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, step, line] = b;
  const h = line >= 0 ? line : step >= 0 ? (sub(1, 3) >= 0 ? sub(1, 3) : step) : sub(0, 3) >= 12 ? sub(0, 3) - 12 : sub(0, 1) >= 0 ? sub(0, 1) : f;
  return (
    <Sheet id="end" foot={line >= 0 ? '第 15 讲 PDF 第 7、13 页；例子是示意' : 'Anthropic 讲 Agent 评测的文章；订酒店是我们编的例子'}>
      <Head f={h} size={84}>{line >= 0 ? '但有两条底线' : step >= 0 ? (sub(1, 3) >= 0 ? '办成了，却判错' : '步骤，别卡太死') : sub(0, 3) >= 12 ? '根本没有这张单' : sub(0, 1) >= 0 ? '嘴上说的，不算' : '判分，先看结果'}</Head>
      {step < 0 && <>
        <Pin x={225} y={620} anim={slap(f, 2, -3)}><Robot w={240} f={f} /></Pin>
        <Slot x={400} y={510} w={560} h={210} r={40} f={f - 2} gone={sub(0, 1)}><Hint y={72} size={48}>它怎么说？</Hint></Slot>
        {sub(0, 1) >= 0 && <Pin x={660} y={600} anim={slap(sub(0, 1), 0, 0.8)}><Bubble size={76} tail="l">“订好了！”</Bubble></Pin>}
        {sub(0, 1) >= 18 && <TagP x={840} y={705} size={58} bg={S.tomato} color="#fff" anim={slap(sub(0, 1), 18, -5)}>不算</TagP>}
        <Slot x={100} y={770} w={860} h={460} r={30} f={f - 5} gone={sub(0, 2)}><Hint y={194} size={50}>去哪儿查？</Hint></Slot>
        {sub(0, 2) >= 0 && <Pin x={530} y={1000} r={26} anim={slap(sub(0, 2), 0, 0, 1.08)}><Win w={860} h={460} bar={S.sky} title="订房网站 · 我的订单" ts={40}>
          {sub(0, 3) < 12 ? <><div style={{position: 'absolute', left: 60, top: 110}}><Code w={560} n={5} h={26} /></div><div style={{position: 'absolute', left: 560 + bob(f, 26, 44), top: 170}}><Lens w={190} /></div></> : <div style={{...slap(sub(0, 3), 12, 0, 1.12), position: 'absolute', left: 0, top: 84, width: 848, height: 364, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 46}}><CrossI s={150} /><div><Big n="0" u="张订单" size={120} /><Tx size={46} color={C.sub}>其实没订上</Tx></div></div>}
        </Win></Pin>}
      </>}
      {step >= 0 && line < 0 && <>
        <Slot x={100} y={490} w={860} h={240} r={38} f={step} gone={sub(1, 1)}><Hint y={86} size={48}>规定好每一步？</Hint></Slot>
        {sub(1, 1) >= 0 && <Route y={490} h={240} t="规定的走法" steps={['点日期', '点价格', '点下单']} g={sub(1, 1)} bg="#fff" sbg="#E9E4F2" />}
        <Slot x={100} y={756} w={860} h={240} r={38} f={step - 3} gone={sub(1, 2)}><Hint y={86} size={48}>它怎么走的？</Hint></Slot>
        {sub(1, 2) >= 0 && <Route y={756} h={240} t="它走的路" steps={['搜酒店', '挑便宜的', '订成了']} g={sub(1, 2)} bg={C.upBg} sbg="#fff" end={sub(1, 2) >= 28 ? <B x={738} y={4}><TickI s={92} p={ease(sub(1, 2), 28, 36)} /></B> : null} />}
        <Slot x={100} y={1022} w={860} h={208} r={38} f={step - 5} gone={sub(1, 3)}><Hint y={74} size={48}>该判对，还是判错？</Hint></Slot>
        {sub(1, 3) >= 0 && <CardP x={100} y={1022} w={860} h={208} r={38} bg={C.downBg} anim={slap(sub(1, 3), 0, -0.4, 1.12)}><B x={38} y={36}><CrossI s={124} /></B><B x={206} y={26}><Tx size={58} color={DEEP}>没按规定点，判错</Tx></B><B x={206} y={112}><Tx size={48}>冤枉它了</Tx></B></CardP>}
      </>}
      {line >= 0 && <>
        <Slot x={100} y={490} w={860} h={350} r={38} f={line} gone={sub(2, 1)}><Hint y={140} size={50}>第一条</Hint></Slot>
        {sub(2, 1) >= 0 && <CardP x={100} y={490} w={860} h={350} r={38} bg="#fff" anim={slap(sub(2, 1), 0, -0.3, 1.08)}><B x={34} y={18}><Tx size={56}>付钱之前，先问你</Tx></B><B x={256} y={122}><div style={slap(sub(2, 1), 8, 0, 1.12)}><Bubble size={48} tail="bl">880 元，付吗？</Bubble></div></B></CardP>}
        {sub(2, 1) >= 0 && <><ClawdAt x={225} y={730} s={190} anim={slap(sub(2, 1), 3, -2)} pose={{eyes: 'open'}} /><MuseAt x={866} y={726} w={150} anim={slap(sub(2, 1), 5, 2)} /></>}
        <Slot x={100} y={866} w={860} h={240} r={38} f={line - 3} gone={sub(2, 2)}><Hint y={86} size={50}>第二条</Hint></Slot>
        {sub(2, 2) >= 0 && <CardP x={100} y={866} w={860} h={240} r={38} bg="#fff" anim={slap(sub(2, 2), 0, 0.3, 1.08)}><B x={34} y={16}><Tx size={56}>不该办的，说清楚</Tx></B><B x={42} y={104}><Robot w={112} f={f} /></B><B x={196} y={106}><div style={slap(sub(2, 2), 8, 0, 1.12)}><Bubble size={44} tail="l">这张票改不了，因为……</Bubble></div></B></CardP>}
        <Slot x={100} y={1130} w={860} h={100} r={30} f={line - 5} gone={sub(2, 3)} />
        <LineP y={1130} h={100} g={sub(2, 3)} rot={-0.3} bg={S.yellow} size={50}>开头那套题，漏的就是第二条</LineP>
      </>}
    </Sheet>
  );
};
void Arr; void Name;
