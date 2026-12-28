// Parts for agent-eval-shorts (从零搭 Agent, episode 9) on top of shared/sticker{sheet,cast,parts}.tsx.
// Colours that stay put: the four parts of an exam (题目 lemon, 场地 sky, 判分 mint, 规矩 pink) and the three judges
// (程序 sky-grey, 人 peach, 模型 lilac). Two agents that are only compared are 甲 yellow and 乙 blue.
// Cast: unbranded `Robot` / `Person` wherever a score, a judge's bias or a cheat is told; the mascots only act out neutral
// parts (asking for a hotel, handing out the exam).
import React from 'react';
import {box, D, L} from '../../../shared/stickercast';
import {clamp01, ease, FONT_MONO, FONT_ST, makeSheets, Mo, Pin, S, SheetDef, slap, Tx as TxI} from '../../../shared/stickersheet';

export * from '../../../shared/stickersheet';
export * from '../../../shared/stickercast';
export * from '../../../shared/stickerparts';
// one text per line: the shared Tx is inline, so two in a row would run together
export const Tx: React.FC<React.ComponentProps<typeof TxI>> = ({style, ...p}) => <TxI {...p} style={{display: 'block', ...style}} />;

export const C = {q: S.lemon, env: S.sky, score: S.mint, rule: S.pink, code: '#C9D6EE', human: S.peach, model: S.lilac, a: S.yellow, b: '#8CC4FF', up: '#5FD39A', upBg: '#DDF8EA', down: '#FF8A7E', downBg: '#FFE1DD', sub: '#5F5778'} as const;

