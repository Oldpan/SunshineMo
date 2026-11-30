// Shared `sticker` look for 讲透 vertical (9:16) cuts, first made for agent-critical-thinking-shorts (2026-11).
// Everything on screen is a die-cut sticker: a flat cartoon drawing (thin ink line) with a thick white border and a soft
// drop shadow, slapped onto a pastel "sticker sheet" with a slowly drifting dot pattern. Motion vocabulary: slap on
// (overshoot + a few degrees of spin), peel off (curl away), wiggle, squash on press. The mascot is Clawd (pixel art
// copied from the Claude Code CLI via @atv/lib/brand/claude), also die-cut so it sits in the same world.
// Layout: key content inside the 6:7 band, y 330–1290 and x 100–960; the engine puts subtitles at ~y 1450.
import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame} from 'remotion';
import {Clawd, ClawdPose} from '@atv/lib/brand/claude';
import {THEMES} from '@atv/lib/theme';
import {clamp01, prog, useScene} from '@atv/lib/timing';

THEMES.sticker = {bg: '#FFF1D6', bg2: '#FFE3A8', accent: '#FF5A4D', accentSoft: '#FFD9D4', ink: '#2B2140'};

export const S = {
  ink: '#2B2140',
  white: '#FFFFFF',
  cream: '#FFF1D6',
  lemon: '#FFE45E',
  sky: '#8FD3FF',
  lilac: '#CDB8FF',
  peach: '#FFB48A',
  mint: '#8DEFC3',
  tomato: '#FF5A4D',
  green: '#22C55E',
  blue: '#3B82F6',
  yellow: '#FFD60A',
  pink: '#FF7AB8',
  purple: '#8B5CF6',
  grey: '#D7D2E6',
  greyDk: '#8E86A8',
  clawd: 'rgb(215,119,87)',
};
export const FONT_ST = '"Noto Sans SC", "Noto Sans CJK SC", sans-serif';
export {clamp01, prog};
export const SAFE = {x0: 100, x1: 960, cx: 540, y0: 330, y1: 1290};

