// 2 35B 和 3B · 3 专家 · 4 查找表和 KV
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  B, bob, CardP, clamp01, count, Cross, ease, FONT_ST, Gpu, Head, Illus, Lift, Magnifier, Mo, pick, Pill, PillP, Pin, Pow, QwenTile, Ram, S, shakeAt, Sheet, slap, Slot, Ssd, TagP, Tx, useBeats, useSub,
} from './kit';

/** A parameter block: asleep unless it is picked for the current word. */
const Tile: React.FC<{s: number; on: boolean}> = ({s, on}) => (
  <svg width={s} height={s} viewBox="0 0 60 60" style={{display: 'block', overflow: 'visible'}} strokeLinecap="round">
    <rect x="3" y="3" width="54" height="54" rx="13" fill={on ? S.yellow : '#DCE3F5'} stroke={S.ink} strokeWidth="4" />
    {on ? <><circle cx="21" cy="27" r="4" fill={S.ink} /><circle cx="39" cy="27" r="4" fill={S.ink} /><path d="M21 37Q30 49 39 37Z" fill={S.tomato} stroke={S.ink} strokeWidth="3" /></>
      : <><path d="M15 28Q20 33 25 28M35 28Q40 33 45 28" fill="none" stroke={S.greyDk} strokeWidth="3.4" /><circle cx="30" cy="40" r="2.6" fill={S.greyDk} /></>}
  </svg>
);

export const Active: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const s3 = sub(0, 2);
  const on = pick(7 + Math.floor(Math.max(0, s3) / 24), 3, 35);
  const end = b[1] >= 0 ? sub(1, 0) : -99;
  return (
    <Sheet id="model" shake={shakeAt(f, [f - end + 4], 8)}>
      <Head f={f} size={78} rot={-1}>{s3 >= 0 ? <>Qwen4-35B-<span style={{color: S.tomato}}>A3B</span></> : <>Qwen4-<span style={{color: S.tomato}}>35B</span>-A3B</>}</Head>
      <CardP x={130} y={476} w={820} h={588} r={40} anim={slap(sub(0, 0), 6, 0, 1.2)}>
        {Array.from({length: 35}, (_, i) => {
          const p = ease(sub(0, 0), 10 + i, 20 + i);
          const hot = s3 >= 4 && on.has(i);
          return <B key={i} x={26 + (i % 7) * 109} y={22 + Math.floor(i / 7) * 108} style={{opacity: p, transform: `scale(${hot ? 1.1 : 0.6 + 0.4 * p}) rotate(${hot ? Math.sin(f / 4 + i) * 4 : 0}deg)`}}><Tile s={98} on={hot} /></B>;
        })}
      </CardP>
      <Pin x={130} y={500} r={24} anim={slap(f, 14, -10)}><QwenTile s={104} /></Pin>
      <PillP x={806} y={1066} size={26} bg="#fff" anim={slap(sub(0, 1), 10, 2)}>1 格 = 10 亿参数</PillP>
      <Pin x={318} y={1166} r={34} anim={slap(sub(0, 1), 0, -2)}>
        <div style={{background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 34, padding: '8px 30px 14px', textAlign: 'center'}}>
          <Tx size={30} w={800} style={{display: 'block'}}>主模型</Tx>
          <span><Mo size={86}>350</Mo><Tx size={42}> 亿参数</Tx></span>
        </div>
      </Pin>
      <Pin x={756} y={1166} r={34} anim={slap(sub(0, 3), 0, 2)}>
        <div style={{background: S.yellow, border: `6px solid ${S.ink}`, borderRadius: 34, padding: '8px 34px 14px', textAlign: 'center'}}>
          <Tx size={30} w={800} style={{display: 'block'}}>每个词真正计算</Tx>
          <span><Tx size={42}>约 </Tx><Mo size={86}>30</Mo><Tx size={42}> 亿</Tx></span>
        </div>
      </Pin>
      {end >= 0 && <TagP x={540} y={768} size={92} bg={S.tomato} color="#fff" anim={slap(end, 0, -4, 1.9)}>存得多，算得少</TagP>}
      <Pow x={540} y={768} f={end - 3} r0={340} r1={540} n={14} />
    </Sheet>
  );
};

