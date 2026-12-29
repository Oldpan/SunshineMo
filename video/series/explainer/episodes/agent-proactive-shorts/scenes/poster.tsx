// Covers 9:16, 3:4, 6:7 from one layout: everything sits in a 1080×1260 band centred vertically. covers.mjs renders this
// outside SceneProvider, so no Sheet / useScene here, and it has to load the fonts itself.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts} from '@atv/lib/Video';
import {
  Clawd, Dot, Ledger, MuseChar, PdfI, Pin, Pop, S, SheetId, SheetPattern, SHEETS, Tag, Title, Tx,
} from './kit';

const rot = (r: number) => ({transform: `rotate(${r}deg)`});
export const poster: React.FC<{w: number; h: number; variant?: 'A' | 'B'}> = ({w, h, variant = 'A'}) => {
  useFonts();
  const id: SheetId = variant === 'B' ? 'scale' : 'desk';
  const k = h < 1300 ? 0.93 : 1; // 6:7 is as tall as the band: leave air at the edges
  const y = (v: number) => (h - 1260) / 2 + v;
  return (
    <AbsoluteFill style={{background: SHEETS[id].bg, overflow: 'hidden'}}>
      <SheetPattern id={id} w={w} h={h} />
      <AbsoluteFill style={{transform: `scale(${k})`, transformOrigin: `${w / 2}px ${h / 2}px`}}>
      <Title x={560} y={y(166)} size={136} anim={rot(-1.5)}>你没叫 Agent</Title>
      <Pin x={540} y={y(356)} r={54} anim={rot(1.2)}><div style={{background: S.yellow, border: `9px solid ${S.ink}`, borderRadius: 54, padding: '8px 50px 16px 50px'}}><Tx size={118}>它该不该来？</Tx></div></Pin>
      {/* series tag: same corner on every episode's cover */}
      <Pin x={180} y={y(32)} r={27} anim={rot(-7)}><Tag bg={S.ink} color="#fff" size={54}>第 11 集</Tag></Pin>
      {[0, 1, 2].map((i) => <Pin key={i} x={150 + i * 36} y={y(620 + i * 26)} o={5} anim={rot(-8 + i * 7)}><PdfI w={150} /></Pin>)}
      <Pin x={680} y={y(684)} r={26} o={6} anim={rot(1.2)}><Ledger w={620} h={420} n={3} rows={4} f={0} size={56} /></Pin>
      <Pin x={225} y={y(842)} o={6}><MuseChar pose="wave" w={230} /></Pin>
      <Pin x={440} y={y(1062)} r={44} o={6} anim={rot(-1.8)}><Pop w={700} size={80}>要不要我替你填？</Pop></Pin>
      <Pin x={900} y={y(1076)} o={6} anim={rot(5)}><Clawd size={270} blink={false} pose={{eyes: 'open'}} /></Pin>
      <Pin x={960} y={y(462)} o={5}><Dot who="todd" w={120} /></Pin>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
