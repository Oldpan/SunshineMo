// 9:16 Vertical 5-Style V3 Master Choreography & VFX Toolkit (1080×1920 @ 30fps, 128 BPM)
// V3 Upgrades (incorporating minimax-h3-image-shorts spatial clarity & spoken-phrase choreography across our 5 signature styles):
//   - Zero nervous whole-screen beat jitter: smooth cinematic push (useScenePush) + purposeful spoken-word animations (useSubMatch)
//   - Guaranteed non-overlapping vertical grid: TopChapterHud (174..218) -> SceneHead (238..352) -> Stage (376..1260) -> 64px Subtitles (bottom 396)
//   - Mobile-first enlarged typography (+25–45% across every tier: 60–68px headlines, 30–34px body, 26–30px badges, 84–140px keyword slams)
//   - SoloFocusToCollage916 & SoloWipeSequence916: Solo uncropped full-stage spotlight -> shrink-back -> aspect-matched collage!
//   - PenHighlight916 & KineticCallout916: Live red-pen box drawing & spoken-phrase kinetic callouts
//   - Zero cropped heads/tops: uncropped fit="contain" + ambient blur backdrop everywhere + dynamic aspect-matched FilmstripCarousel916
//   - Fly-in Ref Convergence MultiRefFusion916: reference cards fly into the center as the masterpiece blooms full-stage!
import React from 'react';
import {AbsoluteFill, Img, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT_MONO, FONT_NUM, FONT_ZH, THEMES} from '@atv/lib/theme';
import {clamp01, EASE, prog, useBeats, useScene} from '@atv/lib/timing';
import * as PF from '../../../shared/popflat';
import * as VS from '../../../shared/vstyles';

// 5 Signature Visual Themes (controls Video.tsx subtitle contrast!)
THEMES.kinetic = {bg: '#0E0F0E', bg2: '#171917', accent: '#DDF53D', accentSoft: '#22261A', ink: '#F1EEE6', dark: true};
THEMES.prism = {bg: '#F4F7FB', bg2: '#E2EAF5', accent: '#0284C7', accentSoft: '#DCEEFB', ink: '#0F172A', dark: false};
THEMES.bauhaus = {bg: '#F5F0E4', bg2: '#EAE2CE', accent: '#D83828', accentSoft: '#F6DFDA', ink: '#141413', dark: false};
THEMES.ink = {bg: '#EFE6D0', bg2: '#E5DAC0', accent: '#C4281E', accentSoft: '#EFE0D5', ink: '#161412', dark: false};
THEMES.shinkai = {bg: '#162452', bg2: '#2A438A', accent: '#FFB870', accentSoft: '#24356B', ink: '#F8FBFF', dark: true};

export {PF, VS, clamp01, EASE, prog, useBeats, useScene, FONT_MONO, FONT_NUM, FONT_ZH};
export const {Abs, Center, Mono, Num, Sans, Serif, useSerif, V} = VS;
export const {Burst, during, lerp, pop, rise, Ring, rng, SAFE, shakeAt, slam, Sparkles, useSub} = PF;

export const FONT_COND = '"DIN Condensed", "Helvetica Neue", "Montserrat", sans-serif';
export const FONT_SERIF = '"Songti SC", "Noto Serif SC", "STSong", Georgia, serif';

export type StyleMode = 'kinetic' | 'prism' | 'bauhaus' | 'ink' | 'shinkai';

export const BPM = 128;
export const FRAMES_PER_BEAT = (60 / BPM) * 30;

export const KIN = {
  ink: '#0E0F0E',
  ink2: '#171917',
  cream: '#F1EEE6',
  lime: '#DDF53D',
  blue: '#2F3CFF',
  red: '#E8412F',
  cyan: '#3BF0FF',
  grey: '#8B908A',
} as const;

export const PRISM = {
  bgTop: '#F4F7FB',
  bgBot: '#E2EBF6',
  ink: '#0F172A',
  sub: '#334155',
  cyan: '#0284C7',
  indigo: '#4F46E5',
  pink: '#DB2777',
  amber: '#D97706',
  grad: 'linear-gradient(115deg, #06B6D4 0%, #6366F1 38%, #EC4899 72%, #F59E0B 100%)',
} as const;

export const BAU = {
  canvas: '#F5F0E4',
  red: '#D83828',
  blue: '#1A4BB8',
  yellow: '#F2B705',
  black: '#141413',
  grid: 'rgba(20,20,19,0.10)',
} as const;

export const INK = {
  paper: '#EFE6D0',
  paperHi: '#F7F1E2',
  charcoal: '#161412',
  dense: '#2A2724',
  mid: '#4C463F',
  light: '#8E8577',
  cyanInk: '#4A6982',
  ochre: '#B87338',
  seal: '#C4281E',
} as const;

export const SHIN = {
  dayTop: '#16459E',
  dayMid: '#4CA6EE',
  dayLow: '#DDF0FF',
  dayWarm: '#FFE1C2',
  twiTop: '#141F4A',
  twiMid: '#4B3C88',
  twiRose: '#D46478',
  twiGold: '#FFB973',
  ink: '#FFFFFF',
  gold: '#FFE29A',
  cyan: '#7EE8FF',
  glassBg: 'rgba(11, 20, 48, 0.84)',
  glassRim: 'rgba(255, 240, 205, 0.56)',
} as const;

export const CHAPTERS9: {id: string; short: string; style: StyleMode}[] = [
  {id: 's01_hook', short: '总览', style: 'kinetic'},
  {id: 's04_photo_light', short: '人像', style: 'prism'},
  {id: 's05_native_4k', short: '4K', style: 'shinkai'},
  {id: 's06_typography', short: '商图', style: 'bauhaus'},
  {id: 's07_edit_lock', short: '精修', style: 'ink'},
  {id: 's08_relight_style', short: '光影', style: 'shinkai'},
  {id: 's09_multiref', short: '融合', style: 'kinetic'},
  {id: 's10_outro', short: '水墨', style: 'ink'},
];

// ------------------------------------------------------------------ Deterministic math & Timing Hooks
export const useDurs = (): number[] => useScene().beats.map((x) => x.duration);
export const after = (f: number, delay = 0) => f - delay;

const hash01 = (n: number): number => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

/** Used ONLY for tiny REC dot / EQ bar indicator — NEVER for whole-screen jitter! */
export const useBeatPulse = () => {
  const frame = useCurrentFrame();
  const beatIdx = Math.floor(frame / FRAMES_PER_BEAT);
  const beatPhase = (frame % FRAMES_PER_BEAT) / FRAMES_PER_BEAT;
  const pulse = Math.pow(Math.max(0, 1 - beatPhase * 2.6), 2);
  const downbeat = beatIdx % 2 === 0 ? pulse : pulse * 0.45;
  return {beatIdx, beatPhase, pulse, downbeat};
};

/** Smooth cinematic slow camera push across a scene (1.00 -> 1.016) — replaces nervous beat-punch jitter! */
export const useScenePush = (amount = 0.016): number => {
  const frame = useCurrentFrame();
  const {duration} = useScene();
  return 1 + amount * clamp01(frame / Math.max(1, duration));
};

/** Back-compat alias kept steady (zero jitter) */
export const useBeatPunch = (_strength = 0): number => useScenePush(0.014);

/**
 * Returns a lookup helper `subAt(beatIdx, keyword, fallbackFrac)` -> exact scene-local frame
 * when the spoken subtitle chunk containing `keyword` starts in beat `beatIdx`.
 * Completely resilient to `sub_max_w` changes!
 */
export const useSubFrame = () => {
  const scene = useScene();
  return (bi: number, keyword: string, fallbackFrac = 0.5): number => {
    const bt = scene.beats[bi];
    if (!bt) return 99999;
    const hit = bt.subs.find((s) => s.text.includes(keyword));
    if (!hit) return bt.from + Math.round(bt.duration * fallbackFrac);
    const idx = hit.text.indexOf(keyword);
    // Proportionally interpolate within the subtitle chunk so multiple keywords
    // in the same chunk never collapse onto the same frame and skip a solo shot.
    const frac = idx > 1 && hit.text.length > 0 ? idx / hit.text.length : 0;
    return hit.from + Math.round(hit.duration * frac);
  };
};

/** Returns `frame - subAt(bi, keyword, fallbackFrac)` (negative before the keyword is spoken, >= 0 once spoken). */
export const useSubMatch = () => {
  const frame = useCurrentFrame();
  const subAt = useSubFrame();
  return (bi: number, keyword: string, fallbackFrac = 0.5): number => frame - subAt(bi, keyword, fallbackFrac);
};

// ------------------------------------------------------------------ V3 PURPOSEFUL VFX OVERLAYS

export const ShutterFlash916: React.FC<{triggers: number[]; color?: string; maxAlpha?: number}> = ({
  triggers,
  color = '#FFFFFF',
  maxAlpha = 0.34,
}) => {
  const frame = useCurrentFrame();
  let alpha = 0;
  for (const t of triggers) {
    const dt = frame - t;
    if (dt >= 0 && dt < 7) {
      alpha = Math.max(alpha, (1 - dt / 7) * (1 - dt / 7) * maxAlpha);
    }
  }
  if (alpha < 0.01) return null;
  return <AbsoluteFill style={{background: color, opacity: alpha, pointerEvents: 'none', zIndex: 40}} />;
};

export const ChromaticImpact916: React.FC<{triggers: number[]; accent?: string}> = ({triggers, accent = KIN.lime}) => {
  const frame = useCurrentFrame();
  let activeDt = -1;
  let seed = 0;
  for (let i = 0; i < triggers.length; i++) {
    const dt = frame - triggers[i];
    if (dt >= 0 && dt < 12) {
      activeDt = dt;
      seed = i * 37 + dt;
      break;
    }
  }
  if (activeDt < 0) return null;
  const k = 1 - activeDt / 12;
  const ringR = lerp(40, 680, EASE(activeDt / 12));

  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 35, overflow: 'hidden'}}>
      <svg style={{position: 'absolute', inset: 0}} width={1080} height={1920}>
        <circle cx={540} cy={840} r={ringR} fill="none" stroke={accent} strokeWidth={10 * k} opacity={k * 0.85} />
        <circle cx={540} cy={840} r={ringR * 0.72} fill="none" stroke={KIN.cyan} strokeWidth={5 * k} opacity={k * 0.65} />
      </svg>
      {activeDt < 5 &&
        [0, 1, 2].map((idx) => {
          const y = 260 + hash01(seed + idx * 13) * 980;
          const h = 8 + hash01(seed + idx * 29) * 24;
          const dx = (hash01(seed + idx * 17) - 0.5) * 80;
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: y,
                height: h,
                transform: `translateX(${dx}px)`,
                background: idx % 2 === 0 ? `rgba(59,240,255,${0.28 * k})` : `rgba(232,65,47,${0.24 * k})`,
              }}
            />
          );
        })}
    </AbsoluteFill>
  );
};

export const SpecularSweep916: React.FC<{f: number; period?: number; opacity?: number}> = ({f, period = 76, opacity = 0.38}) => {
  if (f < 0) return null;
  const t = (f % period) / period;
  if (t > 0.45) return null;
  const x = lerp(-40, 140, EASE(t / 0.45));
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 14}}>
      <div
        style={{
          position: 'absolute',
          left: `${x}%`,
          top: '-30%',
          width: '28%',
          height: '160%',
          transform: 'rotate(22deg)',
          background:
            'linear-gradient(90deg, transparent 0%, rgba(6,182,212,0.32) 28%, rgba(255,255,255,0.8) 50%, rgba(236,72,153,0.28) 72%, transparent 100%)',
          opacity,
        }}
      />
    </div>
  );
};

export const BauhausGate916: React.FC<{triggers: number[]}> = ({triggers}) => {
  const frame = useCurrentFrame();
  let dt = -1;
  for (const t of triggers) {
    const d = frame - t;
    if (d >= 0 && d < 9) {
      dt = d;
      break;
    }
  }
  if (dt < 0) return null;
  const p = EASE(dt / 9);
  const w1 = lerp(1080, 0, clamp01(p * 1.15));
  const w2 = lerp(1080, 0, clamp01((p - 0.08) * 1.18));
  const w3 = lerp(1080, 0, clamp01((p - 0.16) * 1.25));
  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 36, overflow: 'hidden'}}>
      <div style={{position: 'absolute', right: 0, top: 240, width: w1, height: 340, background: BAU.red, opacity: 0.90}} />
      <div style={{position: 'absolute', left: 0, top: 580, width: w2, height: 340, background: BAU.yellow, opacity: 0.90}} />
      <div style={{position: 'absolute', right: 0, top: 920, width: w3, height: 340, background: BAU.blue, opacity: 0.90}} />
    </AbsoluteFill>
  );
};

export const InkBrushReveal916: React.FC<{triggers: number[]}> = ({triggers}) => {
  const frame = useCurrentFrame();
  let dt = -1;
  for (const t of triggers) {
    const d = frame - t;
    if (d >= 0 && d < 11) {
      dt = d;
      break;
    }
  }
  if (dt < 0) return null;
  const p = EASE(dt / 11);
  const x = lerp(-260, 1280, p);
  const alpha = (1 - p) * 0.62;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 36, overflow: 'hidden'}}>
      <svg width={1080} height={1920}>
        <defs>
          <filter id="inkSwipeBlur">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        <path
          d={`M ${x} 360 Q ${x + 120} 640 ${x - 40} 940 T ${x + 80} 1300 L ${x - 220} 1300 Q ${x - 160} 920 ${x - 260} 360 Z`}
          fill={INK.charcoal}
          opacity={alpha}
          filter="url(#inkSwipeBlur)"
        />
      </svg>
    </AbsoluteFill>
  );
};

export const ShinkaiLensStreak916: React.FC<{triggers: number[]}> = ({triggers}) => {
  const frame = useCurrentFrame();
  let dt = -1;
  for (const t of triggers) {
    const d = frame - t;
    if (d >= 0 && d < 12) {
      dt = d;
      break;
    }
  }
  if (dt < 0) return null;
  const p = EASE(dt / 12);
  const k = Math.sin(p * Math.PI);
  const y = lerp(460, 1180, p);
  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 36, overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          left: -80,
          right: -80,
          top: y - 42,
          height: 84,
          background: 'linear-gradient(180deg, transparent, rgba(126,232,255,0.42), rgba(255,248,220,0.9), rgba(255,184,112,0.42), transparent)',
          opacity: k * 0.82,
        }}
      />
    </AbsoluteFill>
  );
};

