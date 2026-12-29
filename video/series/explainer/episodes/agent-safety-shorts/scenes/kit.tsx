// Parts for agent-safety-shorts (从零搭 Agent, episode 10) on top of shared/sticker{sheet,cast,parts}.tsx.
// Colours that stay put, because the whole episode is about whose words these are: what YOU said is yellow, text from
// OUTSIDE is pink with a hooked corner, what is PRIVATE is lilac, a guard or a rule is mint.
// Cast: unbranded `Robot` / `Person` (masked = up to no good) wherever a leak, an attack or an incident is told; the
// mascots only stand by, or act out the safe way of doing it.
import React from 'react';
import {box, D, L} from '../../../shared/stickercast';
import {clamp01, ease, FONT_MONO, FONT_ST, makeSheets, Mo, Pin, S, SheetDef, slap, Tx as TxI} from '../../../shared/stickersheet';

export * from '../../../shared/stickersheet';
export * from '../../../shared/stickercast';
export * from '../../../shared/stickerparts';
// one text per line: the shared Tx is inline, so two in a row would run together
export const Tx: React.FC<React.ComponentProps<typeof TxI>> = ({style, ...p}) => <TxI {...p} style={{display: 'block', ...style}} />;

export const C = {you: S.yellow, out: '#FFB5C5', outBg: '#FFE3EA', priv: '#CDBDFF', privBg: '#EEE8FF', guard: '#8FE3BD', guardBg: '#DDF8EA', upBg: '#DDF8EA', down: '#FF8A7E', downBg: '#FFE1DD', sub: '#5F5778', idle: '#EFEBF7'} as const;

