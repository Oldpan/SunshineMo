// 15 Mac · 16 DGX Spark · 17 为什么能跑、怎么算 · 18 三种配置怎么选 · 19 再记三句 · 20 收尾
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {At, B, Bar, bob, CardP, Confetti, count, CrossI, ease, Flag, GOLD, Gpu, grow, Head, Illus, Laptop, Lift, MacBox, Mo, Num, Phone, Pill, PillP, Pin, QwenTile, Ram, Row, S, Server, shakeAt, Sheet, slap, Slot, Spark, Spec, Speed, Ssd, Stream, TagP, TierHead, Tx, useBeats, useSub} from './kit';

// ------------------------------------------------------------------ 15
export const Mac: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const gpu = sub(1, 2) >= 0;
  const long = b[2] >= 0;
  const p = ease(sub(2, 1), 0, 110);
  const W = 796;
  return (
    <Sheet id="mac">
      <TierHead tier={10} f={f} />
      <Lift p={ease(b[2], 0, 16)} dy={b[1] >= 0 ? 90 : 90 + 60 * (1 - ease(b[1], 0, 12))}>
      <CardP x={100} y={484} w={860} h={264 + 120 * ease(b[1], 0, 12)} anim={slap(sub(0, 0), 10, -0.6, 1.25)}>
        <B x={186} y={84} style={{opacity: 1 - ease(sub(0, 1), -5, 0)}}><Tx size={72}>先看统一内存</Tx></B>
        <Bar x={176} y={14} w={420} v={27.3} max={203} p={ease(sub(0, 1), 0, 20)} show="27" label="M4 Pro · 24GB" tags={<><Pill size={24}>短提示</Pill><Pill size={24}>没开投机</Pill></>} color={S.mint} h={46} />
        <Bar x={176} y={134} w={420} v={203} max={203} p={ease(sub(0, 2), 0, 30)} label="M5 Max · 128GB" tags={<><Pill size={24}>写代码</Pill><Spec size={24} /></>} color={S.tomato} h={46} />
        {b[1] >= 0 && <Bar x={176} y={254} w={420} v={gpu ? 10.7 + 27.4 * ease(sub(1, 2), 0, 24) : 10.7} max={203} dec={1} p={ease(sub(1, 1), 0, 16)} label="M1 Max · 32GB" tags={<><Pill size={24} bg={gpu ? S.mint : S.peach}>{gpu ? '专家全交给 GPU' : '专家放 CPU'}</Pill><Pill size={24}>没开投机</Pill></>} color={gpu ? S.sky : S.peach} h={46} />}
      </CardP>
      <Pin x={184} y={552} anim={slap(f, 16, -5)}><MacBox w={116} mood={long ? 'sad' : 'ok'} f={f} /></Pin>
      <Pin x={184} y={672} anim={slap(f, 22, 5)}><Laptop w={134} mood="cool" bg={S.lilac} f={f} /></Pin>
      <Pin x={184} y={794} anim={slap(sub(1, 0), 0, -4)}><Laptop w={134} mood={gpu ? 'happy' : 'sweat'} bg={S.sky} f={f} /></Pin>
      </Lift>
      {b[1] >= 0 && !long && <TagP x={540} y={1060} size={48} bg={S.yellow} anim={slap(sub(1, 2), 22, -1.5)}>专家交给 GPU，速度是 3.6 倍</TagP>}
      {long && (
        <CardP x={100} y={904} w={860} h={330} bg="#FFF6E3" anim={slap(b[2], 8, 0.8, 1.25)}>
          <B x={32} y={18}><Tx size={42}>24GB 那台喂进 25.8 万 token</Tx></B>
          <B x={640} y={34} w={188} style={{textAlign: 'right', opacity: ease(sub(2, 1), 4, 12)}}><Tx size={24} w={800} color={S.greyDk}>标记位置为示意</Tx></B>
          <div style={{position: 'absolute', left: 32, top: 142, width: W, height: 42, boxSizing: 'border-box', borderRadius: 21, border: `5px solid ${S.ink}`, background: '#fff'}} />
          <div style={{position: 'absolute', left: 32, top: 142, width: Math.max(42, W * p), height: 42, boxSizing: 'border-box', borderRadius: 21, border: `5px solid ${S.ink}`, background: S.sky}} />
          {[0.22, 0.52, 0.82].map((q, i) => (
            <React.Fragment key={q}>
              <B x={32 + W * q - 10} y={82} style={slap(sub(2, 1), 4 + i * 5, 0)}><Flag s={50} bg={p > q ? S.tomato : S.grey} /></B>
              <B x={32 + W * q - 18} y={190}><CrossI s={44} p={ease(sub(2, 3), i * 7, i * 7 + 12)} /></B>
            </React.Fragment>
          ))}
          <B x={32} y={244} style={{opacity: ease(sub(2, 2), 0, 8)}}><Tx size={34}>读了 </Tx><Mo size={58}>{Math.floor((856 * p) / 60)}</Mo><Tx size={34}> 分 </Tx><Mo size={58}>{String(Math.floor((856 * p) % 60)).padStart(2, '0')}</Mo><Tx size={34}> 秒</Tx></B>
          <B x={440} y={250} style={slap(sub(2, 3), 10, 0)}><Pill bg={S.tomato} color="#fff" size={38}>3 个标记，找到 0 个</Pill></B>
        </CardP>
      )}
      <PillP x={796} y={1270} size={24}>GB = 统一内存 · 都是 4-bit</PillP>
    </Sheet>
  );
};

