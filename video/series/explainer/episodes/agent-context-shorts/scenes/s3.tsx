// log 记录和给模型看的 · mask 省略旧结果 · compact 写摘要
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Bubble, C, CALLS, CardP, clamp01, ClawdAt, COL, CrossI, Ctx, DEEP, DocI, DotAt, ease, Eleven, Flow, FULL, Head, Hint, HotelI, Mo, Person, Pill, PillP, Pin, PressP, RES, Robot, Routes, S, Sheet, slap, Slot, TagP, TickI, Tx, useBeats, useSub, viewAt, WANT, WantP,
} from './kit';

// ------------------------------------------------------------------ log
const LOGROWS: [string, string, boolean][] = [['两条要求', WANT, true], ['查 A 酒店', S.peach, false], ['A 的价目表', RES, false], ['查 B 酒店', S.peach, false], ['B 的价目表', RES, false], ['定了 B', S.lemon, true], ['问餐厅', S.peach, true], ['餐厅的回复', RES, true]];
export const Log: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const rule = b[1];
  const kv = b[2];
  const rec = sub(0, 3);
  const add = sub(0, 4);
  const view = sub(0, 5);
  const pickd = sub(0, 6);
  const n = rec < 0 ? 0 : add < 0 ? 3 : Math.min(8, 3 + Math.floor(add / 10));
  const redo = sub(2, 1);
  const every = sub(2, 2);
  const batch = sub(2, 3);
  return (
    <Sheet id="log" foot={kv >= 0 ? '攒成一批再改，是我们按第 59 页的原则推出来的' : rule >= 0 ? '第 6 讲 PDF 第 59 页' : 'OpenHands 的记录也只加不改，挑哪几条是举例；PDF 第 63 页'}>
      <Head dark f={kv >= 0 ? (batch >= 0 ? batch : redo >= 0 ? redo : kv) : rule >= 0 ? rule : rec >= 0 ? rec : f} size={84}>{kv >= 0 ? (batch >= 0 ? '快满了，一次改一批' : redo >= 0 ? '后面全得重算' : '前面别老改') : rule >= 0 ? '挑的时候，守两条' : rec >= 0 ? '记录，和给它看的' : '每圈怎么少带？'}</Head>
      <Routes cur={1} f={f} t={kv >= 0 ? '别老改前面' : '先分清两样'} />
      {rule < 0 && <>
        {rec < 0 && <DotAt who="felipe" x={307} y={1070} w={190} f={f} anim={slap(f, 6, -4)} />}
        {view < 0 && <ClawdAt x={753} y={1080} s={210} anim={slap(f, 9, 3)} pose={{eyes: 'left'}} />}
        <Slot x={100} y={580} w={414} h={650} r={34} f={f} gone={rec} dark><Hint y={150} dark size={48}>{sub(0, 2) >= 0 ? '一份叫记录' : '一份是……'}</Hint></Slot>
        {rec >= 0 && <CardP x={100} y={580} w={414} h={650} r={34} bg="#fff" anim={slap(rec, 0, -0.6, 1.12)}><B x={28} y={20}><Tx size={48}>记录</Tx></B>
          {LOGROWS.map(([t, c], i) => i < n && <B key={i} x={26} y={92 + i * 58} w={350} h={50} style={{background: c, border: `4px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', paddingLeft: 18}}><Tx size={33}>{t}</Tx></B>)}
          {add >= 0 && <B x={186} y={26}><Pill size={32} bg={S.lemon}>只加不改</Pill></B>}</CardP>}
        <Slot x={546} y={580} w={414} h={650} r={34} f={f - 2} gone={view} dark><Hint y={150} dark size={48}>{sub(0, 2) >= 0 ? '一份给它看' : '另一份是……'}</Hint></Slot>
        {view >= 0 && <CardP x={546} y={580} w={414} h={650} r={34} bg={C.carry} anim={slap(view, 0, 0.6, 1.12)}><B x={28} y={20}><Tx size={42}>这一圈给它看的</Tx></B>
          {(() => { let k = 0; return LOGROWS.map(([t, c, keep], i) => { if (!keep) return null; const y = 92 + k * 72; const g = pickd - k * 6; k++; return g >= 0 ? <B key={i} x={26} y={y} w={350} h={60} style={{...slap(g, 0, 0, 1.15), background: c, border: `5px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box', display: 'flex', alignItems: 'center', paddingLeft: 18}}><Tx size={36}>{t}</Tx></B> : <B key={i} x={26} y={y} w={350} h={60} style={{border: `4px dashed rgba(43,33,64,0.4)`, borderRadius: 14, boxSizing: 'border-box'}} />; }); })()}
        </CardP>}
        {pickd >= 0 && <DotAt who="felipe" x={650} y={1130} w={150} f={f} anim={slap(pickd, 0, -4)} />}
        {view >= 0 && <ClawdAt x={852} y={1130} s={170} anim={slap(view, 8, 3)} pose={{eyes: 'left'}} />}
        {pickd >= 0 && [[0, 0], [5, 1], [6, 2], [7, 3]].map(([a, c]) => <Arr key={a} x1={484} y1={697 + a * 58} x2={566} y2={702 + c * 72} p={ease(pickd, c * 6, 8 + c * 6)} w={8} color={S.yellow} under={S.ink} />)}
      </>}
      {rule >= 0 && kv < 0 && <>
        <Slot x={100} y={580} w={860} h={250} r={36} f={rule} gone={sub(1, 1)} dark><Hint y={94} dark size={48}>第一条……</Hint></Slot>
        {sub(1, 1) >= 0 && <CardP x={100} y={580} w={860} h={250} r={36} bg="#fff" anim={slap(sub(1, 1), 0, -0.5, 1.12)}><B x={36} y={30}><Mo size={84} color={DEEP}>1</Mo></B><B x={120} y={36}><Tx size={62}>没关系的，别放</Tx></B><B x={120} y={134} style={{display: 'flex', gap: 18}}>{['A 的价目表', 'B 的价目表'].map((t, i) => <div key={t} style={{position: 'relative', background: RES, border: `5px solid ${S.ink}`, borderRadius: 16, padding: '8px 20px', opacity: 1 - 0.45 * ease(sub(1, 1), 16 + i * 6, 26 + i * 6)}}><Tx size={40} style={{textDecoration: sub(1, 1) >= 20 + i * 6 ? 'line-through' : undefined}}>{t}</Tx></div>)}</B></CardP>}
        <Slot x={100} y={862} w={860} h={368} r={36} f={rule - 4} gone={sub(1, 2)} dark><Hint y={150} dark size={48}>第二条……</Hint></Slot>
        {sub(1, 2) >= 0 && <CardP x={100} y={862} w={860} h={368} r={36} bg="#fff" anim={slap(sub(1, 2), 0, 0.5, 1.12)}><B x={36} y={30}><Mo size={84} color={DEEP}>2</Mo></B><B x={120} y={36}><Tx size={62}>前后要接得上</Tx></B>
          {([['目标', '办一次团建', S.sky], ['要求', '$18,450 博尔德', WANT], ['做到哪儿了', '酒店定了 B', S.lemon]] as const).map(([t, d, c], i) => { const g = sub(1, 3) - i * 14; return g >= 0 ? <B key={t} x={34 + i * 262} y={146} w={246} h={174} style={{...slap(g, 0, 0, 1.15), background: c, border: `5px solid ${S.ink}`, borderRadius: 22, boxSizing: 'border-box', textAlign: 'center', paddingTop: 24}}><Tx size={44} style={{display: 'block'}}>{t}</Tx><Tx size={29} color="#4A4260" style={{display: 'block', marginTop: 16}}>{d}</Tx></B> : <B key={t} x={34 + i * 262} y={146} w={246} h={174} style={{border: `5px dashed ${S.greyDk}`, borderRadius: 22, boxSizing: 'border-box'}} />; })}</CardP>}
      </>}
      {kv >= 0 && <>
        <CardP x={100} y={580} w={860} h={290} r={36} bg="#fff" anim={slap(kv, 0, -0.4, 1.12)}><B x={34} y={22}><Tx size={44}>递给模型的对话</Tx></B>
          {Array.from({length: 10}, (_, i) => { const bad = redo >= 0 && i > 1 && redo >= (i - 2) * 3; const hit = kv >= 24 && i === 1; return <B key={i} x={34 + i * 79} y={100} w={68} h={96} style={{background: hit ? S.tomato : bad ? '#FFC2BB' : S.mint, border: `5px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{hit ? <Tx size={36} color="#fff">改</Tx> : bad ? <CrossI s={30} p={1} /> : <TickI s={34} p={1} />}</B>; })}
          <B x={34} y={214}><Tx size={36} color={redo >= 0 ? DEEP : '#5B5470'}>{redo >= 0 ? '改了第 2 块，后面存好的都作废' : '算过的都存着，不用重算'}</Tx></B></CardP>
        {([['每圈都改', '每圈都重算', every, '#FFD9D4'], ['攒着，快满再改', '重算的次数少', batch, C.carry]] as const).map(([t, d, g, c], i) => <React.Fragment key={t}><Slot x={100} y={904 + i * 168} w={860} h={150} r={32} f={kv - 6} gone={g} dark />{g >= 0 && <CardP x={100} y={904 + i * 168} w={860} h={150} r={32} bg={c} anim={slap(g, 0, i ? 0.4 : -0.4, 1.15)}><B x={34} y={38}>{i ? <TickI s={62} p={ease(g, 6, 16)} /> : <CrossI s={58} p={ease(g, 6, 18)} />}</B><B x={126} y={36}><Tx size={52}>{t}</Tx></B><B x={530} y={44}><Tx size={40} color="#4A4260">{d}</Tx></B></CardP>}</React.Fragment>)}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ mask
const RUNS: [string, number, number, number][] = [['Qwen3-Coder 480B', 53, 53.4, 54.8], ['Gemini 2.5 Flash', 56, 32.8, 35.6], ['Gemini 2.5 Flash 开思考', 57, 40.4, 36.4], ['Qwen3-32B', 51, 17.0, 15.0], ['Qwen3-32B 开思考', 10, 23.0, 24.6]];
export const Mask: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const sim = b[1];
  const file = b[2];
  const paper = b[3];
  const cut = sub(0, 3);
  const span = Math.max(40, sim - sub(1, 3) - 6);
  const third = sub(1, 2);
  const V = viewAt(sim < 0 ? 0 : FULL.mask * clamp01((sim - 6) / (span + 26)), 'mask');
  const nofile = sub(2, 3);
  const best = sub(3, 3);
  return (
    <Sheet id="mask" foot={paper >= 0 ? 'SWE-bench Verified，留最近 10 圈；论文 2508.21433 表 1' : file >= 0 ? '第 6 讲 PDF 第 64 页；作业 5.7 节' : sim >= 0 ? '模拟：系统提示按 1,000 token 算，换个设定件数会变' : '假设是一家一家查的，价目表是编的；第 6 讲 PDF 第 67 页'}>
      <Head f={paper >= 0 ? (best >= 0 ? best : sub(3, 2) >= 0 ? sub(3, 2) : sub(3, 1) >= 0 ? sub(3, 1) : paper) : file >= 0 ? (nofile >= 0 ? nofile : file) : sim >= 0 ? (sub(1, 3) >= 0 ? sub(1, 3) : sim) : cut >= 0 ? cut : f} size={84}>{paper >= 0 ? (best >= 0 ? '省最多那组，掉 4 分' : sub(3, 2) >= 0 ? '做对的，大多差不多' : sub(3, 1) >= 0 ? '花费省了一半多' : '真能省钱吗？') : file >= 0 ? (nofile >= 0 ? '没存，就找不回来' : '后面又要用呢？') : sim >= 0 ? (sub(1, 3) >= 0 ? '撑到了第九件' : '再跑一遍') : cut >= 0 ? '只留一行字' : '先动旧的工具结果'}</Head>
      <Routes cur={1} f={f} t="省略旧结果" />
      {sim < 0 && <>
        <Pin x={210} y={670} anim={slap(f, 6, -3)}><HotelI w={150} t="B" c={S.lemon} /></Pin>
        {sub(0, 2) >= 0 ? <TagP x={600} y={670} size={52} bg={S.mint} anim={slap(sub(0, 2), 0, 1.5)}>比完了，选 B 酒店</TagP> : <TagP x={600} y={670} size={52} bg="#fff" anim={slap(f, 12, 1.5)}>B 酒店的价目表</TagP>}
        {(() => { const p = ease(cut, 2, 16); const h = 420 - 300 * p; return <Pin x={530} y={800 + h / 2} r={30} anim={slap(f, 10, -0.3, 1.1)}><div style={{width: 860, height: h, boxSizing: 'border-box', background: p > 0.9 ? '#fff' : RES, border: `6px ${p > 0.9 ? 'dashed' : 'solid'} ${S.ink}`, borderRadius: 30, overflow: 'hidden', padding: '20px 34px'}}>{p > 0.9 ? (sub(0, 4) >= 0 ? <div style={{height: 70, display: 'flex', alignItems: 'center'}}><Tx size={52}>（这里原来有 40 行）</Tx></div> : null) : Array.from({length: 8}, (_, i) => <div key={i} style={{height: 47, display: 'flex', alignItems: 'center', gap: 30}}><Tx size={34} style={{width: 120}}>房型 {i + 1}</Tx><div style={{height: 14, width: 140 + ((i * 97) % 150), borderRadius: 7, background: 'rgba(43,33,64,0.35)'}} /><Mo size={34}>${180 + ((i * 53) % 140)}</Mo></div>)}</div></Pin>; })()}
        {cut < 0 ? <PillP x={816} y={1000} size={40} bg="#fff" anim={slap(f, 14, 3)}>一共 40 行</PillP> : <DotAt who="felipe" x={530} y={1080} w={200} f={f} anim={slap(cut, 10, -3)} />}
      </>}
      {sim >= 0 && file < 0 && <>
        <Pin x={300} y={850} r={26} anim={slap(sim, 0, -0.3, 1.1)}><Ctx w={400} h={540} v={V.v} over={false} /></Pin>
        {sub(1, 1) >= 0 && <PillP x={300} y={1082} size={36} bg="#fff" anim={slap(sub(1, 1), 0, -1.5)}>旧结果，各剩一行</PillP>}
        <Tx size={38} style={{position: 'absolute', left: 540, top: 590, opacity: ease(sim, 2, 10)}}>每圈最多 4,000 token</Tx>
        {([['从最早的扔', 3, third, S.tomato], ['省略旧结果', 9, sub(1, 3), S.mint]] as const).map(([t, k, g, c], i) => <React.Fragment key={t}><Slot x={540} y={656 + i * 226} w={420} h={204} r={32} f={sim} gone={g} />{g >= 0 && <CardP x={540} y={656 + i * 226} w={420} h={204} r={32} bg={i ? c : '#FFD9D4'} anim={slap(g, 0, i ? 0.8 : -0.8, 1.2)}><B x={28} y={20}><Tx size={42}>{t}</Tx></B><B x={28} y={80}><span style={{display: 'flex', alignItems: 'baseline', gap: 12}}><Tx size={44}>第</Tx><Mo size={98} color={i ? S.ink : DEEP}>{k}</Mo><Tx size={44}>件满</Tx></span></B></CardP>}</React.Fragment>)}
        <Pin x={530} y={1196} r={14} shadow={false} anim={slap(sim, 4, 0, 1.05)}><Eleven n={Math.max(0, V.req - 1)} stop={sub(1, 3) >= 24 ? 9 : undefined} s={62} gap={15} /></Pin>
      </>}
      {file >= 0 && paper < 0 && <>
        <CardP x={100} y={590} w={440} h={330} r={34} bg="#fff" anim={slap(file, 0, -0.5, 1.12)}><B x={28} y={20}><Tx size={44}>对话</Tx></B>
          <B x={28} y={96} w={372} h={76} style={{background: S.peach, border: `5px solid ${S.ink}`, borderRadius: 16, boxSizing: 'border-box', display: 'flex', alignItems: 'center', paddingLeft: 20}}><Tx size={38}>查 B 酒店</Tx></B>
          <B x={28} y={188} w={372} h={76} style={{background: sub(2, 2) >= 0 ? S.sky : RES, border: `5px ${sub(2, 2) >= 0 ? 'dashed' : 'solid'} ${S.ink}`, borderRadius: 16, boxSizing: 'border-box', display: 'flex', alignItems: 'center', paddingLeft: 20}}>{sub(2, 2) >= 0 ? <Mo size={38}>见 hotel_b.txt</Mo> : <Tx size={38}>40 行价目表</Tx>}</B></CardP>
        <Slot x={640} y={590} w={320} h={330} r={34} f={file} gone={sub(2, 1)}><Hint y={130}>存哪儿？</Hint></Slot>
        {sub(2, 1) >= 0 && <CardP x={640} y={590} w={320} h={330} r={34} bg={S.sky} anim={slap(sub(2, 1), 0, 0.8, 1.15)}><B x={90} y={26}><DocI w={136} n={5} /></B><B x={0} y={222} w={308} style={{textAlign: 'center'}}><Mo size={38}>hotel_b.txt</Mo></B></CardP>}
        <Arr x1={548} y1={690} x2={626} y2={690} p={ease(sub(2, 1), 6, 14)} w={12} /><Arr x1={632} y1={830} x2={554} y2={830} p={ease(sub(2, 2), 24, 34)} w={12} color={S.blue} />
        {sub(2, 2) >= 24 && <PillP x={590} y={912} size={38} bg="#fff" anim={slap(sub(2, 2), 24, -2)}>要用再读</PillP>}
        <Slot x={100} y={964} w={860} h={260} r={34} f={file - 4} gone={nofile}><Hint y={104}>要是没存呢？</Hint></Slot>
        {nofile >= 0 && <CardP x={100} y={964} w={860} h={260} r={34} bg="#FFD9D4" anim={slap(nofile, 0, 0.4, 1.12)}><B x={34} y={30}><Tx size={48}>没存文件</Tx></B><B x={34} y={118} w={400} h={92} style={{background: '#fff', border: `5px dashed ${S.greyDk}`, borderRadius: 18, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={38} color={S.greyDk}>原来有 40 行</Tx></B>{sub(2, 4) >= 0 && <B x={460} y={138}><span style={slap(sub(2, 4), 0, 0, 1.2)}><Tx size={43} color={DEEP}>写的什么？不知道</Tx></span></B>}</CardP>}
      </>}
      {paper >= 0 && <CardP x={100} y={572} w={860} h={660} r={36} bg="#fff" anim={slap(paper, 0, -0.3, 1.1)}>
        <B x={30} y={22}><Tx size={36} color="#5B5470">五组设置</Tx></B><B x={432} y={22} w={150} style={{textAlign: 'center'}}><Tx size={36} color="#5B5470">花费省了</Tx></B><B x={590} y={22} w={230} style={{textAlign: 'center'}}><Tx size={36} color="#5B5470">做对 %</Tx></B>
        {RUNS.map(([t, sv, a, c], i) => { const g1 = sub(3, 1) - i * 4; const g2 = sub(3, 2) - i * 4; const worst = i === 2 && best >= 0; return <B key={t} x={18} y={74 + i * 104} w={812} h={94} style={{background: worst ? '#FFD9D4' : i % 2 ? '#F6F3FB' : '#fff', border: worst ? `5px solid ${S.tomato}` : '5px solid transparent', borderRadius: 20, boxSizing: 'border-box', opacity: best >= 0 && i !== 2 ? 0.4 : 1}}>
          <B x={10} y={22}><Tx size={33}>{t}</Tx></B>
          <B x={424} y={11} w={130} h={62} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 14, background: g1 >= 0 && sv > 50 ? S.mint : undefined}}>{g1 >= 0 ? <Mo size={44}>{sv}%</Mo> : <Mo size={40} color={S.greyDk}>?</Mo>}</B>
          <B x={566} y={11} w={232} h={62} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10}}>{g2 >= 0 ? <><Mo size={32} color="#5B5470">{a.toFixed(1)}</Mo><Tx size={30}>→</Tx><Mo size={worst ? 42 : 38} color={worst ? DEEP : S.ink}>{c.toFixed(1)}</Mo></> : <Mo size={40} color={S.greyDk}>?</Mo>}</B></B>; })}
      </CardP>}
      {paper >= 0 && sub(3, 5) >= 0 && <TagP x={680} y={1194} size={46} bg={S.yellow} anim={slap(sub(3, 5), 0, -2)}>先拿自己的任务试</TagP>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ compact
export const Compact: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, mail, form, why, done] = b;
  const press = sub(0, 1);
  const keep = sub(0, 2);
  const sumr = sub(0, 3);
  const span = Math.max(40, done - sub(4, 1) - 14); // the replay ends just before “这回全办完了” does
  const V = viewAt(done < 0 ? 0 : (CALLS - 1) * clamp01((done - 4) / span), 'sum');
  const FORM: [string, string, string, number][] = [['目标', '办一次团建', S.sky, sub(2, 2)], ['要求', '', WANT, sub(2, 2) - 14], ['进度', '办到第九件', S.mint, sub(2, 2) - 28], ['定下的事', '住 B 酒店', S.lemon, sub(2, 3)], ['下一步', '订大巴', S.peach, sub(2, 3) - 18]];
  return (
    <Sheet id="press" foot={done >= 0 ? '自己写的模拟，没调真模型；摘要是手写的' : why >= 0 ? '刚才那篇论文，SWE-agent 上的五组；论文表 1' : form >= 0 ? '栏目照 Pi 文档，另有补充说明和文件清单；内容是示意' : mail >= 0 ? '当事人自述，TechCrunch 说没能独立核实；摘要内容是示意' : '第 6 讲 PDF 第 65 页'}>
      <Head f={done >= 0 ? (done >= span ? done - span : done) : why >= 0 ? why : form >= 0 ? form : mail >= 0 ? mail : press >= 0 ? press : f} size={84}>{done >= 0 ? (done >= span ? '十一件，全办完了' : '再跑一遍') : why >= 0 ? '为什么不先写摘要？' : form >= 0 ? '先定好栏目' : mail >= 0 ? '摘要会写丢东西' : press >= 0 ? '再把旧的写成摘要' : '第九件，还是满了'}</Head>
      <Routes cur={1} f={f} t="写摘要" />
      {mail < 0 && <>
        <Pin x={330} y={890} r={26} anim={slap(f, 2, -0.3, 1.1)}><div style={{position: 'relative', width: 460, height: 620, boxSizing: 'border-box', background: '#fff', border: `6px solid ${press < 0 ? S.tomato : S.ink}`, borderRadius: 26}}>
          {sumr < 0 ? Array.from({length: 11}, (_, i) => <B key={i} x={18} y={16 + i * (32 - 4 * ease(press, 0, 14))} w={412} h={26 - 4 * ease(press, 0, 14)} style={{background: i ? [S.peach, RES, S.mint][i % 3] : WANT, border: `3px solid ${S.ink}`, borderRadius: 8, boxSizing: 'border-box'}} />)
            : <B x={18} y={16} w={412} h={180} style={{...slap(sumr, 0, 0, 1.12), background: S.lemon, border: `5px solid ${S.ink}`, borderRadius: 18, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={62}>一段摘要</Tx></B>}
          {([['ai', 50], ['res', 144], ['ai', 50]] as const).map(([k, h], i) => <B key={i} x={18} y={394 + (i === 0 ? 0 : i === 1 ? 58 : 0) + (i === 2 ? 0 : 0) - (sumr >= 0 ? 170 * ease(sumr, 4, 16) : 0)} w={412} h={i === 2 ? 0 : h} style={{display: i === 2 ? 'none' : 'flex', background: COL[k], border: `4px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box', alignItems: 'center', justifyContent: 'center'}}><Tx size={36}>{i === 1 ? '刚拿到的结果' : '最近一步'}</Tx></B>)}
        </div></Pin>
        {press < 0 && <TagP x={780} y={760} size={52} bg={S.tomato} color="#fff" anim={slap(f, 12, 3)}>又满了</TagP>}
        {press >= 0 && sumr < 0 && <PressP x={330} y={760} w={520} gap={420} p={ease(press, 0, 16)} />}
        {keep >= 0 && <><PillP x={776} y={sumr >= 0 ? 900 : 980} size={44} bg="#fff" anim={slap(keep, 0, 2)}>最近的，原样留</PillP></>}
        {sumr >= 0 && <PillP x={776} y={690} size={44} bg={S.lemon} anim={slap(sumr, 6, -2)}>更早的，缩成一段</PillP>}
        <ClawdAt x={790} y={1130} s={190} anim={slap(f, 6, 3)} pose={{eyes: 'left'}} />
      </>}
      {mail >= 0 && form < 0 && <>
        <Pin x={230} y={690} anim={slap(mail, 0, -3)}><Person w={190} f={f} alarm={sub(1, 2) >= 0} /></Pin>
        <Slot x={360} y={590} w={600} h={180} r={30} f={mail} gone={sub(1, 1)}><Hint y={66} size={44}>当事人交代过什么？</Hint></Slot>
        {sub(1, 1) >= 0 && <Pin x={660} y={680} anim={slap(sub(1, 1), 0, 1)}><Bubble size={54} tail="l">动手之前先问我</Bubble></Pin>}
        <Pin x={820} y={1060} anim={slap(mail, 4, 3)}><Robot w={230} f={f} mood={sub(1, 2) >= 0 ? 'dizzy' : 'busy'} /></Pin>
        <CardP x={100} y={850} w={560} h={370} r={34} bg={S.lemon} anim={slap(mail, 8, -0.6, 1.1)}><B x={30} y={22}><Tx size={46}>写出来的摘要</Tx></B>{['在整理邮箱', '已经看了很多封', ''].map((t, i) => <B key={i} x={30} y={100 + i * 82} w={488} h={68} style={{background: i < 2 ? '#fff' : sub(1, 2) >= 0 ? '#FFD9D4' : '#fff', border: `5px ${i < 2 ? 'solid' : 'dashed'} ${i < 2 ? S.ink : S.tomato}`, borderRadius: 16, boxSizing: 'border-box', display: 'flex', alignItems: 'center', paddingLeft: 20}}><Tx size={38} color={i < 2 ? S.ink : DEEP}>{i < 2 ? t : sub(1, 2) >= 0 ? '那句话，没写进来' : ''}</Tx></B>)}</CardP>
      </>}
      {form >= 0 && why < 0 && <CardP x={100} y={576} w={860} h={654} r={36} bg={S.lemon} anim={slap(form, 0, -0.3, 1.1)}><B x={32} y={18}><Tx size={46}>{sub(2, 1) >= 0 ? '摘要，照 Pi 的栏目' : '摘要'}</Tx></B>
        {FORM.map(([t, d, c, g], i) => { const want = i === 1 && sub(2, 4) >= 0; return <B key={t} x={28} y={86 + i * 110} w={792} h={98} style={{background: '#fff', border: `5px ${sub(2, 1) >= i * 6 ? 'solid' : 'dashed'} ${sub(2, 1) >= i * 6 ? S.ink : S.greyDk}`, borderRadius: 20, boxSizing: 'border-box', overflow: 'hidden', display: 'flex', alignItems: 'center'}}>
          {sub(2, 1) >= i * 6 && <div style={{width: 228, height: '100%', background: c, borderRight: `5px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={46}>{t}</Tx></div>}
          {g >= 0 && <div style={{marginLeft: 26, display: 'flex', alignItems: 'center', gap: 20}}>{i === 1 ? (want ? <span style={{...slap(sub(2, 4), 0, 0, 1.2), display: 'flex', gap: 22, alignItems: 'center'}}><Mo size={46}>$18,450</Mo>{sub(2, 4) >= 34 || sub(2, 5) >= 0 ? <Tx size={46}>博尔德</Tx> : null}</span> : <Tx size={40} color={S.greyDk}>……</Tx>) : <Tx size={42} color="#5B5470">{d}</Tx>}</div>}</B>; })}
        {sub(2, 5) >= 0 && <B x={604} y={196} w={210} h={98} style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}><TickI s={62} p={ease(sub(2, 5), 0, 12)} /></B>}
      </CardP>}
      {why >= 0 && done < 0 && <>
        {([['省略', C.carry, ['不用模型', '存过的能再读']], ['写摘要', S.lemon, ['多用一次模型', '可能丢细节']]] as const).map(([t, c, r], i) => <CardP key={t} x={100 + i * 446} y={580} w={414} h={400} r={36} bg="#fff" anim={slap(why, i * 5, i ? 0.8 : -0.8, 1.12)}><B x={0} y={0} w={402} h={104} style={{background: c, borderBottom: `6px solid ${S.ink}`, borderRadius: '28px 28px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={56}>{t}</Tx></B>
          {r.map((x, k) => { const g = sub(3, k + 1); return <B key={x} x={26} y={140 + k * 116} w={350} h={92} style={{border: `5px ${g >= 0 ? 'solid' : 'dashed'} ${g >= 0 ? S.ink : S.greyDk}`, background: g >= 0 && i ? '#FFD9D4' : undefined, borderRadius: 20, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{g >= 0 && <Tx size={42}>{x}</Tx>}</B>; })}</CardP>)}
        <Slot x={100} y={1014} w={860} h={200} r={34} f={why - 6} gone={sub(3, 3)}><Hint y={72} size={44}>效果呢？</Hint></Slot>
        {sub(3, 3) >= 0 && <><CardP x={100} y={1014} w={860} h={200} r={34} bg="#fff" anim={slap(sub(3, 3), 0, 0.3, 1.12)}><B x={210} y={26}><Tx size={42} color="#5B5470">刚才那五组里</Tx></B>{sub(3, 4) >= 0 && <B x={210} y={92}><Tx size={52} color={DEEP}>没有稳定地更好</Tx></B>}</CardP><Pin x={206} y={1112} anim={slap(sub(3, 3), 4, -3)}><Robot w={140} f={f} /></Pin></>}
      </>}
      {done >= 0 && <>
        <Pin x={300} y={850} r={26} anim={slap(done, 0, -0.3, 1.1)}><Ctx w={400} h={540} v={V.v} /></Pin>
        <Slot x={540} y={580} w={420} h={170} r={30} f={done} gone={sub(4, 1)} />
        {sub(4, 1) >= 0 && <CardP x={540} y={580} w={420} h={170} r={30} bg={C.carry} anim={slap(sub(4, 1), 0, 0.8, 1.15)}><B x={28} y={22}><Tx size={40}>每一圈</Tx></B><B x={28} y={76}><Tx size={52}>没超过 4,000</Tx></B></CardP>}
        <Slot x={540} y={776} w={420} h={186} r={14} f={done} gone={sub(4, 2)}><Hint y={66} size={40}>两条要求呢？</Hint></Slot>
        {sub(4, 2) >= 0 && <WantP x={750} y={870} w={420} size={48} anim={slap(sub(4, 2), 0, -1.5, 1.15)} />}
        <Slot x={540} y={986} w={420} h={134} r={30} f={done} gone={sub(4, 3)} />
        {sub(4, 3) >= 0 && <CardP x={540} y={986} w={420} h={134} r={30} bg="#FFD9D4" anim={slap(sub(4, 3), 0, 0.8, 1.15)}><B x={24} y={14}><Tx size={36}>摘要是我们手写的</Tx></B><B x={24} y={66}>{sub(4, 4) >= 0 ? <Tx size={36} color={DEEP}>模型写，可能会漏</Tx> : null}</B></CardP>}
        <Pin x={530} y={1196} r={14} shadow={false} anim={slap(done, 4, 0, 1.05)}><Eleven n={done >= span ? 11 : Math.max(0, V.req - 1)} s={62} gap={15} /></Pin>
      </>}
    </Sheet>
  );
};
void Flow; void Person;
