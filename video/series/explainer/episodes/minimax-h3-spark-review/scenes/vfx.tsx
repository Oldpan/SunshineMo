// Shared 16:9 VFX toolkit & continuous-drift stages for minimax-h3-spark-review (Option A 综艺评测混搭).
// Canvas: 1920×1080 @ 30fps.
// Safe content area: x 80..1840, y 75..915 (keeps top progress bar y <= 55 and bottom subtitles y 946..1026 clear).
import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT_MONO, FONT_NUM, FONT_ZH, THEMES} from '@atv/lib/theme';
import {clamp01, EASE, prog, typed, useBeats, useScene, useSpring} from '@atv/lib/timing';
import type {Scene} from '@atv/lib/types';
import {A, Bar, Card as ProdCard, cardState, Chip, Gauge, Ghost, PP, PP_ACCENTS, Struck} from '../../../shared/prodpage';
import {Banner as ComicBanner, Bubble as ComicBubble, Burst as ComicBurst, CP, INK, InkPanel, Sweat as ComicSweat} from '../../../shared/comicpop';
import {Abs, BigNum, COL, Drift, fade, FONT_SERIF, Illus, Label, lerp, Mono, rise, Sans, Serif, slideX, useSerif} from '../../../shared/stylemix';
import {Caret, Chip as ConsoleChip, Code, LogLine, LoopPacket, Node as TermNode, Packet, V as CON, Win, Wire} from '../../../shared/console';
import {during, pop, rng, shakeAt, slam, useSub} from '../../../shared/popflat';

// ------------------------------------------------------------------ theme registration
THEMES.prodpage = {bg: PP.cream, bg2: PP.cream, accent: PP_ACCENTS.terracotta, accentSoft: '#F6D9CE', ink: PP.ink, dark: false};
THEMES.gallery = {bg: '#161412', bg2: '#2A2622', accent: '#E9C987', accentSoft: '#3A332A', ink: '#F2EDE2', dark: true};
THEMES.darkroom = {bg: '#0D0807', bg2: '#241210', accent: '#FF5A3C', accentSoft: '#3A1A14', ink: '#FFF3EA', dark: true};
THEMES.comic = {bg: CP.cyan, bg2: CP.cyan, accent: CP.red, accentSoft: CP.yellow, ink: CP.ink, dark: false};
THEMES.comicpop = THEMES.comic;
THEMES.data = {bg: '#FBFBF8', bg2: '#EDE6FC', accent: '#6D3FE0', accentSoft: '#EDE6FC', ink: '#16181D', dark: false};
THEMES.datajournal = THEMES.data;
THEMES.console = {bg: CON.bg, bg2: CON.bg, accent: CON.blue, accentSoft: '#1A2340', ink: CON.ink, dark: true};

// ------------------------------------------------------------------ constants & palette
export const SAFE16 = {
  x0: 80,
  x1: 1840,
  y0: 75,
  y1: 915,
  w: 1760,
  h: 840,
  cx: 960,
  cy: 495,
} as const;

export const PAL = {
  cream: PP.cream,
  card: PP.card,
  ink: PP.ink,
  sub: PP.sub,
  line: PP.line,
  terracotta: PP_ACCENTS.terracotta,
  blue: PP_ACCENTS.blue,
  green: '#1E9E5B',
  red: '#E8412F',
  amber: '#FF8A2B',
  gold: '#C9A96A',
  goldHi: '#E9C987',
  galleryBg: '#161412',
  galleryCard: '#F2EDE2',
  darkroomBg: '#0D0807',
  safeRed: '#FF5A3C',
  comicCyan: CP.cyan,
  comicYellow: CP.yellow,
  comicInk: CP.ink,
  comicRed: CP.red,
  dataBg: '#FBFBF8',
  purple: '#6D3FE0',
  consoleBg: CON.bg,
  consolePanel: CON.panel,
  consoleBlue: CON.blue,
  consoleCyan: CON.cyan,
} as const;

export const CHAPTERS16: {id: string; num: string; label: string}[] = [
  {id: 's01_hook', num: '01', label: '显存水位'},
  {id: 's02_speed', num: '02', label: 'Spark速度'},
  {id: 's03_gallery', num: '03', label: '画质实拍'},
  {id: 's04_2k_vs_4k', num: '04', label: '2K与4K'},
  {id: 's05_en_vs_cn', num: '05', label: '中英同种'},
  {id: 's06_single_edit', num: '06', label: '单图编辑'},
  {id: 's07_multi_edit', num: '07', label: '多图合成'},
  {id: 's08_verdict', num: '08', label: '实测结论'},
];

// ------------------------------------------------------------------ re-exports
export {
  A,
  Abs,
  Bar,
  BigNum,
  Caret,
  cardState,
  Chip,
  clamp01,
  COL,
  ComicBanner,
  ComicBubble,
  ComicBurst,
  ComicSweat,
  CON,
  ConsoleChip,
  Code,
  CP,
  Drift,
  during,
  EASE,
  fade,
  FONT_MONO,
  FONT_NUM,
  FONT_SERIF,
  FONT_ZH,
  Gauge,
  Ghost,
  Illus,
  INK,
  InkPanel,
  Label,
  lerp,
  LogLine,
  LoopPacket,
  Mono,
  Packet,
  pop,
  PP,
  PP_ACCENTS,
  ProdCard,
  prog,
  rise,
  rng,
  Sans,
  Serif,
  shakeAt,
  slam,
  slideX,
  Struck,
  TermNode,
  typed,
  useBeats,
  useScene,
  useSerif,
  useSpring,
  useSub,
  Win,
  Wire,
};

// ------------------------------------------------------------------ timing & beat helpers
/** Scene beat durations array (frames). */
export const useDurs = (): number[] => useScene().beats.map((x) => x.duration);

/** Frames-since-beat shifted to `frac` (0..1) into beat `k`. */
export const at = (b: number[], d: number[], k: number, frac: number): number =>
  (b[k] ?? -9999) - Math.round((d[k] ?? 60) * frac);

/** Delay helper: frames elapsed `delay` frames AFTER trigger `f` (never `+ delay`!). */
export const after = (f: number, delay = 0): number => f - delay;

/** Clamped frames elapsed after `beatStart + delay`: `Math.max(0, frame - beatStart - delay)`. */
export const since = (frame: number, beatStart: number, delay = 0): number =>
  Math.max(0, frame - beatStart - delay);

/** Exact scene-local start frame of sub-chunk `si` inside beat `bi` (safe for `shakeAt`). */
export const subStart = (scene: Scene, bi: number, si = 0): number => {
  const b = scene.beats[bi];
  if (!b) return 0;
  const s = b.subs?.[Math.min(si, Math.max(0, (b.subs?.length ?? 1) - 1))];
  return s ? s.from : b.from;
};

/** Hook returning `{dx, dy}` micro screen-shake offset for impact frames in the current scene. */
export const useImpactShake = (hits: number[], amp = 10): {dx: number; dy: number} => {
  const frame = useCurrentFrame();
  return shakeAt(frame, hits, amp);
};

