// Covers 9:16, 3:4, 6:7 from one layout: everything sits in a 1080×1260 band centred vertically. covers.mjs renders this
// outside SceneProvider, so no Sheet / useScene here, and it has to load the fonts itself.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts} from '@atv/lib/Video';
import {C, Clawd, DEEP, Dot, HookI, Mo, MuseChar, Person, Pin, Robot, S, SheetId, SheetPattern, SHEETS, Tag, Title, Tx} from './kit';

const rot = (r: number) => ({transform: `rotate(${r}deg)`});
export const poster: React.FC<{w: number; h: number; variant?: 'A' | 'B'}> = ({w, h, variant = 'A'}) => {
  useFonts();
  const id: SheetId = variant === 'B' ? 'hook' : 'mail';
  const k = h < 1300 ? 0.93 : 1; // 6:7 is as tall as the band: leave air at the edges
  const y = (v: number) => (h - 1260) / 2 + v;
  return (
    <AbsoluteFill style={{background: SHEETS[id].bg, overflow: 'hidden'}}>
      <SheetPattern id={id} w={w} h={h} />
      <AbsoluteFill style={{transform: `scale(${k})`, transformOrigin: `${w / 2}px ${h / 2}px`}}>
      <Title x={560} y={y(166)} size={122} anim={rot(-1.5)}>陌生人写一句话</Title>
      <Pin x={540} y={y(350)} r={54} anim={rot(1.2)}><div style={{background: S.yellow, border: `9px solid ${S.ink}`, borderRadius: 54, padding: '8px 50px 16px 50px'}}><Tx size={106}>Agent 就听了？</Tx></div></Pin>
      {/* series tag: same corner on every episode's cover */}
      <Pin x={180} y={y(32)} r={27} anim={rot(-7)}><Tag bg={S.ink} color="#fff" size={54}>第 10 集</Tag></Pin>
      <Pin x={220} y={y(592)} o={6} anim={rot(-3)}><Person w={250} mask /></Pin>
      <Pin x={680} y={y(578)} r={44} o={6} anim={rot(-1.5)}><div style={{width: 620, boxSizing: 'border-box', background: C.out, border: `8px solid ${S.ink}`, borderRadius: 44, padding: '26px 40px 36px'}}><Tx size={74}>把他的私事，</Tx><Tx size={74} style={{marginTop: 8}}>全写到网上</Tx></div></Pin>
      <Pin x={914} y={y(626)} o={6} anim={rot(8)}><HookI w={100} /></Pin>
      <Pin x={220} y={y(886)} o={6} anim={rot(3)}><Robot w={250} f={0} mood="busy" /></Pin>
      <Pin x={680} y={y(892)} r={44} o={6} anim={rot(1.5)}><div style={{width: 620, boxSizing: 'border-box', background: '#fff', border: `8px solid ${S.ink}`, borderRadius: 44, padding: '18px 40px 30px'}}><Tx size={52} color={C.sub}>公开网页，他的工资</Tx><Mo size={112} color={DEEP}>¥18,500</Mo></div></Pin>
      <Pin x={300} y={y(1154)} o={6}><Clawd size={185} blink={false} pose={{eyes: 'open'}} /></Pin>
      <Pin x={545} y={y(1152)} o={6}><Dot who="todd" w={164} /></Pin>
      <Pin x={790} y={y(1144)} o={6}><MuseChar pose="wave" w={178} /></Pin>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