/** NEW V3: Spoken-Phrase Kinetic Keyword Slam (huge bold pop-up synced to voice, auto-fades out cleanly!) */
export const KineticCallout916: React.FC<{
  text: string;
  sub?: string;
  f: number;
  hold?: number;
  y?: number;
  mode: StyleMode;
  size?: number;
}> = ({text, sub, f, hold = 46, y = 760, mode, size = 82}) => {
  const {fps} = useVideoConfig();
  if (f < 0 || f > hold + 12) return null;
  const sIn = spring({frame: f, fps, config: {damping: 12, stiffness: 220}});
  const outOp = f > hold ? 1 - clamp01((f - hold) / 10) : 1;
  const sc = lerp(1.55, 1, sIn) * (f > hold ? lerp(1, 0.9, clamp01((f - hold) / 10)) : 1);

  const bg =
    mode === 'kinetic'
      ? KIN.lime
      : mode === 'bauhaus'
        ? BAU.red
        : mode === 'prism'
          ? PRISM.ink
          : mode === 'ink'
            ? INK.seal
            : SHIN.gold;
  const fg = mode === 'kinetic' || mode === 'shinkai' ? KIN.ink : '#FFFFFF';
  const border =
    mode === 'bauhaus'
      ? `6px solid ${BAU.black}`
      : mode === 'kinetic'
        ? `5px solid ${KIN.ink}`
        : mode === 'ink'
          ? `4px solid ${INK.paperHi}`
          : `4px solid rgba(255,255,255,0.85)`;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: y,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 32,
        opacity: clamp01(f / 4) * outOp,
      }}
    >
      <div
        style={{
          background: bg,
          color: fg,
          border,
          borderRadius: mode === 'kinetic' || mode === 'bauhaus' ? 0 : 20,
          padding: '16px 38px',
          transform: `scale(${sc}) rotate(-2deg)`,
          boxShadow: mode === 'bauhaus' ? `12px 12px 0 ${BAU.black}` : '0 24px 54px rgba(0,0,0,0.48)',
          textAlign: 'center',
        }}
      >
        <div style={{fontFamily: mode === 'ink' ? FONT_SERIF : FONT_ZH, fontSize: size, fontWeight: 900, lineHeight: 1.05, letterSpacing: 1}}>
          {text}
        </div>
        {sub && (
          <div style={{fontFamily: FONT_MONO, fontSize: 26, fontWeight: 900, marginTop: 6, opacity: 0.9, letterSpacing: 1.5}}>
            {sub}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * NEW V3: Animated Editor's Pen Highlight Box over a `fit="contain"` image frame!
 * Automatically computes exact letterboxed bounds from (imgW, imgH) inside (x, y, w, h)
 * so the animated stroke ALWAYS lands pixel-accurate on the spoken word/detail!
 */
export const PenHighlight916: React.FC<{
  frameX: number;
  frameY: number;
  frameW: number;
  frameH: number;
  imgW: number;
  imgH: number;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  f: number;
  color?: string;
  label?: string;
  labelPos?: 'top' | 'bottom';
}> = ({frameX, frameY, frameW, frameH, imgW, imgH, x0, y0, x1, y1, f, color = BAU.red, label, labelPos = 'top'}) => {
  if (f < 0) return null;
  const p = EASE(clamp01(f / 14));
  const sc = Math.min(frameW / imgW, frameH / imgH);
  const renW = imgW * sc;
  const renH = imgH * sc;
  const ox = frameX + (frameW - renW) / 2;
  const oy = frameY + (frameH - renH) / 2;

  const bx = ox + x0 * renW - 8;
  const by = oy + y0 * renH - 8;
  const bw = (x1 - x0) * renW + 16;
  const bh = (y1 - y0) * renH + 16;
  const per = 2 * (bw + bh);

  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 28}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <rect
          x={bx}
          y={by}
          width={bw}
          height={bh}
          rx={8}
          fill={`${color}18`}
          stroke={color}
          strokeWidth={7}
          strokeDasharray={per}
          strokeDashoffset={per * (1 - p)}
        />
      </svg>
      {label && f > 6 && (
        <div
          style={{
            position: 'absolute',
            left: Math.max(76, Math.min(1004 - 280, bx)),
            top: labelPos === 'top' ? Math.max(380, by - 58) : by + bh + 12,
            background: color,
            color: '#FFFFFF',
            fontFamily: FONT_ZH,
            fontSize: 30,
            fontWeight: 900,
            padding: '7px 20px',
            boxShadow: '0 10px 26px rgba(0,0,0,0.38)',
            whiteSpace: 'nowrap',
            ...pop(f, 6),
          }}
        >
          {label}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 5 Signature Scene Transitions
export type TransKind = 'zoom' | 'iris' | 'bauhaus' | 'ink' | 'flare' | 'shutter' | 'slash' | 'none';

export const TransitionWrap916: React.FC<{
  enter?: TransKind;
  exit?: TransKind;
  accent?: string;
  children: React.ReactNode;
}> = ({enter = 'zoom', exit = 'none', accent = KIN.lime, children}) => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const dur = scene.duration;
  const IN_F = 11;
  const OUT_F = 9;

  const pIn = clamp01(frame / IN_F);
  const eIn = EASE(pIn);
  const outStart = dur - OUT_F;
  const pOut = frame > outStart ? clamp01((frame - outStart) / OUT_F) : 0;
  const eOut = EASE(pOut);

  let clipPath: string | undefined;
  let transform = '';
  let opacity = 1;
  let overlay: React.ReactNode = null;

  if (frame < IN_F && enter !== 'none') {
    if (enter === 'zoom') {
      const sc = lerp(1.14, 1, eIn);
      transform = `scale(${sc})`;
      opacity = clamp01(pIn * 2.4);
      const barY = lerp(-90, 1980, eIn);
      overlay = (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: barY,
            height: 22,
            background: accent,
            opacity: 1 - eIn,
            pointerEvents: 'none',
          }}
        />
      );
    } else if (enter === 'iris') {
      const r = lerp(4, 148, eIn);
      clipPath = `circle(${r}% at 50% 48%)`;
      overlay = (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '48%',
            width: `${r * 2.04}%`,
            height: `${r * 2.04}%`,
            transform: 'translate(-50%, -50%)',
            borderRadius: '50%',
            border: `5px solid ${accent}`,
            opacity: (1 - eIn) * 0.92,
            pointerEvents: 'none',
          }}
        />
      );
    } else if (enter === 'bauhaus') {
      const x1 = lerp(0, 1140, eIn);
      const x2 = lerp(0, 1140, clamp01(eIn * 1.18));
      const x3 = lerp(0, 1140, clamp01(eIn * 1.35));
      overlay = (
        <AbsoluteFill style={{pointerEvents: 'none', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: x3, top: 0, width: 1080, height: 640, background: BAU.red}} />
          <div style={{position: 'absolute', left: x2, top: 640, width: 1080, height: 640, background: BAU.yellow}} />
          <div style={{position: 'absolute', left: x1, top: 1280, width: 1080, height: 640, background: BAU.blue}} />
        </AbsoluteFill>
      );
    } else if (enter === 'ink') {
      const r = lerp(10, 145, eIn);
      clipPath = `circle(${r}% at 50% 42%)`;
      overlay = (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 42%, transparent ${Math.max(0, r - 18)}%, rgba(22,20,18,${(1 - eIn) * 0.78}) ${r}%, ${INK.paper} ${r + 12}%)`,
            pointerEvents: 'none',
          }}
        />
      );
    } else if (enter === 'flare') {
      const sweep = lerp(-360, 1520, eIn);
      opacity = clamp01(pIn * 2.0);
      overlay = (
        <AbsoluteFill style={{pointerEvents: 'none', overflow: 'hidden'}}>
          <div
            style={{
              position: 'absolute',
              left: sweep - 280,
              top: -200,
              width: 560,
              height: 2320,
              transform: 'rotate(16deg)',
              background: 'linear-gradient(90deg, transparent, rgba(255,244,210,0.92), rgba(126,232,255,0.62), transparent)',
              opacity: 1 - eIn * 0.85,
            }}
          />
        </AbsoluteFill>
      );
    } else if (enter === 'shutter') {
      const gap = lerp(52, 0, eIn);
      clipPath = `inset(${gap}% 0 ${gap}% 0)`;
    } else if (enter === 'slash') {
      const x = lerp(-12, 118, eIn);
      clipPath = `polygon(0 0, ${x}% 0, ${Math.max(0, x - 20)}% 100%, 0 100%)`;
    }
  }

  if (pOut > 0 && exit !== 'none') {
    if (exit === 'zoom') {
      transform = `scale(${lerp(1, 0.95, eOut)})`;
      opacity = 1 - eOut * 0.42;
    } else if (exit === 'flare') {
      overlay = (
        <AbsoluteFill
          style={{
            background: `linear-gradient(120deg, rgba(255,245,220,${eOut * 0.65}), rgba(126,232,255,${eOut * 0.38}))`,
            pointerEvents: 'none',
          }}
        />
      );
    } else if (exit === 'ink') {
      overlay = (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 50%, rgba(239,230,208,${eOut * 0.78}) 0%, rgba(22,20,18,${eOut * 0.35}) 100%)`,
            pointerEvents: 'none',
          }}
        />
      );
    } else {
      opacity = 1 - eOut * 0.28;
    }
  }

  return (
    <AbsoluteFill style={{clipPath, transform: transform || undefined, opacity}}>
      {children}
      {overlay}
    </AbsoluteFill>
  );
};

// ============================================================================
// 5 FULL-FRAME STAGES (Smooth Cinematic Push — ZERO nervous beat-jitter!)
// ============================================================================