// ------------------------------------------------------------------ top bar & heads (y <= 55 & y >= 75)
/** Sleek top progress bar + 8 chapter pills strictly within y <= 55 (y 0..48). */
export const TopProgressBar16: React.FC<{
  dark?: boolean;
  accent?: string;
  chapter?: number; // 0..7 override; auto-detected from scene.id when omitted
}> = ({dark = false, accent = PAL.terracotta, chapter}) => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const {durationInFrames} = useVideoConfig();
  const globalP = clamp01((scene.from + frame) / Math.max(1, durationInFrames));
  const autoIdx = CHAPTERS16.findIndex((c) => c.id === scene.id);
  const curIdx = chapter ?? (autoIdx >= 0 ? autoIdx : 0);

  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 52, pointerEvents: 'none', zIndex: 20}}>
      {/* 4px hairline global timeline fill */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 4, background: dark ? 'rgba(255,255,255,0.10)' : 'rgba(27,27,27,0.08)'}}>
        <div style={{width: `${globalP * 100}%`, height: '100%', background: accent}} />
      </div>
      {/* Compact chapter strip y 12..46 */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 12,
          height: 34,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: 1.5,
              color: accent,
              background: dark ? 'rgba(255,255,255,0.08)' : 'rgba(27,27,27,0.06)',
              padding: '3px 10px',
              borderRadius: 6,
            }}
          >
            DGX SPARK × MINIMAX H3-IMAGE
          </span>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
          {CHAPTERS16.map((c, i) => {
            const active = i === curIdx;
            const past = i < curIdx;
            return (
              <div
                key={c.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: active ? '3px 12px 3px 6px' : '3px 9px',
                  borderRadius: 999,
                  background: active
                    ? accent
                    : dark
                      ? 'rgba(255,255,255,0.08)'
                      : past
                        ? 'rgba(255,255,255,0.82)'
                        : 'rgba(27,27,27,0.06)',
                  border: `1.5px solid ${active ? accent : dark ? 'rgba(255,255,255,0.18)' : 'rgba(27,27,27,0.12)'}`,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 13,
                    fontWeight: 800,
                    color: active ? '#fff' : dark ? 'rgba(255,255,255,0.72)' : past ? PAL.ink : PAL.sub,
                  }}
                >
                  {c.num}
                </span>
                {active && (
                  <span style={{fontFamily: FONT_ZH, fontSize: 14, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap'}}>
                    {c.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/** Grounded 16:9 scene headline block at y >= 76, x >= 80. Frame 0 is already visible & readable. */
export const SceneHead16: React.FC<{
  eyebrow: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  right?: React.ReactNode;
  dark?: boolean;
  accent?: string;
  size?: number;
  x?: number;
  y?: number;
  f?: number;
}> = ({
  eyebrow,
  title,
  sub,
  right,
  dark = false,
  accent = PAL.terracotta,
  size = 54,
  x = 88,
  y = 78,
  f,
}) => {
  const frame = useCurrentFrame();
  const t = clamp01((f ?? frame) / 10);
  const ty = (1 - EASE(t)) * 8;
  const ink = dark ? '#F5F2EA' : PAL.ink;
  const subCol = dark ? 'rgba(245,242,234,0.68)' : PAL.sub;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 1920 - x * 2, transform: `translateY(${ty}px)`}}>
      <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24}}>
        <div style={{minWidth: 0, flex: 1}}>
          <div style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, letterSpacing: 3, color: accent}}>
            {eyebrow}
          </div>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 4, flexWrap: 'nowrap', minWidth: 0}}>
            <span style={{fontFamily: FONT_ZH, fontSize: size, fontWeight: 900, color: ink, lineHeight: 1.15, whiteSpace: 'nowrap', flex: 'none'}}>
              {title}
            </span>
            {sub && (
              <span
                style={{
                  fontFamily: FONT_ZH,
                  fontSize: 23,
                  fontWeight: 600,
                  color: subCol,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  minWidth: 0,
                }}
              >
                {sub}
              </span>
            )}
          </div>
        </div>
        {right && <div style={{flex: 'none'}}>{right}</div>}
      </div>
      <div
        style={{
          marginTop: 10,
          height: 2,
          width: `${(0.35 + 0.65 * EASE(t)) * 100}%`,
          background: dark
            ? `linear-gradient(90deg, ${accent}, rgba(255,255,255,0.14) 65%, transparent)`
            : `linear-gradient(90deg, ${accent}, rgba(27,27,27,0.12) 65%, transparent)`,
        }}
      />
    </div>
  );
};

/** Safe bottom-of-stage caption/credit line cleanly inside y <= 915 (above y 946 subtitle band). */
export const SrcCaption16: React.FC<{
  children: React.ReactNode;
  dark?: boolean;
  color?: string;
  x?: number;
  y?: number;
  f?: number;
}> = ({children, dark = false, color, x = 88, y = 890, f = 999}) => (
  <Abs
    x={x}
    y={y}
    style={{
      ...rise(f, 8, 12),
      fontFamily: FONT_ZH,
      fontSize: 20,
      fontWeight: 700,
      color: color ?? (dark ? 'rgba(245,242,234,0.82)' : 'rgba(27,27,27,0.72)'),
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </Abs>
);

// ------------------------------------------------------------------ 6 continuous-drift 16:9 stages
const useDriftStyle = (zoom = 0.022, dx = 6, dy = -12, shake?: {dx: number; dy: number}, cy = 500) => {
  const frame = useCurrentFrame();
  const {duration} = useScene();
  const t = clamp01(frame / Math.max(1, duration));
  const s = 1 + zoom * t;
  const tx = dx * t + (shake?.dx ?? 0);
  const ty = dy * t + (shake?.dy ?? 0);
  return {
    transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(5)})`,
    transformOrigin: `960px ${cy}px`,
  };
};

type StageProps = {
  children: React.ReactNode;
  shake?: {dx: number; dy: number};
  zoom?: number;
  cy?: number;
  chapter?: number;
  showProgress?: boolean;
};

/** 1. ProdStage16: Cream editorial product-review stage with drifting dots + shimmer + camera drift. */
export const ProdStage16: React.FC<StageProps & {bg?: string; accent?: string}> = ({
  children,
  shake,
  zoom = 0.024,
  cy = 500,
  chapter,
  showProgress = true,
  bg = PAL.cream,
  accent = PAL.terracotta,
}) => {
  const frame = useCurrentFrame();
  const driftStyle = useDriftStyle(zoom, 8, -14, shake, cy);
  const sweep = ((frame * 2.2) % 2600) - 400;
  return (
    <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
      {/* Visible drifting dot matrix (0.65 px/frame) so light backgrounds never trip freezedetect */}
      <AbsoluteFill
        style={{
          backgroundImage: 'radial-gradient(rgba(27,27,27,0.10) 1.8px, transparent 2px)',
          backgroundSize: '34px 34px',
          backgroundPosition: `${frame * 0.65}px ${frame * 0.42}px`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: -200,
          bottom: -200,
          left: sweep,
          width: 460,
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)',
          transform: 'skewX(-16deg)',
          pointerEvents: 'none',
        }}
      />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 60% at 50% 42%, transparent 45%, rgba(210,196,174,0.34) 100%)'}} />
      <AbsoluteFill style={driftStyle}>{children}</AbsoluteFill>
      {showProgress && <TopProgressBar16 dark={false} accent={accent} chapter={chapter} />}
    </AbsoluteFill>
  );
};

/** 2. GalleryStage16: Dark exhibition wall with ceiling spotlight cone, golden dust particles + camera drift. */
export const GalleryStage16: React.FC<StageProps & {spotX?: number; spotY?: number}> = ({
  children,
  shake,
  zoom = 0.022,
  cy = 500,
  chapter,
  showProgress = true,
  spotX = 960,
  spotY = 480,
}) => {
  useSerif();
  const frame = useCurrentFrame();
  const driftStyle = useDriftStyle(zoom, 4, -10, shake, cy);
  const breathe = 0.88 + 0.12 * Math.sin(frame / 36);
  const r = rng(19);
  const dust = Array.from({length: 48}, () => ({
    x: 120 + r() * 1680,
    y: r() * 980,
    s: 1.5 + r() * 3.2,
    v: 0.25 + r() * 0.55,
    ph: r() * 6.28,
  }));
  return (
    <AbsoluteFill style={{background: PAL.galleryBg, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 58% 48% at ${(spotX / 1920) * 100}% ${(spotY / 1080) * 100}%, rgba(84,74,60,${0.85 * breathe}) 0%, rgba(22,20,18,0) 72%)`,
        }}
      />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
        <defs>
          <linearGradient id="galCone16" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFE9C2" stopOpacity={0.18 * breathe} />
            <stop offset="1" stopColor="#FFE9C2" stopOpacity={0} />
          </linearGradient>
        </defs>
        <path d={`M${spotX - 130} 0 L${spotX + 130} 0 L${spotX + 680} 980 L${spotX - 680} 980 Z`} fill="url(#galCone16)" />
        {dust.map((d, i) => {
          const y = ((d.y + frame * d.v * 1.4) % 940) + 40;
          const x = d.x + Math.sin(frame / 45 + d.ph) * 28;
          return <circle key={i} cx={x} cy={y} r={d.s} fill="#FFE9C2" opacity={0.22 + 0.25 * Math.sin(frame / 18 + d.ph)} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 920, height: 160, background: 'linear-gradient(#1F1B17, #0D0C0A)'}} />
      <AbsoluteFill style={driftStyle}>{children}</AbsoluteFill>
      {showProgress && <TopProgressBar16 dark accent={PAL.goldHi} chapter={chapter} />}
    </AbsoluteFill>
  );
};

