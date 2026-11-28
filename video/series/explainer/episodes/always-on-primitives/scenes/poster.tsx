// Publishing covers (16:9 1920×1080 and 3:4 1080×1440), rendered by renderer/covers.mjs at frame 0.
// prodpage look: cream dot page, huge black/terracotta headline, five primitive chips, a terracotta band with
// "z z z" (the agent is asleep most of the time) and the source. The 3:4 version is laid out again, not scaled.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts} from '@atv/lib/Video';
import {ACC, FONT_MONO, FONT_ZH, PP, PRIMS, ProdBg, Zzz} from './common';

const BIG: React.CSSProperties = {fontFamily: FONT_ZH, fontWeight: 900, letterSpacing: -4, lineHeight: 1.08};

const PrimChip: React.FC<{i: number; size: number; en?: boolean}> = ({i, size, en = false}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: size * 0.4,
      padding: `${size * 0.28}px ${size * 0.7}px ${size * 0.28}px ${size * 0.3}px`,
      borderRadius: 999,
      background: PP.card,
      border: `3px solid ${PP.ink}`,
      boxShadow: '0 6px 0 rgba(27,27,27,0.12)',
      whiteSpace: 'nowrap',
    }}
  >
    <span
      style={{
        width: size * 1.3,
        height: size * 1.3,
        borderRadius: size,
        background: ACC,
        color: '#fff',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT_MONO,
        fontWeight: 800,
        fontSize: size * 0.72,
      }}
    >
      {i + 1}
    </span>
    <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: size, color: PP.ink}}>{PRIMS[i][0]}</span>
    {en && <span style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: size * 0.62, color: PP.sub}}>{PRIMS[i][1]}</span>}
  </div>
);

const Wide: React.FC = () => (
  <AbsoluteFill>
    <ProdBg />
    {/* terracotta band on the right, flush to x=1920: the agent asleep + the source */}
    <div style={{position: 'absolute', left: 1540, top: 0, width: 380, height: 1080, background: ACC}} />
    <Zzz x={1645} y={300} color="#fff" size={96} />
    <div style={{position: 'absolute', left: 1574, top: 710, width: 320, color: '#fff'}}>
      <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 44, lineHeight: 1.15, whiteSpace: 'nowrap'}}>William Hu</div>
      <div style={{width: 70, height: 5, background: '#fff', margin: '22px 0'}} />
      <div style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 34, lineHeight: 1.35}}>Claude 官方长文</div>
      <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, marginTop: 10, opacity: 0.9}}>2026-11-13</div>
    </div>

    <div style={{position: 'absolute', left: 110, top: 120}}>
      <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: ACC}}>BUILDING ALWAYS-ON AGENTS</div>
      <div style={{...BIG, fontSize: 156, color: PP.ink, marginTop: 22}}>别让常驻 Agent</div>
      <div style={{...BIG, fontSize: 156, color: ACC}}>真的一直醒着</div>
      <div style={{width: 160, height: 10, background: PP.ink, margin: '40px 0 34px'}} />
      <div style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 56, color: PP.ink}}>Claude 官方拆解五个核心元语</div>
    </div>
    <div style={{position: 'absolute', left: 110, top: 830, width: 1410, display: 'flex', flexWrap: 'nowrap', gap: 16}}>
      {PRIMS.map((_, i) => (
        <PrimChip key={i} i={i} size={42} />
      ))}
    </div>
  </AbsoluteFill>
);

const Tall: React.FC = () => (
  <AbsoluteFill>
    <ProdBg />
    <div style={{position: 'absolute', left: 80, top: 110}}>
      <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, letterSpacing: 4, color: ACC}}>BUILDING ALWAYS-ON AGENTS</div>
      <div style={{...BIG, fontSize: 128, color: PP.ink, marginTop: 24}}>别让常驻</div>
      <div style={{...BIG, fontSize: 128, color: PP.ink}}>Agent</div>
      <div style={{...BIG, fontSize: 150, color: ACC}}>真的一直醒着</div>
      <div style={{width: 140, height: 10, background: PP.ink, margin: '36px 0 28px'}} />
      <div style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 52, color: PP.ink, lineHeight: 1.3}}>Claude 官方拆解五个核心元语</div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 810, width: 920, display: 'flex', flexWrap: 'wrap', gap: 22}}>
      {PRIMS.map((_, i) => (
        <PrimChip key={i} i={i} size={40} />
      ))}
    </div>
    {/* terracotta band at the bottom */}
    <div style={{position: 'absolute', left: 0, top: 1200, width: 1080, height: 240, background: ACC}} />
    <Zzz x={830} y={1080} color={ACC} size={110} />
    <div style={{position: 'absolute', left: 80, top: 1262, color: '#fff'}}>
      <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 44, lineHeight: 1.2}}>William Hu · Claude 官方长文</div>
      <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, marginTop: 10, opacity: 0.9}}>Building always-on agents · 2026-11-13</div>
    </div>
  </AbsoluteFill>
);

export const Poster: React.FC<{w: number; h: number}> = ({w, h}) => {
  useFonts();
  return h > w ? <Tall /> : <Wide />;
};
