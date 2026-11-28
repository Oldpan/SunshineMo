// Episode kit for always-on-primitives: re-exports the shared looks (prodpage master + glass / comic / blueprint /
// data story / kraft interludes) and adds the few parts this episode needs on top of them (diagram wires with
// travelling packets, database-table rows, step badges, the five-primitive tracker, source line).
// Scenes import everything from here; they never draw their own bare boxes.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {THEMES} from '@atv/lib/theme';
import {clamp01, prog, useScene} from '@atv/lib/timing';
import {Abs, COL, FONT_MONO, FONT_ZH, KRAFT, MX, lerp, rise} from '../../../shared/stylemix';
import {PP, PP_ACCENTS} from '../../../shared/prodpage';
import {GL} from '../../../shared/glass';
import {CP} from '../../../shared/comicpop';

export * from '../../../shared/stylemix';
export {ProdBg, PP, PP_ACCENTS, PP_CHAPTERS, A, Head, cardState, Card, Ghost, Chip, Struck, Arrow, Num, Gauge, Bar} from '../../../shared/prodpage';
export * from '../../../shared/glass';
export * from '../../../shared/comicpop';

// Theme names used in script.yaml (the engine's own backdrop shows these colours during cross-fades).
THEMES['prodpage'] = {bg: PP.cream, bg2: PP.cream, accent: PP_ACCENTS.terracotta, accentSoft: '#F6D9CE', ink: PP.ink, dark: true};
THEMES['glass'] = {bg: GL.lilac, bg2: GL.sky, accent: GL.accent, accentSoft: '#E6DEFF', ink: GL.ink, dark: true};
THEMES['comic'] = {bg: CP.cyan, bg2: CP.cyan, accent: CP.red, accentSoft: CP.yellow, ink: CP.ink, dark: true};
THEMES['blueprint'] = {bg: MX.blue, bg2: MX.blue, accent: '#FFC531', accentSoft: '#155AA0', ink: '#FFFFFF', dark: true};
THEMES['datajournal'] = {bg: MX.data, bg2: MX.data, accent: '#E2603F', accentSoft: '#F9E5DC', ink: '#1B1B1B', dark: true};
THEMES['kraft'] = {bg: KRAFT.paper, bg2: KRAFT.paper, accent: KRAFT.red, accentSoft: KRAFT.card, ink: KRAFT.ink, dark: true};

/** The one accent of the prodpage master (matches the orange of the article's own figures). */
export const ACC = PP_ACCENTS.terracotta;
export const ACC_SOFT = '#FBE6DD';
export const BLUE = PP_ACCENTS.blue;

/** Frames-since-beat for a point `frac` (0..1) of the way through beat k: `at(b, d, 3, 0.5)` is the middle of beat 3.
 *  Use with `const d = useDurs()` to place a second element inside one long sentence. */
export const useDurs = (): number[] => useScene().beats.map((x) => x.duration);
export const at = (b: number[], d: number[], k: number, frac: number) => b[k] - Math.round(d[k] * frac);

/** Five primitives, in the article's order. */
export const PRIMS: [string, string][] = [
  ['事件收件箱', 'Event inbox'],
  ['定时器', 'Timers'],
  ['记忆', 'Memory'],
  ['权限', 'Permissions'],
  ['发件箱', 'Outbox'],
];

/** Top-right tracker: which primitive this scene is about (cur 0..4; -1 = overview). Fits x 1080–1820, y 58–104. */
export const PrimNav: React.FC<{cur: number; f: number; dark?: boolean}> = ({cur, f, dark = false}) => (
  <Abs x={1040} y={58} w={780} style={{...rise(f, 10), display: 'flex', justifyContent: 'flex-end', gap: 10}}>
    {PRIMS.map(([zh], i) => {
      const on = i === cur;
      const past = cur >= 0 && i < cur;
      return (
        <div
          key={zh}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 14px 6px 8px',
            borderRadius: 999,
            background: on ? ACC : dark ? 'rgba(255,255,255,0.12)' : past ? '#FFFFFF' : 'rgba(255,255,255,0.55)',
            border: `2px solid ${on ? ACC : dark ? 'rgba(255,255,255,0.25)' : PP.line}`,
            fontFamily: FONT_ZH,
            fontSize: 20,
            fontWeight: 800,
            color: on ? '#fff' : dark ? 'rgba(255,255,255,0.8)' : past ? PP.ink : PP.sub,
          }}
        >
          <span style={{width: 26, height: 26, borderRadius: 13, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: on ? '#fff' : past ? PP.good : PP.idle, color: on ? ACC : '#fff', fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800}}>
            {past ? '✓' : i + 1}
          </span>
          {zh}
        </div>
      );
    })}
  </Abs>
);