/** 3. DarkroomStage16: Safelight-red film darkroom with flickering glow, swaying drying wire & grain. */
export const DarkroomStage16: React.FC<StageProps> = ({
  children,
  shake,
  zoom = 0.022,
  cy = 500,
  chapter,
  showProgress = true,
}) => {
  const frame = useCurrentFrame();
  const driftStyle = useDriftStyle(zoom, -5, -10, shake, cy);
  const flick = 0.84 + 0.09 * Math.sin(frame / 7) + 0.06 * Math.sin(frame / 2.4);
  const seed = frame % 16;
  return (
    <AbsoluteFill style={{background: PAL.darkroomBg, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 82% 14%, rgba(220,46,28,${0.42 * flick}) 0%, rgba(13,8,7,0) 56%)`}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 75% 55% at 45% 55%, rgba(84,22,15,${0.38 * flick}) 0%, rgba(13,8,7,0) 74%)`}} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
        <path
          d={`M-20 ${64 + Math.sin(frame / 50) * 3} Q960 ${96 + Math.sin(frame / 50) * 5} 1940 ${64 + Math.sin(frame / 50) * 3}`}
          stroke="#4A2B24"
          strokeWidth={3}
          fill="none"
        />
        <filter id={`drGrain16_${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={seed} />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 0.78  0 0 0 0 0.68  0 0 0 0.08 0" />
        </filter>
        <rect width={1920} height={1080} filter={`url(#drGrain16_${seed})`} />
      </svg>
      <AbsoluteFill style={driftStyle}>{children}</AbsoluteFill>
      {showProgress && <TopProgressBar16 dark accent={PAL.safeRed} chapter={chapter} />}
    </AbsoluteFill>
  );
};

/** 4. ComicStage16: Vibrant comic-pop halftone stage with counter-drifting dot layers & slow rays. */
export const ComicStage16: React.FC<StageProps & {bg?: string; accent?: string; darkBar?: boolean}> = ({
  children,
  shake,
  zoom = 0.02,
  cy = 500,
  chapter,
  showProgress = true,
  bg = PAL.comicCyan,
  accent = PAL.comicRed,
  darkBar = false,
}) => {
  const frame = useCurrentFrame();
  const driftStyle = useDriftStyle(zoom, 6, -10, shake, cy);
  const rot = frame * 0.08;
  return (
    <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
      {/* subtle rotating comic sunbeams */}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: 0.14, pointerEvents: 'none'}}>
        <g transform={`rotate(${rot} 960 520)`}>
          {Array.from({length: 24}, (_, i) => {
            const a1 = (i / 24) * Math.PI * 2;
            const a2 = a1 + Math.PI / 24;
            return (
              <path
                key={i}
                d={`M960 520 L${960 + Math.cos(a1) * 2400} ${520 + Math.sin(a1) * 2400} L${960 + Math.cos(a2) * 2400} ${520 + Math.sin(a2) * 2400}Z`}
                fill="#FFFFFF"
              />
            );
          })}
        </g>
      </svg>
      {/* dual counter-drifting halftone layers */}
      <AbsoluteFill
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.42) 4.5px, transparent 5px)',
          backgroundSize: '26px 26px',
          backgroundPosition: `${frame * 0.7}px ${frame * 0.4}px`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: 'radial-gradient(rgba(20,24,38,0.12) 3.5px, transparent 4px)',
          backgroundSize: '38px 38px',
          backgroundPosition: `${-frame * 0.5}px ${frame * 0.25}px`,
          maskImage: 'radial-gradient(ellipse at 50% 50%, transparent 28%, black 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, transparent 28%, black 100%)',
        }}
      />
      <AbsoluteFill style={driftStyle}>{children}</AbsoluteFill>
      {showProgress && <TopProgressBar16 dark={darkBar} accent={accent} chapter={chapter} />}
    </AbsoluteFill>
  );
};

/** 5. DataStage16: High-contrast data journalism stage with drifting dual grid + light sweep + camera drift. */
export const DataStage16: React.FC<StageProps & {accent?: string}> = ({
  children,
  shake,
  zoom = 0.022,
  cy = 500,
  chapter,
  showProgress = true,
  accent = PAL.purple,
}) => {
  const frame = useCurrentFrame();
  const driftStyle = useDriftStyle(zoom, 8, -14, shake, cy);
  const off = (frame * 0.75) % 48;
  const sweep = ((frame * 2.4) % 2600) - 400;
  return (
    <AbsoluteFill style={{background: PAL.dataBg, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(109,63,224,0.11) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(109,63,224,0.11) 1.5px, transparent 1.5px)',
          backgroundSize: '48px 48px',
          backgroundPosition: `${off * 0.7}px ${off}px`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: -200,
          bottom: -200,
          left: sweep,
          width: 420,
          background: 'linear-gradient(90deg, transparent, rgba(109,63,224,0.06), transparent)',
          transform: 'skewX(-15deg)',
          pointerEvents: 'none',
        }}
      />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 65% at 50% 45%, rgba(255,255,255,0.55) 20%, rgba(237,230,252,0.34) 100%)'}} />
      <AbsoluteFill style={driftStyle}>{children}</AbsoluteFill>
      {showProgress && <TopProgressBar16 dark={false} accent={accent} chapter={chapter} />}
    </AbsoluteFill>
  );
};

