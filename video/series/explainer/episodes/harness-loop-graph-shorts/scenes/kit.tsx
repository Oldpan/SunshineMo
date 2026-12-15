// Parts for harness-loop-graph-shorts on top of the portrait sticker kit (shared/stickerv.tsx).
// Guest cast — every look comes from the official product material, never redrawn by eye:
//   Clawd      Claude Code's mascot. `Mascot` / `Clawd` from @atv/lib/brand/claude: the glyph rows of the Claude Code CLI.
//   Grok Bot   avatar shapes from xAI's "Designing Grok Bot for a world of persistent agents" (x.ai/news/designing-grok-bot,
//              3 Sept 2026): head path + two eye strokes copied from the page's inline SVG (brand/grokbot.ts).
//   dots       OpenAI's dots characters Alfred / Felipe / Iggy / Todd: the transparent poster images on
//              openai.com/index/introducing-dots (images.ctfassets.net/8su2tbn87fck/…/poster-*.webp, converted to PNG).
//   Muse       Meta Muse's plush default character, the cut-outs made for muse-shorts from about.fb.com / ai.meta.com images.
// They only play roles in the explainer (the narration says so); nothing here claims the products work this way.
// Everything else (tickets, cards, ladders, graphs) is drawn by us.
import React from 'react';
import {Img, useCurrentFrame} from 'remotion';
import {FONT_MONO} from '@atv/lib/theme';
import {Clawd, ClawdPose} from '@atv/lib/brand/claude';
import {Card, Pin, S, Tag, Tx, clamp01, ease, FONT_ST, cut} from '../../../shared/stickerv';
import {GROK_EYE, GROK_SHAPES} from './brand/grokbot';
import alfredPng from './brand/dots-alfred.png';
import felipePng from './brand/dots-felipe.png';
import iggyPng from './brand/dots-iggy.png';
import toddPng from './brand/dots-todd.png';
import musWave from './brand/muse-wave.png';
import musTravel from './brand/muse-travel.png';
import musBust from './brand/muse-bust.png';

export * from '../../../shared/stickerv';
export {FONT_MONO, Clawd};
export type {ClawdPose};

// layer colours used everywhere
export const L = {harness: S.sky, loop: S.lemon, graph: S.lilac};
export const LAYER = {harness: 'Harness', loop: 'Loop', graph: 'Graph'} as const;
export type Layer = keyof typeof LAYER;

/** beat start (frames since beat i began); far negative when the beat does not exist */
export const at = (b: number[], i: number) => (b[i] === undefined ? -99999 : b[i]);
/** beat i has started and beat j has not */
export const span = (b: number[], i: number, j?: number) => at(b, i) >= 0 && (j === undefined || at(b, j) < 0);
export const clamp = (x: number) => Math.max(0, Math.min(1, x));
/** an entrance style with its opacity scaled by k (keeps the entrance's own fade-in) */
export const fade = (a: React.CSSProperties, k: number): React.CSSProperties => ({...a, opacity: ((a.opacity as number) ?? 1) * k});
export const bob = (f: number, amp = 8, period = 40, ph = 0) => Math.sin(((f + ph) / period) * Math.PI * 2) * amp;
/** fade out over 10 frames once beat j starts (1 before) */
export const out = (b: number[], j: number) => 1 - clamp((at(b, j) + 1) / 10);