export const rng = (seed: number) => {
  let s = (seed * 9301 + 49297) % 233280 || 1;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (f: number, a: number, b: number) => prog(f, Math.max(1, b - a), a);

const sp = (f: number, cfg: {damping?: number; stiffness?: number; mass?: number} = {}) =>
  f < 0 ? 0 : spring({frame: f, fps: 30, config: {damping: 11, stiffness: 190, mass: 0.7, ...cfg}});

/** Slap onto the sheet: starts big and tilted, overshoots, settles at `rot`. */
export const slap = (f: number, delay = 0, rot = 0, from = 1.55): React.CSSProperties => {
  const s = sp(f - delay);
  const r = rot + (1 - s) * (rot >= 0 ? -16 : 16);
  return {opacity: clamp01(s * 4), transform: `rotate(${r}deg) scale(${from + (1 - from) * s})`};
};
/** Quiet entrance: grows from `from`, no spin. */
export const grow = (f: number, delay = 0, from = 0.3): React.CSSProperties => {
  const s = sp(f - delay, {damping: 14, stiffness: 160});
  return {opacity: clamp01(s * 3), transform: `scale(${from + (1 - from) * s})`};
};
/** Peel off and fly away after `at`. */
export const peel = (f: number, at: number, dx = 0, dy = -260, rot = 18): React.CSSProperties => {
  const t = prog(f, 16, at);
  return {opacity: 1 - clamp01((t - 0.55) / 0.45), transform: `translate(${dx * t}px, ${dy * t}px) rotate(${rot * t}deg) scale(${1 + 0.12 * t})`};
};
/** Press-down squash for a button between frames a..b. */
export const squash = (f: number, a: number, dur = 10): React.CSSProperties => {
  const t = f - a;
  if (t < 0 || t > dur) return {};
  const k = Math.sin((t / dur) * Math.PI);
  return {transform: `scale(${1 - 0.1 * k}, ${1 - 0.14 * k})`};
};
export const wiggle = (f: number, amp = 4, period = 18, ph = 0) => Math.sin(((f + ph) / period) * Math.PI * 2) * amp;
/** Frames-shake after hits: returns {dx, dy}. */
export const shakeAt = (f: number, hits: number[], amp = 9) => {
  let dx = 0;
  let dy = 0;
  for (const h of hits) {
    const t = f - h;
    if (t >= 0 && t < 14) {
      const k = (1 - t / 14) * amp;
      dx += Math.sin(t * 2.3) * k;
      dy += Math.cos(t * 2.9) * k;
    }
  }
  return {dx, dy};
};

// ------------------------------------------------------------------ the sheet
export const Stage: React.FC<{bg?: string; dot?: string; shake?: {dx: number; dy: number}; children?: React.ReactNode}> = ({bg = S.cream, dot = 'rgba(43,33,64,0.09)', shake, children}) => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const zoom = 1 + 0.014 * (frame / Math.max(1, scene.duration));
  const ox = (frame * 0.55) % 96;
  const oy = (frame * 0.35) % 96;
  return (
    <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <pattern id="stdots" width="96" height="96" patternUnits="userSpaceOnUse" patternTransform={`translate(${ox} ${oy})`}>
            <circle cx="24" cy="24" r="8" fill={dot} />
            <circle cx="72" cy="72" r="8" fill={dot} />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#stdots)" />
      </svg>
      <AbsoluteFill style={{transform: `translate(${shake?.dx ?? 0}px, ${shake?.dy ?? 0}px) scale(${zoom})`, transformOrigin: '540px 800px'}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ die-cut
const dirs = (o: number): [number, number][] => [
  [o, 0],
  [-o, 0],
  [0, o],
  [0, -o],
  [o * 0.7, o * 0.7],
  [-o * 0.7, o * 0.7],
  [o * 0.7, -o * 0.7],
  [-o * 0.7, -o * 0.7],
];
/** CSS filter: white border around the alpha shape + soft shadow. */
export const cut = (o = 4, shadow = true) => dirs(o).map(([x, y]) => `drop-shadow(${x}px ${y}px 0 #fff)`).join(' ') + (shadow ? ' drop-shadow(0px 9px 7px rgba(43,33,64,0.30))' : '');

/** Positioned die-cut wrapper. (x, y) is the CENTRE; `anim` is merged into the transform layer. */
export const Pin: React.FC<{x: number; y: number; anim?: React.CSSProperties; o?: number; shadow?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({x, y, anim, o = 4, shadow = true, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, ...style}}>
    <div style={{position: 'absolute', left: 0, top: 0, transform: 'translate(-50%, -50%)'}}>
      <div style={{...anim, filter: cut(o, shadow), display: 'block'}}>{children}</div>
    </div>
  </div>
);

// ------------------------------------------------------------------ text
export const Tx: React.FC<{size?: number; color?: string; w?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({size = 64, color = S.ink, w = 900, style, children}) => (
  <span style={{fontFamily: FONT_ST, fontWeight: w, fontSize: size, color, lineHeight: 1.16, whiteSpace: 'nowrap', ...style}}>{children}</span>
);

/** Headline printed straight on the sheet, die-cut like a sticker letter. */
export const Title: React.FC<{x?: number; y: number; size?: number; color?: string; anim?: React.CSSProperties; children: React.ReactNode}> = ({x = 540, y, size = 84, color = S.ink, anim, children}) => (
  <Pin x={x} y={y} anim={anim} o={Math.max(4, size * 0.07)}>
    <Tx size={size} color={color} style={{display: 'block', padding: `${size * 0.08}px ${size * 0.12}px`}}>
      {children}
    </Tx>
  </Pin>
);

/** Rounded colour label with ink text, drawn on a sticker. */
export const Tag: React.FC<{bg?: string; color?: string; size?: number; sub?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({bg = S.yellow, color = S.ink, size = 52, sub, style, children}) => (
  <div style={{display: 'inline-block', background: bg, color, borderRadius: size * 0.5, border: `${Math.max(3, size * 0.07)}px solid ${S.ink}`, padding: `${size * 0.2}px ${size * 0.6}px`, textAlign: 'center', ...style}}>
    <Tx size={size} color={color} style={{display: 'block'}}>
      {children}
    </Tx>
    {sub && (
      <Tx size={size * 0.52} color={color} w={800} style={{display: 'block', opacity: 0.8}}>
        {sub}
      </Tx>
    )}
  </div>
);

export const Card: React.FC<{w: number; h: number; bg?: string; r?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({w, h, bg = S.white, r = 36, style, children}) => (
  <div style={{width: w, height: h, background: bg, borderRadius: r, border: `6px solid ${S.ink}`, boxSizing: 'border-box', position: 'relative', overflow: 'hidden', ...style}}>{children}</div>
);

// ------------------------------------------------------------------ mascot
export const Mascot: React.FC<{x: number; y: number; size?: number; pose?: ClawdPose; anim?: React.CSSProperties; hop?: boolean; wave?: number; flip?: boolean; seed?: number}> = ({x, y, size = 260, pose, anim, hop, wave, flip, seed = 1}) => (
  <Pin x={x} y={y} anim={anim} o={Math.max(5, size * 0.03)}>
    <div style={{transform: flip ? 'scaleX(-1)' : undefined}}>
      <Clawd size={size} pose={pose} hop={hop} wave={wave} seed={seed} />
    </div>
  </Pin>
);

// ------------------------------------------------------------------ drawings (flat, ink line)
type Ic = {s?: number; style?: React.CSSProperties};
const sv = (s: number, style: React.CSSProperties | undefined, kids: React.ReactNode, vb = 120) => (
  <svg width={s} height={s} viewBox={`0 0 ${vb} ${vb}`} style={{display: 'block', overflow: 'visible', ...style}} strokeLinecap="round" strokeLinejoin="round">
    {kids}
  </svg>
);
const L = {stroke: S.ink, strokeWidth: 6};

/** Round badge with a tick that draws itself (p 0..1). */
export const Check: React.FC<Ic & {p?: number; bg?: string; c?: string}> = ({s = 120, style, p = 1, bg = S.green, c = S.white}) =>
  sv(s, style, <>
    <circle cx="60" cy="60" r="52" fill={bg} {...L} />
    <path d="M32 62 L53 82 L90 38" fill="none" stroke={c} strokeWidth="13" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p)} />
  </>);
export const Cross: React.FC<Ic & {p?: number}> = ({s = 120, style, p = 1}) =>
  sv(s, style, <>
    <circle cx="60" cy="60" r="52" fill={S.tomato} {...L} />
    <path d="M38 38 L82 82" stroke={S.white} strokeWidth="13" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p * 2)} />
    <path d="M82 38 L38 82" stroke={S.white} strokeWidth="13" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p * 2 - 1)} />
  </>);