/** 6. ConsoleStage16: Dark telemetry / ops console with drifting grid, light sweep, scrolling gutter & IDE bar in y<=44. */
export const ConsoleStage16: React.FC<StageProps & {file?: string; status?: string; gutter?: boolean}> = ({
  children,
  shake,
  zoom = 0.02,
  cy = 500,
  chapter,
  showProgress = true,
  file = 'spark_eval.ts',
  status = 'DGX-SPARK · FP8 ONLINE',
  gutter = true,
}) => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const g = scene.from + frame;
  const driftStyle = useDriftStyle(zoom, 4, -10, shake, cy);
  const grid = g * 0.55;
  const sweep = ((g * 2.1) % 2600) - 500;
  const pad2 = (n: number) => String(Math.floor(n)).padStart(2, '0');
  const secs = g / 30;
  return (
    <AbsoluteFill style={{background: CON.bg, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(120,140,190,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(120,140,190,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          backgroundPosition: `${grid}px ${grid * 0.6}px`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: -200,
          bottom: -200,
          left: sweep,
          width: 480,
          background: 'linear-gradient(90deg, transparent, rgba(91,124,255,0.08), transparent)',
          transform: 'skewX(-14deg)',
          pointerEvents: 'none',
        }}
      />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 1400px 860px at 50% 48%, transparent 52%, rgba(0,0,0,0.58))'}} />
      {gutter && (
        <div style={{position: 'absolute', left: 0, top: 52, bottom: 0, width: 58, borderRight: '1px solid rgba(42,52,71,0.55)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', top: 18 - ((g * 0.6) % 36), left: 0, right: 10, textAlign: 'right'}}>
            {Array.from({length: 32}, (_, i) => (
              <div key={i} style={{fontFamily: FONT_MONO, fontSize: 14, lineHeight: '36px', color: 'rgba(93,104,128,0.5)'}}>
                {Math.floor((g * 0.6) / 36) + i + 1}
              </div>
            ))}
          </div>
        </div>
      )}
      <AbsoluteFill style={driftStyle}>{children}</AbsoluteFill>
      {/* Keep top IDE status inside y <= 52 so top progress bar & content never collide */}
      {showProgress ? (
        <TopProgressBar16 dark accent={CON.cyan} chapter={chapter} />
      ) : (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            height: 44,
            background: '#0E121A',
            borderBottom: `1px solid ${CON.line}`,
            display: 'flex',
            alignItems: 'center',
            padding: '0 24px',
            justifyContent: 'space-between',
          }}
        >
          <Mono size={16} color={CON.ink}>
            {file}
          </Mono>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <span style={{display: 'inline-flex', alignItems: 'center', gap: 8}}>
              <span style={{width: 8, height: 8, borderRadius: 4, background: CON.green, opacity: 0.55 + 0.45 * Math.sin(g / 9)}} />
              <Mono size={15} color={CON.dim}>
                {status}
              </Mono>
            </span>
            <Mono size={15} color={CON.faint}>
              {pad2(secs / 60)}:{pad2(secs % 60)}
            </Mono>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ MediaFrame16 (aspect-preserving photo frame)
export type MediaFrame16Props = {
  x: number;
  y: number;
  w: number;
  h: number;
  src: string;
  f?: number;
  delay?: number;
  variant?: 'gallery' | 'darkroom' | 'prod' | 'comic' | 'console';
  state?: 'wait' | 'lit' | 'done';
  title?: string;
  badge?: string;
  badgeColor?: string;
  caption?: string;
  dev?: number; // 0..1 darkroom developing curve
  rot?: number;
  bg?: string;
  kenBurns?: boolean;
};

/** Aspect-preserving image frame (objectFit: 'contain' — NEVER stretches portraits!). */
export const MediaFrame16: React.FC<MediaFrame16Props> = ({
  x,
  y,
  w,
  h,
  src,
  f = 30,
  delay = 0,
  variant = 'gallery',
  state = 'lit',
  title,
  badge,
  badgeColor,
  caption,
  dev = 1,
  rot = 0,
  bg,
  kenBurns = true,
}) => {
  const frame = useCurrentFrame();
  const lf = f - delay;
  const p = prog(lf, 14);
  if (state === 'wait') {
    return (
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: w,
          height: h,
          borderRadius: variant === 'comic' ? 14 : 10,
          border: `3px dashed ${variant === 'prod' ? 'rgba(27,27,27,0.22)' : 'rgba(255,255,255,0.2)'}`,
          background: variant === 'prod' ? 'rgba(27,27,27,0.04)' : 'rgba(255,255,255,0.04)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: rot ? `rotate(${rot}deg)` : undefined,
        }}
      >
        <Mono size={22} color={variant === 'prod' ? PAL.sub : 'rgba(255,255,255,0.35)'}>
          {title ?? 'WAITING...'}
        </Mono>
      </div>
    );
  }

  const headH = title ? 44 : 0;
  const footH = caption ? 42 : 0;
  const pad = variant === 'gallery' ? 12 : variant === 'comic' ? 10 : 10;
  const boxBg =
    bg ??
    (variant === 'gallery'
      ? '#0E0D0B'
      : variant === 'darkroom'
        ? '#1A1110'
        : variant === 'comic'
          ? CP.panel
          : variant === 'console'
            ? CON.panel
            : PAL.card);
  const border =
    variant === 'gallery'
      ? `3px solid ${state === 'lit' ? PAL.goldHi : PAL.gold}`
      : variant === 'darkroom'
        ? `3px solid ${state === 'lit' ? PAL.safeRed : '#4A2B24'}`
        : variant === 'comic'
          ? `${INK}px solid ${CP.ink}`
          : variant === 'console'
            ? `2px solid ${state === 'lit' ? CON.cyan : CON.line}`
            : `2.5px solid ${state === 'lit' ? PAL.terracotta : PAL.line}`;
  const shadow =
    variant === 'comic'
      ? `9px 9px 0 ${CP.ink}`
      : variant === 'prod'
        ? '0 14px 36px rgba(30,24,16,0.12)'
        : '0 24px 56px rgba(0,0,0,0.62)';
  const d = clamp01(dev);
  const kb = kenBurns ? 1 + 0.03 * clamp01(Math.max(0, lf) / 240) * Math.sin(frame / 180 + x * 0.01) * 0.5 + 0.02 * clamp01(Math.max(0, lf) / 180) : 1;
  const bCol = badgeColor ?? (variant === 'gallery' ? PAL.goldHi : variant === 'comic' ? CP.red : PAL.terracotta);
  const txtInk = variant === 'prod' || variant === 'comic' ? PAL.ink : '#F5F2EA';

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        background: boxBg,
        border,
        borderRadius: variant === 'gallery' ? 4 : 14,
        boxShadow: shadow,
        overflow: 'hidden',
        opacity: p * (state === 'done' ? 0.65 : 1),
        transform: `translateY(${(1 - p) * 18}px) rotate(${rot}deg) scale(${0.96 + 0.04 * p})`,
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
      }}
    >
      {title && (
        <div
          style={{
            height: headH,
            flex: 'none',
            padding: '0 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: `1px solid ${variant === 'prod' ? PAL.line : 'rgba(255,255,255,0.10)'}`,
          }}
        >
          <span style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 800, color: txtInk, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
            {title}
          </span>
          {badge && (
            <span
              style={{
                background: bCol,
                color: variant === 'gallery' ? '#161412' : '#fff',
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 800,
                padding: '2px 10px',
                borderRadius: 6,
                whiteSpace: 'nowrap',
              }}
            >
              {badge}
            </span>
          )}
        </div>
      )}
      <div
        style={{
          flex: 1,
          position: 'relative',
          overflow: 'hidden',
          margin: pad,
          borderRadius: 8,
          background: variant === 'prod' ? '#EFECE5' : '#09090B',
          filter: d < 1 ? `brightness(${0.28 + 0.72 * d}) sepia(${(1 - d) * 0.85}) saturate(${0.35 + 0.65 * d})` : undefined,
        }}
      >
        <Img
          src={src}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            transform: `scale(${kb})`,
          }}
        />
        {!title && badge && (
          <div
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              background: bCol,
              color: variant === 'gallery' ? '#161412' : '#fff',
              fontFamily: FONT_ZH,
              fontSize: 19,
              fontWeight: 900,
              padding: '4px 12px',
              borderRadius: 8,
              border: variant === 'comic' ? `3px solid ${CP.ink}` : undefined,
              boxShadow: '0 4px 12px rgba(0,0,0,0.35)',
            }}
          >
            {badge}
          </div>
        )}
      </div>
      {caption && (
        <div
          style={{
            height: footH,
            flex: 'none',
            padding: '0 16px',
            display: 'flex',
            alignItems: 'center',
            fontFamily: FONT_ZH,
            fontSize: 20,
            fontWeight: 600,
            color: variant === 'prod' ? PAL.sub : 'rgba(245,242,234,0.78)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {caption}
        </div>
      )}
    </div>
  );
};