// ------------------------------------------------------------------ the guest cast
/** Grok Bot avatar (official vector). `s` = width. look: eye shift in px; blink closes the eyes; ring = "working" spinner. */
export const GrokBot: React.FC<{shape?: keyof typeof GROK_SHAPES | string; s?: number; look?: [number, number]; blink?: boolean; ring?: boolean; seed?: number; style?: React.CSSProperties}> = ({shape = 'circle', s = 160, look = [0, 0], blink = true, ring = false, seed = 0, style}) => {
  const f = useCurrentFrame();
  const g = GROK_SHAPES[shape] ?? GROK_SHAPES.circle;
  const id = `gk-${shape}-${seed}`;
  const closed = blink && (f + seed * 41) % 110 < 5;
  const ex = look[0] * (259 / s);
  const ey = look[1] * (259 / s);
  return (
    <svg width={s} height={s} viewBox="-15 -15 259 259" style={{display: 'block', overflow: 'visible', ...style}}>
      <defs>
        <clipPath id={id}>
          <path d={g.head} />
        </clipPath>
      </defs>
      {ring && <circle cx="114.27" cy="114.27" r="138" fill="none" stroke={g.color} strokeWidth="14" strokeDasharray="60 40" transform={`rotate(${f * 6} 114.27 114.27)`} />}
      <path d={g.head} fill={g.color} />
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${ex} ${ey}) ${closed ? 'translate(0 120) scale(1 0.15) translate(0 -120)' : ''}`}>
          {g.eyes.map((e, i) => (
            <path key={i} d={e.d} fill={GROK_EYE} transform={`matrix(${e.m})`} />
          ))}
        </g>
      </g>
    </svg>
  );
};
export const GROK_ORDER = ['circle', 'blob', 'squircle', 'pill', 'triangle', 'hexagon', 'cloud', 'drop'];
export const grokColor = (shape: string) => (GROK_SHAPES[shape] ?? GROK_SHAPES.circle).color;

const DOTS = {
  alfred: {src: alfredPng, ratio: 238 / 253},
  felipe: {src: felipePng, ratio: 236 / 225},
  iggy: {src: iggyPng, ratio: 246 / 265},
  todd: {src: toddPng, ratio: 238 / 276},
};
export type DotName = keyof typeof DOTS;
/** One of OpenAI's dots (official transparent poster image). w = width. */
export const Dot: React.FC<{who: DotName; w?: number; style?: React.CSSProperties}> = ({who, w = 200, style}) => (
  <Img src={DOTS[who].src} style={{width: w, height: w * DOTS[who].ratio, display: 'block', ...style}} />
);

type MusePose = 'wave' | 'travel' | 'bust';
const MUSE: Record<MusePose, {src: string; ratio: number}> = {
  wave: {src: musWave, ratio: 399 / 450},
  travel: {src: musTravel, ratio: 1174 / 1300},
  bust: {src: musBust, ratio: 653 / 700},
};
/** Meta Muse's plush character (official cut-out). */
export const MuseChar: React.FC<{pose?: MusePose; w?: number; style?: React.CSSProperties}> = ({pose = 'wave', w = 260, style}) => (
  <Img src={MUSE[pose].src} style={{width: w, height: w * MUSE[pose].ratio, display: 'block', ...style}} />
);

/** Clawd placed by centre with the die-cut (Mascot without the import dance). */
export const ClawdAt: React.FC<{x: number; y: number; s?: number; pose?: ClawdPose; anim?: React.CSSProperties; hop?: boolean; wave?: number; flip?: boolean; seed?: number}> = ({x, y, s = 240, pose, anim, hop, wave, flip, seed = 1}) => (
  <Pin x={x} y={y} anim={anim} o={Math.max(5, s * 0.03)}>
    <div style={{transform: flip ? 'scaleX(-1)' : undefined}}>
      <Clawd size={s} pose={pose} hop={hop} wave={wave} seed={seed} />
    </div>
  </Pin>
);

// ------------------------------------------------------------------ generic stickers
/** Speech bubble with a tail. tail: which side the tail points from ('l' | 'r' | 'b'). */
export const Bubble: React.FC<{w?: number; bg?: string; tail?: 'l' | 'r' | 'bl' | 'br'; size?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({w, bg = '#fff', tail = 'bl', size = 40, children, style}) => {
  const tp: React.CSSProperties =
    tail === 'l' ? {left: -26, top: '50%', marginTop: -16, borderWidth: '16px 28px 16px 0', borderColor: `transparent ${S.ink} transparent transparent`}
    : tail === 'r' ? {right: -26, top: '50%', marginTop: -16, borderWidth: '16px 0 16px 28px', borderColor: `transparent transparent transparent ${S.ink}`}
    : tail === 'br' ? {right: 46, bottom: -30, borderWidth: '30px 0 0 30px', borderColor: `${S.ink} transparent transparent transparent`}
    : {left: 46, bottom: -30, borderWidth: '30px 30px 0 0', borderColor: `${S.ink} transparent transparent transparent`};
  return (
    <div style={{position: 'relative', width: w, background: bg, border: `6px solid ${S.ink}`, borderRadius: size * 0.7, padding: `${size * 0.35}px ${size * 0.55}px`, boxSizing: 'border-box', ...style}}>
      <div style={{position: 'absolute', width: 0, height: 0, borderStyle: 'solid', ...tp}} />
      <div style={{fontFamily: FONT_ST, fontWeight: 900, fontSize: size, color: S.ink, lineHeight: 1.25}}>{children}</div>
    </div>
  );
};

/** Little pill label. */
export const Pill: React.FC<{bg?: string; color?: string; size?: number; mono?: boolean; children: React.ReactNode; style?: React.CSSProperties}> = ({bg = S.white, color = S.ink, size = 28, mono = false, children, style}) => (
  <div style={{display: 'inline-block', background: bg, border: `${Math.max(3, size * 0.12)}px solid ${S.ink}`, borderRadius: size * 0.7, padding: `${size * 0.1}px ${size * 0.5}px`, ...style}}>
    <Tx size={size} color={color} style={{display: 'block', fontFamily: mono ? FONT_MONO : FONT_ST}}>
      {children}
    </Tx>
  </div>
);
export const TagP: React.FC<{x: number; y: number; anim?: React.CSSProperties; bg?: string; color?: string; size?: number; sub?: string; children: React.ReactNode}> = ({x, y, anim, bg, color, size = 44, sub, children}) => (
  <Pin x={x} y={y} anim={anim} r={size * 0.5}>
    <Tag bg={bg} color={color} size={size} sub={sub}>
      {children}
    </Tag>
  </Pin>
);
export const PillP: React.FC<{x: number; y: number; anim?: React.CSSProperties; bg?: string; color?: string; size?: number; mono?: boolean; children: React.ReactNode}> = ({x, y, anim, bg, color, size = 34, mono, children}) => (
  <Pin x={x} y={y} anim={anim} r={size * 0.7}>
    <Pill bg={bg} color={color} size={size} mono={mono}>
      {children}
    </Pill>
  </Pin>
);
export const CardP: React.FC<{x: number; y: number; w: number; h: number; bg?: string; r?: number; anim?: React.CSSProperties; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, bg, r = 30, anim, style, children}) => (
  <Pin x={x} y={y} anim={anim} r={r}>
    <Card w={w} h={h} bg={bg} r={r} style={style}>
      {children}
    </Card>
  </Pin>
);
/** Centred absolute placement WITHOUT the die-cut. */
export const At: React.FC<{x: number; y: number; anim?: React.CSSProperties; style?: React.CSSProperties; children: React.ReactNode}> = ({x, y, anim, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, ...style}}>
    <div style={{position: 'absolute', left: 0, top: 0, transform: 'translate(-50%, -50%)'}}>
      <div style={{...anim}}>{children}</div>
    </div>
  </div>
);
/** Strike-through that draws itself over its parent (parent position: relative). */
export const Strike: React.FC<{p: number; color?: string; w?: number}> = ({p, color = S.tomato, w = 7}) => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <line x1="3" y1="54" x2="97" y2="46" stroke={color} strokeWidth={w} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p)} strokeLinecap="round" />
  </svg>
);
/** A white box with a struck-through word. */
export const NoBox: React.FC<{p: number; size?: number; bg?: string; children: React.ReactNode}> = ({p, size = 40, bg = S.white, children}) => (
  <div style={{position: 'relative', background: bg, border: `5px solid ${S.ink}`, borderRadius: size * 0.7, padding: `${size * 0.1}px ${size * 0.6}px`}}>
    <Tx size={size}>{children}</Tx>
    <Strike p={p} />
  </div>
);
/** Rubber stamp: rotated, double-ruled, drops in from big. */
export const Stamp: React.FC<{f: number; color?: string; size?: number; rot?: number; children: React.ReactNode}> = ({f, color = S.tomato, size = 56, rot = -8, children}) => {
  const t = clamp01(f / 8);
  const sc = 1.8 - 0.8 * t;
  return (
    <div style={{opacity: f < 0 ? 0 : clamp01(f / 3), transform: `rotate(${rot}deg) scale(${sc})`, border: `${size * 0.1}px solid ${color}`, borderRadius: size * 0.28, padding: `${size * 0.08}px ${size * 0.36}px`, background: 'rgba(255,255,255,0.88)'}}>
      <Tx size={size} color={color} style={{display: 'block', letterSpacing: 2}}>
        {children}
      </Tx>
    </div>
  );
};

/** Curved arrow that draws itself (p 0..1), full-canvas svg layer with a white under-stroke. */
export const Arr: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number; bend?: number; dash?: boolean; head?: boolean; under?: string; op?: number}> = ({x1, y1, x2, y2, p = 1, color = S.ink, w = 8, bend = 0, dash = false, head = true, under = '#fff', op = 1}) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const cx = (x1 + x2) / 2 - (dy / len) * bend * len;
  const cy = (y1 + y2) / 2 + (dx / len) * bend * len;
  const d = `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`;
  const ang = Math.atan2(y2 - cy, x2 - cx);
  const hs = w * 2.6;
  const hp = [
    [x2, y2],
    [x2 - Math.cos(ang - 0.5) * hs, y2 - Math.sin(ang - 0.5) * hs],
    [x2 - Math.cos(ang + 0.5) * hs, y2 - Math.sin(ang + 0.5) * hs],
  ]
    .map((q) => q.join(','))
    .join(' ');
  const t = clamp01(p);
  if (t <= 0) return null;
  const da = dash ? `${w * 1.6} ${w * 1.4}` : undefined;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible', opacity: op}} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={under} strokeWidth={w + 8} pathLength={1} strokeDasharray={dash ? undefined : 1} strokeDashoffset={dash ? 0 : 1 - t} opacity={dash ? t : 1} />
      <path d={d} stroke={color} strokeWidth={w} pathLength={dash ? undefined : 1} strokeDasharray={dash ? da : 1} strokeDashoffset={dash ? 0 : 1 - t} opacity={dash ? t : 1} />
      {head && t > 0.96 && <polygon points={hp} fill={color} stroke={color} strokeWidth={4} />}
    </svg>
  );
};
/** A packet moving along a straight line. */
export const Packet: React.FC<{x1: number; y1: number; x2: number; y2: number; t: number; color?: string; s?: number; children?: React.ReactNode}> = ({x1, y1, x2, y2, t, color = S.yellow, s = 54, children}) => {
  if (t <= 0 || t >= 1) return null;
  const x = x1 + (x2 - x1) * t;
  const y = y1 + (y2 - y1) * t;
  return (
    <div style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: s * 0.3, background: color, border: `4px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 0 4px #fff'}}>
      {children}
    </div>
  );
};

