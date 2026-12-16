// Parts for muse-shorts on top of the portrait sticker kit (shared/stickerv.tsx).
// Muse's own look, all from Meta's official pages (downloaded 2026-12-14), used as-is, never redrawn:
//   brand/muse-logo.svg    the blue hand-written "m"            https://muse.ai/images/landing/brand/muse-logo.svg
//   brand/muse-travel.png  the plush Muse with two suitcases    about.fb.com …/2026/12/Jolly-EU-2-1.png (background cut out)
//   brand/muse-wave.png    the plush Muse waving (bust)          ai.meta.com/muse "Chatting with Muse via mobile or Mac" (cut out)
//   brand/muse-bust.png    head + shoulders, cropped from muse-travel
//   brand/ui-*.jpg         official product shots from ai.meta.com/muse and /muse/download
//   MuseIcon (below)       the official "m" on a white rounded tile, matching the app icon shown on ai.meta.com/muse
//                          (nav / blog thumbnail) and in the Dock of the official Mac screenshot
// Everything else here (VM box, laptop, pipes, files, charts) is drawn by us.
import React from 'react';
import {Img} from 'remotion';
import {FONT_MONO} from '@atv/lib/theme';
import {Card, Pin, S, Tag, Tx, clamp01, ease, FONT_ST} from '../../../shared/stickerv';
import logoSvg from './brand/muse-logo.svg';
import travelPng from './brand/muse-travel.png';
import wavePng from './brand/muse-wave.png';
import bustPng from './brand/muse-bust.png';
import uiMac from './brand/ui-macapp.jpg';
import uiMobile from './brand/ui-mobile.jpg';
import uiGoals from './brand/ui-goals.jpg';
import uiCreds from './brand/ui-creds.jpg';
import uiTickets from './brand/ui-vm_tickets.jpg';
import uiApps from './brand/ui-apps.jpg';
import uiChat from './brand/ui-chat.jpg';

export * from '../../../shared/stickerv';
export {FONT_MONO};

export const MUSE_BLUE = '#1877F2';
export const UI = {mac: uiMac, mobile: uiMobile, goals: uiGoals, creds: uiCreds, tickets: uiTickets, apps: uiApps, chat: uiChat};
export const UI_RATIO: Record<keyof typeof UI, number> = {mac: 885 / 1400, mobile: 885 / 1400, goals: 1, creds: 768 / 793, tickets: 1, apps: 1, chat: 1};

/** beat start (frames since beat i began); far negative when the beat does not exist */
export const at = (b: number[], i: number) => (b[i] === undefined ? -99999 : b[i]);
/** beat i has started and beat j has not */
export const span = (b: number[], i: number, j?: number) => at(b, i) >= 0 && (j === undefined || at(b, j) < 0);
export const clamp = (x: number) => Math.max(0, Math.min(1, x));
/** an entrance style with its opacity scaled by k (keeps the entrance's own fade-in) */
export const fade = (a: React.CSSProperties, k: number): React.CSSProperties => ({...a, opacity: ((a.opacity as number) ?? 1) * k});
export const bob = (f: number, amp = 8, period = 40, ph = 0) => Math.sin(((f + ph) / period) * Math.PI * 2) * amp;

// ------------------------------------------------------------------ Muse brand
export const MuseLogo: React.FC<{s?: number}> = ({s = 120}) => <Img src={logoSvg} style={{width: s, height: s, display: 'block'}} />;

