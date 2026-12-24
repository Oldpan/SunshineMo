// train 预训练 · attn 注意力 · linear 线性注意力
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, bob, C, CardP, ClawdAt, clamp01, DEEP, DotAt, ease, fade, Head, lerp, Magnifier, Mo, Notebook, Pill, PillP, Pin, S, Sheet, Show, slap, Slot, TagP, TickI, Tok, TokP, Tx, useBeats, useSub, rng, Look, Book, OpenBook,
} from './kit';

// ------------------------------------------------------------------ attn
const SENT = ['杯子', '掉', '在', '地上', '，', '它', '碎了'];
const SX = [176, 306, 410, 536, 648, 744, 878];
const SW = [148, 92, 92, 138, 66, 96, 148];
const MATCH: [string, number][] = [['杯子', 0.66], ['掉', 0.14], ['地上', 0.2]]; // illustrative
/** Lower-triangle grid: row i looks at columns 0..i. */
const Tri: React.FC<{x: number; y: number; n: number; s: number; p: number}> = ({x, y, n, s, p}) => (
  <svg width={n * s + 12} height={n * s + 12} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
    {Array.from({length: n * n}, (_, i) => {
      const r = Math.floor(i / n), c = i % n;
      const on = c <= r;
      const k = clamp01(p * n * 1.3 - r);
      return <rect key={i} x={6 + c * s} y={6 + r * s} width={s - 5} height={s - 5} rx={6} fill={on ? S.tomato : '#EEF0F6'} opacity={on ? k : 1} stroke={S.ink} strokeWidth={on ? 3 * k : 0} />;
    })}
  </svg>
);
export const Attn: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const lib = b[2];
  const cmp = b[3];
  const lay = b[4];
  const cost = b[5];
  const found = b[1] >= 0 ? sub(1, 2) : -1;
  const back = b[1] >= 0 ? ease(sub(1, 1), 4, 26) : ease(sub(0, 2), 0, 30);
  const flow = cmp >= 0 ? ease(sub(3, 3), 0, 24) : 0;
  const head = cost >= 0 ? cost : lay >= 0 ? lay : cmp >= 0 ? cmp : lib >= 0 ? lib : b[1] >= 0 ? b[1] : f;
  return (
    <Sheet id="eyes" foot={cost >= 0 ? '每个格子 = 看一次；按 4 个和 8 个 token 画' : lay >= 0 ? '每层里还有一步各自加工，叫前馈层' : lib >= 0 && cmp < 0 ? '图书馆是比方；角色只负责演示' : cmp >= 0 ? '切词和强弱是示意；前面每个都比，这里只画三个' : '切词和强弱是示意'}>
      <Head f={head} size={82}>{cost >= 0 ? '代价：越长越费算力' : lay >= 0 ? '叠很多层，算出概率' : cmp >= 0 ? '越对得上，拿得越多' : lib >= 0 ? '像去图书馆找书' : b[1] >= 0 ? '“它”指的是谁？' : '注意力：回头看前面'}</Head>
      {cost < 0 && lay < 0 && <>
        {/* the sentence stays on stage through the first four beats */}
        {[3, 1, 0].map((k, n) => <Look key={k} x1={SX[5]} y={598} x2={SX[k]} h={[70, 112, 146][n]} p={clamp01(back * 1.4 - n * 0.2)} w={k === 0 && found >= 0 ? 14 : 7} color={k === 0 && found >= 0 ? S.tomato : S.ink} />)}
        {SENT.map((t, i) => <TokP key={i} x={SX[i]} y={648} size={44} w={SW[i]} ghost={i === 6} bg={i === 5 ? C.model : i === 0 && found >= 0 ? S.peach : '#fff'} anim={slap(f, 4 + i * 3, 0)}>{t}</TokP>)}
        {lib < 0 && <>
          <CardP x={100} y={752} w={860} h={484} r={36} bg="#fff" anim={slap(f, 14, 0.5, 1.15)}>
            <B x={330} y={40}><Tx size={46}>{b[1] >= 0 ? '读到“它”了，' : '要猜下一个，'}</Tx></B>
            <B x={330} y={104}><Tx size={46}>{b[1] >= 0 ? '前面谁跟它有关？' : '先回头看一遍前面'}</Tx></B>
            {b[1] >= 0 && MATCH.map(([t, v], i) => <B key={t} x={330} y={190 + i * 88}><Row0 g={sub(1, 1) - i * 8 - 4}><Tok size={34} w={116}>{t}</Tok><div style={{width: 300 * v / 0.66 * ease(sub(1, 1), 8 + i * 8, 26 + i * 8), height: 36, background: i === 0 ? S.tomato : '#FFB3AA', border: `5px solid ${S.ink}`, borderRadius: 10, boxSizing: 'border-box'}} /></Row0></B>)}
            {b[1] < 0 && <B x={330} y={210}><Show g={sub(0, 3)}><Pill bg={S.lemon} size={48}>挑出有关的</Pill></Show></B>}
          </CardP>
          <ClawdAt x={260} y={1010} s={230} anim={slap(f, 18, -4)} pose={{eyes: f % 60 < 42 ? 'left' : 'open'}} />
          {b[1] >= 0 && <TagP x={250} y={1168} size={42} bg={S.peach} anim={slap(found, 0, -2)}>是杯子！</TagP>}
        </>}
        {lib >= 0 && cmp < 0 && <>
          <Slot x={100} y={744} w={860} h={140} r={32} f={lib} gone={sub(2, 1)} />
          <CardP x={100} y={744} w={860} h={140} r={32} bg={S.lemon} anim={slap(sub(2, 1), 0, -0.6, 1.2)}><B x={32} y={10}><Mo size={92}>Q</Mo></B><B x={132} y={34}><Tx size={52}>你想找什么</Tx></B></CardP>
          <Pin x={668} y={812} r={10} anim={slap(sub(2, 1), 8, 3)}><div style={{background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 10, padding: '10px 22px'}}><Tx size={42}>我指谁？</Tx></div></Pin>
          <ClawdAt x={862} y={806} s={130} anim={slap(sub(2, 1), 4, 4)} pose={{eyes: 'left'}} />
          <Slot x={100} y={904} w={470} h={332} r={32} f={lib - 3} gone={sub(2, 2)}><B x={0} y={130} w={460} style={{textAlign: 'center'}}><Tx size={44} color={S.greyDk}>书架</Tx></B></Slot>
          <CardP x={100} y={904} w={470} h={332} r={32} bg={S.mint} anim={slap(sub(2, 2), 0, -0.8, 1.2)}><B x={32} y={10}><Mo size={76}>K</Mo></B><B x={104} y={28}><Tx size={42}>书脊上的标签</Tx></B>
            {MATCH.map(([t], i) => <div key={t} style={{position: 'absolute', left: 74 + [0, 24, 8][i], top: 112 + i * 64, opacity: ease(sub(2, 2), 3 + i * 4, 8 + i * 4)}}><Book t={t} w={290} h={68} /></div>)}
          </CardP>
          <Slot x={590} y={904} w={370} h={332} r={32} f={lib - 6} gone={sub(2, 3)}><B x={0} y={130} w={360} style={{textAlign: 'center'}}><Tx size={44} color={S.greyDk}>内容</Tx></B></Slot>
          <CardP x={590} y={904} w={370} h={332} r={32} bg={S.sky} anim={slap(sub(2, 3), 0, 0.8, 1.2)}><B x={28} y={10}><Mo size={76}>V</Mo></B><B x={100} y={28}><Tx size={42}>书里的内容</Tx></B><B x={62} y={126}><OpenBook w={236} /></B></CardP>
        </>}
        {cmp >= 0 && <>
          <CardP x={100} y={744} w={860} h={492} r={36} bg="#fff" anim={slap(cmp, 0, 0.4, 1.12)}>
            <B x={36} y={22}><Row0 g={cmp - 4}><Pill bg={S.lemon} size={40}>Q</Pill><Tx size={42}>“它”想找：我指的是谁？</Tx></Row0></B>
            {MATCH.map(([t, v], i) => {
              const p = ease(sub(3, 1), 6 + i * 6, 26 + i * 6);
              return (
                <B key={t} x={36} y={116 + i * 118}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: ease(sub(3, 1), i * 6, 6 + i * 6)}}>
                    <Book t={t} w={176} h={66} hot={i === 0 && sub(3, 2) >= 0} /><Pill bg={S.mint} size={36}>K</Pill>
                    <div style={{width: 230, height: 40, border: `5px solid ${S.ink}`, borderRadius: 12, background: '#F1EDFA', boxSizing: 'border-box', overflow: 'hidden'}}><div style={{width: `${v * 100 * p / 0.72}%`, height: '100%', background: i === 0 ? S.tomato : '#FFB3AA'}} /></div>
                    <div style={{width: 60, opacity: flow}}><Tx size={40}>→</Tx></div>
                    <div style={{width: 56 + 170 * v, height: 40 + 60 * v, transform: `scale(${flow})`, transformOrigin: 'left center', background: S.sky, border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={36}>V</Tx></div>
                  </div>
                </B>
              );
            })}
          </CardP>
        </>}
      </>}
      {/* the stack ends in the same chances the episode began with */}
      {lay >= 0 && cost < 0 && <>
        <CardP x={100} y={478} w={860} h={758} r={36} bg="#fff" anim={slap(lay, 0, -0.4, 1.12)} />
        {Array.from({length: 6}, (_, i) => <div key={i} style={{position: 'absolute', left: 140, top: 1090 - i * 72, width: 330, height: 64, background: lay > 34 && Math.floor((lay - 34) / 12) % 7 === i ? S.peach : i % 2 ? S.lemon : S.yellow, border: `6px solid ${S.ink}`, borderRadius: 18, boxSizing: 'border-box', opacity: ease(lay, 4 + i * 5, 9 + i * 5), textAlign: 'center'}}><Tx size={36}>{i === 0 ? '第 1 层' : i === 5 ? '第 N 层' : '回头看'}</Tx></div>)}
        <div style={{position: 'absolute', left: 140, top: 1164, width: 330, textAlign: 'center'}}><Tx size={34} w={800}>前面的文字 ↑</Tx></div>
        {sub(4, 1) >= 0 && <Arr x1={470} y1={734} x2={552} y2={602} bend={-0.12} p={ease(sub(4, 1), 0, 10)} w={10} />}
        {[['碎了', 0.9], ['裂了', 0.4], ['还在', 0.16]].map(([t, v], i) => <div key={t as string} style={{position: 'absolute', left: 560, top: 566 + i * 112, display: 'flex', alignItems: 'center', gap: 14, opacity: ease(sub(4, 1), 6 + i * 6, 12 + i * 6)}}><Tok size={36} w={124} bg={i === 0 ? S.yellow : '#fff'}>{t}</Tok><div style={{width: 210 * (v as number) * ease(sub(4, 1), 8 + i * 6, 26 + i * 6), height: 44, background: i === 0 ? S.tomato : '#FFB3AA', border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} /></div>)}
        <TagP x={708} y={1000} size={56} bg={S.mint} anim={slap(sub(4, 2), 0, -2)}>Transformer</TagP>
        <ClawdAt x={712} y={1136} s={150} anim={slap(lay, 10, 4)} hop />
      </>}
      {cost >= 0 && <>
        <CardP x={100} y={478} w={380} h={560} r={36} bg="#fff" anim={slap(cost, 0, -0.7, 1.15)}>
          <B x={34} y={26}><Tx size={44}>4 个 token</Tx></B>
          <Tri x={92} y={206} n={4} s={44} p={ease(cost, 6, 40)} />
        </CardP>
        <Slot x={500} y={478} w={460} h={560} r={36} f={cost} gone={sub(5, 1)} />
        <CardP x={500} y={478} w={460} h={560} r={36} bg="#fff" anim={slap(sub(5, 1), 0, 0.7, 1.15)}>
          <B x={34} y={26}><Tx size={44}>长一倍：8 个</Tx></B>
          <Tri x={46} y={112} n={8} s={44} p={ease(sub(5, 1), 4, 40)} />
        </CardP>
        <Slot x={100} y={1064} w={860} h={172} r={34} f={cost} gone={sub(5, 2)} />
        <CardP x={100} y={1064} w={860} h={172} r={34} bg={S.peach} anim={slap(sub(5, 2), 0, -0.5, 1.2)}>
          <B x={36} y={50}><Tx size={46}>注意力计算量约</Tx></B><B x={374} y={8}><Tx size={120} color={DEEP}>×4</Tx></B>
          <B x={594} y={56}><Tx size={32} w={800}>10 格 → 36 格，</Tx></B><B x={594} y={98}><Tx size={32} w={800}>越长越接近 4 倍</Tx></B>
        </CardP>
      </>}
    </Sheet>
  );
};
const Row0: React.FC<{g: number; children: React.ReactNode}> = ({g, children}) => <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: ease(g, 0, 6), transform: `translateX(${-20 * (1 - ease(g, 0, 10))}px)`}}>{children}</div>;

