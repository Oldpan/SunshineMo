// word 按字面找 · merge 两个榜合一个 · rerank 重排 · tree 一层层摘要
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, bob, Bubble, C, CardP, ClockI, CrossI, DEEP, DotAt, Draw, Drawer, ease, fade, Head, Ink, Lens, Lines, Miss, Mo, MuseAt, Piece, PieceP, Pill, Pin, RankRow, Robot, S, Sheet, Show, slap, Slot, STEPS, TagP, TickI, Tx, useBeats, useSub,
} from './kit';

// ------------------------------------------------------------------ word
const SearchBar: React.FC<{children: React.ReactNode; w?: number; bg?: string}> = ({children, w = 860, bg = '#fff'}) => (
  <div style={{width: w, height: 112, background: bg, border: `7px solid ${S.ink}`, borderRadius: 60, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 20, padding: '0 32px'}}><Lens w={62} />{children}</div>
);
export const Word: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const lit = b[1];
  const rev = b[2];
  const W: [string, number, number][] = [['错误码', 0.2, sub(1, 2)], ['TS-999', 1, sub(1, 2) - 16]];
  return (
    <Sheet id="letters" foot={rev >= 0 ? undefined : lit >= 0 ? '加分多少是示意；例子出自 Anthropic 的文章' : '例子出自 Anthropic 的文章；搜到的标题是示意'}>
      <Head f={rev >= 0 ? rev : lit >= 0 ? lit : f} size={84}>{rev >= 0 ? '换个说法，它就容易漏' : lit >= 0 ? '老办法：直接比字面' : '按意思找，也会漏'}</Head>
      {rev < 0 && <Pin x={530} y={546} r={60} anim={slap(f, 4, -0.5, 1.15)}><SearchBar><Mo size={52}><Show g={sub(0, 1)}><span style={{fontFamily: 'inherit'}}>错误码 <span style={{background: S.yellow}}>TS-999</span></span></Show></Mo></SearchBar></Pin>}
      {lit < 0 && <>
        <Slot x={100} y={636} w={860} h={350} r={36} f={f - 6} gone={sub(0, 2)}><Tx size={42} color={S.greyDk} style={{position: 'absolute', left: 36, top: 150}}>按意思找，会找到什么？</Tx></Slot>
        {sub(0, 2) >= 0 && <><CardP x={100} y={636} w={860} h={350} r={36} bg={C.vec} anim={slap(sub(0, 2), 0, 0.4, 1.12)}><B x={32} y={20}><Tx size={36}>向量检索找到的</Tx></B></CardP>
          {['常见错误码大全', '看到错误码怎么办', '错误码是怎么编的'].map((t, i) => <PieceP key={t} x={530} y={742 + i * 82} w={780} h={70} r={18} pad="0 28px" anim={slap(sub(0, 2), 6 + i * 6, [-0.5, 0.4, -0.3][i], 1.2)}><Tx size={38}>{t}</Tx></PieceP>)}</>}
        <Slot x={100} y={1020} w={860} h={196} r={36} f={f - 10} gone={sub(0, 3)}><Tx size={42} color={S.greyDk} style={{position: 'absolute', left: 36, top: 70}}>写着 TS-999 的那篇呢？</Tx></Slot>
        {sub(0, 3) >= 0 && <><PieceP x={530} y={1118} w={860} h={180} r={36} dash pad="0 40px" anim={slap(sub(0, 3), 0, -0.6, 1.15)}><Tx size={36} w={800}>真正要的那篇</Tx><Mo size={52} style={{marginTop: 10}}><span style={{background: S.yellow}}>TS-999</span> 的处理方法</Mo></PieceP><TagP x={844} y={1036} size={46} bg={S.tomato} color="#fff" anim={slap(sub(0, 3), 22, 5)}>漏了</TagP></>}
      </>}
      {lit >= 0 && rev < 0 && <>
        <Slot x={100} y={636} w={860} h={314} r={36} f={lit - 2} gone={sub(1, 2)}><Tx size={42} color={S.greyDk} style={{position: 'absolute', left: 36, top: 130, opacity: sub(1, 1) >= 0 ? 0 : 1}}>哪几个字，对得上？</Tx></Slot>
        {sub(1, 1) >= 0 && sub(1, 2) < 0 && <><Arr x1={488} y1={616} x2={488} y2={722} p={ease(sub(1, 1), 8, 18)} w={12} /><PieceP x={530} y={800} w={780} h={126} r={24} pad="0 36px" anim={slap(sub(1, 1), 0, -0.8)}><Mo size={48}>资料里：<span style={{background: S.yellow}}>TS-999</span> 的处理方法</Mo></PieceP></>}
        {sub(1, 2) >= 0 && <CardP x={100} y={636} w={860} h={314} r={36} bg="#fff" anim={slap(sub(1, 2), 0, 0.4, 1.12)}><B x={32} y={20}><Tx size={38}>对上了，加多少分？</Tx></B>
          {W.map(([t, v, g], i) => <B key={t} x={32} y={88 + i * 104}><div style={{display: 'flex', alignItems: 'center', gap: 20, height: 88}}><div style={{width: 230, textAlign: 'right'}}><Mo size={46}>{t}</Mo><br /><Tx size={30} w={800} color="#5B5470">{i ? '很少见' : '到处都有'}</Tx></div><div style={{width: Math.max(14, 480 * v * ease(g, 2, 18)), height: 58, background: i ? C.word : '#FFE0CF', border: `6px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box'}} /></div></B>)}
        </CardP>}
        <Slot x={100} y={984} w={860} h={236} r={36} f={lit - 6} gone={sub(1, 3)}><Tx size={42} color={S.greyDk} style={{position: 'absolute', left: 36, top: 92}}>谁排第一？</Tx></Slot>
        {sub(1, 3) >= 0 && <CardP x={100} y={984} w={860} h={236} r={36} bg={C.word} anim={slap(sub(1, 3), 0, -0.5, 1.15)}><B x={32} y={24}><Tx size={36}>排到第一的</Tx></B><B x={32} y={96}><Piece w={600} h={104} r={20} pad="0 28px"><Mo size={46}><span style={{background: S.yellow}}>TS-999</span> 的处理方法</Mo></Piece></B><B x={672} y={108}><TickI s={74} p={ease(sub(1, 3), 10, 20)} /></B></CardP>}
        {sub(1, 4) >= 0 && <TagP x={790} y={988} size={60} bg={S.ink} color="#fff" anim={slap(sub(1, 4), 0, 4)}>BM25</TagP>}
      </>}
      {rev >= 0 && <>
        <CardP x={100} y={478} w={860} h={250} r={36} bg="#fff" anim={slap(rev, 0, -0.4, 1.12)}><B x={36} y={26}><Tx size={36} w={800}>问的是</Tx></B><B x={36} y={96}><Tx size={64}>谁是<span style={{background: S.yellow}}>坏人</span>？</Tx></B></CardP>
        <CardP x={100} y={776} w={860} h={250} r={36} bg="#fff" anim={slap(rev, 10, 0.4, 1.12)}><B x={36} y={26}><Tx size={36} w={800}>资料写的是</Tx></B><B x={36} y={96}><Tx size={64}><span style={{background: S.sky}}>反派</span>索伦</Tx></B></CardP>
        <Ink><Draw d="M690 604C860 610 880 880 690 902" p={ease(sub(2, 1), 2, 14)} c={S.tomato} w={12} /></Ink>
        {sub(2, 1) >= 0 && <Pin x={826} y={752} r={60} anim={slap(sub(2, 1), 10, 0)}><div style={{background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 60, padding: 16}}><CrossI s={56} p={ease(sub(2, 1), 12, 24)} /></div></Pin>}
        <Slot x={100} y={1066} w={860} h={160} r={36} f={rev - 8} gone={sub(2, 1)}><Tx size={42} color={S.greyDk} style={{position: 'absolute', left: 36, top: 52}}>对得上几个字？</Tx></Slot>
        {sub(2, 1) >= 0 && <CardP x={100} y={1066} w={860} h={160} r={36} bg={C.word} anim={slap(sub(2, 1), 4, -0.5, 1.15)}><B x={36} y={44}><Tx size={48}>「坏人」两个字，一个都没对上</Tx></B></CardP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ merge
// RRF with k = 60: 乙 1/62+1/61, 丙 1/63+1/62, 甲 1/61, 丁 1/63.
export const Merge: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const res = b[1];
  const m = b[2];
  const LA = ['甲', '乙', '丙'];
  const LB = ['乙', '丙', '丁'];
  const both = (t: string) => t === '乙' || t === '丙';
  const glow = res >= 0 && m < 0;
  return (
    <Sheet id="merge" foot={m >= 0 ? '代码、小说、论文等几类资料的平均；Anthropic，2024 年 9 月' : '甲乙丙丁是示意；合并办法叫 RRF，讲义 PDF 第 49 页'}>
      <Head f={m >= 0 ? m : res >= 0 ? res : sub(0, 2) >= 0 ? sub(0, 2) : f} size={80}>{m >= 0 ? '两种一起找，又少漏一截' : res >= 0 ? '两个榜，合成一个' : sub(0, 2) >= 0 ? '不看分数，只看名次' : '那就两种都用'}</Head>
      {[LA, LB].map((l, k) => (
        <CardP key={k} x={k ? 546 : 100} y={474} w={414} h={336} r={34} bg={k ? C.word : C.vec} anim={slap(f, 4 + k * 8, k ? 0.8 : -0.8, 1.15)}>
          <B x={26} y={18}><Tx size={38}>{k ? '按字面找' : '按意思找'}</Tx></B>
          {l.map((t, i) => <B key={t} x={22} y={78 + i * 82}><RankRow n={i + 1} t={<>资料{t}{sub(0, 1) >= 0 && res < 0 && m < 0 && <span style={{opacity: ease(sub(0, 1), 4, 10), textDecoration: sub(0, 2) >= 0 ? 'line-through' : undefined, color: '#5B5470', marginLeft: 16, fontSize: 32}}>{k ? [12.4, 9.8, 7.1][i] : [0.83, 0.79, 0.75][i]} 分</span>}</>} w={358} hot={glow && ((sub(1, 1) < 0) === both(t))} bg={glow && sub(1, 1) < 0 && both(t) ? S.yellow : glow && sub(1, 1) >= 0 && !both(t) ? S.lemon : '#fff'} /></B>)}
        </CardP>
      ))}
      {m < 0 && <>
        <Slot x={100} y={850} w={860} h={386} r={36} f={f - 10} gone={res}><Tx size={44} color={S.greyDk} style={{position: 'absolute', left: 40, top: 36}}>合成一个榜</Tx>{sub(0, 1) >= 0 && <Tx size={44} style={{position: 'absolute', left: 40, top: 164, opacity: ease(sub(0, 1), 4, 12)}}>{sub(0, 2) >= 0 ? '看名次：第几名，才好比' : '0.83 分和 12.4 分，没法比'}</Tx>}</Slot>
        {res >= 0 && <><CardP x={100} y={850} w={860} h={386} r={36} bg="#fff" anim={slap(res, 0, 0.4, 1.12)}><B x={34} y={22}><Tx size={38}>合起来的榜</Tx></B></CardP>
          {[['乙', '两边都靠前', res - 10], ['丙', '两边都靠前', res - 18], ['甲', '只上了一个榜', sub(1, 1) - 6], ['丁', '只上了一个榜', sub(1, 1) - 14]].map(([t, why, g], i) => (g as number) >= 0 && <React.Fragment key={i}><Pin x={330} y={962 + i * 70} r={18} anim={slap(g as number, 0, i % 2 ? 0.8 : -0.8, 1.3)}><RankRow n={i + 1} t={`资料${t}`} w={380} h={64} bg={i < 2 ? S.yellow : S.lemon} /></Pin><Tx size={36} w={800} style={{position: 'absolute', left: 560, top: 940 + i * 70, opacity: ease(g as number, 4, 10)}}>{why}</Tx></React.Fragment>)}</>}
        <DotAt who="iggy" x={870} y={862} w={118} f={f} anim={slap(f, 14, 5)} />
      </>}
      {m >= 0 && <Miss y={838} n={3} g={sub(2, 1)} anim={slap(m, 0, 0.4, 1.12)} />}
    </Sheet>
  );
};

// ------------------------------------------------------------------ rerank
const LAT: [string, string, number, string, string][] = [['BM25', '从 880 万段里找', 0.062, '0.06 秒', C.word], ['放一起细读', 'BERT-base，给 1000 段打分', 10.7, '10.7 秒', C.rank]];
export const Rerank: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const read = b[1];
  const slow = b[2] - 24 >= 0 ? b[2] - 24 : -1; // the new ranking stays up while "它更准" is said
  const many = b[3];
  const fin = b[4];
  const join = ease(sub(1, 1), 0, 16);
  const lift = ease(sub(3, 1), 4, 26);
  return (
    <Sheet id="podium" foot={fin >= 0 ? '向量模型是 Gemini Text 004；几类资料的平均；Anthropic，2024 年 9 月' : many >= 0 ? '150 和 20，是 Anthropic 那次测试的设置' : slow >= 0 ? '出自 ColBERT 论文（2020）；重排和检索不是同一台机器，看个量级' : '分数、名次和数字都是示意'}>
      <Head f={fin >= 0 ? fin : many >= 0 ? many : slow >= 0 ? slow : read >= 0 ? read : f} size={84}>{fin >= 0 ? '三招叠起来' : many >= 0 ? '先多捞，再细挑' : slow >= 0 ? '更准，可是慢' : read >= 0 ? '问题和资料，放一起读' : '最后再挑一遍：重排'}</Head>
      {read < 0 && <>
        <CardP x={100} y={478} w={860} h={360} r={36} bg="#fff" anim={slap(f, 4, -0.4, 1.12)}><B x={36} y={24}><Tx size={42}>前面：为了快</Tx></B></CardP>
        <Pin x={262} y={694} anim={slap(f, 12, -3)}><Drawer w={210} t="资料块" c={S.mint} /></Pin>
        <Arr x1={392} y1={694} x2={478} y2={694} p={ease(sub(0, 2), 0, 10)} w={10} />
        {sub(0, 2) >= 0 && [0, 1, 2].map((i) => <PieceP key={i} x={706} y={616 + i * 74} w={420} h={62} r={14} pad="0 18px" bg={S.lemon} anim={slap(sub(0, 2), 4 + i * 5, [-0.8, 0.6, -0.4][i])}><Mo size={32}>{['0.12, -0.85, 0.33…', '0.47, 0.08, -0.21…', '-0.36, 0.59, 0.14…'][i]}</Mo></PieceP>)}
        {sub(0, 2) >= 0 && <TagP x={790} y={490} size={40} bg={S.lemon} anim={slap(sub(0, 2), 18, 3)}>早就算好了</TagP>}
        <Slot x={100} y={880} w={860} h={340} r={36} f={f - 8} gone={sub(0, 3)}><Tx size={42} color={S.greyDk} style={{position: 'absolute', left: 36, top: 140}}>可你的问题呢？</Tx></Slot>
        {sub(0, 3) >= 0 && <><CardP x={100} y={880} w={860} h={340} r={36} bg={S.sky} anim={slap(sub(0, 3), 0, 0.4, 1.12)}><B x={36} y={24}><Tx size={42}>你的问题：后来才到</Tx></B></CardP><MuseAt x={250} y={1100} w={180} anim={slap(sub(0, 3), 6, -4)} /><Pin x={640} y={1090} anim={slap(sub(0, 3), 14, 1)}><Bubble size={50} tail="l">我想问的是……</Bubble></Pin></>}
      </>}
      {read >= 0 && slow < 0 && <>
        <CardP x={100} y={478} w={860} h={500} r={36} bg="#fff" anim={slap(read, 0, -0.4, 1.12)}><B x={36} y={24}><Tx size={42}>一次读两样</Tx></B></CardP>
        <PieceP x={530 - 30 * (1 - join)} y={636 - 6 * (1 - join)} w={720} h={110} r={join > 0.9 ? 12 : 24} bg={S.sky} pad="0 30px" anim={slap(read, 6, 0)}><Tx size={42}>问题：周四几点人最少？</Tx></PieceP>
        <PieceP x={530 + 30 * (1 - join)} y={740 + 12 * (1 - join)} w={720} h={110} r={join > 0.9 ? 12 : 24} bg={S.lemon} pad="0 30px" anim={slap(read, 14, 0)}><Tx size={42}>资料：周四早上 9 点，3 人</Tx></PieceP>
        <Pin x={262} y={896} anim={slap(read, 10, -4)}><Robot w={138} f={f} mood="busy" /></Pin>
        <Slot x={440} y={838} w={440} h={112} r={26} f={read - 10} gone={sub(1, 2)}><Tx size={40} color={S.greyDk} style={{position: 'absolute', left: 30, top: 28}}>有多相关？</Tx></Slot>
        {sub(1, 2) >= 0 && <Pin x={660} y={894} r={26} anim={slap(sub(1, 2), 0, -2)}><div style={{background: C.rank, border: `6px solid ${S.ink}`, borderRadius: 26, padding: '10px 34px'}}><Tx size={44}>很相关 </Tx><Mo size={56}>0.92</Mo></div></Pin>}
        <Slot x={100} y={1010} w={860} h={220} r={36} f={read - 8} gone={sub(1, 2)}><Tx size={42} color={S.greyDk} style={{position: 'absolute', left: 36, top: 82}}>然后重新排名</Tx></Slot>
        {sub(1, 2) >= 0 && <CardP x={100} y={1010} w={860} h={220} r={36} bg="#fff" anim={slap(sub(1, 2), 2, 0.4, 1.12)}><B x={36} y={20}><Tx size={36}>重新排名</Tx></B>{[['原来第 7', 1], ['原来第 1', 2]].map(([t, n], i) => <B key={i} x={36 + i * 400} y={92}><RankRow n={n} t={t} w={376} h={90} bg={i ? '#fff' : C.rank} size={42} /></B>)}</CardP>}
      </>}
      {slow >= 0 && many < 0 && <>
        <CardP x={100} y={478} w={860} h={560} r={36} bg="#fff" anim={slap(slow, 0, -0.4, 1.12)}><B x={36} y={24}><Tx size={40}>处理一个问题，要多久</Tx></B>
          {LAT.map(([t, d, v, n, c], i) => { const g = i ? sub(2, 2) : sub(2, 4); const r = i ? 0 : 1; return (
            <B key={t} x={36} y={110 + r * 216}><div style={{opacity: 0.35 + 0.65 * ease(i ? sub(2, 2) : sub(2, 3), 0, 8)}}><div style={{display: 'flex', alignItems: 'baseline', gap: 16}}><Tx size={50}>{t}</Tx><Tx size={36} w={800} color="#5B5470">{d}</Tx></div>
              <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 18}}>{g >= 0 ? <><div style={{width: Math.max(12, 540 * (v / 10.7) * ease(g, 4, i ? 44 : 10)), height: 72, background: c, border: `6px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box'}} /><Mo size={i ? 54 : 72}>{n}</Mo></> : <Mo size={50} color={S.greyDk}>?</Mo>}</div></div></B>); })}
        </CardP>
        <Slot x={100} y={1072} w={860} h={150} r={36} f={slow - 8} gone={sub(2, 3) - 34}><Tx size={42} color={S.greyDk} style={{position: 'absolute', left: 36, top: 48}}>全部资料都这么读，行吗？</Tx></Slot>
        {sub(2, 3) >= 34 && <CardP x={100} y={1072} w={860} h={150} r={36} bg={S.lemon} anim={slap(sub(2, 3), 34, 0.4, 1.12)}><B x={36} y={42}><Tx size={44}>细读这一步，没法用在全部资料上</Tx></B></CardP>}
        <Pin x={880} y={520} anim={slap(slow, 8, 6)}><ClockI w={110} turn={f / 8} /></Pin>
      </>}
      {many >= 0 && fin < 0 && <>
        <CardP x={100} y={478} w={860} h={424} r={36} bg="#fff" anim={slap(many, 0, -0.4, 1.12)}><B x={36} y={22}><Tx size={42}>先捞 <Mo size={50}>150</Mo> 块</Tx></B>
          <B x={36} y={102}><div style={{display: 'grid', gridTemplateColumns: 'repeat(25, 24px)', gap: 7.4}}>{Array.from({length: 150}, (_, i) => { const hot = (i * 7) % 15 < 2; return <div key={i} style={{width: 24, height: 38, borderRadius: 6, border: `4px solid ${S.ink}`, boxSizing: 'border-box', background: hot && lift > 0.2 ? C.rank : '#fff', opacity: ease(many, 6 + i * 0.16, 12 + i * 0.16) * (hot ? 1 : 1 - 0.65 * lift)}} />; })}</div></B>
        </CardP>
        <Arr x1={530} y1={912} x2={530} y2={962} p={ease(sub(3, 1), 0, 10)} w={12} />
        <Slot x={100} y={978} w={860} h={246} r={36} f={many - 8} gone={sub(3, 1)}><Tx size={42} color={S.greyDk} style={{position: 'absolute', left: 36, top: 90}}>再细挑</Tx></Slot>
        {sub(3, 1) >= 0 && <CardP x={100} y={978} w={860} h={246} r={36} bg={C.rank} anim={slap(sub(3, 1), 4, 0.4, 1.12)}><B x={36} y={20}><Tx size={42}>只留最好的 <Mo size={50}>20</Mo> 块</Tx></B><B x={36} y={104}><div style={{display: 'flex', gap: 9}}>{Array.from({length: 20}, (_, i) => <div key={i} style={{width: 30, height: 54, borderRadius: 7, border: `4px solid ${S.ink}`, boxSizing: 'border-box', background: '#fff', opacity: ease(sub(3, 1), 12 + i, 16 + i)}} />)}</div></B><B x={36} y={176}><Show g={sub(3, 2)}><Tx size={36}>先筛简历，再面试</Tx></Show></B></CardP>}
        {sub(3, 2) >= 0 && <DotAt who="alfred" x={880} y={984} w={130} f={f} anim={slap(sub(3, 2), 0, 5)} />}
      </>}
      {fin >= 0 && <>
        <CardP x={100} y={478} w={860} h={210} r={36} bg="#fff" anim={slap(fin, 0, -0.4, 1.12)} />
        {STEPS.slice(1).map((s, i) => <Pin key={s.t} x={252 + i * 278} y={582} r={24} anim={slap(sub(4, 1), i * 8, [-2, 1.5, -1.5][i])}><div style={{background: s.c, border: `6px solid ${S.ink}`, borderRadius: 24, width: 256, height: 120, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={40}>{['补来历', '两种一起找', '重排'][i]}</Tx></div></Pin>)}
        {sub(4, 1) < 0 && <Tx size={42} color={S.greyDk} style={{position: 'absolute', left: 140, top: 556}}>还是那个数：漏掉的比例</Tx>}
        <Miss y={724} n={4} g={sub(4, 2)} anim={slap(fin, 6, 0.4, 1.12)} />
        <TagP x={740} y={1196} size={56} bg={S.yellow} anim={slap(sub(4, 3), 0, -2)}>少了三分之二</TagP>
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ tree
const LEAF = Array.from({length: 8}, (_, i) => 156 + i * 107);
const HIT = [4, 5]; // the leaves a detail question lands on
const MID = [210, 423, 637, 850];
const UP = [316, 744];
export const Tree: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const t = b[1];
  const use = b[2];
  const big = sub(2, 1);
  const lowOn = use >= 0 && big < 0;
  const lp = ease(sub(1, 1), 2, 18);
  return (
    <Sheet id="leaf" foot={t >= 0 ? '这个办法叫 RAPTOR，讲义 PDF 第 32 页；树是示意' : '例子出自讲义 PDF 第 33 页'}>
      <Head f={use >= 0 ? use : t >= 0 ? t : f} size={82} dark>{use >= 0 ? '细节找下面，大意找上面' : t >= 0 ? '提前搭一棵摘要树' : '单看哪一块，都答不了'}</Head>
      {t < 0 && <><MuseAt x={196} y={640} w={180} anim={slap(sub(0, 1), 0, -3)} /><Pin x={636} y={620} anim={slap(sub(0, 1), 4, 1)}><Bubble size={52} tail="l" w={630}>《灰姑娘》这个故事，<Show g={sub(0, 2)}>到底想讲什么？</Show></Bubble></Pin>
        <Slot x={100} y={800} w={860} h={180} r={36} f={f - 4} gone={-1} dark><Tx size={42} color="#B9B2D0" style={{position: 'absolute', left: 36, top: 58}}>{sub(0, 2) >= 0 ? '答案散在整篇里，不在哪一块' : '哪一块能答？'}</Tx></Slot></>}
      {t >= 0 && use < 0 && <>{MID.map((x, i) => <Slot key={i} x={x - 93} y={816} w={186} h={100} r={18} f={t - 4 - i * 3} gone={sub(1, 2) - i * 4} dark />)}{UP.map((x, i) => <Slot key={i} x={x - 140} y={636} w={280} h={92} r={18} f={t - 12 - i * 3} gone={sub(1, 3) - 10 - i * 6} dark />)}<Slot x={330} y={478} w={400} h={92} r={18} f={t - 20} gone={sub(1, 4) - 8} dark /></>}
      {t >= 0 && <Ink>
        {LEAF.map((x, i) => <Draw key={i} d={`M${x} 1050L${MID[i >> 1]} 916`} p={lp} c="#fff" w={7} edge="#0F3D3A" />)}
        {MID.map((x, i) => <Draw key={i} d={`M${x} 816L${UP[i >> 1]} 726`} p={ease(sub(1, 3), 2, 14)} c="#fff" w={7} edge="#0F3D3A" />)}
        {UP.map((x, i) => <Draw key={i} d={`M${x} 640L530 560`} p={ease(sub(1, 4), 0, 12)} c="#fff" w={7} edge="#0F3D3A" />)}
      </Ink>}
      {LEAF.map((x, i) => <PieceP key={i} x={x} y={1120 + (t < 0 ? bob(f, 4, 56, i * 9) : 0)} w={98} h={136} r={16} pad="0 14px" bg={lowOn && HIT.includes(i) ? S.yellow : '#fff'} anim={fade(slap(f, 6 + i * 3, t < 0 ? (i % 2 ? 3 : -3) : 0), big >= 0 || (lowOn && !HIT.includes(i)) ? 0.45 : 1)}><Lines n={4} w={58} h={9} gap={12} seed={i} c={lowOn && HIT.includes(i) ? S.ink : undefined} /></PieceP>)}
      <Pin x={176} y={1220} r={18} anim={slap(f, 20, -2)}><Pill bg="#fff" size={34}>原文</Pill></Pin>
      {t >= 0 && <>
        {MID.map((x, i) => <PieceP key={i} x={x} y={866} w={186} h={100} r={18} bg={big >= 0 ? S.yellow : S.mint} anim={fade(slap(sub(1, 2), i * 4, i % 2 ? 1.5 : -1.5), lowOn ? 0.45 : 1)}><Tx size={38} style={{textAlign: 'center'}}>摘要</Tx></PieceP>)}
        {UP.map((x, i) => <PieceP key={i} x={x} y={682} w={280} h={92} r={18} bg={big >= 0 ? S.yellow : S.sky} anim={fade(slap(sub(1, 3), 10 + i * 6, i ? 1 : -1), lowOn ? 0.45 : 1)}><Tx size={38} style={{textAlign: 'center'}}>摘要的摘要</Tx></PieceP>)}
        <PieceP x={530} y={524} w={400} h={92} r={18} bg={big >= 0 ? S.yellow : S.lilac} anim={fade(slap(sub(1, 4), 8, 0), lowOn ? 0.45 : 1)}><Tx size={42} style={{textAlign: 'center'}}>整篇的大意</Tx></PieceP>
        {lowOn && <TagP x={760} y={1218} size={40} bg={S.yellow} anim={slap(use, 6, -1)}>问细节 → 找到原文</TagP>}
        {big >= 0 && <TagP x={850} y={524} size={46} bg={S.yellow} anim={slap(big, 4, 3)}>问大意</TagP>}
      </>}
    </Sheet>
  );
};
void Drawer; void DEEP;