export const Question: React.FC<Ic & {bg?: string}> = ({s = 120, style, bg = S.yellow}) =>
  sv(s, style, <>
    <circle cx="60" cy="60" r="52" fill={bg} {...L} />
    <path d="M42 46 C42 30 78 30 78 48 C78 62 60 62 60 76" fill="none" stroke={S.ink} strokeWidth="11" />
    <circle cx="60" cy="94" r="7" fill={S.ink} />
  </>);
export const Wheel: React.FC<Ic & {spin?: number}> = ({s = 120, style, spin = 0}) =>
  sv(s, style, <g transform={`rotate(${spin} 60 60)`}>
    <circle cx="60" cy="60" r="50" fill={S.sky} {...L} />
    <circle cx="60" cy="60" r="30" fill={S.cream} {...L} />
    <path d="M60 30 L60 14 M34 74 L20 82 M86 74 L100 82" {...L} strokeWidth="9" />
    <circle cx="60" cy="60" r="10" fill={S.ink} />
  </g>);
/** The "agent": a big four-point sparkle with two satellite stars. `glow` 0..1 swells the satellites, `off` greys it out. */
export const Spark: React.FC<Ic & {t?: number; glow?: number; off?: boolean}> = ({s = 200, style, t = 0, glow = 0, off = false}) => {
  const star = (cx: number, cy: number, r: number, fill: string, w = 6) => (
    <path d={`M${cx} ${cy - r} C${cx + r * 0.1} ${cy - r * 0.35} ${cx + r * 0.35} ${cy - r * 0.1} ${cx + r} ${cy} C${cx + r * 0.35} ${cy + r * 0.1} ${cx + r * 0.1} ${cy + r * 0.35} ${cx} ${cy + r} C${cx - r * 0.1} ${cy + r * 0.35} ${cx - r * 0.35} ${cy + r * 0.1} ${cx - r} ${cy} C${cx - r * 0.35} ${cy - r * 0.1} ${cx - r * 0.1} ${cy - r * 0.35} ${cx} ${cy - r} Z`} fill={fill} stroke={S.ink} strokeWidth={w} />
  );
  const pulse = 1 + 0.05 * Math.sin(t / 5);
  return sv(s, style, <g transform={`rotate(${Math.sin(t / 22) * 8} 60 60) scale(${pulse})`} style={{transformOrigin: '60px 60px'}}>
    {star(58, 64, 50, off ? S.grey : S.yellow, 7)}
    {star(58, 64, 20, off ? S.white : S.white, 0)}
    {star(100 + glow * 4, 22 - glow * 4, 14 + glow * 8, off ? S.grey : S.pink, 5)}
    {star(18 - glow * 3, 100 + glow * 3, 11 + glow * 7, off ? S.grey : S.blue, 5)}
  </g>);
};
export const Magnifier: React.FC<Ic> = ({s = 120, style}) =>
  sv(s, style, <>
    <path d="M78 78 L108 108" stroke={S.ink} strokeWidth="16" />
    <path d="M78 78 L108 108" stroke={S.tomato} strokeWidth="6" />
    <circle cx="50" cy="50" r="38" fill="rgba(255,255,255,0.55)" {...L} />
    <path d="M30 40 Q36 28 48 26" fill="none" stroke={S.white} strokeWidth="6" />
  </>);