/** Numbered step badge (the article's figures number every arrow). */
export const StepNum: React.FC<{n: number | string; on?: boolean; size?: number; color?: string; style?: React.CSSProperties}> = ({n, on = true, size = 44, color = ACC, style}) => (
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
      fontSize: size * 0.5,
      boxShadow: on ? `0 4px 12px ${color}55` : 'none',
      ...style,
    }}
  >
    {n}
  </span>
);

// ------------------------------------------------------------------ wires and packets
type Pt = [number, number];
const segLen = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1]);
/** Point at fraction t (0..1) along a polyline. */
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
/** Orthogonal path with rounded corners. */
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

/** Diagram wire through `pts`, drawn in by p. dashed = dotted line (wake-up / optional route); flow = marching dashes
 *  after it is drawn (keeps a held diagram moving); head = arrowhead at the end; label sits at `label.at`. */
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
        <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dashed ? `${w * 2.4} ${w * 2.2}` : `${w * 5} ${w * 2.2}`} strokeDashoffset={-frame * (flow ? 1.6 : 0.6)} opacity={dashed ? drawn : 1} style={dashed ? {clipPath: undefined} : undefined} />
      ) : (
        <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - drawn} />
      )}
      {head && drawn > 0.94 && <path d={hd(end[0], end[1], ang)} fill={color} stroke={color} strokeWidth={2} strokeLinejoin="round" />}
      {both && drawn > 0.94 && <path d={hd(st[0], st[1], ang0)} fill={color} stroke={color} strokeWidth={2} strokeLinejoin="round" />}
    </svg>
  );
};

/** Glowing dot travelling along `pts` while t goes 0→1 (hidden outside 0<t<1 unless `stay`). */
export const Packet: React.FC<{pts: Pt[]; t: number; color?: string; r?: number; stay?: boolean; label?: string}> = ({pts, t, color = ACC, r = 11, stay = false, label}) => {
  if (t <= 0 || (t >= 1 && !stay)) return null;
  const [x, y] = along(pts, t);
  return (
    <>
      <div style={{position: 'absolute', left: x - r * 2.2, top: y - r * 2.2, width: r * 4.4, height: r * 4.4, borderRadius: '50%', background: `radial-gradient(circle, ${color}66 0%, transparent 70%)`}} />
      <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: color, border: '3px solid #fff', boxShadow: `0 2px 8px ${color}88`}} />
      {label && (
        <div style={{position: 'absolute', left: x + r + 8, top: y - 16, fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color, whiteSpace: 'nowrap'}}>{label}</div>
      )}
    </>
  );
};

/** Repeating packet: loops along pts every `period` frames once f >= 0 (for "this pipe is live" moments). */
export const LoopPacket: React.FC<{pts: Pt[]; f: number; period?: number; color?: string; r?: number; offset?: number}> = ({pts, f, period = 60, color = ACC, r = 9, offset = 0}) => {
  if (f < 0) return null;
  const t = (((f + offset) % period) + period) % period / period;
  return <Packet pts={pts} t={Math.max(0.001, t)} color={color} r={r} />;
};

/** Accent halo that breathes around a box while it is the thing being talked about. */
export const Halo: React.FC<{x: number; y: number; w: number; h: number; f: number; on?: boolean; color?: string; r?: number}> = ({x, y, w, h, f, on = true, color = ACC, r = 22}) => {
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

/** Source line (one line, y≈880, above the subtitle band). */
export const Src: React.FC<{f: number; children: React.ReactNode; color?: string; x?: number}> = ({f, children, color = PP.sub, x = 100}) => (
  <Abs x={x} y={872} style={{...rise(f, 8), fontFamily: FONT_ZH, fontSize: 20, fontWeight: 500, color, whiteSpace: 'nowrap'}}>
    {children}
  </Abs>
);

/** Floating "z z z" for things that are asleep. */
export const Zzz: React.FC<{x: number; y: number; on?: number; color?: string; size?: number}> = ({x, y, on = 1, color = PP.sub, size = 34}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {[0, 1, 2].map((i) => {
        const t = ((frame + i * 20) % 60) / 60;
        return (
          <div key={i} style={{position: 'absolute', left: x + i * size * 0.55 + t * 10, top: y - i * size * 0.6 - t * 18, fontFamily: FONT_MONO, fontWeight: 800, fontSize: size * (0.7 + i * 0.18), color, opacity: on * (1 - t) * 0.9}}>
            z
          </div>
        );
      })}
    </>
  );
};

/** Database-table row in the prodpage look. state: wait (grey slot), new (accent outline, just written), pending,
 *  done (faded, status grey), dropped (dashed, struck), batched (inside an accent bracket, drawn by the caller). */
