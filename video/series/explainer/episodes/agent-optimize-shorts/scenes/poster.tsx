// Covers 9:16, 3:4, 6:7 from one layout: everything sits in a 1080×1260 band centred vertically. covers.mjs renders this
// outside SceneProvider, so no Sheet / useScene here, and it has to load the fonts itself.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts} from '@atv/lib/Video';
import {Arr, Bubble, C, Clawd, Mails, MuseChar, Of20, Pin, Prompt, Robot, S, SheetId, SheetPattern, SHEETS, Tag, Title, Tx} from './kit';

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
      <Title x={560} y={y(142)} size={140} anim={rot(-1.5)}>它老出错</Title>
      <Pin x={540} y={y(368)} r={56} anim={rot(1.2)}><div style={{background: S.yellow, border: `9px solid ${S.ink}`, borderRadius: 56, padding: '6px 40px 16px 44px'}}><Tx size={104}>改提示词还是训练？</Tx></div></Pin>
      {/* series tag: same corner on every episode's cover */}
      <Pin x={172} y={y(32)} r={27} anim={rot(-7)}><Tag bg={S.ink} color="#fff" size={54}>第 7 集</Tag></Pin>
      <Pin x={250} y={y(690)} o={6} anim={rot(-2)}><Mails g={99} w={68} gap={14} /></Pin>
      <Pin x={250} y={y(860)} r={34} anim={rot(-2)}><div style={{background: '#FFE1DD', border: `7px solid ${S.ink}`, borderRadius: 34, padding: '0 30px 8px'}}><Of20 n={11} size={92} /></div></Pin>
      <Pin x={830} y={y(690)} o={6} anim={rot(2)}><Mails g={99} all w={68} gap={14} /></Pin>
      <Pin x={830} y={y(860)} r={34} anim={rot(2)}><div style={{background: '#DDF8EA', border: `7px solid ${S.ink}`, borderRadius: 34, padding: '0 30px 8px'}}><Of20 n={20} size={92} /></div></Pin>
      <Pin x={540} y={y(720)} r={24} anim={rot(-3)}><Prompt w={230} h={300} size={30} lines={[]} ghost={8} /></Pin>
      <Arr x1={452} y1={y(916)} x2={632} y2={y(916)} bend={-0.18} w={18} color={S.tomato} under="#fff" />
      {/* the scores belong to a small model, so an unbranded robot stands under them; the mascots only frame the tag line */}
      <Pin x={150} y={y(1024)} o={6}><Robot w={150} f={0} mood="dizzy" c={C.small} /></Pin>
      <Pin x={930} y={y(1024)} o={6}><Robot w={150} f={0} c={C.small} /></Pin>
      <Pin x={122} y={y(1190)} o={6}><Clawd size={150} blink={false} pose={{eyes: 'open'}} /></Pin>
      <Pin x={958} y={y(1184)} o={6}><MuseChar pose="wave" w={132} /></Pin>
      <Pin x={540} y={y(1032)} anim={rot(1)}><Bubble size={60} tail="r" bg={C.prompt}>只改了一段话</Bubble></Pin>
      <Pin x={540} y={y(1176)} r={30} anim={rot(-0.8)}><Tag bg={S.ink} color="#fff" size={50}>怎么让 Agent 越用越准</Tag></Pin>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
