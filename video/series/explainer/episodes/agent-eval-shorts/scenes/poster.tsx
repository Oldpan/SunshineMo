// Covers 9:16, 3:4, 6:7 from one layout: everything sits in a 1080×1260 band centred vertically. covers.mjs renders this
// outside SceneProvider, so no Sheet / useScene here, and it has to load the fonts itself.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts} from '@atv/lib/Video';
import {C, Clawd, Dot, Mo, MuseChar, Pin, Robot, S, SheetId, SheetPattern, SHEETS, Tag, Title, Tx, Zzz} from './kit';

const rot = (r: number) => ({transform: `rotate(${r}deg)`});
const Col: React.FC<{x: number; y: number; t: string; n: number; bg: string; r: number; idle?: boolean}> = ({x, y, t, n, bg, r, idle}) => (
  <Pin x={x} y={y} r={44} o={6} anim={rot(r)}><div style={{width: 400, height: 500, boxSizing: 'border-box', background: bg, border: `8px solid ${S.ink}`, borderRadius: 44, position: 'relative'}}>
    <div style={{position: 'absolute', left: 98, top: 26}}><Robot w={188} f={0} mood={idle ? 'ok' : 'busy'} /></div>{idle && <div style={{position: 'absolute', left: 270, top: 24}}><Zzz f={12} s={42} /></div>}
    <div style={{position: 'absolute', left: 0, top: 236, width: 384, textAlign: 'center'}}><Tx size={54}>{t}</Tx></div>
    <div style={{position: 'absolute', left: 28, top: 318, width: 328, height: 146, boxSizing: 'border-box', background: '#fff', border: `7px solid ${S.ink}`, borderRadius: 32, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><span style={{whiteSpace: 'nowrap'}}><Mo size={128}>{n}</Mo><Tx size={60} style={{display: 'inline', marginLeft: 8}}>分</Tx></span></div>
  </div></Pin>
);
export const poster: React.FC<{w: number; h: number; variant?: 'A' | 'B'}> = ({w, h, variant = 'A'}) => {
  useFonts();
  const id: SheetId = variant === 'B' ? 'bias' : 'exam';
  const k = h < 1300 ? 0.93 : 1; // 6:7 is as tall as the band: leave air at the edges
  const y = (v: number) => (h - 1260) / 2 + v;
  return (
    <AbsoluteFill style={{background: SHEETS[id].bg, overflow: 'hidden'}}>
      <SheetPattern id={id} w={w} h={h} />
      <AbsoluteFill style={{transform: `scale(${k})`, transformOrigin: `${w / 2}px ${h / 2}px`}}>
      <Title x={560} y={y(166)} size={122} anim={rot(-1.5)}>Agent 分数涨了</Title>
      <Pin x={540} y={y(350)} r={54} anim={rot(1.2)}><div style={{background: S.yellow, border: `9px solid ${S.ink}`, borderRadius: 54, padding: '8px 26px 16px 50px'}}><Tx size={106}>它真的变强了？</Tx></div></Pin>
      {/* series tag: same corner on every episode's cover */}
      <Pin x={172} y={y(32)} r={27} anim={rot(-7)}><Tag bg={S.ink} color="#fff" size={54}>第 9 集</Tag></Pin>
      <Col x={312} y={y(716)} t="一个啥都不干" n={38} bg={C.a} r={-2} idle />
      <Col x={768} y={y(716)} t="一个真去做题" n={35} bg={C.b} r={2} />
      <Pin x={300} y={y(1124)} o={6}><Clawd size={205} blink={false} pose={{eyes: 'open'}} /></Pin>
      <Pin x={545} y={y(1122)} o={6}><Dot who="todd" w={180} /></Pin>
      <Pin x={790} y={y(1114)} o={6}><MuseChar pose="wave" w={195} /></Pin>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
