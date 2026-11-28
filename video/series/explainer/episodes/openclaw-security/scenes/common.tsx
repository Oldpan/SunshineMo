// Episode kit for openclaw-security: re-exports the shared explainer looks (prodpage master + glass / comic /
// console / blueprint / datajournal / kraft interludes) and OpenClaw + Codex brand components.
// All scenes import from here — never draw bare unstyled boxes or tiny text.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {THEMES} from '@atv/lib/theme';
import {clamp01, prog, useScene} from '@atv/lib/timing';
import {OpenClawMascot, OpenClawTile, OPENCLAW} from '@atv/lib/brand/openclaw';
import {CodexAppIcon, CODEX} from '@atv/lib/brand/codex';
import {Abs, COL, FONT_MONO, FONT_ZH, KRAFT, MX, lerp, rise} from '../../../shared/stylemix';
import {PP, PP_ACCENTS} from '../../../shared/prodpage';
import {GL} from '../../../shared/glass';
import {CP} from '../../../shared/comicpop';

export * from '../../../shared/stylemix';
export {ProdBg, PP, PP_ACCENTS, PP_CHAPTERS, A, Head, cardState, Card, Ghost, Chip, Struck, Arrow, Num, Gauge, Bar} from '../../../shared/prodpage';
export * from '../../../shared/glass';
export * from '../../../shared/comicpop';
export {OpenClawMascot, OpenClawTile, OPENCLAW, CodexAppIcon, CODEX};

// Register theme backdrops for cross-fades
THEMES['prodpage'] = {bg: PP.cream, bg2: PP.cream, accent: PP_ACCENTS.terracotta, accentSoft: '#F6D9CE', ink: PP.ink, dark: true};
THEMES['glass'] = {bg: '#FFEAE3', bg2: '#FFF3EC', accent: OPENCLAW.red, accentSoft: '#FFD8CC', ink: GL.ink, dark: true};
THEMES['comic'] = {bg: CP.cyan, bg2: CP.cyan, accent: CP.red, accentSoft: CP.yellow, ink: CP.ink, dark: true};
THEMES['blueprint'] = {bg: MX.blue, bg2: MX.blue, accent: '#FFC531', accentSoft: '#155AA0', ink: '#FFFFFF', dark: true};
THEMES['datajournal'] = {bg: MX.data, bg2: MX.data, accent: '#E2603F', accentSoft: '#F9E5DC', ink: '#1B1B1B', dark: true};
THEMES['kraft'] = {bg: KRAFT.paper, bg2: KRAFT.paper, accent: KRAFT.red, accentSoft: KRAFT.card, ink: KRAFT.ink, dark: true};

/** Primary OpenClaw coral/terracotta accent & semantic tones */
export const ACC = PP_ACCENTS.terracotta;
export const ACC_SOFT = '#FBE6DD';
export const BLUE = PP_ACCENTS.blue;
export const TEAL = PP_ACCENTS.teal;

/** Sub-beat timing helper: `at(b, d, k, 0.5)` fires halfway through beat k */
export const useDurs = (): number[] => useScene().beats.map((x) => x.duration);
export const at = (b: number[], d: number[], k: number, frac: number) => b[k] - Math.round((d[k] ?? 90) * frac);

/** Five defense layers in the article's exact H2 order */
export const LAYERS: [string, string][] = [
  ['执行隔离', 'Split Execution'],
  ['硬沙箱', 'Hard Sandbox'],
  ['模型审批', 'Auto-review'],
  ['独立身份', 'Agent Identity'],
  ['全量观测', 'Observability'],
];

/** Top-right 5-layer defense tracker (cur 0..4; -1 = overview). Fits x 980–1830, y 56–104 */
export const LayerNav: React.FC<{cur: number; f: number; dark?: boolean}> = ({cur, f, dark = false}) => (
  <Abs x={960} y={56} w={870} style={{...rise(f, 8), display: 'flex', justifyContent: 'flex-end', gap: 10}}>
    {LAYERS.map(([zh], i) => {
      const on = i === cur;
      const past = cur >= 0 && i < cur;
      return (
        <div
          key={zh}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '7px 15px 7px 9px',
            borderRadius: 999,
            background: on ? ACC : dark ? 'rgba(255,255,255,0.12)' : past ? '#FFFFFF' : 'rgba(255,255,255,0.6)',
            border: `2px solid ${on ? ACC : dark ? 'rgba(255,255,255,0.28)' : PP.line}`,
            fontFamily: FONT_ZH,
            fontSize: 22,
            fontWeight: 800,
            color: on ? '#fff' : dark ? 'rgba(255,255,255,0.88)' : past ? PP.ink : PP.sub,
          }}
        >
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: 14,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: on ? '#fff' : past ? PP.good : PP.idle,
              color: on ? ACC : '#fff',
              fontFamily: FONT_MONO,
              fontSize: 17,
              fontWeight: 800,
            }}
          >
            {past ? '✓' : i + 1}
          </span>
          {zh}
        </div>
      );
    })}
  </Abs>
);