// ------------------------------------------------------------------ 16
export const SparkScene: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const C = [
    {t: '写代码', d: '关思考', v: 90, g: sub(0, 1), c: S.yellow},
    {t: '写散文', d: '关思考', v: 42, g: sub(0, 2), c: S.sky},
    {t: '换引擎', d: '开思考', v: 76, g: sub(0, 3), c: S.lilac},
  ];
  const many = b[1] >= 0;
  const run = sub(1, 3);
  return (
    <Sheet id="spark">
      <TierHead tier={11} f={f} />
      {C.map((d, i) => (
        <CardP key={d.t} x={100 + i * 294} y={many ? 484 : 760} w={272} h={many ? 260 : 420} bg={d.c} anim={slap(d.g, 0, [-1.5, 1, 1.5][i], 1.3)}>
          <B x={22} y={14}><Tx size={40}>{d.t}</Tx><Tx size={28} w={800} style={{marginLeft: 10, opacity: 0.75}}>{d.d}</Tx></B>
          <B x={22} y={72}><Mo size={many ? 104 : 140}>{count(d.g, 20, d.v)}</Mo></B>
          <B x={20} y={many ? 190 : 250}><Stream w={222} h={many ? 46 : 140} rate={d.v} f={d.g} cell={many ? 17 : 20} bg="#fff" color={S.tomato} /></B>
        </CardP>
      ))}
      {!many && <Pin x={540} y={606 + bob(f, 5)} anim={slap(f, 8, -3)}><Spark w={400} mood="cool" f={f} /></Pin>}
      {!many && <Pin x={842} y={560} r={22} anim={slap(sub(0, 1), 14, 5)}><Spec size={36} /></Pin>}
      {many && (
        <CardP x={100} y={790} w={860} h={446} bg="#FFF8E6" anim={slap(b[1], 0, 0.5, 1.25)}>
          <B x={30} y={12}><Row gap={16}><Tx size={40}>48 路合计</Tx><At g={sub(1, 1)}><Speed v={count(sub(1, 1), 26, 595)} size={92} color={S.tomato} /></At></Row></B>
          <B x={690} y={42} w={134} style={{textAlign: 'right', opacity: ease(sub(1, 1), 10, 18)}}><Spec size={30} /></B>
          {Array.from({length: 48}, (_, i) => {
            const on = i < 27;
            const k = on && run >= 0 ? ease(run, i * 0.6, i * 0.6 + 8) : 0;
            return (
              <svg key={i} width={50} height={50} viewBox="0 0 60 60" style={{position: 'absolute', left: 32 + (i % 12) * 67.5, top: 122 + Math.floor(i / 12) * 57, overflow: 'visible', opacity: ease(b[1], 8 + i * 0.4, 16 + i * 0.4), transform: k > 0.5 ? `translateY(${Math.sin(f / 5 + i) * 2}px)` : undefined}} strokeLinecap="round">
                <rect x="3" y="3" width="54" height="54" rx="14" fill={k > 0.5 ? GOLD : '#E4DFEE'} stroke={S.ink} strokeWidth="5" />
                {k > 0.5 ? <><circle cx="21" cy="26" r="4.6" fill={S.ink} /><circle cx="39" cy="26" r="4.6" fill={S.ink} /><path d="M20 37Q30 48 40 37" fill="none" stroke={S.ink} strokeWidth="5" /></> : <path d="M14 29Q20 34 26 29M34 29Q40 34 46 29" fill="none" stroke={S.greyDk} strokeWidth="4.5" />}
              </svg>
            );
          })}
          <B x={30} y={356}><Row gap={14}><span style={slap(run, 6, -1)}><Pill bg={GOLD} size={32}>同时最多跑 27 路</Pill></span><span style={slap(sub(1, 4), 0, 1)}><Pill size={32}>其余 21 路排队</Pill></span></Row></B>
          <B x={660} y={372} w={166} style={{textAlign: 'right', opacity: ease(sub(1, 2), 0, 8)}}><Tx size={30} w={800} color={S.greyDk}>配了 64 路</Tx></B>
        </CardP>
      )}
      <PillP x={836} y={1274} size={24}>tok/s · 都是 4-bit</PillP>
    </Sheet>
  );
};