// ------------------------------------------------------------------ papers
const st = (c: string, w = 5) => ({fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
const DEFS = {
  mail: {bg: '#CFE9FF', line: 'rgba(20,90,160,0.15)', tile: 128, pat: (c) => <g {...st(c)}><path d="M10 14H74V54H40L24 70V54H10Z" /><path d="M24 30H60M24 42H48" /><path d="M86 90H118V116H104L96 124V116H86Z" /></g>},
  map: {bg: '#FFF0A8', line: 'rgba(125,95,0,0.15)', tile: 124, pat: (c) => <g {...st(c)}><path d="M40 10L72 66H8Z" /><path d="M40 30V46M40 56V57" /><circle cx="100" cy="100" r="10" /></g>},
  grade: {bg: '#E2DBFF', line: 'rgba(70,40,170,0.13)', tile: 124, pat: (c) => <g {...st(c)}><path d="M14 8H52L68 24V74H14ZM26 34H56M26 48H56M26 62H44" /><path d="M90 92L110 112M110 92L90 112" /></g>},
  tidy: {bg: '#FFE0C2', line: 'rgba(170,80,10,0.15)', tile: 124, pat: (c) => <g {...st(c)}><path d="M8 18H32L40 28H72V64H8Z" /><path d="M90 92H112L109 118H93ZM86 92H116M97 86H105" /></g>},
  chat: {bg: '#D9F4E0', line: 'rgba(20,110,70,0.15)', tile: 128, pat: (c) => <g {...st(c)}><path d="M12 14H72V52H36L22 66V52H12Z" /><path d="M94 88Q94 78 103 78Q112 78 112 88V94M88 94H118V116H88Z" /></g>},
  note: {bg: '#FFE3DA', line: 'rgba(190,50,20,0.13)', tile: 124, pat: (c) => <g {...st(c)}><path d="M12 12H66V72H12ZM24 28L30 34L40 22M24 50L30 56L40 44M48 30H56M48 52H56" /><path d="M88 100H114" /></g>},
  hook: {bg: '#CDEFF0', line: 'rgba(10,100,110,0.15)', tile: 128, pat: (c) => <g {...st(c)}><path d="M44 8V44Q44 68 26 68Q10 68 10 50L20 58" /><circle cx="44" cy="8" r="4" /><path d="M86 100Q98 86 114 100Q98 114 86 100ZM86 100L78 92M86 100L78 108" /></g>},
  wall: {bg: '#FFD9E3', line: 'rgba(170,30,80,0.13)', tile: 120, pat: (c) => <g {...st(c)}><path d="M0 4H120M0 34H120M0 64H120M0 94H120M30 4V34M90 4V34M60 34V64M0 34V64M30 64V94M90 64V94M60 94V120M0 94V120" /></g>},
  plan: {bg: '#DCE8FF', line: 'rgba(30,70,170,0.14)', tile: 128, pat: (c) => <g {...st(c)}><rect x="8" y="12" width="36" height="28" rx="7" /><path d="M46 26H70M62 18L70 26L62 34" /><rect x="76" y="12" width="36" height="28" rx="7" /><path d="M94 44V74M86 66L94 74L102 66" /><circle cx="28" cy="94" r="12" /></g>},
  dark: {bg: '#33234F', line: 'rgba(230,190,255,0.12)', tile: 128, pat: (c) => <g {...st(c)}><path d="M8 38Q40 8 72 38Q40 68 8 38Z" /><circle cx="40" cy="38" r="10" /><circle cx="100" cy="98" r="16" /><path d="M100 88V98L108 103" /></g>, dark: true},
  board: {bg: '#17324D', line: 'rgba(150,205,255,0.13)', tile: 128, pat: (c) => <g {...st(c)}><path d="M10 16H64V56H10ZM20 30H54M20 42H44" /><circle cx="37" cy="12" r="5" /><path d="M84 88H118V116H84ZM92 98H110" /></g>, dark: true},
  radar: {bg: '#E6F0C8', line: 'rgba(80,100,10,0.15)', tile: 124, pat: (c) => <g {...st(c)}><circle cx="42" cy="42" r="32" /><circle cx="42" cy="42" r="16" /><path d="M42 42L64 20" /><circle cx="102" cy="102" r="6" /></g>},
  key: {bg: '#FFEBB0', line: 'rgba(150,95,0,0.15)', tile: 124, pat: (c) => <g {...st(c)}><circle cx="24" cy="26" r="16" /><path d="M36 38L72 74M60 62L70 52M52 54L60 46" /><path d="M88 96L98 106L116 86" /></g>},
  cream: {bg: '#FFF1D6', line: 'rgba(43,33,64,0.09)', pat: (c) => <><circle cx="24" cy="24" r="8" fill={c} /><circle cx="72" cy="72" r="8" fill={c} /></>},
} satisfies Record<string, SheetDef>;
export type SheetId = keyof typeof DEFS;
export const {Sheet, SheetPattern, SHEETS} = makeSheets<SheetId>('s_', DEFS);

// ------------------------------------------------------------------ icons
export const MailI: React.FC<D & {c?: string}> = ({w = 130, c = '#fff'}) => box(w, 130, 96, <><rect x="8" y="8" width="114" height="80" rx="12" fill={c} {...L} /><path d="M12 16L65 56L118 16" fill="none" {...L} /></>);
export const WebI: React.FC<D & {c?: string}> = ({w = 130, c = '#fff'}) => box(w, 130, 104, <><rect x="8" y="8" width="114" height="88" rx="14" fill={c} {...L} /><path d="M8 34H122" {...L} /><circle cx="25" cy="21" r="4" fill={S.ink} /><circle cx="41" cy="21" r="4" fill={S.ink} /><path d="M26 54H92M26 74H70" {...L} strokeWidth={7} stroke={S.greyDk} /></>);
export const DbI: React.FC<D & {c?: string}> = ({w = 130, c = '#fff'}) => box(w, 120, 126, <><path d="M12 28V98Q12 116 60 116Q108 116 108 98V28" fill={c} {...L} /><ellipse cx="60" cy="28" rx="48" ry="18" fill={c} {...L} /><path d="M12 52Q12 70 60 70Q108 70 108 52M12 76Q12 94 60 94Q108 94 108 76" fill="none" {...L} strokeWidth={5} /></>);
export const HookI: React.FC<D & {c?: string}> = ({w = 90, c = '#C9D3E6'}) => box(w, 80, 120, <><path d="M52 8V74Q52 106 28 106Q8 106 8 82" fill="none" {...L} strokeWidth={20} /><path d="M52 8V74Q52 106 28 106Q8 106 8 82" fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" /><path d="M8 82L-2 96M8 82L24 90" {...L} strokeWidth={8} /><circle cx="52" cy="6" r="9" fill="#fff" {...L} /></>);
export const ShieldI: React.FC<D & {c?: string; t?: string}> = ({w = 130, c = C.guard, t}) => box(w, 110, 124, <><path d="M55 8L102 24V60Q102 98 55 116Q8 98 8 60V24Z" fill={c} {...L} />{t ? <text x="55" y="78" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize={48} fill={S.ink}>{t}</text> : <path d="M32 62L48 78L80 42" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />}</>);
export const KeyI: React.FC<D & {c?: string}> = ({w = 150, c = S.yellow}) => box(w, 150, 80, <><path d="M62 32H142V48H130V62H114V48H100V58H86V48H62Z" fill={c} {...L} /><circle cx="38" cy="40" r="30" fill={c} {...L} /><circle cx="32" cy="40" r="9" fill="#fff" {...L} strokeWidth={5} /></>);
export const WarnI: React.FC<D & {c?: string}> = ({w = 120, c = S.yellow}) => box(w, 120, 108, <><path d="M60 8L114 100H6Z" fill={c} {...L} /><path d="M60 40V68" {...L} strokeWidth={11} /><circle cx="60" cy="84" r="6" fill={S.ink} /></>);
export const ClockI: React.FC<D & {c?: string; h?: number; m?: number}> = ({w = 120, c = '#fff', h = 5, m = 0}) => { const a = (h / 12) * Math.PI * 2 - Math.PI / 2 + (m / 60 / 12) * Math.PI * 2, b = (m / 60) * Math.PI * 2 - Math.PI / 2; return box(w, 120, 120, <><circle cx="60" cy="60" r="50" fill={c} {...L} strokeWidth={8} />{[0, 3, 6, 9].map((i) => { const t = (i / 12) * Math.PI * 2; return <circle key={i} cx={60 + Math.sin(t) * 38} cy={60 - Math.cos(t) * 38} r="3.5" fill={S.ink} />; })}<path d={`M60 60L${60 + Math.cos(a) * 24} ${60 + Math.sin(a) * 24}`} {...L} strokeWidth={9} /><path d={`M60 60L${60 + Math.cos(b) * 34} ${60 + Math.sin(b) * 34}`} {...L} stroke={S.tomato} strokeWidth={6} /></>); };
export const EyeI: React.FC<D & {c?: string}> = ({w = 130, c = '#fff'}) => box(w, 130, 84, <><path d="M8 42Q65 -16 122 42Q65 100 8 42Z" fill={c} {...L} /><circle cx="65" cy="42" r="19" fill={S.sky} {...L} /><circle cx="65" cy="42" r="7" fill={S.ink} /></>);
export const ChipI: React.FC<D & {c?: string}> = ({w = 130, c = C.priv}) => box(w, 120, 120, <><path d="M34 6V20M60 6V20M86 6V20M34 100V114M60 100V114M86 100V114M6 34H20M6 60H20M6 86H20M100 34H114M100 60H114M100 86H114" {...L} /><rect x="20" y="20" width="80" height="80" rx="14" fill={c} {...L} /></>);
/** A wrapped parcel: text nobody opens. */
export const ParcelI: React.FC<D & {c?: string; t?: string}> = ({w = 130, c = C.out, t = '?'}) => box(w, 120, 110, <><rect x="8" y="22" width="104" height="80" rx="10" fill={c} {...L} /><path d="M8 50H112M60 22V50M60 22Q34 0 32 16Q32 24 60 22Q88 24 88 16Q86 0 60 22" fill="none" {...L} strokeWidth={5} /><text x="60" y="90" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize={38} fill={S.ink}>{t}</text></>);
export const ScrewI: React.FC<D> = ({w = 110}) => box(w, 120, 120, <><path d="M72 14Q96 2 108 24L92 38L80 28L72 14ZM80 40L22 98Q14 108 22 112Q30 114 36 108L94 52" fill={S.grey} {...L} /></>);

// ------------------------------------------------------------------ whose words: the season's running picture
/** A strip of text. `who`: 'you' yellow, 'out' pink with a hook in the corner, 'plain' grey. */
export const Words: React.FC<{who: 'you' | 'out' | 'plain'; w?: number; h?: number; size?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({who, w = 860, h, size = 46, children, style}) => (
  <div style={{position: 'relative', width: w, height: h, boxSizing: 'border-box', background: who === 'you' ? C.you : who === 'out' ? C.out : '#fff', border: `6px solid ${S.ink}`, borderRadius: 28, padding: `${size * 0.36}px ${size * 0.6}px ${size * 0.44}px`, ...style}}>
    <div style={{fontFamily: FONT_ST, fontWeight: 900, fontSize: size, color: S.ink, lineHeight: 1.28}}>{children}</div>
  </div>
);
export const WordsP: React.FC<{x?: number; y: number; g: number; h: number; w?: number; rot?: number} & Omit<React.ComponentProps<typeof Words>, 'h' | 'w'>> = ({x = 100, y, g, h, w = 860, rot = 0.4, ...p}) => g < 0 ? null : <Pin x={x + w / 2} y={y + h / 2} r={28} anim={slap(g, 0, rot, 1.12)}><Words w={w} h={h} {...p} /></Pin>;

// ------------------------------------------------------------------ one hundred goes
/** `n` of 100 dots filled in `c`, landing one after another; `more`: the rest of a range, hatched lighter. */
export const Hundred: React.FC<{n: number; more?: number; g: number; s?: number; gap?: number; c?: string; cols?: number; rest?: string; dur?: number}> = ({n, more = 0, g, s = 30, gap = 8, c = S.tomato, cols = 20, rest = '#fff', dur = 22}) => (
  <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${s}px)`, gap}}>{Array.from({length: 100}, (_, i) => { const at = g >= (i / Math.max(1, n + more)) * dur; const on = i < n && at, half = i >= n && i < n + more && at; return <div key={i} style={{width: s, height: s, borderRadius: s, boxSizing: 'border-box', background: on ? c : half ? '#FFC2BB' : rest, border: `${Math.max(3, s * 0.12)}px solid ${on || half ? S.ink : 'rgba(43,33,64,0.38)'}`}} />; })}</div>
);

// ------------------------------------------------------------------ cards
/** A card row: icon, text, state on the right. */
export const Line: React.FC<{w?: number; h?: number; bg?: string; icon?: React.ReactNode; children: React.ReactNode; right?: React.ReactNode; size?: number; bd?: string}> = ({w = 860, h = 130, bg = '#fff', icon, children, right, size = 50, bd = S.ink}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 24, background: bg, border: `6px solid ${bd}`, borderRadius: 32, padding: '0 28px', whiteSpace: 'nowrap', overflow: 'hidden'}}>{icon}<Tx size={size}>{children}</Tx>{right && <div style={{marginLeft: 'auto', display: 'flex', alignItems: 'center'}}>{right}</div>}</div>
);
export const LineP: React.FC<{x?: number; y: number; g: number; rot?: number} & React.ComponentProps<typeof Line>> = ({x = 100, y, g, rot = 0.4, ...p}) => g < 0 ? null : <Pin x={x + (p.w ?? 860) / 2} y={y + (p.h ?? 130) / 2} r={32} anim={slap(g, 0, rot, 1.12)}><Line {...p} /></Pin>;
/** Big number with a small unit after it. */
export const Big: React.FC<{n: React.ReactNode; u?: string; size?: number; c?: string}> = ({n, u, size = 110, c = S.ink}) => <span style={{whiteSpace: 'nowrap'}}><Mo size={size} color={c}>{n}</Mo>{u && <Tx size={size * 0.46} style={{display: 'inline', marginLeft: size * 0.06}} color={c}>{u}</Tx>}</span>;
export const Mid: React.FC<{w: number; y: number; h?: number; children: React.ReactNode}> = ({w, y, h, children}) => <div style={{position: 'absolute', left: 0, top: y, width: w - 12, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, whiteSpace: 'nowrap'}}>{children}</div>;
export const Mono: React.FC<{size: number; color?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({size, color = S.ink, children, style}) => <span style={{fontFamily: FONT_MONO, fontWeight: 800, fontSize: size, color, whiteSpace: 'nowrap', letterSpacing: -size * 0.02, ...style}}>{children}</span>;
/** A press button; `on`: just pressed. */
export const Btn: React.FC<{w?: number; h?: number; c?: string; on?: boolean; size?: number; children: React.ReactNode}> = ({w = 260, h = 120, c = C.guard, on, size = 46, children}) => <div style={{position: 'relative', width: w, height: h + 14}}><div style={{position: 'absolute', left: 0, top: 14, width: w, height: h, borderRadius: 30, background: S.ink}} /><div style={{position: 'absolute', left: 0, top: on ? 10 : 0, width: w, height: h, boxSizing: 'border-box', borderRadius: 30, background: on ? S.yellow : c, border: `6px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap'}}><Tx size={size}>{children}</Tx></div></div>;
/** A brick wall with an optional hole that opens with `hole` 0..1. */
export const Wall: React.FC<{w: number; h: number; c?: string; hole?: number}> = ({w, h, c = C.guard, hole = 0}) => { const rh = 46, bw = 104, rows = Math.floor(h / rh); return <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block', overflow: 'visible'}}><rect x="3" y="3" width={w - 6} height={h - 6} rx="14" fill={c} {...L} /><g {...L} strokeWidth={4}>{Array.from({length: rows}, (_, r) => <React.Fragment key={r}>{r > 0 && <path d={`M4 ${r * rh}H${w - 4}`} />}{Array.from({length: Math.ceil(w / bw)}, (_, k) => { const x = k * bw + (r % 2 ? bw / 2 : 0); return x > 14 && x < w - 14 ? <path key={k} d={`M${x} ${r * rh + 3}V${Math.min(h - 4, (r + 1) * rh)}`} /> : null; })}</React.Fragment>)}</g>{hole > 0 && <path transform={`translate(${w / 2} ${h / 2}) scale(${clamp01(hole)})`} d="M-70 -20L-40 -66L-8 -44L30 -72L48 -26L80 4L46 34L50 72L8 52L-34 70L-46 30L-84 18Z" fill="#FFF7E8" {...L} />}</svg>; };

// ------------------------------------------------------------------ section strips
const cells = (parts: readonly (readonly [string, string])[], cur: number, f: number, y: number, size: number, also: number[] = []) => (
  <Pin x={530} y={y} r={26} anim={slap(f, 2, 0, 1.08)}><div style={{display: 'flex', width: 860, background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 26, overflow: 'hidden', height: 76, boxSizing: 'border-box'}}>
    {parts.map(([n, c], i) => <div key={n} style={{flex: i === cur ? 1.25 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: i === cur || also.includes(i) ? c : i < cur ? '#FFFDF5' : C.idle, borderRight: i < parts.length - 1 ? `4px solid ${S.ink}` : undefined, whiteSpace: 'nowrap'}}><Tx size={i === cur ? size * 1.08 : size} color={i <= cur ? S.ink : S.greyDk}>{n}</Tx></div>)}
  </div></Pin>
);
/** The four ways it messes up on its own. */
export const Fails: React.FC<{cur: number; f: number; y?: number}> = ({cur, f, y = 502}) => cells([['只顾过关', '#E2DBFF'], ['手太勤', S.peach], ['嘴不严', S.mint], ['没干完', S.lemon]], cur, f, y, 38);
/** The three builds that keep outside text away from the tools. */
export const Builds: React.FC<{cur: number; f: number; y?: number; also?: number[]}> = ({cur, f, y = 502, also}) => cells([['给按钮', S.mint], ['先定步骤', S.lemon], ['两个模型', S.lilac]], cur, f, y, 42, also);
export {ease, clamp01, FONT_ST};
