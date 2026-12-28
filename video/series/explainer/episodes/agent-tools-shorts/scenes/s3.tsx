// learn 从练，到看说明 · many 搜五个、MCP · shell 各家装法
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Bars, Blocks, Bubble, C, CardP, clamp01, ClawdAt, CrossI, DEEP, DocI, DotAt, Draw, ease, fade, Head, Hint, Ink, Lens, LogI, Mo, Pill, PillP, Pin, PlugI, Robot, S, Sheet, Show, slap, Slot, TagP, TickI, Tx, useBeats, useSub, Win,
} from './kit';

// ------------------------------------------------------------------ learn
const Tpl: React.FC<{t: string; c?: string; w?: number; hot?: boolean}> = ({t, c = C.doc, w = 254, hot}) => (
  <div style={{width: w, height: 250, background: c, border: `${hot ? 9 : 6}px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', padding: '16px 18px'}}>
    <Tx size={42} style={{display: 'block', marginBottom: 14}}>{t}</Tx>
    {['名字', '说明', '参数'].map((x) => <div key={x} style={{display: 'flex', alignItems: 'center', gap: 12, height: 50}}><Tx size={32} w={800}>{x}</Tx><div style={{flex: 1, height: 14, borderRadius: 8, background: 'rgba(43,33,64,0.28)'}} /></div>)}
  </div>
);
export const Learn: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const paper = b[1];
  const how = b[2];
  const up = b[3];
  const flip = b[4];
  const keep = sub(2, 2);
  const drop = sub(2, 3);
  const turn = sub(4, 1);
  const RD: [string, string, number, React.ReactNode][] = [
    ['新工具怎么学', C.doc, sub(0, 1), <PlugI key="a" w={96} c={S.mint} />],
    ['半路断了怎么办', C.brake, sub(0, 2), <LogI key="b" w={92} n={2} />],
    ['靠不靠得住', C.check, sub(0, 3), <svg key="c" width={104} height={104} viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#fff" stroke={S.ink} strokeWidth="7" /><circle cx="50" cy="50" r="24" fill={S.tomato} stroke={S.ink} strokeWidth="7" /><circle cx="50" cy="50" r="7" fill="#fff" /></svg>],
  ];
  return (
    <Sheet id="school" foot={flip >= 0 ? '第 4 讲 PDF 第 47 页：从改模型，变成改工具的说明' : up >= 0 ? '答对的比例；论文表 4 的 ASDiv 题，模型是 60 亿参数的 GPT-J' : how >= 0 ? '第一句是论文图 1 的例子，译成中文；第二句是编的' : undefined}>
      <Head f={flip >= 0 ? (turn >= 0 ? turn : flip) : up >= 0 ? up : how >= 0 ? how : paper >= 0 ? paper : f} size={84}>{flip >= 0 ? (turn >= 0 ? '只练一次，学会看说明' : '每个工具都重练？') : up >= 0 ? '会按计算器以后' : how >= 0 ? (drop >= 0 ? '没用的，删掉' : keep >= 0 ? '有用的，留下' : '试着按一次计算器') : paper >= 0 ? '早先的办法：练' : '能动了，还不够'}</Head>
      {paper < 0 && <>{RD.map(([t, c, g, ic], i) => g < 0 ? <Slot key={t} x={120} y={500 + i * 236} w={820} h={204} r={40} f={f - i * 3} gone={-1}><Hint y={74}>{['来了新工具？', '跑到一半断了？', '能放心交给它吗？'][i]}</Hint></Slot> : <Pin key={t} x={530} y={602 + i * 236} r={40} anim={slap(g, 0, [-1, 1, -0.7][i], 1.25)}><div style={{width: 820, height: 204, background: c, border: `7px solid ${S.ink}`, borderRadius: 40, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 44, padding: '0 50px'}}><div style={{width: 110, display: 'flex', justifyContent: 'center'}}>{ic}</div><Tx size={68}>{t}</Tx></div></Pin>)}</>}
      {paper >= 0 && how < 0 && <>
        <Slot x={100} y={490} w={860} h={330} r={36} f={paper} gone={sub(1, 1)}><Hint y={138}>让模型练着用工具</Hint></Slot>
        {sub(1, 1) >= 0 && <CardP x={100} y={490} w={860} h={330} r={36} bg="#fff" anim={slap(sub(1, 1), 0, -0.6, 1.15)}><B x={44} y={36}><Tx size={42} w={800}>论文，2023 年</Tx></B><B x={44} y={108}><Mo size={108}>Toolformer</Mo></B><B x={44} y={250}><Tx size={40} w={800}>让模型自学怎么用工具</Tx></B></CardP>}
        <Slot x={100} y={860} w={860} h={360} r={36} f={paper - 4} gone={sub(1, 2)}><Hint y={150}>教材谁来写？</Hint></Slot>
        {sub(1, 2) >= 0 && <><CardP x={100} y={860} w={860} h={360} r={36} bg={S.lemon} anim={slap(sub(1, 2), 0, 0.5, 1.15)} /><Pin x={270} y={1040} anim={slap(sub(1, 2), 4, -3)}><Robot w={240} f={f} /></Pin><Arr x1={410} y1={1040} x2={540} y2={1040} p={ease(sub(1, 2), 12, 22)} w={12} /><Pin x={690} y={1030} anim={slap(sub(1, 2), 16, 4)}><DocI w={190} /></Pin><TagP x={810} y={1150} size={44} bg="#fff" anim={slap(sub(1, 2), 24, -3)}>它自己写</TagP></>}
      </>}
      {how >= 0 && up < 0 && <>
        <CardP x={100} y={490} w={860} h={366} r={36} bg={keep >= 0 ? '#DDF8EA' : '#fff'} anim={slap(how, 0, -0.4, 1.12)}>
          <B x={36} y={28}><Tx size={44}>1400 人参加，400 人通过，</Tx></B><B x={36} y={102}><Tx size={44}>也就是……</Tx></B>
          <B x={36} y={176}>{sub(2, 1) >= 0 ? <div style={{...slap(sub(2, 1), 0, 0, 1.2), transformOrigin: 'left center', background: C.fmt, border: `5px solid ${S.ink}`, borderRadius: 18, padding: '8px 20px', display: 'inline-block'}}><Tx size={42}>按计算器：<Mo size={42}>400 ÷ 1400 → 0.29</Mo></Tx></div> : <div style={{width: 560, height: 66, border: `5px dashed ${S.greyDk}`, borderRadius: 18}} />}</B>
          <B x={36} y={274}><Show g={keep}><Tx size={48}><span style={{background: S.yellow, borderRadius: 10, padding: '2px 14px'}}>29%</span>，好猜了</Tx></Show></B>
        </CardP>
        {keep >= 0 && <Pin x={846} y={800} r={26} anim={slap(keep, 10, 4)}><div style={{display: 'flex', gap: 14, alignItems: 'center', background: S.green, border: `6px solid ${S.ink}`, borderRadius: 26, padding: '10px 24px'}}><TickI s={44} c="#fff" /><Tx size={46} color="#fff">留下</Tx></div></Pin>}
        <Slot x={100} y={896} w={860} h={330} r={36} f={how - 6} gone={drop}><Hint y={138}>{keep < 0 ? '帮上忙没有？' : '要是没帮上忙呢？'}</Hint></Slot>
        {drop < 0 && <Pin x={790} y={1060} anim={slap(how, 8, 3)}><Robot w={200} f={f} mood={keep >= 0 ? 'ok' : 'busy'} /></Pin>}
        {drop >= 0 && <><CardP x={100} y={896} w={860} h={330} r={36} bg="#FFE1DD" anim={fade(slap(drop, 0, 0.4, 1.12), 1 - 0.35 * ease(drop, 24, 34))}><B x={36} y={28}><Tx size={44}>这家店开了 12 年，老板</Tx></B><B x={36} y={104}><div style={{background: C.fmt, border: `5px solid ${S.ink}`, borderRadius: 18, padding: '8px 20px', display: 'inline-block'}}><Tx size={42}>按计算器：<Mo size={42}>12 × 1 → 12</Mo></Tx></div></B><B x={36} y={206}><Tx size={44}>很热情。</Tx></B></CardP>
          <Pin x={846} y={1170} r={26} anim={slap(drop, 16, -4)}><div style={{display: 'flex', gap: 14, alignItems: 'center', background: S.tomato, border: `6px solid ${S.ink}`, borderRadius: 26, padding: '10px 24px'}}><CrossI s={40} c="#fff" /><Tx size={46} color="#fff">删掉</Tx></div></Pin></>}
      </>}
      {up >= 0 && flip < 0 && <>
        <CardP x={100} y={490} w={860} h={330} r={36} bg="#fff" anim={slap(up, 0, -0.4, 1.12)} />
        <Pin x={270} y={654} anim={slap(up, 4, -3)}><Robot w={240} f={f} /></Pin>
        {sub(3, 1) >= 0 ? <Pin x={690} y={650} anim={slap(sub(3, 1), 0, 4)}><svg width={210} height={250} viewBox="0 0 168 200"><rect x="6" y="6" width="156" height="188" rx="22" fill={S.lilac} stroke={S.ink} strokeWidth="8" /><rect x="26" y="26" width="116" height="42" rx="10" fill="#fff" stroke={S.ink} strokeWidth="6" />{Array.from({length: 9}, (_, i) => <rect key={i} x={26 + (i % 3) * 42} y={84 + Math.floor(i / 3) * 34} width="32" height="24" rx="7" fill={Math.floor(f / 8) % 9 === i ? S.yellow : '#fff'} stroke={S.ink} strokeWidth="5" />)}</svg></Pin> : <Slot x={560} y={540} w={260} h={230} r={30} f={up - 4} gone={-1} />}
        {sub(3, 1) >= 0 && <Arr x1={410} y1={650} x2={560} y2={650} p={ease(sub(3, 1), 6, 16)} w={12} />}
        <CardP x={100} y={860} w={860} h={366} r={36} bg="#fff" anim={slap(up, 8, 0.4, 1.12)}><B x={36} y={26}><Tx size={42}>小学应用题，答对多少</Tx></B><B x={36} y={104}><Bars full={400} max={42} lw={196} rh={118} size={44} rows={[{t: '练之前', v: 7.5, g: sub(3, 2), c: S.grey}, {t: '练完', v: 40.4, g: sub(3, 3), c: S.green, hot: true}]} /></B></CardP>
      </>}
      {flip >= 0 && <>
        {turn < 0 && <>{[0, 1, 2].map((i) => <React.Fragment key={i}><CardP x={100} y={490 + i * 248} w={860} h={220} r={34} bg="#fff" anim={slap(flip, i * 12, i % 2 ? 0.5 : -0.5, 1.15)} />{flip >= i * 12 && <><Pin x={240} y={600 + i * 248} anim={slap(flip, 4 + i * 12, -4)}><PlugI w={104} c={[S.mint, S.sky, S.peach][i]} /></Pin><Arr x1={330} y1={600 + i * 248} x2={420} y2={600 + i * 248} p={ease(flip, 8 + i * 12, 16 + i * 12)} w={11} /><Pin x={540} y={600 + i * 248} anim={slap(flip, 10 + i * 12, 2)}><Robot w={150} f={f + i * 9} mood="busy" /></Pin><PillP x={790} y={600 + i * 248} size={46} bg={S.peach} anim={slap(flip, 14 + i * 12, 3)}>重练一回</PillP></>}</React.Fragment>)}</>}
        {turn >= 0 && <>
          <CardP x={100} y={490} w={860} h={300} r={36} bg="#fff" anim={slap(turn, 0, -0.4, 1.12)} />
          <Pin x={250} y={640} anim={slap(turn, 4, -3)}><Robot w={210} f={f} /></Pin><Pin x={640} y={606} anim={slap(turn, 10, 1)}><Bubble size={50} tail="l">看说明，照着用</Bubble></Pin>
          {sub(4, 3) >= 0 && <PillP x={680} y={728} size={42} bg={S.green} color="#fff" anim={slap(sub(4, 3), 18, -2)}>新的也会用</PillP>}
          {[['改日程', sub(4, 2)], ['查天气', sub(4, 2) - 8], ['新工具', sub(4, 3)]].map(([t, g], i) => (g as number) < 0 ? <Slot key={i} x={103 + i * 300} y={870} w={254} h={250} r={26} f={turn - 8 - i * 2} gone={-1} /> : <Pin key={i} x={230 + i * 300} y={995} r={26} anim={slap(g as number, 0, [-1.5, 1, 2][i], 1.3)}><Tpl t={t as string} c={i === 2 ? S.mint : C.doc} hot={i === 2} /></Pin>)}
          {sub(4, 2) >= 0 && <TagP x={530} y={1190} size={46} bg="#fff" anim={slap(sub(4, 2), 14, -1)}>都按同一种格式写</TagP>}
        </>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ many
const PICK = [7, 22, 31, 48, 60];
const SW: [string, string][] = [['软件 A', S.sky], ['软件 B', S.peach], ['软件 C', S.lilac]];
const CalIcon: React.FC<{w?: number; hot?: boolean}> = ({w = 220, hot}) => <div style={{width: w, height: w * 0.86, background: '#fff', border: `${hot ? 9 : 6}px solid ${S.ink}`, borderRadius: 28, boxSizing: 'border-box', overflow: 'hidden'}}><div style={{height: w * 0.22, background: S.tomato, borderBottom: `6px solid ${S.ink}`}} /><div style={{textAlign: 'center', paddingTop: w * 0.11}}><Tx size={w * 0.27}>日历</Tx></div></div>;
export const Many: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const again = b[1];
  const talk = b[2];
  const big = sub(0, 1);
  const lens = sub(0, 2);
  const five = sub(0, 3);
  const give = sub(0, 4);
  const mcp = sub(1, 2);
  return (
    <Sheet id="plug" foot={talk >= 0 ? '这两步在 MCP 里叫 tools/list 和 tools/call' : again >= 0 ? undefined : big >= 0 ? '出自 ToolLLM 论文（2023）；格子只画了一部分' : undefined}>
      <Head f={talk >= 0 ? talk : again >= 0 ? (mcp >= 0 ? mcp : again) : lens >= 0 ? lens : big >= 0 ? big : f} size={84}>{talk >= 0 ? '先问有什么，再用' : again >= 0 ? (mcp >= 0 ? 'MCP：统一接法' : '换个软件，又得重接') : lens >= 0 ? '先搜，再给它看' : big >= 0 ? '一万六千多个接口' : '说明多了，也麻烦'}</Head>
      {again < 0 && <>
        <CardP x={100} y={490} w={860} h={400} r={36} bg="#fff" anim={slap(f, 4, -0.4, 1.12)}>
          <B x={30} y={26}><div style={{display: 'grid', gridTemplateColumns: 'repeat(14, 46px)', gap: 11}}>{Array.from({length: 70}, (_, i) => { const p = PICK.includes(i) ? ease(five, PICK.indexOf(i) * 4, 6 + PICK.indexOf(i) * 4) : 0; return <div key={i} style={{width: 46, height: 58, borderRadius: 10, boxSizing: 'border-box', border: `5px solid ${S.ink}`, background: p > 0.5 ? S.yellow : C.doc, opacity: ease(f, 4 + (i % 14) * 1.2, 10 + (i % 14) * 1.2) * (five >= 0 && p < 0.5 ? 0.35 : 1), transform: `scale(${1 + 0.18 * p})`}} />; })}</div></B>
        </CardP>
        {lens >= 0 && five < 20 && <div style={{position: 'absolute', left: 215 + 460 * clamp01(lens / 40), top: 605, ...slap(lens, 0, -8)}}><Lens w={170} c="rgba(233,248,255,0.25)" /></div>}
        <CardP x={100} y={930} w={860} h={296} r={36} bg="#fff" anim={slap(f, 10, 0.4, 1.12)} />
        {big < 0 ? <><ClawdAt x={250} y={1078} s={200} anim={slap(f, 12, -3)} pose={{eyes: f % 30 < 15 ? 'left' : 'right'}} /><TagP x={620} y={1020} size={50} bg={S.peach} anim={slap(f, 16, -2)}>占地方</TagP><TagP x={690} y={1140} size={50} bg={S.tomato} color="#fff" anim={slap(f, 44, 2)}>容易选错</TagP></>
          : <>
            {five < 0 && <><Mo size={140} color={DEEP} style={{position: 'absolute', left: 170, top: 984, ...slap(big, 0, 0, 1.2)}}>16,464</Mo><Tx size={46} style={{position: 'absolute', left: 716, top: 1052}}>个接口</Tx></>}
            {five >= 0 && <>{PICK.map((_, i) => <Pin key={i} x={176 + i * 86 + (give >= 0 ? 30 * ease(give, 0, 14) : 0)} y={1078} r={14} anim={slap(five, 6 + i * 4, [-3, 2, -1, 3, -2][i])}><div style={{width: 72, height: 100, background: S.yellow, border: `6px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box'}} /></Pin>)}
              {give >= 0 ? <><Arr x1={620} y1={1078} x2={700} y2={1078} p={ease(give, 4, 14)} w={12} /><ClawdAt x={828} y={1078} s={190} anim={slap(give, 6, 3)} wave={9} /></> : <Tx size={48} style={{position: 'absolute', left: 640, top: 1050}}>只留五个</Tx>}</>}
          </>}
      </>}
      {again >= 0 && talk < 0 && <>
        <Pin x={530} y={590} anim={slap(again, 4, -2)}><CalIcon w={220} /></Pin>
        {SW.map(([t, c], i) => { const g = i === 0 ? again - 8 : sub(1, 1) - (i - 1) * 14; const x = 230 + i * 300; return g < 0 ? <Slot key={t} x={x - 126} y={1050} w={252} h={160} r={30} f={again - 6} gone={-1} /> : <React.Fragment key={t}>
          {mcp < 0 && <Ink><Draw d={`M${530 + (i - 1) * 60} 690C${530 + (i - 1) * 90} 840 ${x} 860 ${x} 1040`} p={ease(g, 4, 18)} c={[S.blue, S.tomato, S.purple][i]} w={14} /></Ink>}
          <Pin x={x} y={1130} r={30} anim={slap(g, 0, [-2, 0, 2][i], 1.25)}><div style={{width: 252, height: 160, background: c, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={52}>{t}</Tx></div></Pin>
          {mcp < 0 && <PillP x={x + (i === 1 ? 0 : 0)} y={930} size={38} bg="#fff" anim={slap(g, 12, [3, -2, -3][i])}>{i ? '又接一遍' : '接一遍'}</PillP>}
        </React.Fragment>; })}
        {mcp >= 0 && <><Ink><Draw d="M530 690V780" p={ease(mcp, 0, 6)} w={16} c={S.green} />{[0, 1, 2].map((i) => <Draw key={i} d={`M530 900C530 960 ${230 + i * 300} 960 ${230 + i * 300} 1044`} p={ease(mcp, 8, 20)} w={16} c={S.green} />)}</Ink><Pin x={530} y={846} r={34} anim={slap(mcp, 4, -1.5, 1.4)}><div style={{background: S.mint, border: `8px solid ${S.ink}`, borderRadius: 34, padding: '10px 54px'}}><Mo size={96}>MCP</Mo></div></Pin></>}
      </>}
      {talk >= 0 && <>
        <CardP x={100} y={490} w={860} h={370} r={36} bg="#fff" anim={slap(talk, 0, -0.4, 1.12)} />
        <Pin x={226} y={592} r={26} anim={slap(talk, 4, -2)}><div style={{background: S.sky, border: `6px solid ${S.ink}`, borderRadius: 26, padding: '22px 28px'}}><Tx size={46}>软件</Tx></div></Pin><Pin x={620} y={584} anim={slap(talk, 10, 1)}><Bubble size={48} tail="l">你有哪些工具？</Bubble></Pin>
        <Pin x={836} y={752} anim={slap(talk, 26, 2)}><CalIcon w={156} /></Pin>
        {talk >= 26 && <Pin x={430} y={756} anim={slap(talk, 34, -1)}><Bubble size={44} tail="r">查日程、改日程</Bubble></Pin>}
        <Slot x={100} y={896} w={860} h={330} r={36} f={talk - 6} gone={sub(2, 1)}><Hint y={138}>知道有什么了，然后呢？</Hint></Slot>
        {sub(2, 1) >= 0 && sub(2, 2) < 0 && <><CardP x={100} y={896} w={860} h={330} r={36} bg="#fff" anim={slap(sub(2, 1), 0, 0.4, 1.12)} /><Pin x={226} y={1060} r={26} anim={slap(sub(2, 1), 4, -2)}><div style={{background: S.sky, border: `6px solid ${S.ink}`, borderRadius: 26, padding: '22px 28px'}}><Tx size={46}>软件</Tx></div></Pin><Pin x={630} y={1058} anim={slap(sub(2, 1), 8, 1)}><Bubble size={46} tail="l">用「改日程」<br /><Mo size={44}>15:30–16:00</Mo></Bubble></Pin></>}
        {sub(2, 2) >= 0 && <><CardP x={100} y={896} w={860} h={330} r={36} bg={S.mint} anim={slap(sub(2, 2), 0, 0.4, 1.12)} /><Pin x={250} y={1060} anim={slap(sub(2, 2), 4, -2)}><CalIcon w={190} /></Pin><TagP x={250} y={1180} size={38} bg="#fff" anim={slap(sub(2, 2), 10, -2)}>只接一次</TagP>
          {sub(2, 3) < 0 && [0, 1, 2].map((i) => <Slot key={i} x={590} y={919 + i * 100} w={300} h={82} r={20} f={sub(2, 2) - 6} gone={-1} />)}
          {SW.map(([t, c], i) => <React.Fragment key={t}><Arr x1={370} y1={1060} x2={560} y2={960 + i * 100} p={ease(sub(2, 3), i * 5, 10 + i * 5)} w={9} />{sub(2, 3) >= i * 5 && <Pin x={740} y={960 + i * 100} r={20} anim={slap(sub(2, 3), 6 + i * 5, [1, -1, 1][i])}><div style={{width: 300, height: 82, background: c, border: `6px solid ${S.ink}`, borderRadius: 20, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}><Tx size={42}>{t}</Tx><TickI s={38} /></div></Pin>}</React.Fragment>)}</>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ shell
const Term: React.FC<{y: number; g: number; name: string; bar: string; lines: [string, string | null, number, string?][]; note: React.ReactNode; ng: number; bad?: boolean}> = ({y, g, name, bar, lines, note, ng}) => g < 0 ? null : (
  <Pin x={530} y={y + 172} r={26} anim={slap(g, 0, y > 700 ? 0.4 : -0.4, 1.12)}><Win w={860} h={344} bar={bar} title={name} ts={38} bg={S.ink}><div style={{padding: '14px 30px'}}>
    {lines.map(([c, r, lg, tip], i) => <div key={i} style={{height: 54, opacity: ease(lg, 0, 5)}}>{r === null ? <Mo size={42} color="#fff"><span style={{color: S.mint}}>$ </span>{c}</Mo> : <Mo size={42} color={S.yellow}>{c}</Mo>}{tip && <Tx size={36} color="#B9AFD6" style={{position: 'absolute', left: 390}}>{tip}</Tx>}</div>)}
    <div style={{marginTop: 14, opacity: ease(ng, 0, 6)}}><Pill bg="#fff" size={38}>{note}</Pill></div>
  </div></Win></Pin>
);
export const Shell: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const oh = b[1];
  const cmp = b[2];
  const pick = b[3];
  const same = sub(2, 3);
  const rate = sub(2, 4);
  const cost = sub(2, 5);
  return (
    <Sheet id="shell" foot={rate >= 0 ? '花费按其中一套测试的平均画，个别模型差到 5 倍；成功率是示意' : cmp >= 0 ? 'HarnessTax（Arena，2026 年 9 月），两套编程测试，各抽 30 题' : 'mini-SWE-agent 和 OpenHands 都是写代码用的 Agent；目录是举例'}>
      <Head f={pick >= 0 ? pick : cmp >= 0 ? cmp : f} size={84}>{pick >= 0 ? '分数和花费，都要看' : cmp >= 0 ? '换一套，差多少？' : '同样五块，装法不同'}</Head>
      {cmp < 0 && <>
        <Slot x={100} y={490} w={860} h={344} r={26} f={f - 2} gone={sub(0, 1)}><Hint y={146}>有的只给一个工具……</Hint></Slot>
        <Slot x={100} y={880} w={860} h={344} r={26} f={f - 6} gone={oh}><Hint y={146}>换一家呢？</Hint></Slot>
        <Term y={490} g={sub(0, 1)} name="mini-SWE-agent：只有命令行" bar={S.sky} lines={[['cd src', null, sub(0, 2), '进 src 文件夹'], ['pwd', null, sub(0, 3) - 6, '我现在在哪？'], ['/project', '', sub(0, 3) - 18, '还在外面']]} note="又回到原处" ng={sub(0, 3) - 28} />
        <Term y={880} g={oh} name="OpenHands：终端一直开着" bar={S.peach} lines={[['cd src', null, sub(1, 0) - 14, '进 src 文件夹'], ['pwd', null, sub(1, 1), '我现在在哪？'], ['/project/src', '', sub(1, 1) - 10, '在 src 里']]} note="就留在那儿" ng={sub(1, 1) - 18} />
      </>}
      {cmp >= 0 && <>
        <CardP x={100} y={490} w={860} h={330} r={36} bg="#fff" anim={slap(cmp, 0, -0.4, 1.12)}><B x={36} y={22}><Tx size={42}>{sub(2, 2) >= 0 ? <>7 个模型 × 3 套 Harness</> : '统一条件，测编程任务'}</Tx></B></CardP>
        {Array.from({length: 21}, (_, i) => { const c = i % 7; const r = Math.floor(i / 7); const g = sub(2, 2) - c * 2 - r * 4; const lit = same >= 0 && c === 3; return g < 0 ? <div key={i} style={{position: 'absolute', left: 126 + c * 118, top: 583 + r * 72, width: 100, height: 58, borderRadius: 16, boxSizing: 'border-box', border: `4px dashed ${S.greyDk}`, opacity: 0.6 * clamp01((cmp - 6) / 8)}} /> : <Pin key={i} x={176 + c * 118} y={612 + r * 72} r={16} shadow={false} anim={slap(g, 0, 0, 1.3)}><div style={{width: 100, height: 58, borderRadius: 16, boxSizing: 'border-box', border: `${lit ? 7 : 5}px solid ${S.ink}`, background: [S.sky, S.lemon, S.peach][r], opacity: same >= 0 && !lit ? 0.35 : 1}} /></Pin>; })}
        {same >= 0 && rate < 0 && <TagP x={770} y={832} size={42} bg={S.yellow} anim={slap(same, 4, 3)}>只换 Harness</TagP>}
        {[['成功率', '平均差几个点', rate], ['花的钱', '能差一倍', cost]].map(([t, n, g], i) => (g as number) < 0 ? <Slot key={i} x={100 + i * 446} y={870} w={414} h={356} r={36} f={cmp - 6 - i * 3} gone={-1}><Hint y={26}>{i ? '钱？' : '成功率？'}</Hint></Slot> : <CardP key={i} x={100 + i * 446} y={870} w={414} h={356} r={36} bg="#fff" anim={slap(g as number, 0, i ? 1 : -1, 1.18)}><B x={30} y={22}><Tx size={44}>{t}</Tx></B>
          <B x={40} y={96} w={334} h={170}><div style={{display: 'flex', alignItems: 'flex-end', gap: 26, height: 164, borderBottom: `6px solid ${S.ink}`}}>{(i ? [0.46, 0.58, 0.92] : [0.91, 0.88, 0.9]).map((v, k) => <div key={k} style={{width: 90, height: 160 * v * ease(g as number, 4 + k * 4, 16 + k * 4), background: [S.sky, S.lemon, S.peach][k], border: `6px solid ${S.ink}`, borderBottom: 'none', borderRadius: '14px 14px 0 0', boxSizing: 'border-box'}} />)}</div></B>
          <B x={30} y={286}><Tx size={42} color={i ? DEEP : S.ink}>{n}</Tx></B></CardP>)}
        {pick >= 0 && <><Pin x={462} y={920} anim={slap(pick, 6, -4)}><div style={{background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 60, padding: 14}}><TickI s={52} p={ease(pick, 8, 18)} /></div></Pin><Pin x={908} y={920} anim={slap(pick, 20, 4)}><div style={{background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 60, padding: 14}}><TickI s={52} p={ease(pick, 22, 32)} /></div></Pin></>}
      </>}
    </Sheet>
  );
};
void Blocks; void DotAt;
