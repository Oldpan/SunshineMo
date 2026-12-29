// The "paper changes with the topic" layer on top of the portrait sticker kit (stickerv.tsx), lifted out of
// qwen4-local-deploy-shorts' scenes/kit.tsx so later vertical episodes share one copy (first user: agent-anatomy-shorts).
//   makeSheets('a_', {...})  registers one theme per sheet (`theme: a_<id>` in script.yaml flips the subtitle bar on dark
//                            sheets) and returns <Sheet id>, <SheetPattern id> and the definitions.
//   Title / Head / Slot / Lift / CardP / TagP / PillP / Pill / Row / B / Mo / Num / Illus / Bubble / Arr / marks: layout parts.
// Rules that came with the look: a number or label waits for its spoken line (useSub), and Slot holds its place until then,
// so no line ever plays over a bare sheet.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FONT_MONO, THEMES} from '@atv/lib/theme';
import {useScene} from '@atv/lib/timing';
import {Card, clamp01, ease, FONT_ST, Pin as PinV, S, slap, Tag, Tx} from './stickerv';

export * from './stickerv';
export {useSub} from './popflat';
export {useBeats} from '@atv/lib/timing';
export {FONT_MONO};

// ------------------------------------------------------------------ die-cut
/** Odd shapes (mascots, props) get their white edge from ONE svg filter: dilate, round off, tint, shadow. sticker.tsx chains
 * nine drop-shadows for the same look, which is most of a frame's cost when a dozen stickers are up. The filters live in
 * SheetPattern, so a page using Pin needs a Sheet or a SheetPattern on it. */
const CUTS = [3, 4, 5, 6];
const CutDefs: React.FC = () => (
  <>
    {CUTS.flatMap((o) => [true, false].map((sh) => (
      <filter key={`${o}${sh}`} id={`cut${o}${sh ? '' : 'n'}`} x="-25%" y="-25%" width="150%" height="160%" colorInterpolationFilters="sRGB">
        <feMorphology in="SourceAlpha" operator="dilate" radius={o * 1.5} />
        <feGaussianBlur stdDeviation={o * 0.45} />
        <feComponentTransfer result="edge"><feFuncR type="linear" slope="0" intercept="1" /><feFuncG type="linear" slope="0" intercept="1" /><feFuncB type="linear" slope="0" intercept="1" /><feFuncA type="linear" slope="4" intercept="-1.5" /></feComponentTransfer>
        {sh && <><feGaussianBlur in="edge" stdDeviation="6" /><feOffset dy="9" /><feColorMatrix type="matrix" values="0 0 0 0 0.169  0 0 0 0 0.129  0 0 0 0 0.251  0 0 0 0.3 0" result="shade" /></>}
        <feMerge>{sh && <feMergeNode in="shade" />}<feMergeNode in="edge" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    )))}
  </>
);
export const Pin: typeof PinV = ({x, y, anim, o = 4, shadow = true, r, style, children}) =>
  r !== undefined || !CUTS.includes(o) ? <PinV x={x} y={y} anim={anim} o={o} shadow={shadow} r={r} style={style}>{children}</PinV> : (
    <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, ...style}}>
      <div style={{position: 'absolute', left: 0, top: 0, transform: 'translate(-50%, -50%)'}}>
        <div style={{...anim, filter: `url(#cut${o}${shadow ? '' : 'n'})`, display: 'block'}}>{children}</div>
      </div>
    </div>
  );