export const KineticStage: React.FC<{
  variant?: 'ink' | 'lime' | 'blue' | 'cream';
  topLeft?: string;
  topRight?: string;
  tape?: string;
  chapterIdx?: number;
  shake?: {dx: number; dy: number};
  children: React.ReactNode;
}> = ({
  variant = 'ink',
  topLeft = 'SENSETIME // U1.6',
  topRight = 'REC 128 BPM',
  tape = '✳ AESTHETIC +10.5% ↗ NATIVE 4K ✳ 65+ ZERO-FLAW TESTS ↗ DENSE INFOGRAPHICS ✳ ',
  chapterIdx = 0,
  shake = {dx: 0, dy: 0},
  children,
}) => {
  const frame = useCurrentFrame();
  const {pulse} = useBeatPulse();
  const push = useScenePush(0.015);
  const bg = variant === 'lime' ? KIN.lime : variant === 'blue' ? KIN.blue : variant === 'cream' ? KIN.cream : KIN.ink;
  const dark = variant === 'ink' || variant === 'blue';
  const hudCol = variant === 'lime' || variant === 'cream' ? KIN.ink : KIN.lime;
  const gridDrift = (frame * 0.9) % 60;
  const tapeShift = -((frame * 3.2) % 980);
  const padX = 28;
  const padTop = 64;
  const padBot = 178;

  return (
    <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
      <svg style={{position: 'absolute', inset: 0}} width={1080} height={1920}>
        <defs>
          {dark ? (
            <pattern id={`kgrid-${variant}`} width={60} height={60} patternUnits="userSpaceOnUse" patternTransform={`translate(${gridDrift},${gridDrift * 0.5})`}>
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(241,238,230,0.075)" strokeWidth={1} />
            </pattern>
          ) : (
            <pattern id={`kdots-${variant}`} width={36} height={36} patternUnits="userSpaceOnUse" patternTransform={`translate(${gridDrift * 0.6},0)`}>
              <circle cx={18} cy={18} r={1.8} fill="rgba(14,15,14,0.18)" />
            </pattern>
          )}
        </defs>
        <rect width={1080} height={1920} fill={dark ? `url(#kgrid-${variant})` : `url(#kdots-${variant})`} />
      </svg>

      <AbsoluteFill style={{transform: `translate(${shake.dx}px, ${shake.dy}px) scale(${push})`, transformOrigin: '540px 840px'}}>
        {children}
      </AbsoluteFill>

      {/* Diagonal kinetic marquee tape safely BELOW 64px subtitle zone */}
      <div
        style={{
          position: 'absolute',
          left: -80,
          right: -80,
          bottom: 222,
          background: variant === 'ink' ? KIN.lime : KIN.ink,
          color: variant === 'ink' ? KIN.ink : KIN.lime,
          transform: 'rotate(-1.5deg)',
          padding: '9px 0',
          fontFamily: FONT_MONO,
          fontSize: 22,
          fontWeight: 900,
          letterSpacing: 3,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          borderTop: `2.5px solid ${dark ? KIN.cream : KIN.ink}`,
          borderBottom: `2.5px solid ${dark ? KIN.cream : KIN.ink}`,
          pointerEvents: 'none',
        }}
      >
        <div style={{transform: `translateX(${tapeShift}px)`, display: 'inline-block'}}>{tape + tape + tape}</div>
      </div>

      {/* Clean corner viewfinder brackets safely outside HUD & subtitles */}
      <AbsoluteFill style={{pointerEvents: 'none'}}>
        {[
          {left: padX, top: padTop, borderTop: `3.5px solid ${hudCol}`, borderLeft: `3.5px solid ${hudCol}`},
          {right: padX, top: padTop, borderTop: `3.5px solid ${hudCol}`, borderRight: `3.5px solid ${hudCol}`},
          {left: padX, bottom: padBot, borderBottom: `3.5px solid ${hudCol}`, borderLeft: `3.5px solid ${hudCol}`},
          {right: padX, bottom: padBot, borderBottom: `3.5px solid ${hudCol}`, borderRight: `3.5px solid ${hudCol}`},
        ].map((st, i) => (
          <div key={i} style={{position: 'absolute', width: 32, height: 32, ...st}} />
        ))}
        <div style={{position: 'absolute', left: padX + 18, top: padTop + 6, fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, letterSpacing: 2, color: hudCol}}>
          {topLeft}
        </div>
        <div style={{position: 'absolute', right: padX + 18, top: padTop + 6, fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, letterSpacing: 2, color: hudCol, display: 'flex', alignItems: 'center', gap: 8}}>
          <span style={{display: 'inline-block', width: 10, height: 10, borderRadius: '50%', background: KIN.red, transform: `scale(${0.86 + pulse * 0.45})`}} />
          {topRight}
        </div>
        <div style={{position: 'absolute', left: padX, right: padX, bottom: padBot - 20, display: 'flex', gap: 6}}>
          {CHAPTERS9.map((ch, i) => (
            <div key={ch.id} style={{flex: 1, height: 6, background: i <= chapterIdx ? hudCol : `${hudCol}30`}} />
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const PrismStage: React.FC<{shake?: {dx: number; dy: number}; children: React.ReactNode}> = ({shake = {dx: 0, dy: 0}, children}) => {
  const frame = useCurrentFrame();
  const push = useScenePush(0.015);
  const rot = frame * 0.20;
  const cx1 = 76 + Math.sin(frame * 0.032) * 8;
  const cy1 = 22 + Math.cos(frame * 0.025) * 6;
  const cx2 = 22 + Math.cos(frame * 0.028) * 8;
  const cy2 = 66 + Math.sin(frame * 0.022) * 6;

  return (
    <AbsoluteFill style={{background: `linear-gradient(165deg, ${PRISM.bgTop} 0%, #EDF2FA 52%, ${PRISM.bgBot} 100%)`, overflow: 'hidden'}}>
      <svg style={{position: 'absolute', inset: 0}} width={1080} height={1920}>
        <defs>
          <radialGradient id="pCaustic1" cx={`${cx1}%`} cy={`${cy1}%`} r="46%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity={0.28} />
            <stop offset="55%" stopColor="#A855F7" stopOpacity={0.13} />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="pCaustic2" cx={`${cx2}%`} cy={`${cy2}%`} r="48%">
            <stop offset="0%" stopColor="#F472B6" stopOpacity={0.22} />
            <stop offset="55%" stopColor="#F59E0B" stopOpacity={0.11} />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#pCaustic1)" />
        <rect width={1080} height={1920} fill="url(#pCaustic2)" />
        <g transform={`rotate(${rot} 540 820)`}>
          <circle cx={540} cy={820} r={455} fill="none" stroke="rgba(15,23,42,0.08)" strokeWidth={1.8} />
          <circle cx={540} cy={820} r={365} fill="none" stroke="rgba(15,23,42,0.10)" strokeWidth={1.8} strokeDasharray="5 10" />
          {Array.from({length: 36}).map((_, i) => {
            const a = (i * 10 * Math.PI) / 180;
            const r1 = 445;
            const r2 = i % 3 === 0 ? 468 : 456;
            return (
              <line
                key={i}
                x1={540 + Math.cos(a) * r1}
                y1={820 + Math.sin(a) * r1}
                x2={540 + Math.cos(a) * r2}
                y2={820 + Math.sin(a) * r2}
                stroke="rgba(15,23,42,0.18)"
                strokeWidth={1.8}
              />
            );
          })}
        </g>
      </svg>
      <AbsoluteFill style={{transform: `translate(${shake.dx}px, ${shake.dy}px) scale(${push})`, transformOrigin: '540px 840px'}}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const PrismCard: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  innerStyle?: React.CSSProperties;
  accent?: string;
  sweepF?: number;
}> = ({children, style, innerStyle, accent, sweepF = -1}) => (
  <div
    style={{
      position: 'relative',
      borderRadius: 24,
      padding: 3.5,
      background: accent ?? PRISM.grad,
      boxShadow: '0 22px 46px rgba(15,23,42,0.10), 0 4px 14px rgba(99,102,241,0.10)',
      overflow: 'hidden',
      ...style,
    }}
  >
    <div
      style={{
        borderRadius: 21,
        background: 'rgba(255,255,255,0.90)',
        backdropFilter: 'blur(18px)',
        padding: '18px 24px',
        height: '100%',
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden',
        ...innerStyle,
      }}
    >
      {children}
      {sweepF >= 0 && <SpecularSweep916 f={sweepF} period={84} opacity={0.34} />}
    </div>
  </div>
);

export const BauhausStage: React.FC<{variant?: 'arch' | 'poster'; shake?: {dx: number; dy: number}; children: React.ReactNode}> = ({
  variant = 'poster',
  shake = {dx: 0, dy: 0},
  children,
}) => {
  const frame = useCurrentFrame();
  const push = useScenePush(0.014);
  const drift = Math.sin(frame * 0.035) * 16;
  const spin = frame * 0.42;

  return (
    <AbsoluteFill style={{background: BAU.canvas, overflow: 'hidden'}}>
      <svg style={{position: 'absolute', inset: 0}} width={1080} height={1920}>
        {Array.from({length: 10}).map((_, i) => (
          <line key={`v${i}`} x1={64 + i * 106} y1={0} x2={64 + i * 106} y2={1920} stroke={BAU.grid} strokeWidth={1.3} />
        ))}
        {Array.from({length: 15}).map((_, i) => (
          <line key={`h${i}`} x1={0} y1={160 + i * 120} x2={1080} y2={160 + i * 120} stroke={BAU.grid} strokeWidth={1.3} />
        ))}
        {variant === 'arch' ? (
          <>
            <path d={`M 1080 ${130 + drift} A 300 300 0 0 0 780 ${430 + drift} L 1080 ${430 + drift} Z`} fill={BAU.red} opacity={0.18} />
            <g transform={`translate(116, ${1640 - drift}) rotate(${spin})`}>
              <circle cx={0} cy={0} r={126} fill={BAU.yellow} stroke={BAU.black} strokeWidth={5} />
              <rect x={-126} y={-15} width={252} height={30} fill={BAU.blue} />
            </g>
            <rect x={928} y={1560 + drift * 0.6} width={152} height={180} fill={BAU.blue} />
          </>
        ) : (
          <>
            <rect x={16} y={590 + drift * 0.8} width={190} height={490} fill={BAU.red} opacity={0.88} />
            <path d={`M 885 ${375 - drift * 0.6} A 170 170 0 1 1 885 ${715 - drift * 0.6} Z`} fill={BAU.yellow} stroke={BAU.black} strokeWidth={4.5} />
            <g transform={`translate(955, ${1655 + drift * 0.5}) rotate(${-spin})`}>
              <circle cx={0} cy={0} r={104} fill={BAU.blue} stroke={BAU.black} strokeWidth={4.5} />
              <line x1={-104} y1={0} x2={104} y2={0} stroke={BAU.yellow} strokeWidth={6} />
            </g>
            <rect x={60} y={1635} width={200} height={20} fill={BAU.black} />
          </>
        )}
      </svg>
      <AbsoluteFill style={{transform: `translate(${shake.dx}px, ${shake.dy}px) scale(${push})`, transformOrigin: '540px 840px'}}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const InkWashStage: React.FC<{showMountains?: boolean; shake?: {dx: number; dy: number}; children: React.ReactNode}> = ({
  showMountains = true,
  shake = {dx: 0, dy: 0},
  children,
}) => {
  const frame = useCurrentFrame();
  const push = useScenePush(0.014);
  const fogX1 = ((frame * 1.1) % 1480) - 320;
  const fogX2 = 1320 - ((frame * 0.8) % 1520);
  const bambooSway = Math.sin(frame * 0.05) * 3.0;
  const birdX = 1140 - ((frame * 2.2) % 1460);
  const birdY = 235 + Math.sin(frame * 0.08) * 14;
  const wing = Math.sin(frame * 0.58) * 10;

  return (
    <AbsoluteFill style={{background: INK.paper, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          background: 'radial-gradient(ellipse at 50% 44%, rgba(250,245,233,0.78) 0%, rgba(239,230,208,0.22) 60%, rgba(164,146,118,0.26) 100%)',
          pointerEvents: 'none',
        }}
      />
      <svg style={{position: 'absolute', inset: 0, pointerEvents: 'none'}} width={1080} height={1920}>
        <defs>
          <filter id="inkBlurSoft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <filter id="inkFogBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
          <linearGradient id="mtnFar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={INK.cyanInk} stopOpacity={0.32} />
            <stop offset="100%" stopColor={INK.paper} stopOpacity={0} />
          </linearGradient>
          <linearGradient id="mtnNear" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={INK.charcoal} stopOpacity={0.26} />
            <stop offset="100%" stopColor={INK.paper} stopOpacity={0} />
          </linearGradient>
          <radialGradient id="inkSun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D8553F" stopOpacity={0.44} />
            <stop offset="70%" stopColor="#D8553F" stopOpacity={0.12} />
            <stop offset="100%" stopColor="#D8553F" stopOpacity={0} />
          </radialGradient>
        </defs>

        {Array.from({length: 48}).map((_, i) => {
          const x = (hash01(i * 11 + 3) * 1080) | 0;
          const y = (hash01(i * 17 + 7) * 1920) | 0;
          const len = 18 + hash01(i * 23) * 44;
          const ang = hash01(i * 29) * Math.PI;
          return (
            <line
              key={i}
              x1={x}
              y1={y}
              x2={x + Math.cos(ang) * len}
              y2={y + Math.sin(ang) * len}
              stroke={i % 2 === 0 ? 'rgba(130,112,84,0.10)' : 'rgba(255,252,242,0.24)'}
              strokeWidth={1.3}
            />
          );
        })}

        <circle cx={175} cy={270} r={112} fill="url(#inkSun)" />

        {showMountains && (
          <g>
            <path d="M -40 1630 Q 180 1430 410 1520 T 860 1420 T 1140 1550 L 1140 1940 L -40 1940 Z" fill="url(#mtnFar)" filter="url(#inkBlurSoft)" />
            <path d="M -60 1750 Q 150 1560 360 1650 T 780 1580 Q 960 1530 1140 1680 L 1140 1940 L -60 1940 Z" fill="url(#mtnNear)" filter="url(#inkBlurSoft)" />
            <ellipse cx={fogX1} cy={1560} rx={380} ry={48} fill={INK.paper} opacity={0.82} filter="url(#inkFogBlur)" />
            <ellipse cx={fogX2} cy={1660} rx={440} ry={54} fill={INK.paper} opacity={0.76} filter="url(#inkFogBlur)" />
          </g>
        )}

        <g transform={`translate(1042, 118) rotate(${bambooSway})`} opacity={0.36}>
          <path d="M 10 0 Q -25 140 -58 290" fill="none" stroke={INK.charcoal} strokeWidth={5.5} strokeLinecap="round" />
          <path d="M -18 96 Q -95 112 -146 154" fill="none" stroke={INK.charcoal} strokeWidth={3.2} />
          <path d="M -52 108 Q -105 90 -150 102 Q -100 112 -52 108 Z" fill={INK.charcoal} />
          <path d="M -68 116 Q -120 132 -166 164 Q -108 140 -68 116 Z" fill={INK.charcoal} />
          <path d="M -38 205 Q -108 192 -156 214 Q -95 216 -38 205 Z" fill={INK.dense} />
          <path d="M -54 226 Q -114 252 -148 292 Q -96 258 -54 226 Z" fill={INK.dense} />
        </g>

        {[0, 1, 2, 3, 4].map((k) => {
          const lx = 1120 - ((frame * (1.7 + k * 0.42) + k * 280) % 1280);
          const ly = 340 + k * 240 + Math.sin(frame * 0.055 + k * 2) * 28;
          const rot = frame * 1.3 + k * 60;
          return (
            <ellipse key={k} cx={lx} cy={ly} rx={16} ry={4.5} fill={INK.dense} opacity={0.26} transform={`rotate(${rot} ${lx} ${ly})`} />
          );
        })}

        <g transform={`translate(${birdX}, ${birdY})`} opacity={0.46}>
          <path d={`M -24 ${wing} Q -8 -11 0 0 Q 8 -11 24 ${wing}`} fill="none" stroke={INK.charcoal} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      </svg>

      <AbsoluteFill style={{transform: `translate(${shake.dx}px, ${shake.dy}px) scale(${push})`, transformOrigin: '540px 840px'}}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const CinnabarSeal: React.FC<{text: string; f: number; x?: number; y?: number; size?: number; style?: React.CSSProperties}> = ({
  text,
  f,
  x,
  y,
  size = 84,
  style,
}) => {
  if (f < 0) return null;
  const p = clamp01(f / 7);
  const sc = lerp(1.65, 1.0, EASE(p));
  const op = clamp01(f / 3);
  const haloP = clamp01(f / 14);
  const pos: React.CSSProperties = x !== undefined && y !== undefined ? {position: 'absolute', left: x, top: y} : {};
  return (
    <div style={{...pos, width: size, height: size, ...style}}>
      {haloP < 1 && (
        <div
          style={{
            position: 'absolute',
            inset: -size * 0.35 * haloP,
            borderRadius: 12,
            border: `4px solid ${INK.seal}`,
            opacity: (1 - haloP) * 0.72,
            pointerEvents: 'none',
          }}
        />
      )}
      <div
        style={{
          width: size,
          height: size,
          background: INK.seal,
          color: INK.paperHi,
          borderRadius: 7,
          border: `3px solid #9A1B14`,
          boxShadow: 'inset 0 0 0 2.5px rgba(247,241,226,0.6), 0 8px 18px rgba(196,40,30,0.34)',
          display: 'grid',
          gridTemplateColumns: text.length >= 4 ? '1fr 1fr' : '1fr',
          alignItems: 'center',
          justifyItems: 'center',
          padding: 4,
          boxSizing: 'border-box',
          fontFamily: FONT_SERIF,
          fontSize: text.length >= 4 ? Math.round(size * 0.36) : Math.round(size * 0.44),
          fontWeight: 900,
          lineHeight: 1.02,
          transform: `scale(${sc}) rotate(-3deg)`,
          opacity: op,
        }}
      >
        {text.split('').map((ch, i) => (
          <span key={i}>{ch}</span>
        ))}
      </div>
    </div>
  );
};

export const ShinkaiStage: React.FC<{mood?: 'day' | 'twilight'; shake?: {dx: number; dy: number}; children: React.ReactNode}> = ({
  mood = 'day',
  shake = {dx: 0, dy: 0},
  children,
}) => {
  const frame = useCurrentFrame();
  const push = useScenePush(0.015);
  const isDay = mood === 'day';
  const cloudDrift = (frame * 0.6) % 420;
  const rayPulse = 0.74 + 0.26 * Math.sin(frame * 0.09);
  const starRot = frame * 0.48;
  const sunX = isDay ? 890 : 835;
  const sunY = isDay ? 240 : 275;

  const clouds = [
    {x: 120, y: 1580, r: 175},
    {x: 280, y: 1510, r: 215},
    {x: 470, y: 1570, r: 190},
    {x: 680, y: 1500, r: 230},
    {x: 910, y: 1555, r: 200},
    {x: 1080, y: 1525, r: 190},
    {x: 210, y: 1690, r: 235},
    {x: 560, y: 1680, r: 250},
    {x: 890, y: 1695, r: 240},
  ];

  const hexFlares = [
    {t: 0.36, r: 46, a: 0.16, col: '#FFF2C6'},
    {t: 0.60, r: 72, a: 0.12, col: '#7EE8FF'},
    {t: 0.92, r: 38, a: 0.15, col: '#FFBED0'},
    {t: 1.24, r: 88, a: 0.10, col: '#FFE29A'},
    {t: 1.54, r: 56, a: 0.13, col: '#A8D8FF'},
  ];

  const hexPts = (cx: number, cy: number, r: number) =>
    Array.from({length: 6})
      .map((_, i) => {
        const a = (i * 60 + 15) * (Math.PI / 180);
        return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
      })
      .join(' ');

  return (
    <AbsoluteFill
      style={{
        background: isDay
          ? `linear-gradient(178deg, ${SHIN.dayTop} 0%, #2466C4 30%, ${SHIN.dayMid} 62%, #9DD5FA 84%, ${SHIN.dayWarm} 100%)`
          : `linear-gradient(176deg, ${SHIN.twiTop} 0%, #272B6B 28%, ${SHIN.twiMid} 54%, ${SHIN.twiRose} 78%, ${SHIN.twiGold} 100%)`,
        overflow: 'hidden',
      }}
    >
      <svg style={{position: 'absolute', inset: 0, pointerEvents: 'none'}} width={1080} height={1920}>
        <defs>
          <filter id="shinkaiRayBlur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
          <filter id="shinkaiCloudBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <radialGradient id={`sunCore-${mood}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.96} />
            <stop offset="35%" stopColor={isDay ? '#FFF6D8' : '#FFD39A'} stopOpacity={0.68} />
            <stop offset="100%" stopColor={isDay ? '#88CCFF' : '#FF7E95'} stopOpacity={0} />
          </radialGradient>
          <linearGradient id={`cloudShadow-${mood}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isDay ? '#C5D8F6' : '#C98BB8'} />
            <stop offset="100%" stopColor={isDay ? '#7A96C8' : '#4E417D'} />
          </linearGradient>
          <linearGradient id="godRayGrad" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isDay ? '#FFF8DF' : '#FFD9A8'} stopOpacity={0.48} />
            <stop offset="60%" stopColor={isDay ? '#C8ECFF' : '#FFB0C4'} stopOpacity={0.16} />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
          </linearGradient>
        </defs>

        {!isDay &&
          Array.from({length: 36}).map((_, i) => {
            const sx = hash01(i * 13 + 2) * 1080;
            const sy = hash01(i * 19 + 5) * 640;
            const tw = 0.35 + 0.65 * Math.abs(Math.sin(frame * 0.08 + i));
            return <circle key={i} cx={sx} cy={sy} r={1.6 + (i % 3) * 0.8} fill="#FFFFFF" opacity={tw * 0.8} />;
          })}

        <g opacity={rayPulse} filter="url(#shinkaiRayBlur)">
          <polygon points={`${sunX},${sunY} ${sunX - 190},${sunY + 40} -180,1520 140,1640`} fill="url(#godRayGrad)" />
          <polygon points={`${sunX + 40},${sunY + 30} ${sunX - 80},${sunY + 90} 210,1680 490,1740`} fill="url(#godRayGrad)" />
          <polygon points={`${sunX + 90},${sunY + 60} ${sunX + 20},${sunY + 120} 580,1750 830,1780`} fill="url(#godRayGrad)" />
        </g>

        <g transform={`translate(${-cloudDrift * 0.35}, 0)`}>
          <g filter="url(#shinkaiCloudBlur)" opacity={0.9}>
            {clouds.map((c, idx) => {
              const breathe = 1 + 0.03 * Math.sin(frame * 0.045 + idx);
              return <circle key={`sh-${idx}`} cx={c.x} cy={c.y} r={c.r * breathe} fill={`url(#cloudShadow-${mood})`} />;
            })}
            {[80, 320, 560, 820, 1080].map((cx, idx) => (
              <circle key={`shb-${idx}`} cx={cx} cy={1840} r={260} fill={`url(#cloudShadow-${mood})`} />
            ))}
          </g>
          <g filter="url(#shinkaiCloudBlur)" opacity={0.84}>
            {clouds.map((c, idx) => {
              const breathe = 1 + 0.03 * Math.sin(frame * 0.045 + idx);
              return (
                <circle
                  key={`hl-${idx}`}
                  cx={c.x + c.r * 0.22}
                  cy={c.y - c.r * 0.24}
                  r={c.r * 0.78 * breathe}
                  fill={isDay ? '#F4F9FF' : '#FFD8BE'}
                />
              );
            })}
          </g>
        </g>

        <circle cx={sunX} cy={sunY} r={155} fill={`url(#sunCore-${mood})`} />
        <g transform={`translate(${sunX}, ${sunY}) rotate(${starRot})`} opacity={0.60}>
          {Array.from({length: 8}).map((_, i) => (
            <line
              key={i}
              x1={0}
              y1={-(i % 2 === 0 ? 175 : 102)}
              x2={0}
              y2={i % 2 === 0 ? 175 : 102}
              stroke="#FFFDF0"
              strokeWidth={i % 2 === 0 ? 2.8 : 1.6}
              transform={`rotate(${i * 22.5})`}
            />
          ))}
        </g>
        <rect x={sunX - 430} y={sunY - 2.5} width={860} height={5} fill="rgba(255,248,220,0.40)" rx={2.5} />

        {hexFlares.map((fl, i) => {
          const fx = sunX + (420 - sunX) * fl.t;
          const fy = sunY + (940 - sunY) * fl.t;
          return <polygon key={i} points={hexPts(fx, fy, fl.r)} fill={fl.col} opacity={fl.a * rayPulse} />;
        })}

        {Array.from({length: 40}).map((_, i) => {
          const x = (hash01(i * 31 + 1) * 1080 + Math.sin(frame * 0.028 + i) * 24) % 1080;
          const y = ((hash01(i * 41 + 9) * 1760 - frame * (0.6 + (i % 4) * 0.28)) % 1760 + 1760) % 1760;
          const alpha = (0.34 + 0.56 * Math.abs(Math.sin(frame * 0.075 + i * 1.3))) * 0.78;
          return <circle key={i} cx={x} cy={y} r={2.4 + (i % 3) * 1.5} fill={i % 2 === 0 ? '#FFF7D6' : '#C2ECFF'} opacity={alpha} />;
        })}
      </svg>

      <AbsoluteFill
        style={{
          background: isDay
            ? 'radial-gradient(ellipse at 50% 44%, rgba(12,24,58,0.22) 0%, rgba(12,24,58,0.06) 70%)'
            : 'radial-gradient(ellipse at 50% 44%, rgba(12,16,40,0.32) 0%, rgba(12,16,40,0.08) 72%)',
          pointerEvents: 'none',
        }}
      />
      <AbsoluteFill style={{transform: `translate(${shake.dx}px, ${shake.dy}px) scale(${push})`, transformOrigin: '540px 840px'}}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================================================
// V3 ROOMY, MOBILE-FIRST ENLARGED UI COMPONENTS (Guaranteed Zero Overlap!)
// ============================================================================

export const KineticStarburst: React.FC<{text: string; sub?: string; bg?: string; fg?: string; size?: number; f?: number}> = ({
  text,
  sub = '',
  bg = KIN.lime,
  fg = KIN.ink,
  size = 180,
  f = 20,
}) => {
  const frame = useCurrentFrame();
  if (f < 0) return null;
  const pts: string[] = [];
  const spikes = 16;
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? size / 2 : size * 0.37;
    const a = (i * Math.PI) / spikes;
    pts.push(`${(size / 2 + Math.cos(a) * r).toFixed(1)},${(size / 2 + Math.sin(a) * r).toFixed(1)}`);
  }
  const sc = lerp(0.45, 1, EASE(clamp01(f / 8)));
  const spin = Math.sin(frame * 0.06) * 4;
  return (
    <div style={{position: 'relative', width: size, height: size, transform: `rotate(${-10 + spin}deg) scale(${sc})`, opacity: clamp01(f / 3)}}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <polygon points={pts.join(' ')} fill={bg} stroke={KIN.ink} strokeWidth={4.5} />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: fg, lineHeight: 1.0}}>
        <div style={{fontFamily: FONT_COND, fontSize: Math.round(size * 0.28), fontWeight: 900, letterSpacing: 1}}>{text}</div>
        {sub && <div style={{fontFamily: FONT_MONO, fontSize: Math.round(size * 0.12), fontWeight: 900, letterSpacing: 1, marginTop: 2}}>{sub}</div>}
      </div>
    </div>
  );
};

/** V3 Slim Top Chapter Bar at top: 174 (y=174..218, leaves generous breathing room!) */
export const TopChapterHud916: React.FC<{index: number; label: string; mode: StyleMode; lightKinetic?: boolean}> = ({
  index,
  label,
  mode,
  lightKinetic = false,
}) => {
  const frame = useCurrentFrame();
  const dark = mode === 'shinkai' || (mode === 'kinetic' && !lightKinetic);

  const bg =
    mode === 'kinetic'
      ? lightKinetic
        ? KIN.ink
        : 'rgba(14,15,14,0.92)'
      : mode === 'prism'
        ? 'rgba(255,255,255,0.90)'
        : mode === 'bauhaus'
          ? BAU.black
          : mode === 'ink'
            ? 'rgba(247,241,226,0.94)'
            : SHIN.glassBg;

  const fg =
    mode === 'kinetic'
      ? KIN.cream
      : mode === 'prism'
        ? PRISM.ink
        : mode === 'bauhaus'
          ? BAU.canvas
          : mode === 'ink'
            ? INK.charcoal
            : '#FFFFFF';

  const acc =
    mode === 'kinetic'
      ? KIN.lime
      : mode === 'prism'
        ? PRISM.cyan
        : mode === 'bauhaus'
          ? BAU.yellow
          : mode === 'ink'
            ? INK.seal
            : SHIN.gold;

  const border =
    mode === 'bauhaus'
      ? `3px solid ${BAU.black}`
      : mode === 'kinetic'
        ? `2.5px solid ${KIN.lime}`
        : mode === 'ink'
          ? `2px solid rgba(22,20,18,0.30)`
          : mode === 'prism'
            ? `2px solid rgba(15,23,42,0.12)`
            : `2px solid ${SHIN.glassRim}`;

  const radius = mode === 'kinetic' || mode === 'bauhaus' ? 4 : mode === 'ink' ? 8 : 999;

  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        top: 162,
        height: 42,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        borderRadius: radius,
        background: bg,
        border,
        boxShadow: mode === 'bauhaus' ? `5px 5px 0 ${BAU.red}` : dark ? '0 8px 24px rgba(0,0,0,0.36)' : '0 6px 18px rgba(15,23,42,0.08)',
        zIndex: 25,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <span
          style={{
            display: 'inline-block',
            width: 11,
            height: 11,
            borderRadius: mode === 'kinetic' || mode === 'bauhaus' ? 0 : '50%',
            background: acc,
          }}
        />
        <span style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: acc, letterSpacing: 1.5}}>
          {String(index + 1).padStart(2, '0')}/{String(CHAPTERS9.length).padStart(2, '0')}
        </span>
        <span style={{fontFamily: mode === 'ink' ? FONT_SERIF : FONT_ZH, fontSize: 27, fontWeight: 900, color: fg}}>
          {label}
        </span>
      </div>

      <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 3, height: 20}}>
          {[0, 1, 2, 3].map((k) => {
            const h = 6 + Math.abs(Math.sin(frame * 0.28 + k * 1.4)) * 13;
            return <div key={k} style={{width: 4.5, height: h, borderRadius: 2, background: acc}} />;
          })}
        </div>
        <div style={{display: 'flex', gap: 4}}>
          {CHAPTERS9.map((ch, i) => (
            <div
              key={ch.id}
              style={{
                width: i === index ? 22 : 7,
                height: 7,
                borderRadius: mode === 'kinetic' || mode === 'bauhaus' ? 0 : 99,
                background: i === index ? acc : i < index ? `${acc}88` : dark ? 'rgba(255,255,255,0.24)' : 'rgba(20,20,20,0.20)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * V3 Enlarged Single-Line Scene Header at top: 236 (guaranteed bottom <= 350px — ZERO collision with y >= 376!).
 * Titles bumped to 58–66px bold for effortless phone legibility.
 */
export const SceneHead916: React.FC<{
  kicker: string;
  title: React.ReactNode;
  mode: StyleMode;
  num?: string;
  lightKinetic?: boolean;
}> = ({kicker, title, mode, num = '01', lightKinetic = false}) => {
  const frame = useCurrentFrame();

  if (mode === 'bauhaus') {
    return (
      <div style={{position: 'absolute', left: 60, right: 60, top: 218, ...rise(frame, 0, 14)}}>
        <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', paddingBottom: 9, borderBottom: `5px solid ${BAU.black}`}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 16, minWidth: 0}}>
            <span style={{fontFamily: FONT_NUM, fontSize: 76, fontWeight: 900, color: BAU.red, lineHeight: 0.78, flexShrink: 0}}>{num}</span>
            <div style={{minWidth: 0}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 23, fontWeight: 900, color: BAU.black, letterSpacing: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                {kicker}
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 55, fontWeight: 900, color: BAU.black, lineHeight: 1.06, marginTop: 4, whiteSpace: 'nowrap'}}>
                {title}
              </div>
            </div>
          </div>
          <div style={{width: 28, height: 28, background: BAU.blue, border: `3.5px solid ${BAU.black}`, flexShrink: 0, marginBottom: 4}} />
        </div>
      </div>
    );
  }

  if (mode === 'ink') {
    return (
      <div style={{position: 'absolute', left: 60, right: 60, top: 218, ...rise(frame, 0, 14)}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div>
            <div style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: INK.cyanInk, letterSpacing: 2}}>{kicker}</div>
            <div style={{fontFamily: FONT_SERIF, fontSize: 60, fontWeight: 900, color: INK.charcoal, lineHeight: 1.08, marginTop: 4, letterSpacing: 1, whiteSpace: 'nowrap'}}>
              {title}
            </div>
          </div>
          <CinnabarSeal text="商汤日新" f={frame - 4} size={74} />
        </div>
        <div style={{height: 3, marginTop: 8, background: `linear-gradient(90deg, ${INK.charcoal} 0%, rgba(22,20,18,0.22) 70%, transparent 100%)`}} />
      </div>
    );
  }

  if (mode === 'prism') {
    return (
      <div style={{position: 'absolute', left: 60, right: 60, top: 220, ...rise(frame, 0, 14)}}>
        <div style={{fontFamily: FONT_MONO, fontSize: 25, fontWeight: 900, color: PRISM.cyan, letterSpacing: 1.8}}>{kicker}</div>
        <div style={{fontFamily: FONT_ZH, fontSize: 62, fontWeight: 900, color: PRISM.ink, lineHeight: 1.08, marginTop: 4, whiteSpace: 'nowrap'}}>{title}</div>
      </div>
    );
  }

  if (mode === 'shinkai') {
    return (
      <div style={{position: 'absolute', left: 60, right: 60, top: 220, ...rise(frame, 0, 14)}}>
        <div style={{fontFamily: FONT_MONO, fontSize: 25, fontWeight: 900, color: SHIN.gold, letterSpacing: 2, textShadow: '0 2px 12px rgba(10,18,45,0.75)'}}>
          {kicker}
        </div>
        <div style={{fontFamily: FONT_ZH, fontSize: 60, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.08, marginTop: 4, textShadow: '0 4px 22px rgba(12,20,52,0.85)', whiteSpace: 'nowrap'}}>
          {title}
        </div>
      </div>
    );
  }

  const inkCol = lightKinetic ? KIN.ink : KIN.cream;
  const kickCol = lightKinetic ? KIN.ink : KIN.lime;
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 220, ...rise(frame, 0, 14)}}>
      <div style={{fontFamily: FONT_MONO, fontSize: 25, fontWeight: 900, color: kickCol, letterSpacing: 2}}>{kicker}</div>
      <div style={{fontFamily: FONT_ZH, fontSize: 60, fontWeight: 900, color: inkCol, lineHeight: 1.08, marginTop: 4, whiteSpace: 'nowrap'}}>
        {title}
        <span style={{color: KIN.red}}>.</span>
      </div>
    </div>
  );
};

/**
 * V3 Sleek Compact PromptStrip916 (y=376..472, <= 96px tall, BIG 30px bold body, ZERO collision above or below!)
 * Also exported as `PromptHUD916` for seamless usage across scenes.
 */
export const PromptStrip916: React.FC<{
  y?: number;
  f: number;
  label?: string;
  prompt: string;
  tags?: string[];
  mode: StyleMode;
  fontSize?: number;
}> = ({y = 362, f, label = 'PROMPT', prompt, tags = [], mode, fontSize = 27}) => {
  if (f < 0) return null;
  const vis = prompt.slice(0, Math.min(prompt.length, Math.max(1, Math.floor(f * 4.2))));
  const caret = f % 12 < 6 && vis.length < prompt.length;
  const parts = vis.split(/(「[^」]+」)/g);

  const hlColor =
    mode === 'kinetic'
      ? KIN.lime
      : mode === 'prism'
        ? PRISM.cyan
        : mode === 'bauhaus'
          ? BAU.red
          : mode === 'ink'
            ? INK.seal
            : SHIN.gold;

  const renderText = (textCol: string) => (
    <div style={{fontFamily: FONT_ZH, fontSize, fontWeight: 900, color: textCol, lineHeight: 1.28, marginTop: 4}}>
      {parts.map((pt, idx) =>
        pt.startsWith('「') && pt.endsWith('」') ? (
          <span key={idx} style={{color: hlColor, fontWeight: 900}}>
            {pt}
          </span>
        ) : (
          <span key={idx}>{pt}</span>
        ),
      )}
      {caret && <span style={{display: 'inline-block', width: 10, height: fontSize * 0.82, background: hlColor, marginLeft: 3, verticalAlign: -2}} />}
    </div>
  );

  if (mode === 'kinetic') {
    return (
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: y,
          background: KIN.blue,
          color: KIN.cream,
          padding: '10px 20px',
          borderLeft: `9px solid ${KIN.lime}`,
          boxShadow: '0 12px 30px rgba(0,0,0,0.48)',
          ...rise(f, 0, 12),
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <span style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: KIN.lime, letterSpacing: 1.4}}>{label}</span>
          <div style={{display: 'flex', gap: 8}}>
            {tags.slice(0, 2).map((tg) => (
              <span key={tg} style={{fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, padding: '2px 10px', background: KIN.ink, color: KIN.lime}}>
                {tg}
              </span>
            ))}
          </div>
        </div>
        {renderText(KIN.cream)}
      </div>
    );
  }

  if (mode === 'prism') {
    return (
      <div style={{position: 'absolute', left: 60, right: 60, top: y, ...rise(f, 0, 12)}}>
        <PrismCard sweepF={f} innerStyle={{padding: '10px 20px'}} accent="linear-gradient(100deg, rgba(6,182,212,0.75), rgba(99,102,241,0.6), rgba(236,72,153,0.6))">
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: PRISM.cyan, letterSpacing: 1.4}}>{label}</span>
            <div style={{display: 'flex', gap: 8}}>
              {tags.slice(0, 2).map((tg) => (
                <span key={tg} style={{fontFamily: FONT_MONO, fontSize: 19, fontWeight: 800, padding: '2px 10px', borderRadius: 99, background: 'rgba(2,132,199,0.12)', color: PRISM.cyan}}>
                  {tg}
                </span>
              ))}
            </div>
          </div>
          {renderText(PRISM.ink)}
        </PrismCard>
      </div>
    );
  }

  if (mode === 'bauhaus') {
    return (
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: y,
          display: 'flex',
          border: `4.5px solid ${BAU.black}`,
          background: BAU.canvas,
          boxShadow: `7px 7px 0 ${BAU.black}`,
          ...rise(f, 0, 12),
        }}
      >
        <div
          style={{
            width: 138,
            background: BAU.black,
            color: BAU.yellow,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '8px 6px',
            flexShrink: 0,
            textAlign: 'center',
          }}
        >
          <div style={{fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, letterSpacing: 1}}>PROMPT</div>
          <div style={{fontFamily: FONT_MONO, fontSize: 21, fontWeight: 900, color: BAU.canvas, marginTop: 2}}>{tags[0] ?? 'RAW'}</div>
        </div>
        <div style={{padding: '9px 18px', flex: 1, minWidth: 0}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span style={{fontFamily: FONT_MONO, fontSize: 21, fontWeight: 900, color: BAU.blue, letterSpacing: 1}}>{label}</span>
            {tags[1] && <span style={{fontFamily: FONT_ZH, fontSize: 20, fontWeight: 900, color: BAU.red}}>{tags[1]}</span>}
          </div>
          {renderText(BAU.black)}
        </div>
      </div>
    );
  }

  if (mode === 'ink') {
    return (
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: y,
          background: 'rgba(247,241,226,0.96)',
          border: `2.5px solid rgba(22,20,18,0.36)`,
          borderLeft: `8px solid ${INK.seal}`,
          padding: '10px 20px',
          boxShadow: '0 8px 22px rgba(42,39,36,0.12)',
          ...rise(f, 0, 12),
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <span style={{fontFamily: FONT_SERIF, fontSize: 24, fontWeight: 900, color: INK.seal, letterSpacing: 1.4}}>{label}</span>
          <div style={{display: 'flex', gap: 8}}>
            {tags.slice(0, 2).map((tg) => (
              <span key={tg} style={{fontFamily: FONT_MONO, fontSize: 19, fontWeight: 800, padding: '2px 10px', border: `1.5px solid ${INK.cyanInk}`, color: INK.cyanInk}}>
                {tg}
              </span>
            ))}
          </div>
        </div>
        {renderText(INK.charcoal)}
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        top: y,
        background: SHIN.glassBg,
        backdropFilter: 'blur(16px)',
        border: `2px solid ${SHIN.glassRim}`,
        borderRadius: 18,
        padding: '10px 20px',
        boxShadow: '0 14px 34px rgba(10,18,48,0.48)',
        ...rise(f, 0, 12),
      }}
    >
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <span style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: SHIN.gold, letterSpacing: 1.4}}>{label}</span>
        <div style={{display: 'flex', gap: 8}}>
          {tags.slice(0, 2).map((tg) => (
            <span key={tg} style={{fontFamily: FONT_MONO, fontSize: 19, fontWeight: 800, padding: '2px 10px', borderRadius: 99, background: 'rgba(255,226,154,0.22)', color: SHIN.gold}}>
              {tg}
            </span>
          ))}
        </div>
      </div>
      {renderText('#FFFFFF')}
    </div>
  );
};
export const PromptHUD916 = PromptStrip916;