/** Numbered circular badge */
export const StepNum: React.FC<{n: number | string; on?: boolean; size?: number; color?: string; style?: React.CSSProperties}> = ({
  n,
  on = true,
  size = 46,
  color = ACC,
  style,
}) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none',
      width: size,
      height: size,
      borderRadius: size / 2,
      background: on ? color : PP.idle,
      color: on ? '#fff' : PP.sub,
      fontFamily: FONT_MONO,
      fontWeight: 800,
      fontSize: Math.round(size * 0.5),
      boxShadow: on ? `0 4px 12px ${color}55` : 'none',
      ...style,
    }}
  >
    {n}
  </span>
);

// ------------------------------------------------------------------ wires & packets
type Pt = [number, number];
const segLen = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1]);

export const along = (pts: Pt[], t: number): Pt => {
  const total = pts.slice(1).reduce((s, p, i) => s + segLen(pts[i], p), 0);
  let d = clamp01(t) * total;
  for (let i = 1; i < pts.length; i++) {
    const L = segLen(pts[i - 1], pts[i]);
    if (d <= L || i === pts.length - 1) {
      const k = L === 0 ? 0 : Math.min(1, d / L);
      return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)];
    }
    d -= L;
  }
  return pts[pts.length - 1];
};

const roundPath = (pts: Pt[], r = 18) => {
  if (pts.length < 3) return `M${pts[0][0]} ${pts[0][1]} L${pts[pts.length - 1][0]} ${pts[pts.length - 1][1]}`;
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1];
    const [cx, cy] = pts[i];
    const [nx, ny] = pts[i + 1];
    const r1 = Math.min(r, segLen(pts[i - 1], pts[i]) / 2, segLen(pts[i], pts[i + 1]) / 2);
    const ax = cx - Math.sign(cx - px) * r1;
    const ay = cy - Math.sign(cy - py) * r1;
    const bx = cx + Math.sign(nx - cx) * r1;
    const by = cy + Math.sign(ny - cy) * r1;
    d += ` L${ax} ${ay} Q${cx} ${cy} ${bx} ${by}`;
  }
  const last = pts[pts.length - 1];
  return d + ` L${last[0]} ${last[1]}`;
};

export const Wire: React.FC<{
  pts: Pt[];
  p: number;
  color?: string;
  w?: number;
  dashed?: boolean;
  flow?: boolean;
  head?: boolean;
  both?: boolean;
  opacity?: number;
}> = ({pts, p, color = ACC, w = 5, dashed = false, flow = false, head = true, both = false, opacity = 1}) => {
  const frame = useCurrentFrame();
  if (p <= 0) return null;
  const d = roundPath(pts);
  const end = pts[pts.length - 1];
  const prev = pts[pts.length - 2];
  const ang = Math.atan2(end[1] - prev[1], end[0] - prev[0]);
  const st = pts[0];
  const st2 = pts[1];
  const ang0 = Math.atan2(st[1] - st2[1], st[0] - st2[0]);
  const hd = (x: number, y: number, a: number) => {
    const s = 9 + w * 1.6;
    return `M${x - Math.cos(a - 0.5) * s} ${y - Math.sin(a - 0.5) * s} L${x} ${y} L${x - Math.cos(a + 0.5) * s} ${y - Math.sin(a + 0.5) * s} Z`;
  };
  const drawn = clamp01(p);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none', opacity}}>
      {dashed || (flow && drawn >= 1) ? (
        <path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={w}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={dashed ? `${w * 2.4} ${w * 2.2}` : `${w * 5} ${w * 2.2}`}
          strokeDashoffset={-frame * (flow ? 1.6 : 0.6)}
          opacity={dashed ? drawn : 1}
        />
      ) : (
        <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - drawn} />
      )}
      {head && drawn > 0.94 && <path d={hd(end[0], end[1], ang)} fill={color} stroke={color} strokeWidth={2} strokeLinejoin="round" />}
      {both && drawn > 0.94 && <path d={hd(st[0], st[1], ang0)} fill={color} stroke={color} strokeWidth={2} strokeLinejoin="round" />}
    </svg>
  );
};

