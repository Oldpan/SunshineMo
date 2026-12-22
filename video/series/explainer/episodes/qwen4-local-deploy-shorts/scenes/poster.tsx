// Covers: 9:16, 3:4 and 6:7 from one layout in the sticker look. Everything sits in a 1080×1260 band centred vertically.
// covers.mjs renders this outside SceneProvider, so no Sheet / useScene here, and it has to load the fonts itself.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts} from '@atv/lib/Video';
import {Gpu, GOLD, Laptop, MacBox, Mo, Phone, Pin, QwenTile, S, Server, SheetId, SheetPattern, SHEETS, Spark, Tag, Title, Tx} from './kit';

const rot = (r: number) => ({transform: `rotate(${r}deg)`});
export const poster: React.FC<{w: number; h: number; variant?: 'A' | 'B'}> = ({w, h, variant = 'A'}) => {
  useFonts();
  const id: SheetId = variant === 'B' ? 'dark' : 'model';
  const top = (h - 1260) / 2;
  const y = (v: number) => top + v;
  const steps = [
    {t: '没显卡', c: S.mint, h: 140, I: <Server w={136} mood="sweat" />, ih: 146},
    {t: '手机', c: S.pink, h: 190, I: <Phone w={92} mood="happy" />, ih: 153},
    {t: '笔记本', c: S.lemon, h: 240, I: <Laptop w={164} mood="ok" f={40} />, ih: 118},
    {t: '显卡', c: S.sky, h: 290, I: <Gpu w={184} mood="happy" />, ih: 114},
    {t: 'Mac', c: S.lilac, h: 340, I: <MacBox w={140} mood="happy" />, ih: 131},
    {t: 'Spark', c: GOLD, h: 390, I: <Spark w={176} mood="cool" />, ih: 99},
  ];
  return (
    <AbsoluteFill style={{background: SHEETS[id].bg, overflow: 'hidden'}}>
      <SheetPattern id={id} w={w} h={h} />
      <Pin x={148} y={y(170)} r={46} anim={rot(-8)}><QwenTile s={190} /></Pin>
      <Pin x={484} y={y(168)} r={64} anim={rot(-2)}>
        <div style={{background: S.tomato, border: `8px solid ${S.ink}`, borderRadius: 64, padding: '0 38px 8px'}}><Mo size={200} color="#fff">35B</Mo></div>
      </Pin>
      <Title x={862} y={y(176)} size={112} anim={rot(4)}>大模型</Title>
      <Title x={552} y={y(398)} size={120} anim={rot(-1.5)}>你的电脑能跑吗？</Title>
      {steps.map((d, i) => {
        const x = 130 + i * 164;
        return (
          <React.Fragment key={d.t}>
            <div style={{position: 'absolute', left: x - 78, top: y(1110) - d.h, width: 156, height: d.h, background: d.c, border: `7px solid ${S.ink}`, borderRadius: 22, boxSizing: 'border-box', boxShadow: '0 0 0 5px #fff, 0 9px 10px rgba(43,33,64,0.28)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 18}}><Tx size={40}>{d.t}</Tx></div>
            <Pin x={x} y={y(1110) - d.h - d.ih / 2 + 2} anim={rot(i % 2 ? 4 : -4)}>{d.I}</Pin>
          </React.Fragment>
        );
      })}
      <Pin x={540} y={y(1180)} r={26} anim={rot(-1)}><Tag bg={S.yellow} size={50}>Qwen4 本地部署 · 11 档硬件实测</Tag></Pin>
    </AbsoluteFill>
  );
};