export type RowState = 'wait' | 'new' | 'pending' | 'done' | 'dropped' | 'sent';
export const DbRow: React.FC<{
  x: number;
  y: number;
  w: number;
  h?: number;
  f: number;
  state: RowState;
  cols: {text: React.ReactNode; w: number; mono?: boolean; align?: 'left' | 'right'; strong?: boolean}[];
  status?: string;
  statusTone?: 'acc' | 'good' | 'sub' | 'bad';
}> = ({x, y, w, h = 66, f, state, cols, status, statusTone = 'acc'}) => {
  const p = prog(f, 14);
  if (state === 'wait') return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 14, background: PP.idle, opacity: 0.6}} />;
  const dropped = state === 'dropped';
  const tone = {acc: ACC, good: PP.good, sub: '#9A968E', bad: PP.bad}[statusTone];
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: 14,
        background: dropped ? 'rgba(255,255,255,0.35)' : PP.card,
        border: dropped ? '3px dashed #B9B4AA' : `${state === 'new' ? 3 : 2}px solid ${state === 'new' ? ACC : PP.line}`,
        boxShadow: dropped ? 'none' : state === 'new' ? `0 8px 24px ${ACC}33` : '0 3px 10px rgba(40,30,20,0.05)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 22px',
        boxSizing: 'border-box',
        opacity: p * (state === 'done' ? 0.8 : 1),
        transform: `translateX(${(1 - p) * -30}px)`,
        fontFamily: FONT_ZH,
        color: dropped ? '#A29E95' : PP.ink,
      }}
    >
      {cols.map((c, i) => (
        <div key={i} style={{width: c.w, flex: 'none', textAlign: c.align ?? 'left', fontFamily: c.mono ? FONT_MONO : FONT_ZH, fontSize: c.mono ? 24 : 26, fontWeight: c.strong ? 800 : 600, whiteSpace: 'nowrap', overflow: 'hidden'}}>
          {c.text}
        </div>
      ))}
      {status && (
        <div style={{marginLeft: 'auto', fontFamily: FONT_MONO, fontSize: 24, fontWeight: 800, color: dropped ? '#A29E95' : tone, textDecoration: dropped ? 'line-through' : 'none', whiteSpace: 'nowrap'}}>{status}</div>
      )}
    </div>
  );
};

/** A labelled panel in the article-figure look (beige tray holding cards), e.g. "Event inbox · Database table". */
export const Tray: React.FC<{x: number; y: number; w: number; h: number; f: number; title: string; sub?: string; on?: boolean; children?: React.ReactNode; color?: string}> = ({
  x,
  y,
  w,
  h,
  f,
  title,
  sub,
  on = false,
  children,
  color = ACC,
}) => {
  const p = prog(f, 16);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: 24,
        background: '#ECE7DD',
        border: `3px solid ${on ? color : 'transparent'}`,
        opacity: p,
        transform: `translateY(${(1 - p) * 16}px)`,
        boxSizing: 'border-box',
      }}
    >
      <div style={{position: 'absolute', left: 26, top: 16, display: 'flex', alignItems: 'baseline', gap: 14}}>
        <span style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 900, color}}>{title}</span>
        {sub && <span style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 600, color: PP.sub}}>{sub}</span>}
      </div>
      {children}
    </div>
  );
};

/** Solid node box in the article-figure look (Handler / Worker / Run …): black outline, bold name, grey role. */
export const Node: React.FC<{x: number; y: number; w: number; h: number; f: number; name: string; role?: string; on?: boolean; color?: string; size?: number; dim?: boolean}> = ({
  x,
  y,
  w,
  h,
  f,
  name,
  role,
  on = false,
  color = ACC,
  size = 34,
  dim = false,
}) => {
  const p = prog(f, 14);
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
        border: `${on ? 4 : 3}px solid ${on ? color : PP.ink}`,
        boxShadow: on ? `0 10px 28px ${color}40` : '0 6px 18px rgba(40,30,20,0.08)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        opacity: p * (dim ? 0.45 : 1),
        transform: `scale(${0.94 + 0.06 * p})`,
        boxSizing: 'border-box',
      }}
    >
      <div style={{fontFamily: FONT_ZH, fontSize: size, fontWeight: 900, color: on ? color : PP.ink, lineHeight: 1.15}}>{name}</div>
      {role && <div style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 600, color: PP.sub, marginTop: 6}}>{role}</div>}
    </div>
  );
};

/** Small caption next to a wire, e.g. "1. 写入事件". */
export const WireLabel: React.FC<{x: number; y: number; f: number; children: React.ReactNode; color?: string; size?: number; w?: number; align?: 'left' | 'center' | 'right'}> = ({
  x,
  y,
  f,
  children,
  color = ACC,
  size = 24,
  w,
  align = 'left',
}) => (
  <Abs x={x} y={y} w={w} style={{...rise(f, 8), fontFamily: FONT_ZH, fontSize: size, fontWeight: 800, color, lineHeight: 1.25, textAlign: align, whiteSpace: w ? 'normal' : 'nowrap'}}>
    {children}
  </Abs>
);

