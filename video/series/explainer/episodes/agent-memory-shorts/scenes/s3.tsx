// team 该不该多叫几个 · shape 四种摆法，两种递活
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Bot, Bubble, C, CardP, ClawdAt, Crew, DEEP, DocI, DotAt, Five, Flow, Head, Hint, HotelI, L, Mo, MuseAt, Num, PillP, Pin, S, Sheet, slap, Slot, Strip, TagP, Tx, useBeats, useSub, ease,
} from './kit';

const ForkI: React.FC<{w?: number}> = ({w = 130}) => <svg width={w} height={w} viewBox="0 0 120 120" style={{display: 'block', overflow: 'visible'}}><circle cx="60" cy="60" r="38" fill="#fff" {...L} /><circle cx="60" cy="60" r="22" fill="none" stroke={S.greyDk} strokeWidth={4} /><path d="M12 16V44M4 16V34Q4 44 12 44Q20 44 20 34V16M12 44V108" {...L} fill="none" /><path d="M108 16Q96 30 98 58H108V108" fill="none" {...L} /></svg>;
const BusI: React.FC<{w?: number}> = ({w = 150}) => <svg width={w} height={(w * 100) / 140} viewBox="0 0 140 100" style={{display: 'block', overflow: 'visible'}}><rect x="8" y="12" width="124" height="66" rx="14" fill={S.lemon} {...L} />{[0, 1, 2].map((i) => <rect key={i} x={20 + i * 36} y="24" width="26" height="22" rx="4" fill="#fff" stroke={S.ink} strokeWidth={4} />)}<circle cx="38" cy="80" r="13" fill="#fff" {...L} /><circle cx="102" cy="80" r="13" fill="#fff" {...L} /></svg>;