// ------------------------------------------------------------------ 1. SplitWipe
export type SplitWipeProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  leftSrc: string;
  rightSrc?: string;
  p: number; // 0..1 wipe divider position
  leftLabel?: string;
  rightLabel?: string;
  leftBadgeColor?: string;
  rightBadgeColor?: string;
  accent?: string;
  fit?: 'contain' | 'cover';
  bg?: string;
  mode?: 'overlay' | 'side-by-side';
  caption?: string;
};

/**
 * Animated vertical laser wipe comparing 2 images (overlay mode) or scanning across a side-by-side comparison grid.
 * Preserves aspect ratios cleanly inside the framed box.
 */
export const SplitWipe: React.FC<SplitWipeProps> = ({
  x,
  y,
  w,
  h,
  leftSrc,
  rightSrc,
  p,
  leftLabel = 'BEFORE',
  rightLabel = 'AFTER',
  leftBadgeColor = '#2C3243',
  rightBadgeColor = PAL.terracotta,
  accent = '#FF5A3C',
  fit = 'contain',
  bg = '#11100E',
  mode = 'overlay',
  caption,
}) => {
  const k = clamp01(p);
  const footH = caption ? 46 : 0;
  const innerH = h - footH;
  const splitX = k * w;
  const isSide = mode === 'side-by-side' || !rightSrc;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        background: bg,
        borderRadius: 16,
        border: '3px solid rgba(255,255,255,0.16)',
        boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      <div style={{position: 'relative', width: w, height: innerH, overflow: 'hidden', background: '#0B0B0D'}}>
        {/* Base layer (leftSrc) */}
        <Img
          src={leftSrc}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: fit,
          }}
        />
        {/* Overlay wipe layer: either rightSrc clipped at splitX, or subtle reveal curtain for side-by-side image */}
        {!isSide && rightSrc ? (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              clipPath: `inset(0 0 0 ${splitX}px)`,
            }}
          >
            <Img
              src={rightSrc}
              style={{
                width: '100%',
                height: '100%',
                objectFit: fit,
              }}
            />
          </div>
        ) : (
          <div
            style={{
              position: 'absolute',
              left: splitX,
              top: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(13,8,7,0.45)',
              backdropFilter: 'grayscale(45%)',
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Corner labels */}
        {leftLabel && (
          <div
            style={{
              position: 'absolute',
              left: 16,
              top: 14,
              background: leftBadgeColor,
              color: '#fff',
              padding: '5px 16px',
              borderRadius: 8,
              border: '2px solid rgba(255,255,255,0.28)',
              fontFamily: FONT_ZH,
              fontSize: 22,
              fontWeight: 900,
              boxShadow: '0 6px 16px rgba(0,0,0,0.45)',
            }}
          >
            {leftLabel}
          </div>
        )}
        {rightLabel && (
          <div
            style={{
              position: 'absolute',
              right: 16,
              top: 14,
              background: rightBadgeColor,
              color: '#fff',
              padding: '5px 16px',
              borderRadius: 8,
              border: '2px solid rgba(255,255,255,0.28)',
              fontFamily: FONT_ZH,
              fontSize: 22,
              fontWeight: 900,
              boxShadow: '0 6px 16px rgba(0,0,0,0.45)',
            }}
          >
            {rightLabel}
          </div>
        )}

        {/* Vertical laser divider line + floating handle (hidden cleanly at edges 0/1) */}
        {k > 0.015 && k < 0.985 && (
          <div
            style={{
              opacity: Math.min(clamp01((k - 0.015) / 0.03), clamp01((0.985 - k) / 0.03)),
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: splitX - 2,
                top: 0,
                bottom: 0,
                width: 4,
                background: `linear-gradient(180deg, ${accent}, #FFFFFF, ${accent})`,
                boxShadow: `0 0 18px ${accent}, 0 0 36px ${accent}`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: splitX - 24,
                top: innerH / 2 - 24,
                width: 48,
                height: 48,
                borderRadius: 24,
                background: '#161412',
                border: `3.5px solid ${accent}`,
                boxShadow: `0 0 20px ${accent}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 900,
                color: '#fff',
              }}
            >
              ◄►
            </div>
          </div>
        )}
      </div>
      {caption && (
        <div
          style={{
            height: footH,
            padding: '0 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#181615',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            fontFamily: FONT_ZH,
            fontSize: 21,
            fontWeight: 700,
            color: '#F2EDE2',
          }}
        >
          <span>{caption}</span>
          <Mono size={18} color={accent}>
            WIPE {Math.round(k * 100)}%
          </Mono>
        </div>
      )}
    </div>
  );
};

// ------------------------------------------------------------------ 2. LoupeZoom
export type LoupeZoomProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  src: string;
  focusX: number; // 0..1 inside image
  focusY: number; // 0..1 inside image
  zoom?: number;
  p?: number; // 0..1 reveal progress
  lensX?: number; // local X inside (w, h) of lens center (defaults smartly to top-right/opposite of focusX)
  lensY?: number; // local Y inside (w, h) of lens center
  lensSize?: number; // diameter px
  imgW?: number; // natural image width for exact contain layout
  imgH?: number; // natural image height for exact contain layout
  label?: string;
  accent?: string;
  bg?: string;
};

/** Gliding magnifying lens over high-res image with crisp zoomed viewport + target crosshair. */
export const LoupeZoom: React.FC<LoupeZoomProps> = ({
  x,
  y,
  w,
  h,
  src,
  focusX,
  focusY,
  zoom = 2.8,
  p = 1,
  lensX,
  lensY,
  lensSize = 230,
  imgW,
  imgH,
  label,
  accent = PAL.goldHi,
  bg = '#0E0D0B',
}) => {
  const k = clamp01(p);
  const pad = 12;
  const boxW = w - pad * 2;
  const boxH = h - pad * 2;

  // Compute exact letterboxed draw rect when natural dims are provided (otherwise full inner box)
  let drawW = boxW;
  let drawH = boxH;
  if (imgW && imgH && imgW > 0 && imgH > 0) {
    const s = Math.min(boxW / imgW, boxH / imgH);
    drawW = imgW * s;
    drawH = imgH * s;
  }
  const drawX = (boxW - drawW) / 2;
  const drawY = (boxH - drawH) / 2;

  const fx = clamp01(focusX);
  const fy = clamp01(focusY);
  const tx = drawX + fx * drawW;
  const ty = drawY + fy * drawH;

  const r = lensSize / 2;
  const defaultLx = fx > 0.52 ? Math.max(r + 18, boxW * 0.23) : Math.min(boxW - r - 18, boxW * 0.77);
  const defaultLy = fy > 0.52 ? Math.max(r + 18, boxH * 0.27) : Math.min(boxH - r - 18, boxH * 0.72);
  const lx = lensX ?? defaultLx;
  const ly = lensY ?? defaultLy;

  const zoomW = drawW * zoom;
  const zoomH = drawH * zoom;
  const zoomLeft = r - fx * zoomW;
  const zoomTop = r - fy * zoomH;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        background: bg,
        borderRadius: 14,
        border: `3px solid ${accent}`,
        boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      <div style={{position: 'absolute', left: pad, top: pad, width: boxW, height: boxH}}>
        <Img
          src={src}
          style={{
            position: 'absolute',
            left: drawX,
            top: drawY,
            width: drawW,
            height: drawH,
            objectFit: 'contain',
          }}
        />

        {/* Target reticle & leader line */}
        {k > 0.02 && (
          <svg width={boxW} height={boxH} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none', opacity: k}}>
            <line x1={tx} y1={ty} x2={lx} y2={ly} stroke={accent} strokeWidth={3} strokeDasharray="8 6" />
            <circle cx={tx} cy={ty} r={24} fill="none" stroke={accent} strokeWidth={3} />
            <line x1={tx - 34} y1={ty} x2={tx + 34} y2={ty} stroke={accent} strokeWidth={2} />
            <line x1={tx} y1={ty - 34} x2={tx} y2={ty + 34} stroke={accent} strokeWidth={2} />
            <circle cx={tx} cy={ty} r={4} fill={accent} />
          </svg>
        )}

        {/* Magnified circular viewport */}
        {k > 0.02 && (
          <div
            style={{
              position: 'absolute',
              left: lx - r,
              top: ly - r,
              width: lensSize,
              height: lensSize,
              borderRadius: '50%',
              overflow: 'hidden',
              border: `5px solid ${accent}`,
              boxShadow: `0 16px 40px rgba(0,0,0,0.75), 0 0 24px ${accent}55`,
              background: '#09090B',
              transform: `scale(${0.4 + 0.6 * EASE(k)})`,
              opacity: k,
            }}
          >
            <Img
              src={src}
              style={{
                position: 'absolute',
                left: zoomLeft,
                top: zoomTop,
                width: zoomW,
                height: zoomH,
                maxWidth: 'none',
                maxHeight: 'none',
                objectFit: 'contain',
              }}
            />
            {/* Crosshair inside lens */}
            <div style={{position: 'absolute', left: r - 1, top: 0, width: 2, height: lensSize, background: `${accent}55`}} />
            <div style={{position: 'absolute', left: 0, top: r - 1, width: lensSize, height: 2, background: `${accent}55`}} />
            {/* Magnification pill */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 10,
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <span
                style={{
                  background: 'rgba(12,11,10,0.88)',
                  border: `1.5px solid ${accent}`,
                  color: accent,
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 800,
                  padding: '2px 10px',
                  borderRadius: 999,
                }}
              >
                {label ?? `${zoom.toFixed(1)}× ZOOM`}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ 3. PromptTyper
export type PromptTyperProps = {
  x: number;
  y: number;
  w: number;
  h?: number;
  f: number; // frames since prompt begins typing (< 0 hidden)
  prompt: string;
  title?: string;
  lang?: string;
  tags?: (string | {label: string; color?: string})[];
  cps?: number;
  tone?: 'dark' | 'light' | 'comic';
  accent?: string;
  fontSize?: number;
};

/** Typing terminal/prompt card highlighting `<Picture N>` tokens and tag pills. */
export const PromptTyper: React.FC<PromptTyperProps> = ({
  x,
  y,
  w,
  h,
  f,
  prompt,
  title = 'PROMPT · 原文提示词',
  lang = 'CN',
  tags = [],
  cps = 48,
  tone = 'dark',
  accent,
  fontSize = 26,
}) => {
  const frame = useCurrentFrame();
  if (f < 0) return null;
  const p = prog(f, 12);
  const acc = accent ?? (tone === 'comic' ? CP.red : tone === 'light' ? PAL.terracotta : CON.cyan);
  const bg = tone === 'light' ? PAL.card : tone === 'comic' ? CP.panel : '#131823';
  const barBg = tone === 'light' ? '#ECE7DD' : tone === 'comic' ? CP.yellow : '#1B2333';
  const ink = tone === 'dark' ? '#EFF3FA' : PAL.ink;
  const border = tone === 'comic' ? `${INK}px solid ${CP.ink}` : `2px solid ${tone === 'light' ? PAL.line : CON.line}`;
  const shadow = tone === 'comic' ? `8px 8px 0 ${CP.ink}` : '0 16px 40px rgba(0,0,0,0.32)';

  const n = typed(f, prompt, cps, 30, 4);
  const shown = prompt.slice(0, n);
  const typing = n < prompt.length;

  // Highlight <Picture 1> / <图1> / [tag] inline as pills
  const parts = shown.split(/(<[^>\n]+>)/g);

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        background: bg,
        border,
        borderRadius: 14,
        boxShadow: shadow,
        overflow: 'hidden',
        opacity: p,
        transform: `translateY(${(1 - p) * 16}px)`,
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          height: 44,
          flex: 'none',
          background: barBg,
          padding: '0 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: tone === 'comic' ? `3px solid ${CP.ink}` : `1px solid ${tone === 'light' ? PAL.line : CON.line}`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
          <span
            style={{
              background: acc,
              color: tone === 'dark' ? '#0B0E14' : '#fff',
              fontFamily: FONT_MONO,
              fontSize: 15,
              fontWeight: 800,
              padding: '2px 10px',
              borderRadius: 6,
            }}
          >
            {lang}
          </span>
          <span style={{fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: tone === 'dark' ? CON.dim : PAL.ink}}>
            {title}
          </span>
        </div>
        <div style={{display: 'flex', gap: 6}}>
          {tags.map((tg, i) => {
            const obj = typeof tg === 'string' ? {label: tg, color: acc} : tg;
            return (
              <span
                key={i}
                style={{
                  background: tone === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(27,27,27,0.08)',
                  border: `1.5px solid ${obj.color ?? acc}`,
                  color: tone === 'dark' ? '#fff' : PAL.ink,
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  padding: '2px 9px',
                  borderRadius: 999,
                  whiteSpace: 'nowrap',
                }}
              >
                {obj.label}
              </span>
            );
          })}
        </div>
      </div>

      <div style={{flex: 1, padding: '18px 22px', fontFamily: FONT_ZH, fontSize, fontWeight: 600, color: ink, lineHeight: 1.5, overflow: 'hidden'}}>
        {parts.map((seg, i) =>
          /^<[^>\n]+>$/.test(seg) ? (
            <span
              key={i}
              style={{
                display: 'inline-block',
                background: acc,
                color: tone === 'dark' ? '#0B0E14' : '#fff',
                fontFamily: FONT_MONO,
                fontWeight: 800,
                fontSize: Math.max(20, fontSize - 3),
                padding: '0 8px',
                margin: '0 3px',
                borderRadius: 6,
              }}
            >
              {seg}
            </span>
          ) : (
            <span key={i}>{seg}</span>
          ),
        )}
        <span
          style={{
            display: 'inline-block',
            width: 11,
            height: fontSize * 0.95,
            background: acc,
            verticalAlign: 'middle',
            marginLeft: 4,
            opacity: typing || Math.floor(frame / 14) % 2 === 0 ? 0.95 : 0,
          }}
        />
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ 4. StampSlam
export type StampSlamProps = {
  x: number; // center X
  y: number; // center Y
  f: number; // frames since impact (< 0 hidden)
  text?: string;
  children?: React.ReactNode;
  tone?: 'red' | 'gold' | 'green' | 'blue' | 'ink' | 'warn';
  rot?: number;
  size?: number;
  sparks?: boolean;
  solid?: boolean;
};

const STAMP_TONES = {
  red: {bg: '#E8412F', fg: '#FFFFFF', border: '#2C3243', ring: '#FF6B5B'},
  warn: {bg: '#FFD23F', fg: '#2C3243', border: '#2C3243', ring: '#FFD23F'},
  gold: {bg: '#E9C987', fg: '#161412', border: '#161412', ring: '#FFE9C2'},
  green: {bg: '#1E9E5B', fg: '#FFFFFF', border: '#143824', ring: '#3DDC97'},
  blue: {bg: '#2F6FEB', fg: '#FFFFFF', border: '#13294B', ring: '#6AA8FF'},
  ink: {bg: '#1B1B1B', fg: '#FFFFFF', border: '#FFFFFF', ring: '#E2603F'},
} as const;

/** Kinetic impact stamp centered at (x, y) with shock ring and comic spark burst. */
export const StampSlam: React.FC<StampSlamProps> = ({
  x,
  y,
  f,
  text,
  children,
  tone = 'red',
  rot = -9,
  size = 44,
  sparks = true,
  solid = true,
}) => {
  const {fps} = useVideoConfig();
  if (f < 0) return null;
  const s = spring({frame: f, fps, config: {damping: 11, stiffness: 280, mass: 0.55}});
  const scale = 2.1 - 1.1 * s;
  const t = STAMP_TONES[tone];
  const ringP = prog(f, 18);
  const r = rng(Math.round(x + y));

  return (
    <div style={{position: 'absolute', left: x, top: y, pointerEvents: 'none', zIndex: 15}}>
      {/* Shock ring & radial sparks */}
      {sparks && f < 28 && (
        <svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <circle
            cx={0}
            cy={0}
            r={30 + ringP * 140}
            fill="none"
            stroke={t.ring}
            strokeWidth={Math.max(1, 9 * (1 - ringP))}
            opacity={1 - ringP}
          />
          {Array.from({length: 10}, (_, i) => {
            const ang = (i / 10) * Math.PI * 2 + r() * 0.4;
            const d0 = 36 + ringP * 75;
            const len = 18 + (1 - ringP) * 26;
            return (
              <line
                key={i}
                x1={Math.cos(ang) * d0}
                y1={Math.sin(ang) * d0}
                x2={Math.cos(ang) * (d0 + len)}
                y2={Math.sin(ang) * (d0 + len)}
                stroke={t.ring}
                strokeWidth={5}
                strokeLinecap="round"
                opacity={clamp01((1 - ringP) * 1.4)}
              />
            );
          })}
        </svg>
      )}
      <div
        style={{
          transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${scale})`,
          opacity: clamp01(s * 3),
          background: solid ? t.bg : 'rgba(255,255,255,0.92)',
          color: solid ? t.fg : t.bg,
          border: `5px solid ${solid ? t.border : t.bg}`,
          boxShadow: solid ? `6px 6px 0 ${t.border}` : `0 8px 22px rgba(0,0,0,0.35)`,
          borderRadius: 10,
          padding: '6px 24px',
          fontFamily: FONT_ZH,
          fontWeight: 900,
          fontSize: size,
          whiteSpace: 'nowrap',
          lineHeight: 1.15,
        }}
      >
        {text ?? children}
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ 5. SparkTimer
export type SparkTimerItem = {
  label: string;
  sub?: string;
  value: number;
  unit?: string;
  color?: string;
  tag?: string;
  highlight?: boolean;
};

export type SparkTimerProps = {
  x: number;
  y: number;
  w: number;
  f: number; // frames since race begins
  items: SparkTimerItem[];
  maxValue?: number;
  raceFrames?: number;
  dark?: boolean;
  title?: string;
  barH?: number;
};

/** Comedic latency racer bar: shorter tasks finish early with flags while slow runs keep chugging! */
export const SparkTimer: React.FC<SparkTimerProps> = ({
  x,
  y,
  w,
  f,
  items,
  maxValue,
  raceFrames = 95,
  dark = false,
  title,
  barH = 44,
}) => {
  const frame = useCurrentFrame();
  if (f < 0) return null;
  const maxV = maxValue ?? Math.max(1, ...items.map((it) => it.value));
  const pCard = prog(f, 14);
  const ink = dark ? '#F5F2EA' : PAL.ink;
  const subCol = dark ? 'rgba(245,242,234,0.66)' : PAL.sub;
  const trackBg = dark ? 'rgba(255,255,255,0.10)' : '#ECE7DD';
  const labelW = 290;
  const valW = 190;
  const trackW = Math.max(240, w - labelW - valW - 36);

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        opacity: pCard,
        transform: `translateY(${(1 - pCard) * 16}px)`,
      }}
    >
      {title && (
        <div style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, color: subCol, letterSpacing: 2, marginBottom: 14}}>
          {title}
        </div>
      )}
      <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
        {items.map((it, idx) => {
          const itemFrames = Math.max(12, Math.round((it.value / maxV) * raceFrames));
          const progress = clamp01(f / itemFrames);
          const done = progress >= 1;
          const barW = (it.value / maxV) * trackW * EASE(progress);
          const curVal = it.value * EASE(progress);
          const col = it.color ?? (it.highlight ? PAL.terracotta : PAL.purple);
          const jitter = !done && f > 4 ? Math.sin(frame * 0.9 + idx * 2) * 2 : 0;

          return (
            <div key={idx} style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <div style={{width: labelW, flex: 'none'}}>
                <div style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 900, color: ink, lineHeight: 1.2}}>
                  {it.label}
                </div>
                {it.sub && (
                  <div style={{fontFamily: FONT_MONO, fontSize: 18, fontWeight: 600, color: subCol, marginTop: 2}}>
                    {it.sub}
                  </div>
                )}
              </div>

              <div
                style={{
                  position: 'relative',
                  width: trackW,
                  height: barH,
                  borderRadius: 12,
                  background: trackBg,
                  overflow: 'hidden',
                  border: it.highlight ? `2px solid ${col}66` : '1px solid rgba(0,0,0,0.06)',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: Math.max(8, barW),
                    background: `linear-gradient(90deg, ${col}CC, ${col})`,
                    borderRadius: 10,
                    boxShadow: !done ? `0 0 18px ${col}88` : undefined,
                  }}
                />
                {/* Leading spark indicator */}
                {!done && f > 2 && (
                  <div
                    style={{
                      position: 'absolute',
                      left: Math.max(4, barW - 10),
                      top: barH / 2 - 8 + jitter,
                      width: 16,
                      height: 16,
                      borderRadius: 8,
                      background: '#FFFFFF',
                      boxShadow: `0 0 14px ${col}`,
                    }}
                  />
                )}
                {/* Inside-track status tag */}
                {it.tag && done && (
                  <div
                    style={{
                      position: 'absolute',
                      left: Math.min(trackW - 140, Math.max(12, barW - 126)),
                      top: (barH - 28) / 2,
                      background: 'rgba(27,27,27,0.82)',
                      color: '#fff',
                      fontFamily: FONT_ZH,
                      fontSize: 17,
                      fontWeight: 800,
                      padding: '2px 10px',
                      borderRadius: 6,
                      opacity: prog(f - itemFrames, 10),
                    }}
                  >
                    {it.tag}
                  </div>
                )}
              </div>

              <div style={{width: valW, flex: 'none', display: 'flex', alignItems: 'baseline', gap: 6}}>
                <span
                  style={{
                    fontFamily: FONT_NUM,
                    fontSize: 38,
                    fontWeight: 900,
                    color: done ? col : ink,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {curVal.toFixed(it.value < 20 ? 1 : 0)}
                </span>
                <span style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 700, color: subCol}}>
                  {it.unit ?? 's'}
                </span>
                <span style={{fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, color: done ? PAL.green : col, marginLeft: 4}}>
                  {done ? '✓' : '…'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ 6. GreaseCircle
export type GreaseCircleProps = {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  p?: number; // 0..1 draw progress
  f?: number; // frames since start (alternative to p)
  dur?: number; // default 16 frames
  color?: string;
  width?: number;
  rot?: number;
  label?: string;
  labelPos?: 'top' | 'bottom' | 'left' | 'right';
  labelBg?: string;
};

/** Hand-drawn red grease-pencil ellipse + optional callout tag in 1920×1080 space. */
export const GreaseCircle: React.FC<GreaseCircleProps> = ({
  cx,
  cy,
  rx,
  ry,
  p,
  f,
  dur = 16,
  color = '#FF3B30',
  width = 7,
  rot = -6,
  label,
  labelPos = 'top',
  labelBg = '#161412',
}) => {
  const progress = p !== undefined ? clamp01(p) : f !== undefined ? prog(f, dur) : 1;
  if (progress <= 0) return null;
  const k = EASE(progress);
  const len = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2) * 1.1;

  const lx = labelPos === 'left' ? cx - rx - 18 : labelPos === 'right' ? cx + rx + 18 : cx;
  const ly = labelPos === 'top' ? cy - ry - 26 : labelPos === 'bottom' ? cy + ry + 26 : cy;
  const tx =
    labelPos === 'left'
      ? 'translate(-100%, -50%)'
      : labelPos === 'right'
        ? 'translate(0%, -50%)'
        : 'translate(-50%, -50%)';

  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible', zIndex: 14}}>
        <ellipse
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          fill="none"
          stroke={color}
          strokeWidth={width}
          strokeLinecap="round"
          strokeDasharray={len}
          strokeDashoffset={len * (1 - k)}
          transform={`rotate(${rot} ${cx} ${cy})`}
          style={{filter: `drop-shadow(0 0 8px ${color}88)`}}
        />
        <ellipse
          cx={cx + 3}
          cy={cy - 2}
          rx={rx * 1.03}
          ry={ry * 0.97}
          fill="none"
          stroke={color}
          strokeWidth={Math.max(2.5, width * 0.52)}
          strokeLinecap="round"
          strokeDasharray={len}
          strokeDashoffset={len * (1 - clamp01(k * 1.3 - 0.3))}
          transform={`rotate(${rot + 3} ${cx} ${cy})`}
          opacity={0.78}
        />
      </svg>
      {label && k > 0.3 && (
        <div
          style={{
            position: 'absolute',
            left: lx,
            top: ly,
            transform: tx,
            background: labelBg,
            color: '#fff',
            border: `3px solid ${color}`,
            borderRadius: 10,
            padding: '4px 14px',
            fontFamily: FONT_ZH,
            fontSize: 22,
            fontWeight: 900,
            whiteSpace: 'nowrap',
            boxShadow: '0 8px 20px rgba(0,0,0,0.45)',
            opacity: clamp01((k - 0.3) * 2),
            zIndex: 15,
          }}
        >
          {label}
        </div>
      )}
    </>
  );
};

// ------------------------------------------------------------------ 7. Scene Seam Transitions (1920×1080)
/** Camera shutter flash closing out over last `win` frames. */
export const ShutterFlashOut: React.FC<{win?: number; color?: string}> = ({win = 10, color = '#FFFFFF'}) => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const f = frame - (scene.duration - win);
  if (f < 0) return null;
  const t = clamp01(f / win);
  const flash = Math.sin(t * Math.PI) * 0.85;
  const barH = EASE(t) * 580;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 30, inset: -40}}>
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: barH + 40, background: '#11100E'}} />
      <div style={{position: 'absolute', left: 0, bottom: 0, right: 0, height: barH + 40, background: '#11100E'}} />
      <AbsoluteFill style={{background: color, opacity: flash}} />
    </AbsoluteFill>
  );
};

