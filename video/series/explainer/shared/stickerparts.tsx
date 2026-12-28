// Parts of the 从零搭 Agent season that more than one episode uses, on top of stickersheet.tsx and stickercast.tsx: a call as
// the model writes it, one line of a conversation, small props, bars with a dashed placeholder, and lines that draw
// themselves. Lifted from agent-tools-shorts (episode 4) for agent-context-shorts (episode 5).
import React from 'react';
import {box, D, L} from './stickercast';
import {clamp01, ease, FONT_MONO, FONT_ST, Mo, Pin, S, slap, Tx} from './stickersheet';

// ------------------------------------------------------------------ calls, code, records
/** One call as the model writes it. `cut`: number of characters shown (typing or a cut-off). */
export const CallCard: React.FC<{lines: string[]; w?: number; size?: number; cut?: number; bg?: string; hot?: string[]; hot2?: string[]; bad?: string[]; r?: number; h?: number; caret?: boolean}> = ({lines, w = 860, size = 38, cut = 1e4, bg = S.ink, hot = [], hot2 = [], bad = [], r = 26, h, caret}) => {
  let left = cut;
  return (
    <div style={{width: w, height: h, boxSizing: 'border-box', background: bg, border: `6px solid ${S.ink}`, borderRadius: r, padding: '22px 30px'}}>
      {lines.map((l, i) => {
        const s = l.slice(0, Math.max(0, left)); const last = left > 0 && left <= l.length; left -= l.length;
        const tag = /^<\/?\w+>$/.test(l);
        const parts = s.split(new RegExp(`(${[...hot, ...hot2, ...bad].map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') || '\u0000'})`));
        return <div key={i} style={{height: size * 1.42, fontFamily: FONT_MONO, fontWeight: 800, fontSize: size, letterSpacing: -size * 0.02, color: tag ? S.sky : '#fff', whiteSpace: 'pre'}}>{parts.map((p, k) => <span key={k} style={bad.includes(p) ? {color: '#fff', background: S.tomato, borderRadius: 8, padding: '0 6px'} : hot.includes(p) || hot2.includes(p) ? {color: S.ink, background: hot.includes(p) ? S.yellow : S.mint, borderRadius: 8, padding: '0 6px'} : undefined}>{p}</span>)}{caret && last && <span style={{color: S.yellow}}>▌</span>}</div>;
      })}
    </div>
  );
};
export const CallP: React.FC<{x?: number; y: number; w?: number; h: number; anim?: React.CSSProperties} & Omit<React.ComponentProps<typeof CallCard>, 'w' | 'h'>> = ({x = 100, y, w = 860, h, anim, ...p}) => (
  <Pin x={x + w / 2} y={y + h / 2} r={p.r ?? 26} anim={anim}><CallCard w={w} h={h} {...p} /></Pin>
);
/** One line of the conversation: who said it, and what. */
export const Turn: React.FC<{who: '你' | '模型' | '程序'; w?: number; h?: number; children: React.ReactNode; bad?: boolean; ok?: boolean}> = ({who, w = 860, h = 92, children, bad, ok}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 20, background: bad ? '#FFE1DD' : ok ? '#DDF8EA' : '#fff', border: `5px solid ${S.ink}`, borderRadius: 22, padding: '0 22px', overflow: 'hidden'}}>
    <div style={{width: 96, height: 54, flex: 'none', borderRadius: 14, border: `4px solid ${S.ink}`, boxSizing: 'border-box', background: who === '你' ? S.mint : who === '模型' ? S.peach : S.grey, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={32}>{who}</Tx></div>
    <div style={{whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 12}}>{children}</div>
  </div>
);
export const TurnP: React.FC<{y: number; g: number; rot?: number} & React.ComponentProps<typeof Turn>> = ({y, g, rot = 0.4, ...p}) => g < 0 ? null : (
  <Pin x={100 + (p.w ?? 860) / 2} y={y + (p.h ?? 92) / 2} r={22} anim={slap(g, 0, rot, 1.12)}><Turn {...p} /></Pin>
);

// ------------------------------------------------------------------ props
export const FolderI: React.FC<D & {c?: string; x?: boolean}> = ({w = 150, c = S.lemon, x}) => box(w, 130, 104, <><path d="M8 20Q8 10 18 10H48L60 24H112Q122 24 122 34V86Q122 96 112 96H18Q8 96 8 86Z" fill={c} {...L} /><path d="M8 40H122" {...L} strokeWidth={5} />{x && <path d="M48 54L82 86M82 54L48 86" stroke={S.tomato} strokeWidth={11} strokeLinecap="round" />}</>);
export const BrakeI: React.FC<D & {c?: string; t?: string}> = ({w = 130, c = S.tomato, t = '停'}) => box(w, 120, 120, <><path d="M40 8H80L112 40V80L80 112H40L8 80V40Z" fill={c} {...L} /><text x="60" y="80" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize={58} fill="#fff">{t}</text></>);
export const LogI: React.FC<D & {n?: number; c?: string}> = ({w = 150, n = 4, c = '#fff'}) => box(w, 120, 150, <><rect x="10" y="10" width="100" height="132" rx="12" fill={c} {...L} /><path d="M36 4V20M60 4V20M84 4V20" {...L} strokeWidth={7} />{[0, 1, 2, 3].map((i) => <g key={i} opacity={i < n ? 1 : 0.15}><path d={`M24 ${42 + i * 25}l6 6l11 -13`} fill="none" stroke={S.green} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /><path d={`M52 ${42 + i * 25}H94`} stroke={S.greyDk} strokeWidth={7} strokeLinecap="round" /></g>)}</>);
export const DocI: React.FC<D & {c?: string; n?: number}> = ({w = 150, c = '#fff', n = 5}) => box(w, 120, 150, <><path d="M14 8H82L108 34V142H14Z" fill={c} {...L} /><path d="M82 8V34H108" fill="none" {...L} />{Array.from({length: n}, (_, i) => <path key={i} d={`M30 ${50 + i * 19}H${i % 3 === 2 ? 74 : 92}`} stroke={S.greyDk} strokeWidth={7} strokeLinecap="round" />)}</>);
export const Lens: React.FC<D & {c?: string}> = ({w = 130, c = '#E9F8FF'}) => box(w, 120, 120, <><path d="M78 78L108 108" {...L} strokeWidth={18} /><path d="M80 80L106 106" stroke={S.yellow} strokeWidth={7} strokeLinecap="round" /><circle cx="48" cy="48" r="36" fill={c} {...L} strokeWidth={8} /><path d="M28 40Q34 26 48 24" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" /></>);

// ------------------------------------------------------------------ charts
/** Bars with the number at the end. `max` = value that fills `full` px. A row with g < 0 is a dashed placeholder. */
export const Bars: React.FC<{rows: {t: React.ReactNode; v: number; g: number; c?: string; s?: string; hot?: boolean}[]; full: number; max: number; lw?: number; rh?: number; size?: number}> = ({rows, full, max, lw = 240, rh = 96, size = 38}) => (
  <>{rows.map((r, i) => (
    <div key={i} style={{display: 'flex', alignItems: 'center', height: rh}}>
      <div style={{width: lw, flex: 'none'}}><Tx size={size}>{r.t}</Tx></div>
      {r.g >= 0 ? <><div style={{width: Math.max(12, (full * r.v * ease(r.g, 2, 20)) / max), height: rh * 0.58, background: r.c ?? S.grey, border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} /><Mo size={r.hot ? size * 1.45 : size * 1.2} style={{marginLeft: 16}}>{r.s ?? `${r.v}%`}</Mo></>
        : <><div style={{width: 116, height: rh * 0.52, border: `5px dashed ${S.greyDk}`, borderRadius: 12, boxSizing: 'border-box'}} /><Mo size={size} color={S.greyDk} style={{marginLeft: 14}}>?</Mo></>}
    </div>
  ))}</>
);
/** Line art over the page, and a line that draws itself. */
export const Ink: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', ...style}} fill="none" strokeLinecap="round" strokeLinejoin="round">{children}</svg>;
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; edge?: string}> = ({d, p, c = S.ink, w = 9, edge = '#fff'}) => p <= 0 ? null : <><path d={d} stroke={edge} strokeWidth={w + 10} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p)} /><path d={d} stroke={c} strokeWidth={w} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p)} /></>;
/** Hint text inside a Slot. */
export const Hint: React.FC<{y: number; children: React.ReactNode; dark?: boolean; size?: number}> = ({y, children, dark, size = 42}) => <Tx size={size} color={dark ? '#CFC6EA' : S.greyDk} style={{position: 'absolute', left: 36, top: y}}>{children}</Tx>;