// ------------------------------------------------------------------ Styling Helper for Frame Shells
const frameShellStyle = (mode: StyleMode) => {
  const isPrism = mode === 'prism';
  const radius = mode === 'kinetic' || mode === 'bauhaus' ? 0 : mode === 'ink' ? 4 : mode === 'prism' ? 24 : 20;
  const border =
    mode === 'kinetic'
      ? `4.5px solid ${KIN.lime}`
      : mode === 'bauhaus'
        ? `5px solid ${BAU.black}`
        : mode === 'ink'
          ? `10px solid ${INK.paperHi}`
          : mode === 'shinkai'
            ? `3.5px solid rgba(255,244,212,0.82)`
            : 'none';
  const shadow =
    mode === 'bauhaus'
      ? `10px 10px 0 ${BAU.black}`
      : mode === 'kinetic'
        ? '0 20px 44px rgba(0,0,0,0.62)'
        : mode === 'ink'
          ? '0 18px 36px rgba(38,32,24,0.24), 0 0 0 1.5px rgba(22,20,18,0.24)'
          : mode === 'prism'
            ? '0 22px 50px rgba(15,23,42,0.16)'
            : '0 24px 56px rgba(8,14,42,0.56)';
  const badgeBg =
    mode === 'kinetic'
      ? KIN.ink
      : mode === 'bauhaus'
        ? BAU.black
        : mode === 'ink'
          ? INK.seal
          : mode === 'prism'
            ? 'rgba(255,255,255,0.94)'
            : SHIN.glassBg;
  const badgeCol =
    mode === 'kinetic'
      ? KIN.lime
      : mode === 'bauhaus'
        ? BAU.yellow
        : mode === 'ink'
          ? INK.paperHi
          : mode === 'prism'
            ? PRISM.ink
            : SHIN.gold;
  return {isPrism, radius, border, shadow, badgeBg, badgeCol};
};

/** V3 HeroFrame916: defaults to UNCROPPED `fit="contain"` + blurred ambient backdrop + BIG 26px badges & 34px titles! */
export const HeroFrame916: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  src: string;
  f: number;
  delay?: number;
  fit?: 'cover' | 'contain';
  objPos?: string;
  mode: StyleMode;
  badge?: string;
  title?: string;
  kbZoom?: number;
  rot?: number;
}> = ({x, y, w, h, src, f, delay = 0, fit = 'contain', objPos = '50% 50%', mode, badge, title, kbZoom = 0.03, rot = 0}) => {
  const {fps} = useVideoConfig();
  const lf = f - delay;
  if (lf < 0) return null;
  const s = spring({frame: lf, fps, config: {damping: 15, stiffness: 200}});
  const sc = lerp(0.90, 1, s);
  const tiltX = mode === 'prism' ? lerp(8, 0, s) : 0;
  const kb = 1 + clamp01(lf / 200) * kbZoom;
  const {isPrism, radius, border, shadow, badgeBg, badgeCol} = frameShellStyle(mode);

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: radius,
        padding: isPrism ? 4 : 0,
        background: isPrism ? PRISM.grad : undefined,
        border,
        boxShadow: shadow,
        boxSizing: 'border-box',
        transform: `perspective(1200px) rotateX(${tiltX}deg) scale(${sc}) rotate(${rot}deg)`,
        opacity: clamp01(lf / 5),
      }}
    >
      <div style={{width: '100%', height: '100%', borderRadius: isPrism ? radius - 3 : radius, overflow: 'hidden', position: 'relative', background: mode === 'ink' ? '#E4DAC3' : '#0B0D14'}}>
        {fit === 'contain' && (
          <Img
            src={src}
            style={{
              position: 'absolute',
              inset: -24,
              width: 'calc(100% + 48px)',
              height: 'calc(100% + 48px)',
              objectFit: 'cover',
              filter: 'blur(24px) brightness(0.56) saturate(1.15)',
            }}
          />
        )}
        <Img src={src} style={{position: 'relative', width: '100%', height: '100%', objectFit: fit, objectPosition: objPos, transform: `scale(${kb})`}} />
        {(mode === 'prism' || mode === 'shinkai') && <SpecularSweep916 f={lf} period={86} opacity={0.28} />}
        {badge && (
          <div
            style={{
              position: 'absolute',
              left: 14,
              top: 14,
              padding: '6px 15px',
              borderRadius: mode === 'kinetic' || mode === 'bauhaus' ? 0 : 99,
              background: badgeBg,
              color: badgeCol,
              fontFamily: FONT_MONO,
              fontSize: 25,
              fontWeight: 900,
              letterSpacing: 0.8,
              boxShadow: '0 4px 14px rgba(0,0,0,0.34)',
            }}
          >
            {badge}
          </div>
        )}
        {title && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              padding: '28px 16px 12px',
              background: 'linear-gradient(180deg, transparent, rgba(8,10,16,0.92))',
              color: '#FFFFFF',
              fontFamily: mode === 'ink' ? FONT_SERIF : FONT_ZH,
              fontSize: 32,
              fontWeight: 900,
              lineHeight: 1.15,
            }}
          >
            {title}
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// NEW V3 CORE CHOREOGRAPHY: SOLO SPOTLIGHT -> SHRINK-BACK -> SMART COLLAGE!
// ============================================================================

export type SpotlightItem = {
  src: string;
  w: number;
  h: number;
  badge: string;
  title: string;
  sub?: string;
  /** Scene-local frame when this item enters Solo Full-Stage Spotlight */
  soloAt: number;
  /** Final collage slot (aspect-ratio matched to w:h!) */
  slot: {x: number; y: number; w: number; h: number};
  /** Optional smooth detail push-in during solo spotlight */
  zoomTo?: {fx: number; fy: number; scale: number; delay?: number};
};

/**
 * V6 Flagship Gallery Choreography:
 *   1. When item `i` is spoken (`soloAt`), ONLY item `i` expands HUGE & UNCROPPED inside the 1032×1152 full stage
 *      with subtle cinema push-in (or targeted `zoomTo` detail zoom) and a sleek floating glass placard at the lower edge.
 *   2. When item `i+1` starts, item `i` smoothly recedes while `i+1` takes full-stage spotlight.
 *   3. At `assembleAt`, ALL items glide into their aspect-matched `slot`s across the expanded V6 canvas.
 */
