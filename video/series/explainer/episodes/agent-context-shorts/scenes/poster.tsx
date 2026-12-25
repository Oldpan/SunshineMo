// Covers 9:16, 3:4, 6:7 from one layout: everything sits in a 1080×1260 band centred vertically. covers.mjs renders this
// outside SceneProvider, so no Sheet / useScene here, and it has to load the fonts itself.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts} from '@atv/lib/Video';
import {Arr, Clawd, COL, Dot, Mo, MuseChar, Pin, S, SheetId, SheetPattern, SHEETS, Tag, Title, Tx, Want} from './kit';

const rot = (r: number) => ({transform: `rotate(${r}deg)`});
const ROWS: [keyof typeof COL, number][] = [['ai', 26], ['res', 84], ['ai', 26], ['res', 96], ['me', 30], ['res', 84], ['ai', 26], ['res', 84]];
export const poster: React.FC<{w: number; h: number; variant?: 'A' | 'B'}> = ({w, h, variant = 'A'}) => {
  useFonts();
  const id: SheetId = variant === 'B' ? 'tape' : 'split';
  const k = h < 1300 ? 0.93 : 1; // 6:7 is as tall as the band: leave air at the edges
  const y = (v: number) => (h - 1260) / 2 + v;
  return (
    <AbsoluteFill style={{background: SHEETS[id].bg, overflow: 'hidden'}}>
      <SheetPattern id={id} w={w} h={h} />
      <AbsoluteFill style={{transform: `scale(${k})`, transformOrigin: `${w / 2}px ${h / 2}px`}}>
      <Title x={540} y={y(142)} size={140} anim={rot(-1.5)}>对话太长</Title>
      <Pin x={540} y={y(368)} r={56} anim={rot(1.2)}><div style={{background: S.yellow, border: `9px solid ${S.ink}`, borderRadius: 56, padding: '4px 40px 14px 48px'}}><Tx size={134}>装不下怎么办</Tx></div></Pin>
      {/* series tag: same corner on every episode's cover */}
      <Pin x={172} y={y(32)} r={27} anim={rot(-7)}><Tag bg={S.ink} color="#fff" size={54}>第 5 集</Tag></Pin>
      <Pin x={722} y={y(790)} r={32} anim={rot(0.6)}><div style={{width: 500, height: 480, boxSizing: 'border-box', background: '#fff', border: `8px solid ${S.tomato}`, borderRadius: 32, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 7}}>
        {ROWS.map(([c, hh], i) => <div key={i} style={{height: hh, flex: 'none', background: COL[c], border: `5px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{c === 'res' && <Tx size={44}>工具返回的结果</Tx>}</div>)}
      </div></Pin>
      <Pin x={264} y={y(676)} r={14} anim={rot(-9)} o={6}><Want w={430} size={46} /></Pin>
      <Arr x1={668} y1={y(556)} x2={446} y2={y(566)} bend={0.34} w={18} color={S.tomato} under="#fff" />
      <Pin x={226} y={y(944)} o={6}><Clawd size={250} blink={false} /></Pin>
      <Pin x={396} y={y(830)} anim={rot(8)} o={5}><Mo size={130} color={S.tomato}>?</Mo></Pin>
      <Pin x={986} y={y(1104)} o={5}><Dot who="felipe" w={136} /></Pin>
      <Pin x={540} y={y(1176)} r={30} anim={rot(-0.8)}><Tag bg={S.ink} color="#fff" size={50}>Agent 每一圈，该给模型看什么</Tag></Pin>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
void MuseChar;
