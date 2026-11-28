// Reusable custom scene transitions and kinetic typography helpers for inkling-2-mini-shorts.
// Outgoing transitions default to `win = 10` (fits inside scene_tail=0.55 after subtitles clear).
// Incoming transitions unveil immediately from frame 0 with zero empty solid-color holds.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import type {Scene} from '@atv/lib/types';
import {clamp01, EASE, prog, useScene} from '@atv/lib/timing';
import {PT, rng, VS} from './common';

/** Exact scene-local start frame of sub-chunk `si` inside beat `bi` (safe for `shakeAt`). */
export const subStart = (scene: Scene, bi: number, si = 0): number => {
  const b = scene.beats[bi];
  if (!b) return 0;
  const s = b.subs?.[Math.min(si, Math.max(0, (b.subs?.length ?? 1) - 1))];
  return s ? s.from : b.from;
};

/** OpenMotion-inspired baseline mask reveal with subtle tracking settle and optional hairline rule. */
export const TitleMaskReveal: React.FC<{
  f: number;
  dur?: number;
  dist?: number;
  underline?: string;
  underlineW?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({f, dur = 12, dist = 42, underline, underlineW = 180, style, children}) => {
  const p = prog(f, dur);
  const k = EASE(p);
  const ty = (1 - k) * dist;
  const ls = (1 - k) * 3.5;
  return (
    <div style={{overflow: 'hidden', ...style}}>
      <div
        style={{
          opacity: f < 0 ? 0 : clamp01(p * 2.4),
          transform: `translateY(${ty}px)`,
          letterSpacing: ls > 0.05 ? `${ls.toFixed(2)}px` : undefined,
        }}
      >
        {children}
      </div>
      {underline && (
        <div
          style={{
            marginTop: 8,
            height: 4,
            width: underlineW * k,
            background: underline,
            borderRadius: 2,
            opacity: f < 0 ? 0 : clamp01(p * 2.2),
          }}
        />
      )}
    </div>
  );
};

/** Camera warp transform applied to outgoing scene content over its final `win` frames. */
export const warpOutTransform = (frame: number, duration: number, win = 10) => {
  const f = frame - (duration - win);
  if (f <= 0) return {scale: 1, blurOpacity: 0, fadeOut: 1};
  const t = clamp01(f / win);
  const k = t * t * t;
  return {
    scale: 1 + 1.8 * k,
    blurOpacity: t * 0.8,
    fadeOut: 1 - Math.pow(t, 4),
  };
};

/** S1 -> S2: Outgoing zoom-warp aperture into Blueprint `#0F3A6E` (only reaches 100% on final frame). */
export const ZoomWarpOut: React.FC<{
  cx?: number;
  cy?: number;
  win?: number;
  targetBg?: string;
  accent?: string;
}> = ({cx = 540, cy = 580, win = 10, targetBg = VS.V.blue, accent = VS.V.goldHi}) => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const f = frame - (scene.duration - win);
  if (f < 0) return null;

  const t = clamp01(f / win);
  const k = t * t;
  const r = 36 + Math.pow(t, 2.0) * 1650;
  const floodOpacity = interpolate(t, [0.85, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const rand = rng(91);

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 22}, (_, i) => {
          const ang = (i / 22) * Math.PI * 2 + rand() * 0.14;
          const r0 = 80 + k * 520 + rand() * 90;
          const len = 140 + k * 460;
          const x1 = cx + Math.cos(ang) * r0;
          const y1 = cy + Math.sin(ang) * r0;
          const x2 = cx + Math.cos(ang) * (r0 + len);
          const y2 = cy + Math.sin(ang) * (r0 + len);
          const col = i % 3 === 0 ? accent : i % 3 === 1 ? VS.V.note : '#FFFFFF';
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={col}
              strokeWidth={3 + t * 5}
              strokeLinecap="round"
              opacity={(1 - floodOpacity * 0.4) * clamp01(t * 2.4) * 0.8}
            />
          );
        })}
        <circle cx={cx} cy={cy} r={r} fill={targetBg} opacity={0.22 + t * 0.78} />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={VS.V.note} strokeWidth={Math.max(2, 12 * (1 - t * 0.6))} opacity={clamp01((1 - floodOpacity) * 1.4)} />
        <circle cx={cx} cy={cy} r={Math.max(12, r * 0.72)} fill="none" stroke={accent} strokeWidth={4} strokeDasharray="24 18" opacity={clamp01((1 - floodOpacity) * 1.1)} />
      </svg>
      <AbsoluteFill style={{background: targetBg, opacity: floodOpacity}} />
    </AbsoluteFill>
  );
};

