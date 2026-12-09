// Portrait (1080×1920) version of the `sticker` look with a DARK sheet, first made for antigravity-swarm-shorts (2026-12).
// Re-uses everything in sticker.tsx and adds: theme `stickerdark` (so the engine flips the subtitle bar to white on dark
// scenes), a `Stage` that takes `dark`, and a `Pin` with `r` — a box-shadow die-cut that is far cheaper to render than the
// 9-layer drop-shadow filter and looks the same on rounded rectangles (same trick as stickerh.tsx).
// Layout: key content inside the 6:7 band, y 330–1290 and x 100–960; the engine puts subtitles at ~y 1450.
import React from 'react';
import {THEMES} from '@atv/lib/theme';
import {S, Stage as StageP, Pin as PinP} from './sticker';

export * from './sticker';

export const DARK = '#1E1736';
THEMES.stickerdark = {bg: DARK, bg2: '#2A2150', accent: '#FFD60A', accentSoft: '#3A2F66', ink: '#FFFFFF', dark: true};

/** The sticker sheet; `dark` swaps in the dark sheet and pale dots. */
export const Stage: React.FC<{dark?: boolean; bg?: string; dot?: string; shake?: {dx: number; dy: number}; children?: React.ReactNode}> = ({dark, bg, dot, shake, children}) => (
  <StageP bg={bg ?? (dark ? DARK : S.cream)} dot={dot ?? (dark ? 'rgba(255,255,255,0.075)' : undefined)} shake={shake}>
    {children}
  </StageP>
);

/** Die-cut wrapper. With `r` (the child's border radius) the white border + shadow are a box-shadow (cheap); without it (text,
 * circles, odd shapes) it falls back to the filter version from sticker.tsx. (x, y) is the CENTRE. */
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
