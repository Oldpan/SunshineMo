// Covers 9:16, 3:4, 6:7 from one layout: everything sits in a 1080×1260 band centred vertically. covers.mjs renders this
// outside SceneProvider, so no Sheet / useScene here, and it has to load the fonts itself.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts} from '@atv/lib/Video';
import {C, Clawd, Dot, DocI, Lens, Lines, Mo, MuseChar, Piece, Pin, S, SheetId, SheetPattern, SHEETS, Tag, TickI, Title, Tx} from './kit';

const rot = (r: number) => ({transform: `rotate(${r}deg)`});
export const poster: React.FC<{w: number; h: number; variant?: 'A' | 'B'}> = ({w, h, variant = 'A'}) => {
  useFonts();
  const id: SheetId = variant === 'B' ? 'tag' : 'map';
  const k = h < 1300 ? 0.93 : 1; // 6:7 is as tall as the band: leave air at the edges
  const y = (v: number) => (h - 1260) / 2 + v;
  return (
    <AbsoluteFill style={{background: SHEETS[id].bg, overflow: 'hidden'}}>
      <SheetPattern id={id} w={w} h={h} />
      <AbsoluteFill style={{transform: `scale(${k})`, transformOrigin: `${w / 2}px ${h / 2}px`}}>
      <Pin x={560} y={y(150)} r={60} anim={rot(-2)}><div style={{background: S.yellow, border: `9px solid ${S.ink}`, borderRadius: 60, padding: '0 66px 6px'}}><Mo size={200}>RAG</Mo></div></Pin>
      {/* series tag: same corner on every episode's cover */}
      <Pin x={172} y={y(32)} r={27} anim={rot(-7)}><Tag bg={S.ink} color="#fff" size={54}>第 3 集</Tag></Pin>
      <Title x={540} y={y(372)} size={132} anim={rot(-1.5)}>怎么查资料？</Title>
      {[[168, 560, -8], [356, 540, 4], [724, 540, -4], [912, 562, 7]].map(([x, yy, r], i) => <Pin key={x} x={x} y={y(yy)} o={5} anim={rot(r)}><DocI w={132} c={['#fff', C.word, '#fff', C.vec][i]} /></Pin>)}
      <Pin x={540} y={y(548)} o={5} anim={rot(1)}><DocI w={150} c={S.lemon} /></Pin>
      {[0, 1, 2].map((i) => <Pin key={i} x={630} y={y(716 + i * 118)} r={26} anim={rot([-1, 0.6, -0.6][i])}><Piece w={i === 1 ? 700 : 640} h={104} r={26} bg={i === 1 ? C.hit : '#fff'} pad="0 34px">
        {i === 1 ? <div style={{paddingLeft: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}><Tx size={52}>只留有用的几段</Tx><TickI s={64} /></div> : <Lines n={2} w={540} h={16} gap={18} seed={i} />}
      </Piece></Pin>)}
      <Pin x={150} y={y(836)} o={6}><Clawd size={250} blink={false} /></Pin>
      <Pin x={296} y={y(726)} o={5} anim={rot(-14)}><Lens w={150} /></Pin>
      <Pin x={150} y={y(1090)} o={5}><MuseChar pose="wave" w={180} /></Pin>
      <Pin x={924} y={y(1082)} o={5}><Dot who="alfred" w={166} /></Pin>
      <Pin x={540} y={y(1100)} r={27} anim={rot(-1)}><Tag bg="#fff" size={52}>从切块、检索</Tag></Pin>
      <Pin x={540} y={y(1196)} r={27} anim={rot(0.8)}><Tag bg={S.ink} color="#fff" size={52}>讲到 Agent 自己查</Tag></Pin>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
