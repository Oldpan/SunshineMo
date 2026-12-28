// Covers 9:16, 3:4, 6:7 from one layout: everything sits in a 1080×1260 band centred vertically. covers.mjs renders this
// outside SceneProvider, so no Sheet / useScene here, and it has to load the fonts itself.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts} from '@atv/lib/Video';
import {BLOCKS, Bubble, Clawd, CrossI, Dot, Mo, MuseChar, Pin, S, SheetId, SheetPattern, SHEETS, Tag, Title, Tx} from './kit';

const rot = (r: number) => ({transform: `rotate(${r}deg)`});
export const poster: React.FC<{w: number; h: number; variant?: 'A' | 'B'}> = ({w, h, variant = 'A'}) => {
  useFonts();
  const id: SheetId = variant === 'B' ? 'ring' : 'gate';
  const k = h < 1300 ? 0.93 : 1; // 6:7 is as tall as the band: leave air at the edges
  const y = (v: number) => (h - 1260) / 2 + v;
  return (
    <AbsoluteFill style={{background: SHEETS[id].bg, overflow: 'hidden'}}>
      <SheetPattern id={id} w={w} h={h} />
      <AbsoluteFill style={{transform: `scale(${k})`, transformOrigin: `${w / 2}px ${h / 2}px`}}>
      <Title x={540} y={y(142)} size={132} anim={rot(-1.5)}>怎么让模型</Title>
      <Pin x={540} y={y(372)} r={56} anim={rot(1.2)}><div style={{background: S.yellow, border: `9px solid ${S.ink}`, borderRadius: 56, padding: '4px 24px 14px 72px'}}><Tx size={150}>真的动手？</Tx></div></Pin>
      {/* series tag: same corner on every episode's cover */}
      <Pin x={172} y={y(32)} r={27} anim={rot(-7)}><Tag bg={S.ink} color="#fff" size={54}>第 4 集</Tag></Pin>
      <Pin x={206} y={y(640)} o={6}><Clawd size={280} blink={false} /></Pin>
      <Pin x={694} y={y(588)} anim={rot(1)}><Bubble size={76} tail="l">好的，改好了</Bubble></Pin>
      <Pin x={690} y={y(738)} r={32} anim={rot(-1.5)}><div style={{display: 'flex', alignItems: 'center', gap: 26, background: '#FFD0CB', border: `7px solid ${S.ink}`, borderRadius: 32, padding: '16px 36px'}}><Tx size={56}>日历还是</Tx><Mo size={64}>15:00</Mo><CrossI s={52} /></div></Pin>
      {BLOCKS.map((b, i) => { const x = 226 + (i % 3) * 314 + (i > 2 ? 157 : 0); return <Pin key={i} x={x} y={y(890 + Math.floor(i / 3) * 134)} r={30} anim={rot([-1.5, 1, 1.5, 1, -1.2][i])}><div style={{width: 292, height: 114, background: b.c, border: `7px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={54}>{b.t}</Tx></div></Pin>; })}
      <Pin x={138} y={y(1090)} o={5}><MuseChar pose="wave" w={170} /></Pin>
      <Pin x={948} y={y(1080)} o={5}><Dot who="alfred" w={150} /></Pin>
      <Pin x={540} y={y(1182)} r={30} anim={rot(-0.8)}><Tag bg={S.ink} color="#fff" size={47}>五块，搭一个最小的 Harness</Tag></Pin>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
