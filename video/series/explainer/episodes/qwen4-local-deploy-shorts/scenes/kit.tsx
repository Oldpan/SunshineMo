// Parts for qwen4-local-deploy-shorts on top of the portrait sticker kit (shared/stickerv.tsx), same look as muse-shorts:
// die-cut stickers with an ink line and a white border, slapped on tilted. The sheet's colour and pattern follow what a
// scene is about (SHEETS). Hardware is drawn as stickers with faces: the face is how that machine copes with the model.
//   brand/qwen-logo.svg   the Qwen logo, from npm @lobehub/icons-static-svg 1.107.0 (MIT), used as-is
import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame} from 'remotion';
import {FONT_MONO, THEMES} from '@atv/lib/theme';
import {useScene} from '@atv/lib/timing';
import {Card, clamp01, ease, FONT_ST, Pin, S, slap, Tag, Tx} from '../../../shared/stickerv';
import logo from './brand/qwen-logo.svg';

export * from '../../../shared/stickerv';
export {useSub} from '../../../shared/popflat';
export {useBeats} from '@atv/lib/timing';
export {FONT_MONO};

/** Same die-cut headline as the shared kit, with the white edge stroked instead of stacked drop-shadows: the stack steps visibly at cover size. */
export const Title: React.FC<{x?: number; y: number; size?: number; color?: string; anim?: React.CSSProperties; children: React.ReactNode}> = ({x = 540, y, size = 84, color = S.ink, anim, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0}}>
    <div style={{position: 'absolute', left: 0, top: 0, transform: 'translate(-50%, -50%)'}}>
      <div style={anim}>
        <Tx size={size} color={color} style={{display: 'block', padding: `${size * 0.08}px ${size * 0.12}px`, WebkitTextStroke: `${size * 0.2}px #fff`, paintOrder: 'stroke fill', strokeLinejoin: 'round', filter: 'drop-shadow(0 7px 6px rgba(43,33,64,0.30))'}}>{children}</Tx>
      </div>
    </div>
  </div>
);
export const QWEN = '#082DFF';
export const GOLD = '#E8B93C';
export const ASOF = '数据截至 2026 年 12 月';
export const TIERS = ['纯 CPU', '手机', '4GB 显卡', '6GB 显卡', '两张 8GB', '12GB 显卡', '16GB 显卡', '24GB 显卡', '32GB 和双卡', 'Mac', 'DGX Spark'];
export const TIER_C = [S.mint, S.pink, S.lemon, S.lemon, S.peach, S.peach, S.sky, S.sky, S.lilac, '#C9E4F5', GOLD];

// ------------------------------------------------------------------ sheets: one look, the paper changes with the topic
type Pat = 'dots' | 'grid' | 'shelf' | 'ask' | 'chip' | 'stars' | 'token' | 'window' | 'mesh';
export type SheetId = 'cream' | 'dark' | 'model' | 'shelf' | 'ask' | 'board' | 'night' | 'phone' | 'laptop' | 'mint' | 'mac' | 'spark';
export const SHEETS: Record<SheetId, {bg: string; line: string; pat: Pat; dark?: boolean}> = {
  cream: {bg: '#FFF1D6', line: 'rgba(43,33,64,0.09)', pat: 'dots'},
  dark: {bg: '#1E1736', line: 'rgba(255,255,255,0.075)', pat: 'dots', dark: true},
  model: {bg: '#D9E6FF', line: 'rgba(8,45,255,0.10)', pat: 'grid'},
  shelf: {bg: '#EADFFF', line: 'rgba(43,33,64,0.09)', pat: 'shelf'},
  ask: {bg: '#FFE98A', line: 'rgba(43,33,64,0.10)', pat: 'ask'},
  board: {bg: '#CFF5E2', line: 'rgba(20,110,80,0.16)', pat: 'chip'},
  night: {bg: '#161B45', line: 'rgba(255,255,255,0.22)', pat: 'stars', dark: true},
  phone: {bg: '#FFD9E6', line: 'rgba(200,40,110,0.13)', pat: 'token'},
  laptop: {bg: '#CDEBFF', line: 'rgba(20,90,160,0.13)', pat: 'token'},
  mint: {bg: '#D5F6E6', line: 'rgba(20,110,80,0.13)', pat: 'dots'},
  mac: {bg: '#E4E8F1', line: 'rgba(43,33,64,0.10)', pat: 'window'},
  spark: {bg: '#33240F', line: 'rgba(255,210,110,0.16)', pat: 'mesh', dark: true},
};
for (const [k, v] of Object.entries(SHEETS)) THEMES[`q_${k}`] = {bg: v.bg, bg2: v.bg, accent: S.tomato, accentSoft: v.dark ? '#3A2F66' : '#FFD9D4', ink: v.dark ? '#FFFFFF' : S.ink, dark: v.dark};