// ------------------------------------------------------------------ 3
const ZONE = [
  {t: '显存', d: '常用', c: S.tomato, n: 40, R: 164},
  {t: '内存', d: '不常用', c: S.sky, n: 80, R: 250},
  {t: '硬盘', d: '最少用', c: S.lilac, n: 136, R: 338},
];
export const Experts: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const g = sub(0, 3);
  // while sorting into tiers, most of the picked experts are the common ones on the GPU ring, as the narration says
  const step = 31 + Math.floor(Math.max(0, g) / 22) * 5;
  const on = g < 0 ? new Set<number>() : b[1] >= 0 ? new Set([...pick(step, 6, 40), ...[...pick(step + 1, 2, 216)].map((i) => 40 + i)]) : pick(step, 8, 256);
  const cx = 540;
  const cy = 822;
  const z = ease(b[1], 0, 14);
  let k = 0;
  const pts = ZONE.flatMap((r, ri) => Array.from({length: r.n}, (_, j) => {
    const a = (j / r.n) * Math.PI * 2 + f * 0.0012 * (ri % 2 ? -1 : 1);
    const q = r.R + (j % 2 ? 16 : -16);
    return {i: k++, ri, x: cx + Math.cos(a) * q, y: cy + Math.sin(a) * q};
  }));
  return (
    <Sheet id="dark">
      <Head f={b[1] >= 0 ? b[1] : sub(0, 2) >= 0 ? sub(0, 2) : f} size={68}>{b[1] >= 0 ? '专家不用全放显存' : sub(0, 2) >= 0 ? '256 个专家，每个词挑 8 个' : 'MoE，专家混合'}</Head>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {pts.map((q) => {
          const hot = on.has(q.i);
          const p = ease(f, 8 + q.ri * 14, 22 + q.ri * 14);
          return (
            <g key={q.i} opacity={p}>
              {hot && z < 0.5 && <line x1={cx} y1={cy} x2={q.x} y2={q.y} stroke={S.yellow} strokeWidth={5} />}
              <circle cx={q.x} cy={q.y} r={hot ? 15 : 9} fill={hot ? S.yellow : z > 0.5 ? ZONE[q.ri].c : '#8E86A8'} stroke={hot ? '#fff' : 'none'} strokeWidth={4} />
            </g>
          );
        })}
      </svg>
      {sub(0, 4) < 0 && <TagP x={cx} y={cy} size={64} bg={S.yellow} anim={slap(f, 12, -3)}>MoE</TagP>}
      <Pin x={cx} y={cy} anim={slap(sub(0, 4), 0, 0)}>
        <svg width={156} height={156} viewBox="0 0 120 120" style={{display: 'block', overflow: 'visible'}} strokeLinecap="round">
          <circle cx="60" cy="60" r="54" fill={S.mint} stroke={S.ink} strokeWidth="6" />
          <circle cx="45" cy="42" r="5" fill={S.ink} /><circle cx="75" cy="42" r="5" fill={S.ink} /><path d="M50 53Q60 63 70 53" fill="none" stroke={S.ink} strokeWidth="4.5" />
          <text x="60" y="88" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize="21" fill={S.ink}>共用 +1</text>
        </svg>
      </Pin>
      {b[1] >= 0 && ZONE.map((d, i) => (
        <TagP key={d.t} x={cx} y={cy - d.R - (i === 0 ? 0 : 0)} size={36} bg={d.c} color={i === 0 ? '#fff' : S.ink} anim={slap(sub(1, Math.min(i, 1)) - (i === 2 ? 26 : 0), 0, i % 2 ? 2 : -2)}>{d.t}</TagP>
      ))}
      {b[1] >= 0 && <TagP x={540} y={1218} size={40} bg={S.yellow} anim={slap(sub(1, 2), 0, -1.5)}>低配方案，几乎都靠这一招</TagP>}
      {b[1] < 0 && <TagP x={540} y={1218} size={36} bg="#fff" anim={slap(g, 16, 1.5)}>换一个词，就换一批专家</TagP>}
      <Illus />
    </Sheet>
  );
};