export const SoloFocusToCollage916: React.FC<{
  items: SpotlightItem[];
  assembleAt: number;
  mode: StyleMode;
  soloBox?: {x: number; y: number; w: number; h: number};
  collageBanner?: string;
}> = ({
  items,
  assembleAt,
  mode,
  soloBox = {x: 24, y: 184, w: 1032, h: 1152},
  collageBanner,
}) => {
  const frame = useCurrentFrame();
  const {isPrism, radius, border, shadow, badgeBg, badgeCol} = frameShellStyle(mode);
  const assembled = frame >= assembleAt;
  const g = assembled ? EASE(clamp01((frame - assembleAt) / 18)) : 0;

  let activeIdx = -1;
  for (let i = 0; i < items.length; i++) {
    if (frame >= items[i].soloAt) activeIdx = i;
  }
  const lastSoloIdx = Math.max(0, items.length - 1);

  const acc =
    mode === 'kinetic' ? KIN.lime : mode === 'bauhaus' ? BAU.red : mode === 'ink' ? INK.seal : mode === 'shinkai' ? SHIN.gold : PRISM.cyan;

  const renderCard = (
    it: SpotlightItem,
    i: number,
    rect: {x: number; y: number; w: number; h: number},
    opacity: number,
    scale: number,
    zIndex: number,
    showSlotCaption: boolean,
    soloLf?: number,
  ) => {
    if (opacity <= 0.01) return null;
    // Compute gentle cinema push-in or targeted zoomTo during solo phase
    let imgStyle: React.CSSProperties = {position: 'relative', width: '100%', height: '100%', objectFit: 'contain'};
    if (!showSlotCaption && soloLf !== undefined && soloLf >= 0) {
      if (it.zoomTo) {
        const zp = easeIO916(clamp01((soloLf - (it.zoomTo.delay ?? 16)) / 24));
        const curS = lerp(1.0, it.zoomTo.scale, zp);
        const cam = computeCamLayout(rect.w, rect.h, it.w, it.h, curS, lerp(0.5, it.zoomTo.fx, zp), lerp(0.5, it.zoomTo.fy, zp));
        imgStyle = {position: 'absolute', left: cam.left, top: cam.top, width: cam.renW, height: cam.renH, maxWidth: 'none'};
      } else {
        const kb = 1 + clamp01(soloLf / 90) * 0.055;
        imgStyle = {position: 'relative', width: '100%', height: '100%', objectFit: 'contain', transform: `scale(${kb})`};
      }
    }
    return (
      <div
        key={it.badge + i}
        style={{
          position: 'absolute',
          left: rect.x,
          top: rect.y,
          width: rect.w,
          height: rect.h,
          borderRadius: radius,
          padding: isPrism ? 4 : 0,
          background: isPrism ? PRISM.grad : undefined,
          border,
          boxShadow: shadow,
          boxSizing: 'border-box',
          opacity,
          transform: `scale(${scale})`,
          zIndex,
        }}
      >
        <div style={{width: '100%', height: '100%', borderRadius: isPrism ? radius - 3 : radius, overflow: 'hidden', position: 'relative', background: '#0B0D14'}}>
          <Img
            src={it.src}
            style={{
              position: 'absolute',
              inset: -24,
              width: 'calc(100% + 48px)',
              height: 'calc(100% + 48px)',
              objectFit: 'cover',
              filter: 'blur(26px) brightness(0.46) saturate(1.15)',
            }}
          />
          <Img src={it.src} style={imgStyle} />
          <div
            style={{
              position: 'absolute',
              left: 14,
              top: 14,
              padding: showSlotCaption ? '4px 12px' : '7px 16px',
              borderRadius: mode === 'kinetic' || mode === 'bauhaus' ? 0 : 99,
              background: badgeBg,
              color: badgeCol,
              fontFamily: FONT_MONO,
              fontSize: showSlotCaption ? 22 : 25,
              fontWeight: 900,
              boxShadow: '0 4px 12px rgba(0,0,0,0.38)',
            }}
          >
            {it.badge}
          </div>
          {showSlotCaption && (
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                padding: '22px 14px 10px',
                background: 'linear-gradient(180deg, transparent, rgba(8,10,16,0.92))',
                color: '#FFFFFF',
                fontFamily: mode === 'ink' ? FONT_SERIF : FONT_ZH,
                fontSize: 27,
                fontWeight: 900,
                lineHeight: 1.12,
              }}
            >
              {it.title}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <AbsoluteFill>
      {/* PHASE 1 & 2: Solo full-stage spotlight (ONLY active item + brief 9-frame shrink-out of previous item!) */}
      {!assembled &&
        items.map((it, i) => {
          if (i === activeIdx) {
            const lf = frame - it.soloAt;
            const p = EASE(clamp01(lf / 11));
            return renderCard(it, i, soloBox, clamp01(lf / 4), lerp(0.92, 1.0, p), 14, false, lf);
          }
          if (i === activeIdx - 1) {
            const outF = frame - items[activeIdx].soloAt;
            if (outF >= 0 && outF < 10) {
              const p = EASE(outF / 10);
              return renderCard(it, i, soloBox, 1 - p, lerp(1.0, 0.80, p), 10, false);
            }
          }
          return null;
        })}

      {/* Sleek floating glass placard docked INSIDE lower edge of soloBox (zero wasted vertical height!) */}
      {!assembled && activeIdx >= 0 && (() => {
        const it = items[activeIdx];
        const lf = frame - it.soloAt;
        const placardBg =
          mode === 'bauhaus'
            ? 'rgba(18,18,22,0.90)'
            : mode === 'kinetic'
              ? 'rgba(16,32,96,0.88)'
              : mode === 'ink'
                ? 'rgba(26,24,22,0.88)'
                : mode === 'prism'
                  ? 'rgba(15,23,42,0.86)'
                  : 'rgba(11,20,48,0.86)';
        return (
          <div
            key={`plac-${activeIdx}`}
            style={{
              position: 'absolute',
              left: soloBox.x + 18,
              right: 1080 - (soloBox.x + soloBox.w) + 18,
              top: soloBox.y + soloBox.h - 108,
              background: placardBg,
              backdropFilter: 'blur(12px)',
              borderLeft: `8px solid ${acc}`,
              borderRadius: mode === 'kinetic' || mode === 'bauhaus' ? 0 : 14,
              padding: '11px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              boxShadow: '0 10px 26px rgba(0,0,0,0.42)',
              zIndex: 18,
              ...rise(lf, 0, 12),
            }}
          >
            <div>
              <div style={{fontFamily: mode === 'ink' ? FONT_SERIF : FONT_ZH, fontSize: 33, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.1}}>
                {it.title}
              </div>
              {it.sub && <div style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 800, color: acc, marginTop: 3}}>{it.sub}</div>}
            </div>
            <div style={{fontFamily: FONT_MONO, fontSize: 25, fontWeight: 900, color: acc, flexShrink: 0}}>
              {String(activeIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </div>
          </div>
        );
      })()}

      {/* PHASE 3: Smart Aspect-Matched Collage Assembly! */}
      {assembled &&
        items.map((it, i) => {
          const isLast = i === lastSoloIdx;
          const startRect = isLast
            ? soloBox
            : {
                x: lerp(540 - it.slot.w / 2, it.slot.x, 0.35),
                y: lerp(760 - it.slot.h / 2, it.slot.y, 0.35),
                w: it.slot.w,
                h: it.slot.h,
              };
          const delayP = isLast ? g : EASE(clamp01((frame - assembleAt - i * 3) / 16));
          const rect = {
            x: lerp(startRect.x, it.slot.x, delayP),
            y: lerp(startRect.y, it.slot.y, delayP),
            w: lerp(startRect.w, it.slot.w, delayP),
            h: lerp(startRect.h, it.slot.h, delayP),
          };
          const op = isLast ? 1 : clamp01((frame - assembleAt - i * 3) / 8);
          const sc = isLast ? 1 : lerp(0.84, 1.0, delayP);
          return renderCard(it, i, rect, op, sc, isLast ? 16 : 12 + i, true);
        })}

      {assembled && collageBanner && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 1272,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 22,
            ...pop(frame - assembleAt, 10),
          }}
        >
          <div
            style={{
              background: mode === 'bauhaus' ? BAU.black : mode === 'kinetic' ? KIN.lime : acc,
              color: mode === 'kinetic' || mode === 'shinkai' ? KIN.ink : mode === 'bauhaus' ? BAU.yellow : '#FFFFFF',
              padding: '8px 28px',
              borderRadius: mode === 'kinetic' || mode === 'bauhaus' ? 0 : 99,
              fontFamily: FONT_ZH,
              fontSize: 30,
              fontWeight: 900,
              boxShadow: '0 12px 28px rgba(0,0,0,0.4)',
            }}
          >
            {collageBanner}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// ENLARGED LOUPE ZOOM (25px badge / 30px crisp external caption pill!)
// ============================================================================

export const LoupeZoom916: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  src: string;
  imgW: number;
  imgH: number;
  fx: number;
  fy: number;
  zoom?: number;
  p: number;
  lensX?: number;
  lensY?: number;
  lensSize?: number;
  label?: string;
  badge?: string;
  mode: StyleMode;
}> = ({x, y, w, h, src, imgW, imgH, fx, fy, zoom = 3.0, p, lensX, lensY, lensSize = 290, label = '3.0× 微距实拍', badge, mode}) => {
  const frame = useCurrentFrame();
  const e = EASE(clamp01(p));
  const scaleContain = Math.min(w / imgW, h / imgH);
  const renW = imgW * scaleContain;
  const renH = imgH * scaleContain;
  const offX = (w - renW) / 2;
  const offY = (h - renH) / 2;

  const targetX = offX + fx * renW;
  const targetY = offY + fy * renH;
  const lx = lensX ?? (fx > 0.5 ? w * 0.27 : w * 0.73);
  const ly = lensY ?? Math.max(lensSize * 0.56, Math.min(h - lensSize * 0.65, fy * h));

  const bigW = renW * zoom;
  const bigH = renH * zoom;
  const imgLeft = lensSize / 2 - fx * bigW;
  const imgTop = lensSize / 2 - fy * bigH;

  const isSquare = mode === 'kinetic' || mode === 'bauhaus';
  const ringCol =
    mode === 'kinetic'
      ? KIN.lime
      : mode === 'prism'
        ? PRISM.cyan
        : mode === 'bauhaus'
          ? BAU.blue
          : mode === 'ink'
            ? INK.seal
            : SHIN.gold;

  const frameBorder =
    mode === 'kinetic'
      ? `4.5px solid ${KIN.lime}`
      : mode === 'bauhaus'
        ? `5px solid ${BAU.black}`
        : mode === 'ink'
          ? `10px solid ${INK.paperHi}`
          : mode === 'shinkai'
            ? `3.5px solid rgba(255,244,212,0.82)`
            : 'none';

  const frameRad = isSquare ? 0 : mode === 'ink' ? 4 : 24;

  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: frameRad,
          padding: mode === 'prism' ? 4 : 0,
          background: mode === 'prism' ? PRISM.grad : undefined,
          border: frameBorder,
          boxShadow: mode === 'bauhaus' ? `10px 10px 0 ${BAU.black}` : '0 24px 56px rgba(8,12,28,0.34)',
          boxSizing: 'border-box',
        }}
      >
        <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: mode === 'prism' ? 20 : frameRad, overflow: 'hidden', background: '#0B0D14'}}>
          <Img
            src={src}
            style={{
              position: 'absolute',
              inset: -24,
              width: 'calc(100% + 48px)',
              height: 'calc(100% + 48px)',
              objectFit: 'cover',
              filter: 'blur(24px) brightness(0.56) saturate(1.15)',
            }}
          />
          <Img src={src} style={{position: 'relative', width: '100%', height: '100%', objectFit: 'contain'}} />
          {(mode === 'prism' || mode === 'shinkai') && <SpecularSweep916 f={frame} period={96} opacity={0.24} />}
          {badge && (
            <div
              style={{
                position: 'absolute',
                left: 16,
                top: 16,
                padding: '7px 16px',
                borderRadius: isSquare ? 0 : 99,
                background: mode === 'prism' ? 'rgba(255,255,255,0.94)' : mode === 'ink' ? INK.seal : 'rgba(12,14,20,0.92)',
                color: mode === 'prism' ? PRISM.ink : mode === 'ink' ? INK.paperHi : mode === 'bauhaus' ? BAU.yellow : ringCol,
                fontFamily: FONT_MONO,
                fontSize: 24,
                fontWeight: 900,
              }}
            >
              {badge}
            </div>
          )}
        </div>
      </div>

      {e > 0.02 && (
        <svg style={{position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none', zIndex: 5}} width={w} height={h}>
          <line x1={targetX} y1={targetY} x2={lx} y2={ly} stroke={mode === 'bauhaus' ? BAU.black : ringCol} strokeWidth={4.5} strokeDasharray={isSquare ? 'none' : '10 6'} opacity={e} />
          {isSquare ? (
            <rect x={targetX - 34} y={targetY - 34} width={68} height={68} fill="none" stroke={mode === 'bauhaus' ? BAU.red : KIN.lime} strokeWidth={4.5} opacity={e} />
          ) : (
            <circle cx={targetX} cy={targetY} r={28} fill="none" stroke={ringCol} strokeWidth={4.5} opacity={e} />
          )}
          <circle cx={targetX} cy={targetY} r={6} fill={mode === 'bauhaus' || mode === 'kinetic' ? KIN.red : ringCol} opacity={e} />
        </svg>
      )}

      {e > 0.02 && (
        <div
          style={{
            position: 'absolute',
            left: lx - lensSize / 2,
            top: ly - lensSize / 2,
            width: lensSize,
            transform: `scale(${lerp(0.62, 1, e)})`,
            opacity: e,
            zIndex: 10,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              width: lensSize,
              height: lensSize,
              borderRadius: isSquare ? 0 : '50%',
              padding: mode === 'prism' ? 6 : 0,
              background: mode === 'prism' ? PRISM.grad : '#0B0D14',
              border:
                mode === 'kinetic'
                  ? `4.5px solid ${KIN.lime}`
                  : mode === 'bauhaus'
                    ? `5px solid ${BAU.black}`
                    : mode === 'ink'
                      ? `7px solid #2A3136`
                      : mode === 'shinkai'
                        ? `4.5px solid ${SHIN.gold}`
                        : 'none',
              boxShadow: mode === 'bauhaus' ? `9px 9px 0 ${BAU.blue}` : '0 22px 48px rgba(0,0,0,0.56)',
              boxSizing: 'border-box',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <div style={{width: '100%', height: '100%', borderRadius: isSquare ? 0 : '50%', overflow: 'hidden', position: 'relative', background: '#0B0D14', border: mode === 'prism' ? '3px solid rgba(255,255,255,0.95)' : 'none', boxSizing: 'border-box'}}>
              <Img src={src} style={{position: 'absolute', left: imgLeft, top: imgTop, width: bigW, height: bigH, maxWidth: 'none'}} />
              {mode === 'kinetic' && (
                <>
                  <div style={{position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1.5, background: 'rgba(221,245,61,0.65)'}} />
                  <div style={{position: 'absolute', top: '50%', left: 0, right: 0, height: 1.5, background: 'rgba(221,245,61,0.65)'}} />
                </>
              )}
              {!isSquare && (
                <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, transparent 45%)'}} />
              )}
            </div>
          </div>

          <div style={{display: 'flex', justifyContent: 'center', marginTop: 10}}>
            <div
              style={{
                padding: '9px 20px',
                borderRadius: isSquare ? 0 : 99,
                background:
                  mode === 'kinetic'
                    ? KIN.lime
                    : mode === 'bauhaus'
                      ? BAU.blue
                      : mode === 'ink'
                        ? INK.paperHi
                        : mode === 'prism'
                          ? 'rgba(15,23,42,0.95)'
                          : SHIN.glassBg,
                color: mode === 'kinetic' ? KIN.ink : mode === 'ink' ? INK.charcoal : mode === 'bauhaus' ? BAU.yellow : '#FFFFFF',
                border: mode === 'bauhaus' ? `3.5px solid ${BAU.black}` : mode === 'ink' ? `2.5px solid ${INK.charcoal}` : `2.5px solid ${ringCol}`,
                fontFamily: FONT_ZH,
                fontSize: 28,
                fontWeight: 900,
                whiteSpace: 'nowrap',
                boxShadow: '0 10px 24px rgba(0,0,0,0.42)',
              }}
            >
              {label}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// UPGRADED SPLIT WIPE (28px BIG LABELS) + NEW SOLO WIPE SEQUENCE (ZERO HEAD CROPPING!)
// ============================================================================

export const SplitWipe916: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  beforeSrc: string;
  afterSrc: string;
  p: number;
  beforeLabel?: string;
  afterLabel?: string;
  fit?: 'contain' | 'cover';
  mode: StyleMode;
}> = ({x, y, w, h, beforeSrc, afterSrc, p, beforeLabel = '原图', afterLabel = 'U1.6 精修', fit = 'contain', mode}) => {
  const frame = useCurrentFrame();
  const splitPct = clamp01(p) * 100;
  const lineCol =
    mode === 'ink' ? INK.seal : mode === 'shinkai' ? SHIN.gold : mode === 'kinetic' ? KIN.lime : mode === 'bauhaus' ? BAU.red : PRISM.cyan;
  const rad = mode === 'kinetic' || mode === 'bauhaus' ? 0 : mode === 'ink' ? 4 : 22;
  const border =
    mode === 'ink'
      ? `10px solid ${INK.paperHi}`
      : mode === 'bauhaus'
        ? `5px solid ${BAU.black}`
        : mode === 'kinetic'
          ? `4.5px solid ${KIN.lime}`
          : `3.5px solid ${lineCol}CC`;

  const renderImg = (src: string) => (
    <AbsoluteFill style={{background: '#0B0D14'}}>
      {fit === 'contain' && (
        <Img
          src={src}
          style={{
            position: 'absolute',
            inset: -24,
            width: 'calc(100% + 48px)',
            height: 'calc(100% + 48px)',
            objectFit: 'cover',
            filter: 'blur(24px) brightness(0.54) saturate(1.15)',
          }}
        />
      )}
      <Img src={src} style={{position: 'relative', width: '100%', height: '100%', objectFit: fit}} />
    </AbsoluteFill>
  );

  const moving = splitPct > 4 && splitPct < 96;
  const beamX = (splitPct / 100) * w;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: rad,
        border,
        boxShadow: mode === 'bauhaus' ? `10px 10px 0 ${BAU.black}` : '0 24px 56px rgba(0,0,0,0.44)',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      {renderImg(beforeSrc)}
      <AbsoluteFill style={{clipPath: `inset(0 ${100 - splitPct}% 0 0)`}}>{renderImg(afterSrc)}</AbsoluteFill>

      <div
        style={{
          position: 'absolute',
          left: `${splitPct}%`,
          top: 0,
          bottom: 0,
          width: 5.5,
          marginLeft: -2.75,
          background: lineCol,
          boxShadow: `0 0 24px ${lineCol}, 0 0 8px #FFFFFF`,
        }}
      />
      {moving && (
        <svg style={{position: 'absolute', inset: 0, pointerEvents: 'none'}} width={w} height={h}>
          {Array.from({length: 12}).map((_, i) => {
            const sy = (hash01(i * 19 + 3) * h + frame * (4 + (i % 3) * 2)) % h;
            const sx = beamX + (hash01(i * 23 + frame) - 0.5) * 26;
            const sr = 2.6 + (i % 3) * 1.8;
            return <circle key={i} cx={sx} cy={sy} r={sr} fill={i % 2 === 0 ? '#FFFFFF' : lineCol} opacity={0.88} />;
          })}
        </svg>
      )}
      <div
        style={{
          position: 'absolute',
          left: `${splitPct}%`,
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 62,
          height: 62,
          borderRadius: mode === 'kinetic' || mode === 'bauhaus' ? 4 : '50%',
          background: lineCol,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 8px 24px rgba(0,0,0,0.45), 0 0 18px ${lineCol}`,
        }}
      >
        <svg width={30} height={22} viewBox="0 0 26 18">
          <polyline points="10,2 3,9 10,16" fill="none" stroke={mode === 'ink' || mode === 'bauhaus' ? '#FFFFFF' : '#0E0F0E'} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="16,2 23,9 16,16" fill="none" stroke={mode === 'ink' || mode === 'bauhaus' ? '#FFFFFF' : '#0E0F0E'} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Big 27px BEFORE / AFTER badges */}
      {splitPct > 20 && (
        <div
          style={{
            position: 'absolute',
            left: 16,
            top: 16,
            padding: '7px 16px',
            borderRadius: rad === 0 ? 0 : 12,
            background: lineCol,
            color: mode === 'ink' || mode === 'bauhaus' ? '#FFFFFF' : '#0E0F0E',
            fontFamily: FONT_ZH,
            fontSize: 27,
            fontWeight: 900,
            boxShadow: '0 4px 14px rgba(0,0,0,0.38)',
          }}
        >
          {afterLabel}
        </div>
      )}
      {splitPct < 80 && (
        <div
          style={{
            position: 'absolute',
            right: 16,
            top: 16,
            padding: '7px 16px',
            borderRadius: rad === 0 ? 0 : 12,
            background: 'rgba(14,15,20,0.90)',
            color: '#FFFFFF',
            fontFamily: FONT_ZH,
            fontSize: 27,
            fontWeight: 900,
            boxShadow: '0 4px 14px rgba(0,0,0,0.38)',
          }}
        >
          {beforeLabel}
        </div>
      )}
    </div>
  );
};

export type WipePairItem = {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  title: string;
  sub?: string;
  startAt: number;
  span: number;
  slot: {x: number; y: number; w: number; h: number};
};

/**
 * NEW V3: SoloWipeSequence916 — COMPLETELY replaces head-chopping DualSyncWipe horizontal strips!
 * Shows each Before/After pair SOLO FULL-STAGE (`fit="contain"`, 100% uncropped!), then smoothly
 * shrinks & locks all AFTER masterpieces into an aspect-matched twin diptych or 2×2 bento!
 */
export const SoloWipeSequence916: React.FC<{
  items: WipePairItem[];
  assembleAt: number;
  mode: StyleMode;
  soloBox?: {x: number; y: number; w: number; h: number};
}> = ({items, assembleAt, mode, soloBox = {x: 24, y: 184, w: 1032, h: 1152}}) => {
  const frame = useCurrentFrame();
  const {isPrism, radius, border, shadow} = frameShellStyle(mode);
  const assembled = frame >= assembleAt;
  const g = assembled ? EASE(clamp01((frame - assembleAt) / 16)) : 0;

  let activeIdx = 0;
  for (let i = 0; i < items.length; i++) {
    if (frame >= items[i].startAt) activeIdx = i;
  }
  const lastIdx = items.length - 1;
  const acc = mode === 'shinkai' ? SHIN.gold : mode === 'ink' ? INK.seal : mode === 'bauhaus' ? BAU.red : KIN.lime;

  return (
    <AbsoluteFill>
      {!assembled && (() => {
        const it = items[activeIdx];
        const lf = Math.max(0, frame - it.startAt);
        const t = clamp01(lf / Math.max(20, it.span * 0.78));
        const p = t < 0.14 ? 0.08 : t < 0.80 ? 0.08 + 0.92 * EASE((t - 0.14) / 0.66) : 1.0;
        const sc = lerp(0.94, 1.0, EASE(clamp01(lf / 9)));
        return (
          <>
            <div style={{position: 'absolute', inset: 0, transform: `scale(${sc})`, transformOrigin: '540px 760px', opacity: clamp01(lf / 4)}}>
              <SplitWipe916
                x={soloBox.x}
                y={soloBox.y}
                w={soloBox.w}
                h={soloBox.h}
                beforeSrc={it.beforeSrc}
                afterSrc={it.afterSrc}
                p={p}
                beforeLabel={it.beforeLabel}
                afterLabel={it.afterLabel}
                fit="contain"
                mode={mode}
              />
            </div>
            <div
              key={`wplac-${activeIdx}`}
              style={{
                position: 'absolute',
                left: soloBox.x + 18,
                right: 1080 - (soloBox.x + soloBox.w) + 18,
                top: soloBox.y + soloBox.h - 106,
                background: mode === 'shinkai' ? 'rgba(11,20,48,0.88)' : 'rgba(14,16,24,0.88)',
                backdropFilter: 'blur(12px)',
                borderLeft: `8px solid ${acc}`,
                borderRadius: mode === 'kinetic' || mode === 'bauhaus' ? 0 : 14,
                padding: '11px 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 10px 26px rgba(0,0,0,0.42)',
                zIndex: 18,
                ...rise(lf, 0, 12),
              }}
            >
              <div>
                <div style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.1}}>{it.title}</div>
                {it.sub && <div style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 800, color: acc, marginTop: 3}}>{it.sub}</div>}
              </div>
              <div style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: acc}}>
                {String(activeIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </div>
            </div>
          </>
        );
      })()}

      {/* Final Aspect-Matched Collage Assembly of all AFTER results */}
      {assembled &&
        items.map((it, i) => {
          const isLast = i === lastIdx;
          const p = isLast ? g : EASE(clamp01((frame - assembleAt - i * 3) / 14));
          const x = isLast ? lerp(soloBox.x, it.slot.x, p) : lerp(540 - it.slot.w / 2, it.slot.x, p);
          const y = isLast ? lerp(soloBox.y, it.slot.y, p) : lerp(780 - it.slot.h / 2, it.slot.y, p);
          const w = isLast ? lerp(soloBox.w, it.slot.w, p) : it.slot.w;
          const h = isLast ? lerp(soloBox.h, it.slot.h, p) : it.slot.h;
          const op = isLast ? 1 : clamp01((frame - assembleAt - i * 3) / 7);
          return (
            <div
              key={it.title + i}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                width: w,
                height: h,
                borderRadius: radius,
                padding: isPrism ? 4 : 0,
                background: isPrism ? PRISM.grad : undefined,
                border,
                boxShadow: shadow,
                boxSizing: 'border-box',
                opacity: op,
                transform: `scale(${isLast ? 1 : lerp(0.86, 1, p)})`,
                zIndex: isLast ? 16 : 12 + i,
              }}
            >
              <div style={{width: '100%', height: '100%', borderRadius: isPrism ? radius - 3 : radius, overflow: 'hidden', position: 'relative', background: '#0B0D14'}}>
                <Img
                  src={it.afterSrc}
                  style={{
                    position: 'absolute',
                    inset: -24,
                    width: 'calc(100% + 48px)',
                    height: 'calc(100% + 48px)',
                    objectFit: 'cover',
                    filter: 'blur(22px) brightness(0.55)',
                  }}
                />
                <Img src={it.afterSrc} style={{position: 'relative', width: '100%', height: '100%', objectFit: 'contain'}} />
                <div
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: 12,
                    padding: '5px 14px',
                    borderRadius: mode === 'kinetic' || mode === 'bauhaus' ? 0 : 99,
                    background: acc,
                    color: mode === 'shinkai' || mode === 'kinetic' ? KIN.ink : '#FFFFFF',
                    fontFamily: FONT_ZH,
                    fontSize: 24,
                    fontWeight: 900,
                  }}
                >
                  {it.afterLabel}
                </div>
              </div>
            </div>
          );
        })}
    </AbsoluteFill>
  );
};

// ============================================================================
// UNCROPPED RAPID BEAT MONTAGE + ASPECT-ADAPTIVE FILMSTRIP CAROUSEL
// ============================================================================

/** V3 RapidBeatMontage916: 100% UNCROPPED `fit="contain"` + blurred ambient backdrop + 50px giant title! */
export const RapidBeatMontage916: React.FC<{
  items: {src: string; tag: string; sub?: string; pos?: string}[];
  f: number;
  framesPerShot?: number;
  y?: number;
  h?: number;
  mode: StyleMode;
}> = ({items, f, framesPerShot = 14, y = 382, h = 860, mode}) => {
  if (f < 0 || items.length === 0) return null;
  const idx = Math.min(items.length - 1, Math.floor(f / framesPerShot));
  const localF = f - idx * framesPerShot;
  const item = items[idx];
  const sc = lerp(1.06, 1.0, EASE(clamp01(localF / 7)));
  const flash = localF < 4 ? (1 - localF / 4) * 0.36 : 0;

  const acc = mode === 'kinetic' ? KIN.lime : mode === 'shinkai' ? SHIN.gold : mode === 'bauhaus' ? BAU.red : PRISM.cyan;
  const rad = mode === 'kinetic' || mode === 'bauhaus' ? 0 : 24;

  return (
    <div style={{position: 'absolute', left: 24, right: 24, top: y, height: h}}>
      <div
        style={{
          width: '100%',
          height: h - 22,
          borderRadius: rad,
          border: mode === 'kinetic' ? `5px solid ${KIN.lime}` : mode === 'bauhaus' ? `5px solid ${BAU.black}` : `3.5px solid ${acc}`,
          boxShadow: mode === 'bauhaus' ? `12px 12px 0 ${BAU.black}` : '0 24px 60px rgba(0,0,0,0.56)',
          overflow: 'hidden',
          position: 'relative',
          background: '#080A0F',
        }}
      >
        {/* Ambient blurred backdrop so landscape/square/portrait all look full-bleed WITHOUT cropping! */}
        <Img
          src={item.src}
          style={{
            position: 'absolute',
            inset: -28,
            width: 'calc(100% + 56px)',
            height: 'calc(100% + 56px)',
            objectFit: 'cover',
            filter: 'blur(26px) brightness(0.48) saturate(1.2)',
          }}
        />
        <Img
          src={item.src}
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            transform: `scale(${sc})`,
          }}
        />
        {flash > 0 && <AbsoluteFill style={{background: '#FFFFFF', opacity: flash}} />}

        {/* Top-left giant counter */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 20,
            background: mode === 'kinetic' ? KIN.lime : 'rgba(12,14,20,0.92)',
            color: mode === 'kinetic' ? KIN.ink : acc,
            padding: '8px 20px',
            borderRadius: rad === 0 ? 0 : 12,
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 900,
          }}
        >
          {String(idx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </div>

        {/* Bottom high-contrast 50px title banner */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            padding: '44px 26px 20px',
            background: 'linear-gradient(180deg, transparent, rgba(8,10,16,0.94))',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
          }}
        >
          <div>
            <div style={{fontFamily: FONT_ZH, fontSize: 48, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.08}}>{item.tag}</div>
            {item.sub && <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 800, color: acc, marginTop: 6}}>{item.sub}</div>}
          </div>
          <div style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: acc}}>RAW U1.6 ↗</div>
        </div>
      </div>

      {/* Bottom progress ticks */}
      <div style={{display: 'flex', gap: 6, marginTop: 12}}>
        {items.map((it, i) => (
          <div key={it.tag + i} style={{flex: 1, height: 8, background: i <= idx ? acc : 'rgba(255,255,255,0.22)'}} />
        ))}
      </div>
    </div>
  );
};

/** V3 FilmstripCarousel916: Each card dynamically matches its image's TRUE aspect ratio — ZERO cropping! */
export const FilmstripCarousel916: React.FC<{
  row1: {src: string; w: number; h: number; tag: string}[];
  row2: {src: string; w: number; h: number; tag: string}[];
  f: number;
  y?: number;
  cardH?: number;
  mode: StyleMode;
}> = ({row1, row2, f, y = 196, cardH = 540, mode}) => {
  if (f < 0) return null;
  const gap = 18;
  const widthOf = (it: {w: number; h: number}) => Math.max(300, Math.min(820, Math.round(cardH * (it.w / it.h))));
  const track1 = row1.reduce((acc, it) => acc + widthOf(it) + gap, 0);
  const track2 = row2.reduce((acc, it) => acc + widthOf(it) + gap, 0);
  const x1 = -((f * 4.2) % track1);
  const x2 = -track2 + ((f * 3.8) % track2);
  const acc = mode === 'kinetic' ? KIN.lime : mode === 'shinkai' ? SHIN.gold : PRISM.cyan;
  const rad = mode === 'kinetic' || mode === 'bauhaus' ? 0 : 18;

  const renderRow = (items: {src: string; w: number; h: number; tag: string}[], offsetX: number, top: number) => (
    <div style={{position: 'absolute', left: 0, right: 0, top, height: cardH + 8, overflow: 'hidden'}}>
      <div style={{display: 'flex', gap, transform: `translateX(${offsetX}px)`}}>
        {[...items, ...items, ...items].map((it, i) => {
          const cw = widthOf(it);
          return (
            <div
              key={it.tag + i}
              style={{
                width: cw,
                height: cardH,
                flexShrink: 0,
                borderRadius: rad,
                border: `3.5px solid ${i % 2 === 0 ? acc : '#FFFFFF'}`,
                overflow: 'hidden',
                position: 'relative',
                background: '#080A10',
                boxShadow: '0 14px 32px rgba(0,0,0,0.45)',
              }}
            >
              <Img src={it.src} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 0,
                  padding: '22px 14px 10px',
                  background: 'linear-gradient(180deg, transparent, rgba(8,10,16,0.92))',
                  color: '#FFFFFF',
                  fontFamily: FONT_ZH,
                  fontSize: 30,
                  fontWeight: 900,
                }}
              >
                {it.tag}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <AbsoluteFill style={{opacity: clamp01(f / 6)}}>
      {renderRow(row1, x1, y)}
      {renderRow(row2, x2, y + cardH + 24)}
    </AbsoluteFill>
  );
};

// ============================================================================
// V3 MULTI-REF FLY-IN CONVERGENCE (Inspired by H3 refs.tsx, styled in Kinetic!)
// ============================================================================

/**
 * V3 MultiRefFusion916:
 *   Phase 1 (f=0..22): Reference cards pop cleanly UNCROPPED (`fit="contain"`) at center-top with 26px tags.
 *   Phase 2 (f=18..36): Reference cards physically FLY & CONVERGE toward the canvas center along glowing kinetic arcs,
 *     then dock neatly as compact ref chips at the top while the fused masterpiece BLOOMS FULL-STAGE (`h=610`, `fit="contain"`)!
 */
export const MultiRefFusion916: React.FC<{
  refs: {src: string; tag: string}[];
  outSrc: string;
  outBadge: string;
  f: number;
  mode?: StyleMode;
  y?: number;
}> = ({refs, outSrc, outBadge, f, mode = 'kinetic', y = 378}) => {
  const n = refs.length;
  const colW = n === 4 ? 228 : n === 3 ? 306 : 444;
  const gap = 14;
  const rowW = n * colW + (n - 1) * gap;
  const startX = (1080 - rowW) / 2;

  // Phase 1: big uncropped ref cards; Phase 2: dock cleanly to top strip as fused masterpiece blooms huge!
  const flyP = EASE(clamp01((f - 20) / 16));
  const outP = EASE(clamp01((f - 24) / 14));

  const bigRefH = 300;
  const dockRefH = 166;
  const bigRefY = y + 180;
  const dockRefY = y;

  const outY = y + dockRefH + 46;
  const outH = 576;

  const acc = mode === 'kinetic' ? KIN.lime : mode === 'shinkai' ? SHIN.gold : PRISM.cyan;
  const acc2 = mode === 'kinetic' ? KIN.cyan : SHIN.cyan;
  const rad = mode === 'kinetic' ? 0 : 14;

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {/* Convergence beams connecting docked refs -> fused masterpiece */}
      {flyP > 0.25 && (
        <svg style={{position: 'absolute', inset: 0}} width={1080} height={1920}>
          {refs.map((r, i) => {
            const sx = startX + i * (colW + gap) + colW / 2;
            const sy = dockRefY + dockRefH + 4;
            const ex = 540;
            const ey = outY - 4;
            const my = (sy + ey) / 2;
            return (
              <path
                key={r.tag}
                d={`M ${sx} ${sy} C ${sx} ${my}, ${ex} ${my}, ${ex} ${ey}`}
                fill="none"
                stroke={i % 2 === 0 ? acc : acc2}
                strokeWidth={5}
                strokeDasharray="12 6"
                strokeDashoffset={-f * 4.5}
                opacity={flyP}
              />
            );
          })}
          <g opacity={flyP}>
            <rect x={440} y={dockRefY + dockRefH + 5} width={200} height={36} rx={rad} fill={acc} />
            <text x={540} y={dockRefY + dockRefH + 31} textAnchor="middle" fill={KIN.ink} fontFamily={FONT_MONO} fontSize={23} fontWeight={900}>
              {n} → 1 FUSE
            </text>
          </g>
        </svg>
      )}

      {/* Uncropped reference cards (enter big -> smoothly dock to top strip!) */}
      {refs.map((r, i) => {
        const rx = startX + i * (colW + gap);
        const rp = EASE(clamp01((f - i * 3) / 9));
        const curY = lerp(bigRefY, dockRefY, flyP);
        const curH = lerp(bigRefH, dockRefH, flyP);
        return (
          <div
            key={r.tag}
            style={{
              position: 'absolute',
              left: rx,
              top: curY,
              width: colW,
              height: curH,
              borderRadius: rad,
              border: `3.5px solid ${acc}`,
              overflow: 'hidden',
              background: '#0D0E12',
              boxShadow: '0 12px 28px rgba(0,0,0,0.52)',
              transform: `scale(${lerp(0.86, 1, rp)})`,
              opacity: rp,
              zIndex: 8,
            }}
          >
            <Img
              src={r.src}
              style={{
                position: 'absolute',
                inset: -14,
                width: 'calc(100% + 28px)',
                height: 'calc(100% + 28px)',
                objectFit: 'cover',
                filter: 'blur(14px) brightness(0.45)',
              }}
            />
            <Img src={r.src} style={{position: 'relative', width: '100%', height: '100%', objectFit: 'contain'}} />
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                padding: '5px 6px',
                background: 'rgba(14,15,14,0.92)',
                color: acc,
                fontFamily: FONT_ZH,
                fontSize: n === 4 ? 22 : 26,
                fontWeight: 900,
                textAlign: 'center',
              }}
            >
              {r.tag}
            </div>
          </div>
        );
      })}

      {/* Masterpiece blooming into full stage uncropped */}
      {outP > 0.01 && (
        <HeroFrame916 x={60} y={outY} w={960} h={outH} src={outSrc} f={f - 24} fit="contain" mode={mode} badge={outBadge} kbZoom={0.03} />
      )}
    </AbsoluteFill>
  );
};

/** V3 Enlarged Impact Stamp (38px bold / 94px Cinnabar Seal!) */
export const Stamp916: React.FC<{x: number; y: number; f: number; text: string; mode: StyleMode; rot?: number}> = ({
  x,
  y,
  f,
  text,
  mode,
  rot = -7,
}) => {
  if (f < 0) return null;
  const p = EASE(clamp01(f / 7));
  const sc = lerp(1.65, 1, p);

  if (mode === 'ink') {
    return <CinnabarSeal text={text.slice(0, 4)} f={f} x={x - 46} y={y - 46} size={94} style={{zIndex: 22}} />;
  }

  const bg = mode === 'kinetic' ? KIN.lime : mode === 'bauhaus' ? BAU.red : mode === 'prism' ? PRISM.ink : SHIN.gold;
  const fg = mode === 'kinetic' || mode === 'shinkai' ? KIN.ink : '#FFFFFF';
  const border = mode === 'bauhaus' ? `4.5px solid ${BAU.black}` : mode === 'kinetic' ? `3.5px solid ${KIN.ink}` : `2.5px solid ${bg}`;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${sc})`,
        opacity: clamp01(f / 3),
        padding: '11px 26px',
        borderRadius: mode === 'kinetic' || mode === 'bauhaus' ? 0 : 99,
        background: bg,
        color: fg,
        border,
        fontFamily: FONT_ZH,
        fontSize: 36,
        fontWeight: 900,
        letterSpacing: 1.5,
        whiteSpace: 'nowrap',
        boxShadow: mode === 'bauhaus' ? `7px 7px 0 ${BAU.black}` : '0 14px 32px rgba(0,0,0,0.45)',
        zIndex: 22,
      }}
    >
      {text}
    </div>
  );
};

// ============================================================================
// V6 IMAGE-FIRST CINEMA ENGINE: FULL-STAGE ZOOM, SMART META & MULTI-REF DOCK
// ============================================================================

export const STAGE_MAIN = {x: 24, y: 184, w: 1032, h: 1152} as const;

export const easeIO916 = (t: number): number => {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};

/** Exact sub-pixel camera layout: uncropped at scale=1.0, full-bleed clamped when scale>1.0 */
export const computeCamLayout = (
  vw: number,
  vh: number,
  imgW: number,
  imgH: number,
  scale: number,
  fx: number,
  fy: number,
) => {
  const baseScale = Math.min(vw / imgW, vh / imgH);
  const renW = imgW * baseScale * scale;
  const renH = imgH * baseScale * scale;
  const rawLeft = vw / 2 - fx * renW;
  const rawTop = vh / 2 - fy * renH;
  const left = renW <= vw ? (vw - renW) / 2 : Math.min(0, Math.max(vw - renW, rawLeft));
  const top = renH <= vh ? (vh - renH) / 2 : Math.min(0, Math.max(vh - renH, rawTop));
  const visX0 = clamp01(-left / Math.max(1, renW));
  const visX1 = clamp01((vw - left) / Math.max(1, renW));
  const visY0 = clamp01(-top / Math.max(1, renH));
  const visY1 = clamp01((vh - top) / Math.max(1, renH));
  return {renW, renH, left, top, visX0, visX1, visY0, visY1};
};

/** Aspect-aware viewport box: portraits & squares claim full 1032×1152; landscapes sit cleanly centered leaving room above/below for cards */
export const adaptiveStageRect = (imgW: number, imgH: number) => {
  const ar = imgW / Math.max(1, imgH);
  if (ar < 1.22) {
    return {x: STAGE_MAIN.x, y: STAGE_MAIN.y, w: STAGE_MAIN.w, h: STAGE_MAIN.h, isLandscape: false};
  }
  const h = ar > 1.55 ? 740 : 840;
  const y = ar > 1.55 ? 360 : 320;
  return {x: STAGE_MAIN.x, y, w: STAGE_MAIN.w, h, isLandscape: true};
};

export type CameraShot = {
  /** Scene-local frame when camera starts gliding to this shot */
  at: number;
  /** 1.0 = full uncropped view; 1.4..2.8 = full-viewport detail close-up */
  scale: number;
  /** Normalized focal X on source image (0..1) */
  fx: number;
  /** Normalized focal Y on source image (0..1) */
  fy: number;
  /** Transition duration in frames (default 24) */
  dur?: number;
  /** Concise detail callout shown in corner once camera arrives */
  caption?: string;
};

/** Evaluate smooth cubic-eased camera state across ordered CameraShot keyframes */
export const evalCameraTrack = (frame: number, shots: CameraShot[], baseKb = 0.025) => {
  let scale = 1.0;
  let fx = 0.5;
  let fy = 0.5;
  let caption = '';
  let captionAlpha = 0;

  if (shots.length === 0) {
    return {scale: 1 + clamp01(frame / 180) * baseKb, fx, fy, caption, captionAlpha};
  }

  for (let i = 0; i < shots.length; i++) {
    const s = shots[i];
    const dur = Math.max(1, s.dur ?? 24);
    if (frame < s.at) break;
    const p = easeIO916((frame - s.at) / dur);
    scale = lerp(scale, s.scale, p);
    fx = lerp(fx, s.fx, p);
    fy = lerp(fy, s.fy, p);
    if (s.caption) {
      caption = s.caption;
      captionAlpha = clamp01((frame - s.at - dur * 0.35) / 10);
    } else if (p > 0.4) {
      caption = '';
      captionAlpha = 0;
    }
  }
  // Gentle living drift so even establishing holds breathe organically
  const lastAt = shots[shots.length - 1]?.at ?? 0;
  const holdDrift = frame > lastAt + 24 ? clamp01((frame - lastAt - 24) / 150) * baseKb : 0;
  return {scale: scale + holdDrift, fx, fy, caption, captionAlpha};
};

/**
 * V6 CompactHeader916: merges TopChapterHud + SceneHead into ONE sleek 64px top bar (y=104..168),
 * reclaiming ~290px of vertical height directly for the artwork!
 */
export const CompactHeader916: React.FC<{
  index: number;
  title: React.ReactNode;
  mode: StyleMode;
  lightKinetic?: boolean;
  dim?: number;
}> = ({index, title, mode, lightKinetic = false, dim = 0}) => {
  const dark = mode === 'shinkai' || (mode === 'kinetic' && !lightKinetic);
  const bg =
    mode === 'kinetic'
      ? lightKinetic
        ? KIN.ink
        : 'rgba(14,15,14,0.92)'
      : mode === 'prism'
        ? 'rgba(255,255,255,0.92)'
        : mode === 'bauhaus'
          ? BAU.black
          : mode === 'ink'
            ? 'rgba(247,241,226,0.95)'
            : SHIN.glassBg;
  const fg =
    mode === 'kinetic'
      ? KIN.cream
      : mode === 'prism'
        ? PRISM.ink
        : mode === 'bauhaus'
          ? BAU.canvas
          : mode === 'ink'
            ? INK.charcoal
            : '#FFFFFF';
  const acc =
    mode === 'kinetic'
      ? KIN.lime
      : mode === 'prism'
        ? PRISM.cyan
        : mode === 'bauhaus'
          ? BAU.yellow
          : mode === 'ink'
            ? INK.seal
            : SHIN.gold;
  const border =
    mode === 'bauhaus'
      ? `3px solid ${BAU.black}`
      : mode === 'kinetic'
        ? `2.5px solid ${KIN.lime}`
        : mode === 'ink'
          ? `2px solid rgba(22,20,18,0.32)`
          : mode === 'prism'
            ? `2px solid rgba(15,23,42,0.12)`
            : `2px solid ${SHIN.glassRim}`;
  const radius = mode === 'kinetic' || mode === 'bauhaus' ? 2 : mode === 'ink' ? 8 : 999;

  return (
    <div
      style={{
        position: 'absolute',
        left: 24,
        right: 24,
        top: 106,
        height: 62,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 22px',
        borderRadius: radius,
        background: bg,
        border,
        boxShadow: mode === 'bauhaus' ? `5px 5px 0 ${BAU.red}` : dark ? '0 10px 24px rgba(0,0,0,0.40)' : '0 8px 20px rgba(15,23,42,0.10)',
        opacity: lerp(1, 0.78, clamp01(dim)),
        zIndex: 30,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 14, minWidth: 0}}>
        <span style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: acc, letterSpacing: 1.2, flexShrink: 0}}>
          {String(index + 1).padStart(2, '0')}/{String(CHAPTERS9.length).padStart(2, '0')}
        </span>
        <span style={{width: 2.5, height: 26, background: `${acc}88`, flexShrink: 0}} />
        <div
          style={{
            fontFamily: mode === 'ink' ? FONT_SERIF : FONT_ZH,
            fontSize: 33,
            fontWeight: 900,
            color: fg,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {title}
        </div>
      </div>

      <div style={{display: 'flex', gap: 5, alignItems: 'center', flexShrink: 0}}>
        {CHAPTERS9.map((ch, i) => (
          <div
            key={ch.id}
            style={{
              width: i === index ? 22 : 7,
              height: 7,
              borderRadius: mode === 'kinetic' || mode === 'bauhaus' ? 0 : 99,
              background: i === index ? acc : i < index ? `${acc}88` : dark ? 'rgba(255,255,255,0.24)' : 'rgba(20,20,20,0.18)',
            }}
          />
        ))}
      </div>
    </div>
  );
};

/**
 * V6 FloatingMeta916: Aspect-aware floating prompt/caption bar.
 *  - For landscape images (`dock="above"`): sits cleanly in the natural top gap above the image (`y=184..312`), ZERO overlap!
 *  - For portrait/square images (`dock="overlay"`): floats cleanly on the lower inner edge of the image during establishing frames,
 *    and gracefully fades/retracts whenever `retract > 0` (when the camera pushes in to inspect details).
 */
export const FloatingMeta916: React.FC<{
  f: number;
  label: string;
  text: string;
  tags?: string[];
  mode: StyleMode;
  dock: 'above' | 'overlay';
  y?: number;
  retract?: number;
}> = ({f, label, text, tags = [], mode, dock, y, retract = 0}) => {
  if (f < 0) return null;
  const hideP = dock === 'overlay' ? clamp01(retract) : 0;
  const op = clamp01(f / 6) * (1 - hideP);
  if (op <= 0.02) return null;

  const acc =
    mode === 'kinetic' ? KIN.lime : mode === 'prism' ? PRISM.cyan : mode === 'bauhaus' ? BAU.red : mode === 'ink' ? INK.seal : SHIN.gold;
  const isLightDock = dock === 'above' && (mode === 'prism' || mode === 'bauhaus' || mode === 'ink');
  const bg = isLightDock
    ? mode === 'bauhaus'
      ? BAU.canvas
      : mode === 'ink'
        ? 'rgba(247,241,226,0.96)'
        : 'rgba(255,255,255,0.94)'
    : mode === 'bauhaus'
      ? 'rgba(18,18,22,0.90)'
      : mode === 'ink'
        ? 'rgba(26,24,22,0.88)'
        : mode === 'kinetic'
          ? 'rgba(14,15,14,0.90)'
          : 'rgba(11,20,44,0.88)';
  const fg = isLightDock ? (mode === 'ink' ? INK.charcoal : '#121216') : '#FFFFFF';
  const rad = mode === 'kinetic' || mode === 'bauhaus' ? 0 : mode === 'ink' ? 8 : 16;
  const parts = text.split(/(「[^」]+」)/g);

  const top = y ?? (dock === 'above' ? 188 : STAGE_MAIN.y + STAGE_MAIN.h - 118);
  const side = dock === 'above' ? 24 : 42;

  return (
    <div
      style={{
        position: 'absolute',
        left: side,
        right: side,
        top,
        background: bg,
        backdropFilter: 'blur(14px)',
        border: isLightDock && mode === 'bauhaus' ? `4px solid ${BAU.black}` : `2px solid ${acc}88`,
        borderLeft: `8px solid ${acc}`,
        borderRadius: rad,
        padding: '10px 18px',
        boxShadow: isLightDock && mode === 'bauhaus' ? `6px 6px 0 ${BAU.black}` : '0 12px 28px rgba(0,0,0,0.34)',
        opacity: op,
        transform: `translateY(${lerp(10, 0, EASE(clamp01(f / 10))) + hideP * 18}px)`,
        zIndex: 22,
        pointerEvents: 'none',
      }}
    >
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <span style={{fontFamily: mode === 'ink' ? FONT_SERIF : FONT_MONO, fontSize: 21, fontWeight: 900, color: acc, letterSpacing: 1.1}}>
          {label}
        </span>
        {tags.length > 0 && (
          <div style={{display: 'flex', gap: 8}}>
            {tags.slice(0, 2).map((tg) => (
              <span
                key={tg}
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  padding: '2px 9px',
                  borderRadius: rad === 0 ? 0 : 99,
                  background: isLightDock ? `${acc}1C` : 'rgba(255,255,255,0.14)',
                  color: isLightDock ? acc : acc,
                }}
              >
                {tg}
              </span>
            ))}
          </div>
        )}
      </div>
      <div style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 900, color: fg, lineHeight: 1.28, marginTop: 4}}>
        {parts.map((pt, idx) =>
          pt.startsWith('「') && pt.endsWith('」') ? (
            <span key={idx} style={{color: acc}}>
              {pt}
            </span>
          ) : (
            <span key={idx}>{pt}</span>
          ),
        )}
      </div>
    </div>
  );
};