const PAT: Record<Pat, (c: string) => React.ReactNode> = {
  dots: (c) => <><circle cx="24" cy="24" r="8" fill={c} /><circle cx="72" cy="72" r="8" fill={c} /></>,
  grid: (c) => <><path d="M0 1H96M1 0V96" stroke={c} strokeWidth="3" /><path d="M48 0V96M0 48H96" stroke={c} strokeWidth="1.5" /></>,
  shelf: (c) => <><path d="M0 90H96" stroke={c} strokeWidth="7" /><path d="M12 88V46M24 88V34M36 88V50M54 88V30M66 88V42M82 87L74 44" stroke={c} strokeWidth="8" /></>,
  ask: (c) => <g fill="none" stroke={c} strokeWidth="8" strokeLinecap="round"><path d="M18 24C18 10 42 10 42 25C42 36 30 35 30 45" /><path d="M30 59V60" /><circle cx="76" cy="78" r="5" fill={c} stroke="none" /></g>,
  chip: (c) => <g fill="none" stroke={c} strokeWidth="4" strokeLinecap="round"><path d="M0 24H30L48 42V72L64 88H96M48 0V18L64 34H96" /><circle cx="30" cy="24" r="6" fill={c} /><circle cx="64" cy="88" r="6" fill={c} /><circle cx="64" cy="34" r="6" fill={c} /></g>,
  stars: (c) => <g fill={c}><path d="M22 10L25 21L36 24L25 27L22 38L19 27L8 24L19 21Z" /><circle cx="70" cy="66" r="4" /><circle cx="52" cy="88" r="2.5" /><circle cx="84" cy="16" r="2.5" /></g>,
  token: (c) => <g fill={c}><rect x="10" y="14" width="40" height="18" rx="6" /><rect x="58" y="14" width="22" height="18" rx="6" /><rect x="0" y="62" width="18" height="18" rx="6" /><rect x="26" y="62" width="50" height="18" rx="6" /></g>,
  window: (c) => <g fill="none" stroke={c} strokeWidth="4"><rect x="14" y="18" width="56" height="42" rx="8" /><path d="M14 32H70" /><circle cx="84" cy="80" r="4" fill={c} stroke="none" /></g>,
  mesh: (c) => <g fill="none" stroke={c} strokeWidth="4"><path d="M24 4L44 16V38L24 50L4 38V16Z" /><path d="M72 52L92 64V86L72 98L52 86V64Z" /></g>,
};

