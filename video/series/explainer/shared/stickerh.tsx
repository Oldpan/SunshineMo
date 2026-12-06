// Landscape (1920×1080) version of the `sticker` look, first made for multi-agent-frameworks (2026-12).
// Re-uses everything in sticker.tsx that does not depend on the canvas size (slap / grow / peel / squash, Pin die-cut,
// Tx / Title / Tag / Card, icons) and replaces the three that do: Stage, Pow, Confetti.
// New: a DARK sticker sheet (theme `stickerdark`, so the engine flips the subtitle bar to white too) — stickers keep their
// white die-cut border, so they read the same on both sheets — and `Shot`, a screenshot die-cut with a slow push-in.
// Layout: key content inside y 60–890 (the engine puts subtitles at the bottom, ~y 940–1026), x 60–1860.
import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame} from 'remotion';
import {THEMES} from '@atv/lib/theme';
import {prog, useScene} from '@atv/lib/timing';
import {S, rng, clamp01, Title as TitleP, Pin as PinP} from './sticker';

export * from './sticker';
// local declarations below shadow the portrait-only ones re-exported from ./sticker
/** Headline printed on the sheet — centred on the 1920 canvas unless `x` says otherwise. */
export const Title: React.FC<React.ComponentProps<typeof TitleP>> = (props) => <TitleP x={960} {...props} />;
/**
 * Die-cut wrapper. With `r` (the child's border radius) the white border + shadow are a box-shadow, which is far cheaper
 * to render than the 9-layer drop-shadow filter and looks the same on rounded rectangles; without `r` (text, circles,
 * odd shapes) it falls back to the filter version.
 */
export const Pin: React.FC<{x: number; y: number; anim?: React.CSSProperties; o?: number; shadow?: boolean; r?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({x, y, anim, o = 4, shadow = true, r, style, children}) => {
  if (r === undefined) return <PinP x={x} y={y} anim={anim} o={o} shadow={shadow} style={style}>{children}</PinP>;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, ...style}}>
      <div style={{position: 'absolute', left: 0, top: 0, transform: 'translate(-50%, -50%)'}}>
        <div style={{...anim, display: 'block', borderRadius: r, boxShadow: `0 0 0 ${o}px #fff${shadow ? ', 0 9px 10px rgba(43,33,64,0.30)' : ''}`}}>{children}</div>
      </div>
    </div>
  );
};
export const W = 1920;
export const H = 1080;
export const DARK = '#1E1736';

THEMES.stickerdark = {bg: DARK, bg2: '#2A2150', accent: '#FFD60A', accentSoft: '#3A2F66', ink: '#FFFFFF', dark: true};

export const Stage: React.FC<{bg?: string; dark?: boolean; dot?: string; shake?: {dx: number; dy: number}; children?: React.ReactNode}> = ({bg, dark, dot, shake, children}) => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const zoom = 1 + 0.012 * (frame / Math.max(1, scene.duration));
  const ox = (frame * 0.55) % 96;
  const oy = (frame * 0.35) % 96;
  const id = dark ? 'sthdots-d' : 'sthdots-l';
  return (
    <AbsoluteFill style={{background: bg ?? (dark ? DARK : S.cream), overflow: 'hidden'}}>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <pattern id={id} width="96" height="96" patternUnits="userSpaceOnUse" patternTransform={`translate(${ox} ${oy})`}>
            <circle cx="24" cy="24" r="8" fill={dot ?? (dark ? 'rgba(255,255,255,0.075)' : 'rgba(43,33,64,0.09)')} />
            <circle cx="72" cy="72" r="8" fill={dot ?? (dark ? 'rgba(255,255,255,0.075)' : 'rgba(43,33,64,0.09)')} />
          </pattern>
        </defs>
        <rect width={W} height={H} fill={`url(#${id})`} />
      </svg>
      <AbsoluteFill style={{transform: `translate(${shake?.dx ?? 0}px, ${shake?.dy ?? 0}px) scale(${zoom})`, transformOrigin: '960px 480px'}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Screenshot die-cut: ink frame, rounded, slow push-in so long holds are never a still frame. */
export const Shot: React.FC<{src: string; w: number; h: number; f?: number; r?: number; pos?: string; frame?: string}> = ({src, w, h, f = 0, r = 26, pos = 'center', frame = S.ink}) => (
  <div style={{width: w, height: h, borderRadius: r, border: `7px solid ${frame}`, boxSizing: 'border-box', overflow: 'hidden', background: '#111', position: 'relative'}}>
    <Img src={src} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${1 + 0.05 * clamp01(f / 240)})`, transformOrigin: 'center'}} />
  </div>
);

/** A little spark burst that plays once from `f` = 0. */
export const Pow: React.FC<{x: number; y: number; f: number; n?: number; r0?: number; r1?: number; color?: string; seed?: number}> = ({x, y, f, n = 10, r0 = 40, r1 = 140, color = S.ink, seed = 3}) => {
  if (f < 0 || f > 18) return null;
  const t = prog(f, 14);
  const r = rng(seed);
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}} strokeLinecap="round">
      {Array.from({length: n}, (_, i) => {
        const a = (i / n) * Math.PI * 2 + r() * 0.4;
        const a0 = r0 + (r1 - r0) * t * 0.55;
        const a1 = r0 + (r1 - r0) * t;
        return <line key={i} x1={x + Math.cos(a) * a0} y1={y + Math.sin(a) * a0} x2={x + Math.cos(a) * a1} y2={y + Math.sin(a) * a1} stroke={color} strokeWidth={8 * (1 - t) + 2} opacity={1 - t * 0.5} />;
      })}
    </svg>
  );
};

export const Confetti: React.FC<{f: number; seed?: number; n?: number; cx?: number; cy?: number}> = ({f, seed = 8, n = 40, cx = 960, cy = 560}) => {
  if (f < 0) return null;
  const r = rng(seed);
  const cols = [S.tomato, S.yellow, S.sky, S.green, S.pink, S.lilac];
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {Array.from({length: n}, (_, i) => {
        const vx = (r() - 0.5) * 22;
        const vy = -11 - r() * 12;
        const x = cx + vx * f * 2.2;
        const y = cy + vy * f * 1.5 + 0.55 * f * f;
        return <rect key={i} x={x} y={y} width={24} height={15} rx={3} fill={cols[i % cols.length]} stroke={S.ink} strokeWidth={3} transform={`rotate(${f * (r() * 18 - 9)} ${x} ${y})`} opacity={clamp01(1 - (f - 40) / 30)} />;
      })}
    </svg>
  );
};