// ------------------------------------------------------------------ sheets
export type SheetDef = {bg: string; line: string; pat: (c: string) => React.ReactNode; dark?: boolean; tile?: number};
export const makeSheets = <K extends string>(prefix: string, defs: Record<K, SheetDef>, footY = 1262) => {
  for (const [k, v] of Object.entries(defs) as [K, SheetDef][]) THEMES[`${prefix}${k}`] = {bg: v.bg, bg2: v.bg, accent: S.tomato, accentSoft: v.dark ? '#3A2F66' : '#FFD9D4', ink: v.dark ? '#FFFFFF' : S.ink, dark: v.dark};
  const SheetPattern: React.FC<{id: K; ox?: number; oy?: number; w: number; h: number}> = ({id, ox = 0, oy = 0, w, h}) => {
    const d = defs[id];
    const t = d.tile ?? 96;
    return (
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <CutDefs />
          <pattern id={`sp-${prefix}${id}`} width={t} height={t} patternUnits="userSpaceOnUse" patternTransform={`translate(${ox % t} ${oy % t})`}>{d.pat(d.line)}</pattern>
        </defs>
        <rect width={w} height={h} fill={`url(#sp-${prefix}${id})`} />
      </svg>
    );
  };
  /** The sticker sheet: drifting pattern and a slow push-in. `foot`: one small line of sources or caveats at `footY`; 1246 keeps it clear of two-line subtitles.
   * With `data: {join: both}` in script.yaml the engine leaves the scene alone and the paper changes on a clean cut: only
   * the stickers fade out at the end. (The engine's own fade lifts the page 20 px, which shows a strip of the last paper along
   * the top edge, and lets the stars behind dark themes through.) */
  const Sheet: React.FC<{id: K; shake?: {dx: number; dy: number}; foot?: React.ReactNode; children?: React.ReactNode}> = ({id, shake, foot, children}) => {
    const f = useCurrentFrame();
    const scene = useScene();
    const d = defs[id];
    const zoom = 1 + 0.014 * (f / Math.max(1, scene.duration));
    const out = scene.data?.join === 'both' ? 1 - ease(f, scene.duration - 7, scene.duration - 1) : 1;
    return (
      <AbsoluteFill style={{background: d.bg, overflow: 'hidden'}}>
        <SheetPattern id={id} ox={f * 0.55} oy={f * 0.35} w={1080} h={1920} />
        <AbsoluteFill style={{transform: `translate(${shake?.dx ?? 0}px, ${shake?.dy ?? 0}px) scale(${zoom})`, transformOrigin: '540px 800px', opacity: out}}>
          {children}
          {foot && <Tx size={26} w={700} color={d.dark ? 'rgba(255,255,255,0.72)' : 'rgba(43,33,64,0.72)'} style={{position: 'absolute', left: 100, top: footY}}>{foot}</Tx>}
        </AbsoluteFill>
      </AbsoluteFill>
    );
  };
  return {Sheet, SheetPattern, SHEETS: defs};
};