export const Bug: React.FC<Ic> = ({s = 100, style}) =>
  sv(s, style, <>
    <path d="M30 40 L14 28 M90 40 L106 28 M26 66 L8 66 M94 66 L112 66 M32 92 L16 106 M88 92 L104 106 M48 22 L40 8 M72 22 L80 8" {...L} strokeWidth="5" />
    <ellipse cx="60" cy="66" rx="32" ry="38" fill={S.tomato} {...L} />
    <circle cx="60" cy="30" r="17" fill={S.ink} />
    <path d="M60 40 L60 104" stroke={S.ink} strokeWidth="5" />
    <circle cx="46" cy="62" r="6" fill={S.ink} />
    <circle cx="74" cy="62" r="6" fill={S.ink} />
    <circle cx="48" cy="86" r="5" fill={S.ink} />
    <circle cx="72" cy="86" r="5" fill={S.ink} />
  </>);
export const Pencil: React.FC<Ic> = ({s = 120, style}) =>
  sv(s, style, <>
    <path d="M22 98 L30 72 L84 18 L102 36 L48 90 Z" fill={S.yellow} {...L} />
    <path d="M84 18 L102 36 L110 28 Q114 20 106 12 Q98 6 92 10 Z" fill={S.pink} {...L} />
    <path d="M22 98 L30 72 L48 90 Z" fill={S.cream} {...L} />
    <path d="M22 98 L26 86 L34 94 Z" fill={S.ink} />
  </>);
export const Clipboard: React.FC<Ic & {ticks?: number}> = ({s = 120, style, ticks = 3}) =>
  sv(s, style, <>
    <rect x="18" y="16" width="84" height="98" rx="14" fill={S.white} {...L} />
    <rect x="40" y="6" width="40" height="22" rx="8" fill={S.yellow} {...L} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x="30" y={42 + i * 24} width="14" height="14" rx="4" fill={S.cream} stroke={S.ink} strokeWidth="4" />
        {ticks > i && <path d={`M32 ${49 + i * 24} L37 ${55 + i * 24} L46 ${42 + i * 24}`} fill="none" stroke={S.green} strokeWidth="6" />}
        <path d={`M54 ${49 + i * 24} L90 ${49 + i * 24}`} stroke={S.greyDk} strokeWidth="6" />
      </g>
    ))}
  </>);
export const Sweat: React.FC<Ic> = ({s = 60, style}) =>
  sv(s, style, <path d="M60 8 C84 44 98 62 98 80 A38 38 0 0 1 22 80 C22 62 36 44 60 8 Z" fill={S.sky} {...L} />);
export const Zzz: React.FC<{size?: number; f: number}> = ({size = 70, f}) => (
  <div style={{position: 'relative', width: size * 2, height: size * 2}}>
    {[0, 1, 2].map((i) => {
      const t = ((f + i * 18) % 54) / 54;
      return (
        <Tx key={i} size={size * (0.55 + i * 0.22)} style={{position: 'absolute', left: i * size * 0.5, top: -t * size * 1.4 + size * 0.9 - i * size * 0.3, opacity: Math.sin(t * Math.PI), color: S.purple}}>
          z
        </Tx>
      );
    })}
  </div>
);
/** A little spark burst that plays once from `f` = 0. */
export const Pow: React.FC<{x: number; y: number; f: number; n?: number; r0?: number; r1?: number; color?: string; seed?: number}> = ({x, y, f, n = 10, r0 = 40, r1 = 140, color = S.ink, seed = 3}) => {
  if (f < 0 || f > 18) return null;
  const t = prog(f, 14);
  const r = rng(seed);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}} strokeLinecap="round">
      {Array.from({length: n}, (_, i) => {
        const a = (i / n) * Math.PI * 2 + r() * 0.4;
        const a0 = r0 + (r1 - r0) * t * 0.55;
        const a1 = r0 + (r1 - r0) * t;
        return <line key={i} x1={x + Math.cos(a) * a0} y1={y + Math.sin(a) * a0} x2={x + Math.cos(a) * a1} y2={y + Math.sin(a) * a1} stroke={color} strokeWidth={8 * (1 - t) + 2} opacity={1 - t * 0.5} />;
      })}
    </svg>
  );
};
export const Confetti: React.FC<{f: number; seed?: number; n?: number}> = ({f, seed = 8, n = 28}) => {
  if (f < 0) return null;
  const r = rng(seed);
  const cols = [S.tomato, S.yellow, S.blue, S.green, S.pink, S.purple];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {Array.from({length: n}, (_, i) => {
        const vx = (r() - 0.5) * 14;
        const vy = -10 - r() * 12;
        const x = 540 + vx * f * 1.9;
        const y = 760 + vy * f * 1.5 + 0.55 * f * f;
        return <rect key={i} x={x} y={y} width={22} height={14} rx={3} fill={cols[i % cols.length]} stroke={S.ink} strokeWidth={3} transform={`rotate(${f * (r() * 18 - 9)} ${x} ${y})`} opacity={clamp01(1 - (f - 40) / 30)} />;
      })}
    </svg>
  );
};
