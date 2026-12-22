// 1 开场 · 5 三件事 · 6 阶梯总览
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {B, bob, CardP, clamp01, Clock, ease, Gpu, grow, Head, Laptop, MacBox, Mo, Num, Phone, Pin, Pow, QwenTile, Ram, S, Server, shakeAt, Sheet, slap, Slot, Spark, TagP, TickI, TIER_C, TIERS, Tx, useBeats, useSub} from './kit';

// ------------------------------------------------------------------ 1
const STEP_W = 164;
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const BASE = 1140;
  const cols = [
    {t: '没显卡', c: S.mint, g: sub(0, 1), h: 96, I: <Server w={124} mood="ok" f={f} />, ih: 133},
    {t: '手机', c: S.pink, g: sub(0, 2), h: 136, I: <Phone w={84} mood="happy" f={f + 20} />, ih: 140},
    {t: '4GB 笔记本', c: S.lemon, g: sub(0, 3), h: 176, I: <Laptop w={150} mood="ok" f={f + 50} />, ih: 108},
    {t: '台式显卡', c: S.sky, g: sub(1, 0), h: 216, I: <Gpu w={166} mood="happy" f={f} />, ih: 103},
    {t: 'Spark', c: '#E8B93C', g: sub(1, 0) - 14, h: 256, I: <Spark w={158} mood="cool" f={f} />, ih: 88},
  ];
  return (
    <Sheet id="cream" shake={shakeAt(f, [6], 8)}>
      <Head f={f} size={86}>你的电脑能跑吗？</Head>
      <Pin x={600} y={594} r={64} anim={slap(f, 5, 2)}>
        <div style={{background: S.tomato, border: `8px solid ${S.ink}`, borderRadius: 64, padding: '0 54px 6px'}}>
          <Mo size={210} color="#fff">35B</Mo>
        </div>
      </Pin>
      <Pin x={236} y={594} r={48} anim={slap(f, 12, -8)}><QwenTile s={190} /></Pin>
      <Pow x={600} y={594} f={f - 8} r0={260} r1={400} />
      {cols.map((d, i) => {
        const x = 540 + (i - 2) * (STEP_W + 8);
        const up = ease(d.g, 0, 12);
        const h = d.h * up;
        return (
          <React.Fragment key={d.t}>
            <Slot x={x - STEP_W / 2} y={BASE - d.h} w={STEP_W} h={d.h} r={18} f={f - 14 - i * 4} gone={d.g - 4} />
            {up > 0 && (
              <div style={{position: 'absolute', left: x - STEP_W / 2, top: BASE - h, width: STEP_W, height: h, background: d.c, border: `6px solid ${S.ink}`, borderRadius: 18, boxSizing: 'border-box', boxShadow: '0 0 0 4px #fff, 0 9px 10px rgba(43,33,64,0.28)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 12, overflow: 'hidden'}}>
                <Tx size={27}>{d.t}</Tx>
              </div>
            )}
            <Pin x={x} y={BASE - d.h - d.ih / 2 + 2 + bob(f, 3, 60, i * 11)} anim={slap(d.g, 5, i % 2 ? 3 : -3)}>{d.I}</Pin>
          </React.Fragment>
        );
      })}
      {b[2] >= 0 && ['为什么这么省', '11 档速度', '四条建议'].map((t, i) => (
        <TagP key={t} x={[250, 552, 826][i]} y={1210} size={36} bg={[S.sky, S.yellow, S.lilac][i]} anim={slap(sub(2, i), 0, i % 2 ? 2 : -2)}>{t}</TagP>
      ))}
    </Sheet>
  );
};

// ------------------------------------------------------------------ 5
export const Three: React.FC = () => {
  const f = useCurrentFrame();
  const sub = useSub();
  const Q = [
    {k: '显存', q: '能放下多少专家', c: S.sky, I: <Gpu w={236} mood="ok" f={f} />},
    {k: '内存', q: '放不放得下剩下的', c: S.mint, I: <Ram w={220} />},
    {k: '最长输入', q: '你愿意等多久', c: S.peach, I: <Clock s={176} t={f / 90} />},
  ];
  return (
    <Sheet id="ask">
      <Head f={f} size={78}>选方案先看三件事</Head>
      {Q.map((d, i) => {
        const g = sub(0, i + 1);
        return (
          <React.Fragment key={d.k}>
            <Slot x={110} y={484 + i * 258} w={860} h={226} r={36} f={f - 10 - i * 6} gone={g}><B x={28} y={26}><Num n={i + 1} s={72} /></B></Slot>
            <CardP x={110} y={484 + i * 258} w={860} h={226} bg={d.c} r={36} anim={slap(g, 0, i % 2 ? 1.2 : -1.2, 1.3)}>
              <B x={28} y={26}><Num n={i + 1} s={72} /></B>
              <B x={124} y={24}><Tx size={76}>{d.k}</Tx></B>
              <B x={124} y={132}><Tx size={42} w={800}>{d.q}？</Tx></B>
            </CardP>
            <Pin x={826} y={597 + i * 258 + bob(f, 4, 56, i * 17)} anim={slap(g, 8, i % 2 ? -5 : 5)}>{d.I}</Pin>
          </React.Fragment>
        );
      })}
    </Sheet>
  );
};

// ------------------------------------------------------------------ 6
export const Ladder: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const at = (i: number) => (i < 2 ? sub(0, 1) - i * 12 : i < 9 ? sub(0, 2) - (i - 2) * 6 : sub(0, 3) - (i - 9) * 14);
  const warn = b[1] >= 0 ? sub(1, 1) : -99;
  const icon: Record<number, React.ReactNode> = {
    0: <Server w={56} f={f} />, 1: <Phone w={38} mood="happy" f={f} />, 3: <Laptop w={84} mood="sweat" f={f} />, 6: <Gpu w={96} f={f} />, 8: <Gpu w={96} mood="cool" bg={S.lilac} f={f} />, 9: <MacBox w={70} mood="ok" f={f} />, 10: <Spark w={90} f={f} />,
  };
  return (
    <Sheet id="dark" shake={shakeAt(f, [f - warn + 4], 8)}>
      <Head f={f} size={78}>硬件分成 11 档</Head>
      {TIERS.map((t, i) => {
        const g = at(i);
        const x = 100 + i * 36;
        const w = 860 - i * 36;
        const s = clamp01(g / 6);
        return (
          <React.Fragment key={t}>
          <Slot x={x} y={1178 - i * 71} w={w} h={62} r={20} f={f - 10 - i * 4} gone={g} dark />
          <div style={{position: 'absolute', left: x, top: 1178 - i * 71, width: w, height: 62, ...grow(g, 0, 0.7), opacity: s, transformOrigin: 'left center'}}>
            <div style={{position: 'absolute', inset: 0, background: TIER_C[i], border: `5px solid ${S.ink}`, borderRadius: 20, boxSizing: 'border-box', boxShadow: '0 0 0 4px #fff', display: 'flex', alignItems: 'center', gap: 16, paddingLeft: 14}}>
              <Num n={i + 1} s={42} />
              <Tx size={36}>{t}</Tx>
            </div>
            {icon[i] && <div style={{position: 'absolute', right: 66, top: 31, width: 0, height: 0}}><div style={{position: 'absolute', transform: 'translate(-50%,-50%)'}}>{icon[i]}</div></div>}
          </div>
          </React.Fragment>
        );
      })}
      {warn >= 0 && <TagP x={540} y={820} size={66} bg={S.tomato} color="#fff" anim={slap(warn, 0, -4, 1.9)}>测法不同，别直接比快慢</TagP>}
      <Pow x={540} y={820} f={warn - 3} r0={330} r1={520} color="#fff" n={14} />
    </Sheet>
  );
};
void TickI;