/** Count-up helper. */
export const count = (f: number, a: number, b: number, n: number) => Math.round(n * (1 - Math.pow(1 - clamp01((f - a) / Math.max(1, b - a)), 3)));
export const fmt = (n: number) => n.toLocaleString('en-US');

/** Big number sticker. */
export const BigNum: React.FC<{n: React.ReactNode; unit?: string; size?: number; color?: string; bg?: string}> = ({n, unit, size = 120, color = S.ink, bg = S.white}) => (
  <div style={{background: bg, border: `6px solid ${S.ink}`, borderRadius: size * 0.3, padding: `${size * 0.06}px ${size * 0.3}px`, display: 'flex', alignItems: 'baseline', gap: size * 0.1}}>
    <span style={{fontFamily: FONT_MONO, fontWeight: 900, fontSize: size, color, lineHeight: 1.1}}>{n}</span>
    {unit && <Tx size={size * 0.36}>{unit}</Tx>}
  </div>
);
/** Circled number. */
export const Num: React.FC<{n: React.ReactNode; s?: number; bg?: string; color?: string}> = ({n, s = 64, bg = S.ink, color = '#fff'}) => (
  <div style={{width: s, height: s, borderRadius: s, background: bg, border: `4px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>
    <Tx size={s * 0.56} color={color}>
      {n}
    </Tx>
  </div>
);
/** Padlock. */
export const Lock: React.FC<{s?: number; open?: boolean; bg?: string}> = ({s = 70, open = false, bg = S.yellow}) => (
  <svg width={s} height={s * 1.1} viewBox="0 0 100 110" strokeLinejoin="round" strokeLinecap="round">
    <path d={open ? 'M30 50 V32 Q30 12 50 12 Q70 12 70 30' : 'M30 50 V32 Q30 12 50 12 Q70 12 70 32 V50'} fill="none" stroke={S.ink} strokeWidth={9} />
    <rect x="16" y="48" width="68" height="54" rx="12" fill={bg} stroke={S.ink} strokeWidth={7} />
    <circle cx="50" cy="72" r="7" fill={S.ink} />
    <rect x="47" y="72" width="6" height="16" rx="3" fill={S.ink} />
  </svg>
);
/** Clock glyph with a hand at fraction t. */
export const Clock: React.FC<{s?: number; t?: number; bg?: string}> = ({s = 120, t = 0.2, bg = '#fff'}) => {
  const a = t * Math.PI * 2 - Math.PI / 2;
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" strokeLinecap="round">
      <circle cx="50" cy="50" r="42" fill={bg} stroke={S.ink} strokeWidth={7} />
      {Array.from({length: 12}, (_, i) => {
        const q = (i / 12) * Math.PI * 2;
        return <line key={i} x1={50 + Math.cos(q) * 33} y1={50 + Math.sin(q) * 33} x2={50 + Math.cos(q) * 37} y2={50 + Math.sin(q) * 37} stroke={S.ink} strokeWidth={3} />;
      })}
      <line x1="50" y1="50" x2={50 + Math.cos(a / 12) * 20} y2={50 + Math.sin(a / 12) * 20} stroke={S.ink} strokeWidth={7} />
      <line x1="50" y1="50" x2={50 + Math.cos(a) * 30} y2={50 + Math.sin(a) * 30} stroke={S.tomato} strokeWidth={5} />
      <circle cx="50" cy="50" r="5" fill={S.ink} />
    </svg>
  );
};
/** Envelope glyph. */
export const Mail: React.FC<{s?: number; bg?: string}> = ({s = 90, bg = '#fff'}) => (
  <svg width={s} height={s * 0.72} viewBox="0 0 100 72" strokeLinejoin="round">
    <rect x="5" y="5" width="90" height="62" rx="9" fill={bg} stroke={S.ink} strokeWidth={7} />
    <path d="M8 10 L50 42 L92 10" fill="none" stroke={S.ink} strokeWidth={7} />
  </svg>
);
/** Brick wall slab. */
export const Wall: React.FC<{w?: number; h?: number; bg?: string}> = ({w = 120, h = 300, bg = S.peach}) => {
  const rows = Math.ceil(h / 40);
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block'}}>
      <rect x="3" y="3" width={w - 6} height={h - 6} rx="10" fill={bg} stroke={S.ink} strokeWidth="6" />
      {Array.from({length: rows - 1}, (_, i) => (
        <line key={i} x1="6" x2={w - 6} y1={(i + 1) * (h / rows)} y2={(i + 1) * (h / rows)} stroke={S.ink} strokeWidth="4" />
      ))}
      {Array.from({length: rows}, (_, i) => (
        <line key={i} x1={i % 2 ? w * 0.5 : w * 0.25} x2={i % 2 ? w * 0.5 : w * 0.25} y1={i * (h / rows) + 4} y2={(i + 1) * (h / rows) - 2} stroke={S.ink} strokeWidth="4" />
      ))}
      {Array.from({length: rows}, (_, i) =>
        i % 2 ? null : <line key={'b' + i} x1={w * 0.75} x2={w * 0.75} y1={i * (h / rows) + 4} y2={(i + 1) * (h / rows) - 2} stroke={S.ink} strokeWidth="4" />,
      )}
    </svg>
  );
};

/** Coloured layer chip: Harness / Loop / Graph. */
export const LayerChip: React.FC<{k: Layer; size?: number; sub?: string; dim?: boolean}> = ({k, size = 44, sub, dim}) => (
  <div style={{display: 'inline-flex', alignItems: 'baseline', gap: size * 0.3, background: L[k], border: `${Math.max(4, size * 0.1)}px solid ${S.ink}`, borderRadius: size * 0.5, padding: `${size * 0.14}px ${size * 0.5}px`, opacity: dim ? 0.45 : 1}}>
    <Tx size={size}>{LAYER[k]}</Tx>
    {sub && (
      <Tx size={size * 0.62} w={800}>
        {sub}
      </Tx>
    )}
  </div>
);

/** A mono "file / code" card: dark or light, with a name bar and lines. Each line: string or {t, c} (colour). */
export type CodeLine = string | {t: string; c?: string; b?: string; s?: boolean};
export const CodeCard: React.FC<{name?: string; w: number; lines: CodeLine[]; size?: number; dark?: boolean; show?: number; hi?: number; hiColor?: string; style?: React.CSSProperties}> = ({name, w, lines, size = 30, dark = false, show = 999, hi = -1, hiColor, style}) => {
  const bg = dark ? '#221B33' : '#fff';
  const ink = dark ? '#F4F1FF' : S.ink;
  return (
    <div style={{width: w, background: bg, border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', overflow: 'hidden', ...style}}>
      {name && (
        <div style={{background: dark ? '#3A2F66' : S.grey, borderBottom: `5px solid ${S.ink}`, padding: '8px 20px', display: 'flex', alignItems: 'center', gap: 12}}>
          <div style={{display: 'flex', gap: 8}}>
            {[S.tomato, S.yellow, S.green].map((c) => (
              <div key={c} style={{width: 16, height: 16, borderRadius: 16, background: c, border: `3px solid ${S.ink}`}} />
            ))}
          </div>
          <span style={{fontFamily: FONT_MONO, fontWeight: 800, fontSize: size * 0.9, color: ink}}>{name}</span>
        </div>
      )}
      <div style={{padding: `${size * 0.4}px ${size * 0.6}px`}}>
        {lines.map((ln, i) => {
          if (i >= show) return null;
          const o = typeof ln === 'string' ? {t: ln} : ln;
          return (
            <div key={i} style={{position: 'relative', fontFamily: FONT_MONO, fontWeight: 700, fontSize: size, lineHeight: 1.5, color: o.c ?? ink, whiteSpace: 'pre', background: i === hi ? hiColor ?? (dark ? 'rgba(255,214,10,0.25)' : 'rgba(255,214,10,0.55)') : o.b, borderRadius: 8, margin: '0 -8px', padding: '0 8px'}}>
              {o.t}
              {o.s && <Strike p={1} />}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Ticket #3107. */
export const Ticket: React.FC<{w?: number; f?: number; compact?: boolean}> = ({w = 640, compact}) => (
  <div style={{width: w, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', overflow: 'hidden'}}>
    <div style={{background: S.tomato, borderBottom: `5px solid ${S.ink}`, padding: '8px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <span style={{fontFamily: FONT_MONO, fontWeight: 900, fontSize: w * 0.07, color: '#fff'}}>#3107</span>
      <Tx size={w * 0.042} color="#fff">
        问题单
      </Tx>
    </div>
    <div style={{padding: compact ? '12px 22px' : '18px 24px', display: 'flex', gap: 18, alignItems: 'center'}}>
      <Mail s={w * 0.15} />
      <Tx size={w * 0.05} style={{whiteSpace: 'normal', lineHeight: 1.3}}>
        用 Google 账号注册的用户，收不到密码重置邮件
      </Tx>
    </div>
  </div>
);

/** Test panel: rows of test names with pass / fail marks. state: 'pass' | 'fail' | 'wait'. */
export const Tests: React.FC<{w: number; rows: {n: string; s: 'pass' | 'fail' | 'wait'}[]; size?: number; title?: string}> = ({w, rows, size = 28, title = '测试'}) => (
  <div style={{width: w, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 24, boxSizing: 'border-box', padding: '12px 18px'}}>
    <Tx size={size * 0.95} style={{display: 'block', marginBottom: 6}}>
      {title}
    </Tx>
    {rows.map((r) => (
      <div key={r.n} style={{display: 'flex', alignItems: 'center', gap: 12, height: size * 1.6}}>
        <div style={{width: size * 1.1, height: size * 1.1, borderRadius: size, flex: 'none', background: r.s === 'pass' ? S.green : r.s === 'fail' ? S.tomato : S.grey, border: `4px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Tx size={size * 0.7} color="#fff">
            {r.s === 'pass' ? '✓' : r.s === 'fail' ? '✗' : '…'}
          </Tx>
        </div>
        <span style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: size * 0.85, color: S.ink, whiteSpace: 'nowrap', overflow: 'hidden'}}>{r.n}</span>
      </div>
    ))}
  </div>
);

