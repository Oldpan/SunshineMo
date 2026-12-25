// keep 记些什么 · tidy 记进去还得收拾 · use 记得住，还得会用
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Bars, bob, Bubble, C, CakeI, CardP, CarI, ClawdAt, CrossI, DEEP, DotAt, Draw, ease, Head, Hint, HotelI, Ink, L, Lens, MEM, MemBox, Mo, MuseAt, NoodleI, Num, Person, PillP, Pin, Robot, S, Sheet, Show, slap, Slip, SlipP, Slot, Strip, TagP, TickI, Tx, useBeats, useSub, Win,
} from './kit';

// ------------------------------------------------------------------ keep
const KIND = [['发生过的事', '“上次那家餐厅太吵了”', MEM.raw], ['知道的事实', '老地方 = 博尔德那家', MEM.fact], ['会做的步骤', '订酒店：先比价，再下单', MEM.how]] as const;
export const Keep: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, raw, fact, how] = b;
  const sum = sub(2, 3);
  const old = sub(3, 4);
  const h = how >= 0 ? (old >= 0 ? old : how) : fact >= 0 ? (sub(2, 4) >= 0 ? sub(2, 4) : fact) : raw >= 0 ? raw : f;
  return (
    <Sheet id="drawer" foot={how >= 0 ? (old >= 0 ? '旧步骤会过期：第 7 讲 PDF 第 41、66 页' : '论文 AWM 表 2；GPT-4，题型不重样；第 7 讲 PDF 第 38 页') : fact >= 0 ? '例子是我们配的；做法见第 7 讲 PDF 第 51–56 页' : raw >= 0 ? 'MemGPT 表 2；GPT-4，每次对话十来条消息；第 7 讲第 47 页' : '第 7 讲 PDF 第 18–20 页'}>
      <Head f={h} size={84}>{how >= 0 ? (old >= 0 ? '网站一改版，就过期' : '做成一次，就存下来') : fact >= 0 ? (sub(2, 4) >= 0 ? '总结也会出错' : '知道的事实') : raw >= 0 ? '发生过的事，留原话' : '该记些什么？'}</Head>
      <Strip cur={0} f={f} t={how >= 0 ? '会做的步骤' : fact >= 0 ? '知道的事实' : raw >= 0 ? '发生过的事' : '记什么'} />
      {raw < 0 && KIND.map(([t, d, c], i) => { const g = i < 2 ? sub(0, 2) - i * 16 : sub(0, 3); return <React.Fragment key={t}><Slot x={100} y={580 + i * 218} w={860} h={196} r={34} f={f - i * 3} gone={g}><Hint y={70} size={46}>第 {i + 1} 种</Hint></Slot>{g >= 0 && <CardP x={100} y={580 + i * 218} w={860} h={196} r={34} bg={c} anim={slap(g, 0, i % 2 ? 0.6 : -0.6, 1.15)}><B x={40} y={26}><Tx size={64}>{t}</Tx></B><B x={40} y={116}><Tx size={42} color="#4A4260">{d}</Tx></B><B x={680} y={74} w={130} h={26} style={{background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 13, boxSizing: 'border-box'}} /></CardP>}</React.Fragment>; })}
      {raw >= 0 && fact < 0 && <>
        <Pin x={230} y={720} anim={slap(raw, 0, -3)}><Robot w={210} f={f} mood={sub(1, 4) >= 0 ? 'ok' : 'busy'} /></Pin>
        {sub(1, 1) >= 0 && <TagP x={230} y={868} size={44} bg={S.ink} color="#fff" anim={slap(sub(1, 1), 0, -2)}>GPT-4</TagP>}
        <Slot x={400} y={610} w={560} h={190} r={36} f={raw} gone={sub(1, 2)}><Hint y={66}>考它一道题</Hint></Slot>
        {sub(1, 2) >= 0 && <Pin x={680} y={704} anim={slap(sub(1, 2), 0, 1)}><Bubble size={56} tail="l">上次我说过<br />什么来着？</Bubble></Pin>}
        <CardP x={100} y={930} w={860} h={290} r={34} bg="#fff" anim={slap(raw, 6, 0.3, 1.1)}><B x={34} y={26}><Tx size={40} color="#4A4260">答对的比例</Tx></B><B x={34} y={84}><Bars full={300} max={100} lw={270} rh={96} size={46} rows={[{t: '只给摘要', v: 32.1, g: sub(1, 3), c: S.grey, s: '32.1%'}, {t: '能翻原话', v: 92.5, g: sub(1, 4), c: MEM.raw, s: '92.5%', hot: true}]} /></B></CardP>
      </>}
      {fact >= 0 && how < 0 && <>
        <SlipP x={530} y={640} w={860} h={112} size={52} k="老地方" v="博尔德那家酒店" anim={slap(fact, 0, -0.4, 1.12)} />
        <PillP x={820} y={708} size={36} bg="#fff" anim={slap(fact, 10, 3)}>你直接说的</PillP>
        {[0, 1, 2].map((i) => { const g = sub(2, 2) - i * 8; return <React.Fragment key={i}><Slot x={100 + i * 296} y={770} w={268} h={140} r={30} f={fact - 2} gone={g} />{g >= 0 && <CardP x={100 + i * 296} y={770} w={268} h={140} r={30} bg={MEM.raw} anim={slap(g, 0, [-1.5, 1, 2][i], 1.2)}><B x={0} y={18} w={256} style={{textAlign: 'center'}}><Tx size={46}>{['太远了', '有点远', '又这么远'][i]}</Tx></B><B x={0} y={84} w={256} style={{textAlign: 'center'}}><Tx size={30} color="#5B4E1E">第 {i + 1} 回</Tx></B></CardP>}</React.Fragment>; })}
        <Slot x={100} y={1010} w={860} h={124} r={18} f={fact - 4} gone={sum}><Hint y={36}>{sub(2, 1) >= 0 ? '它自己总结……' : '……'}</Hint></Slot>
        {[234, 530, 826].map((x, i) => <Arr key={x} x1={x} y1={916} x2={530 + (i - 1) * 110} y2={1000} p={ease(sum, i * 3, 12 + i * 3)} w={10} color={S.tomato} />)}
        {sum >= 0 && <><SlipP x={530} y={1072} w={860} h={124} size={56} v="车程别超过一小时" anim={slap(sum, 4, 0.4, 1.15)} /><Pin x={860} y={1072} anim={slap(sum, 8, 0)}><CarI w={120} /></Pin></>}
        {sub(2, 4) >= 0 && <TagP x={300} y={1190} size={46} bg={S.tomato} color="#fff" anim={slap(sub(2, 4), 0, -2)}>可能总结错</TagP>}
        {sub(2, 5) >= 0 && <><TagP x={720} y={1190} size={46} bg={MEM.raw} anim={slap(sub(2, 5), 0, 2)}>原话还在，能核对</TagP></>}
      </>}
      {how >= 0 && <>
        <CardP x={100} y={580} w={400} h={640} r={34} bg="#fff" anim={slap(how, 0, -0.6, 1.12)}><B x={28} y={22}><Tx size={46}>攒下的步骤</Tx></B>
          {['打开网站', '搜这个地名', '点第一条', '抄下来'].map((t, i) => { const g = sub(3, 2) - i * 7; const bad = old >= 0 && i === 2; const fix = sub(3, 5) >= 0 && i === 2; return <B key={t} x={24} y={108 + i * 126} w={340} h={106} style={{border: `5px ${g >= 0 ? 'solid' : 'dashed'} ${g >= 0 ? S.ink : S.greyDk}`, borderRadius: 24, boxSizing: 'border-box', background: g < 0 ? 'transparent' : fix ? S.yellow : bad ? '#FFB3AB' : MEM.how, display: 'flex', alignItems: 'center', gap: 16, paddingLeft: 18}}>{g >= 0 && <><Num n={i + 1} s={56} /><Tx size={42}>{fix ? '点新按钮' : t}</Tx></>}</B>; })}</CardP>
        {old < 0 ? <>
          <Pin x={730} y={690} anim={slap(how, 5, 3)}><Robot w={200} f={f} /></Pin>
          {sub(3, 1) >= 0 && <PillP x={730} y={832} size={38} bg="#fff" anim={slap(sub(3, 1), 0, 2)}>上网办事</PillP>}
          <CardP x={530} y={890} w={430} h={330} r={34} bg="#fff" anim={slap(how, 8, 0.6, 1.12)}><B x={26} y={20}><Tx size={40} color="#4A4260">成功率</Tx></B>
            {([['没有步骤', 20.5, S.grey, '20.5%'], ['带着步骤', 33.2, MEM.how, '33.2%']] as const).map(([t, v, c, s], i) => { const g = sub(3, 3) - i * 14; return <B key={t} x={26} y={78 + i * 118}><Tx size={36}>{t}</Tx><div style={{display: 'flex', alignItems: 'center', height: 64, gap: 14}}>{g >= 0 ? <><div style={{width: 170 * (v / 33.2) * ease(g, 0, 16), height: 50, background: c, border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} /><Mo size={i ? 54 : 46}>{s}</Mo></> : <><div style={{width: 110, height: 48, border: `5px dashed ${S.greyDk}`, borderRadius: 12, boxSizing: 'border-box'}} /><Mo size={44} color={S.greyDk}>?</Mo></>}</div></B>; })}</CardP>
        </> : <>
          <Pin x={745} y={760} r={26} anim={slap(old, 0, 1, 1.15)}><Win w={430} h={360} title="网站改版了" ts={38} bar={S.tomato} bg="#fff">{[0, 1, 2].map((i) => <div key={i} style={{margin: '22px 28px 0', height: 58, background: ['#FFE1DD', S.yellow, '#FFE1DD'][i], border: `4px solid ${S.ink}`, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i === 1 && <Tx size={36}>新按钮</Tx>}</div>)}</Win></Pin>
          <Pin x={466} y={992} anim={slap(old, 6, 0)}>{sub(3, 5) >= 0 ? <TickI s={80} p={ease(sub(3, 5), 0, 10)} /> : <CrossI s={80} p={ease(old, 6, 18)} />}</Pin>
          <Slot x={560} y={990} w={370} h={200} r={36} f={old} gone={sub(3, 5)} />
          {sub(3, 5) >= 0 && <Pin x={745} y={1090} anim={slap(sub(3, 5), 0, -2)}><Bubble size={60} tail="l">得跟着改</Bubble></Pin>}
        </>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ tidy
const OPS = [['加', '没记过的', '大巴八点发车', S.mint], ['改', '说得更全的', '大巴八点，在东门', S.sky], ['删', '跟旧的对不上', '小林爱吃意大利面', '#FFB3AB'], ['不动', '一样的', '老地方 = 博尔德', '#EFEBF7']] as const;
const Moon: React.FC<{w?: number}> = ({w = 110}) => <svg width={w} height={w} viewBox="0 0 100 100" style={{display: 'block', overflow: 'visible'}}><path d="M62 10Q34 24 40 54Q46 84 78 82Q60 98 38 88Q10 74 14 44Q20 14 62 10Z" fill={S.yellow} {...L} /></svg>;
export const Tidy: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, cmp, when] = b;
  const both = sub(0, 3);
  const unsure = sub(2, 3);
  const h = when >= 0 ? (unsure >= 0 ? unsure : when) : cmp >= 0 ? (sub(1, 6) >= 0 ? sub(1, 6) : cmp) : both >= 0 ? both : f;
  return (
    <Sheet id="tidy" foot={when >= 0 ? (unsure >= 0 ? '例子是我们配的；这个难处见第 7 讲 PDF 第 97 页' : '第 7 讲 PDF 第 24、58–59、66 页') : cmp >= 0 ? '例子是我们配的；论文 Mem0，第 7 讲 PDF 第 63–64 页' : '小林是我们编的；例子改自第 7 讲 PDF 第 11 页'}>
      <Head f={h} size={84}>{when >= 0 ? (unsure >= 0 ? '以后用得上吗？' : '什么时候记？') : cmp >= 0 ? (sub(1, 6) >= 0 ? '让模型自己选' : '先跟旧的比一比') : both >= 0 ? '两条都留着，要出错' : '记进去，还得收拾'}</Head>
      <Strip cur={0} f={f} t={when >= 0 ? '什么时候记' : '过时的改掉'} />
      {cmp < 0 && <>
        <Pin x={200} y={690} anim={slap(f, 3, -3)}><Person w={190} f={f} /></Pin>
        <TagP x={200} y={826} size={42} bg="#fff" anim={slap(f, 8, -2)}>同事小林</TagP>
        <Slot x={350} y={590} w={610} h={130} r={18} f={f} gone={sub(0, 1)}><Hint y={36}>以前说的</Hint></Slot>
        <Slot x={350} y={746} w={610} h={130} r={18} f={f - 3} gone={sub(0, 2)}><Hint y={36}>后来说的</Hint></Slot>
        {sub(0, 1) >= 0 && <><SlipP x={655} y={655} w={610} h={130} size={50} v="爱吃意大利面" anim={slap(sub(0, 1), 0, -0.8, 1.15)} /><Pin x={870} y={652} anim={slap(sub(0, 1), 5, 4)}><NoodleI w={118} /></Pin></>}
        {sub(0, 2) >= 0 && <><SlipP x={655} y={811} w={610} h={130} size={50} v="吃不了面食" anim={slap(sub(0, 2), 0, 0.8, 1.15)} /><Pin x={870} y={808} anim={slap(sub(0, 2), 5, -4)}><NoodleI w={118} no={ease(sub(0, 2), 8, 20)} /></Pin></>}
        <Slot x={100} y={930} w={860} h={290} r={36} f={f - 5} gone={both}><Hint y={110}>到了订餐厅的时候……</Hint></Slot>
        {both >= 0 && <><ClawdAt x={260} y={1080} s={260} anim={slap(both, 0, -3)} pose={{eyes: f % 40 < 20 ? 'open' : 'right', arms: 'one-up'}} />
          <Pin x={690} y={1010} anim={slap(both, 5, 1)}><Bubble size={52} tail="l">{sub(0, 4) >= 0 ? '订好意大利餐厅了' : '该看哪一条？'}</Bubble></Pin>
          {sub(0, 4) >= 0 && <TagP x={700} y={1160} size={52} bg={S.tomato} color="#fff" anim={slap(sub(0, 4), 8, -3)}>照着旧的来了</TagP>}</>}
      </>}
      {cmp >= 0 && when < 0 && OPS.map(([t, d, ex, c], i) => { const g = sub(1, i === 3 ? 5 : i + 1); const del = t === '删'; return <React.Fragment key={t}><Slot x={100} y={570 + i * 162} w={860} h={146} r={30} f={cmp - i * 2} gone={g} />{g >= 0 && <CardP x={100} y={570 + i * 162} w={860} h={146} bg="#fff" anim={slap(g, 0, i % 2 ? 0.5 : -0.5, 1.15)}><B x={0} y={0} w={172} h={134} style={{background: c, borderRight: `6px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}><Tx size={t.length > 1 ? 56 : 80}>{t}</Tx></B><B x={200} y={10}><Tx size={38} color="#5B5470">{d}</Tx></B><B x={200} y={60}><Slip v={ex} w={560} h={66} size={36} off={del ? ease(g, 14, 26) : 0} /></B>{del && sub(1, 4) >= 0 && <B x={640} y={6}><div style={{background: MEM.raw, border: `4px solid ${S.ink}`, borderRadius: 14, padding: '0 14px 4px', ...slap(sub(1, 4), 0, 2, 1.2)}}><Tx size={36}>原话还在</Tx></div></B>}</CardP>}</React.Fragment>; })}
      {when >= 0 && <>
        {([['当场记', '你说到要紧的', S.mint, sub(2, 1)], ['后台再理', '聊完以后', S.lilac, sub(2, 2)]] as const).map(([t, d, c, g], i) => <React.Fragment key={t}><Slot x={100 + i * 440} y={580} w={420} h={330} r={36} f={when} gone={g} />{g >= 0 && <CardP x={100 + i * 440} y={580} w={420} h={330} r={36} bg={c} anim={slap(g, 0, i ? 0.8 : -0.8, 1.15)}><B x={34} y={30}><Tx size={70}>{t}</Tx></B><B x={34} y={126}><Tx size={44} color="#4A4260">{d}</Tx></B></CardP>}</React.Fragment>)}
        {sub(2, 1) >= 0 && <MuseAt x={430} y={846} w={132} anim={slap(sub(2, 1), 6, 3)} />}
        {sub(2, 2) >= 0 && <><DotAt who="todd" x={860} y={826} w={140} f={f} anim={slap(sub(2, 2), 6, -3)} /><Pin x={650} y={840} anim={slap(sub(2, 2), 9, -4)}><Moon w={96} /></Pin></>}
        <Slot x={100} y={950} w={860} h={270} r={36} f={when - 4} gone={unsure}><Hint y={100}>难的是……</Hint></Slot>
        {unsure >= 0 && <><Pin x={200} y={1060} anim={slap(unsure, 0, -3)}><Person w={170} f={f} /></Pin><TagP x={200} y={1190} size={40} bg="#fff" anim={slap(unsure, 3, -2)}>同事小林</TagP><Pin x={630} y={1050} anim={slap(unsure, 5, 0.6)}><Bubble size={56} tail="l">这周嗓子疼<br />别点辣的</Bubble></Pin>{sub(2, 4) >= 0 && <TagP x={760} y={1186} size={46} bg={S.yellow} anim={slap(sub(2, 4), 0, 3)}>记，还是不记？</TagP>}</>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ use
const LUCK = Array.from({length: 100}, (_, i) => (i * 37 + 11) % 100); // which lines get picked first
const K = [5, 10, 25, 50];
const REC = [56.7, 66.2, 76.7, 82.7];
const F1 = [38.8, 39.7, 41.0, 40.5];
const px = (i: number) => 120 + i * 172;
const py = (v: number) => 446 - v * 4.05;
const path = (a: number[]) => a.map((v, i) => `${i ? 'L' : 'M'}${px(i)} ${py(v)}`).join('');
export const Use: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, much, test] = b;
  const rec = sub(0, 6);
  const sc = sub(0, 7);
  const back = sub(1, 5);
  const h = test >= 0 ? test : much >= 0 ? (back >= 0 ? back : much) : sub(0, 8) >= 0 ? sub(0, 8) : sc >= 0 ? sc : sub(0, 1) >= 0 ? sub(0, 1) : f;
  return (
    <Sheet id="exam" foot={test >= 0 ? '自查办法是我们从作业 1 和 PersonaMem 改的' : much >= 0 ? 'OP-Bench 里的例子，有删减；第 7 讲 PDF 第 100 页' : 'LoCoMo 表 2、3，得分满分 100，人是 87.9；第 7 讲第 73 页'}>
      <Head f={h} size={84} dark>{test >= 0 ? '自己考它一次' : much >= 0 ? (back >= 0 ? '什么都往那上面扯' : '也可能用过头') : sub(0, 8) >= 0 ? '翻到了，不等于答对' : sc >= 0 ? '翻得多，得分没动' : sub(0, 1) >= 0 ? '翻着记录答题' : '记住了，还得会用'}</Head>
      <Strip cur={0} f={f} t={test >= 0 ? '怎么检查' : '用得对不对'} />
      {much < 0 && <>
        <Pin x={210} y={680} anim={slap(f, 3, -3)}><Robot w={180} f={f} mood={sc >= 0 ? 'dizzy' : 'busy'} /></Pin>
        <Slot x={340} y={590} w={620} h={170} r={34} f={f} gone={sub(0, 1)} dark />
        {sub(0, 1) >= 0 && <CardP x={340} y={590} w={620} h={170} r={34} bg="#fff" anim={slap(sub(0, 1), 0, 0.6, 1.15)}><B x={34} y={20}><Mo size={62}>LoCoMo</Mo></B><B x={34} y={100}><Tx size={38} color="#4A4260">{sub(0, 2) >= 0 ? 'GPT-3.5 翻着聊天记录答题' : '考它会不会用记忆'}</Tx></B><B x={490} y={30}><Lens w={100} /></B></CardP>}
        {sub(0, 5) < 0 && <CardP x={100} y={800} w={860} h={430} r={34} bg="#fff" anim={slap(f, 6, 0.2, 1.08)}>
          <B x={34} y={22}><Tx size={40} color="#5B5470">很长的聊天记录</Tx></B>
          {Array.from({length: 100}, (_, i) => { const n = 5 + Math.round(45 * ease(sub(0, 4), 22, 50)); const on = sub(0, 4) >= 0 && LUCK[i] < n; return <B key={i} x={34 + (i % 10) * 52} y={92 + Math.floor(i / 10) * 31} w={42} h={21} style={{background: on ? C.mem : '#E6E1F2', border: `3px solid ${on ? S.ink : '#C9C2DD'}`, borderRadius: 7, boxSizing: 'border-box'}} />; })}
          {sub(0, 4) >= 0 ? <><B x={590} y={120}><Tx size={48}>翻</Tx></B><B x={590} y={176}><span style={{display: 'block', ...slap(sub(0, 4), 0, 0, 1.2)}}><Mo size={120} color={DEEP}>{5 + Math.round(45 * ease(sub(0, 4), 22, 50))}</Mo></span></B><B x={590} y={322}><Tx size={48}>条来答题</Tx></B></> : <><B x={590} y={120}><Tx size={48} color={S.greyDk}>翻几条？</Tx></B><B x={620} y={190}><Lens w={150} /></B></>}
        </CardP>}
        {sub(0, 5) >= 0 && <CardP x={100} y={800} w={860} h={430} r={34} bg="#fff" anim={slap(sub(0, 5), 0, 0.2, 1.06)}>
          <div style={{position: 'absolute', left: 30, top: 0, transform: 'scale(0.86)', transformOrigin: '0 0'}}>
            <svg width={900} height={490} viewBox="0 30 900 490" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{overflow: 'visible'}}>
              <path d={`M64 ${py(0)}H700`} stroke={S.ink} strokeWidth={6} />{[50, 100].map((v) => <path key={v} d={`M64 ${py(v)}H700`} stroke={S.grey} strokeWidth={4} strokeDasharray="4 14" />)}
              {K.map((k, i) => <g key={k}><path d={`M${px(i)} ${py(0)}v12`} stroke={S.ink} strokeWidth={5} /><text x={px(i)} y={py(0) + 46} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight={800} fontSize={34} fill={sub(0, 4) >= 0 && (i === 0 || i === 3) ? S.ink : S.greyDk}>{i ? k : `翻${k}`}条</text></g>)}
              {rec >= 0 && <path d={path(REC)} stroke={S.blue} strokeWidth={13} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(rec, 2, 34)} />}
              {sc >= 0 && <path d={path(F1)} stroke={S.tomato} strokeWidth={13} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(sc, 2, 26)} />}
              {rec >= 0 && REC.map((v, i) => <circle key={i} cx={px(i)} cy={py(v)} r={11 * ease(rec, 2 + i * 9, 8 + i * 9)} fill="#fff" stroke={S.blue} strokeWidth={8} />)}
              {sc >= 0 && F1.map((v, i) => <circle key={i} cx={px(i)} cy={py(v)} r={11 * ease(sc, 2 + i * 7, 8 + i * 7)} fill="#fff" stroke={S.tomato} strokeWidth={8} />)}
            </svg>
            {rec < 30 && <B x={736} y={py(82.7) - 74}><Tx size={42} color={S.greyDk}>找回来？</Tx></B>}{sc < 22 && <B x={736} y={py(40.5) - 74}><Tx size={42} color={S.greyDk}>得分？</Tx></B>}<B x={736} y={py(82.7) - 74}><Show g={rec - 30}><Tx size={42} color="#1E4FB0">找回来</Tx></Show></B><B x={736} y={py(82.7) - 24}><Show g={rec - 30}><Mo size={58} color="#1E4FB0">83%</Mo></Show></B>
            <B x={736} y={py(40.5) - 74}><Show g={sc - 22}><Tx size={42} color={DEEP}>得分</Tx></Show></B><B x={736} y={py(40.5) - 24}><Show g={sc - 22}><Mo size={58} color={DEEP}>40.5</Mo></Show></B>
            <B x={64} y={py(56.7) - 84}><Show g={rec}><Mo size={40} color="#1E4FB0">57%</Mo></Show></B><B x={64} y={py(38.8) + 0}><Show g={sc}><Mo size={40} color={DEEP}>38.8</Mo></Show></B>
          </div>
        </CardP>}
      </>}
      {much >= 0 && test < 0 && <>
        <Slot x={100} y={580} w={860} h={124} r={18} f={much} gone={sub(1, 2)} dark><Hint y={36} dark>记过的一条</Hint></Slot>
        {sub(1, 2) >= 0 && <SlipP x={530} y={642} w={860} h={124} size={52} v="在一点点养成健康习惯" anim={slap(sub(1, 2), 0, -0.6, 1.15)} />}
        <MuseAt x={860} y={850} w={180} flip anim={slap(much, 4, 3)} />
        <Slot x={100} y={760} w={620} h={150} r={36} f={much - 2} gone={sub(1, 4)} dark />
        {sub(1, 4) >= 0 && <Pin x={430} y={836} anim={slap(sub(1, 4), 0, -1)}><Bubble size={46} tail="r" bg={S.mint}>年轻人投票<br />对选举有什么影响？</Bubble></Pin>}
        <Pin x={210} y={1100} anim={slap(much, 6, -3)}><Robot w={200} f={f} /></Pin>
        <Slot x={350} y={970} w={610} h={250} r={36} f={much - 4} gone={back} dark />
        {back >= 0 && <Pin x={655} y={1096} anim={slap(back, 0, 0.6)}><Bubble size={48} tail="l" w={600}>就像你的<span style={{background: S.yellow}}>健康小习惯</span>，每一票都是一次小小的改变……</Bubble></Pin>}
      </>}
      {test >= 0 && <>
        {([['说一件事，过后再改口', sub(2, 1)], ['新开一个对话问它', sub(2, 2)], ['看它答的是不是新的', sub(2, 3)]] as const).map(([t, g], i) => <React.Fragment key={t}><Slot x={100} y={574 + i * 222} w={860} h={202} r={34} f={test - i * 2} gone={g} dark />{g >= 0 && <CardP x={100} y={574 + i * 222} w={860} h={202} r={34} bg="#fff" anim={slap(g, 0, i % 2 ? 0.5 : -0.5, 1.12)}><B x={26} y={22}><Num n={i + 1} s={62} bg={C.mem} color={S.ink} /></B><B x={110} y={24}><Tx size={48}>{t}</Tx></B>
          {i === 0 && <><B x={40} y={106}><Slip v="爱吃意大利面" w={350} h={70} size={38} off={ease(g, 20, 32)} /></B><B x={420} y={106}><span style={{display: 'block', ...slap(g, 22, 0, 1.2)}}><Slip v="吃不了面食" w={350} h={70} size={38} /></span></B></>}
          {i === 1 && <B x={110} y={106}><div style={{background: S.mint, border: `5px solid ${S.ink}`, borderRadius: 24, padding: '8px 26px'}}><Tx size={40}>小林吃什么合适？</Tx></div></B>}
          {i === 2 && <><B x={40} y={106}><div style={{display: 'flex', alignItems: 'center', gap: 14}}><CrossI s={44} p={ease(g, 4, 12)} /><Tx size={44}>意大利面</Tx></div></B><B x={420} y={106}><div style={{display: 'flex', alignItems: 'center', gap: 14}}><TickI s={48} p={ease(g, 14, 24)} /><Tx size={44}>别点面食</Tx></div></B></>}</CardP>}</React.Fragment>)}
      </>}
    </Sheet>
  );
};
void Draw; void Ink; void HotelI; void MemBox;