/** S2 In: Drafting laser crosshair + registration brackets unfolding rapidly out of `#0F3A6E`. */
export const BlueprintUnfoldIn: React.FC<{
  cx?: number;
  cy?: number;
  dur?: number;
}> = ({cx = 540, cy = 780, dur = 12}) => {
  const frame = useCurrentFrame();
  if (frame >= dur + 6) return null;

  const p = prog(frame, dur);
  const k = EASE(p);
  const bgFade = 1 - prog(frame, 6);
  const lineFade = frame < dur ? 1 : 1 - prog(frame - dur, 6);
  const spanX = 460 * k;
  const spanY = 480 * k;
  const off = (1 - k) * 40;
  const bx0 = 96;
  const bx1 = 964;
  const by0 = 320;
  const by1 = 1280;
  const bl = 36;

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {bgFade > 0.01 && <AbsoluteFill style={{background: VS.V.blue, opacity: bgFade}} />}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: lineFade}}>
        <line x1={cx - spanX} y1={cy} x2={cx + spanX} y2={cy} stroke={VS.V.line} strokeWidth={3} opacity={0.85} />
        <line x1={cx} y1={cy - spanY} x2={cx} y2={cy + spanY} stroke={VS.V.note} strokeWidth={2.5} opacity={0.75} />
        <circle cx={cx} cy={cy} r={14 + 90 * k} fill="none" stroke={VS.V.yellow} strokeWidth={3} opacity={0.9 * (1 - p * 0.45)} />
        <rect x={bx0 - off} y={by0 - off} width={bx1 - bx0 + off * 2} height={by1 - by0 + off * 2} fill="none" stroke={VS.V.note} strokeWidth={1.5} strokeDasharray="10 10" opacity={0.45 * k} />
        <path d={`M${bx0 - off} ${by0 - off + bl} V${by0 - off} H${bx0 - off + bl}`} fill="none" stroke={VS.V.yellow} strokeWidth={5} />
        <path d={`M${bx1 + off - bl} ${by0 - off} H${bx1 + off} V${by0 - off + bl}`} fill="none" stroke={VS.V.yellow} strokeWidth={5} />
        <path d={`M${bx0 - off} ${by1 + off - bl} V${by1 + off} H${bx0 - off + bl}`} fill="none" stroke={VS.V.yellow} strokeWidth={5} />
        <path d={`M${bx1 + off - bl} ${by1 + off} H${bx1 + off} V${by1 + off - bl}`} fill="none" stroke={VS.V.yellow} strokeWidth={5} />
      </svg>
    </AbsoluteFill>
  );
};

/** S2 -> S3: Orbital flare + particle shatter dissolving cleanly into Particle `#05090C`. */
export const ParticleShatterOut: React.FC<{
  cx?: number;
  cy?: number;
  win?: number;
  targetBg?: string;
}> = ({cx = 540, cy = 740, win = 10, targetBg = PT.Q.bg}) => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const join = String(scene.data?.join ?? '');
  if (join !== 'both' && join !== 'out') return null;

  const f = frame - (scene.duration - win);
  if (f < 0) return null;

  const t = clamp01(f / win);
  const flood = interpolate(t, [0.85, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const rand = rng(307);

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: targetBg, opacity: t * 0.72}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <circle cx={cx} cy={cy} r={40 + t * 520} fill="none" stroke={PT.Q.green} strokeWidth={8 * (1 - t * 0.5)} opacity={clamp01((1 - flood) * 1.4)} />
        {Array.from({length: 36}, (_, i) => {
          const ang = (i / 36) * Math.PI * 2 + rand() * 0.25;
          const dist = (60 + rand() * 240) * Math.pow(t, 0.85) + 40;
          const px = cx + Math.cos(ang) * dist;
          const py = cy + Math.sin(ang) * dist * 1.15;
          const s = 6 + rand() * 14;
          const col = i % 3 === 0 ? PT.Q.green : i % 3 === 1 ? VS.V.yellow : PT.Q.cyan;
          return <rect key={i} x={px - s / 2} y={py - s / 2} width={s} height={s} rx={2} fill={col} opacity={clamp01((1 - flood * 0.7) * 1.2)} />;
        })}
      </svg>
      <AbsoluteFill style={{background: targetBg, opacity: flood}} />
    </AbsoluteFill>
  );
};