// ------------------------------------------------------------------ 17
const Tip: React.FC<{n: number; y: number; f: number; children: React.ReactNode; bg?: string}> = ({n, y, f, children, bg = S.tomato}) => (
  <>
    <Pin x={150} y={y} r={54} anim={slap(f, 0, -8)}><Num n={n} s={96} bg={bg} /></Pin>
    <div style={{position: 'absolute', left: 226, top: y, width: 0, height: 0}}>
      <div style={{position: 'absolute', transform: 'translateY(-50%)'}}>
        <div style={{...slap(f, 4, -1), transformOrigin: 'left center', filter: 'drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 7px 5px rgba(43,33,64,0.28))'}}><Tx size={62} style={{display: 'block'}}>{children}</Tx></div>
      </div>
    </div>
  </>
);
const Center: React.FC<{w: number; h: number; children: React.ReactNode}> = ({w, h, children}) => <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>;
/** A row of expert tokens; `hot` ones are the frequently used experts. */
const Experts: React.FC<{n: number; g: number; c: string; hot?: number}> = ({n, g, c, hot = 0}) => (
  <Row gap={8}>{Array.from({length: n}, (_, i) => <div key={i} style={{width: 34, height: 34, borderRadius: 34, boxSizing: 'border-box', border: `4px solid ${S.ink}`, background: i < hot ? S.yellow : c, ...slap(g, 4 + i * 2, 0, 1.6)}} />)}</Row>
);
// main weights without the lookup table, GB: UD-IQ2_XS 13.0, UD-IQ3_XXS 17.2, UD-IQ4_XS 20.5
const NEED = [{t: '2-bit', q: 'IQ2_XS', v: 13, s: '13', c: S.lemon}, {t: '3-bit', q: 'IQ3_XXS', v: 17.2, s: '17', c: S.peach}, {t: '4-bit', q: 'IQ4_XS', v: 20.5, s: '20 出头', c: S.sky}];
export const Fit: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  if (b[1] >= 0) {
    const g = b[1];
    const add = sub(1, 4);
    return (
      <Sheet id="shelf">
        <Head f={g} size={78}>你的电脑装得下吗？</Head>
        <CardP x={100} y={476} w={860} h={222} bg="#fff" anim={slap(g, 4, -0.8, 1.25)}>
          <Center w={848} h={132}><Row gap={26}><Gpu w={168} mood="happy" f={f} /><Mo size={84}>+</Mo><Ram w={196} /></Row></Center>
          <B x={0} y={134} w={848} style={{textAlign: 'center'}}><Tx size={52}>显存 + 内存</Tx></B>
        </CardP>
        <Slot x={100} y={732} w={860} h={400} f={g - 8} gone={sub(1, 1) - 4}><B x={28} y={16}><Tx size={34} style={{opacity: 0.45}}>主模型多大？</Tx></B></Slot>
        <CardP x={100} y={732} w={860} h={400} bg="#FFF6E3" anim={slap(sub(1, 1), -4, 0.6, 1.25)}>
          <B x={28} y={16}><Tx size={34}>主模型多大，单位 GB</Tx></B>
          <B x={420} y={22} w={400} style={{textAlign: 'right'}}><Tx size={26} w={800} color={S.greyDk}>不算查找表</Tx></B>
          {NEED.map((d, i) => {
            const p = ease(sub(1, i + 1), 6, 22);
            const w = d.v * 21 * p;
            return (
              <React.Fragment key={d.t}>
                <B x={28} y={72 + i * 98} style={{opacity: ease(sub(1, i + 1), 0, 6)}}><Mo size={46} style={{display: 'block'}}>{d.t}</Mo><Tx size={23} w={800} color={S.greyDk} style={{display: 'block', marginTop: 2}}>{d.q}</Tx></B>
                {p > 0 && <div style={{position: 'absolute', left: 184, top: 76 + i * 98, width: w, height: 74, boxSizing: 'border-box', border: `5px solid ${S.ink}`, borderRadius: 16, background: d.c, overflow: 'hidden'}}><B x={18} y={2}><Mo size={52}>{d.s.split(' ')[0]}</Mo><Tx size={32} style={{marginLeft: 8}}>{d.s.split(' ')[1]}</Tx></B></div>}
                {add >= 0 && <div style={{position: 'absolute', left: 184 + w - 5, top: 76 + i * 98, width: 168 * ease(add, i * 3, 12 + i * 3), height: 74, boxSizing: 'border-box', border: `5px dashed ${S.ink}`, borderRadius: 16, background: 'rgba(255,255,255,0.7)', overflow: 'hidden'}}><Center w={158} h={64}><Tx size={30}>+ 几 GB</Tx></Center></div>}
              </React.Fragment>
            );
          })}
        </CardP>
        <TagP x={540} y={1184} size={52} bg={S.green} anim={slap(add, 16, -1.5)}>加起来够，就能跑</TagP>
        <PillP x={704} y={1266} size={24}>不够要从硬盘读，会很慢 · Mac 只看统一内存</PillP>
      </Sheet>
    );
  }
  const T = sub(0, 1);
  const rows = [
    {t: '显存', s: '放常用专家', c: S.sky, g: T - 42, I: <Gpu w={190} mood="happy" f={f} />, E: <Experts n={8} hot={8} g={T - 42} c={S.yellow} />},
    {t: '内存', s: '放其余专家', c: S.mint, g: sub(0, 2), I: <Ram w={196} />, E: <Experts n={11} g={sub(0, 2)} c="#fff" />},
    {t: '硬盘', s: '放查找表', c: S.lilac, g: T, I: <Ssd w={196} />, E: <Row gap={8}>{Array.from({length: 9}, (_, i) => <div key={i} style={{width: 42, height: 16, borderRadius: 6, boxSizing: 'border-box', border: `4px solid ${S.ink}`, background: '#fff', ...slap(T, 4 + i * 2, 0, 1.6)}} />)}</Row>},
  ];
  return (
    <Sheet id="shelf">
      <Head f={f} size={82}>为什么能跑？</Head>
      {rows.map((d, i) => (
        <React.Fragment key={d.t}>
          <Slot x={100} y={484 + i * 216} w={860} h={188} r={34} f={f - 8 - i * 5} gone={d.g}><B x={250} y={22}><Tx size={62} style={{opacity: 0.4}}>{d.t}</Tx></B></Slot>
          <CardP x={100} y={484 + i * 216} w={860} h={188} r={34} bg={d.c} anim={slap(d.g, 0, i % 2 ? 1 : -1, 1.3)}>
            <Center w={236} h={176}>{d.I}</Center>
            <B x={250} y={18}><Tx size={62}>{d.t}</Tx><Tx size={44} w={800} style={{marginLeft: 22}}>{d.s}</Tx></B>
            <B x={252} y={114}>{d.E}</B>
          </CardP>
        </React.Fragment>
      ))}
      <TagP x={540} y={1184} size={48} bg={S.yellow} anim={slap(sub(0, 3), 0, -1.5)}>不用一张大显卡全装下</TagP>
      <Illus />
    </Sheet>
  );
};

