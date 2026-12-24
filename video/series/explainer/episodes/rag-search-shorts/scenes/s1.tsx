// hook 先查再答 · why 换资料就行 · map 流程和那个数
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, bob, Bubble, C, CardP, ClawdAt, clamp01, CrossI, DEEP, DocI, DotAt, Drawer, ease, fade, Head, Hundred, Lens, Mo, MuseAt, Piece, PieceP, Pill, PillP, Pin, Robot, S, Scissors, Sheet, Show, slap, Slot, TagP, TickI, Tx, useBeats, useSub,
} from './kit';

// ------------------------------------------------------------------ hook
const Queue: React.FC<{n: number; g: number; c: string}> = ({n, g, c}) => (
  <div style={{display: 'flex', gap: 7}}>{Array.from({length: n}, (_, i) => <svg key={i} width={27} height={44} viewBox="0 0 27 44" style={{opacity: ease(g, i * 2, 4 + i * 2)}}><circle cx="13.5" cy="10" r="8" fill={c} stroke={S.ink} strokeWidth="4" /><path d="M4 42V31Q4 22 13.5 22Q23 22 23 31V42Z" fill={c} stroke={S.ink} strokeWidth="4" strokeLinejoin="round" /></svg>)}</div>
);
const HEAP: [number, number, number, string][] = [[210, 640, -12, '#fff'], [372, 580, 6, '#fff'], [540, 580, -3, C.hit], [708, 584, 8, '#fff'], [872, 640, 14, '#fff'], [276, 800, 9, '#fff'], [806, 804, -9, C.hit]];
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const pick = ease(sub(0, 2), 4, 18);
  const q = b[1];
  const rag = b[4];
  return (
    <Sheet id="chat" foot={rag >= 0 ? '例子出自 CS329Z 第 3 讲讲义 PDF 第 10 页，译成中文' : '卡通角色只负责演示'}>
      <Head f={rag >= 0 ? rag : q >= 0 ? q : sub(0, 2) >= 0 ? sub(0, 2) : f} size={84}>{rag >= 0 ? '先查资料，再回答' : q >= 0 ? '哪个时间人最少？' : sub(0, 2) >= 0 ? '只找出有用的几段' : '资料一大堆'}</Head>
      {q < 0 && <>
        {HEAP.map(([x, y, r, c], i) => <Pin key={i} x={x} y={y + bob(f, 4, 60, i * 9) - (c === '#fff' ? 0 : 22 * pick)} anim={fade(slap(f, 3 + i * 3, r), c === '#fff' ? 1 - 0.62 * pick : 1)}><DocI w={150} c={pick > 0.4 ? c : '#fff'} /></Pin>)}
        <ClawdAt x={540} y={1010} s={300} anim={slap(f, 4, -2)} pose={{eyes: pick > 0.3 ? 'open' : 'closed'}} />
        {sub(0, 1) >= 0 && sub(0, 2) < 0 && <TagP x={540} y={1200} size={46} bg={S.peach} anim={slap(sub(0, 1), 4, -2)}>全塞进来，看不过来</TagP>}
        {sub(0, 2) >= 0 && <><Pin x={690 - 100 * pick} y={690} anim={slap(sub(0, 2), 0, -10)}><Lens w={150} /></Pin><TagP x={540} y={1200} size={46} bg={C.hit} anim={slap(sub(0, 2), 10, -2)}>怎么找？</TagP></>}
      </>}
      {q >= 0 && <>
        <MuseAt x={186} y={588} w={168} anim={slap(q, 0, -3)} />
        <Pin x={624} y={566} anim={slap(sub(1, 1), 0, 1)}><Bubble size={46} tail="l" w={640}>想找老师答疑，<br /><Show g={sub(1, 2)}>这周哪个时间人最少？</Show></Bubble></Pin>
        <Slot x={100} y={700} w={860} h={196} r={34} f={q - 8} gone={rag >= 0 ? 0 : b[2]}><Tx size={40} color={S.greyDk} style={{position: 'absolute', left: 36, top: 66}}>只靠模型自己？</Tx></Slot>
        {b[2] >= 0 && rag < 0 && <CardP x={100} y={700} w={860} h={196} r={34} bg="#fff" anim={slap(b[2], 0, -0.6, 1.2)}>
          <B x={236} y={24}><Pill bg={S.grey} size={34}>只靠自己</Pill></B>
          <B x={236} y={98}><Show g={sub(2, 1)}><Tx size={46}>周三下午吧，周中一般人少</Tx></Show></B>
        </CardP>}
        {b[2] >= 0 && rag < 0 && <><ClawdAt x={214} y={800} s={150} anim={slap(b[2], 6, -4)} pose={{eyes: f % 80 < 40 ? 'right' : 'left'}} /><TagP x={840} y={712} size={44} bg={S.tomato} color="#fff" anim={slap(sub(2, 1), 20, 5)}>猜的</TagP></>}
        {rag >= 0 && <CardP x={100} y={700} w={860} h={196} r={34} bg={C.model} anim={slap(rag, 0, -0.8, 1.25)}>
          <B x={40} y={36}><Show g={sub(4, 1)}><Mo size={104}>RAG</Mo></Show></B><B x={262} y={26}><Tx size={48}>先查资料，再回答</Tx></B><B x={262} y={104}><Tx size={36} w={800}>查到的内容，就是它的依据</Tx></B>
        </CardP>}
        <Slot x={100} y={920} w={860} h={316} r={34} f={q - 14} gone={b[3]}><Tx size={40} color={S.greyDk} style={{position: 'absolute', left: 36, top: 126}}>先翻一下资料呢？</Tx></Slot>
        {b[3] >= 0 && <CardP x={100} y={920} w={860} h={316} r={34} bg={S.lemon} anim={slap(b[3], 0, 0.5, 1.2)}>
          <B x={30} y={22}><Tx size={40}>排队记录，近三周</Tx></B>
          {[['周二下午 4 点', 14, sub(3, 1)], ['周四早上 9 点', 3, sub(3, 2)]].map(([t, n, g], i) => (
            <B key={i} x={30} y={92 + i * 74}><div style={{display: 'flex', alignItems: 'center', height: 62}}><Tx size={36} style={{width: 256, display: 'inline-block'}}>{t}</Tx>{(g as number) >= 0 && <><Queue n={n as number} g={g as number} c={i ? S.mint : S.tomato} /><Mo size={44} style={{marginLeft: 14}}>{n}</Mo></>}</div></B>
          ))}
          <B x={30} y={240}><Show g={sub(3, 3)}><Tx size={42} color={DEEP}>→ 周四早上，前面大约 3 个人</Tx></Show></B>
        </CardP>}
        {b[3] >= 0 && <ClawdAt x={850} y={1172} s={136} anim={slap(sub(3, 2), 4, 4)} wave={sub(3, 3) >= 0 ? 9 : undefined} />}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ why
const RUN: [string, string, number, 0 | 1][] = [['2016', '2016', 70, 1], ['2018', '2018', 68, 1], ['2018', '2016', 12, 0], ['2016', '2018', 4, 0]];
export const Why: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const ex = b[1];
  const cite = b[4];
  const g = [sub(1, 3), sub(2, 2), sub(3, 3), sub(3, 3) - 8];
  const y18 = b[2] >= 0;
  const year = 2016 + Math.min(4, Math.max(0, Math.floor((sub(0, 1) - 4) / 14)));
  return (
    <Sheet id="globe" foot={cite >= 0 ? '例子接着用刚才的排队记录' : ex >= 0 ? '82 个职位，两年里都换过人；数字出自 RAG 论文（Lewis 等，2020）' : undefined}>
      <Head f={cite >= 0 ? cite : b[3] >= 0 ? b[3] : b[2] >= 0 ? b[2] : ex >= 0 ? ex : f} size={82}>{cite >= 0 ? '答案能标出处' : b[3] >= 0 ? '换资料，不用重新训练' : b[2] >= 0 ? '资料换了，模型没动' : ex >= 0 ? '换份资料，会怎样？' : '为什么不全背下来？'}</Head>
      {ex < 0 && <>
        <ClawdAt x={306} y={780} s={300} anim={slap(f, 4, -3)} pose={{eyes: f % 60 < 30 ? 'closed' : 'open'}} />
        {[0, 1, 2, 3].map((i) => <Pin key={i} x={306 + [-10, 8, -4, 6][i]} y={650 - i * 38} r={12} anim={slap(f, 10 + i * 4, [-3, 2, -1, 3][i])}><div style={{width: 210, height: 40, background: [S.sky, S.peach, S.mint, S.lilac][i], border: `5px solid ${S.ink}`, borderRadius: 10, boxSizing: 'border-box'}} /></Pin>)}
        <TagP x={306} y={940} size={42} bg="#fff" anim={slap(f, 16, -2)}>全背进脑子里？</TagP>
        <Slot x={560} y={510} w={400} h={430} r={36} f={f - 8} gone={sub(0, 1)}><Tx size={40} color={S.greyDk} style={{position: 'absolute', left: 120, top: 186}}>可是……</Tx></Slot>
        {sub(0, 1) >= 0 && <><CardP x={560} y={510} w={400} h={430} r={36} bg="#fff" anim={slap(sub(0, 1), 0, 2, 1.25)}><div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 96, background: S.tomato, borderBottom: `6px solid ${S.ink}`}} /><B x={100} y={22}><Tx size={44} color="#fff">资料会变</Tx></B><B x={62} y={186}><Mo size={122}>{year}</Mo></B></CardP></>}
        <Slot x={100} y={1010} w={860} h={196} r={36} f={f - 12} gone={sub(0, 2)}><Tx size={44} color={S.greyDk} style={{position: 'absolute', left: 40, top: 66}}>背完就不用管了？</Tx></Slot>
        {sub(0, 2) >= 0 && <CardP x={100} y={1010} w={860} h={196} r={36} bg={S.lemon} anim={slap(sub(0, 2), 0, -0.5, 1.2)}><B x={40} y={30}><Tx size={46}>每变一次，就重新训练一次？</Tx></B><B x={40} y={106}><Show g={sub(0, 2) - 34}><Tx size={46} color={DEEP}>划不来</Tx></Show></B></CardP>}
      </>}
      {ex >= 0 && cite < 0 && <>
        <CardP x={100} y={474} w={860} h={318} r={36} bg="#fff" anim={slap(ex, 0, -0.4, 1.12)}><B x={36} y={24}><Tx size={36}>模型：一直是同一个</Tx></B><B x={470} y={24}><Tx size={36}>维基百科：{y18 ? '2018 年版' : '2016 年版'}</Tx></B></CardP>
        <Pin x={246} y={672} anim={slap(ex, 6, -3)}><Robot w={170} f={f} mood={ex > 20 ? 'busy' : 'ok'} /></Pin>
        <Arr x1={596} y1={680} x2={372} y2={680} p={ease(sub(1, 1), 10, 24)} w={10} color={S.tomato} />
        {sub(1, 1) >= 0 && !y18 && <Pin x={760} y={676} anim={slap(sub(1, 1), 0, 3)}><Drawer w={220} t="2016 年版" c={S.sky} /></Pin>}
        {y18 && <Pin x={760} y={676} anim={slap(sub(2, 1), 0, -3)}><Drawer w={220} t="2018 年版" c={S.mint} /></Pin>}
        <CardP x={100} y={816} w={860} h={420} r={36} bg="#fff" anim={slap(ex, 8, 0.4, 1.12)}>
          <B x={36} y={20}><Tx size={34}>问当时的领导人是谁，答对多少</Tx></B>
          {RUN.map(([d, a, v, ok], i) => {
            const on = g[i] >= 0;
            const seen = i < 2 || b[3] >= 0;
            return <div key={i} style={{position: 'absolute', left: 36, top: 80 + i * 80, height: 72, display: 'flex', alignItems: 'center', opacity: seen ? 1 : 0.28}}>
              <Tx size={32} style={{width: 312, display: 'inline-block'}}>资料 {d}，问 {a}</Tx>
              {on ? <><div style={{width: Math.max(12, 4.6 * v * ease(g[i], 0, 18)), height: 46, background: ok ? S.green : S.tomato, border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} /><Mo size={46} style={{marginLeft: 14}}>{v}%</Mo></>
                : <><div style={{width: 110, height: 42, border: `5px dashed ${S.greyDk}`, borderRadius: 12, boxSizing: 'border-box'}} /><Mo size={38} color={S.greyDk} style={{marginLeft: 14}}>?</Mo></>}
            </div>;
          })}
        </CardP>
        {b[3] >= 0 && <TagP x={756} y={1140} size={42} bg={S.peach} anim={slap(sub(3, 2), 4, 3)}>年份拿错</TagP>}
        {b[3] >= 0 && <TagP x={484} y={608} size={44} bg={S.lemon} anim={slap(sub(3, 1), 0, -3)}>换资料就行</TagP>}
      </>}
      {cite >= 0 && <>
        <ClawdAt x={196} y={606} s={170} anim={slap(cite, 0, -3)} wave={cite} />
        <Pin x={640} y={596} anim={slap(cite, 6, 1)}><Bubble size={48} tail="l" w={620}>周四早上人最少，<br />大约 3 个在等。<span style={{color: DEEP}}>[1]</span></Bubble></Pin>
        <Slot x={100} y={800} w={860} h={330} r={36} f={cite - 4} gone={sub(4, 1)} />
        {sub(4, 1) >= 0 && <CardP x={100} y={800} w={860} h={330} r={36} bg={C.hit} anim={slap(sub(4, 1), 0, -0.5, 1.2)}>
          <B x={36} y={30}><Tx size={44} color={DEEP}>[1]</Tx></B><B x={116} y={30}><Tx size={44}>排队记录，近三周</Tx></B>
          <B x={36} y={112}><Piece w={776} h={170} r={22} pad="0 30px"><Tx size={42} style={{lineHeight: 1.5}}>周二下午 4 点：平均 14 人在等</Tx><Tx size={42} style={{lineHeight: 1.5}}><span style={{background: S.yellow}}>周四早上 9 点：3 人</span></Tx></Piece></B>
        </CardP>}
        <Arr x1={848} y1={676} x2={862} y2={812} p={ease(sub(4, 1), 8, 22)} w={10} color={S.tomato} bend={-0.25} />
        <TagP x={540} y={1180} size={48} bg={S.lemon} anim={slap(sub(4, 2), 0, -1.5)}>不放心，点开自己核对</TagP>
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ map
const LOST = [7, 23, 41, 58, 76, 92];
export const Map_: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const num = b[2];
  return (
    <Sheet id="rail" foot={num >= 0 ? '数字是举例' : undefined}>
      <Head f={num >= 0 ? num : f} size={num >= 0 ? 84 : 84}>{num >= 0 ? '盯住一个数' : '分两半：先备好，再查'}</Head>
      {num < 0 && <>
        <Slot x={100} y={478} w={860} h={356} r={36} f={f - 4} gone={sub(0, 1)}><Tx size={46} color={S.greyDk} style={{position: 'absolute', left: 32, top: 24}}>平时：先备好</Tx></Slot>
        <CardP x={100} y={478} w={860} h={356} r={36} bg={C.hit} anim={slap(sub(0, 1), 0, -0.5, 1.15)}><B x={32} y={24}><Tx size={46}>平时：先备好</Tx></B></CardP>
        <Pin x={212} y={694} anim={slap(sub(0, 1), 8, -3)}><DocI w={140} /></Pin>
        <Pin x={338} y={694 + bob(f, 6, 22)} anim={slap(sub(0, 2), 0, 8)}><Scissors w={92} /></Pin>
        {[0, 1, 2, 3].map((i) => <PieceP key={i} x={500 + (i % 2) * 134} y={646 + Math.floor(i / 2) * 92} w={118} h={74} r={14} pad="0 14px" bg={['#fff', S.lemon, S.lemon, '#fff'][i]} anim={slap(sub(0, 2), 10 + i * 5, [-3, 2, 2, -2][i])}><div style={{height: 9, borderRadius: 9, background: S.greyDk, marginBottom: 9}} /><div style={{height: 9, width: '70%', borderRadius: 9, background: S.greyDk}} /></PieceP>)}
        <Pin x={844} y={690} anim={slap(sub(0, 3), 0, 3)}><Drawer w={186} t="分类放好" c={S.sky} /></Pin>
        <Slot x={100} y={866} w={860} h={370} r={36} f={f - 10} gone={b[1]}><Tx size={46} color={S.greyDk} style={{position: 'absolute', left: 32, top: 24}}>有人提问：再动手</Tx></Slot>
        {b[1] >= 0 && <>
          <CardP x={100} y={866} w={860} h={370} r={36} bg={S.lemon} anim={slap(b[1], 0, 0.5, 1.15)}><B x={32} y={24}><Tx size={46}>有人提问：再动手</Tx></B></CardP>
          <MuseAt x={196} y={1068} w={130} anim={slap(b[1], 6, -4)} />
          {[['先找一批', C.vec, 0], ['再细挑', C.rank, 22]].map(([t, c, d], i) => <React.Fragment key={i}>
            <Pin x={372 + i * 222} y={1040} r={20} anim={slap(sub(1, 1), d as number, i ? 2 : -2)}><div style={{width: 158, height: 130, borderRadius: 20, background: c as string, border: `6px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}>{i ? <TickI s={48} /> : <Lens w={54} />}<Tx size={30}>{t}</Tx></div></Pin>
            <Arr x1={i ? 462 : 262} y1={1040} x2={i ? 500 : 282} y2={1040} p={ease(sub(1, 1), (d as number) + 4, (d as number) + 12)} w={8} />
          </React.Fragment>)}
          <Arr x1={686} y1={1040} x2={730} y2={1040} p={ease(sub(1, 2), 4, 14)} w={8} />
          <ClawdAt x={850} y={1040} s={170} anim={slap(sub(1, 4), 0, 4)} wave={sub(1, 4) > 10 ? 9 : undefined} />
          <PillP x={600} y={1172} size={38} bg="#fff" anim={slap(sub(1, 2), 6, -1)}>有用的几段<Show g={sub(1, 3)}> + 问题</Show></PillP>
        </>}
      </>}
      {num >= 0 && <>
        <CardP x={86} y={484} w={888} h={392} r={36} bg="#fff" anim={slap(num, 0, -0.4, 1.12)}>
          <B x={36} y={26}><Tx size={42}>{sub(2, 2) >= 0 ? '一批问题，一共该找到 100 块' : '漏掉的比例'}</Tx></B>
          <B x={38} y={104} style={{opacity: ease(sub(2, 2), 0, 8)}}><Hundred lost={LOST} k={ease(sub(2, 3), 0, 10)} s={32} gap={8.6} /></B>
          {sub(2, 2) < 0 && <B x={38} y={130}><Tx size={46} color={S.greyDk} style={{lineHeight: 1.6}}>该找到的，有多少没找到？</Tx></B>}
        </CardP>
        <Slot x={100} y={910} w={860} h={300} r={36} f={num - 6} gone={sub(2, 3)}><Tx size={46} color={S.greyDk} style={{position: 'absolute', left: 40, top: 116}}>漏掉的 ÷ 该找到的 ＝ ？</Tx></Slot>
        {sub(2, 3) >= 0 && <CardP x={100} y={910} w={860} h={300} r={36} bg={S.lemon} anim={slap(sub(2, 3), 0, 0.5, 1.2)}>
          <B x={40} y={34}><Tx size={42}>漏了 6 块</Tx></B><B x={40} y={98}><Mo size={76}>6 ÷ 100</Mo></B><B x={40} y={212}><Tx size={36} w={800}>这个数，越小越好</Tx></B>
          <B x={476} y={56}><Show g={sub(2, 3) - 24}><Mo size={170} color={DEEP}>6%</Mo></Show></B>
        </CardP>}
        <DotAt who="todd" x={880} y={496} w={130} f={f} anim={slap(num, 8, 5)} />
      </>}
    </Sheet>
  );
};
void clamp01; void CrossI;