/** Camera shutter blades opening smoothly across frames 0..dur. */
export const ShutterFlashIn: React.FC<{dur?: number; color?: string}> = ({dur = 10, color = '#FFFFFF'}) => {
  const frame = useCurrentFrame();
  if (frame >= dur) return null;
  const t = clamp01(frame / dur);
  const k = EASE(t);
  const barH = (1 - k) * 580;
  const flash = (1 - t) * 0.45;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 30, inset: -40}}>
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: barH + 40, background: '#11100E'}} />
      <div style={{position: 'absolute', left: 0, bottom: 0, right: 0, height: barH + 40, background: '#11100E'}} />
      <AbsoluteFill style={{background: color, opacity: flash}} />
    </AbsoluteFill>
  );
};

/** Diagonal comic halftone wipe exiting right-to-left over last `win` frames. */
export const ComicWipeOut: React.FC<{win?: number; bg?: string; accent?: string}> = ({
  win = 10,
  bg = PAL.comicCyan,
  accent = PAL.comicYellow,
}) => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const f = frame - (scene.duration - win);
  if (f < 0) return null;
  const t = clamp01(f / win);
  const shift = (1 - EASE(t)) * 2250;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 30, inset: -40}}>
      <div
        style={{
          position: 'absolute',
          left: shift - 160,
          top: -60,
          width: 2400,
          height: 1260,
          background: bg,
          borderLeft: `28px solid ${accent}`,
          boxShadow: `-24px 0 0 ${PAL.comicInk}`,
          transform: 'skewX(-12deg)',
        }}
      />
    </AbsoluteFill>
  );
};