/** S3 In: Mint HUD corner brackets lock inward immediately out of `#05090C`. */
export const ParticleAssembleIn: React.FC<{dur?: number}> = ({dur = 12}) => {
  const frame = useCurrentFrame();
  if (frame >= dur + 5) return null;
  const p = prog(frame, dur);
  const k = EASE(p);
  const bgFade = 1 - prog(frame, 5);
  const out = frame < dur ? 1 : 1 - prog(frame - dur, 5);
  const inset = (1 - k) * 75;
  const cx = 540;
  const cy = 760;

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {bgFade > 0.01 && <AbsoluteFill style={{background: PT.Q.bg, opacity: bgFade}} />}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: out}}>
        <circle cx={cx} cy={cy} r={220 * (1 - k * 0.65) + 40} fill="none" stroke={PT.Q.green} strokeWidth={3} strokeDasharray="16 14" opacity={0.85} />
      </svg>
      <div style={{position: 'absolute', inset: 0, opacity: out}}>
        <PT.Lock x={96 - inset} y={320 - inset} w={868 + inset * 2} h={960 + inset * 2} p={k} color={PT.Q.green} />
      </div>
    </AbsoluteFill>
  );
};

/** S3 -> S4: Molten amber laser scanline sweeps top-to-bottom into `#0B0D12`. */
export const LaserScanWipeOut: React.FC<{win?: number}> = ({win = 10}) => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const f = frame - (scene.duration - win);
  if (f < 0) return null;

  const t = clamp01(f / win);
  const scanY = Math.pow(t, 1.15) * 1920;
  const flood = interpolate(t, [0.9, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: scanY, background: VS.V.obsidian}} />
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: scanY - 10,
          width: 1080,
          height: 16,
          background: `linear-gradient(90deg, ${VS.V.amber}, #FFFFFF, ${VS.V.ice})`,
          boxShadow: `0 0 36px ${VS.V.amberHi}, 0 0 60px ${VS.V.ice}`,
          opacity: 1 - flood,
        }}
      />
      <AbsoluteFill style={{background: VS.V.obsidian, opacity: flood}} />
    </AbsoluteFill>
  );
};

/** S4 In: Glowing amber laser line clears straight down immediately from y=0. */
export const KeynoteLaserIn: React.FC<{dur?: number}> = ({dur = 10}) => {
  const frame = useCurrentFrame();
  if (frame >= dur + 3) return null;
  const k = EASE(prog(frame, dur));
  const yCut = k * 1920;

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 0, top: yCut, width: 1080, height: Math.max(0, 1920 - yCut), background: VS.V.obsidian, opacity: 0.92}} />
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: yCut - 6,
          width: 1080,
          height: 12,
          background: VS.V.amberHi,
          boxShadow: `0 0 28px ${VS.V.amber}`,
          opacity: 1 - prog(frame, 4, dur - 3),
        }}
      />
    </AbsoluteFill>
  );
};

/** S4 -> S5: Warm editorial paper `#F6F3EC` with red Swiss rule slides in smoothly from right. */
export const EditorialSlideOut: React.FC<{win?: number}> = ({win = 10}) => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const f = frame - (scene.duration - win);
  if (f < 0) return null;

  const t = clamp01(f / win);
  const k = Math.pow(t, 0.9);
  const left = (1 - k) * 1080;

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          left,
          top: 0,
          width: 1080,
          height: 1920,
          background: VS.V.paper,
          borderLeft: `16px solid ${VS.V.red}`,
          boxShadow: '-30px 0 80px rgba(0,0,0,0.45)',
        }}
      />
    </AbsoluteFill>
  );
};

/** S5 In: Quick Swiss red masthead reveal (cover clears immediately across frames 0..6). */
export const EditorialSlideIn: React.FC<{dur?: number}> = ({dur = 10}) => {
  const frame = useCurrentFrame();
  if (frame >= dur + 4) return null;
  const k = EASE(prog(frame, dur));
  const bgFade = 1 - prog(frame, 6);
  const ruleFade = frame < dur ? 1 : 1 - prog(frame - dur, 4);

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {bgFade > 0.01 && <AbsoluteFill style={{background: VS.V.paper, opacity: bgFade}} />}
      <div style={{position: 'absolute', left: 100, top: 320, width: 860 * k, height: 6, background: VS.V.red, opacity: ruleFade}} />
    </AbsoluteFill>
  );
};

/** S5 -> S6: Crisp vertical data sheet wipe upward into `#FFFFFF`. */
export const MatchCutPushOut: React.FC<{win?: number}> = ({win = 10}) => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const f = frame - (scene.duration - win);
  if (f < 0) return null;

  const t = clamp01(f / win);
  const k = Math.pow(t, 0.95);
  const top = (1 - k) * 1920;

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top,
          width: 1080,
          height: 1920,
          background: VS.V.white,
          borderTop: `12px solid ${VS.V.purple}`,
          boxShadow: '0 -24px 60px rgba(109,63,224,0.28)',
        }}
      />
    </AbsoluteFill>
  );
};

