// Covers 9:16, 3:4, 6:7 from one layout: everything sits in a 1080×1260 band centred vertically. covers.mjs renders this
// outside SceneProvider, so no Sheet / useScene here, and it has to load the fonts itself.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts} from '@atv/lib/Video';
import {Arr, Bot, Bubble, Clawd, Dot, MemBox, Mo, MuseChar, Pin, S, SheetId, SheetPattern, SHEETS, Slip, Tag, Title, Tx} from './kit';

const rot = (r: number) => ({transform: `rotate(${r}deg)`});
export const poster: React.FC<{w: number; h: number; variant?: 'A' | 'B'}> = ({w, h, variant = 'A'}) => {
  useFonts();
  const id: SheetId = variant === 'B' ? 'team' : 'shelf';
  const k = h < 1300 ? 0.93 : 1; // 6:7 is as tall as the band: leave air at the edges
  const y = (v: number) => (h - 1260) / 2 + v;
  return (
    <AbsoluteFill style={{background: SHEETS[id].bg, overflow: 'hidden'}}>
      <SheetPattern id={id} w={w} h={h} />
      <AbsoluteFill style={{transform: `scale(${k})`, transformOrigin: `${w / 2}px ${h / 2}px`}}>
      <Title x={540} y={y(142)} size={140} anim={rot(-1.5)}>换个对话</Title>
      <Pin x={540} y={y(368)} r={56} anim={rot(1.2)}><div style={{background: S.yellow, border: `9px solid ${S.ink}`, borderRadius: 56, padding: '4px 40px 14px 48px'}}><Tx size={134}>它就不记得了</Tx></div></Pin>
      {/* series tag: same corner on every episode's cover */}
      <Pin x={172} y={y(32)} r={27} anim={rot(-7)}><Tag bg={S.ink} color="#fff" size={54}>第 6 集</Tag></Pin>
      <Pin x={170} y={y(620)} o={6}><MuseChar pose="wave" w={210} /></Pin>
      <Pin x={590} y={y(556)} anim={rot(-1)}><Bubble size={66} tail="l">还是老地方！</Bubble></Pin>
      <Pin x={896} y={y(752)} o={6}><Clawd size={240} blink={false} pose={{eyes: 'left'}} /></Pin>
      <Pin x={506} y={y(738)} anim={rot(1.5)}><Bubble size={60} tail="r" bg="#FFE1DD">老地方是哪儿？</Bubble></Pin>
      <Pin x={350} y={y(1010)}><MemBox w={330} t="记忆" /></Pin>
      <Pin x={350} y={y(884)} r={18} anim={rot(-4)}><Slip k="老地方" v="博尔德" w={470} h={104} size={48} /></Pin>
      <Arr x1={560} y1={y(960)} x2={800} y2={y(892)} bend={0.3} w={18} color={S.tomato} under="#fff" />
      <Pin x={660} y={y(1046)} o={5}><Bot w={118} c={S.sky} /></Pin><Pin x={800} y={y(1046)} o={5}><Bot w={118} c={S.mint} seed={2} /></Pin><Pin x={940} y={y(1046)} o={5}><Bot w={118} c={S.lilac} seed={3} /></Pin>
      <Pin x={540} y={y(1176)} r={30} anim={rot(-0.8)}><Tag bg={S.ink} color="#fff" size={50}>Agent 的记忆，和几个一起怎么分工</Tag></Pin>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
void Dot; void Mo;