/** A table card: rows of [left, right] cells with optional highlight. */
export const Rows: React.FC<{w: number; rows: [React.ReactNode, React.ReactNode][]; size?: number; leftW?: number; show?: number; hi?: number; hiBg?: string; bg?: string; mono?: boolean}> = ({w, rows, size = 30, leftW = 180, show = 99, hi = -1, hiBg = S.yellow, bg = '#fff', mono}) => (
  <div style={{width: w, background: bg, border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', padding: '10px 14px'}}>
    {rows.map(([a, b2], i) => (
      <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, minHeight: size * 1.7, borderTop: i ? `3px dashed ${S.greyDk}` : undefined, opacity: i < show ? 1 : 0, background: i === hi ? hiBg : undefined, borderRadius: 14, padding: '0 10px'}}>
        <div style={{width: leftW, flex: 'none'}}>
          <Tx size={size}>{a}</Tx>
        </div>
        <div style={{flex: 1, fontFamily: mono ? FONT_MONO : FONT_ST, fontWeight: 800, fontSize: size * 0.92, color: S.ink, lineHeight: 1.25}}>{b2}</div>
      </div>
    ))}
  </div>
);

/** Graph node: rounded box with a label. */
export const Node: React.FC<{label: React.ReactNode; w?: number; h?: number; bg?: string; size?: number; round?: boolean; style?: React.CSSProperties}> = ({label, w = 170, h = 84, bg = '#fff', size = 32, round, style}) => (
  <div style={{width: w, height: h, borderRadius: round ? h : 22, background: bg, border: `6px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...style}}>
    <Tx size={size}>{label}</Tx>
  </div>
);

/** Diamond (router). */
export const Diamond: React.FC<{s?: number; bg?: string; children?: React.ReactNode}> = ({s = 120, bg = S.lilac, children}) => (
  <div style={{width: s, height: s, position: 'relative'}}>
    <div style={{position: 'absolute', inset: s * 0.15, transform: 'rotate(45deg)', background: bg, border: `6px solid ${S.ink}`, borderRadius: 16}} />
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
  </div>
);

/** Little check / cross marks as text-free circles. */
export const Mark: React.FC<{ok: boolean; s?: number}> = ({ok, s = 56}) => (
  <div style={{width: s, height: s, borderRadius: s, background: ok ? S.green : S.tomato, border: `4px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>
    <Tx size={s * 0.62} color="#fff">
      {ok ? '✓' : '✗'}
    </Tx>
  </div>
);

export {ease, cut};
