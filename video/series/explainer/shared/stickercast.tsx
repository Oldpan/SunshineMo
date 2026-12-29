// Cast and small parts every episode of the 从零搭 Agent season uses on top of stickersheet.tsx: the mascots pinned as
// stickers, the unbranded Robot / Person for real incidents, an app window and a moving flow line. Lifted from
// agent-anatomy-shorts (episode 1); first reused by llm-inside-shorts (episode 2).
// Season rules: mascots only play roles and the page says so; a real incident or attack uses Robot and Person, never a
// product's mascot.
import React from 'react';
import {Clawd, ClawdPose, Dot, DotName, MuseChar} from './mascots';
import {bob, clamp01, Pin, S, Tx} from './stickersheet';

export {Clawd, Dot, MuseChar};
export type {ClawdPose, DotName};

// ------------------------------------------------------------------ cast
export const ClawdAt: React.FC<{x: number; y: number; s?: number; pose?: ClawdPose; anim?: React.CSSProperties; hop?: boolean; wave?: number; flip?: boolean; seed?: number}> = ({x, y, s = 200, pose, anim, hop, wave, flip, seed = 1}) => (
  <Pin x={x} y={y} anim={anim} o={5}><div style={{transform: flip ? 'scaleX(-1)' : undefined}}><Clawd size={s} pose={pose} hop={hop} wave={wave} seed={seed} /></div></Pin>
);
export const DotAt: React.FC<{who: DotName; x: number; y: number; w?: number; anim?: React.CSSProperties; f?: number}> = ({who, x, y, w = 150, anim, f = 0}) => <Pin x={x} y={y + bob(f, 4, 58, w)} anim={anim} o={4}><Dot who={who} w={w} /></Pin>;
/** Muse is a half figure: `y` is the centre; the flat bottom edge should sit on a card edge. */
export const MuseAt: React.FC<{x: number; y: number; w?: number; anim?: React.CSSProperties; flip?: boolean}> = ({x, y, w = 190, anim, flip}) => <Pin x={x} y={y} anim={anim} o={4}><div style={{transform: flip ? 'scaleX(-1)' : undefined}}><MuseChar pose="wave" w={w} /></div></Pin>;

export type D = {w?: number; f?: number};
export const L = {stroke: S.ink, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export const box = (w: number, vw: number, vh: number, kids: React.ReactNode) => <svg width={w} height={(w * vh) / vw} viewBox={`0 0 ${vw} ${vh}`} style={{display: 'block', overflow: 'visible'}}>{kids}</svg>;
/** Unbranded robot, for real incidents and attack papers. */
export const Robot: React.FC<D & {mood?: 'ok' | 'busy' | 'dizzy'; c?: string}> = ({w = 180, f = 0, mood = 'ok', c = '#B9C6DB'}) => box(w, 140, 150, <>
  <path d="M70 22V8" {...L} /><circle cx="70" cy="8" r="7" fill={mood === 'ok' ? S.green : S.tomato} {...L} strokeWidth={4} />
  <rect x="20" y="22" width="100" height="74" rx="22" fill={c} {...L} />
  <rect x="32" y="36" width="76" height="44" rx="14" fill={S.ink} />
  {mood === 'dizzy' ? [52, 88].map((x) => <path key={x} d={`M${x - 8} 50L${x + 8} 66M${x + 8} 50L${x - 8} 66`} stroke={S.yellow} strokeWidth="5" strokeLinecap="round" />)
    : [52, 88].map((x) => <rect key={x} x={x - 6} y={f % 96 > 91 ? 57 : 49} width="12" height={f % 96 > 91 ? 4 : 18} rx="5" fill={mood === 'busy' ? S.yellow : '#7DF0FF'} />)}
  <rect x="38" y="100" width="64" height="38" rx="12" fill={c} {...L} />
  <path d={`M38 112Q20 ${112 + bob(f, 6, 22)} 14 ${126 + bob(f, 6, 22)}M102 112Q120 ${112 - bob(f, 6, 22)} 126 ${126 - bob(f, 6, 22)}`} fill="none" {...L} strokeWidth={8} />
</>);
/** Unbranded person, the other half of that pair. */
/** `mask`: a burglar's eye mask, for the one who is up to no good. `c`: shirt; `bun`: hair up, to tell two people apart;
 *  `flat`: a straight mouth, for someone who is not amused. */
export const Person: React.FC<D & {alarm?: boolean; mask?: boolean; c?: string; bun?: boolean; flat?: boolean}> = ({w = 170, f = 0, alarm, mask, c = S.mint, bun, flat}) => box(w, 140, 150, <>
  {bun && <circle cx="70" cy="8" r="15" fill={S.ink} {...L} />}<path d="M16 146Q16 98 70 98Q124 98 124 146Z" fill={c} {...L} />
  <path d={`M108 112Q128 ${104 + bob(f, 5, 20)} 130 ${80 + bob(f, 8, 20)}`} fill="none" stroke={S.ink} strokeWidth={22} strokeLinecap="round" /><path d={`M108 112Q128 ${104 + bob(f, 5, 20)} 130 ${80 + bob(f, 8, 20)}`} fill="none" stroke={c} strokeWidth={11} strokeLinecap="round" />
  <circle cx="70" cy="58" r="40" fill={S.peach} {...L} />
  <path d="M30 56Q26 12 70 12Q114 12 110 56Q98 36 78 34Q50 40 30 56Z" fill={S.ink} {...L} />
  {mask && <path d="M31 52Q70 44 109 52L108 70Q90 78 70 68Q50 78 32 70Z" fill={S.ink} />}<circle cx="56" cy="62" r="5" fill={mask ? '#fff' : S.ink} /><circle cx="84" cy="62" r="5" fill={mask ? '#fff' : S.ink} />{alarm ? <><ellipse cx="70" cy="81" rx="8" ry="9" fill={S.ink} /><path d="M46 48L62 53M94 48L78 53" fill="none" {...L} strokeWidth={5} /></> : <path d={flat ? 'M59 81H81' : 'M60 78Q70 84 80 78'} fill="none" {...L} strokeWidth={5} />}
</>);

/** App window with a title bar. */
export const Win: React.FC<{w: number; h: number; bar?: string; title?: React.ReactNode; ts?: number; bg?: string; children?: React.ReactNode}> = ({w, h, bar = S.grey, title, ts = 26, bg = '#fff', children}) => (
  <div style={{position: 'relative', width: w, height: h, background: bg, border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', overflow: 'hidden'}}>
    <div style={{height: ts > 30 ? 64 : 50, background: bar, borderBottom: `5px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 9, paddingLeft: 18}}>
      {[S.tomato, S.yellow, S.green].map((c) => <div key={c} style={{width: 18, height: 18, borderRadius: 18, background: c, border: `3px solid ${S.ink}`, boxSizing: 'border-box'}} />)}
      {title && <Tx size={ts} style={{marginLeft: 10}}>{title}</Tx>}
    </div>
    {children}
  </div>
);
/** Thin flow line of dashes that keeps moving, so a held picture never freezes. */
export const Flow: React.FC<{d: string; f: number; c?: string; w?: number; p?: number}> = ({d, f, c = S.tomato, w = 9, p = 1}) => p <= 0 ? null : (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: clamp01(p * 3)}} fill="none" strokeLinecap="round"><path d={d} stroke="#fff" strokeWidth={w + 9} /><path d={d} stroke={c} strokeWidth={w} strokeDasharray={`${w * 2.2} ${w * 2}`} strokeDashoffset={-f * 1.8} /></svg>
);

/** Red words on a coloured card: the tomato of the kit is too light there. */
export const DEEP = '#A5150F';
