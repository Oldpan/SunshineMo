// Covers 9:16, 3:4, 6:7 from one layout: everything sits in a 1080×1260 band centred vertically. covers.mjs renders this
// outside SceneProvider, so no Sheet / useScene here, and it has to load the fonts itself.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts} from '@atv/lib/Video';
import {Card, Clawd, Dot, Mo, MuseChar, Pin, S, SheetId, SheetPattern, SHEETS, Tag, Title, Tok, Tx} from './kit';

const rot = (r: number) => ({transform: `rotate(${r}deg)`});
const ROWS: [string, number, string][] = [['to', 0.32, '32%'], ['as', 0.05, '5%'], ['how', 0.012, '1%']];
export const poster: React.FC<{w: number; h: number; variant?: 'A' | 'B'}> = ({w, h, variant = 'A'}) => {
  useFonts();
  const id: SheetId = variant === 'B' ? 'eyes' : 'domino';
  const k = h < 1300 ? 0.93 : 1; // 6:7 is as tall as the band: leave air at the edges
  const y = (v: number) => (h - 1260) / 2 + v;
  return (
    <AbsoluteFill style={{background: SHEETS[id].bg, overflow: 'hidden'}}>
      <SheetPattern id={id} w={w} h={h} />
      <AbsoluteFill style={{transform: `scale(${k})`, transformOrigin: `${w / 2}px ${h / 2}px`}}>
      <Pin x={540} y={y(146)} r={60} anim={rot(-2)}><div style={{background: S.yellow, border: `9px solid ${S.ink}`, borderRadius: 60, padding: '4px 56px 14px'}}><Tx size={176}>大模型</Tx></div></Pin>
      {/* series tag: same corner on every episode's cover */}
      <Pin x={172} y={y(32)} r={27} anim={rot(-7)}><Tag bg={S.ink} color="#fff" size={54}>第 2 集</Tag></Pin>
      <Title x={540} y={y(370)} size={136} anim={rot(-1.5)}>怎么工作？</Title>
      {['The', 'class', 'was', 'about'].map((t, i) => <Pin key={t} x={[140, 328, 508, 698][i]} y={y(556)} r={22} anim={rot([-3, 2, -2, 1.5][i])}><Tok size={56} w={[152, 194, 144, 216][i]}>{t}</Tok></Pin>)}
      <Pin x={906} y={y(556)} r={22} anim={rot(4)}><Tok size={72} w={148} bg={S.tomato} color="#fff">？</Tok></Pin>
      <Pin x={600} y={y(830)} r={44} anim={rot(0.6)}><Card w={760} h={388} r={44}>
        {ROWS.map(([t, p, n], i) => <div key={t} style={{position: 'absolute', left: 130, top: 34 + i * 110, display: 'flex', alignItems: 'center', gap: 20}}><Tok size={50} w={140} bg={i ? '#fff' : S.yellow}>{t}</Tok><div style={{width: Math.max(18, 860 * p), height: 62, background: i ? '#FFB3AA' : S.tomato, border: `7px solid ${S.ink}`, borderRadius: 16, boxSizing: 'border-box'}} /><Mo size={64}>{n}</Mo></div>)}
      </Card></Pin>
      <Pin x={184} y={y(846)} o={6}><Clawd size={300} blink={false} /></Pin>
      <Pin x={150} y={y(1090)} o={5}><MuseChar pose="wave" w={180} /></Pin>
      <Pin x={924} y={y(1082)} o={5}><Dot who="todd" w={166} /></Pin>
      <Pin x={540} y={y(1184)} r={27} anim={rot(-1)}><Tag bg="#fff" size={54}>从猜下一个词，讲到上下文</Tag></Pin>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