/** The app icon: the "m" on a white rounded tile. */
export const MuseIcon: React.FC<{s?: number}> = ({s = 150}) => (
  <div style={{width: s, height: s, borderRadius: s * 0.24, background: '#fff', border: `${Math.max(4, s * 0.035)}px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <MuseLogo s={s * 0.66} />
  </div>
);

type Pose = 'travel' | 'wave' | 'bust';
const POSE: Record<Pose, {src: string; ratio: number}> = {
  travel: {src: travelPng, ratio: 1174 / 1300},
  wave: {src: wavePng, ratio: 399 / 450},
  bust: {src: bustPng, ratio: 653 / 700},
};
/** The official plush Muse (cut out). Width w; wrap in <Pin> (no r) for the die-cut outline. */
export const MuseChar: React.FC<{pose?: Pose; w?: number; style?: React.CSSProperties}> = ({pose = 'wave', w = 300, style}) => (
  <Img src={POSE[pose].src} style={{width: w, height: w * POSE[pose].ratio, display: 'block', ...style}} />
);

/** Round avatar of the plush Muse, like the app's chat header. */
export const MuseAvatar: React.FC<{s?: number; bg?: string}> = ({s = 120, bg = '#F3EEE6'}) => (
  <div style={{width: s, height: s, borderRadius: s, overflow: 'hidden', background: bg, border: `${Math.max(4, s * 0.045)}px solid ${S.ink}`, boxSizing: 'border-box', position: 'relative'}}>
    <Img src={bustPng} style={{position: 'absolute', width: s * 1.35, left: -s * 0.21, top: s * 0.04}} />
  </div>
);

/** An official product shot on a rounded card. */
export const Shot: React.FC<{id: keyof typeof UI; w: number; r?: number; crop?: number}> = ({id, w, r = 28, crop = 1}) => (
  <div style={{width: w, height: w * UI_RATIO[id] * crop, borderRadius: r, overflow: 'hidden', border: `6px solid ${S.ink}`, boxSizing: 'border-box', background: '#fff'}}>
    <Img src={UI[id]} style={{width: '100%', display: 'block'}} />
  </div>
);

// ------------------------------------------------------------------ drawn parts
/** The per-user cloud Linux VM: a cloud with a server inside. */
export const VMBox: React.FC<{w?: number; label?: string; sub?: string; glow?: number; children?: React.ReactNode}> = ({w = 520, label = '云端 VM', sub, glow = 0, children}) => {
  const h = w * 0.56;
  return (
    <div style={{position: 'relative', width: w, height: h}}>
      <svg width={w} height={h} viewBox="0 0 260 146" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {glow > 0 && <path d="M58 138 Q14 138 14 102 Q14 70 48 66 Q50 26 92 22 Q118 2 150 16 Q180 4 202 30 Q246 34 246 78 Q252 138 200 138 Z" fill="none" stroke={S.yellow} strokeWidth={14 * glow} opacity={0.7} />}
        <path d="M58 138 Q14 138 14 102 Q14 70 48 66 Q50 26 92 22 Q118 2 150 16 Q180 4 202 30 Q246 34 246 78 Q252 138 200 138 Z" fill={S.sky} stroke={S.ink} strokeWidth={5} strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.3, bottom: h * 0.06, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4}}>
        {children}
        <Tx size={w * 0.085}>{label}</Tx>
        {sub && (
          <Tx size={w * 0.048} w={800} color={S.ink} style={{opacity: 0.75}}>
            {sub}
          </Tx>
        )}
      </div>
    </div>
  );
};

/** A server rack glyph (for inside the VM). */
export const Rack: React.FC<{s?: number; f?: number}> = ({s = 90, f = 0}) => (
  <svg width={s} height={s * 0.9} viewBox="0 0 100 90">
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x="8" y={6 + i * 27} width="84" height="22" rx="6" fill="#fff" stroke={S.ink} strokeWidth={5} />
        <circle cx="22" cy={17 + i * 27} r="4.5" fill={Math.floor(f / 8 + i) % 3 === 0 ? S.green : S.grey} stroke={S.ink} strokeWidth={2} />
        <rect x="36" y={14 + i * 27} width="44" height="6" rx="3" fill={S.grey} />
      </g>
    ))}
  </svg>
);

/** A MacBook-ish laptop. Screen content goes in children. */
export const Laptop: React.FC<{w?: number; screen?: string; children?: React.ReactNode}> = ({w = 420, screen = '#fff', children}) => {
  const sh = w * 0.6;
  return (
    <div style={{width: w * 1.14, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{width: w, height: sh, background: S.ink, borderRadius: w * 0.05, padding: w * 0.03, boxSizing: 'border-box'}}>
        <div style={{width: '100%', height: '100%', background: screen, borderRadius: w * 0.025, overflow: 'hidden', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
      </div>
      <div style={{width: w * 1.14, height: w * 0.05, background: S.grey, border: `5px solid ${S.ink}`, borderRadius: `0 0 ${w * 0.04}px ${w * 0.04}px`, boxSizing: 'border-box'}} />
    </div>
  );
};

/** A phone. */
export const Phone: React.FC<{w?: number; children?: React.ReactNode}> = ({w = 170, children}) => (
  <div style={{width: w, height: w * 1.95, background: S.ink, borderRadius: w * 0.18, padding: w * 0.055, boxSizing: 'border-box'}}>
    <div style={{width: '100%', height: '100%', background: '#fff', borderRadius: w * 0.13, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>{children}</div>
  </div>
);

/** A file card: a name and a few ruled lines. */
export const FileCard: React.FC<{name: string; w?: number; h?: number; bg?: string; lines?: number; size?: number; note?: React.ReactNode; children?: React.ReactNode}> = ({name, w = 300, h = 360, bg = '#fff', lines = 6, size, note, children}) => {
  const fs = size ?? w * 0.1;
  return (
    <div style={{width: w, height: h, background: bg, border: `6px solid ${S.ink}`, borderRadius: w * 0.08, boxSizing: 'border-box', position: 'relative', overflow: 'hidden', padding: `${w * 0.06}px ${w * 0.07}px`}}>
      <div style={{position: 'absolute', right: -6, top: -6, width: w * 0.2, height: w * 0.2, background: S.grey, border: `6px solid ${S.ink}`, borderRadius: `0 ${w * 0.08}px 0 ${w * 0.06}px`}} />
      <div style={{fontFamily: FONT_MONO, fontWeight: 800, fontSize: fs, color: S.ink, whiteSpace: 'nowrap'}}>{name}</div>
      {children ??
        Array.from({length: lines}, (_, i) => <div key={i} style={{height: fs * 0.34, borderRadius: 6, background: S.grey, marginTop: fs * 0.42, width: `${[92, 76, 88, 64, 82, 70, 90, 60][i % 8]}%`}} />)}
      {note && <div style={{position: 'absolute', left: 0, right: 0, bottom: w * 0.05, textAlign: 'center'}}>{note}</div>}
    </div>
  );
};

/** Curved arrow that draws itself (p 0..1). Full-canvas svg layer; white under-stroke gives the die-cut look. */
export const Arr: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number; bend?: number; dash?: boolean; head?: boolean; under?: string}> = ({x1, y1, x2, y2, p = 1, color = S.ink, w = 8, bend = 0, dash = false, head = true, under = '#fff'}) => {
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
  const da = dash ? `${w * 1.6} ${w * 1.4}` : undefined;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible'}} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={under} strokeWidth={w + 8} pathLength={1} strokeDasharray={dash ? undefined : 1} strokeDashoffset={dash ? 0 : 1 - t} opacity={dash ? t : 1} />
      <path d={d} stroke={color} strokeWidth={w} pathLength={dash ? undefined : 1} strokeDasharray={dash ? da : 1} strokeDashoffset={dash ? 0 : 1 - t} opacity={dash ? t : 1} />
      {head && t > 0.96 && <polygon points={hp} fill={color} stroke={color} strokeWidth={4} />}
    </svg>
  );
};

/** A dot travelling along a straight line from (x1,y1) to (x2,y2) at progress t (0..1), drawn as a little packet. */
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

/** Little pill label. */
export const Pill: React.FC<{bg?: string; color?: string; size?: number; mono?: boolean; children: React.ReactNode; style?: React.CSSProperties}> = ({bg = S.white, color = S.ink, size = 28, mono = false, children, style}) => (
  <div style={{display: 'inline-block', background: bg, border: `${Math.max(3, size * 0.12)}px solid ${S.ink}`, borderRadius: size * 0.7, padding: `${size * 0.1}px ${size * 0.5}px`, ...style}}>
    <Tx size={size} color={color} style={{display: 'block', fontFamily: mono ? FONT_MONO : FONT_ST}}>
      {children}
    </Tx>
  </div>
);

/** Pin + Tag with the cheap die-cut. */
export const TagP: React.FC<{x: number; y: number; anim?: React.CSSProperties; bg?: string; color?: string; size?: number; sub?: string; children: React.ReactNode}> = ({x, y, anim, bg, color, size = 44, sub, children}) => (
  <Pin x={x} y={y} anim={anim} r={size * 0.5}>
    <Tag bg={bg} color={color} size={size} sub={sub}>
      {children}
    </Tag>
  </Pin>
);
/** Pin + Pill. */
export const PillP: React.FC<{x: number; y: number; anim?: React.CSSProperties; bg?: string; color?: string; size?: number; mono?: boolean; children: React.ReactNode}> = ({x, y, anim, bg, color, size = 34, mono, children}) => (
  <Pin x={x} y={y} anim={anim} r={size * 0.7}>
    <Pill bg={bg} color={color} size={size} mono={mono}>
      {children}
    </Pill>
  </Pin>
);
/** Pin + Card with the cheap die-cut. */
export const CardP: React.FC<{x: number; y: number; w: number; h: number; bg?: string; r?: number; anim?: React.CSSProperties; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, bg, r = 30, anim, style, children}) => (
  <Pin x={x} y={y} anim={anim} r={r}>
    <Card w={w} h={h} bg={bg} r={r} style={style}>
      {children}
    </Card>
  </Pin>
);

/** Centred absolute placement WITHOUT the die-cut (for things with their own outline). */
export const At: React.FC<{x: number; y: number; anim?: React.CSSProperties; style?: React.CSSProperties; children: React.ReactNode}> = ({x, y, anim, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, ...style}}>
    <div style={{position: 'absolute', left: 0, top: 0, transform: 'translate(-50%, -50%)'}}>
      <div style={{...anim}}>{children}</div>
    </div>
  </div>
);

/** A strike-through line that draws itself over its parent (parent must be position: relative). */
export const Strike: React.FC<{p: number; color?: string; w?: number}> = ({p, color = S.tomato, w = 6}) => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <line x1="3" y1="54" x2="97" y2="46" stroke={color} strokeWidth={w} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p)} strokeLinecap="round" />
  </svg>
);

/** A white box with a struck-through word. */
export const NoBox: React.FC<{p: number; size?: number; children: React.ReactNode}> = ({p, size = 40, children}) => (
  <div style={{position: 'relative', background: S.white, border: `5px solid ${S.ink}`, borderRadius: size * 0.7, padding: `${size * 0.1}px ${size * 0.6}px`}}>
    <Tx size={size}>{children}</Tx>
    <Strike p={p} />
  </div>
);

/** Number that counts up from 0 to n over frames a..b of f. */
export const count = (f: number, a: number, b: number, n: number) => Math.round(n * (1 - Math.pow(1 - clamp01((f - a) / Math.max(1, b - a)), 3)));
export const fmt = (n: number) => n.toLocaleString('en-US');

/** Big number sticker. */
export const BigNum: React.FC<{n: React.ReactNode; unit?: string; size?: number; color?: string; bg?: string}> = ({n, unit, size = 120, color = S.ink, bg = S.white}) => (
  <div style={{background: bg, border: `6px solid ${S.ink}`, borderRadius: size * 0.3, padding: `${size * 0.06}px ${size * 0.3}px`, display: 'flex', alignItems: 'baseline', gap: size * 0.1}}>
    <span style={{fontFamily: FONT_MONO, fontWeight: 900, fontSize: size, color, lineHeight: 1.1}}>{n}</span>
    {unit && <Tx size={size * 0.36}>{unit}</Tx>}
  </div>
);

/** Horizontal bar row for charts: label, bar (fraction of maxW), value. */
export const BarRow: React.FC<{label: string; frac: number; value: string; color: string; maxW?: number; p?: number; size?: number; labelW?: number; dark?: boolean}> = ({label, frac, value, color, maxW = 560, p = 1, size = 32, labelW = 190, dark = false}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 14, height: size * 1.6}}>
    <div style={{width: labelW, textAlign: 'right'}}>
      <Tx size={size} color={dark ? '#fff' : S.ink}>
        {label}
      </Tx>
    </div>
    <div style={{width: Math.max(8, maxW * frac * clamp01(p)), height: size * 1.1, background: color, border: `4px solid ${S.ink}`, borderRadius: 10, boxSizing: 'border-box', boxShadow: dark ? '0 0 0 3px #fff' : undefined}} />
    <Tx size={size * 0.9} color={dark ? '#fff' : S.ink} style={{fontFamily: FONT_MONO, opacity: clamp01(p * 2 - 1)}}>
      {value}
    </Tx>
  </div>
);

/** A step label: big circled number. */
export const Num: React.FC<{n: React.ReactNode; s?: number; bg?: string; color?: string}> = ({n, s = 64, bg = S.ink, color = '#fff'}) => (
  <div style={{width: s, height: s, borderRadius: s, background: bg, border: `4px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Tx size={s * 0.56} color={color}>
      {n}
    </Tx>
  </div>
);

/** Padlock glyph. */
export const Lock: React.FC<{s?: number; open?: boolean; bg?: string}> = ({s = 70, open = false, bg = S.yellow}) => (
  <svg width={s} height={s * 1.1} viewBox="0 0 100 110" strokeLinejoin="round" strokeLinecap="round">
    <path d={open ? 'M30 50 V32 Q30 12 50 12 Q70 12 70 30' : 'M30 50 V32 Q30 12 50 12 Q70 12 70 32 V50'} fill="none" stroke={S.ink} strokeWidth={9} />
    <rect x="16" y="48" width="68" height="54" rx="12" fill={bg} stroke={S.ink} strokeWidth={7} />
    <circle cx="50" cy="72" r="7" fill={S.ink} />
    <rect x="47" y="72" width="6" height="16" rx="3" fill={S.ink} />
  </svg>
);

/** Shield glyph. */
export const Shield: React.FC<{s?: number; bg?: string; tick?: boolean}> = ({s = 90, bg = S.mint, tick = true}) => (
  <svg width={s} height={s * 1.12} viewBox="0 0 100 112" strokeLinejoin="round" strokeLinecap="round">
    <path d="M50 6 L88 20 V52 Q88 88 50 106 Q12 88 12 52 V20 Z" fill={bg} stroke={S.ink} strokeWidth={7} />
    {tick && <path d="M32 56 L46 70 L70 42" fill="none" stroke={S.ink} strokeWidth={9} />}
  </svg>
);

/** Clock glyph showing hand at fraction t. */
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

/** Eye glyph. */
export const Eye: React.FC<{s?: number; bg?: string}> = ({s = 80, bg = '#fff'}) => (
  <svg width={s} height={s * 0.62} viewBox="0 0 100 62" strokeLinejoin="round">
    <path d="M4 31 Q50 -18 96 31 Q50 80 4 31 Z" fill={bg} stroke={S.ink} strokeWidth={7} />
    <circle cx="50" cy="31" r="15" fill={MUSE_BLUE} stroke={S.ink} strokeWidth={5} />
    <circle cx="55" cy="26" r="4" fill="#fff" />
  </svg>
);

/** Hand glyph (open palm). */
export const Hand: React.FC<{s?: number; bg?: string}> = ({s = 80, bg = S.peach}) => (
  <svg width={s} height={s * 1.1} viewBox="0 0 100 110" strokeLinejoin="round" strokeLinecap="round">
    <path d="M28 104 Q12 84 10 62 Q8 50 18 50 Q26 50 30 62 V20 Q30 10 39 10 Q47 10 47 20 V50 V12 Q47 2 56 2 Q65 2 65 12 V50 V18 Q65 9 73 9 Q82 9 82 18 V52 V32 Q82 24 89 24 Q96 24 96 32 V70 Q96 98 70 106 Z" fill={bg} stroke={S.ink} strokeWidth={6} />
  </svg>
);

/** Section strip in the corner: which part of the three-layer memory we are in. */
export const Layers3: React.FC<{active: number; w?: number}> = ({active, w = 300}) => {
  const names = ['① 文件', '② 索引', '③ 断言'];
  const cols = [S.lemon, S.sky, S.lilac];
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 8, width: w}}>
      {names.map((n, i) => (
        <div key={n} style={{height: w * 0.17, borderRadius: 14, background: i === active ? cols[i] : '#fff', border: `${i === active ? 6 : 4}px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: i === active ? 1 : 0.55, transform: `translateX(${(i - 1) * -10}px)`}}>
          <Tx size={w * 0.1}>{n}</Tx>
        </div>
      ))}
    </div>
  );
};

/** A small approval card like the ones sentinel pushes. */
export const Approval: React.FC<{w?: number; title: string; body?: React.ReactNode; buttons?: string[]; hi?: number}> = ({w = 520, title, body, buttons = ['允许', '拒绝'], hi = -1}) => (
  <div style={{width: w, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', padding: '18px 22px 20px'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10}}>
      <Shield s={40} tick={false} bg={S.lemon} />
      <Tx size={w * 0.06}>{title}</Tx>
    </div>
    {body && <div style={{marginBottom: 14}}>{body}</div>}
    <div style={{display: 'flex', flexWrap: 'wrap', gap: 10}}>
      {buttons.map((t, i) => (
        <div key={t} style={{background: i === hi ? MUSE_BLUE : i === 0 ? S.sky : S.grey, border: `4px solid ${S.ink}`, borderRadius: 18, padding: '4px 16px'}}>
          <Tx size={w * 0.048} color={i === hi ? '#fff' : S.ink}>
            {t}
          </Tx>
        </div>
      ))}
    </div>
  </div>
);

export {ease};
