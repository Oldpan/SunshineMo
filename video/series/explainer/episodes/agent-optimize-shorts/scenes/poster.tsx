// Covers 9:16, 3:4, 6:7 from one layout: everything sits in a 1080×1260 band centred vertically. covers.mjs renders this
// outside SceneProvider, so no Sheet / useScene here, and it has to load the fonts itself.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts} from '@atv/lib/Video';
import {Arr, C, Clawd, Dot, MuseChar, Of20, Pin, Prompt, Robot, S, SheetId, SheetPattern, SHEETS, Tag, Title, Tx} from './kit';

const rot = (r: number) => ({transform: `rotate(${r}deg)`});
export const poster: React.FC<{w: number; h: number; variant?: 'A' | 'B'}> = ({w, h, variant = 'A'}) => {
  useFonts();
  const id: SheetId = variant === 'B' ? 'school' : 'mail';
  const k = h < 1300 ? 0.93 : 1; // 6:7 is as tall as the band: leave air at the edges
  const y = (v: number) => (h - 1260) / 2 + v;
  return (
    <AbsoluteFill style={{background: SHEETS[id].bg, overflow: 'hidden'}}>
      <SheetPattern id={id} w={w} h={h} />
      <AbsoluteFill style={{transform: `scale(${k})`, transformOrigin: `${w / 2}px ${h / 2}px`}}>
      <Title x={560} y={y(146)} size={128} anim={rot(-1.5)}>Agent 老出错</Title>
      <Pin x={540} y={y(350)} r={54} anim={rot(1.2)}><div style={{background: S.yellow, border: `9px solid ${S.ink}`, borderRadius: 54, padding: '8px 14px 16px 50px'}}><Tx size={96}>改提示词还是训练？</Tx></div></Pin>
      {/* series tag: same corner on every episode's cover */}
      <Pin x={172} y={y(32)} r={27} anim={rot(-7)}><Tag bg={S.ink} color="#fff" size={54}>第 7 集</Tag></Pin>
      {/* the scores belong to a small model, so an unbranded robot carries them; the mascots stand together, away from both sides */}
      <Pin x={225} y={y(600)} o={6} anim={rot(-2)}><Robot w={210} f={0} mood="dizzy" c={C.small} /></Pin>
      <Pin x={225} y={y(790)} r={34} anim={rot(-2)}><div style={{background: '#FFE1DD', border: `7px solid ${S.ink}`, borderRadius: 34, padding: '0 30px 8px'}}><Of20 n={11} size={104} /></div></Pin>
      <Pin x={855} y={y(600)} o={6} anim={rot(2)}><Robot w={210} f={0} c={C.small} /></Pin>
      <Pin x={855} y={y(790)} r={34} anim={rot(2)}><div style={{background: '#DDF8EA', border: `7px solid ${S.ink}`, borderRadius: 34, padding: '0 30px 8px'}}><Of20 n={20} size={104} /></div></Pin>
      <Pin x={540} y={y(640)} r={24} anim={rot(-2)}><Prompt w={270} h={330} size={30} lines={[]} ghost={8} mark={4} /></Pin>
      <Arr x1={424} y1={y(846)} x2={660} y2={y(846)} bend={-0.16} w={20} color={S.tomato} under="#fff" />
      <Pin x={540} y={y(934)} r={30} anim={rot(-0.8)}><Tag bg={S.ink} color="#fff" size={56}>只改了提示词</Tag></Pin>
      <Pin x={300} y={y(1120)} o={6}><Clawd size={210} blink={false} pose={{eyes: 'open'}} /></Pin>
      <Pin x={545} y={y(1116)} o={6}><Dot who="todd" w={190} /></Pin>
      <Pin x={790} y={y(1108)} o={6}><MuseChar pose="wave" w={200} /></Pin>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