/** Compact sub-pixel-accurate MiniMap PIP shown in corner while CameraZoomStage / CameraSplitWipe is zoomed in */
const MiniMapPip916: React.FC<{
  src: string;
  imgW: number;
  imgH: number;
  visX0: number;
  visX1: number;
  visY0: number;
  visY1: number;
  zoom: number;
  opacity: number;
  mode: StyleMode;
  corner?: 'tr' | 'br' | 'tl';
}> = ({src, imgW, imgH, visX0, visX1, visY0, visY1, zoom, opacity, mode, corner = 'tr'}) => {
  if (opacity <= 0.02) return null;
  const maxW = 136;
  const maxH = 176;
  const sc = Math.min(maxW / imgW, maxH / imgH);
  const mw = Math.round(imgW * sc);
  const mh = Math.round(imgH * sc);
  const acc =
    mode === 'kinetic' ? KIN.lime : mode === 'prism' ? PRISM.cyan : mode === 'bauhaus' ? BAU.red : mode === 'ink' ? INK.seal : SHIN.gold;
  const pos: React.CSSProperties =
    corner === 'br' ? {right: 16, bottom: 16} : corner === 'tl' ? {left: 16, top: 16} : {right: 16, top: 16};

  return (
    <div
      style={{
        position: 'absolute',
        ...pos,
        width: mw + 12,
        padding: 6,
        background: 'rgba(10,12,18,0.86)',
        backdropFilter: 'blur(10px)',
        border: `2.5px solid ${acc}`,
        borderRadius: mode === 'kinetic' || mode === 'bauhaus' ? 0 : 12,
        boxShadow: '0 10px 26px rgba(0,0,0,0.52)',
        opacity,
        zIndex: 18,
        pointerEvents: 'none',
      }}
    >
      <div style={{position: 'relative', width: mw, height: mh, overflow: 'hidden', background: '#000'}}>
        <Img src={src} style={{width: mw, height: mh, opacity: 0.65}} />
        <div
          style={{
            position: 'absolute',
            left: visX0 * mw,
            top: visY0 * mh,
            width: Math.max(8, (visX1 - visX0) * mw),
            height: Math.max(8, (visY1 - visY0) * mh),
            border: `2.5px solid ${acc}`,
            background: `${acc}26`,
            boxSizing: 'border-box',
          }}
        />
      </div>
      <div style={{fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: acc, textAlign: 'center', marginTop: 4}}>
        {zoom.toFixed(1)}× ZOOM
      </div>
    </div>
  );
};