/** Diagonal comic halftone wipe clearing across frames 0..dur. */
export const ComicWipeIn: React.FC<{dur?: number; bg?: string; accent?: string}> = ({
  dur = 10,
  bg = PAL.comicCyan,
  accent = PAL.comicYellow,
}) => {
  const frame = useCurrentFrame();
  if (frame >= dur) return null;
  const t = clamp01(frame / dur);
  const shift = -EASE(t) * 2350;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 30, inset: -40}}>
      <div
        style={{
          position: 'absolute',
          left: shift - 120,
          top: -60,
          width: 2400,
          height: 1260,
          background: bg,
          borderRight: `28px solid ${accent}`,
          boxShadow: `24px 0 0 ${PAL.comicInk}`,
          transform: 'skewX(-12deg)',
        }}
      />
    </AbsoluteFill>
  );
};

/** 35mm darkroom film-strip slide out over last `win` frames. */
export const FilmSlideOut: React.FC<{win?: number; bg?: string}> = ({win = 10, bg = PAL.darkroomBg}) => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const f = frame - (scene.duration - win);
  if (f < 0) return null;
  const t = clamp01(f / win);
  const top = (1 - EASE(t)) * 1160;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 30, inset: -40}}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top,
          width: 2000,
          height: 1200,
          background: bg,
          borderTop: `14px solid ${PAL.safeRed}`,
        }}
      />
    </AbsoluteFill>
  );
};

