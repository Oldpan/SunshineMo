// demos 第一招：自己攒示范 · reflect 第二招：看错题 · pool 多留几版（GEPA）
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Bars, BigP, BinI, bob, Bubble, C, CardP, count, CrossI, CrownI, DEEP, Draw, ease, Field, Head, Hint, Illus, Ink, Mail, Mo, MuseAt, Name, Of20, PillP, Pin, PromptP, Robot, S, Sheet, slap, Slot, SmallP, Strip, TagP, TickI, Trace, Tx, useBeats, useSub,
} from './kit';

// ------------------------------------------------------------------ demos
export const Demos: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, self, paper] = b;
  const mix = sub(1, 4);
  const h = paper >= 0 ? (sub(2, 4) >= 0 ? sub(2, 4) : paper) : self >= 0 ? (mix >= 0 ? mix : self) : sub(0, 2) >= 0 ? sub(0, 2) : sub(0, 1) >= 0 ? sub(0, 1) : f;
  const OK = [true, false, true, true, false, true];
  return (
    <Sheet id="card" foot={paper >= 0 ? '论文 DSPy 表 1；GPT-3.5，GSM8K 开发集；第 9 讲第 22 页' : self >= 0 ? '第 9 讲 PDF 第 19–21 页；条的长短是示意' : '第 9 讲 PDF 第 19 页；鸡蛋这道题是我们编的'}>
      <Head f={h} size={84}>{paper >= 0 ? (sub(2, 4) >= 0 ? '跟人写的差不多' : '有论文试过') : self >= 0 ? (mix >= 0 ? '换着搭配，再考' : '让它自己攒') : sub(0, 2) >= 0 ? '手里只有答案' : sub(0, 1) >= 0 ? '放几个示范' : '怎么自动改？'}</Head>
      <Strip cur={0} f={f} t={sub(0, 1) >= 0 || self >= 0 ? '第一招' : ''} />
      {self < 0 && <>
        <Pin x={300} y={900} r={24} anim={slap(f, 2, -0.8, 1.1)}><div style={{position: 'relative', width: 400, height: 650, boxSizing: 'border-box', background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 24}}>
          <div style={{height: 70, background: C.prompt, borderBottom: `5px solid ${S.ink}`, borderRadius: '16px 16px 0 0'}}><Tx size={44} style={{margin: '4px 0 0 24px'}}>提示词</Tx></div>
          {[0, 1, 2].map((i) => { const g = sub(0, 1) - 4 - i * 7; return <div key={i} style={{position: 'absolute', left: 22, top: 96 + i * 176, width: 344, height: 156, boxSizing: 'border-box', border: `5px ${g >= 0 ? 'solid' : 'dashed'} ${g >= 0 ? S.ink : S.greyDk}`, borderRadius: 24, background: g >= 0 ? '#DDF8EA' : 'transparent', ...(g >= 0 ? slap(g, 0, 0, 1.12) : {})}}>{g >= 0 && <><Tx size={42} style={{margin: '12px 0 0 22px'}}>示范 {i + 1}</Tx>{[260, 190].map((w, k) => <div key={k} style={{height: 13, width: w, borderRadius: 7, background: '#9BCDB2', margin: '12px 0 0 22px'}} />)}</>}</div>; })}
        </div></Pin>
        <Slot x={540} y={575} w={420} h={520} r={34} f={f - 4} gone={sub(0, 2)}><Hint y={220}>手里的题……</Hint></Slot>
        {sub(0, 2) >= 0 && <CardP x={540} y={575} w={420} h={520} r={34} bg="#fff" anim={slap(sub(0, 2), 0, 0.8, 1.12)}><B x={28} y={24}><Tx size={42}>3 盒鸡蛋，每盒<br />12 个，吃掉 5 个，<br />还剩几个？</Tx></B>
          <B x={24} y={216} w={360} h={150} style={{border: `5px dashed ${sub(0, 3) >= 0 ? S.tomato : S.greyDk}`, borderRadius: 24, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{sub(0, 3) >= 0 && <div style={slap(sub(0, 3), 0, 0, 1.2)}><Tx size={46} color={DEEP}>过程：没写</Tx></div>}</B>
          <B x={24} y={392} w={360} h={90} style={{background: '#DDF8EA', border: `5px solid ${S.ink}`, borderRadius: 24, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={46}>答案：31 个</Tx></B></CardP>}
        {sub(0, 4) >= 0 && <><MuseAt x={640} y={1168} w={150} anim={slap(sub(0, 4), 0, -3)} /><Pin x={832} y={1160} anim={slap(sub(0, 4), 5, 2)}><Bubble size={44} tail="l">写到手酸</Bubble></Pin></>}
      </>}
      {self >= 0 && paper < 0 && mix < 0 && <>
        <SmallP x={190} y={660} w={160} f={f} mood="busy" anim={slap(self, 0, -3)} t="反复做题" />
        {OK.map((ok, i) => { const g = sub(1, 1) - i * 6; const x = 350 + (i % 6) * 112; const judged = ok ? sub(1, 2) : sub(1, 3); return g < 0 ? <Slot key={i} x={x - 48} y={590} w={98} h={150} r={18} f={self} gone={g} /> : <Pin key={i} x={x} y={665} r={20} anim={{...slap(g, 0, (i % 3) - 1, 1.15), opacity: judged >= 8 ? 0.28 : 1}}><Trace w={102} h={154} n={5} ok={judged >= 0 ? ok : null} /></Pin>; })}
        <Slot x={100} y={800} w={540} h={430} r={36} f={self - 3} gone={sub(1, 2)}><Hint y={180}>答对的……</Hint></Slot>
        {sub(1, 2) >= 0 && <CardP x={100} y={800} w={540} h={430} r={36} bg="#DDF8EA" anim={slap(sub(1, 2), 0, -0.6, 1.12)}><B x={30} y={22}><Tx size={52}>留下，连过程</Tx></B>{[0, 1, 2, 3].map((i) => <B key={i} x={34 + i * 120} y={128}><div style={slap(sub(1, 2), 4 + i * 4, (i % 2) * 3 - 1.5, 1.3)}><Trace w={110} h={180} n={6} ok c="#fff" /></div></B>)}<B x={34} y={336}><Tx size={40} color="#2B6B4B">能直接当示范用</Tx></B></CardP>}
        <Slot x={670} y={800} w={290} h={430} r={36} f={self - 5} gone={sub(1, 3)}><Hint y={180}>答错的……</Hint></Slot>
        {sub(1, 3) >= 0 && <CardP x={670} y={800} w={290} h={430} r={36} bg="#FFE1DD" anim={slap(sub(1, 3), 0, 0.8, 1.12)}><B x={0} y={22} w={278} style={{textAlign: 'center'}}><Tx size={52}>扔掉</Tx></B>{[0, 1].map((i) => <B key={i} x={34 + i * 112} y={112 + 60 * ease(sub(1, 3), 4 + i * 5, 18 + i * 5)}><div style={{transform: `rotate(${i ? 12 : -10}deg)`}}><Trace w={92} h={120} n={4} ok={false} /></div></B>)}<B x={56} y={226}><BinI w={168} /></B></CardP>}
      </>}
      {mix >= 0 && paper < 0 && <>
        {[0, 1, 2].map((r) => { const g = mix - r * 9; const best = r === 1 && sub(1, 5) >= 0; const v = [0.62, 0.9, 0.74][r]; return g < 0 ? <Slot key={r} x={100} y={570 + r * 222} w={860} h={202} r={34} f={mix} gone={g} /> : <CardP key={r} x={100} y={570 + r * 222} w={860} h={202} r={34} bg={best ? S.yellow : '#fff'} anim={best ? slap(sub(1, 5), 0, -0.8, 1.08) : slap(g, 0, r % 2 ? 0.4 : -0.4, 1.1)}>
          {[0, 1, 2].map((k) => <B key={k} x={26 + k * 104} y={26}><Trace w={94} h={138} n={4} ok c={['#DDF8EA', '#CFE8FF', '#FFE98A', '#FFD9E6'][(r * 2 + k * (r + 1)) % 4]} /></B>)}
          <B x={360} y={64}><div style={{width: 340, height: 62, border: `5px solid ${S.ink}`, borderRadius: 16, background: '#F1EDF8', boxSizing: 'border-box', overflow: 'hidden'}}><div style={{height: '100%', width: `${100 * v * ease(g, 10, 36)}%`, background: C.up}} /></div></B>
          {best ? <B x={726} y={46}><div style={slap(sub(1, 5), 4, 6)}><CrownI w={104} /></div></B> : <B x={724} y={70}><Tx size={36} color={S.greyDk}>第 {r + 1} 组</Tx></B>}
        </CardP>; })}
      </>}
      {paper >= 0 && <>
        <CardP x={100} y={570} w={860} h={450} r={36} bg="#fff" anim={slap(paper, 0, 0, 1.08)}><B x={34} y={24}><Tx size={42} color="#4A4260">小学应用题，答对的比例</Tx></B><B x={34} y={100}><Bars full={300} max={100} lw={270} rh={108} size={48} rows={[{t: '不给示范', v: 50, g: sub(2, 1), c: S.grey, s: '50.0%'}, {t: '人写的', v: 78.6, g: sub(2, 2), c: S.sky, s: '78.6%'}, {t: '自己攒的', v: 80.3, g: sub(2, 3), c: C.up, s: '80.3%', hot: true}]} /></B></CardP>
        <Slot x={100} y={1050} w={860} h={176} r={34} f={paper - 4} gone={sub(2, 3) - 22} />
        {sub(2, 3) >= 22 && <CardP x={100} y={1050} w={860} h={176} r={34} bg="#DDF8EA" anim={slap(sub(2, 3), 22, -0.5, 1.12)}><B x={34} y={20}><Tx size={40} color="#4A4260">换到没见过的考题</Tx></B><B x={34} y={80}><Tx size={52}>人写的 72.4%，自己攒的 72.9%</Tx></B></CardP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ reflect
const LINES = ['提取邮件里的活动信息'];
export const Reflect: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, letter, tell, tryit, demo] = b;
  const got = sub(2, 2);
  const h = demo >= 0 ? (sub(4, 3) >= 0 ? sub(4, 3) : demo) : tryit >= 0 ? (sub(3, 1) >= 0 ? sub(3, 1) : tryit) : tell >= 0 ? (sub(2, 3) >= 0 ? sub(2, 3) : sub(2, 1) >= 0 ? sub(2, 1) : tell) : letter >= 0 ? (sub(1, 3) >= 0 ? sub(1, 3) : letter) : f;
  return (
    <Sheet id="red" foot={demo >= 0 ? '第 5 讲 PDF 第 40–43 页；强的是 gpt-5.4-nano，小的是 Gemma 3 12B' : tryit >= 0 ? '论文 GEPA 每轮先试 3 道；第 9 讲 PDF 第 65 页' : tell >= 0 ? '填错是假设；“没写时长就空着”改后的提示词里真有，第 5 讲第 44 页' : letter >= 0 ? '例信见第 5 讲 PDF 第 28 页，左边照那页的输出写；填错是假设' : undefined}>
      <Head f={h} size={84}>{demo >= 0 ? (sub(4, 3) >= 0 ? '小的也能全对' : '开头就是这么改的') : tryit >= 0 ? (sub(3, 1) >= 0 ? '涨了留，没涨扔' : '改完先试几道') : tell >= 0 ? (sub(2, 3) >= 0 ? '补上一条规矩' : sub(2, 1) >= 0 ? '说清错在哪儿' : '只说“错了”，不够') : letter >= 0 ? (sub(1, 3) >= 0 ? '它自作主张' : '比如这封信') : '第二招：看错题'}</Head>
      <Strip cur={0} f={f} t="第二招" />
      {letter < 0 && <>
        <Slot x={100} y={620} w={390} h={480} r={40} f={f} gone={sub(0, 1)}><Hint y={200} size={48}>请谁来看？</Hint></Slot>
        {sub(0, 1) >= 0 && <BigP x={295} y={820} w={330} f={f} mood="busy" anim={slap(sub(0, 1), 0, -2)} t="更强的模型" />}
        <Slot x={570} y={620} w={390} h={480} r={40} f={f - 3} gone={sub(0, 2)} />
        {sub(0, 2) >= 0 && <>{[0, 1, 2, 3].map((i) => <Pin key={i} x={720 + (i % 2) * 90} y={680 + i * 104} anim={slap(sub(0, 2), i * 4, [-7, 5, -4, 6][i])}><Mail w={190} mark="bad" /></Pin>)}<Name x={765} y={1140} size={44} bg="#FFE1DD" anim={slap(sub(0, 2), 14, -2)}>它的错题</Name><Arr x1={490} y1={810} x2={600} y2={810} p={ease(sub(0, 2), 8, 18)} w={15} color={S.tomato} /></>}
      </>}
      {letter >= 0 && tell < 0 && <>
        <Slot x={100} y={570} w={860} h={176} r={34} f={letter} gone={sub(1, 1)} />
        {sub(1, 1) >= 0 && <CardP x={100} y={570} w={860} h={176} r={34} bg="#fff" anim={slap(sub(1, 1), 0, -0.5, 1.12)}><B x={30} y={32}><Mail w={130} /></B><B x={196} y={46}><Tx size={50}>10 月 9 日上午十点，开会</Tx></B></CardP>}
        {([['该填的', 100, 0], ['它填的', 540, 1]] as const).map(([t, x, who], i) => <CardP key={t} x={x} y={776} w={420} h={450} r={36} bg={i ? '#FFF4EF' : '#F1FBF5'} anim={slap(letter, 3 + i * 3, i ? 0.6 : -0.6, 1.1)}><B x={28} y={20}><Tx size={46}>{t}{i === 1 && <span style={{fontSize: 32, color: '#8A4A40'}}>（假设）</span>}</Tx></B>{i === 1 && <B x={310} y={10}><Robot w={84} f={f} /></B>}
          {([['日期', '10-09'], ['开始', '10:00']] as const).map(([k, v], r) => <B key={k} x={22} y={104 + r * 106}><Field k={k} v={sub(1, 1) >= 0 ? v : null} g={sub(1, 1) - 6 - r * 5} w={364} h={92} size={48} ok={i === 1 && sub(1, 3) >= 0 ? true : null} /></B>)}
          <B x={22} y={316}>{who === 0 ? (sub(1, 2) >= 0 ? <div style={{...slap(sub(1, 2), 0, 0, 1.15), width: 364, height: 104, boxSizing: 'border-box', border: `5px solid ${S.ink}`, borderRadius: 22, background: C.up, display: 'flex', alignItems: 'center', padding: '0 20px'}}><Tx size={36} color="#2B4A3A" style={{width: 92}}>时长</Tx><Tx size={52}>空着</Tx></div> : <Field k="时长" w={364} h={104} size={48} />) : (sub(1, 3) >= 0 ? <div style={slap(sub(1, 3), 0, 0, 1.2)}><Field k="时长" v="60 分" ok={false} w={364} h={104} size={48} /></div> : <Field k="时长" w={364} h={104} size={48} />)}</B>
        </CardP>)}
      </>}
      {tell >= 0 && tryit < 0 && <>
        <Pin x={360} y={640} r={30} anim={slap(tell, 0, -1)}><div style={{width: 520, height: 130, boxSizing: 'border-box', background: sub(2, 1) >= 0 ? '#EEE9F6' : '#FFE1DD', border: `6px solid ${S.ink}`, borderRadius: 30, display: 'flex', alignItems: 'center', gap: 20, paddingLeft: 28}}><CrossI s={66} /><Tx size={sub(2, 1) >= 0 ? 50 : 66} color={sub(2, 1) >= 0 ? S.greyDk : S.ink}>错了</Tx></div></Pin>
        <Slot x={100} y={730} w={520} h={166} r={34} f={tell - 3} gone={sub(2, 1)} />
        {sub(2, 1) >= 0 && <Pin x={360} y={812} r={30} anim={slap(sub(2, 1), 0, 0.8)}><div style={{width: 520, height: 166, boxSizing: 'border-box', background: S.ink, border: `6px solid ${S.ink}`, borderRadius: 30, padding: '16px 28px'}}><Tx size={52} color="#fff">时长：<span style={{color: '#8CF0BE'}}>该空着</span><br />却填了 <span style={{color: '#FFB3AB'}}>60</span></Tx></div></Pin>}
        <BigP x={800} y={775} w={200} f={f} mood={got >= 0 ? 'ok' : sub(2, 1) >= 0 ? 'busy' : 'dizzy'} anim={slap(tell, 4, 2)} />
        {got < 0 ? <Pin x={918} y={640} anim={slap(tell, 8, 8)}><Tx size={110} color={S.tomato}>?</Tx></Pin> : <Pin x={840} y={598} anim={slap(got, 0, 3)}><Bubble size={48} tail="bl" bg={C.up}>明白了</Bubble></Pin>}
        <Pin x={530} y={1072} r={26} anim={slap(tell, 6, 0, 1.06)}><div style={{width: 860, height: 320, boxSizing: 'border-box', background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 26, overflow: 'hidden'}}><div style={{height: 72, boxSizing: 'border-box', background: C.prompt, borderBottom: `5px solid ${S.ink}`, display: 'flex', alignItems: 'center', paddingLeft: 28}}><Tx size={44}>提示词</Tx></div><div style={{padding: '18px 28px'}}><Tx size={44} color="#5F5778">{LINES[0]}……</Tx></div>
          {sub(2, 4) >= 0 ? <div style={{...slap(sub(2, 4), 0, 0, 1.12), margin: '0 24px', background: '#FFE98A', border: `5px solid ${S.ink}`, borderRadius: 22, height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={52}>没写时长，就空着，别猜</Tx></div> : <div style={{margin: '0 24px', height: 110, boxSizing: 'border-box', border: `5px dashed ${sub(2, 3) >= 0 ? S.tomato : S.greyDk}`, borderRadius: 22}} />}</div></Pin>
        {sub(2, 3) >= 0 && <Arr x1={820} y1={900} x2={820} y2={sub(2, 4) >= 0 ? 1040 : 1056} p={ease(sub(2, 3), 0, 10)} w={15} color={S.tomato} />}
      </>}
      {tryit >= 0 && demo < 0 && <>
        <PromptP x={240} y={720} w={280} h={300} size={30} t="新提示词" lines={[]} ghost={6} anim={slap(tryit, 0, -2)} />
        <Arr x1={396} y1={710} x2={468} y2={710} p={ease(tryit, 6, 14)} w={14} color={S.tomato} />
        <CardP x={490} y={574} w={470} h={290} r={34} bg="#fff" anim={slap(tryit, 6, 1, 1.12)}><B x={28} y={22}><Tx size={46}>先试几道题</Tx></B>{[0, 1, 2].map((i) => <B key={i} x={28 + i * 138} y={118}><Mail w={126} mark={sub(3, 1) > i * 4 ? 'ok' : null} p={(sub(3, 1) - i * 4) / 6} /></B>)}</CardP>
        {([['分涨了', '留下', C.up, 100, sub(3, 1)], ['没涨', '扔掉', '#FFB3AB', 540, sub(3, 2)]] as const).map(([t, d, c, x, g], i) => <React.Fragment key={t}><Slot x={x} y={890} w={420} h={210} r={36} f={tryit - 6} gone={g} />{g >= 0 && <CardP x={x} y={890} w={420} h={210} r={36} bg={c} anim={slap(g, 0, i ? 1 : -1, 1.15)}><B x={34} y={24}><Tx size={44} color="#4A4260">{t}</Tx></B><B x={34} y={86}><Tx size={76}>{d}</Tx></B><B x={270} y={48}>{i ? <BinI w={104} /> : <TickI s={110} p={ease(g, 4, 14)} c="#fff" />}</B></CardP>}</React.Fragment>)}
        <Slot x={100} y={1120} w={860} h={110} r={34} f={tryit - 8} gone={sub(3, 3)} />
        {sub(3, 3) >= 0 && <Pin x={530} y={1175} r={34} anim={slap(sub(3, 3), 0, -0.5, 1.12)}><div style={{width: 860, height: 110, boxSizing: 'border-box', background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26}}><Tx size={50}>接着看下一批错题</Tx>{[0, 1, 2].map((i) => <div key={i} style={{transform: `translateY(${bob(f, 5, 36, i * 9)}px)`}}><Mail w={78} mark="bad" /></div>)}</div></Pin>}
      </>}
      {demo >= 0 && <>
        {([['更强的模型', 100, sub(4, 2)], ['小模型', 540, sub(4, 3)]] as const).map(([t, x, g], i) => <CardP key={t} x={x} y={580} w={420} h={450} r={38} bg="#fff" anim={slap(demo, i * 3, i ? 0.8 : -0.8, 1.1)}><B x={130} y={24}><Robot w={150} f={f} c={i ? C.small : C.big} /></B><B x={0} y={192} w={408} style={{textAlign: 'center'}}><Tx size={42} color="#4A4260">{t}</Tx></B><B x={0} y={258} w={408} style={{display: 'flex', justifyContent: 'center'}}>{i === 0 ? (g >= 0 ? <div style={slap(g, 0, 0, 1.2)}><Of20 n={20} size={112} /></div> : <Of20 n="?" size={112} c={S.greyDk} />) : <Of20 n={g >= 0 ? count(g, 16, 20) : 11} size={112} c={g >= 0 ? S.ink : DEEP} />}</B>{i === 1 && <B x={0} y={392} w={408} style={{textAlign: 'center'}}><Tx size={32} color="#5F5778">{g >= 0 ? '改完提示词' : '改之前'}</Tx></B>}</CardP>)}
        <Slot x={100} y={1062} w={250} h={166} r={34} f={demo - 4} gone={sub(4, 1)} />
        {sub(4, 1) >= 0 && <CardP x={100} y={1062} w={250} h={166} r={34} bg={C.prompt} anim={slap(sub(4, 1), 0, -1.5, 1.15)}><B x={0} y={14} w={238} style={{textAlign: 'center'}}><Tx size={36} color="#5B4E1E">前后约</Tx></B><B x={0} y={62} w={238} style={{textAlign: 'center'}}><Tx size={62}>3 分钟</Tx></B></CardP>}
        <Slot x={378} y={1062} w={582} h={166} r={34} f={demo - 6} gone={sub(4, 4)} />
        {sub(4, 4) >= 0 && <CardP x={378} y={1062} w={582} h={166} r={34} bg={C.up} anim={slap(sub(4, 4), 0, 0.8, 1.15)}><B x={0} y={18} w={570} style={{textAlign: 'center'}}><Tx size={52}>平时用小的就够</Tx></B><B x={0} y={92} w={570} style={{textAlign: 'center'}}><Tx size={36} color="#2B4A3A">更强的只在改的时候出场</Tx></B></CardP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ pool
const GRID = [[1, 0, 1, 0, 0], [1, 1, 1, 0, 1], [0, 0, 0, 1, 0], [1, 0, 0, 0, 0]] as const;
export const Pool: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, diff, cmp, save, lose] = b;
  const top = sub(0, 2);
  const one = sub(0, 3);
  const keep = sub(0, 4);
  const h = lose >= 0 ? lose : save >= 0 ? (sub(3, 2) >= 0 ? sub(3, 2) : save) : cmp >= 0 ? (sub(2, 5) >= 0 ? sub(2, 5) : sub(2, 4) >= 0 ? sub(2, 4) : cmp) : diff >= 0 ? (sub(1, 1) >= 0 ? sub(1, 1) : diff) : keep >= 0 ? keep : sub(0, 1) >= 0 ? sub(0, 1) : f;
  const tot = [40, 80, 20, 20];
  return (
    <Sheet id="pool" foot={lose >= 0 ? '论文 GEPA 表 1；竞赛数学是 AIME；赢的五项里有一项只差 0.7' : save >= 0 ? '论文 GEPA 第 3 节；分数和错题都是示意' : cmp >= 0 ? (sub(2, 5) >= 0 ? '论文 GEPA 表 1，IFBench；数到找到最好那版为止；六项省 4 到 35 倍' : '论文 GEPA 表 1；小模型 Qwen3 8B；训练指强化学习 GRPO') : diff >= 0 ? '论文 GEPA 图 6；线是示意' : '第 9 讲 PDF 第 65 页；表里的对错是示意'}>
      <Head dark f={h} size={84}>{lose >= 0 ? '也不是样样都赢' : save >= 0 ? (sub(3, 2) >= 0 ? '错题里的话更多' : '为什么这么省？') : cmp >= 0 ? (sub(2, 5) >= 0 ? '试的次数，省多了' : sub(2, 4) >= 0 ? '只改提示词，更高' : '拿它跟训练比') : diff >= 0 ? (sub(1, 1) >= 0 ? '别老盯着第一名' : '每版学到的不一样') : keep >= 0 ? '也先留着' : sub(0, 1) >= 0 ? '改出了很多版' : '这一招叫 GEPA'}</Head>
      <Strip cur={0} f={f} t="第二招" />
      {diff < 0 && <CardP x={100} y={580} w={860} h={640} r={36} bg="#fff" anim={slap(f, 2, 0, 1.08)}>
        <B x={250} y={26}>{[1, 2, 3, 4, 5].map((n) => <Tx key={n} size={36} color="#5F5778" style={{position: 'absolute', left: (n - 1) * 86, top: 0}}>题 {n}</Tx>)}</B><B x={708} y={26}><Tx size={36} color="#5F5778">总分</Tx></B>
        {GRID.map((row, r) => { const g = sub(0, 1) - r * 7; const isTop = r === 1 && top >= 0; const isOne = r === 2 && one >= 0; const out = (r === 0 || r === 3) && keep >= 0; const y = 88 + r * 132; return <React.Fragment key={r}><B x={22} y={y} w={804} h={118} style={{border: `5px ${g >= 0 ? 'solid' : 'dashed'} ${g >= 0 ? S.ink : S.greyDk}`, borderRadius: 26, boxSizing: 'border-box', background: g < 0 ? 'transparent' : isTop ? S.yellow : isOne ? '#BFF0D6' : '#F6F2FC', opacity: out ? 0.36 : 1}} />{g >= 0 && <div style={{opacity: out ? 0.36 : 1}}><B x={46} y={y + 28}><Tx size={46}>第 {r + 1} 版</Tx></B>{row.map((v, k) => <B key={k} x={256 + k * 86} y={y + 30}><div style={{transform: `scale(${ease(g, 3 + k * 2, 10 + k * 2)})`}}>{isOne && k === 3 ? <div style={{margin: -12, padding: 12, borderRadius: 60, background: S.green}}><TickI s={56} c="#fff" /></div> : v ? <TickI s={56} /> : <CrossI s={50} c="#CFC8DE" />}</div></B>)}<B x={712} y={y + 22}><Mo size={56}>{tot[r]}</Mo></B></div>}</React.Fragment>; })}
      </CardP>}
      {diff < 0 && one >= 0 && <PillP x={644} y={1070} size={32} bg="#BFF0D6" anim={slap(one, 4, -1)}>题 4 只有它会</PillP>}
      {diff >= 0 && cmp < 0 && <>
        {([['第 2 版', '会 1、2、3、5', S.yellow, 100], ['第 3 版', '只有它会第 4 题', '#BFF0D6', 540]] as const).map(([t, d, c, x], i) => <CardP key={t} x={x} y={580} w={420} h={170} r={34} bg={c} anim={slap(diff, i * 4, i ? 0.8 : -0.8, 1.12)}><B x={30} y={20}><Tx size={52}>{t}</Tx></B><B x={30} y={94}><Tx size={40} color="#4A4260">{d}</Tx></B></CardP>)}
        <CardP x={100} y={780} w={860} h={446} r={36} bg="#fff" anim={slap(diff, 6, 0, 1.06)}><B x={34} y={12}><Tx size={38} color="#5F5778">分数</Tx></B><B x={600} y={384} w={214} style={{textAlign: 'right'}}><Tx size={36} color="#5F5778">改的轮数</Tx></B></CardP>
        <Ink><path d="M150 1160H910M150 1160V862" stroke={S.ink} strokeWidth={8} />
          <Draw d="M170 1130C250 1120 280 1040 350 1030H880" p={ease(sub(1, 1), 0, 34)} c={S.tomato} w={14} />
          <Draw d="M170 1130C300 1120 330 1090 420 1070S560 1000 650 960S800 890 880 870" p={ease(sub(1, 2), 14, 40)} c={S.green} w={14} /></Ink>
        {sub(1, 1) >= 10 && <PillP x={700} y={1092} size={36} bg="#FFB3AB" anim={slap(sub(1, 1), 24, 0)}>只改第一名{sub(1, 2) >= 0 ? '，卡住了' : ''}</PillP>}
        {sub(1, 2) >= 20 && <PillP x={560} y={900} size={36} bg="#BFF0D6" anim={slap(sub(1, 2), 30, 0)}>各有所长的都留</PillP>}
      </>}
      {cmp >= 0 && save < 0 && <>
        <CardP x={100} y={580} w={860} h={410} r={36} bg="#fff" anim={slap(cmp, 0, 0, 1.08)}><B x={34} y={22}>{sub(2, 1) >= 0 ? <Tx size={42} color="#4A4260">同一个小模型，六项平均分</Tx> : <Tx size={42} color={S.greyDk}>……</Tx>}</B><B x={34} y={92}><Bars full={320} max={60} lw={296} rh={98} size={44} rows={[{t: '原来', v: 45.23, g: sub(2, 2), c: S.grey, s: '45.2'}, {t: '训练：反复练', v: 48.91, g: sub(2, 3), c: C.train, s: '48.9'}, {t: '只改提示词', v: 54.85, g: sub(2, 4), c: C.prompt, s: '54.9', hot: true}]} /></B></CardP>
        <Slot dark x={100} y={1016} w={860} h={214} r={36} f={cmp - 4} gone={sub(2, 5)}><Hint dark y={80}>试了多少次？</Hint></Slot>
        {sub(2, 5) >= 0 && <CardP x={100} y={1016} w={860} h={214} r={36} bg="#fff" anim={slap(sub(2, 5), 0, -0.4, 1.1)}><B x={34} y={26}><Tx size={42}>训练</Tx></B><B x={200} y={30}><div style={{width: 400 * ease(sub(2, 5), 4, 24), height: 48, background: C.train, border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} /></B><B x={618} y={24}><Mo size={42}>24,000 次</Mo></B><B x={34} y={118}><Tx size={42}>改提示词</Tx></B>{sub(2, 6) >= 0 && <><B x={250} y={122}><div style={{width: 14, height: 48, background: C.prompt, border: `4px solid ${S.ink}`, borderRadius: 6, boxSizing: 'border-box'}} /></B><B x={284} y={116}><Mo size={42}>678 次</Mo></B><B x={540} y={100}><div style={slap(sub(2, 6), 6, -2, 1.25)}><div style={{background: S.tomato, border: `5px solid ${S.ink}`, borderRadius: 24, padding: '4px 24px'}}><Tx size={54} color="#fff">约 1/35</Tx></div></div></B></>}</CardP>}
        {sub(2, 5) >= 0 && <PillP x={850} y={1010} size={34} bg="#FFE07A" anim={slap(sub(2, 5), 6, -1.5)}>最省的一项</PillP>}
      </>}
      {save >= 0 && lose < 0 && <>
        {([['训练：反复练', C.train, sub(3, 1), 100], ['看错题', C.prompt, sub(3, 2), 540]] as const).map(([t, c, g, x], i) => <React.Fragment key={t}><Slot dark x={x} y={580} w={420} h={480} r={38} f={save - i * 3} gone={g} />{g >= 0 && <CardP x={x} y={580} w={420} h={480} r={38} bg="#fff" anim={slap(g, 0, i ? 0.8 : -0.8, 1.12)}><B x={0} y={0} w={408} h={92} style={{background: c, borderBottom: `5px solid ${S.ink}`, borderRadius: '30px 30px 0 0', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={54}>{t}</Tx></B><B x={0} y={116} w={408} style={{textAlign: 'center'}}><Tx size={38} color="#5F5778">每次拿到的</Tx></B>
          {i === 0 ? <><B x={0} y={190} w={408} style={{textAlign: 'center'}}><Mo size={150}>0</Mo></B><B x={0} y={388} w={408} style={{textAlign: 'center'}}><Tx size={44} color="#5F5778">只知道错了</Tx></B></> : <B x={24} y={186} w={360} h={266} style={{background: S.ink, borderRadius: 26, padding: '22px 24px', boxSizing: 'border-box'}}><Tx size={44} color="#fff">日期：对<br />开始：对<br />时长：<span style={{color: '#8CF0BE'}}>该空着</span><br /><span style={{color: '#FFB3AB'}}>却填了 60</span></Tx></B>}</CardP>}</React.Fragment>)}
        <Slot dark x={100} y={1090} w={860} h={136} r={36} f={save - 6} gone={sub(3, 3)} />
        {sub(3, 3) >= 0 && <Pin x={530} y={1158} r={36} anim={slap(sub(3, 3), 0, -0.5, 1.12)}><div style={{width: 860, height: 136, boxSizing: 'border-box', background: C.up, border: `6px solid ${S.ink}`, borderRadius: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={62}>错一次，学到的更多</Tx></div></Pin>}
      </>}
      {lose >= 0 && <>
        <CardP x={100} y={580} w={860} h={230} r={36} bg="#fff" anim={slap(lose, 0, 0, 1.08)}><B x={34} y={22}><Tx size={42} color="#4A4260">六项里，谁更高？</Tx></B>{[0, 1, 2, 3, 4, 5].map((i) => { const last = i === 5; const g = last ? sub(4, 1) : lose - 6 - i * 3; return <B key={i} x={34 + i * 134} y={96}>{g >= 0 ? <div style={{...slap(g, 0, 0, 1.25), width: 118, height: 100, boxSizing: 'border-box', border: `5px solid ${S.ink}`, borderRadius: 24, background: last ? C.train : C.prompt, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={last ? 36 : 33}>{last ? '训练' : '提示词'}</Tx></div> : <div style={{width: 118, height: 100, boxSizing: 'border-box', border: `5px dashed ${S.greyDk}`, borderRadius: 24}} />}</B>; })}</CardP>
        <Slot dark x={100} y={840} w={860} h={386} r={36} f={lose - 4} gone={sub(4, 1)} />
        {sub(4, 1) >= 0 && <CardP x={100} y={840} w={860} h={386} r={36} bg="#fff" anim={slap(sub(4, 1), 0, 0.4, 1.1)}><B x={34} y={28}><Tx size={48}>竞赛数学</Tx></B><B x={34} y={116}><Bars full={360} max={42} lw={256} rh={118} size={50} rows={[{t: '改提示词', v: 32, g: sub(4, 1) - 8, c: C.prompt, s: '32'}, {t: '训练', v: 38, g: sub(4, 2), c: C.train, s: '38', hot: true}]} /></B></CardP>}
      </>}
    </Sheet>
  );
};
void Pin; void TagP;