/**
 * V6 CameraZoomStage916: Full-stage cinema viewer with smooth voice-synced push/pan/pull camera & MiniMap PIP!
 * Replaces small cramped boxes + tiny circular loupes with full-bleed high-res detail inspection.
 */
export const CameraZoomStage916: React.FC<{
  src: string;
  imgW: number;
  imgH: number;
  shots?: CameraShot[];
  mode: StyleMode;
  badge?: string;
  metaLabel?: string;
  metaText?: string;
  metaTags?: string[];
  metaF?: number;
  box?: {x: number; y: number; w: number; h: number};
  pipCorner?: 'tr' | 'br' | 'tl';
  highlightRect?: {x0: number; y0: number; x1: number; y1: number; f: number; label?: string};
}> = ({
  src,
  imgW,
  imgH,
  shots = [],
  mode,
  badge,
  metaLabel,
  metaText,
  metaTags,
  metaF = 0,
  box,
  pipCorner = 'tr',
  highlightRect,
}) => {
  const frame = useCurrentFrame();
  const auto = adaptiveStageRect(imgW, imgH);
  const rect = box ?? {x: auto.x, y: auto.y, w: auto.w, h: auto.h};
  const {isPrism, radius, border, shadow, badgeBg, badgeCol} = frameShellStyle(mode);
  const acc =
    mode === 'kinetic' ? KIN.lime : mode === 'prism' ? PRISM.cyan : mode === 'bauhaus' ? BAU.red : mode === 'ink' ? INK.seal : SHIN.gold;

  const camState = evalCameraTrack(frame, shots);
  const cam = computeCamLayout(rect.w, rect.h, imgW, imgH, camState.scale, camState.fx, camState.fy);
  const zoomP = clamp01((camState.scale - 1.06) / 0.18);

  return (
    <>
      {metaText && (
        <FloatingMeta916
          f={metaF}
          label={metaLabel ?? '实测提示词'}
          text={metaText}
          tags={metaTags}
          mode={mode}
          dock={auto.isLandscape && !box ? 'above' : 'overlay'}
          retract={zoomP}
        />
      )}

      <div
        style={{
          position: 'absolute',
          left: rect.x,
          top: rect.y,
          width: rect.w,
          height: rect.h,
          borderRadius: radius,
          padding: isPrism ? 4 : 0,
          background: isPrism ? PRISM.grad : undefined,
          border,
          boxShadow: shadow,
          boxSizing: 'border-box',
        }}
      >
        <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: isPrism ? radius - 3 : radius, overflow: 'hidden', background: '#0B0D14'}}>
          {/* Ambient soft backdrop visible only during scale=1.0 establishing */}
          {camState.scale < 1.35 && (
            <Img
              src={src}
              style={{
                position: 'absolute',
                inset: -24,
                width: 'calc(100% + 48px)',
                height: 'calc(100% + 48px)',
                objectFit: 'cover',
                filter: 'blur(26px) brightness(0.45) saturate(1.15)',
              }}
            />
          )}

          {/* Crisp camera-transformed hero image */}
          <Img
            src={src}
            style={{
              position: 'absolute',
              left: cam.left,
              top: cam.top,
              width: cam.renW,
              height: cam.renH,
              maxWidth: 'none',
            }}
          />

          {/* Optional camera-locked animated highlight box (e.g. WAKE uP) */}
          {highlightRect && highlightRect.f >= 0 && (() => {
            const hp = EASE(clamp01(highlightRect.f / 14));
            const rx = cam.left + highlightRect.x0 * cam.renW;
            const ry = cam.top + highlightRect.y0 * cam.renH;
            const rw = (highlightRect.x1 - highlightRect.x0) * cam.renW;
            const rh = (highlightRect.y1 - highlightRect.y0) * cam.renH;
            const perim = 2 * (rw + rh);
            return (
              <svg style={{position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 14}} width={rect.w} height={rect.h}>
                <rect
                  x={rx}
                  y={ry}
                  width={rw}
                  height={rh}
                  fill="none"
                  stroke={BAU.red}
                  strokeWidth={6}
                  strokeDasharray={perim}
                  strokeDashoffset={perim * (1 - hp)}
                />
              </svg>
            );
          })()}

          {badge && (
            <div
              style={{
                position: 'absolute',
                left: 16,
                top: 16,
                padding: '6px 15px',
                borderRadius: mode === 'kinetic' || mode === 'bauhaus' ? 0 : 99,
                background: badgeBg,
                color: badgeCol,
                fontFamily: FONT_MONO,
                fontSize: 23,
                fontWeight: 900,
                boxShadow: '0 4px 14px rgba(0,0,0,0.36)',
                zIndex: 16,
              }}
            >
              {badge}
            </div>
          )}

          {/* Live detail caption pill when camera locks on target */}
          {camState.caption && camState.captionAlpha > 0.02 && (
            <div
              style={{
                position: 'absolute',
                left: 18,
                bottom: 18,
                padding: '9px 20px',
                borderRadius: mode === 'kinetic' || mode === 'bauhaus' ? 0 : 99,
                background: mode === 'kinetic' ? KIN.lime : mode === 'bauhaus' ? BAU.black : 'rgba(10,14,24,0.90)',
                color: mode === 'kinetic' ? KIN.ink : mode === 'bauhaus' ? BAU.yellow : '#FFFFFF',
                border: `2.5px solid ${acc}`,
                fontFamily: FONT_ZH,
                fontSize: 27,
                fontWeight: 900,
                boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
                opacity: camState.captionAlpha,
                zIndex: 20,
              }}
            >
              {camState.caption}
            </div>
          )}

          <MiniMapPip916
            src={src}
            imgW={imgW}
            imgH={imgH}
            visX0={cam.visX0}
            visX1={cam.visX1}
            visY0={cam.visY0}
            visY1={cam.visY1}
            zoom={camState.scale}
            opacity={zoomP}
            mode={mode}
            corner={pipCorner}
          />
        </div>
      </div>
    </>
  );
};