// ------------------------------------------------------------------ linear
export const Linear: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const mix = b[1] >= 0 ? sub(1, 2) : -1;
  const t = b[0] >= 0 ? clamp01((sub(0, 2) - 4) / 150) : 0;
  const lose = b[1] >= 0 && mix < 0 ? sub(1, 1) : -1;
  const LAY = Array.from({length: 8}, (_, i) => i % 4 === 3);
  return (
    <Sheet id="scroll" foot={mix >= 0 ? 'Kimi K3 技术报告 2.1 节：每组 3 层线性，加 1 层完整注意力' : '画法是示意'}>
      <Head f={mix >= 0 ? mix : b[1] >= 0 ? b[1] : f} size={82}>{mix >= 0 ? '所以有些模型混着用' : b[1] >= 0 ? '又快又省，会丢细节' : '能不能省一点？'}</Head>
      {mix < 0 && <>
        <CardP x={100} y={478} w={860} h={300} r={36} bg="#fff" anim={slap(f, 2, -0.5, 1.15)}>
          <B x={34} y={22}><Pill bg={S.peach} size={36}>完整注意力：原文都留着</Pill></B>
          {Array.from({length: 9}, (_, i) => <div key={i} style={{position: 'absolute', left: 36 + i * 72, top: 116 + (i % 2) * 8, width: 58, height: 76, background: Math.floor(f / 6) % 9 === i ? S.lemon : '#fff', border: `5px solid ${S.ink}`, borderRadius: 10, boxSizing: 'border-box', opacity: ease(f, 6 + i * 4, 12 + i * 4)}}>{[14, 28, 42].map((y) => <div key={y} style={{position: 'absolute', left: 10, top: y, width: 28, height: 6, borderRadius: 3, background: S.greyDk}} />)}</div>)}
          <B x={36} y={222}><Tx size={36} w={800}>每写一个，都翻一遍</Tx></B>
        </CardP>
        <ClawdAt x={862} y={640} s={150} anim={slap(f, 10, 4)} pose={{eyes: 'left'}} />
        <Slot x={100} y={806} w={860} h={430} r={36} f={f - 8} gone={sub(0, 1)} />
        <CardP x={100} y={806} w={860} h={430} r={36} bg="#fff" anim={slap(sub(0, 1), 0, 0.5, 1.15)}>
          <B x={34} y={22}><Pill bg={S.mint} size={36}>线性注意力：只带一份笔记</Pill></B>
          <div style={{position: 'absolute', left: 60, top: 334, width: 720, height: 0, borderTop: `7px dashed ${S.greyDk}`}} />
          <B x={36} y={356}><Show g={b[1] >= 0 ? b[1] : sub(0, 2)}><Tx size={38}>{lose >= 0 ? '笔记就这么大，旧的细节被挤掉' : b[1] >= 0 ? '又快，又省内存' : '固定大小，边读边改'}</Tx></Show></B>
        </CardP>
        {Array.from({length: 7}, (_, i) => { const x = 236 + i * 100; const on = lerp(190, 830, t) < x; return <div key={i} style={{position: 'absolute', left: x, top: 1080, width: 40, height: 52, background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 8, boxSizing: 'border-box', opacity: sub(0, 1) >= 0 ? (on ? 1 : 0.18) : 0}} />; })}
        <Pin x={lerp(190, 830, t)} y={1004 + bob(f, 4, 24)} anim={slap(sub(0, 1), 8, -3)}><Notebook w={126} lines={2 + Math.floor(t * 3.2)} /></Pin>
        {lose >= 0 && [0, 1, 2, 3].map((i) => { const k = clamp01((lose - i * 7) / 34); return <Pin key={i} x={780 - i * 44 - 60 * k} y={980 + 120 * k * k} r={8} anim={{opacity: Math.sin(Math.min(1, k * 1.1) * Math.PI), transform: `rotate(${-40 * k}deg)`}}><div style={{width: 74, height: 16, borderRadius: 8, background: S.tomato, border: `4px solid ${S.ink}`}} /></Pin>; })}
      </>}
      {mix >= 0 && <>
        <CardP x={100} y={478} w={860} h={758} r={36} bg="#fff" anim={slap(mix, 0, -0.4, 1.12)}>
          {LAY.map((full, i) => <div key={i} style={{position: 'absolute', left: 40, top: 600 - i * 66 + (i > 3 ? -16 : 0), width: 400, height: 58, background: full ? S.peach : S.mint, border: `5px solid ${S.ink}`, borderRadius: 16, boxSizing: 'border-box', textAlign: 'center', opacity: ease(mix, 4 + i * 4, 9 + i * 4)}}><Tx size={34}>{full ? '完整' : '线性'}</Tx></div>)}
          <B x={480} y={26}><Show g={sub(1, 3)}><Mo size={64}>Kimi K3</Mo></Show></B>
          <B x={480} y={480}><Show g={mix - 14}><Pill bg={S.mint} size={40}>3 层：省</Pill></Show></B>
          <B x={480} y={396}><Show g={mix - 24}><Pill bg={S.peach} size={40}>1 层：看得全</Pill></Show></B>
        </CardP>
        <Pin x={690} y={716} anim={slap(mix, 24, -4)}><div style={{position: 'relative', width: 150, height: 170}}>{[2, 1, 0].map((i) => <div key={i} style={{position: 'absolute', left: i * 14, top: 22 - i * 11, width: 112, height: 142, background: i ? '#F1EDFA' : '#fff', border: `6px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box'}}>{i === 0 && [30, 58, 86].map((y) => <div key={y} style={{position: 'absolute', left: 18, top: y - 6, width: 64, height: 9, borderRadius: 5, background: S.greyDk}} />)}</div>)}</div></Pin>
        <Pin x={858} y={716} anim={slap(mix, 14, 4)}><Notebook w={140} lines={4} /></Pin>
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ train
export const Train: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const sieve = b[2];
  const more = b[2] >= 0 ? sub(2, 2) : -1;
  const r = rng(9);
  const fix = b[1] >= 0 ? ease(sub(1, 4), 0, 22) : 0;
  const STEP = [{t: '原始网页', p: 1, n: '100%', g: sieve - 4}, {t: '清洗、去重、再挑好的，留下', p: 0.014, n: '1.4%', g: sieve - 20}];
  return (
    <Sheet id="sieve" foot={more >= 0 ? '比例是示意' : sieve >= 0 ? '公开数据集 DCLM，按网页份数算' : '概率出自讲义第 98 页，调整后的长度是示意'}>
      <Head f={more >= 0 ? more : sieve >= 0 ? sieve : b[1] >= 0 ? b[1] : f} size={82}>{more >= 0 ? '练什么，就擅长什么' : sieve >= 0 ? '网页要先狠狠筛' : b[1] >= 0 ? '给低了，就调参数' : '它怎么学会猜？'}</Head>
      {sieve < 0 && <>
        <CardP x={76} y={478} w={908} h={250} r={34} bg="#fff" anim={slap(f, 2, -0.4, 1.15)}><B x={34} y={20}><Pill bg={sub(0, 1) >= 0 ? S.lemon : S.grey} size={32}>{sub(0, 1) >= 0 ? '一段真实的文字' : '还是刚才那句'}</Pill></B></CardP>
        {['The', 'class', 'was', 'about'].map((t, i) => <TokP key={t} x={[176, 330, 478, 644][i]} y={636} size={44} w={[132, 156, 120, 188][i]} anim={slap(f, 6 + i * 4, 0)}>{t}</TokP>)}
        <TokP x={844} y={636} size={44} w={164} bg={b[1] >= 0 ? S.mint : S.ink} anim={slap(sub(0, 2), 0, 0, 1.8)} color={b[1] >= 0 ? S.ink : '#fff'}>{b[1] >= 0 ? 'how' : '？？'}</TokP>
        <CardP x={100} y={756} w={860} h={480} r={36} bg="#fff" anim={slap(f, 6, 0.5, 1.15)}>
          <B x={36} y={28}><Tx size={40}>{b[1] >= 0 ? '它给正确答案的概率' : sub(0, 2) >= 0 ? '盖住，让它猜' : '这些概率，哪来的？'}</Tx></B>
          {sub(0, 2) < 0 && b[1] < 0 && [['to', 0.32, '32%'], ['as', 0.05, '5%'], ['how', 0.012, '1%']].map(([t, p, n], i) => <B key={t as string} x={36} y={124 + i * 108} style={{opacity: ease(f, 12 + i * 4, 18 + i * 4)}}><Row0 g={99}><Tok size={42} w={140}>{t}</Tok><div style={{width: Math.max(12, 1300 * (p as number)), height: 54, background: '#FFB3AA', border: `5px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box'}} /><Mo size={50}>{n}</Mo></Row0></B>)}
          {b[1] >= 0 && <>
            <B x={36} y={112}><Tok size={42} w={150} bg={S.mint}>how</Tok></B>
            <div style={{position: 'absolute', left: 210, top: 118, width: 440, height: 60, border: `5px dashed ${S.greyDk}`, borderRadius: 14, boxSizing: 'border-box'}} />
            <div style={{position: 'absolute', left: 210, top: 118, width: (16 + 90 * fix) * ease(sub(1, 1), 0, 10), height: 60, background: S.tomato, border: `5px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box'}} />
            <B x={668} y={112}><Show g={sub(1, 1)}><Mo size={60}>{fix > 0.4 ? '↑' : '1%'}</Mo></Show></B>
          </>}
        </CardP>
        {b[1] < 0 && <><ClawdAt x={330} y={1040} s={250} anim={slap(sub(0, 2), 4, -4)} pose={{eyes: f % 50 < 25 ? 'left' : 'right'}} /><TagP x={690} y={1030} size={54} bg={S.lemon} anim={slap(sub(0, 2), 14, 2)}>我猜是 to？</TagP></>}
        {b[1] >= 0 && <>
          <ClawdAt x={220} y={1126} s={180} anim={slap(b[1], 6, -4)} pose={fix > 0.5 ? undefined : {eyes: 'closed'}} hop={fix > 0.5} />
          <TagP x={470} y={1084} size={44} bg={S.tomato} color="#fff" anim={slap(sub(1, 2), 0, -2)}>给得太低了</TagP>
          <TagP x={680} y={1172} size={44} bg={S.mint} anim={slap(sub(1, 2), 24, 1.5)}>调参数，下次给高一点</TagP>
        </>}
      </>}
      {sieve >= 0 && more < 0 && <>
        <CardP x={100} y={478} w={860} h={758} r={36} bg="#fff" anim={slap(sieve, 0, -0.4, 1.12)}>
          {STEP.map((s, i) => (
            <B key={s.t} x={36} y={50 + i * 240} style={{opacity: ease(s.g, 0, 6)}}>
              <Tx size={44} style={{display: 'block'}}>{s.t}</Tx>
              <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 10}}><div style={{width: Math.max(14, 540 * s.p * ease(s.g, 2, 22)), height: 90, background: i ? S.tomato : '#E3C48A', border: `5px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box'}} /><Mo size={i ? 110 : 60} color={i ? DEEP : S.ink}>{s.n}</Mo></div>
            </B>
          ))}
          <B x={36} y={626}><Show g={sieve - 30}><Tx size={38} w={800}>一半多，是因为不是英文被去掉</Tx></Show></B>
        </CardP>
        <DotAt who="alfred" x={840} y={900} w={160} f={f} anim={slap(sieve, 8, 5)} />
        {sub(2, 1) >= 0 && Array.from({length: 9}, (_, i) => { const k = ((sub(2, 1) + i * 9) % 60) / 60; const x = 775 + r() * 130; return <div key={i} style={{position: 'absolute', left: x, top: 610 + 190 * k, width: 26, height: 34, background: '#fff', border: `4px solid ${S.ink}`, borderRadius: 6, opacity: 0.5 * Math.sin(k * Math.PI)}} />; })}
      </>}
      {more >= 0 && <>
        <CardP x={100} y={478} w={860} h={758} r={36} bg="#fff" anim={slap(more, 0, 0.4, 1.12)}>
          {[['一开始', 0.12], ['再往后', 0.46]].map(([t, v], i) => {
            const g = i ? sub(2, 3) : more;
            const v2 = i ? lerp(0.12, v as number, ease(g, 8, 34)) : (v as number);
            return <B key={t as string} x={36} y={44 + i * 236} style={{opacity: ease(g, 0, 6)}}><Tx size={44} style={{display: 'block'}}>{t}</Tx>
              <div style={{display: 'flex', width: 770, height: 104, marginTop: 14, border: `6px solid ${S.ink}`, borderRadius: 20, overflow: 'hidden', boxSizing: 'border-box'}}><div style={{width: `${(1 - v2) * 100}%`, background: '#E3C48A', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={36}>普通网页</Tx></div><div style={{width: `${v2 * 100}%`, background: S.sky, borderLeft: `6px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>{v2 > 0.3 && <Tx size={36}>数学、代码</Tx>}</div></div></B>;
          })}
        </CardP>
        <ClawdAt x={280} y={1116} s={200} anim={slap(more, 8, -4)} hop />
        <Pin x={650} y={1112} r={20} anim={slap(sub(2, 3), 6, 2)}><div style={{background: '#221B33', border: `6px solid ${S.ink}`, borderRadius: 20, padding: '16px 26px'}}><Mo size={40} color={S.yellow}>x² + 2x = 8</Mo><br /><Mo size={40} color="#7DF0B0">def f(x):</Mo></div></Pin>
      </>}
    </Sheet>
  );
};
void PillP;