// ------------------------------------------------------------------ team
export const Team: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, fin, craft, all] = b;
  const wait = sub(0, 3);
  const first = sub(3, 3);
  const h = all >= 0 ? (first >= 0 ? first : sub(3, 2) >= 0 ? sub(3, 2) : all) : craft >= 0 ? (sub(2, 5) >= 0 ? sub(2, 5) : craft) : fin >= 0 ? fin : sub(0, 5) >= 0 ? sub(0, 5) : sub(0, 1) >= 0 ? sub(0, 1) : f;
  return (
    <Sheet id="team" foot={all >= 0 ? (first >= 0 ? '第 8 讲 PDF 第 14 页' : '同一篇论文；六套测试、四种摆法合起来算') : craft >= 0 ? '同一篇论文的 PlanCraft 测试；第 8 讲 PDF 第 23 页' : fin >= 0 ? '论文 2512.08296，九个模型平均；第 8 讲 PDF 第 23 页' : '例子是我们配的；第 8 讲 PDF 第 14 页'}>
      <Head f={h} size={84}>{all >= 0 ? (first >= 0 ? '先让一个干' : sub(3, 2) >= 0 ? '平均下来，几乎没差' : '一共考了六套') : craft >= 0 ? (sub(2, 5) >= 0 ? '一拆开，前后断了' : '一步等一步的活') : fin >= 0 ? '能分头查的活' : sub(0, 5) >= 0 ? '要不要等前一步？' : sub(0, 1) >= 0 ? '几个一起干呢？' : '一个，记得住了'}</Head>
      <Strip cur={1} f={f} t="该不该加人" />
      {fin < 0 && <>
        <Slot x={100} y={580} w={420} h={270} r={34} f={f} gone={sub(0, 2)}><Hint y={100}>团建的活……</Hint></Slot><Slot x={540} y={580} w={420} h={270} r={34} f={f} gone={sub(0, 2)} />
        {sub(0, 2) >= 0 && <><CardP x={100} y={580} w={420} h={270} r={34} bg="#fff" anim={slap(sub(0, 2), 0, -0.8, 1.15)}><B x={34} y={30}><HotelI w={130} /></B><B x={196} y={44}><Tx size={62}>问酒店</Tx></B><B x={250} y={130}><Bot w={110} f={f} /></B></CardP><CardP x={540} y={580} w={420} h={270} r={34} bg="#fff" anim={slap(sub(0, 2), 6, 0.8, 1.15)}><B x={34} y={50}><ForkI w={130} /></B><B x={196} y={44}><Tx size={62}>问餐厅</Tx></B><B x={250} y={130}><Bot w={110} f={f} seed={2} c={S.sky} /></B></CardP>
          <TagP x={530} y={866} size={46} bg={S.mint} anim={slap(sub(0, 2), 14, 0)}>可以分头</TagP></>}
        <Slot x={100} y={960} w={860} h={230} r={34} f={f - 4} gone={wait} />
        {wait >= 0 && <><CardP x={100} y={960} w={860} h={230} r={34} bg="#fff" anim={slap(wait, 0, 0.3, 1.12)}><B x={44} y={58}><BusI w={170} /></B><B x={260} y={34}><Tx size={62}>大巴开到哪儿？</Tx></B><B x={260} y={126}><Tx size={46} color={DEEP}>得等酒店定下来</Tx></B></CardP><Arr x1={190} y1={858} x2={190} y2={950} p={ease(wait, 4, 14)} w={13} color={S.tomato} /></>}
      </>}
      {fin >= 0 && craft < 0 && <>
        <Slot x={100} y={570} w={860} h={150} r={32} f={fin} gone={sub(1, 1)} />
        {sub(1, 1) >= 0 && <CardP x={100} y={570} w={860} h={150} r={32} bg="#fff" anim={slap(sub(1, 1), 0, -0.3, 1.12)}><B x={30} y={16}><DocI w={88} /></B><B x={146} y={16}><Tx size={52}>分析公司财报</Tx></B>{['新闻', '公告', '业务'].map((t, i) => <B key={t} x={146 + i * 160} y={86}>{sub(1, 2) >= i * 7 ? <div style={{background: C.team, border: `4px solid ${S.ink}`, borderRadius: 14, padding: '0 22px', ...slap(sub(1, 2), i * 7, 0, 1.2)}}><Tx size={38}>{t}</Tx></div> : <div style={{width: 118, height: 46, border: `4px dashed ${S.greyDk}`, borderRadius: 14, boxSizing: 'border-box'}} />}</B>)}<B x={640} y={24}><Bot w={90} f={f} /></B><B x={736} y={24}><Bot w={90} f={f} seed={3} c={S.sky} /></B></CardP>}
        <CardP x={100} y={740} w={860} h={490} r={34} bg="#fff" anim={slap(fin, 4, 0.2, 1.08)}><B x={30} y={14}><Tx size={36} color="#5B5470">成功率（总预算一样）</Tx></B><B x={24} y={-6}><Five one={34.9} four={[54.8, 63.1, 60.9, 60.4]} best={1} g1={sub(1, 3)} g4={sub(1, 4)} c={C.up} h={318} /></B></CardP>
      </>}
      {craft >= 0 && all < 0 && <>
        <CardP x={100} y={570} w={860} h={150} r={32} bg="#fff" anim={slap(craft, 0, -0.3, 1.12)}><B x={30} y={16}><Tx size={48}>照配方做东西</Tx></B>{['查配方', '摆材料', '合成'].map((t, i) => <React.Fragment key={t}><B x={30 + i * 210} y={84}>{sub(2, 2) >= i * 9 ? <div style={{background: S.peach, border: `4px solid ${S.ink}`, borderRadius: 14, padding: '0 20px', ...slap(sub(2, 2), i * 9, 0, 1.2)}}><Tx size={38}>{t}</Tx></div> : <div style={{width: 150, height: 46, border: `4px dashed ${S.greyDk}`, borderRadius: 14, boxSizing: 'border-box'}} />}</B>{i < 2 && <B x={194 + i * 210} y={90}><svg width={40} height={36} viewBox="0 0 40 36" fill="none" stroke={S.ink} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"><path d="M5 18H34M24 8L34 18L24 28" /></svg></B>}</React.Fragment>)}<B x={690} y={22}><svg width={110} height={100} viewBox="0 0 110 100">{Array.from({length: 9}, (_, i) => <rect key={i} x={6 + (i % 3) * 34} y={2 + Math.floor(i / 3) * 32} width={32} height={30} fill={i > 2 ? '#B9A189' : '#fff'} stroke={S.ink} strokeWidth={4} />)}</svg></B></CardP>
        <CardP x={100} y={740} w={860} h={490} r={34} bg="#fff" anim={slap(craft, 4, 0.2, 1.08)}><B x={30} y={14}><Tx size={36} color="#5B5470">成功率（总预算一样）</Tx></B><B x={24} y={-6}><Five one={56.8} four={[17.0, 28.2, 33.2, 34.6]} best={3} g1={sub(2, 3)} g4={sub(2, 4)} c={C.down} h={318} /></B></CardP>
        {sub(2, 5) >= 0 && <TagP x={690} y={836} size={46} bg={S.yellow} anim={slap(sub(2, 5), 0, 3)}>各拿一截，看不全</TagP>}
      </>}
      {all >= 0 && <>
        <CardP x={100} y={580} w={860} h={210} r={34} bg="#fff" anim={slap(all, 0, -0.3, 1.12)}><B x={36} y={28}><Tx size={46} color="#4A4260">成绩，跟一个做比</Tx></B>{sub(3, 2) >= 0 ? <B x={36} y={96}><span style={{display: 'block', ...slap(sub(3, 2), 6, 0, 1.2)}}><Mo size={84}>−0.3%</Mo></span></B> : <B x={36} y={100} w={240} h={76} style={{border: `5px dashed ${S.greyDk}`, borderRadius: 16, boxSizing: 'border-box'}} />}<B x={400} y={98}><div style={{display: 'flex', gap: 14}}>{[0, 1, 2, 3].map((i) => <Bot key={i} w={92} f={f} seed={i} c={i ? '#B9C6DB' : S.sky} />)}</div></B></CardP>
        {([['先让一个 Agent 干', sub(3, 3), S.mint], ['看够不够用', sub(3, 4), S.lemon], ['不够，又拆得开，再加', sub(3, 5), C.team]] as const).map(([t, g, c], i) => <React.Fragment key={t}><Slot x={100} y={820 + i * 138} w={860} h={120} r={30} f={all - 4} gone={g} />{g >= 0 && <CardP x={100} y={820 + i * 138} w={860} h={120} bg={c} anim={slap(g, 0, i % 2 ? 0.5 : -0.5, 1.15)}><B x={30} y={22}><Num n={i + 1} s={66} /></B><B x={130} y={22}><Tx size={56}>{t}</Tx></B></CardP>}</React.Fragment>)}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ shape
const WAYS = [['alone', '各干各的'], ['lead', '有领头'], ['peer', '互相商量'], ['both', '两样都要']] as const;
const TURN: [string, number][] = [['一个 Agent', 7.2], ['各干各的', 11.4], ['互相商量', 26.1], ['有领头', 27.7], ['两样都要', 44.3]];
export const Shape: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, cost, pass] = b;
  const lead = sub(1, 2);
  const wide = sub(1, 4);
  const help = sub(2, 3);
  const h = pass >= 0 ? pass : cost >= 0 ? (lead >= 0 ? lead : cost) : f;
  return (
    <Sheet id="shape" foot={pass >= 0 ? '交接 handoff，帮忙 agent-as-tool；第 8 讲第 36–39 页' : cost >= 0 ? (lead >= 0 ? '怎么选，按第 8 讲 PDF 第 18–21 页归纳' : '论文 2512.08296 表 5，平均每题的来回数') : '第 8 讲 PDF 第 17–21 页'}>
      <Head f={h} size={84} dark>{pass >= 0 ? '把活递出去，两种' : cost >= 0 ? (lead >= 0 ? '怎么选？' : '越复杂，来回越多') : '四种摆法'}</Head>
      <Strip cur={1} f={f} t={pass >= 0 ? '怎么递活' : '怎么摆'} />
      {cost < 0 && WAYS.map(([k, t], i) => { const g = sub(0, i + 1); const x = 100 + (i % 2) * 440; const y = 570 + Math.floor(i / 2) * 334; return <React.Fragment key={k}><Slot x={x} y={y} w={420} h={318} r={34} f={f - i * 2} gone={g} dark><Hint y={120} dark>第 {i + 1} 种</Hint></Slot>{g >= 0 && <CardP x={x} y={y} w={420} h={318} r={34} bg="#fff" anim={slap(g, 0, i % 2 ? 0.8 : -0.8, 1.15)}><B x={28} y={16}><Tx size={48}>{t}</Tx></B><B x={30} y={92}><Crew kind={k} w={345} f={f} /></B></CardP>}</React.Fragment>; })}
      {cost >= 0 && pass < 0 && <>
        <CardP x={100} y={570} w={860} h={660} r={34} bg="#fff" anim={slap(cost, 0, 0.2, 1.08)}><B x={30} y={18}><Tx size={38} color="#5B5470">做一题，平均要几个来回</Tx></B>
          {TURN.map(([t, v], i) => { const g = i < 4 ? cost - 6 - i * 7 : sub(1, 1); const mark = (t === '有领头' && lead >= 0) || (t === '互相商量' && wide >= 0); return <B key={t} x={14} y={78 + i * 112} w={820} h={104} style={{background: mark ? '#FFF3B0' : undefined, borderRadius: 24}}><div style={{display: 'flex', alignItems: 'center', height: 104, paddingLeft: 16}}><div style={{width: 230}}><Tx size={42}>{t}</Tx></div>{g >= 0 ? <><div style={{width: 280 * (v / 44.3) * ease(g, 0, 18), height: 60, background: i === 0 ? S.grey : i === 4 ? S.tomato : C.team, border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} /><Mo size={i === 4 ? 54 : 48} style={{marginLeft: 16}}>{v}</Mo></> : <><div style={{width: 116, height: 54, border: `5px dashed ${S.greyDk}`, borderRadius: 12, boxSizing: 'border-box'}} /><Mo size={44} color={S.greyDk} style={{marginLeft: 14}}>?</Mo></>}</div></B>; })}
        </CardP>
        {sub(1, 1) >= 14 && lead < 0 && <TagP x={886} y={1148} size={38} bg={S.yellow} anim={slap(sub(1, 1), 14, 3)}>多五倍</TagP>}
        {lead >= 0 && <TagP x={824} y={1036} size={38} bg={S.mint} anim={slap(lead, 0, 2)}>{sub(1, 3) >= 0 ? '好管，但会忙' : '好管'}</TagP>}
        {wide >= 0 && <TagP x={824} y={924} size={38} bg={S.yellow} anim={slap(wide, 0, -2)}>撒开了找</TagP>}
      </>}
      {pass >= 0 && <>
        {([[570, '交接', '像转人工客服', sub(2, 1), S.peach], [908, '找人帮忙', '自己汇总', help, S.mint]] as const).map(([y, t, d, g, c], i) => <React.Fragment key={t}><Slot x={100} y={y} w={860} h={322} r={36} f={pass - i * 3} gone={g} dark><Hint y={126} dark>第 {i + 1} 种</Hint></Slot>{g >= 0 && <CardP x={100} y={y} w={860} h={322} r={36} bg="#fff" anim={slap(g, 0, i ? 0.4 : -0.4, 1.12)}><B x={0} y={0} w={860} h={88} style={{background: c, borderBottom: `6px solid ${S.ink}`}} /><B x={32} y={12}><Tx size={52}>{t}</Tx></B><B x={i ? 300 : 190} y={22}><Tx size={38} color="#4A4260">{d}</Tx></B></CardP>}</React.Fragment>)}
        {sub(2, 1) >= 0 && <><Pin x={200} y={776} anim={slap(sub(2, 1), 4, -3)}><Bot w={130} c={sub(2, 2) >= 0 ? S.grey : S.yellow} f={f} /></Pin><Pin x={850} y={776} anim={slap(sub(2, 1), 6, 3)}><Bot w={130} c={sub(2, 2) >= 0 ? S.yellow : '#B9C6DB'} f={f} seed={2} /></Pin></>}
        {sub(2, 2) >= 0 && <><Arr x1={286} y1={800} x2={764} y2={800} p={ease(sub(2, 2), 0, 14)} w={13} color={S.tomato} /><PillP x={526} y={734} size={40} bg={S.lemon} anim={slap(sub(2, 2), 4, 0)}>全部聊天记录</PillP><TagP x={770} y={862} size={42} bg={S.yellow} anim={slap(sub(2, 2), 22, 2)}>后面归它管</TagP></>}
        {help >= 0 && <><Pin x={200} y={1114} anim={slap(help, 4, -3)}><Bot w={130} c={S.yellow} f={f} /></Pin><Pin x={850} y={1114} anim={slap(help, 6, 3)}><Bot w={130} f={f} seed={2} /></Pin></>}
        {sub(2, 4) >= 0 && <><Arr x1={286} y1={1090} x2={764} y2={1090} p={ease(sub(2, 4), 0, 12)} w={12} color={S.tomato} /><PillP x={526} y={1036} size={38} bg={S.sky} anim={slap(sub(2, 4), 2, 0)}>任务 + 材料</PillP><Arr x1={764} y1={1150} x2={286} y2={1150} p={ease(sub(2, 4), 26, 40)} w={12} color={S.green} />{sub(2, 4) >= 28 && <PillP x={526} y={1196} size={38} bg={S.lemon} anim={slap(sub(2, 4), 28, 0)}>结果</PillP>}</>}
        {sub(2, 5) >= 0 && <TagP x={260} y={1200} size={42} bg={S.yellow} anim={slap(sub(2, 5), 0, -2)}>还归自己管</TagP>}
      </>}
    </Sheet>
  );
};
void Bubble; void ClawdAt; void DotAt; void MuseAt;