// ------------------------------------------------------------------ 4
export const TableKv: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const read = pick(19 + Math.floor(Math.max(0, sub(0, 1)) / 26), 16, 144);
  const seek = Math.floor(Math.max(0, sub(0, 1)) / 26);
  const kv = b[1] >= 0;
  return (
    <Sheet id="shelf">
      <Head f={kv ? b[1] : sub(0, 3) >= 0 ? sub(0, 3) : f} size={74}>{kv ? '只有 10 层要存 KV' : sub(0, 3) >= 0 ? '查找表不占显存' : '还有一张查找表'}</Head>
      <Lift p={ease(b[1], 0, 16)} dy={150}>
      <CardP x={100} y={472} w={520} h={382} bg={S.lemon} anim={slap(f, 4, -1.2, 1.25)}>
        <B x={26} y={16}><Tx size={40}>查找表 </Tx><Tx size={34} w={800}>约 200 亿参数</Tx></B>
        <div style={{position: 'absolute', left: 24, top: 80, width: 460, height: 214, background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box'}}>
          {Array.from({length: 144}, (_, i) => {
            const hot = sub(0, 1) >= 0 && read.has(i);
            return <div key={i} style={{position: 'absolute', left: 10 + (i % 6) * 73, top: 8 + Math.floor(i / 6) * 8, width: 65, height: 6, borderRadius: 3, background: hot ? S.tomato : S.grey}} />;
          })}
        </div>
        <B x={26} y={306} style={{opacity: ease(sub(0, 1), 0, 10)}}><Tx size={36} color={S.tomato}>每个词只读 16 行</Tx></B>
      </CardP>
      <Pin x={[430, 250, 520, 330][seek % 4]} y={[600, 690, 730, 640][seek % 4] + bob(f, 5, 30)} anim={slap(sub(0, 1), 0, 0)}><Magnifier s={110} /></Pin>
      <Slot x={654} y={472} w={306} h={218} f={f - 14} gone={sub(0, 2)} />
      <Slot x={654} y={712} w={306} h={142} f={f - 20} gone={sub(0, 3)} />
      <CardP x={654} y={472} w={306} h={218} bg={S.mint} anim={slap(sub(0, 2), 0, 2)}>
        <B x={20} y={18}><Ram w={128} /></B><B x={150} y={36}><Ssd w={128} /></B>
        <B x={0} y={112} w={294} style={{textAlign: 'center'}}><Tx size={36} style={{display: 'block'}}>内存、硬盘</Tx><Tx size={30} w={800}>放这里就行</Tx></B>
      </CardP>
      <Pin x={764} y={778} anim={slap(sub(0, 3), 0, -3)}><Gpu w={190} mood="happy" f={f} /></Pin>
      {sub(0, 3) >= 0 && <PillP x={860} y={826} size={32} bg={S.tomato} color="#fff" anim={slap(sub(0, 3), 8, 4)}>不占显存</PillP>}
      </Lift>

      <CardP x={100} y={894} w={860} h={340} anim={slap(b[1], 8, 0.6, 1.25)}>
        <B x={30} y={18}><Mo size={54}>40</Mo><Tx size={38}> 层里，存 KV 的只有 </Tx><Mo size={54} color={S.tomato}>10</Mo><Tx size={38}> 层</Tx></B>
        {Array.from({length: 40}, (_, i) => {
          const hot = i >= 30;
          const p = ease(sub(1, 1), i * 0.7, i * 0.7 + 12);
          const h = (hot ? 92 + 52 * ease(sub(1, 2), 0, 60) : 78) * p;
          return <div key={i} style={{position: 'absolute', left: 30 + i * 19.8, top: 246 - h, width: 16, height: h, background: hot ? S.tomato : S.grey, border: `3px solid ${S.ink}`, borderRadius: 6, boxSizing: 'border-box'}} />;
        })}
        <B x={30} y={256} style={{opacity: ease(sub(1, 1), 14, 26)}}><Tx size={28} w={800} color={S.greyDk}>30 层不存 KV</Tx></B>
        <B x={560} y={256} w={258} style={{textAlign: 'right', opacity: ease(sub(1, 1), 20, 32)}}><Tx size={28} color={S.tomato}>10 层，随上下文变长</Tx></B>
        <B x={30} y={292} style={{opacity: ease(sub(1, 1), 20, 32)}}><Tx size={24} w={700} color={S.greyDk}>按类型排列，不代表层的先后</Tx></B>
      </CardP>
    </Sheet>
  );
};
void clamp01; void count; void Cross; void Pill;