export const Packet: React.FC<{pts: Pt[]; t: number; color?: string; r?: number; stay?: boolean; label?: string}> = ({pts, t, color = ACC, r = 11, stay = false, label}) => {
  if (t <= 0 || (t >= 1 && !stay)) return null;
  const [x, y] = along(pts, t);
  return (
    <>
      <div style={{position: 'absolute', left: x - r * 2.2, top: y - r * 2.2, width: r * 4.4, height: r * 4.4, borderRadius: '50%', background: `radial-gradient(circle, ${color}66 0%, transparent 70%)`}} />
      <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: color, border: '3px solid #fff', boxShadow: `0 2px 8px ${color}88`}} />
      {label && (
        <div style={{position: 'absolute', left: x + r + 8, top: y - 16, fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color, whiteSpace: 'nowrap'}}>{label}</div>
      )}
    </>
  );
};

export const LoopPacket: React.FC<{pts: Pt[]; f: number; period?: number; color?: string; r?: number; offset?: number}> = ({pts, f, period = 60, color = ACC, r = 9, offset = 0}) => {
  if (f < 0) return null;
  const t = ((((f + offset) % period) + period) % period) / period;
  return <Packet pts={pts} t={Math.max(0.001, t)} color={color} r={r} />;
};

export const Halo: React.FC<{x: number; y: number; w: number; h: number; f: number; on?: boolean; color?: string; r?: number}> = ({
  x,
  y,
  w,
  h,
  f,
  on = true,
  color = ACC,
  r = 22,
}) => {
  const frame = useCurrentFrame();
  const p = on ? prog(f, 12) : 0;
  if (p <= 0) return null;
  const pulse = 0.5 + 0.5 * Math.sin(frame / 9);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - 10 - pulse * 4,
        top: y - 10 - pulse * 4,
        width: w + 20 + pulse * 8,
        height: h + 20 + pulse * 8,
        borderRadius: r + 8,
        border: `3px solid ${color}`,
        opacity: p * (0.35 + 0.45 * pulse),
        pointerEvents: 'none',
      }}
    />
  );
};

/** Source citation line above subtitle zone (y = 872) */
export const Src: React.FC<{f: number; children: React.ReactNode; color?: string; x?: number}> = ({f, children, color = PP.sub, x = 96}) => (
  <Abs x={x} y={872} style={{...rise(f, 8), fontFamily: FONT_ZH, fontSize: 20, fontWeight: 500, color, whiteSpace: 'nowrap'}}>
    {children}
  </Abs>
);

/** Labelled container tray in prodpage look */
export const Tray: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  f: number;
  title: string;
  sub?: string;
  on?: boolean;
  dashed?: boolean;
  bg?: string;
  color?: string;
  children?: React.ReactNode;
}> = ({x, y, w, h, f, title, sub, on = false, dashed = false, bg = '#ECE7DD', color = ACC, children}) => {
  const p = prog(f, 16);
  if (p <= 0) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: 24,
        background: bg,
        border: `${on ? 3.5 : 2.5}px ${dashed ? 'dashed' : 'solid'} ${on ? color : PP.line}`,
        boxShadow: on ? `0 12px 32px ${color}24` : 'none',
        opacity: p,
        transform: `translateY(${(1 - p) * 16}px)`,
        boxSizing: 'border-box',
      }}
    >
      <div style={{position: 'absolute', left: 26, top: 16, display: 'flex', alignItems: 'baseline', gap: 14}}>
        <span style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 900, color}}>{title}</span>
        {sub && <span style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 600, color: PP.sub}}>{sub}</span>}
      </div>
      {children}
    </div>
  );
};

/** Solid diagram node box in prodpage look */
export const NodeBox: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  f: number;
  name: React.ReactNode;
  role?: React.ReactNode;
  on?: boolean;
  color?: string;
  size?: number;
  dim?: boolean;
}> = ({x, y, w, h, f, name, role, on = false, color = ACC, size = 32, dim = false}) => {
  const p = prog(f, 14);
  if (p <= 0) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: 20,
        background: on ? '#FFF6F1' : PP.card,
        border: `${on ? 4 : 2.5}px solid ${on ? color : PP.ink}`,
        boxShadow: on ? `0 10px 28px ${color}38` : '0 6px 18px rgba(40,30,20,0.07)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 18px',
        opacity: p * (dim ? 0.5 : 1),
        transform: `scale(${0.94 + 0.06 * p})`,
        boxSizing: 'border-box',
      }}
    >
      <div style={{fontFamily: FONT_ZH, fontSize: size, fontWeight: 900, color: on ? color : PP.ink, lineHeight: 1.2}}>{name}</div>
      {role && <div style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 600, color: PP.sub, marginTop: 6, lineHeight: 1.25}}>{role}</div>}
    </div>
  );
};