/** The sticker sheet: drifting pattern and a slow push-in, same motion as stickerv's Stage. */
export const Sheet: React.FC<{id: SheetId; shake?: {dx: number; dy: number}; foot?: boolean; children?: React.ReactNode}> = ({id, shake, foot = true, children}) => {
  const f = useCurrentFrame();
  const scene = useScene();
  const sh = SHEETS[id];
  const zoom = 1 + 0.014 * (f / Math.max(1, scene.duration));
  return (
    <AbsoluteFill style={{background: sh.bg, overflow: 'hidden'}}>
      <SheetPattern id={id} ox={(f * 0.55) % 96} oy={(f * 0.35) % 96} w={1080} h={1920} />
      <AbsoluteFill style={{transform: `translate(${shake?.dx ?? 0}px, ${shake?.dy ?? 0}px) scale(${zoom})`, transformOrigin: '540px 800px'}}>
        {children}
        {foot && <Tx size={24} w={700} color={sh.dark ? 'rgba(255,255,255,0.62)' : 'rgba(43,33,64,0.62)'} style={{position: 'absolute', left: 100, top: 1262}}>{ASOF}</Tx>}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
export const SheetPattern: React.FC<{id: SheetId; ox?: number; oy?: number; w: number; h: number}> = ({id, ox = 0, oy = 0, w, h}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
    <defs>
      <pattern id={`qp-${id}`} width="96" height="96" patternUnits="userSpaceOnUse" patternTransform={`translate(${ox} ${oy})`}>{PAT[SHEETS[id].pat](SHEETS[id].line)}</pattern>
    </defs>
    <rect width={w} height={h} fill={`url(#qp-${id})`} />
  </svg>
);

// ------------------------------------------------------------------ helpers
/** Opening beat of a two-part scene: the first card sits lower (nearer the middle) and slides up when `p` goes 0→1. */
/** Empty dashed slot shown until the real card lands, so an opening line never plays over a bare sheet. */
export const Slot: React.FC<{x: number; y: number; w: number; h: number; r?: number; f: number; gone: number; dark?: boolean; children?: React.ReactNode}> = ({x, y, w, h, r = 30, f, gone, dark, children}) => {
  const o = ease(f, 0, 8) * (1 - ease(gone, 0, 5));
  if (o <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: r, boxSizing: 'border-box', border: `5px dashed ${dark ? '#8E86A8' : 'rgba(43,33,64,0.42)'}`, background: dark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.4)', opacity: o}}>{children}</div>;
};
/** Fades in at `g`, for a number that must wait for its spoken line. */
export const At: React.FC<{g: number; children: React.ReactNode}> = ({g, children}) => <span style={{opacity: ease(g, 0, 6)}}>{children}</span>;
export const Lift: React.FC<{p: number; dy?: number; children: React.ReactNode}> = ({p, dy = 140, children}) => <div style={{position: 'absolute', inset: 0, transform: `translateY(${dy * (1 - p)}px)`}}>{children}</div>;
export const Zs: React.FC<{size?: number; f: number}> = ({size = 62, f}) => (
  <div style={{position: 'relative', width: size * 2, height: size * 2}}>
    {[0, 1, 2].map((i) => {
      const t = ((f + i * 18) % 54) / 54;
      return <Tx key={i} size={size * (0.6 + i * 0.24)} color={S.yellow} style={{position: 'absolute', left: i * size * 0.5, top: -t * size * 1.3 + size * 0.9 - i * size * 0.3, opacity: Math.sin(t * Math.PI)}}>z</Tx>;
    })}
  </div>
);
export const bob = (f: number, amp = 6, period = 50, ph = 0) => Math.sin(((f + ph) / period) * Math.PI * 2) * amp;
export const count = (f: number, dur: number, n: number, dec = 0) => (n * (1 - Math.pow(1 - clamp01(f / dur), 3))).toFixed(dec);
export const pick = (seed: number, n: number, of: number) => {
  let v = (seed * 9301 + 49297) % 233280 || 1;
  const out = new Set<number>();
  while (out.size < n) {
    v = (v * 16807) % 2147483647;
    out.add(v % of);
  }
  return out;
};
/** Absolute box inside a card. */
export const B: React.FC<{x: number; y: number; w?: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
export const Mo: React.FC<{size: number; color?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({size, color = S.ink, style, children}) => (
  <span style={{fontFamily: FONT_MONO, fontWeight: 900, fontSize: size, color, lineHeight: 1.08, letterSpacing: -size * 0.03, whiteSpace: 'nowrap', ...style}}>{children}</span>
);
/** Speed: a big number and tok/s. */
export const Speed: React.FC<{v: React.ReactNode; size?: number; color?: string; unit?: string}> = ({v, size = 110, color = S.ink, unit = 'tok/s'}) => (
  <span style={{whiteSpace: 'nowrap'}}>
    <Mo size={size} color={color}>{v}</Mo>
    {unit && <Tx size={Math.max(26, size * 0.27)} w={800} style={{marginLeft: 12, opacity: 0.72}}>{unit}</Tx>}
  </span>
);
export const Pill: React.FC<{bg?: string; color?: string; size?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({bg = S.white, color = S.ink, size = 26, children, style}) => (
  <div style={{display: 'inline-block', background: bg, border: `${Math.max(3, size * 0.12)}px solid ${S.ink}`, borderRadius: size * 0.7, padding: `${size * 0.1}px ${size * 0.5}px`, ...style}}>
    <Tx size={size} color={color} style={{display: 'block'}}>{children}</Tx>
  </div>
);
/** 投机解码 is on: always the same yellow pill, so an inflated number is easy to spot. */
export const Spec: React.FC<{size?: number}> = ({size = 26}) => <Pill bg={S.yellow} size={size}>投机</Pill>;
export const Row: React.FC<{gap?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({gap = 10, children, style}) => <div style={{display: 'flex', alignItems: 'center', gap, ...style}}>{children}</div>;
export const TagP: React.FC<{x: number; y: number; anim?: React.CSSProperties; bg?: string; color?: string; size?: number; children: React.ReactNode}> = ({x, y, anim, bg, color, size = 44, children}) => (
  <Pin x={x} y={y} anim={anim} r={size * 0.5}><Tag bg={bg} color={color} size={size}>{children}</Tag></Pin>
);
export const PillP: React.FC<{x: number; y: number; anim?: React.CSSProperties; bg?: string; color?: string; size?: number; children: React.ReactNode}> = ({x, y, anim, bg, color, size = 30, children}) => (
  <Pin x={x} y={y} anim={anim} r={size * 0.7}><Pill bg={bg} color={color} size={size}>{children}</Pill></Pin>
);
/** Card pinned by its top-left corner (easier to line up than the centre). */
export const CardP: React.FC<{x: number; y: number; w: number; h: number; bg?: string; r?: number; anim?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, bg, r = 30, anim, children}) => (
  <Pin x={x + w / 2} y={y + h / 2} anim={anim} r={r}><Card w={w} h={h} bg={bg} r={r}>{children}</Card></Pin>
);
export const Illus: React.FC<{x?: number; y?: number; text?: string}> = ({x = 905, y = 1274, text = '示意'}) => <PillP x={x} y={y} size={24}>{text}</PillP>;
export const Num: React.FC<{n: React.ReactNode; s?: number; bg?: string; color?: string}> = ({n, s = 64, bg = S.ink, color = '#fff'}) => (
  <div style={{width: s, height: s, borderRadius: s, background: bg, border: `${Math.max(4, s * 0.05)}px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Mo size={s * 0.56} color={color} style={{letterSpacing: 0}}>{n}</Mo>
  </div>
);
export const QwenTile: React.FC<{s?: number}> = ({s = 150}) => (
  <div style={{width: s, height: s, borderRadius: s * 0.24, background: '#fff', border: `${Math.max(4, s * 0.035)}px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Img src={logo} style={{width: s * 0.66, height: s * 0.66, display: 'block'}} />
  </div>
);

// ------------------------------------------------------------------ the 11-step ladder
export const MiniLadder: React.FC<{tier: number; w?: number; h?: number; f?: number}> = ({tier, w = 262, h = 92, f = 99}) => (
  <div style={{position: 'relative', width: w, height: h}}>
    {TIERS.map((t, i) => {
      const on = i + 1 === tier;
      const bh = 24 + ((h - 24) * i) / 10;
      return <div key={t} style={{position: 'absolute', left: (i * w) / 11, bottom: 0, width: w / 11 - 4, height: on ? bh * (0.4 + 0.6 * ease(f, 0, 14)) : bh, boxSizing: 'border-box', border: `3px solid ${S.ink}`, borderRadius: 7, background: on ? S.tomato : i + 1 < tier ? TIER_C[i] : '#fff'}} />;
    })}
  </div>
);
/** Tier header: the step number, the hardware, and where it sits on the ladder. */
export const TierHead: React.FC<{tier: number; f: number}> = ({tier, f}) => (
  <>
    <Pin x={150} y={388} r={60} anim={slap(f, 0, -6)}><Num n={tier} s={104} bg={TIER_C[tier - 1]} color={S.ink} /></Pin>
    <div style={{position: 'absolute', left: 226, top: 388, width: 0, height: 0}}>
      <div style={{position: 'absolute', transform: 'translateY(-50%)'}}>
        <div style={{...slap(f, 3, -1), transformOrigin: 'left center', filter: 'drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 7px 5px rgba(43,33,64,0.28))'}}>
          <Tx size={TIERS[tier - 1].length > 7 && tier === 9 ? 58 : 68} style={{display: 'block'}}>{TIERS[tier - 1]}</Tx>
        </div>
      </div>
    </div>
    <Pin x={810} y={388} r={22} anim={slap(f, 6, 1)}>
      <div style={{background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 22, padding: '10px 14px 12px'}}><MiniLadder tier={tier} f={f - 8} /></div>
    </Pin>
  </>
);
export const Head: React.FC<{children: React.ReactNode; f: number; size?: number; rot?: number}> = ({children, f, size = 70, rot = -1.5}) => <Title y={392} size={size} anim={slap(f, 0, rot)}>{children}</Title>;

// ------------------------------------------------------------------ token stream: one tile per token at the real rate
export const Stream: React.FC<{w: number; h: number; rate: number; f: number; cell?: number; color?: string; bg?: string}> = ({w, h, rate, f, cell = 18, color = S.tomato, bg = '#F1EDFA'}) => {
  const cols = Math.max(1, Math.floor((w - 12) / cell));
  const rows = Math.max(1, Math.floor((h - 12) / cell));
  const n = Math.max(0, Math.floor((f / 30) * rate));
  const top = Math.max(0, Math.floor(Math.max(0, n - 1) / cols) - rows + 1);
  const g = cell > 20 ? 5 : cell > 12 ? 4 : 3;
  let d = '';
  let hot = '';
  for (let i = top * cols; i < n; i++) {
    const r = `M${(i % cols) * cell} ${(Math.floor(i / cols) - top) * cell}h${cell - g}v${cell - g}h-${cell - g}z`;
    if (i >= n - Math.max(1, Math.ceil(rate / 6))) hot += r;
    else d += r;
  }
  return (
    <div style={{position: 'relative', width: w, height: h, background: bg, border: `4px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box', overflow: 'hidden'}}>
      <svg width={cols * cell} height={rows * cell} style={{position: 'absolute', left: (w - 8 - cols * cell + g) / 2, top: (h - 8 - rows * cell + g) / 2}}>
        <path d={d} fill={color} opacity={0.5} />
        <path d={hot} fill={color} />
      </svg>
    </div>
  );
};
/** Bar to scale with an ink outline: label above, value at the end. */
export const Bar: React.FC<{x: number; y: number; w: number; v: number; max: number; p: number; label?: React.ReactNode; tags?: React.ReactNode; show?: React.ReactNode; unit?: string; color?: string; h?: number; size?: number; dec?: number; vc?: string}> = ({x, y, w, v, max, p, label, tags, show, unit = 'tok/s', color = S.sky, h = 50, size = 50, dec = 0, vc = S.ink}) => {
  if (p <= 0) return null;
  const bw = Math.max(14, (v / max) * w * p);
  return (
    <B x={x} y={y} style={{opacity: clamp01(p * 5)}}>
      {(label || tags) && <Row gap={10} style={{height: 40, marginBottom: 6}}>{label && <Tx size={30}>{label}</Tx>}{tags}</Row>}
      <div style={{position: 'relative', height: h}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: bw, height: h, background: color, border: `4px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: bw + 14, top: (h - size * 1.08) / 2}}>
          <Mo size={size} color={vc}>{show && p > 0.98 ? show : (v * p).toFixed(dec)}</Mo>
          <Tx size={26} w={800} style={{marginLeft: 8, opacity: 0.7}}>{unit}</Tx>
        </div>
      </div>
    </B>
  );
};

// ------------------------------------------------------------------ faces and hardware stickers
export type Mood = 'ok' | 'happy' | 'sweat' | 'sleep' | 'wow' | 'sad' | 'cool';
const Face: React.FC<{x: number; y: number; k?: number; mood?: Mood; f?: number; c?: string}> = ({x, y, k = 1, mood = 'ok', f = 0, c = S.ink}) => {
  const blink = mood !== 'sleep' && mood !== 'happy' && f % 96 > 91;
  const line = {fill: 'none', stroke: c, strokeWidth: 4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const eye = (ex: number) =>
    mood === 'happy' ? <path d={`M${ex - 6} 2Q${ex} -7 ${ex + 6} 2`} {...line} />
    : mood === 'sleep' ? <path d={`M${ex - 6} -1Q${ex} 5 ${ex + 6} -1`} {...line} />
    : blink ? <path d={`M${ex - 5} 0H${ex + 5}`} {...line} />
    : mood === 'wow' ? <><circle cx={ex} cy={0} r={8} fill="#fff" stroke={c} strokeWidth={3} /><circle cx={ex} cy={0} r={3.4} fill={c} /></>
    : <circle cx={ex} cy={0} r={4.6} fill={c} />;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {mood === 'cool' ? <path d="M-27 -7H27V-1Q25 8 15 8Q5 8 4 -2H-4Q-5 8 -15 8Q-25 8 -27 -1Z" fill={c} /> : <>{eye(-15)}{eye(15)}</>}
      <ellipse cx={-25} cy={10} rx={5.5} ry={3.6} fill={S.pink} opacity={0.75} />
      <ellipse cx={25} cy={10} rx={5.5} ry={3.6} fill={S.pink} opacity={0.75} />
      {mood === 'wow' ? <ellipse cx={0} cy={15} rx={5} ry={6.5} fill={c} />
        : mood === 'sweat' ? <path d="M-9 14Q-5 9 -1 14T8 14" {...line} />
        : mood === 'sad' ? <path d="M-8 17Q0 9 8 17" {...line} />
        : mood === 'sleep' ? <ellipse cx={0} cy={13} rx={3.6} ry={3} fill={c} />
        : <path d={mood === 'happy' ? 'M-9 10Q0 22 9 10Z' : 'M-8 11Q0 18 8 11'} {...line} fill={mood === 'happy' ? S.tomato : 'none'} />}
      {(mood === 'sweat' || mood === 'sad') && <path d={`M35 ${-18 + ((f * 0.5) % 12)}q7 11 0 15q-7 -4 0 -15z`} fill={S.sky} stroke={c} strokeWidth={2.5} strokeLinejoin="round" />}
    </g>
  );
};
type HP = {w?: number; mood?: Mood; bg?: string; f?: number; spin?: number; children?: React.ReactNode};
const L = {stroke: S.ink, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const box = (w: number, vw: number, vh: number, kids: React.ReactNode) => <svg width={w} height={(w * vh) / vw} viewBox={`0 0 ${vw} ${vh}`} style={{display: 'block', overflow: 'visible'}}>{kids}</svg>;
export const Server: React.FC<HP> = ({w = 180, mood, bg = S.mint, f = 0}) => box(w, 140, 150, <>
  <rect x="18" y="8" width="104" height="132" rx="14" fill={bg} {...L} />
  {[22, 48].map((y, i) => <g key={y}><rect x="32" y={y} width="76" height="18" rx="6" fill="#fff" {...L} strokeWidth={4} /><circle cx="43" cy={y + 9} r="4" fill={Math.floor(f / 9 + i) % 3 ? S.green : S.grey} /><path d={`M56 ${y + 9}H98`} stroke={S.grey} strokeWidth="5" strokeLinecap="round" /></g>)}
  <Face x={70} y={98} mood={mood} f={f} />
  <path d="M34 140V147M106 140V147" {...L} />
</>);
export const Phone: React.FC<HP> = ({w = 110, mood, bg = S.pink, f = 0}) => box(w, 90, 150, <>
  <rect x="8" y="6" width="74" height="138" rx="16" fill={S.ink} {...L} />
  <rect x="15" y="18" width="60" height="112" rx="8" fill={bg} />
  <Face x={45} y={66} k={0.86} mood={mood} f={f} />
</>);
export const Laptop: React.FC<HP> = ({w = 210, mood, bg = S.sky, f = 0}) => box(w, 180, 130, <>
  <rect x="26" y="8" width="128" height="88" rx="12" fill={S.ink} {...L} />
  <rect x="36" y="18" width="108" height="68" rx="6" fill={bg} />
  <Face x={90} y={46} k={1.05} mood={mood} f={f} />
  <path d="M10 104H170L162 122H18Z" fill={S.grey} {...L} />
</>);
/** A graphics card whose fans are its eyes. */
export const Gpu: React.FC<HP & {tag?: string}> = ({w = 240, mood = 'ok', bg = S.sky, f = 0, spin, tag}) => {
  const a = spin ?? f * 9;
  return box(w, 210, 130, <>
    <path d="M12 10V116" {...L} strokeWidth={9} />
    <path d="M52 96V114H138V96" fill={S.yellow} {...L} />
    <rect x="22" y="16" width="178" height="82" rx="14" fill={bg} {...L} />
    {[66, 156].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={54} r={29} fill="#fff" {...L} />
        <g transform={`rotate(${mood === 'sleep' ? 0 : a} ${cx} 54)`}>{[0, 120, 240].map((r) => <path key={r} d={`M${cx} 54Q${cx + 10} 40 ${cx + 3} 31Q${cx - 9} 36 ${cx} 54`} fill={S.greyDk} transform={`rotate(${r} ${cx} 54)`} />)}</g>
        <circle cx={cx} cy={54} r={7} fill={S.ink} />
      </g>
    ))}
    {mood === 'sad' || mood === 'sweat' ? <path d="M102 82Q111 72 120 82" fill="none" {...L} strokeWidth={5} /> : mood === 'wow' ? <ellipse cx="111" cy="78" rx="6" ry="8" fill={S.ink} /> : <path d="M100 74Q111 86 122 74Z" fill={mood === 'happy' || mood === 'cool' ? S.tomato : 'none'} {...L} strokeWidth={5} />}
    {tag && <><rect x="66" y="92" width="92" height="32" rx="9" fill="#fff" {...L} strokeWidth={5} /><text x="112" y="117" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize="25" fill={S.ink}>{tag}</text></>}
  </>);
};
export const MacBox: React.FC<HP> = ({w = 180, mood, bg = '#C9E4F5', f = 0}) => box(w, 150, 140, <>
  <path d="M60 98L54 126H96L90 98" fill={S.grey} {...L} />
  <path d="M42 128H108" {...L} strokeWidth={8} />
  <rect x="10" y="10" width="130" height="90" rx="12" fill="#fff" {...L} />
  <rect x="20" y="20" width="110" height="62" rx="5" fill={bg} />
  <Face x={75} y={47} k={1.05} mood={mood} f={f} />
</>);
export const Spark: React.FC<HP> = ({w = 210, mood = 'cool', bg = GOLD, f = 0}) => box(w, 200, 112, <>
  <path d="M30 8H170Q176 8 179 13L190 32H10L21 13Q24 8 30 8Z" fill="#F6E2A6" {...L} />
  <rect x="8" y="30" width="184" height="74" rx="12" fill={bg} {...L} />
  {Array.from({length: 90}, (_, i) => <circle key={i} cx={40 + (i % 18) * 7.1 + (Math.floor(i / 18) % 2 ? 3.5 : 0)} cy={41 + Math.floor(i / 18) * 13} r="2.3" fill="#8A6414" opacity={0.75} />)}
  <rect x="14" y="36" width="18" height="62" rx="7" fill="#F6E2A6" {...L} strokeWidth={4} /><rect x="168" y="36" width="18" height="62" rx="7" fill="#F6E2A6" {...L} strokeWidth={4} />
  <rect x="58" y="42" width="84" height="50" rx="16" fill={bg} />
  <Face x={100} y={62} k={1.05} mood={mood} f={f} />
</>);
export const Ram: React.FC<HP> = ({w = 190, bg = S.mint}) => box(w, 170, 70, <>
  <path d="M8 8H162V50H92V56H78V50H8Z" fill={bg} {...L} />
  {[20, 52, 98, 130].map((x) => <rect key={x} x={x} y="18" width="22" height="20" rx="3" fill={S.ink} />)}
  <path d="M16 58H70M100 58H154" stroke={GOLD} strokeWidth="9" />
</>);
export const Ssd: React.FC<HP> = ({w = 190, bg = S.lilac}) => box(w, 170, 70, <>
  <rect x="8" y="10" width="154" height="50" rx="8" fill={bg} {...L} />
  <rect x="24" y="22" width="34" height="26" rx="4" fill={S.ink} /><rect x="68" y="22" width="34" height="26" rx="4" fill={S.ink} /><rect x="114" y="22" width="26" height="26" rx="4" fill="#fff" {...L} strokeWidth={4} />
</>);
export const Clock: React.FC<{s?: number; t: number; bg?: string; hand?: string}> = ({s = 200, t, bg = '#fff', hand = S.tomato}) => {
  const a = t * Math.PI * 2 - Math.PI / 2;
  const R = 42;
  const big = t % 1 > 0.5 ? 1 : 0;
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" strokeLinecap="round" style={{display: 'block', overflow: 'visible'}}>
      <circle cx="50" cy="50" r={R} fill={bg} stroke={S.ink} strokeWidth={6} />
      <path d={`M50 50V14A36 36 0 ${big} 1 ${50 + Math.cos(a) * 36} ${50 + Math.sin(a) * 36}Z`} fill={hand} opacity={0.28} />
      {Array.from({length: 12}, (_, i) => {
        const q = (i / 12) * Math.PI * 2;
        return <line key={i} x1={50 + Math.cos(q) * 33} y1={50 + Math.sin(q) * 33} x2={50 + Math.cos(q) * 37} y2={50 + Math.sin(q) * 37} stroke={S.ink} strokeWidth={3} />;
      })}
      <line x1="50" y1="50" x2={50 + Math.cos(a) * 30} y2={50 + Math.sin(a) * 30} stroke={hand} strokeWidth={6} />
      <circle cx="50" cy="50" r="5" fill={S.ink} />
    </svg>
  );
};
export const Flag: React.FC<{s?: number; bg?: string}> = ({s = 60, bg = S.tomato}) => box(s, 60, 80, <><path d="M12 6V76" {...L} /><path d="M12 8H52L42 22L52 36H12Z" fill={bg} {...L} strokeWidth={5} /></>);
export const LockI: React.FC<{s?: number; bg?: string}> = ({s = 80, bg = S.yellow}) => box(s, 100, 110, <><path d="M30 50V32Q30 12 50 12Q70 12 70 32V50" fill="none" {...L} strokeWidth={9} /><rect x="16" y="48" width="68" height="54" rx="12" fill={bg} {...L} /><circle cx="50" cy="72" r="7" fill={S.ink} /><rect x="47" y="72" width="6" height="16" rx="3" fill={S.ink} /></>);
export const TickI: React.FC<{s?: number; p?: number; c?: string}> = ({s = 40, p = 1, c = S.green}) => (
  <svg width={s} height={s} viewBox="0 0 40 40" style={{display: 'block', overflow: 'visible'}} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 21L16 32L35 9" stroke={c} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p)} opacity={p > 0 ? 1 : 0} />
  </svg>
);
export const CrossI: React.FC<{s?: number; p?: number; c?: string}> = ({s = 40, p = 1, c = S.tomato}) => (
  <svg width={s} height={s} viewBox="0 0 40 40" style={{display: 'block', overflow: 'visible'}} fill="none" strokeLinecap="round">
    <path d="M7 7L33 33" stroke={c} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p * 2)} opacity={p > 0 ? 1 : 0} />
    <path d="M33 7L7 33" stroke={c} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p * 2 - 1)} opacity={p > 0.5 ? 1 : 0} />
  </svg>
);
export const Arrow: React.FC<{w?: number; c?: string; down?: boolean}> = ({w = 70, c = S.ink, down}) => (
  <svg width={w} height={w * 0.6} viewBox="0 0 70 42" style={{display: 'inline-block', transform: down ? 'rotate(90deg)' : undefined}} fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"><path d="M6 21H62M46 6L62 21L46 36" /></svg>
);