/** 35mm darkroom film-strip reveal clearing across frames 0..dur. */
export const FilmSlideIn: React.FC<{dur?: number; bg?: string}> = ({dur = 10, bg = PAL.darkroomBg}) => {
  const frame = useCurrentFrame();
  if (frame >= dur) return null;
  const t = clamp01(frame / dur);
  const top = -EASE(t) * 1200;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 30, inset: -40}}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top,
          width: 2000,
          height: 1200,
          background: bg,
          borderBottom: `14px solid ${PAL.safeRed}`,
        }}
      />
    </AbsoluteFill>
  );
};

/** Hexagonal 6-blade camera lens iris snapping shut at the end of the final scene. */
export const IrisClose: React.FC<{closeDur?: number; cx?: number; cy?: number}> = ({
  closeDur = 36,
  cx = 960,
  cy = 495,
}) => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const start = Math.max(0, scene.duration - closeDur - 10);
  const irisF = frame - start;
  if (irisF < 0) return null;

  const t = clamp01(irisF / closeDur);
  const r = 1320 * Math.pow(1 - t, 1.85);
  const rot = frame * 0.03;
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
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 35, inset: -40}}>
      <svg width={2000} height={1160} style={{position: 'absolute', left: 40, top: 40, overflow: 'visible'}}>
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
