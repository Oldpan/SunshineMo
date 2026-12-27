// teach 照着老师学 · coach 自己下，请教练
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Bars, BigP, bob, Bubble, C, CardP, Chess, CrownI, CrossI, DEEP, Draw, ease, FlagI, Grade, Head, Hint, Ink, LockI, Mo, Name, PillP, Pin, Robot, S, Sheet, Show, slap, Slot, SmallP, Strip, TagP, Trace, Tx, useBeats, useSub,
} from './kit';

// ------------------------------------------------------------------ teach
const TEACH = [['GLM 4.7', 18.16], ['Kimi K2.5', 18.59], ['GLM 5', 18.27], ['GLM 4.6', 16.45], ['GPT-5.3 Codex', 11.94]] as const;
/** The paper reworded the same task descriptions many times over; these six are ours. */
const ASKS = ['修好这个报错', '这里为什么报错', '让测试都通过', '找出写错的那行', '程序怎么崩了', '照日志查一下'];
const HUES = ['#CFE8FF', '#FFE98A', '#DDF8EA', '#FFD9E6', '#E4DBFF', '#FFE3D3'];
export const Teach: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, copy, fire, more, best] = b;
  const h = best >= 0 ? (sub(4, 3) >= 0 ? sub(4, 3) : best) : more >= 0 ? (sub(3, 2) >= 0 ? sub(3, 2) : more) : fire >= 0 ? (sub(2, 3) >= 0 ? sub(2, 3) : fire) : copy >= 0 ? copy : f;
  return (
    <Sheet id="school" foot={best >= 0 ? (sub(4, 4) >= 0 ? '解释是课上讲的，论文没给原因；第 9 讲讲课约 55 分钟处' : '论文 OpenThoughts-Agent 表 6，三项平均；GLM 4.7、4.6 是量化版') : more >= 0 ? '论文 OpenThoughts-Agent；问法和线都是示意；第 9 讲第 77、120 页' : fire >= 0 ? '论文 FireAct 表 2；小模型是 Llama-2-13B；GPT-3.5 也只写提示词' : copy >= 0 ? '第 9 讲 PDF 第 74–75 页' : '第 9 讲 PDF 第 122 页'}>
      <Head f={h} size={84}>{best >= 0 ? (sub(4, 3) >= 0 ? '最强的，教得最差' : '老师越强越好？') : more >= 0 ? (sub(3, 2) >= 0 ? '越多，越管用' : '题要多，花样也要多') : fire >= 0 ? (sub(2, 3) >= 0 ? '五百份，就有用' : '五百份，够不够？') : copy >= 0 ? '照着老师学' : '什么时候该训练？'}</Head>
      <Strip cur={1} f={f} t={copy >= 0 ? '照着学' : ''} />
      {copy < 0 && <>
        {([['小模型，说了不听', 1, '#FFE1DD'], ['提示词，长得拖不动', 2, C.prompt], ['有个能干的大模型', 3, C.train]] as const).map(([t, k, c], i) => { const g = sub(0, k); const y = 575 + i * 222; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={202} r={36} f={f - i * 3} gone={g} />{g >= 0 && <CardP x={100} y={y} w={860} h={202} r={36} bg={c} anim={slap(g, 0, i % 2 ? 0.5 : -0.5, 1.12)}><B x={40} y={i === 2 ? 26 : 56}><Tx size={62}>{t}</Tx></B>{i === 2 && <B x={40} y={112}>{sub(0, 4) >= 0 && <div style={slap(sub(0, 4), 0, 0, 1.12)}><Tx size={46} color="#23507A">想换个便宜的来干</Tx></div>}</B>}</CardP>}
          {g >= 0 && i === 0 && <SmallP x={860} y={y + 100} w={150} f={f} mood="dizzy" anim={slap(g, 4, 4)} />}
          {g >= 0 && i === 1 && <Pin x={862} y={y + 100} r={14} anim={slap(g, 4, 3)}><div style={{width: 110, height: 168, background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box', padding: 12, overflow: 'hidden'}}>{Array.from({length: 12}, (_, n) => <div key={n} style={{height: 7, borderRadius: 4, background: '#C9C4D6', marginBottom: 5, width: `${[92, 74, 86, 60][n % 4]}%`}} />)}</div></Pin>}
          {g >= 0 && i === 2 && <><Pin x={735} y={y + 100} anim={slap(g, 4, -3)}><Robot w={150} f={f} c={C.big} /></Pin>{sub(0, 4) >= 0 && <><Arr x1={808} y1={y + 104} x2={842} y2={y + 104} p={ease(sub(0, 4), 0, 8)} w={11} /><Pin x={898} y={y + 116} anim={slap(sub(0, 4), 4, 3)}><Robot w={96} f={f} c={C.small} /></Pin></>}</>}
        </React.Fragment>; })}
      </>}
      {copy >= 0 && fire < 0 && <>
        <Slot x={100} y={580} w={280} h={330} r={36} f={copy} gone={sub(1, 1)}><Hint y={130}>老师？</Hint></Slot>
        {sub(1, 1) >= 0 && <BigP x={240} y={715} w={240} f={f} mood="busy" anim={slap(sub(1, 1), 0, -2)} t="大模型当老师" />}
        <Slot x={680} y={580} w={280} h={330} r={36} f={copy - 3} gone={sub(1, 3)}><Hint y={130}>学生？</Hint></Slot>
        {sub(1, 3) >= 0 && <SmallP x={820} y={725} w={200} f={f} anim={slap(sub(1, 3), 0, 3)} t="小模型照着练" />}
        <CardP x={100} y={940} w={860} h={290} r={36} bg="#fff" anim={slap(copy, 4, 0, 1.08)}><B x={34} y={20}><Tx size={42} color="#4A4260">{sub(1, 2) >= 0 ? '做成的整个过程' : '先把活做一遍'}</Tx></B>
          {['想一步', '查资料', '看结果', '再想', '写答案'].map((t, i) => { const g = sub(1, 1) - 8 - i * 9; return <B key={t} x={26 + i * 162} y={104}><div style={{...(g >= 0 ? slap(g, 0, 0, 1.15) : {}), width: 148, height: 132, boxSizing: 'border-box', border: `5px ${g >= 0 ? 'solid' : 'dashed'} ${g >= 0 ? S.ink : S.greyDk}`, borderRadius: 24, background: g < 0 ? 'transparent' : sub(1, 2) >= 0 ? '#DDF8EA' : '#FFF6D0', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{g >= 0 && <Tx size={40}>{t}</Tx>}</div></B>; })}</CardP>
        {sub(1, 2) >= 0 && <TagP x={820} y={952} size={44} bg={C.up} anim={slap(sub(1, 2), 0, 3)}>全留下</TagP>}
        {sub(1, 3) >= 0 && <Arr x1={400} y1={720} x2={690} y2={720} bend={-0.12} p={ease(sub(1, 3), 4, 18)} w={16} color={S.tomato} />}
      </>}
      {fire >= 0 && more < 0 && <>
        <Slot x={100} y={575} w={860} h={210} r={36} f={fire} gone={sub(2, 1)} />
        {sub(2, 1) >= 0 && <CardP x={100} y={575} w={860} h={210} r={36} bg={C.big} anim={slap(sub(2, 1), 0, -0.5, 1.12)}><B x={34} y={34}>{[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: i * 26, top: i * 8}}><Trace w={112} h={128} n={4} ok={i === 2 ? true : null} /></div>)}</B><B x={240} y={24}><Mo size={92}>500 份</Mo></B><B x={240} y={130}><Tx size={42} color="#5B4E1E">GPT-4 做成的过程</Tx></B></CardP>}
        <CardP x={100} y={815} w={860} h={412} r={36} bg="#fff" anim={slap(fire, 4, 0, 1.08)}><B x={34} y={22}>{sub(2, 2) >= 0 ? <Tx size={42} color="#4A4260">小模型查资料答题，答对的比例</Tx> : <Tx size={42} color={S.greyDk}>……</Tx>}</B><B x={34} y={92}><Bars full={310} max={36} lw={270} rh={100} size={46} rows={[{t: '只写提示词', v: 21.2, g: sub(2, 3), c: S.grey, s: '21.2%'}, {t: '照着学过', v: 34.4, g: sub(2, 3) - 16, c: C.train, s: '34.4%', hot: true}, {t: 'GPT-3.5', v: 31.4, g: sub(2, 4), c: '#EFE7C8', s: '31.4%'}]} /></B></CardP>
      </>}
      {more >= 0 && best < 0 && <>
        {ASKS.map((t, i) => { const g = sub(3, 1) - i * 4; const x = 238 + (i % 3) * 292; const y = 634 + Math.floor(i / 3) * 122; return <Pin key={i} x={x} y={y} r={24} anim={g >= 0 && i > 0 ? slap(g, 0, 0, 1.12) : slap(more, 2 + i, 0, 1.1)}><div style={{width: 276, height: 106, boxSizing: 'border-box', border: `5px solid ${S.ink}`, borderRadius: 24, background: g >= 0 ? HUES[i] : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={36} color={g >= 0 || i === 0 ? S.ink : S.greyDk}>{g >= 0 ? t : ASKS[0]}</Tx></div></Pin>; })}
        <CardP x={100} y={850} w={860} h={378} r={36} bg="#fff" anim={slap(more, 6, 0, 1.06)}><B x={26} y={12}><Tx size={38} color="#5F5778">成绩</Tx></B><B x={60} y={308}>{sub(3, 2) >= 0 && <Tx size={42}>316 份</Tx>}</B><B x={520} y={308} w={300} style={{textAlign: 'right'}}>{sub(3, 2) >= 14 && <Tx size={42}>十万份</Tx>}</B></CardP>
        <Ink><path d="M146 1146H914M146 1146V930" stroke={S.ink} strokeWidth={8} /><Draw d="M170 1116C330 1100 420 1050 560 1000S800 920 880 902" p={ease(sub(3, 2), 4, 44)} c={S.tomato} w={15} /></Ink>
        {sub(3, 3) >= 0 && <TagP x={620} y={924} size={46} bg={C.up} anim={slap(sub(3, 3), 0, -3)}>还在涨</TagP>}
      </>}
      {best >= 0 && <>
        <CardP x={100} y={575} w={860} h={sub(4, 4) >= 0 ? 480 : 650} r={36} bg="#fff" anim={slap(best, 0, 0, 1.06)}>
          <B x={34} y={20}><Tx size={40} color="#4A4260">{sub(4, 3) >= 0 ? '教出来的学生，考多少分' : '五位老师'}</Tx></B>
          {TEACH.map(([t, v], i) => { const g = sub(4, 1) - i * 5; const s = sub(4, 3) - i * 4; const top = i === 4; const bh = (sub(4, 4) >= 0 ? 8.2 : 15) * v * ease(s, 0, 16); const base = sub(4, 4) >= 0 ? 380 : 545; return <React.Fragment key={t}>{g >= 0 && <B x={(sub(4, 4) >= 0 ? 34 : 26) + i * 164} y={base - bh - 124}><div style={slap(g, 0, 0, 1.2)}><Robot w={sub(4, 4) >= 0 ? 104 : 120} f={f + i * 17} c={top ? C.big : '#D9D4E3'} /></div></B>}{s >= 0 && <><B x={18 + i * 164} y={base - bh + 10} w={136} h={bh} style={{background: top ? C.down : C.train, border: `5px solid ${S.ink}`, borderRadius: '12px 12px 0 0', boxSizing: 'border-box'}} />{s > 12 && <B x={4 + i * 164} y={base - 52} w={164} style={{textAlign: 'center'}}><Mo size={40}>{v.toFixed(2)}</Mo></B>}</>}{g >= 0 && <B x={2 + i * 164} y={base + 16} w={168} style={{textAlign: 'center', lineHeight: 1}}><Tx size={30} style={{lineHeight: 1.1}}>{t.split(' Codex')[0]}{top && <><br />Codex</>}</Tx></B>}{top && sub(4, 2) >= 0 && <B x={44 + i * 164} y={base - bh - 184}><div style={slap(sub(4, 2), 0, 6)}><CrownI w={84} /></div></B>}</React.Fragment>; })}
        </CardP>
        {sub(4, 2) >= 0 && sub(4, 3) < 0 && <Pin x={690} y={856} anim={slap(sub(4, 2), 6, -2)}><Bubble size={48} tail="br" bg={S.yellow}>自己考分最高</Bubble></Pin>}
        {sub(4, 4) >= 0 && <><Slot x={100} y={1076} w={860} h={152} r={36} f={sub(4, 4)} gone={sub(4, 5)} />{sub(4, 5) >= 0 && <Pin x={530} y={1152} r={36} anim={slap(sub(4, 5), 0, -0.5, 1.12)}><div style={{width: 860, height: 152, boxSizing: 'border-box', background: C.prompt, border: `6px solid ${S.ink}`, borderRadius: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={60}>差得太远，学生学不来</Tx></div></Pin>}</>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ coach
const PCS = [[1, 4, 'p', 0], [3, 3, 'q', 0], [2, 4, 'k', 0], [3, 0, 'k', 1], [1, 1, 'p', 1], [4, 1, 'p', 1]] as [number, number, 'p' | 'k' | 'q', 0 | 1][];
export const Coach: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, rl, sit, qwen, need] = b;
  const lost = sub(0, 2);
  const h = need >= 0 ? (sub(4, 2) >= 0 ? sub(4, 2) : need) : qwen >= 0 ? (sub(3, 5) >= 0 ? sub(3, 5) : sub(3, 4) >= 0 ? sub(3, 4) : qwen) : sit >= 0 ? (sub(2, 2) >= 0 ? sub(2, 2) : sit) : rl >= 0 ? rl : lost >= 0 ? lost : f;
  const rows = [sub(1, 1), sub(1, 2), sub(2, 2)];
  return (
    <Sheet id="chess" foot={need >= 0 ? (sub(4, 2) >= 0 ? '第 9 讲讲课约 71 分钟处：这一招要能看到老师模型的内部' : '例子见第 9 讲 PDF 第 101 页，照意思译；几成是示意') : qwen >= 0 ? '千问3 技术报告表 21；Qwen3-8B，只看 AIME 2024 这一项' : rl >= 0 ? '比方来自 Thinking Machines 的文章；第 9 讲 PDF 第 81、97 页' : 'Thinking Machines 的在线蒸馏文章；图是示意'}>
      <Head f={h} size={84}>{need >= 0 ? (sub(4, 2) >= 0 ? '有的教练不给看' : '教练得逐字打分') : qwen >= 0 ? (sub(3, 5) >= 0 ? '算力，只花一成' : sub(3, 4) >= 0 ? '请教练，涨得更多' : '三种办法，比一比') : sit >= 0 ? (sub(2, 2) >= 0 ? '那就请个教练' : '输在哪一步？') : rl >= 0 ? '拿下棋打比方' : lost >= 0 ? '一步走岔……' : '照着学的毛病'}</Head>
      <Strip cur={1} f={f} t={qwen >= 0 || sub(2, 2) >= 0 ? '请教练' : rl >= 0 ? '三种练法' : '照着学'} />
      {rl < 0 && <>
        <CardP x={100} y={590} w={610} h={632} r={44} bg="#FFFDF6" anim={slap(f, 2, 0, 1.06)}> </CardP>
        <Ink><path d="M165 1150C300 1150 300 1010 385 950S520 760 600 690" stroke="#E3D3B4" strokeWidth={96} /><path d="M385 950C470 960 520 1030 610 1130" stroke={lost >= 0 ? '#EFC9BE' : '#E3D3B4'} strokeWidth={96} opacity={sub(0, 1) >= 0 ? ease(sub(0, 1), 0, 10) : 0} />
          <Draw d="M165 1150C300 1150 300 1010 385 950S520 760 600 690" p={ease(f, 8, 40)} c={S.green} w={18} />
          {lost >= 0 && <Draw d="M385 950C470 960 520 1030 610 1130" p={ease(lost, 0, 24)} c={S.tomato} w={18} />}</Ink>
        <Pin x={632} y={656} anim={slap(f, 30, 6)}><FlagI w={76} c={S.green} /></Pin>
        <BigP x={850} y={690} w={170} f={f} anim={slap(f, 6, 3)} /><Name x={850} y={822} size={38} bg={C.up} anim={slap(f, 8, 0)}>老师的走法</Name>
        <SmallP x={850} y={985} w={160} f={f} mood={lost >= 0 ? 'dizzy' : 'ok'} anim={slap(f, 9, -3)} /><Name x={850} y={1112} size={38} bg={sub(0, 1) >= 0 ? C.down : '#fff'} anim={slap(f, 11, 0)}>{lost >= 0 ? '学生走岔了' : '学生'}</Name>
        {sub(0, 3) >= 0 && <>{[[470, 1090], [560, 960], [652, 1040]].map(([x, y], i) => <Pin key={i} x={x} y={y} anim={slap(sub(0, 3), i * 5, 0)}><Tx size={92} color={DEEP}>？</Tx></Pin>)}<TagP x={300} y={680} size={44} bg={S.ink} color="#fff" anim={slap(sub(0, 3), 6, -2)}>后面全没见过</TagP></>}
      </>}
      {rl >= 0 && qwen < 0 && <>
        {([['看大师的棋谱', '照着学', '#EFE7C8'], ['自己下，只知输赢', '强化学习', C.train], ['自己下，教练打分', '在线蒸馏', C.train]] as const).map(([t, nme, c], i) => { const g = rows[i]; const y = 575 + i * 222; const lab = i === 0 ? sub(1, 1) - 14 : i === 1 ? sub(1, 3) : sub(2, 4); return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={202} r={36} f={rl - i * 3} gone={g} />
          {g >= 0 && <CardP x={100} y={y} w={860} h={202} r={36} bg="#fff" anim={slap(g, 0, i % 2 ? 0.4 : -0.4, 1.12)}><B x={18} y={14}><Chess w={164} n={5} pcs={PCS} hot={i === 1 && sub(2, 1) >= 0 ? undefined : i === 2 && sub(2, 3) >= 0 ? [3, 3, C.up] : undefined} /></B>
            <B x={206} y={i === 1 && sub(1, 4) >= 0 ? 14 : 24}><Tx size={50}>{t}</Tx></B>
            <B x={206} y={i === 1 && sub(1, 4) >= 0 ? 80 : 104}>{lab >= 0 ? <div style={slap(lab, 0, 0, 1.15)}><div style={{display: 'inline-block', background: c, border: `5px solid ${S.ink}`, borderRadius: 22, padding: '2px 22px'}}><Tx size={i === 1 ? (sub(1, 4) >= 0 ? 36 : 40) : 46}>{nme}{i === 1 && !(sit >= 0 && sub(2, 1) >= 0) && '（就是反复练）'}</Tx></div></div> : <div style={{width: 210, height: 66, border: `5px dashed ${S.greyDk}`, borderRadius: 22, boxSizing: 'border-box'}} />}</B>
            {i === 1 && sub(1, 4) >= 0 && <B x={206} y={142}><Show g={sub(1, 4)}><Tx size={36} color={DEEP}>前提：有办法判断输赢</Tx></Show></B>}
            {i === 2 && sub(2, 3) >= 0 && <B x={448} y={110}><div style={{display: 'flex', gap: 8}}>{([['好棋', C.up], ['一般', S.yellow], ['臭棋', C.down]] as const).map(([w, k], n) => <div key={w} style={{opacity: sub(2, 3) >= n * 7 ? 1 : 0, transform: `scale(${ease(sub(2, 3), n * 7, n * 7 + 7)})`}}><Grade t={w} c={k} size={34} /></div>)}</div></B>}
          </CardP>}
        </React.Fragment>; })}
        {sit >= 0 && sub(2, 1) >= 0 && <PillP x={824} y={932} size={36} bg={C.down} anim={slap(sub(2, 1), 0, 2)}>哪一步错了？</PillP>}
        {rows[0] >= 0 && <BigP x={870} y={676} w={124} f={f} anim={slap(rows[0], 5, 3)} />}
        {rows[1] >= 0 && <SmallP x={870} y={sit >= 0 && sub(2, 1) >= 0 ? 850 : 890} w={sit >= 0 && sub(2, 1) >= 0 ? 86 : 118} f={f} mood={sit >= 0 && sub(2, 1) >= 0 ? 'dizzy' : 'ok'} anim={slap(rows[1], 5, -3)} />}
        {rows[2] >= 0 && <><SmallP x={792} y={1068} w={76} f={f} anim={slap(rows[2], 5, -3)} /><BigP x={890} y={1060} w={88} f={f + 20} anim={slap(rows[2], 9, 3)} /></>}
      </>}
      {qwen >= 0 && need < 0 && <>
        <CardP x={100} y={575} w={860} h={420} r={36} bg="#fff" anim={slap(qwen, 0, 0, 1.08)}><B x={34} y={22}>{sub(3, 1) >= 0 ? <Tx size={42} color="#4A4260">同一个小模型，竞赛数学的正确率</Tx> : <Tx size={42} color={S.greyDk}>……</Tx>}</B><B x={34} y={96}><Bars full={300} max={78} lw={300} rh={100} size={44} rows={[{t: '只照着学', v: 55, g: sub(3, 2), c: '#EFE7C8', s: '55.0%'}, {t: '加上强化学习', v: 67.6, g: sub(3, 3), c: C.train, s: '67.6%'}, {t: '换成请教练', v: 74.4, g: sub(3, 4), c: C.up, s: '74.4%', hot: true}]} /></B></CardP>
        <Slot x={100} y={1020} w={860} h={208} r={36} f={qwen - 4} gone={sub(3, 5)}><Hint y={76}>花多少算力？</Hint></Slot>
        {sub(3, 5) >= 0 && <CardP x={100} y={1020} w={860} h={208} r={36} bg="#fff" anim={slap(sub(3, 5), 0, -0.4, 1.1)}><B x={34} y={24}><Tx size={40}>强化学习</Tx></B><B x={230} y={28}><div style={{width: 270 * ease(sub(3, 5), 4, 22), height: 46, background: C.train, border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} /></B><B x={516} y={28}><Tx size={36}>17,920 GPU 小时</Tx></B><B x={34} y={114}><Tx size={40}>请教练</Tx></B><B x={230} y={118}><div style={{width: 27 * ease(sub(3, 5), 14, 24), height: 46, background: C.up, border: `5px solid ${S.ink}`, borderRadius: 10, boxSizing: 'border-box'}} /></B><B x={276} y={118}><Tx size={36}>1,800 GPU 小时</Tx></B></CardP>}
      </>}
      {need >= 0 && <>
        <CardP x={100} y={575} w={860} h={330} r={36} bg="#fff" anim={slap(need, 0, 0, 1.08)}><B x={34} y={22}><Tx size={42} color="#4A4260">热锅里的冰块，还剩几块？</Tx></B><B x={34} y={130}><Tx size={40} color="#5F5778">学生写的</Tx></B><B x={34} y={224}><Show g={sub(4, 1)}><Tx size={38} color="#5F5778">教练的把握</Tx></Show></B>
          {([['冰块', '六成', '#FFE98A'], ['没有', '九成', C.up], ['化掉', '不到一成', C.down]] as const).map(([t, s, c], i) => { const g = sub(4, 1) - i * 9; return <B key={i} x={246 + i * 196} y={104} w={190}><div style={{width: 176, height: 100, margin: '0 auto', boxSizing: 'border-box', border: `6px solid ${S.ink}`, borderRadius: 22, background: g >= 0 ? c : '#F3EFFA', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={58}>{t}</Tx></div><div style={{textAlign: 'center', marginTop: 12, height: 56}}>{g >= 0 && <div style={slap(g, 0, 0, 1.15)}><Tx size={42} color={i === 2 ? DEEP : i ? '#1C6B43' : '#7A5F10'}>{s}</Tx></div>}</div></B>; })}</CardP>
        {sub(4, 1) >= 28 && <PillP x={862} y={632} size={38} bg={C.down} anim={slap(sub(4, 1), 28, 3)}>这儿错了</PillP>}
        <Slot x={100} y={930} w={860} h={298} r={36} f={need - 4} gone={sub(4, 2)} />
        {sub(4, 2) >= 0 && <CardP x={100} y={930} w={860} h={298} r={36} bg="#EFEBF7" anim={slap(sub(4, 2), 0, 0.4, 1.1)}><B x={36} y={56}><Robot w={170} f={f} c={C.big} /></B><B x={250} y={50}><Tx size={52}>只能联网调用的大模型</Tx></B>{sub(4, 3) >= 0 ? <><B x={250} y={150}><div style={slap(sub(4, 3), 0, -1, 1.2)}><div style={{display: 'inline-block', background: S.tomato, border: `5px solid ${S.ink}`, borderRadius: 26, padding: '6px 28px'}}><Tx size={52} color="#fff">一般不给看</Tx></div></div></B><B x={690} y={140}><div style={slap(sub(4, 3), 5, 4)}><LockI w={112} /></div></B></> : <B x={250} y={156} w={330} h={92} style={{border: `5px dashed ${S.greyDk}`, borderRadius: 26, boxSizing: 'border-box'}} />}</CardP>}
      </>}
    </Sheet>
  );
};
void bob; void CrossI;
