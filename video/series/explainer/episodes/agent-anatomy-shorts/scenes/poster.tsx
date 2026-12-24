// Covers 9:16, 3:4, 6:7 from one layout: everything sits in a 1080×1260 band centred vertically. covers.mjs renders this
// outside SceneProvider, so no Sheet / useScene here, and it has to load the fonts itself.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts} from '@atv/lib/Video';
import {Clawd, Dot, MuseChar, PART, Pin, S, SheetId, SheetPattern, SHEETS, Tag, Title, Tx} from './kit';

const rot = (r: number) => ({transform: `rotate(${r}deg)`});
export const poster: React.FC<{w: number; h: number; variant?: 'A' | 'B'}> = ({w, h, variant = 'A'}) => {
  useFonts();
  const id: SheetId = variant === 'B' ? 'kitchen' : 'loop';
  const k = h < 1300 ? 0.93 : 1; // 6:7 is as tall as the band: leave air at the edges
  const y = (v: number) => (h - 1260) / 2 + v;
  const cx = 540, cy = y(800), rx = 330, ry = 236;
  const P = [
    {t: '推理', c: PART.think.c, x: cx, y: cy - ry, r: -2},
    {t: '工具', c: PART.tool.c, x: cx + rx, y: cy, r: 5},
    {t: '环境', c: PART.env.c, x: cx, y: cy + ry, r: 2},
    {t: '记忆', c: PART.mem.c, x: cx - rx, y: cy, r: -5},
  ];
  return (
    <AbsoluteFill style={{background: SHEETS[id].bg, overflow: 'hidden'}}>
      <SheetPattern id={id} w={w} h={h} />
      <AbsoluteFill style={{transform: `scale(${k})`, transformOrigin: `${w / 2}px ${h / 2}px`}}>
      <Pin x={540} y={y(142)} r={60} anim={rot(-2)}><div style={{background: S.tomato, border: `9px solid ${S.ink}`, borderRadius: 60, padding: '0 56px 34px'}}><Tx size={180} color="#fff">Agent</Tx></div></Pin>
      {/* series tag: same corner on every episode's cover */}
      <Pin x={172} y={y(32)} r={27} anim={rot(-7)}><Tag bg={S.ink} color="#fff" size={54}>第 1 集</Tag></Pin>
      <Title x={540} y={y(366)} size={136} anim={rot(-1.5)}>由什么组成？</Title>
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}} fill="none">
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} stroke="#fff" strokeWidth={40} /><ellipse cx={cx} cy={cy} rx={rx} ry={ry} stroke={S.ink} strokeWidth={20} />
        {[[1, -1, 32], [1, 1, 148], [-1, 1, 212], [-1, -1, 328]].map(([a, b, r]) => <path key={r} d="M-34 -28L26 0L-34 28Z" fill={S.ink} stroke="#fff" strokeWidth={7} strokeLinejoin="round" transform={`translate(${cx + a * rx * 0.72} ${cy + b * ry * 0.7}) rotate(${r})`} />)}
      </svg>
      <Pin x={cx} y={cy - 36} o={6}><Clawd size={300} blink={false} /></Pin>
      <Pin x={cx} y={cy + 98} r={28} anim={rot(-2)}><Tag bg={PART.model.c} size={56}>模型</Tag></Pin>
      {P.map((p) => <Pin key={p.t} x={p.x} y={p.y} r={41} anim={rot(p.r)}><Tag bg={p.c} size={82} style={p.t === '环境' ? {borderStyle: 'dashed'} : undefined}>{p.t}</Tag></Pin>)}
      <Pin x={150} y={y(1064)} o={5}><MuseChar pose="wave" w={190} /></Pin>
      <Pin x={922} y={y(1062)} o={5}><Dot who="alfred" w={176} /></Pin>
      <Pin x={540} y={y(1192)} r={26} anim={rot(-1)}><Tag bg="#fff" size={54}>五个部件 · 一个循环</Tag></Pin>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