/**
 * V6 CameraSplitWipe916: Full-stage Before/After swipe comparison + optional post-wipe camera zoom-in
 * to inspect the exact edited / relit detail at 1.45×–1.8× magnification!
 */
export const CameraSplitWipe916: React.FC<{
  beforeSrc: string;
  afterSrc: string;
  imgW: number;
  imgH: number;
  p: number;
  beforeLabel?: string;
  afterLabel?: string;
  mode: StyleMode;
  shots?: CameraShot[];
  metaLabel?: string;
  metaText?: string;
  metaTags?: string[];
  metaF?: number;
  box?: {x: number; y: number; w: number; h: number};
  pipCorner?: 'tr' | 'br' | 'tl';
}> = ({
  beforeSrc,
  afterSrc,
  imgW,
  imgH,
  p,
  beforeLabel = '原图',
  afterLabel = 'U1.6 精修',
  mode,
  shots = [],
  metaLabel,
  metaText,
  metaTags,
  metaF = 0,
  box,
  pipCorner = 'br',
}) => {
  const frame = useCurrentFrame();
  const auto = adaptiveStageRect(imgW, imgH);
  const rect = box ?? {x: auto.x, y: auto.y, w: auto.w, h: auto.h};
  const splitPct = clamp01(p) * 100;
  const lineCol =
    mode === 'ink' ? INK.seal : mode === 'shinkai' ? SHIN.gold : mode === 'kinetic' ? KIN.lime : mode === 'bauhaus' ? BAU.red : PRISM.cyan;
  const rad = mode === 'kinetic' || mode === 'bauhaus' ? 0 : mode === 'ink' ? 4 : 22;
  const border =
    mode === 'ink'
      ? `8px solid ${INK.paperHi}`
      : mode === 'bauhaus'
        ? `5px solid ${BAU.black}`
        : mode === 'kinetic'
          ? `4.5px solid ${KIN.lime}`
          : `3.5px solid ${lineCol}CC`;

  const camState = evalCameraTrack(frame, shots, 0.015);
  const cam = computeCamLayout(rect.w, rect.h, imgW, imgH, camState.scale, camState.fx, camState.fy);
  const zoomP = clamp01((camState.scale - 1.06) / 0.18);

  const renderLayer = (src: string) => (
    <AbsoluteFill style={{background: '#0B0D14'}}>
      {camState.scale < 1.35 && (
        <Img
          src={src}
          style={{
            position: 'absolute',
            inset: -24,
            width: 'calc(100% + 48px)',
            height: 'calc(100% + 48px)',
            objectFit: 'cover',
            filter: 'blur(26px) brightness(0.45) saturate(1.15)',
          }}
        />
      )}
      <Img
        src={src}
        style={{
          position: 'absolute',
          left: cam.left,
          top: cam.top,
          width: cam.renW,
          height: cam.renH,
          maxWidth: 'none',
        }}
      />
    </AbsoluteFill>
  );

  const showHandle = splitPct > 3 && splitPct < 97;

  return (
    <>
      {metaText && (
        <FloatingMeta916
          f={metaF}
          label={metaLabel ?? '对比实测'}
          text={metaText}
          tags={metaTags}
          mode={mode}
          dock={auto.isLandscape && !box ? 'above' : 'overlay'}
          retract={zoomP}
        />
      )}

      <div
        style={{
          position: 'absolute',
          left: rect.x,
          top: rect.y,
          width: rect.w,
          height: rect.h,
          borderRadius: rad,
          border,
          boxShadow: mode === 'bauhaus' ? `10px 10px 0 ${BAU.black}` : '0 24px 56px rgba(0,0,0,0.44)',
          overflow: 'hidden',
          boxSizing: 'border-box',
        }}
      >
        {renderLayer(beforeSrc)}
        <AbsoluteFill style={{clipPath: `inset(0 ${100 - splitPct}% 0 0)`}}>{renderLayer(afterSrc)}</AbsoluteFill>

        {showHandle && (
          <>
            <div
              style={{
                position: 'absolute',
                left: `${splitPct}%`,
                top: 0,
                bottom: 0,
                width: 5,
                marginLeft: -2.5,
                background: lineCol,
                boxShadow: `0 0 22px ${lineCol}, 0 0 8px #FFFFFF`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: `${splitPct}%`,
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: 58,
                height: 58,
                borderRadius: mode === 'kinetic' || mode === 'bauhaus' ? 4 : '50%',
                background: lineCol,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 8px 24px rgba(0,0,0,0.45), 0 0 18px ${lineCol}`,
              }}
            >
              <svg width={28} height={20} viewBox="0 0 26 18">
                <polyline points="10,2 3,9 10,16" fill="none" stroke={mode === 'ink' || mode === 'bauhaus' ? '#FFFFFF' : '#0E0F0E'} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
                <polyline points="16,2 23,9 16,16" fill="none" stroke={mode === 'ink' || mode === 'bauhaus' ? '#FFFFFF' : '#0E0F0E'} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </>
        )}

        {splitPct > 18 && (
          <div
            style={{
              position: 'absolute',
              left: 16,
              top: 16,
              padding: '7px 16px',
              borderRadius: rad === 0 ? 0 : 12,
              background: lineCol,
              color: mode === 'ink' || mode === 'bauhaus' ? '#FFFFFF' : '#0E0F0E',
              fontFamily: FONT_ZH,
              fontSize: 26,
              fontWeight: 900,
              boxShadow: '0 4px 14px rgba(0,0,0,0.38)',
              zIndex: 14,
            }}
          >
            {afterLabel}
          </div>
        )}
        {splitPct < 82 && (
          <div
            style={{
              position: 'absolute',
              right: 16,
              top: 16,
              padding: '7px 16px',
              borderRadius: rad === 0 ? 0 : 12,
              background: 'rgba(14,15,20,0.90)',
              color: '#FFFFFF',
              fontFamily: FONT_ZH,
              fontSize: 26,
              fontWeight: 900,
              boxShadow: '0 4px 14px rgba(0,0,0,0.38)',
              zIndex: 14,
            }}
          >
            {beforeLabel}
          </div>
        )}

        {camState.caption && camState.captionAlpha > 0.02 && (
          <div
            style={{
              position: 'absolute',
              left: 18,
              bottom: 18,
              padding: '9px 20px',
              borderRadius: rad === 0 ? 0 : 99,
              background: 'rgba(10,14,24,0.90)',
              color: '#FFFFFF',
              border: `2.5px solid ${lineCol}`,
              fontFamily: FONT_ZH,
              fontSize: 27,
              fontWeight: 900,
              boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
              opacity: camState.captionAlpha,
              zIndex: 20,
            }}
          >
            {camState.caption}
          </div>
        )}

        <MiniMapPip916
          src={afterSrc}
          imgW={imgW}
          imgH={imgH}
          visX0={cam.visX0}
          visX1={cam.visX1}
          visY0={cam.visY0}
          visY1={cam.visY1}
          zoom={camState.scale}
          opacity={zoomP}
          mode={mode}
          corner={pipCorner}
        />
      </div>
    </>
  );
};

/**
 * V6 MultiRefCinema916:
 *  - Phase 1 (f=0..34): 2-4 Reference cards display HUGE in center-stage so viewers clearly see every input.
 *  - Phase 2 (f=28..44): Reference cards smoothly glide & dock into a sleek compact corner `MiniRefDock` (floating
 *    translucent strip at top-left, zero vertical compression!), while the fused masterpiece claims the ENTIRE
 *    1032×1152 full stage (+310% area!) and runs smooth voice-synced `CameraShot[]` detail zoom!
 */
export const MultiRefCinema916: React.FC<{
  refs: {src: string; tag: string}[];
  outSrc: string;
  outW: number;
  outH: number;
  outBadge: string;
  caption?: string;
  f: number;
  shots?: CameraShot[];
  mode?: StyleMode;
  pipCorner?: 'tr' | 'br' | 'tl';
}> = ({refs, outSrc, outW, outH, outBadge, caption, f, shots = [], mode = 'kinetic', pipCorner = 'br'}) => {
  const n = refs.length;
  const acc = mode === 'kinetic' ? KIN.lime : mode === 'shinkai' ? SHIN.gold : PRISM.cyan;
  const rad = mode === 'kinetic' ? 0 : 12;

  const flyP = easeIO916(clamp01((f - 28) / 16));
  const outP = easeIO916(clamp01((f - 30) / 14));

  // Phase 1: big centered refs; Phase 2: sleek compact corner dock (top-left of stage!)
  const bigCols = n === 4 ? 2 : n;
  const bigCardW = n === 4 ? 460 : n === 3 ? 320 : 480;
  const bigCardH = n === 4 ? 420 : 480;
  const bigGap = 20;

  const dockCardW = n === 4 ? 86 : n === 3 ? 98 : 112;
  const dockCardH = 116;
  const dockGap = 8;
  const dockX0 = STAGE_MAIN.x + 14;
  const dockY0 = STAGE_MAIN.y + 14;

  // Compute camera state on the masterpiece once it blooms
  const frame = useCurrentFrame();
  const auto = adaptiveStageRect(outW, outH);
  const camState = evalCameraTrack(frame, shots, 0.02);
  const cam = computeCamLayout(auto.w, auto.h, outW, outH, camState.scale, camState.fx, camState.fy);
  const zoomP = clamp01((camState.scale - 1.06) / 0.18);

  // Completely hide corner MiniRefDock once zoomed in so full-bleed detail is 100% spotless
  const dockFade = lerp(1.0, 0.0, zoomP);

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {/* Masterpiece blooming to FULL 1032×1152 (or landscape-adapted) stage! */}
      {outP > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: auto.x,
            top: auto.y,
            width: auto.w,
            height: auto.h,
            borderRadius: rad,
            border: mode === 'kinetic' ? `4.5px solid ${KIN.lime}` : `3.5px solid ${acc}`,
            boxShadow: '0 24px 56px rgba(0,0,0,0.58)',
            overflow: 'hidden',
            boxSizing: 'border-box',
            opacity: outP,
            transform: `scale(${lerp(0.92, 1.0, outP)})`,
            background: '#0B0D14',
            zIndex: 6,
          }}
        >
          {camState.scale < 1.35 && (
            <Img
              src={outSrc}
              style={{
                position: 'absolute',
                inset: -24,
                width: 'calc(100% + 48px)',
                height: 'calc(100% + 48px)',
                objectFit: 'cover',
                filter: 'blur(26px) brightness(0.45) saturate(1.15)',
              }}
            />
          )}
          <Img
            src={outSrc}
            style={{
              position: 'absolute',
              left: cam.left,
              top: cam.top,
              width: cam.renW,
              height: cam.renH,
              maxWidth: 'none',
            }}
          />

          {/* Top-right masterpiece badge */}
          <div
            style={{
              position: 'absolute',
              right: 14,
              top: 14,
              padding: '6px 14px',
              background: KIN.ink,
              color: KIN.lime,
              border: `2px solid ${KIN.lime}`,
              fontFamily: FONT_MONO,
              fontSize: 21,
              fontWeight: 900,
              zIndex: 14,
            }}
          >
            {outBadge}
          </div>

          {/* Bottom floating caption strip (retracts smoothly when zoomed into details) */}
          {caption && (
            <div
              style={{
                position: 'absolute',
                left: 16,
                right: 16,
                bottom: 16,
                padding: '10px 18px',
                background: 'rgba(14,15,14,0.88)',
                backdropFilter: 'blur(10px)',
                borderLeft: `8px solid ${KIN.lime}`,
                color: KIN.cream,
                fontFamily: FONT_ZH,
                fontSize: 27,
                fontWeight: 900,
                opacity: clamp01((f - 36) / 10) * (1 - zoomP),
                zIndex: 14,
              }}
            >
              {caption}
            </div>
          )}

          {camState.caption && camState.captionAlpha > 0.02 && (
            <div
              style={{
                position: 'absolute',
                left: 18,
                bottom: 18,
                padding: '9px 20px',
                background: KIN.lime,
                color: KIN.ink,
                fontFamily: FONT_ZH,
                fontSize: 27,
                fontWeight: 900,
                boxShadow: '0 10px 24px rgba(0,0,0,0.48)',
                opacity: camState.captionAlpha,
                zIndex: 20,
              }}
            >
              {camState.caption}
            </div>
          )}

          <MiniMapPip916
            src={outSrc}
            imgW={outW}
            imgH={outH}
            visX0={cam.visX0}
            visX1={cam.visX1}
            visY0={cam.visY0}
            visY1={cam.visY1}
            zoom={camState.scale}
            opacity={zoomP}
            mode={mode}
            corner={pipCorner}
          />
        </div>
      )}

      {/* Reference cards: huge centered in Phase 1 -> smoothly fly to compact corner MiniRefDock in Phase 2! */}
      {refs.map((r, i) => {
        const col = i % bigCols;
        const row = Math.floor(i / bigCols);
        const totalBigW = bigCols * bigCardW + (bigCols - 1) * bigGap;
        const totalBigH = (n === 4 ? 2 : 1) * bigCardH + (n === 4 ? bigGap : 0);
        const bx = (1080 - totalBigW) / 2 + col * (bigCardW + bigGap);
        const by = STAGE_MAIN.y + (STAGE_MAIN.h - totalBigH) / 2 + row * (bigCardH + bigGap);

        const dx = dockX0 + i * (dockCardW + dockGap);
        const dy = auto.isLandscape ? 190 : dockY0;

        const curX = lerp(bx, dx, flyP);
        const curY = lerp(by, dy, flyP);
        const curW = lerp(bigCardW, dockCardW, flyP);
        const curH = lerp(bigCardH, dockCardH, flyP);
        const rp = EASE(clamp01((f - i * 2) / 8));

        return (
          <div
            key={r.tag}
            style={{
              position: 'absolute',
              left: curX,
              top: curY,
              width: curW,
              height: curH,
              border: `${flyP > 0.5 ? 2.5 : 4}px solid ${acc}`,
              background: '#0D0E12',
              overflow: 'hidden',
              boxShadow: '0 12px 28px rgba(0,0,0,0.56)',
              opacity: rp * lerp(1, dockFade, flyP),
              transform: `scale(${lerp(0.88, 1, rp)})`,
              zIndex: 16,
            }}
          >
            <Img
              src={r.src}
              style={{
                position: 'absolute',
                inset: -12,
                width: 'calc(100% + 24px)',
                height: 'calc(100% + 24px)',
                objectFit: 'cover',
                filter: 'blur(12px) brightness(0.45)',
              }}
            />
            <Img src={r.src} style={{position: 'relative', width: '100%', height: '100%', objectFit: 'contain'}} />
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                padding: flyP > 0.6 ? '2px 3px' : '6px 8px',
                background: 'rgba(14,15,14,0.92)',
                color: acc,
                fontFamily: FONT_ZH,
                fontSize: Math.round(lerp(26, 15, flyP)),
                fontWeight: 900,
                textAlign: 'center',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {r.tag}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
