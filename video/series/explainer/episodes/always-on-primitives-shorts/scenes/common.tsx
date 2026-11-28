// Shared vertical kit imports + episode kinetic helpers for always-on-primitives-shorts (1080×1920 @ 30fps).
// Master: shared/popflat.tsx (6/9 scenes). Interludes: shared/pixelplay.tsx, shared/vstyles.tsx (blueprint, data, editorial), shared/particles.tsx.
import React from 'react';
import {THEMES} from '@atv/lib/theme';
import {EASE} from '@atv/lib/timing';
import * as PF from '../../../shared/popflat';
import * as PXKit from '../../../shared/pixelplay';
import * as VS from '../../../shared/vstyles';
import * as PT from '../../../shared/particles';

// Register pixel theme so engine subtitles use crisp light pill on dark pixel room.
THEMES.pixel = {bg: '#1E1838', bg2: '#3B2F6B', accent: '#F0566A', accentSoft: '#4A3C7E', ink: '#FFFCF4', dark: true};

export * from '../../../shared/popflat';
export {EASE, PXKit, VS, PT};

export const OUTLINE = [-5, 0, 5].flatMap((x) => [-5, 0, 5].map((y) => `${x}px ${y}px 0 ${PF.P.navy}`)).join(', ');

/** Top scene badge inside SAFE (y=334) to orient non-technical viewers across the 5 primitives. */
export const Kicker: React.FC<{tag: string; f: number; bg?: string; color?: string; y?: number}> = ({
  tag,
  f,
  bg = PF.P.yellow,
  color = PF.P.ink,
  y = 334,
}) => (
  <PF.Center y={y}>
    <div style={PF.pop(f, 0)}>
      <PF.Pill size={34} bg={bg} color={color}>
        {tag}
      </PF.Pill>
    </div>
  </PF.Center>
);

/** Heavy rotated impact stamp + shock ring. */
export const Stamp: React.FC<{
  x: number;
  y: number;
  f: number;
  delay?: number;
  text: string;
  color?: string;
  bg?: string;
  rot?: number;
  size?: number;
  ring?: boolean;
}> = ({x, y, f, delay = 0, text, color = PF.P.coral, bg = PF.P.white, rot = -10, size = 44, ring = true}) => {
  const df = f - delay;
  if (df < 0) return null;
  return (
    <>
      {ring && <PF.Ring x={x + 90} y={y + 36} f={df} color={color} max={320} width={10} />}
      <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg)`}}>
        <div
          style={{
            ...PF.slam(df, 0, 2.5),
            border: `7px solid ${color}`,
            background: bg,
            borderRadius: 18,
            padding: '6px 22px',
            boxShadow: `0 10px 0 ${PF.P.shadow}`,
            whiteSpace: 'nowrap',
          }}
        >
          <PF.T size={size} color={color}>
            {text}
          </PF.T>
        </div>
      </div>
    </>
  );
};

/** Animated glowing message/event packet traveling from (x1,y1) to (x2,y2) over `dur` frames starting at `f=0`. */
export const Packet: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  f: number;
  dur?: number;
  color?: string;
  label?: string;
  loop?: boolean;
}> = ({x1, y1, x2, y2, f, dur = 28, color = PF.P.yellow, label, loop = false}) => {
  if (f < 0) return null;
  const raw = loop ? (f % dur) / dur : PF.clamp01(f / dur);
  if (!loop && f > dur + 8) return null;
  const t = EASE(raw);
  const x = PF.lerp(x1, x2, t);
  const y = PF.lerp(y1, y2, t);
  const op = loop ? Math.sin(raw * Math.PI) * 0.9 + 0.1 : 1 - PF.prog(f, 8, dur);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: 'translate(-50%, -50%)',
        opacity: op,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          background: color,
          borderRadius: 999,
          padding: label ? '6px 18px' : 0,
          width: label ? undefined : 26,
          height: label ? undefined : 26,
          boxShadow: `0 0 24px ${color}, 0 6px 0 ${PF.P.shadow}`,
          border: `4px solid ${PF.P.white}`,
          whiteSpace: 'nowrap',
        }}
      >
        {label && (
          <PF.T size={26} color={PF.P.ink}>
            {label}
          </PF.T>
        )}
      </div>
    </div>
  );
};

/** Rolling big integer/decimal counter for kinetic stats. */
export const RollNum: React.FC<{
  to: number;
  f: number;
  dur?: number;
  prefix?: string;
  suffix?: string;
  size?: number;
  color?: string;
  shadow?: string | false;
  dec?: number;
}> = ({to, f, dur = 24, prefix = '', suffix = '%', size = 180, color = PF.P.yellow, shadow = PF.P.coral, dec = 0}) => {
  const k = EASE(PF.clamp01(f / dur));
  const val = (to * k).toFixed(dec);
  return (
    <PF.T size={size} color={color} shadow={shadow} style={{fontVariantNumeric: 'tabular-nums', letterSpacing: -4}}>
      {prefix}
      {val}
      {suffix}
    </PF.T>
  );
};

/** Real token/cost numbers pool for candidate particle scenes. */
export const NUM_POOL = [
  '0 tok', '-78%', '-40%', 'Opus5.5', 'run#01', 'run#02', 'inbox', 'timer',
  '09:00', '18:00', 'index.md', 'notes/', 'proxy', 'auto', 'outbox', 'sleep',
];
