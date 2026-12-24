// chunk 切块 · origin 补来历 · vector 按意思找
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, bob, Bubble, C, CardP, ClawdAt, clamp01, DEEP, DocI, DotAt, Draw, ease, FlagI, Head, Ink, lerp, Lines, Miss, Mo, MuseAt, Piece, PieceP, Pill, Pin, S, Scissors, Sheet, Show, slap, Slot, TagP, TickI, Tx, useBeats, useSub,
} from './kit';

// ------------------------------------------------------------------ chunk
export const Chunk: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const ex = b[1];
  const cut = b[2] >= 0 ? ease(sub(2, 0), 20, 34) : 0;
  const fix = b[3];
  const gap = 54 * cut;
  return (
    <Sheet id="scissors" foot={fix >= 0 ? '讲义给的参考：一块 100–500 token，重叠 10–20%' : ex >= 0 ? '例子出自讲义 PDF 第 25 页，译成中文' : undefined}>
      <Head f={fix >= 0 ? fix : b[2] >= 0 ? b[2] : ex >= 0 ? ex : f} size={84}>{fix >= 0 ? '两个办法' : b[2] >= 0 ? '硬切，就切断了' : ex >= 0 ? '拿一段作业要求试试' : '一块切多大？'}</Head>
      {ex < 0 && <>
        <Slot x={100} y={478} w={860} h={322} r={36} f={f - 2} gone={sub(0, 1)}><Tx size={46} color={S.greyDk} style={{position: 'absolute', left: 36, top: 26}}>切小一点？</Tx></Slot>
        {sub(0, 1) >= 0 && <><CardP x={100} y={478} w={860} h={322} r={36} bg="#fff" anim={slap(sub(0, 1), 0, -0.5, 1.15)}><B x={36} y={26}><Tx size={46}>太小：没头没尾</Tx></B></CardP>
          {['……截止，不能', '迟交。最后的', '报告在第十周'].map((t, i) => <PieceP key={t} x={256 + i * 274} y={690} w={256} h={92} r={18} pad="0 12px" bg={S.lemon} anim={slap(sub(0, 1), 8 + i * 6, [-3, 2, -2][i])}><Tx size={33}>{t}</Tx></PieceP>)}</>}
        <Slot x={100} y={830} w={860} h={400} r={36} f={f - 6} gone={sub(0, 2)}><Tx size={46} color={S.greyDk} style={{position: 'absolute', left: 36, top: 26}}>切大一点？</Tx></Slot>
        {sub(0, 2) >= 0 && <><CardP x={100} y={830} w={860} h={400} r={36} bg="#fff" anim={slap(sub(0, 2), 0, 0.5, 1.15)}><B x={36} y={26}><Tx size={46}>太大：几件事混在一起</Tx></B></CardP>
          <PieceP x={396} y={1070} w={520} h={260} r={24} pad="0 26px" bg={S.lemon} anim={slap(sub(0, 2), 8, -1)}>{[['评分办法', S.sky], ['报告截止', S.peach], ['答疑时间', S.mint]].map(([t, c], i) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: i ? 14 : 0}}><Pill bg={c} size={34}>{t}</Pill><Lines n={2} w={250} seed={i} /></div>)}</PieceP>
          <Pin x={810} y={1070} anim={slap(sub(0, 3), 0, 4)}><Bubble size={42} tail="l" w={250}>搜哪件，都搜不准</Bubble></Pin></>}
        <DotAt who="todd" x={876} y={560} w={120} f={f} anim={slap(f, 8, 5)} />
      </>}
      {ex >= 0 && fix < 0 && <>
        <Pin x={530} y={640 - gap} r={26} anim={slap(ex, 0, 0, 1.15)}><div style={{width: 860, height: 210, background: '#fff', border: `6px solid ${S.ink}`, borderBottom: cut > 0.3 ? `6px solid ${S.ink}` : 'none', borderRadius: cut > 0.3 ? 26 : '26px 26px 0 0', boxSizing: 'border-box', padding: '30px 38px'}}>
          <Tx size={52} style={{display: 'block'}}><Show g={sub(1, 1)}>中期报告</Show></Tx><Tx size={56} style={{display: 'block', marginTop: 20}}><Show g={sub(1, 1) - 20}><span style={{background: S.yellow}}>第六周周四</span></Show></Tx></div></Pin>
        <Pin x={530} y={850 + gap} r={26} anim={slap(ex, 0, 0, 1.15)}><div style={{width: 860, height: 210, background: '#fff', border: `6px solid ${S.ink}`, borderTop: cut > 0.3 ? `6px solid ${S.ink}` : 'none', borderRadius: cut > 0.3 ? 26 : '0 0 26px 26px', boxSizing: 'border-box', padding: '26px 38px'}}>
          <Tx size={56} style={{display: 'block'}}><Show g={sub(1, 2)}><span style={{background: S.sky}}>晚上 11 点 59 分</span>截止</Show></Tx><Tx size={52} style={{display: 'block', marginTop: 20}}><Show g={sub(1, 2) - 34}>不能迟交</Show></Tx></div></Pin>
        {b[2] >= 0 && <><div style={{position: 'absolute', left: 90, top: 741, width: 880 * ease(sub(2, 0), 4, 26), borderTop: `8px dashed ${S.tomato}`}} /><Pin x={lerp(110, 950, ease(sub(2, 0), 4, 26))} y={745} anim={slap(sub(2, 0), 0, 0)}><Scissors w={110} /></Pin></>}
        <Slot x={100} y={1060} w={860} h={150} r={34} f={ex - 10} gone={sub(2, 1)}><Tx size={42} color={S.greyDk} style={{position: 'absolute', left: 36, top: 46}}>{b[2] >= 0 ? '咔嚓' : '几号、几点交？'}</Tx></Slot>
        {sub(2, 1) >= 0 && <><TagP x={304} y={1136} size={46} bg={S.yellow} anim={slap(sub(2, 1), 0, -2)}>上一块只有日期</TagP><TagP x={758} y={1136} size={46} bg={S.sky} anim={slap(sub(2, 1), 28, 2)}>下一块只有时间</TagP></>}
      </>}
      {fix >= 0 && <>
        <CardP x={100} y={478} w={860} h={400} r={36} bg="#fff" anim={slap(fix, 0, -0.5, 1.15)}><B x={36} y={24}><Tx size={46}>相邻两块，重叠一点</Tx></B></CardP>
        <PieceP x={496} y={646} w={730} h={104} r={20} bg={S.lemon} anim={slap(fix, 8, -1)}><Tx size={36}>中期报告，<span style={{background: sub(3, 1) >= 0 ? S.mint : 'transparent'}}>第六周周四，晚上 11 点 59 分</span></Tx></PieceP>
        <PieceP x={574} y={786} w={700} h={104} r={20} bg={S.sky} anim={slap(fix, 20, 1)}><Tx size={36}><span style={{background: sub(3, 1) >= 0 ? S.mint : 'transparent'}}>第六周周四，晚上 11 点 59 分</span>截止……</Tx></PieceP>
        {sub(3, 2) >= 0 && <Pin x={890} y={536} anim={slap(sub(3, 2), 0, 5)}><div style={{background: C.hit, border: `6px solid ${S.ink}`, borderRadius: 60, padding: 14}}><TickI s={56} p={ease(sub(3, 2), 2, 12)} /></div></Pin>}
        <Slot x={100} y={908} w={860} h={330} r={36} f={fix - 6} gone={sub(3, 3)}><Tx size={46} color={S.greyDk} style={{position: 'absolute', left: 36, top: 24}}>或者……</Tx></Slot>
        {sub(3, 3) >= 0 && <><CardP x={100} y={908} w={860} h={330} r={36} bg="#fff" anim={slap(sub(3, 3), 0, 0.5, 1.15)}><B x={36} y={24}><Tx size={46}>按标题和段落切</Tx></B></CardP>
          {['评分', '中期报告', '答疑'].map((t, i) => <PieceP key={t} x={246 + i * 284} y={1118} w={256} h={170} r={20} bg={i === 1 ? C.hit : '#fff'} anim={slap(sub(3, 3), 8 + i * 5, [-2, 1, 2][i])}><Tx size={40} style={{marginBottom: 14}}>{t}</Tx><Lines n={2} w={196} seed={i} c={i === 1 ? S.ink : undefined} /></PieceP>)}</>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ origin
const NEED = [1, 4, 7, 12, 18]; // which of the twenty kept boxes were wanted
export const Origin: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const t = b[2];
  const g57 = b[3];
  const g37 = sub(3, 1);
  return (
    <Sheet id="tag" foot={t >= 0 ? '代码、小说、论文等几类资料的平均；Anthropic，2024 年 9 月' : b[1] >= 0 ? '例子出自 Anthropic 的文章，译成中文；ACME 是举例用的名字' : undefined}>
      <Head f={t >= 0 ? t : b[1] >= 0 ? b[1] : f} size={84}>{t >= 0 ? '补了来历，少漏多少？' : b[1] >= 0 ? '给每块补一句来历' : '单看一块，看不懂'}</Head>
      {t < 0 && <>
        <Slot x={100} y={486} w={860} h={300} r={36} f={f - 2} gone={b[1]}>{b[1] < 0 && <Tx size={42} color={S.greyDk} style={{position: 'absolute', left: 36, top: 24}}>切下来的一块</Tx>}</Slot>
        {b[1] >= 0 && <><Pin x={296} y={628} anim={slap(sub(1, 1), 0, -4)}><DocI w={200} n={5} /></Pin><ClawdAt x={620} y={640} s={230} anim={slap(sub(1, 1), 6, 3)} pose={{eyes: f % 50 < 25 ? 'left' : 'open'}} />
          <Arr x1={410} y1={640} x2={490} y2={640} p={ease(sub(1, 1), 12, 22)} w={10} />{sub(1, 1) >= 0 && <TagP x={840} y={520} size={40} bg={S.lemon} anim={slap(sub(1, 1), 16, 4)}>看着全文</TagP>}</>}
        {(b[1] < 0 ? sub(0, 1) : 0) >= 0 && <PieceP x={530} y={b[1] >= 0 ? 1092 : 650} w={820} h={b[1] >= 0 ? 150 : 170} r={26} bg="#fff" pad="0 40px" anim={b[1] >= 0 ? undefined : slap(sub(0, 1), 0, -1.5)}>{sub(0, 1) >= 0 ? <Tx size={48}>公司收入比上一季度增长 3%</Tx> : <Lines n={2} w={700} h={16} gap={22} />}</PieceP>}
        {b[1] < 0 && <>
          <MuseAt x={212} y={900} w={190} anim={slap(sub(0, 1), 8, -3)} />
          <Pin x={580} y={890} anim={slap(sub(0, 1), 10, 1)}><Bubble size={52} tail="l">这是在说谁？</Bubble></Pin>
          {sub(0, 3) >= 0 && <><TagP x={330} y={1110} size={52} bg={S.peach} anim={slap(sub(0, 3), 24, -3)}>哪家公司？</TagP><TagP x={726} y={1110} size={52} bg={S.sky} anim={slap(sub(0, 3), 34, 3)}>哪个季度？</TagP></>}
        </>}
        {b[1] >= 0 && <>
          <Slot x={120} y={808} w={820} h={190} r={26} f={b[1]} gone={sub(1, 2)}><Tx size={42} color={S.greyDk} style={{position: 'absolute', left: 36, top: 64}}>哪家公司？哪个季度？</Tx></Slot>
          {sub(1, 2) >= 0 && <PieceP x={530} y={903} w={820} h={190} r={26} bg={C.hit} pad="0 40px" anim={slap(sub(1, 2), 0, -0.8, 1.25)}><Tx size={36} w={800} style={{marginBottom: 12}}>补上的来历</Tx><Tx size={42}><Show g={sub(1, 3)}>ACME 公司，2023 年第二季度财报</Show></Tx></PieceP>}
          <TagP x={530} y={1206} size={40} bg={S.lemon} anim={slap(sub(1, 3), 20, -1)}>两截粘在一起，再存进去</TagP>
        </>}
      </>}
      {t >= 0 && <>
        <CardP x={100} y={478} w={860} h={316} r={34} bg="#fff" anim={slap(t, 0, -0.5, 1.15)}><B x={30} y={18}><Tx size={36}>搜一次，留 20 块</Tx></B>
          <B x={30} y={82}><div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 50px)', gap: 12}}>{Array.from({length: 20}, (_, i) => <div key={i} style={{width: 50, height: 62, borderRadius: 10, boxSizing: 'border-box', border: `5px solid ${S.ink}`, background: NEED.includes(i) ? (sub(2, 2) >= 0 ? S.green : '#fff') : '#fff', opacity: ease(sub(2, 1), i, i + 5), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{NEED.includes(i) && <TickI s={28} c={S.ink} p={ease(sub(2, 2), 0, 10)} />}</div>)}</div></B>
          <B x={30} y={246}><Show g={sub(2, 2)}><Tx size={32} w={800}>打勾的，是该找到的</Tx></Show></B>
        </CardP>
        {sub(2, 2) >= 0 && <><PieceP x={832} y={620} w={96} h={112} r={16} bg={S.tomato} anim={slap(sub(2, 2), 18, 8)} pad="0 14px"><Lines n={3} w={56} h={9} gap={11} c="#fff" /></PieceP><Pin x={806} y={730} r={20} anim={slap(sub(2, 2), 24, -2)}><Pill bg="#fff" size={34}>没留下：漏了</Pill></Pin></>}
        <Miss y={820} n={g37 >= 0 ? 2 : 1} g={g37 >= 0 ? g37 : g57} anim={slap(t, 10, 0.4, 1.12)} />
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ vector
// Deterministic scatter inside the map card (card-local coordinates, 860×600).
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const DOTS = Array.from({length: 74}, (_, i) => [40 + rnd(i) * 770, 40 + rnd(i + 200) * 510] as const).filter(([x, y]) => Math.hypot(x - 590, y - 360) > 134);
const NEAR: [number, number][] = [[556, 328], [642, 346], [584, 420]];
const Q: [number, number] = [596, 366];
const HOPS: [number, number][] = [[84, 92], [286, 214], [470, 268]];
const FINE: [number, number][] = [[470, 268], [522, 300], [556, 328], [584, 420]];
const path = (p: [number, number][], ox: number, oy: number) => 'M' + p.map(([x, y]) => `${x + ox} ${y + oy}`).join('L');
export const Vector: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const OX = 100;
  const OY = 640;
  const on = sub(0, 3);
  const q = b[1];
  const ex = b[2];
  const fast = b[3];
  const many = fast >= 0;
  const miss = b[4];
  const scan = many ? Math.floor(Math.max(0, fast) / 3) : -1;
  const roads = sub(3, 2);
  const lit = (i: number) => many && sub(3, 1) < 0 && i % DOTS.length === scan % DOTS.length;
  return (
    <Sheet id="map" foot={ex >= 0 && !many ? '例子出自 DPR 论文（2020）；点的位置是示意' : many ? '这类办法叫近似最近邻搜索；这里画的是 HNSW，路线是示意' : '点的位置是示意'}>
      <Head f={miss >= 0 ? miss : many ? fast : ex >= 0 ? ex : q >= 0 ? q : sub(0, 1) >= 0 ? sub(0, 1) : f} size={82}>{miss >= 0 ? '偶尔漏一点，换来快' : many ? '几百万块，怎么找得快' : ex >= 0 ? '字不一样，也能找到' : q >= 0 ? '离问题最近的，拿出来' : sub(0, 1) >= 0 ? '向量检索：按意思找' : '备好了，怎么找？'}</Head>
      <CardP x={100} y={474} w={860} h={140} r={30} bg={ex >= 0 && !many ? S.lemon : '#fff'} anim={slap(f, 4, 0.4, 1.12)}>
        {q < 0 && <><B x={24} y={30}><Piece w={190} h={68} r={14} pad="0 20px"><Lines n={2} w={136} h={10} gap={12} /></Piece></B><B x={236} y={34}><Show g={sub(0, 2)}><Mo size={52}>→</Mo></Show></B><B x={310} y={36}><Show g={sub(0, 2) - 6}><Mo size={46}>0.12, -0.85, 0.33…</Mo></Show></B></>}
        {q >= 0 && ex < 0 && <B x={30} y={36}><Tx size={46}>问题，也标成一个点</Tx></B>}
        {ex >= 0 && !many && <B x={30} y={36}><Tx size={46}>{sub(2, 2) >= 0 ? <>「坏人」和「反派」，意思挨着</> : <>问：《指环王》里的坏人是谁？</>}</Tx></B>}
        {many && miss < 0 && <B x={30} y={36}><Tx size={46}>{roads >= 0 ? (sub(3, 3) >= 0 ? '到附近，再走小路细找' : '先走大路，几步就到附近') : sub(3, 1) >= 0 ? '像开车找地方' : '挨个比，太慢'}</Tx></B>}
        {miss >= 0 && <B x={30} y={36}><Tx size={46}>不用每个点都比一遍</Tx></B>}
      </CardP>
      <CardP x={OX} y={OY} w={860} h={600} r={36} bg="#F2FFFB" anim={slap(f, 8, -0.3, 1.1)}>
        <svg width={848} height={588} style={{position: 'absolute', left: 0, top: 0}} fill="none" stroke="#CDEBE4" strokeWidth={5}><path d="M0 150Q220 90 420 170T860 130M0 430Q260 380 460 470T860 420M250 0Q210 220 290 590M650 0Q700 240 640 590" /></svg>
        {on < 0 && <Tx size={42} color={S.greyDk} style={{position: 'absolute', left: 250, top: 262, opacity: ease(f, 14, 22)}}>每一块，落在哪儿？</Tx>}
        {DOTS.map(([x, y], i) => (i % 3 === 0 || many) && <div key={i} style={{position: 'absolute', left: x - 11, top: y - 11, width: 22, height: 22, borderRadius: 22, background: lit(i) ? S.tomato : '#fff', border: `5px solid ${S.ink}`, boxSizing: 'border-box', opacity: many ? (i % 3 === 0 ? 1 : ease(fast, 0, 10)) * (roads >= 0 ? 0.45 : 1) : ease(on, i % 12, 6 + (i % 12)) * (q >= 0 ? 0.4 : 1), transform: `scale(${lit(i) ? 1.7 : 1})`}} />)}
        {NEAR.map(([x, y], i) => <div key={i} style={{position: 'absolute', left: x - (miss >= 0 && i === 1 ? 22 : 15), top: y - (miss >= 0 && i === 1 ? 22 : 15), width: miss >= 0 && i === 1 ? 44 : 30, height: miss >= 0 && i === 1 ? 44 : 30, borderRadius: 44, background: miss >= 0 && i === 1 ? '#fff' : C.vec, border: `6px ${miss >= 0 && i === 1 ? 'dashed' : 'solid'} ${miss >= 0 && i === 1 ? S.tomato : S.ink}`, boxSizing: 'border-box', opacity: ease(on, 4 + i * 4, 10 + i * 4)}} />)}
      </CardP>
      {on >= 0 && !many && <Ink><circle cx={OX + Q[0]} cy={OY + Q[1] + 4} r={112 * ease(q >= 0 ? sub(1, 1) + 1 : sub(0, 4), 0, 14)} stroke={S.tomato} strokeWidth={8} strokeDasharray="22 16" strokeDashoffset={-f} opacity={sub(0, 4) >= 0 && (q < 0 || sub(1, 1) >= 0) ? 1 : 0} /></Ink>}
      {q < 0 && sub(0, 4) >= 0 && <TagP x={360} y={960} size={42} bg={C.vec} anim={slap(sub(0, 4), 6, -3)}>意思近，挨得近</TagP>}
      {q >= 0 && !many && <Pin x={OX + Q[0] + 18} y={OY + Q[1] - 34 - 60 * (1 - ease(q, 6, 16))} anim={slap(q, 4, 0)}><FlagI w={62} /></Pin>}
      {q >= 0 && ex < 0 && <><MuseAt x={216} y={1110} w={180} anim={slap(q, 0, -4)} /><TagP x={330} y={870} size={42} bg="#fff" anim={slap(q, 14, -2)}>我的问题在这儿 →</TagP>{sub(1, 1) >= 0 && <TagP x={730} y={1180} size={42} bg={C.vec} anim={slap(sub(1, 1), 4, 2)}>最近的三块</TagP>}</>}
      {ex >= 0 && !many && <><TagP x={770} y={890} size={46} bg={S.tomato} color="#fff" anim={slap(ex, 6, 3)}>坏人是谁？</TagP>
        {sub(2, 1) >= 0 && <><TagP x={450} y={1142} size={46} bg={C.vec} anim={slap(sub(2, 1), 0, -2)}>资料：反派索伦</TagP><Ink><Draw d={`M560 1108L${OX + 580} ${OY + 432}`} p={ease(sub(2, 1), 4, 14)} w={8} /></Ink></>}
        {sub(2, 3) >= 0 && <Pin x={820} y={1130} anim={slap(sub(2, 3), 0, 5)}><div style={{background: C.hit, border: `6px solid ${S.ink}`, borderRadius: 60, padding: 14}}><TickI s={60} p={ease(sub(2, 3), 2, 12)} /></div></Pin>}</>}
      {roads >= 0 && <>
        <Ink><Draw d={path(HOPS, OX, OY)} p={ease(roads, 2, 34)} c={S.tomato} w={18} /><Draw d={path(FINE, OX, OY)} p={ease(sub(3, 3), 2, 26)} c={S.blue} w={9} /></Ink>
        <TagP x={330} y={1010} size={40} bg={S.tomato} color="#fff" anim={slap(roads, 10, -3)}>大路：一步跳很远</TagP>
        {sub(3, 3) >= 0 && <TagP x={760} y={1150} size={40} bg={S.sky} anim={slap(sub(3, 3), 6, 3)}>小路：一步步靠近</TagP>}
      </>}
      {many && <Pin x={OX + Q[0] + 18} y={OY + Q[1] - 34} ><FlagI w={62} /></Pin>}
      {miss >= 0 && <TagP x={832} y={1060} size={40} bg="#fff" anim={slap(miss, 8, 4)}>这块漏了</TagP>}
      {roads < 0 && many && sub(3, 1) >= 0 && <DotAt who="felipe" x={OX + 100} y={OY + 120 + bob(f, 6, 24)} w={130} f={f} anim={slap(sub(3, 1), 0, -5)} />}
    </Sheet>
  );
};
void clamp01; void DEEP;