// ------------------------------------------------------------------ 18
export const Choose: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const C = [
    {a: '内存 16GB', c: '没显卡，或 6GB 以内', bg: '#FFF6E3', bit: '2-bit', g: b[0], gc: sub(0, 1) - 24, gb: sub(0, 2), I: <Server w={88} mood="sweat" f={f} />,
      r: <><Mo size={44}>8–30</Mo><Tx size={26} w={800} style={{marginLeft: 8}}>tok/s</Tx></>, gr: sub(0, 2) - 34, tag: '先做短任务', gt: sub(0, 3)},
    {a: '内存 32GB', c: '没独显，或 8–16GB 显卡', bg: S.mint, bit: '3、4-bit', g: b[1], gc: sub(1, 2), gb: sub(1, 1), I: <Laptop w={100} mood="happy" f={f + 9} />,
      r: <><Tx size={30}>没独显 </Tx><Mo size={44}>20+</Mo><At g={sub(1, 3)}><Tx size={30} style={{marginLeft: 16}}>有卡 </Tx></At><At g={sub(1, 4)}><Mo size={44}>30+</Mo></At></>, gr: sub(1, 2) - 20, tag: '日常够用', gt: sub(1, 4) - 10},
    {a: '24GB 显卡', c: '或 32GB 以上的 Mac', bg: S.sky, bit: '4-bit', g: b[2], gc: sub(2, 1), gb: sub(2, 2), I: <Gpu w={134} mood="cool" f={f} />,
      r: <Row gap={10}><Pill size={26}>IQ4_XS</Pill><Tx size={34}>专家全放得下</Tx></Row>, gr: sub(2, 2) - 30, tag: '最省心', gt: sub(2, 2) - 62},
  ];
  return (
    <Sheet id="ask">
      <Head f={f} size={86}>你是哪一种？</Head>
      {C.map((d, i) => {
        const y = 474 + i * 262;
        return (
          <React.Fragment key={d.a}>
            <Slot x={100} y={y} w={860} h={232} r={34} f={f - 8 - i * 5} gone={d.g} />
            <CardP x={100} y={y} w={860} h={232} r={34} bg={d.bg} anim={slap(d.g, 0, i % 2 ? 0.8 : -0.8, 1.25)}>
              <B x={30} y={20}><Tx size={62}>{d.a}</Tx></B>
              <B x={32} y={102} style={{opacity: ease(d.gc, 0, 6)}}><Tx size={35} w={800}>{d.c}</Tx></B>
              <B x={30} y={158} style={slap(d.gt, 0, -1)}><Pill size={32}>{d.tag}</Pill></B>
              <div style={{position: 'absolute', left: 452, top: 22, width: 5, height: 176, borderRadius: 5, background: S.ink, opacity: 0.18}} />
              <B x={482} y={14} style={{...slap(d.gb, 0, -2), top: i === 1 ? 28 : 18}}><Mo size={i === 1 ? 60 : 80} color={S.tomato}>{d.bit}</Mo></B>
              <B x={484} y={138} style={{opacity: ease(d.gr, 0, 6)}}>{d.r}</B>
            </CardP>
            <Pin x={904} y={y + 40 + bob(f, 3, 56, i * 17)} anim={slap(d.g, 8, i % 2 ? -5 : 5)}>{d.I}</Pin>
          </React.Fragment>
        );
      })}
      {b[1] < 0 ? <PillP x={906} y={1264} size={24}>tok/s</PillP> : <PillP x={716} y={1264} size={24} anim={slap(sub(1, 2), 0, 0)}>tok/s · 没独显那组是 780M 核显，开投机</PillP>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ 19
export const Tips: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const w = ease(sub(2, 2), 4, 40);
  const ex = 10.5 - 5.7 * w;
  const H = 178;
  const Y = [386, 682, 978];
  return (
    <Sheet id="mint">
      {[1, 2].map((i) => <Slot key={i} x={100} y={Y[i] - 44} w={860} h={H + 106} r={34} f={f - 10 - i * 5} gone={b[i]}><B x={-2} y={-4}><Num n={i + 1} s={96} bg="rgba(255,255,255,0.75)" color={S.greyDk} /></B></Slot>)}
      <Tip n={1} y={Y[0]} f={f}>能上 3-bit，别用 2-bit</Tip>
      <Slot x={100} y={Y[0] + 62} w={860} h={H} f={f - 8} gone={sub(0, 2)} />
      <CardP x={100} y={Y[0] + 62} w={860} h={H} anim={slap(sub(0, 2), 0, 0.6, 1.25)}>
        {Array.from({length: 100}, (_, i) => {
          const t = i >= 85 ? ease(sub(0, 3), i - 85, i - 75) : 0;
          return <div key={i} style={{position: 'absolute', left: 28 + (i % 20) * 23, top: 18 + Math.floor(i / 20) * 27, width: 18, height: 22, boxSizing: 'border-box', border: `3px solid ${S.ink}`, borderRadius: 5, background: t > 0.5 ? S.tomato : S.mint, opacity: ease(sub(0, 2), i * 0.2, i * 0.2 + 8), transform: t > 0.5 ? 'rotate(14deg)' : undefined}} />;
        })}
        <B x={520} y={-2} style={{opacity: ease(sub(0, 3), 0, 8)}}><Mo size={92}>85</Mo><Mo size={54}>%</Mo></B>
        <B x={522} y={96} style={{opacity: ease(sub(0, 2), 0, 8)}}><Tx size={32} style={{display: 'block'}}>和 8-bit 首选词一样</Tx><Tx size={22} w={700} color={S.greyDk}>UD-IQ2_M · WikiText-2</Tx></B>
      </CardP>
      {b[1] >= 0 && (
        <>
          <Tip n={2} y={Y[1]} f={b[1]} bg={S.purple}>先问开没开投机</Tip>
          <CardP x={100} y={Y[1] + 62} w={860} h={H} anim={slap(sub(1, 1), 0, -0.6, 1.25)}>
            {[{t: '写代码', v: 90, c: S.tomato, g: sub(1, 2)}, {t: '写散文', v: 42, c: S.sky, g: sub(1, 3)}].map((d, i) => (
              <React.Fragment key={d.t}>
                <B x={28} y={14 + i * 62} style={{opacity: ease(sub(1, 1), 4, 10)}}><Tx size={36}>{d.t}</Tx></B>
                <Bar x={160} y={12 + i * 62} w={470} v={d.v} max={90} p={ease(d.g, 0, 18)} color={d.c} h={48} size={46} />
              </React.Fragment>
            ))}
            <B x={28} y={134}><Tx size={23} w={800} color={S.greyDk}>同一台 DGX Spark，关思考，都开投机</Tx></B>
          </CardP>
        </>
      )}
      {b[2] >= 0 && (
        <>
          <Tip n={3} y={Y[2]} f={b[2]} bg={S.green}>拿最长输入真跑一遍</Tip>
          <CardP x={100} y={Y[2] + 62} w={860} h={H} bg="#FFF6E3" anim={slap(sub(2, 1), 6, 0.6, 1.25)}>
            <B x={28} y={12}><Tx size={32}>上下文 </Tx><Mo size={38}>{w < 0.5 ? '32K' : '256K'}</Mo></B>
            <B x={330} y={12} w={490} style={{textAlign: 'right'}}><Tx size={32}>留给专家的显存 </Tx><Mo size={44} color={S.tomato}>{ex.toFixed(1)}</Mo><Tx size={26} w={800}> GiB</Tx></B>
            <div style={{position: 'absolute', left: 28, top: 70, width: 792, height: 56, boxSizing: 'border-box', border: `5px solid ${S.ink}`, borderRadius: 16, background: S.lilac, overflow: 'hidden'}}>
              <div style={{position: 'absolute', right: 0, top: 0, height: 46, width: 782 * (ex / 16), background: S.yellow, borderLeft: `5px solid ${S.ink}`, boxSizing: 'border-box'}}><B x={0} y={4} w={782 * (ex / 16) - 18} style={{textAlign: 'right'}}><Tx size={28}>专家</Tx></B></div>
              <B x={16} y={4}><Tx size={28}>上下文等</Tx></B>
            </div>
            <B x={28} y={134}><Tx size={23} w={800} color={S.greyDk}>RTX 4070 Ti SUPER 16GB · LM Studio · 3-bit</Tx></B>
          </CardP>
        </>
      )}
    </Sheet>
  );
};

// ------------------------------------------------------------------ 20
export const Bye: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const bye = b[1] >= 0;
  const go = sub(0, 1);
  const cast = [<Server w={158} mood="happy" f={f} />, <Phone w={112} mood="happy" f={f + 20} />, <Laptop w={216} mood="happy" f={f + 9} />, <Gpu w={226} mood="happy" f={f} />, <MacBox w={184} mood="happy" f={f + 30} />, <Spark w={226} mood="cool" f={f} />];
  return (
    <Sheet id="cream" shake={shakeAt(f, [f - b[1] + 4], bye ? 7 : 0)}>
      <Head f={go >= 0 ? go : f} size={78}>{go >= 0 ? '找到自己那一档' : '数据从哪来'}</Head>
      <Pin x={540} y={644} r={56} anim={bye ? {transform: `rotate(${Math.sin(f / 9) * 4}deg)`} : grow(f, 4, 0.4)}><QwenTile s={250} /></Pin>
      {cast.map((I, i) => <Pin key={i} x={[214, 236, 390, 860, 846, 690][i]} y={[600, 850, 1000, 590, 842, 1010][i] - Math.abs(Math.sin((f + i * 9) / 11)) * 14} anim={slap(f, 8 + i * 5, i % 2 ? 4 : -4)}>{I}</Pin>)}
      <TagP x={540} y={1142} size={bye ? 60 : 50} bg={bye ? S.yellow : '#fff'} anim={slap(bye ? b[1] : f, bye ? 0 : 30, -1.5)}>{bye ? '我是老潘，下期见' : go >= 0 ? '先跑起来' : '老潘实测和网络实测'}</TagP>
      <PillP x={540} y={1222} size={26} anim={slap(f, 40, 0.5)}>测法各不相同，别直接比快慢</PillP>
      {bye && <Confetti f={b[1]} n={34} />}
    </Sheet>
  );
};