// ------------------------------------------------------------------ text
/** Die-cut headline with a stroked white edge (stacked drop-shadows step visibly at cover size); `dark`: white letters, ink edge. */
export const Title: React.FC<{x?: number; y: number; size?: number; color?: string; dark?: boolean; anim?: React.CSSProperties; children: React.ReactNode}> = ({x = 540, y, size = 84, dark, color = dark ? '#fff' : S.ink, anim, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0}}>
    <div style={{position: 'absolute', left: 0, top: 0, transform: 'translate(-50%, -50%)'}}>
      <div style={anim}>
        <Tx size={size} color={color} style={{display: 'block', padding: `${size * 0.08}px ${size * 0.12}px`, WebkitTextStroke: `${size * 0.2}px ${dark ? '#0B0720' : '#fff'}`, paintOrder: 'stroke fill', strokeLinejoin: 'round', filter: 'drop-shadow(0 7px 6px rgba(43,33,64,0.30))'}}>{children}</Tx>
      </div>
    </div>
  </div>
);
export const Head: React.FC<{children: React.ReactNode; f: number; size?: number; rot?: number; dark?: boolean}> = ({children, f, size = 76, rot = -1.5, dark}) => <Title y={392} size={size} dark={dark} anim={slap(f, 0, rot)}>{children}</Title>;
export const Mo: React.FC<{size: number; color?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({size, color = S.ink, style, children}) => (
  <span style={{fontFamily: FONT_MONO, fontWeight: 900, fontSize: size, color, lineHeight: 1.08, letterSpacing: -size * 0.03, whiteSpace: 'nowrap', ...style}}>{children}</span>
);

// ------------------------------------------------------------------ layout
/** Empty dashed slot shown until the real card lands. */
export const Slot: React.FC<{x: number; y: number; w: number; h: number; r?: number; f: number; gone: number; dark?: boolean; children?: React.ReactNode}> = ({x, y, w, h, r = 30, f, gone, dark, children}) => {
  const o = ease(f, 0, 8) * (1 - ease(gone, 0, 5));
  if (o <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: r, boxSizing: 'border-box', border: `5px dashed ${dark ? '#8E86A8' : 'rgba(43,33,64,0.42)'}`, background: dark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.4)', opacity: o}}>{children}</div>;
};
/** Fades in at `g`, for something that must wait for its spoken line. */
export const Show: React.FC<{g: number; dur?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({g, dur = 6, children, style}) => <span style={{opacity: ease(g, 0, dur), ...style}}>{children}</span>;
export const Lift: React.FC<{p: number; dy?: number; children: React.ReactNode}> = ({p, dy = 140, children}) => <div style={{position: 'absolute', inset: 0, transform: `translateY(${dy * (1 - p)}px)`}}>{children}</div>;
/** Absolute box inside a card. */
export const B: React.FC<{x: number; y: number; w?: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
export const Row: React.FC<{gap?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({gap = 10, children, style}) => <div style={{display: 'flex', alignItems: 'center', gap, ...style}}>{children}</div>;
export const Pill: React.FC<{bg?: string; color?: string; size?: number; mono?: boolean; children: React.ReactNode; style?: React.CSSProperties}> = ({bg = S.white, color = S.ink, size = 26, mono, children, style}) => (
  <div style={{display: 'inline-block', background: bg, border: `${Math.max(3, size * 0.12)}px solid ${S.ink}`, borderRadius: size * 0.7, padding: `${size * 0.1}px ${size * 0.5}px`, ...style}}>
    <Tx size={size} color={color} style={{display: 'block', fontFamily: mono ? FONT_MONO : FONT_ST}}>{children}</Tx>
  </div>
);
type PP = {x: number; y: number; anim?: React.CSSProperties; bg?: string; color?: string; size?: number; children: React.ReactNode};
export const TagP: React.FC<PP> = ({x, y, anim, bg, color, size = 44, children}) => <Pin x={x} y={y} anim={anim} r={size * 0.5}><Tag bg={bg} color={color} size={size}>{children}</Tag></Pin>;
export const PillP: React.FC<PP & {mono?: boolean}> = ({x, y, anim, bg, color, size = 30, mono, children}) => <Pin x={x} y={y} anim={anim} r={size * 0.7}><Pill bg={bg} color={color} size={size} mono={mono}>{children}</Pill></Pin>;
/** Card pinned by its top-left corner (easier to line up than the centre). */
export const CardP: React.FC<{x: number; y: number; w: number; h: number; bg?: string; r?: number; anim?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, bg, r = 30, anim, children}) => (
  <Pin x={x + w / 2} y={y + h / 2} anim={anim} r={r}><Card w={w} h={h} bg={bg} r={r}>{children}</Card></Pin>
);
export const Illus: React.FC<{x?: number; y?: number; text?: string}> = ({x = 905, y = 1274, text = '示意'}) => <PillP x={x} y={y} size={24}>{text}</PillP>;
export const Num: React.FC<{n: React.ReactNode; s?: number; bg?: string; color?: string}> = ({n, s = 64, bg = S.ink, color = '#fff'}) => (
  <div style={{width: s, height: s, borderRadius: s, background: bg, border: `${Math.max(4, s * 0.05)}px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Mo size={s * 0.56} color={color} style={{letterSpacing: 0}}>{n}</Mo>
  </div>
);
/** Speech bubble with a tail. */
export const Bubble: React.FC<{w?: number; bg?: string; tail?: 'l' | 'r' | 'bl' | 'br' | 'tl'; size?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({w, bg = '#fff', tail = 'bl', size = 40, children, style}) => {
  const tp: React.CSSProperties =
    tail === 'l' ? {left: -26, top: '50%', marginTop: -16, borderWidth: '16px 28px 16px 0', borderColor: `transparent ${S.ink} transparent transparent`}
    : tail === 'r' ? {right: -26, top: '50%', marginTop: -16, borderWidth: '16px 0 16px 28px', borderColor: `transparent transparent transparent ${S.ink}`}
    : tail === 'br' ? {right: 46, bottom: -30, borderWidth: '30px 0 0 30px', borderColor: `${S.ink} transparent transparent transparent`}
    : tail === 'tl' ? {left: 46, top: -30, borderWidth: '0 30px 30px 0', borderColor: `transparent transparent ${S.ink} transparent`}
    : {left: 46, bottom: -30, borderWidth: '30px 30px 0 0', borderColor: `${S.ink} transparent transparent transparent`};
  return (
    <div style={{position: 'relative', width: w, background: bg, border: `6px solid ${S.ink}`, borderRadius: size * 0.7, padding: `${size * 0.35}px ${size * 0.55}px`, boxSizing: 'border-box', ...style}}>
      <div style={{position: 'absolute', width: 0, height: 0, borderStyle: 'solid', ...tp}} />
      <div style={{fontFamily: FONT_ST, fontWeight: 900, fontSize: size, color: S.ink, lineHeight: 1.25, whiteSpace: w ? undefined : 'nowrap'}}>{children}</div>
    </div>
  );
};

// ------------------------------------------------------------------ motion
export const bob = (f: number, amp = 6, period = 50, ph = 0) => Math.sin(((f + ph) / period) * Math.PI * 2) * amp;
export const count = (f: number, dur: number, n: number, dec = 0) => (n * (1 - Math.pow(1 - clamp01(f / dur), 3))).toFixed(dec);
/** Entrance style with its opacity scaled by k. */
export const fade = (a: React.CSSProperties, k: number): React.CSSProperties => ({...a, opacity: ((a.opacity as number) ?? 1) * k});

// ------------------------------------------------------------------ marks and arrows
export const TickI: React.FC<{s?: number; p?: number; c?: string}> = ({s = 40, p = 1, c = S.green}) => (
  <svg width={s} height={s} viewBox="0 0 40 40" style={{display: 'block', overflow: 'visible'}} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 21L16 32L35 9" stroke={c} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p)} opacity={p > 0 ? 1 : 0} />
  </svg>
);
export const CrossI: React.FC<{s?: number; p?: number; c?: string}> = ({s = 40, p = 1, c = S.tomato}) => (
  <svg width={s} height={s} viewBox="0 0 40 40" style={{display: 'block', overflow: 'visible'}} fill="none" strokeLinecap="round">
    <path d="M7 7L33 33" stroke={c} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p * 2)} opacity={p > 0 ? 1 : 0} />
    <path d="M33 7L7 33" stroke={c} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p * 2 - 1)} opacity={p > 0.5 ? 1 : 0} />
  </svg>
);
export const Arrow: React.FC<{w?: number; c?: string; down?: boolean}> = ({w = 70, c = S.ink, down}) => (
  <svg width={w} height={w * 0.6} viewBox="0 0 70 42" style={{display: 'inline-block', transform: down ? 'rotate(90deg)' : undefined}} fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"><path d="M6 21H62M46 6L62 21L46 36" /></svg>
);
/** Curved arrow that draws itself (p 0..1), full-canvas layer with a white under-stroke. bend: bow as a share of the length. */
export const Arr: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number; bend?: number; head?: boolean; under?: string}> = ({x1, y1, x2, y2, p = 1, color = S.ink, w = 8, bend = 0, head = true, under = '#fff'}) => {
  const t = clamp01(p);
  if (t <= 0) return null;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const cx = (x1 + x2) / 2 - dy * bend;
  const cy = (y1 + y2) / 2 + dx * bend;
  const d = `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`;
  const a = Math.atan2(y2 - cy, x2 - cx);
  const hs = w * 2.8;
  const hp = `${x2 + Math.cos(a) * w},${y2 + Math.sin(a) * w} ${x2 - Math.cos(a - 0.55) * hs},${y2 - Math.sin(a - 0.55) * hs} ${x2 - Math.cos(a + 0.55) * hs},${y2 - Math.sin(a + 0.55) * hs}`;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible'}} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={under} strokeWidth={w + 8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - t} />
      <path d={d} stroke={color} strokeWidth={w} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - t} />
      {head && t > 0.9 && <polygon points={hp} fill={color} stroke={color} strokeWidth={4} />}
    </svg>
  );
};
