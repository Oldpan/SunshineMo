// Covers 9:16, 3:4, 6:7 from one layout: everything sits in a 1080×1260 band centred vertically. covers.mjs renders this
// outside SceneProvider, so no Sheet / useScene here, and it has to load the fonts itself.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts} from '@atv/lib/Video';
import {Arr, BinI, C, Clawd, Dot, Mo, MuseChar, Pile, Pin, QI, S, SheetId, SheetPattern, SHEETS, Tag, Title, Tx} from './kit';

const rot = (r: number) => ({transform: `rotate(${r}deg)`});
export const poster: React.FC<{w: number; h: number; variant?: 'A' | 'B'}> = ({w, h, variant = 'A'}) => {
  useFonts();
  const id: SheetId = variant === 'B' ? 'check' : 'exam';
  const k = h < 1300 ? 0.93 : 1; // 6:7 is as tall as the band: leave air at the edges
  const y = (v: number) => (h - 1260) / 2 + v;
  return (
    <AbsoluteFill style={{background: SHEETS[id].bg, overflow: 'hidden'}}>
      <SheetPattern id={id} w={w} h={h} />
      <AbsoluteFill style={{transform: `scale(${k})`, transformOrigin: `${w / 2}px ${h / 2}px`}}>
      <Title x={560} y={y(146)} size={122} anim={rot(-1.5)}>考 Agent 的好题</Title>
      <Pin x={540} y={y(350)} r={54} anim={rot(1.2)}><div style={{background: S.yellow, border: `9px solid ${S.ink}`, borderRadius: 54, padding: '8px 14px 16px 50px'}}><Tx size={96}>哪儿来？多少够？</Tx></div></Pin>
      {/* series tag: same corner on every episode's cover */}
      <Pin x={172} y={y(32)} r={27} anim={rot(-7)}><Tag bg={S.ink} color="#fff" size={54}>第 8 集</Tag></Pin>
      <Pin x={225} y={y(620)} o={6} anim={rot(-2)}><Pile w={225} n={3} /></Pin>
      <Pin x={225} y={y(844)} r={34} anim={rot(-2)}><div style={{background: '#fff', border: `7px solid ${S.ink}`, borderRadius: 34, padding: '2px 26px 8px'}}><span style={{whiteSpace: 'nowrap'}}><Mo size={76}>36,884</Mo><Tx size={44} style={{display: 'inline', marginLeft: 6}}>道</Tx></span></div></Pin>
      <Arr x1={400} y1={y(640)} x2={676} y2={y(640)} bend={-0.16} w={24} color={S.tomato} under="#fff" />
      <Pin x={540} y={y(745)} o={6} anim={rot(4)}><BinI w={130} /></Pin>
      <Pin x={855} y={y(620)} o={6} anim={rot(3)}><QI w={210} mark="ok" /></Pin>
      <Pin x={855} y={y(844)} r={34} anim={rot(2)}><div style={{background: C.up, border: `7px solid ${S.ink}`, borderRadius: 34, padding: '2px 26px 8px'}}><span style={{whiteSpace: 'nowrap'}}><Mo size={76}>2,699</Mo><Tx size={44} style={{display: 'inline', marginLeft: 6}}>道</Tx></span></div></Pin>
      <Pin x={540} y={y(950)} r={30} anim={rot(-0.8)}><Tag bg={S.ink} color="#fff" size={56}>难的是留哪些</Tag></Pin>
      <Pin x={300} y={y(1124)} o={6}><Clawd size={205} blink={false} pose={{eyes: 'open'}} /></Pin>
      <Pin x={545} y={y(1122)} o={6}><Dot who="todd" w={180} /></Pin>
      <Pin x={790} y={y(1114)} o={6}><MuseChar pose="wave" w={195} /></Pin>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