// ------------------------------------------------------------------ small props lifted from agent-optimize-shorts (episode 7)
export const Name: React.FC<{x: number; y: number; bg?: string; size?: number; anim?: React.CSSProperties; children: React.ReactNode}> = ({x, y, bg = '#fff', size = 34, anim, children}) => <Pin x={x} y={y} r={size * 0.7} anim={anim}><div style={{background: bg, border: `4px solid ${S.ink}`, borderRadius: size * 0.7, padding: '4px 18px'}}><Tx size={size}>{children}</Tx></div></Pin>;
export const CrownI: React.FC<D> = ({w = 80}) => box(w, 100, 70, <path d="M10 60L4 16L30 34L50 6L70 34L96 16L90 60Z" fill={S.yellow} {...L} />);
export const LockI: React.FC<D & {bg?: string}> = ({w = 90, bg = S.yellow}) => box(w, 100, 110, <><path d="M30 50V32Q30 12 50 12Q70 12 70 32V50" fill="none" {...L} strokeWidth={9} /><rect x="14" y="48" width="72" height="54" rx="12" fill={bg} {...L} /><circle cx="50" cy="70" r="7" fill={S.ink} /><path d="M50 72V84" {...L} /></>);
export const BinI: React.FC<D> = ({w = 120}) => box(w, 110, 120, <><path d="M18 34H92L84 112H26Z" fill={S.grey} {...L} /><path d="M8 32H102M40 32V18H70V32" fill="none" {...L} /><path d="M42 50V96M56 50V96M70 50V96" {...L} strokeWidth={5} /></>);
export const FlagI: React.FC<D & {c?: string}> = ({w = 60, c = S.tomato}) => box(w, 60, 80, <><path d="M12 6V74" {...L} strokeWidth={7} /><path d="M14 10H52L42 24L52 38H14Z" fill={c} {...L} /></>);