// ------------------------------------------------------------------ papers
const st = (c: string, w = 5) => ({fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
const DEFS = {
  air: {bg: '#CFE9FF', line: 'rgba(20,90,160,0.15)', tile: 128, pat: (c) => <g {...st(c)}><path d="M10 44L64 30Q74 28 74 36Q74 42 66 44L48 49L34 70L26 72L32 53L18 56L12 62L6 63Z" /><path d="M78 100Q80 88 92 90Q98 80 108 88Q120 88 118 100Z" /></g>},
  exam: {bg: '#FFF0A8', line: 'rgba(125,95,0,0.15)', tile: 124, pat: (c) => <g {...st(c)}><path d="M12 8H52L66 22V74H12ZM24 34H54M24 48H54M24 62H42" /><path d="M88 98L98 108L116 86" /></g>},
  end: {bg: '#D9F4E0', line: 'rgba(20,110,70,0.15)', tile: 128, pat: (c) => <g {...st(c)}><path d="M10 66V20M10 50H70V66M22 50V38H40Q52 38 54 50" /><circle cx="98" cy="96" r="11" /><path d="M106 104L118 116" /></g>},
  code: {bg: '#233056', line: 'rgba(160,195,255,0.13)', tile: 124, pat: (c) => <g {...st(c)}><path d="M24 16L8 38L24 60M54 16L70 38L54 60M46 12L32 64" /><path d="M92 98H112" /></g>, dark: true},
  judge: {bg: '#E2DBFF', line: 'rgba(70,40,170,0.13)', tile: 128, pat: (c) => <g {...st(c)}><path d="M40 10V66M22 66H58M12 20H68M12 20L4 42H20ZM68 20L60 42H76Z" /><circle cx="102" cy="100" r="9" /></g>},
  bias: {bg: '#FFD9E3', line: 'rgba(170,30,80,0.13)', tile: 128, pat: (c) => <g {...st(c)}><path d="M40 12V66M22 66H58M12 32L68 14M12 32L4 54H20ZM68 14L60 36H76Z" /><path d="M94 94L112 106M112 94L94 106" /></g>},
  fix: {bg: '#CDEFF0', line: 'rgba(10,100,110,0.15)', tile: 124, pat: (c) => <g {...st(c)}><path d="M12 60L42 30Q36 12 54 8L52 22L62 32L76 30Q72 48 54 42L24 72Z" /><path d="M88 98L98 108L116 86" /></g>},
  runs: {bg: '#FFE0C2', line: 'rgba(170,80,10,0.15)', tile: 124, pat: (c) => <><rect x="10" y="10" width="54" height="54" rx="13" {...st(c)} />{[[24, 24], [50, 24], [37, 37], [24, 50], [50, 50]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="4.5" fill={c} />)}<rect x="84" y="84" width="30" height="30" rx="8" {...st(c)} /><circle cx="99" cy="99" r="4.5" fill={c} /></>},
  noise: {bg: '#3A2552', line: 'rgba(230,190,255,0.12)', tile: 128, pat: (c) => <g {...st(c)}><path d="M8 40Q22 6 36 40T64 40T92 40" /><path d="M104 84V118M96 84H112M96 118H112" /></g>, dark: true},
  own: {bg: '#FFE3DA', line: 'rgba(190,50,20,0.13)', tile: 124, pat: (c) => <g {...st(c)}><path d="M12 70L18 48L56 10L72 26L34 64ZM48 18L64 34" /><path d="M90 100H114M90 112H106" /></g>},
  old: {bg: '#DCE8D0', line: 'rgba(60,90,30,0.15)', tile: 124, pat: (c) => <g {...st(c)}><path d="M16 10H60M16 70H60M22 10Q22 32 38 40Q54 48 54 70M54 10Q54 32 38 40Q22 48 22 70" /><circle cx="100" cy="100" r="9" /></g>},
  cream: {bg: '#FFF1D6', line: 'rgba(43,33,64,0.09)', pat: (c) => <><circle cx="24" cy="24" r="8" fill={c} /><circle cx="72" cy="72" r="8" fill={c} /></>},
} satisfies Record<string, SheetDef>;
export type SheetId = keyof typeof DEFS;
export const {Sheet, SheetPattern, SHEETS} = makeSheets<SheetId>('e_', DEFS);

// ------------------------------------------------------------------ paper things
/** An exam sheet: written lines, or empty when `blank`. `mark`: right / wrong stamp. */
export const Paper: React.FC<D & {c?: string; blank?: boolean; mark?: 'ok' | 'bad' | null; p?: number; t?: string}> = ({w = 120, c = '#fff', blank, mark, p = 1, t}) => box(w, 100, 124, <>
  <path d="M10 8H68L92 32V116H10Z" fill={mark === 'bad' ? C.downBg : mark === 'ok' ? C.upBg : c} {...L} /><path d="M68 8V32H92" fill="none" {...L} strokeWidth={5} />
  {t ? <text x="50" y="82" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize={t.length > 1 ? 32 : 46} fill={S.ink}>{t}</text> : blank ? <path d="M26 52H76M26 70H76M26 88H58" {...L} stroke={S.grey} strokeWidth={4} strokeDasharray="3 10" /> : <path d="M26 52H74M26 70H66M26 88H72" {...L} strokeWidth={6} />}
  {mark && <g transform={`translate(80 104) scale(${0.5 + 0.5 * clamp01(p)})`}><circle r="22" fill={mark === 'ok' ? S.green : S.tomato} stroke="#fff" strokeWidth={5} />{mark === 'ok' ? <path d="M-9 1L-2 8L10 -7" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /> : <path d="M-7 -7L7 7M7 -7L-7 7" stroke="#fff" strokeWidth={6} strokeLinecap="round" />}</g>}
</>);
export const Stack: React.FC<{w?: number; n?: number; c?: string}> = ({w = 150, n = 4, c = S.lemon}) => (
  <div style={{position: 'relative', width: w, height: w * 1.24 + (n - 1) * w * 0.09}}>{Array.from({length: n}, (_, i) => <div key={i} style={{position: 'absolute', left: (i % 2 ? 1 : -1) * w * 0.03, top: (n - 1 - i) * w * 0.09, transform: `rotate(${[-4, 3, -2, 5, -3, 2][i % 6]}deg)`}}><Paper w={w} c={i % 2 ? '#FFF7CF' : c} /></div>)}</div>
);
/** One answer from a contestant: its name and `n` lines of text. */
export const Answer: React.FC<{t: string; n?: number; w?: number; c?: string; h?: number; hot?: boolean; ts?: number}> = ({t, n = 3, w = 250, c = '#fff', h, hot, ts = w * 0.17}) => <div style={{width: w, height: h, boxSizing: 'border-box', background: c, border: `6px solid ${hot ? S.tomato : S.ink}`, borderRadius: 28, padding: '14px 22px 18px'}}><Tx size={ts}>{t}</Tx>{Array.from({length: n}, (_, i) => <div key={i} style={{height: 13, borderRadius: 8, background: '#C9C4D6', marginTop: 13, width: `${[92, 78, 96, 64, 88, 72][i % 6]}%`}} />)}</div>;

// ------------------------------------------------------------------ props
export const PlaneI: React.FC<D & {c?: string}> = ({w = 170, c = '#fff'}) => box(w, 150, 100, <><path d="M14 58L6 28L24 30L38 48L70 44L48 10L68 10L100 40L128 36Q146 36 146 48Q146 58 130 62L30 78Q18 78 14 58Z" fill={c} {...L} /><path d="M56 62L30 94L50 94L88 56Z" fill={S.sky} {...L} /></>);
export const TicketI: React.FC<D & {c?: string}> = ({w = 260, c = S.lemon}) => box(w, 200, 104, <><path d="M8 10H192V38Q178 40 178 52Q178 64 192 66V94H8V66Q22 64 22 52Q22 40 8 38Z" fill={c} {...L} /><path d="M140 16V88" {...L} strokeWidth={5} strokeDasharray="9 11" /><path d="M40 34H116M40 52H102M40 70H110" {...L} strokeWidth={6} /></>);
export const BedI: React.FC<D & {c?: string}> = ({w = 170, c = S.sky}) => box(w, 150, 100, <><path d="M12 14V92M12 74H138M138 52V92" {...L} strokeWidth={9} /><rect x="12" y="46" width="126" height="28" rx="8" fill={c} {...L} /><rect x="22" y="28" width="38" height="22" rx="9" fill="#fff" {...L} /></>);
export const WhistleI: React.FC<D & {c?: string}> = ({w = 150, c = S.tomato}) => box(w, 150, 110, <><path d="M72 26H140V52H112Q114 96 72 98Q28 98 28 60Q28 26 72 26Z" fill={c} {...L} /><circle cx="70" cy="62" r="16" fill="#fff" {...L} /><path d="M28 60L8 44" {...L} strokeWidth={5} /><path d="M92 12V2M112 12L118 4M72 12L66 4" {...L} strokeWidth={5} /></>);
export const DiceI: React.FC<D & {n?: number; c?: string}> = ({w = 110, n = 5, c = '#fff'}) => box(w, 100, 100, <><rect x="10" y="10" width="80" height="80" rx="20" fill={c} {...L} />{([[], [[50, 50]], [[32, 32], [68, 68]], [[32, 32], [50, 50], [68, 68]], [[32, 32], [68, 32], [32, 68], [68, 68]], [[32, 32], [68, 32], [50, 50], [32, 68], [68, 68]], [[32, 30], [68, 30], [32, 50], [68, 50], [32, 70], [68, 70]]] as number[][][])[n].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="8" fill={S.ink} />)}</>);
/** A memory stick; `n` chips lit. */
export const MemI: React.FC<D & {n?: number}> = ({w = 240, n = 2}) => box(w, 220, 90, <><path d="M8 12H212V66H196V80H24V66H8Z" fill="#7FCFA6" {...L} />{[0, 1, 2, 3].map((i) => <rect key={i} x={24 + i * 46} y="24" width="34" height="30" rx="6" fill={i < n ? S.ink : '#fff'} {...L} strokeWidth={5} />)}<path d="M40 80V68M62 80V68M84 80V68M126 80V68M148 80V68M170 80V68" {...L} strokeWidth={5} /></>);
export const PencilI: React.FC<D & {c?: string}> = ({w = 130, c = S.yellow}) => box(w, 120, 120, <><path d="M12 108L22 76L82 16L104 38L44 98Z" fill={c} {...L} /><path d="M12 108L22 76L44 98Z" fill="#fff" {...L} /><path d="M70 28L92 50" {...L} /></>);
/** Three lit marks above a robot that is asleep. */
export const Zzz: React.FC<{f: number; s?: number}> = ({f, s = 60}) => <div style={{position: 'relative', width: s * 2, height: s * 2}}>{[0, 1, 2].map((i) => <span key={i} style={{position: 'absolute', left: i * s * 0.55, bottom: i * s * 0.6, fontFamily: FONT_ST, fontWeight: 900, fontSize: s * (0.6 + i * 0.22), color: S.ink, opacity: 0.35 + 0.65 * (Math.sin(f / 12 - i) > 0 ? 1 : 0)}}>z</span>)}</div>;

// ------------------------------------------------------------------ right / wrong
export const Dot1: React.FC<{v: 0 | 1 | null; s?: number; g?: number; dim?: boolean}> = ({v, s = 84, g = 99, dim}) => <div style={{width: s, height: s, flex: 'none', borderRadius: s, boxSizing: 'border-box', border: `${Math.max(4, s * 0.07)}px ${v !== null && g >= 0 ? 'solid' : 'dashed'} ${v !== null && g >= 0 ? S.ink : S.greyDk}`, background: v === null || g < 0 ? 'transparent' : v ? S.green : S.tomato, opacity: dim ? 0.3 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{v !== null && g >= 0 && <svg width={s * 0.55} height={s * 0.55} viewBox="-12 -12 24 24" style={{transform: `scale(${ease(g, 0, 6)})`}}>{v ? <path d="M-9 1L-2 8L10 -7" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /> : <path d="M-7 -7L7 7M7 -7L-7 7" stroke="#fff" strokeWidth={5} strokeLinecap="round" />}</svg>}</div>;
export const Tries: React.FC<{r: (0 | 1)[]; g: number; s?: number; step?: number; gap?: number}> = ({r, g, s = 84, step = 5, gap}) => <div style={{display: 'flex', gap: gap ?? s * 0.2}}>{r.map((v, i) => <Dot1 key={i} v={v} s={s} g={g - i * step} />)}</div>;

// ------------------------------------------------------------------ cards
/** A card row: icon, text, state on the right. */
export const Line: React.FC<{w?: number; h?: number; bg?: string; icon?: React.ReactNode; children: React.ReactNode; right?: React.ReactNode; size?: number}> = ({w = 860, h = 130, bg = '#fff', icon, children, right, size = 50}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 24, background: bg, border: `6px solid ${S.ink}`, borderRadius: 32, padding: '0 28px', whiteSpace: 'nowrap', overflow: 'hidden'}}>{icon}<Tx size={size}>{children}</Tx>{right && <div style={{marginLeft: 'auto'}}>{right}</div>}</div>
);
export const LineP: React.FC<{x?: number; y: number; g: number; rot?: number} & React.ComponentProps<typeof Line>> = ({x = 100, y, g, rot = 0.4, ...p}) => g < 0 ? null : <Pin x={x + (p.w ?? 860) / 2} y={y + (p.h ?? 130) / 2} r={32} anim={slap(g, 0, rot, 1.12)}><Line {...p} /></Pin>;
/** Big number with a small unit after it. */
export const Big: React.FC<{n: React.ReactNode; u?: string; size?: number; c?: string}> = ({n, u, size = 110, c = S.ink}) => <span style={{whiteSpace: 'nowrap'}}><Mo size={size} color={c}>{n}</Mo>{u && <Tx size={size * 0.46} style={{display: 'inline', marginLeft: 8}}>{u}</Tx>}</span>;
export const Mid: React.FC<{w: number; y: number; h?: number; children: React.ReactNode}> = ({w, y, h, children}) => <div style={{position: 'absolute', left: 0, top: y, width: w - 12, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap'}}>{children}</div>;
/** Lines of code in a window body. */
export const Code: React.FC<{w: number; n?: number; h?: number}> = ({w, n = 5, h = 22}) => <div style={{width: w}}>{Array.from({length: n}, (_, i) => <div key={i} style={{height: h, borderRadius: h / 2, background: '#C9C4D6', width: `${[78, 56, 88, 64, 72, 50, 82][i % 7]}%`, marginLeft: `${[0, 8, 8, 16, 8, 0, 8][i % 7]}%`, marginBottom: h * 0.75}} />)}</div>;
export const WinCode: React.FC<{w: number}> = ({w}) => <Code w={w} n={3} h={12} />;
export const Mono: React.FC<{size: number; color?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({size, color = S.ink, children, style}) => <span style={{fontFamily: FONT_MONO, fontWeight: 800, fontSize: size, color, whiteSpace: 'nowrap', letterSpacing: -size * 0.02, ...style}}>{children}</span>;

// ------------------------------------------------------------------ section strips
const cells = (parts: readonly (readonly [string, string])[], cur: number, f: number, y: number, size: number) => (
  <Pin x={530} y={y} r={26} anim={slap(f, 2, 0, 1.08)}><div style={{display: 'flex', width: 860, background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 26, overflow: 'hidden', height: 76, boxSizing: 'border-box'}}>
    {parts.map(([n, c], i) => <div key={n} style={{flex: i === cur ? 1.25 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: i === cur ? c : i < cur ? '#FFFDF5' : '#EFEBF7', borderRight: i < parts.length - 1 ? `4px solid ${S.ink}` : undefined}}><Tx size={i === cur ? size + 5 : size} color={i === cur ? S.ink : i < cur ? C.sub : S.greyDk}>{n}</Tx></div>)}
  </div></Pin>
);
/** Who does the judging. */
export const Judges: React.FC<{cur: number; f: number; y?: number}> = ({cur, f, y = 502}) => cells([['程序判', C.code], ['请人判', C.human], ['模型判', C.model]], cur, f, y, 42);
export {ease, clamp01, FONT_ST};