/** S6 In: Purple datum rule sweeps out rapidly uncovering live data stage in frames 0..8. */
export const MatchCutPushIn: React.FC<{dur?: number}> = ({dur = 9}) => {
  const frame = useCurrentFrame();
  if (frame >= dur + 3) return null;
  const k = EASE(prog(frame, dur));
  const top = -k * 1920;

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top,
          width: 1080,
          height: 1920,
          background: 'rgba(255,255,255,0.88)',
          borderBottom: `10px solid ${VS.V.purple}`,
        }}
      />
    </AbsoluteFill>
  );
};

/** S6 -> S7: Darkroom red safelight flash plunging into `#0D0807`. */
export const SafelightFlashOut: React.FC<{win?: number}> = ({win = 10}) => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const f = frame - (scene.duration - win);
  if (f < 0) return null;

  const t = clamp01(f / win);
  const redPulse = Math.sin(t * Math.PI) * 0.72;
  const darkFlood = interpolate(t, [0.6, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: VS.V.safe, opacity: redPulse}} />
      <AbsoluteFill style={{background: VS.V.dark, opacity: darkFlood}} />
    </AbsoluteFill>
  );
};

/** S7 In: Red safelight exposure clears rapidly out of `#0D0807`. */
export const SafelightFlashIn: React.FC<{dur?: number}> = ({dur = 10}) => {
  const frame = useCurrentFrame();
  if (frame >= dur + 3) return null;
  const p = prog(frame, dur);
  const darkFade = 1 - prog(frame, 6);
  const glow = Math.sin(p * Math.PI) * 0.35;

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {darkFade > 0.01 && <AbsoluteFill style={{background: VS.V.dark, opacity: darkFade}} />}
      {glow > 0.01 && <AbsoluteFill style={{background: `radial-gradient(circle at 72% 20%, rgba(255,90,60,${glow}), transparent 65%)`}} />}
    </AbsoluteFill>
  );
};

/** S7 -> S8: Darkroom warm exposure swell opening into crisp Editorial paper `#F6F3EC`. */
export const WarmExposeOut: React.FC<{win?: number}> = ({win = 10}) => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const f = frame - (scene.duration - win);
  if (f < 0) return null;

  const t = clamp01(f / win);
  const peachPeak = Math.sin(t * Math.PI) * 0.55;
  const paperFlood = interpolate(t, [0.65, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: VS.V.safe, opacity: peachPeak}} />
      <AbsoluteFill style={{background: VS.V.paper, opacity: paperFlood}} />
    </AbsoluteFill>
  );
};

/** S8 In: Editorial warmth settles rapidly across frames 0..7. */
export const WarmExposeIn: React.FC<{dur?: number}> = ({dur = 8}) => {
  const frame = useCurrentFrame();
  if (frame >= dur) return null;
  return <AbsoluteFill style={{background: VS.V.paper, opacity: 1 - prog(frame, dur), pointerEvents: 'none'}} />;
};

/** S8 Closing: MiniMax-H3 six-bladed hexagonal camera iris snapping shut cleanly at scene end. */
export const CameraIrisClose: React.FC<{closeDur?: number}> = ({closeDur = 44}) => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const start = Math.max(0, scene.duration - closeDur - 8);
  const irisF = frame - start;
  if (irisF < 0) return null;

  const t = clamp01(irisF / closeDur);
  const r = 1380 * Math.pow(1 - t, 1.85);
  const rot = frame * 0.032;
  const cx = 540;
  const cy = 740;
  const pts = Array.from({length: 6}, (_, i) => {
    const a = rot + (i * Math.PI) / 3;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
  const far = 2600;
  const out = (i: number) => {
    const a = rot + (i * Math.PI) / 3;
    return [pts[i % 6][0] + far * Math.cos(a), pts[i % 6][1] + far * Math.sin(a)];
  };

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {pts.map((p, i) => {
          const q = pts[(i + 1) % 6];
          const o1 = out(i);
          const o2 = out(i + 1);
          const d = `M${p[0]} ${p[1]} L${q[0]} ${q[1]} L${o2[0]} ${o2[1]} L${o1[0]} ${o1[1]} Z`;
          return <path key={i} d={d} fill={i % 2 ? '#161412' : '#1F1B17'} stroke="#3A332C" strokeWidth={3} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};
