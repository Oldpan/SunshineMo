// Parts for agent-data-shorts (从零搭 Agent, episode 8) on top of shared/sticker{sheet,cast,parts}.tsx.
// Two things run through the episode and keep their colour: 题 (a question sheet, lemon) and 做题过程 (a film strip, sky).
// Cast: unbranded `Robot` / `Person` wherever a paper's score or a real incident is told; the mascots only act out neutral
// parts (recording a demo, playing a customer, looking things up).
import React from 'react';
import {box, D, L} from '../../../shared/stickercast';
import {clamp01, ease, FONT_ST, makeSheets, Mo, Pin, S, SheetDef, slap, Tx as TxI} from '../../../shared/stickersheet';

export * from '../../../shared/stickersheet';
export * from '../../../shared/stickercast';
export * from '../../../shared/stickerparts';
// one text per line: the shared Tx is inline, so two in a row would run together
export const Tx: React.FC<React.ComponentProps<typeof TxI>> = ({style, ...p}) => <TxI {...p} style={{display: 'block', ...style}} />;

export const C = {q: S.lemon, run: S.sky, amt: S.lilac, up: '#5FD39A', upBg: '#DDF8EA', down: '#FF8A7E', downBg: '#FFE1DD', bot: '#B9C6DB', sub: '#5F5778'} as const;

// ------------------------------------------------------------------ papers
const st = (c: string, w = 5) => ({fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
const DEFS = {
  exam: {bg: '#FFE0D6', line: 'rgba(190,50,20,0.14)', tile: 124, pat: (c) => <g {...st(c)}><path d="M12 8H52L66 22V74H12ZM24 34H54M24 48H54M24 62H42" /><path d="M88 98L98 108L116 86" /></g>},
  desk: {bg: '#D3ECFF', line: 'rgba(20,90,160,0.14)', tile: 124, pat: (c) => <g {...st(c)}><rect x="8" y="14" width="74" height="46" rx="8" /><path d="M20 14V24M38 14V24M56 14V24M20 50V60M38 50V60M56 50V60" /><circle cx="102" cy="98" r="8" /></g>},
  dig: {bg: '#F3E2C2', line: 'rgba(120,75,15,0.15)', tile: 124, pat: (c) => <g {...st(c)}><path d="M14 64L44 34M36 26L52 42M44 34Q62 10 74 12Q74 28 52 42" /><path d="M86 104L96 90L110 94L114 108Z" /></g>},
  make: {bg: '#E2DBFF', line: 'rgba(70,40,170,0.13)', tile: 124, pat: (c) => <g {...st(c)}><path d="M12 60L42 30Q36 12 54 8L52 22L62 32L76 30Q72 48 54 42L24 72Z" /><circle cx="98" cy="98" r="10" /></g>},
  check: {bg: '#D9F4E0', line: 'rgba(20,110,70,0.15)', tile: 120, pat: (c) => <g {...st(c)}><rect x="10" y="10" width="46" height="46" rx="10" /><path d="M20 34L30 44L48 22" /><path d="M80 92H108M94 78V106" /></g>},
  level: {bg: '#FFF0A8', line: 'rgba(125,95,0,0.15)', tile: 124, pat: (c) => <g {...st(c)}><path d="M12 66V50M30 66V38M48 66V24M66 66V10" /><circle cx="98" cy="98" r="8" /></g>},
  audit: {bg: '#233056', line: 'rgba(160,195,255,0.13)', tile: 124, pat: (c) => <g {...st(c)}><path d="M8 38Q38 8 68 38Q38 68 8 38Z" /><circle cx="38" cy="38" r="9" /><path d="M92 92L108 108M108 92L92 108" /></g>, dark: true},
  fail: {bg: '#FFD9E3', line: 'rgba(170,30,80,0.13)', tile: 120, pat: (c) => <g {...st(c)}><path d="M12 12L36 36M36 12L12 36" /><path d="M56 88H74V74H92V60H110" /></g>},
  few: {bg: '#CDEFF0', line: 'rgba(10,100,110,0.15)', tile: 124, pat: (c) => <><circle cx="24" cy="24" r="9" fill={c} />{[0, 1, 2].map((i) => [0, 1, 2].map((j) => <circle key={`${i}${j}`} cx={74 + i * 16} cy={74 + j * 16} r="5" fill={c} />))}</>},
  both: {bg: '#3A2552', line: 'rgba(230,190,255,0.12)', tile: 124, pat: (c) => <g {...st(c)}><path d="M40 10V66M22 66H58M12 20H68M12 20L4 42H20ZM68 20L60 42H76Z" /><circle cx="100" cy="98" r="8" /></g>, dark: true},
  cream: {bg: '#FFF1D6', line: 'rgba(43,33,64,0.09)', pat: (c) => <><circle cx="24" cy="24" r="8" fill={c} /><circle cx="72" cy="72" r="8" fill={c} /></>},
} satisfies Record<string, SheetDef>;
export type SheetId = keyof typeof DEFS;
export const {Sheet, SheetPattern, SHEETS} = makeSheets<SheetId>('d_', DEFS);

// ------------------------------------------------------------------ 题
/** A small question sheet, drawn as an icon. `mark`: right / wrong stamp. */
export const QI: React.FC<D & {c?: string; mark?: 'ok' | 'bad' | null; p?: number; t?: string}> = ({w = 100, c = S.lemon, mark, p = 1, t = '题'}) => box(w, 100, 120, <>
  <path d="M10 8H66L92 34V112H10Z" fill={mark === 'bad' ? C.down : mark === 'ok' ? C.up : c} {...L} /><path d="M66 8V34H92" fill="none" {...L} strokeWidth={5} />
  <text x="48" y="80" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize={46} fill={S.ink}>{t}</text>
  {mark && <g transform={`translate(78 98) scale(${0.5 + 0.5 * clamp01(p)})`}><circle r="22" fill={mark === 'ok' ? S.green : S.tomato} stroke="#fff" strokeWidth={5} />{mark === 'ok' ? <path d="M-9 1L-2 8L10 -7" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /> : <path d="M-7 -7L7 7M7 -7L-7 7" stroke="#fff" strokeWidth={6} strokeLinecap="round" />}</g>}
</>);
/** A pile of question sheets, for "a lot of questions". */
export const Pile: React.FC<{w?: number; n?: number; c?: string}> = ({w = 180, n = 5, c = S.lemon}) => (
  <div style={{position: 'relative', width: w, height: w * 1.2 + (n - 1) * w * 0.09}}>{Array.from({length: n}, (_, i) => <div key={i} style={{position: 'absolute', left: (i % 2 ? 1 : -1) * w * 0.03, top: (n - 1 - i) * w * 0.09, transform: `rotate(${[-4, 3, -2, 5, -3, 2][i % 6]}deg)`}}><QI w={w} c={i % 2 ? '#FFF3B8' : c} t={i === n - 1 ? '题' : ''} /></div>)}</div>
);

// ------------------------------------------------------------------ 做题过程
type K = 'think' | 'do' | 'see' | 'ok' | 'bad' | 'plain';
const GLYPH: Record<K, React.ReactNode> = {
  think: <><path d="M16 34Q16 14 40 14Q64 14 64 34Q64 52 40 52L28 64V50Q16 46 16 34Z" fill="#fff" {...L} strokeWidth={5} /><path d="M30 33H50" {...L} strokeWidth={5} /></>,
  do: <><path d="M22 14L60 40L42 44L52 64L42 68L33 48L20 60Z" fill="#fff" {...L} strokeWidth={5} /></>,
  see: <><path d="M10 40Q40 10 70 40Q40 70 10 40Z" fill="#fff" {...L} strokeWidth={5} /><circle cx="40" cy="40" r="10" fill={S.ink} /></>,
  ok: <path d="M18 42L34 58L64 22" fill="none" stroke={S.green} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />,
  bad: <path d="M22 22L58 58M58 22L22 58" fill="none" stroke={S.tomato} strokeWidth={11} strokeLinecap="round" />,
  plain: <path d="M18 30H62M18 46H50" {...L} stroke={S.greyDk} strokeWidth={7} />,
};
export const StepI: React.FC<{k: K; w?: number; bg?: string; off?: boolean}> = ({k, w = 100, bg = '#fff', off}) => <div style={{width: w, height: w, boxSizing: 'border-box', background: off ? 'transparent' : bg, border: `${Math.max(4, w * 0.055)}px ${off ? 'dashed' : 'solid'} ${off ? S.greyDk : S.ink}`, borderRadius: w * 0.2, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{!off && <svg width={w * 0.8} height={w * 0.8} viewBox="0 0 80 80">{GLYPH[k]}</svg>}</div>;
/** One whole attempt as a strip of film. `st`: one entry per step. `g`: frames since the steps began to land. */
export const Film: React.FC<{steps: {k: K; bg?: string; off?: boolean}[]; w?: number; g?: number; step?: number; c?: string}> = ({steps, w = 100, g = 99, step = 3, c = C.run}) => {
  const holes = (
    <div style={{display: 'flex', justifyContent: 'space-around', padding: '0 6px'}}>{steps.flatMap((_, i) => [0, 1].map((j) => <div key={`${i}${j}`} style={{width: w * 0.16, height: w * 0.11, borderRadius: 4, background: '#fff', opacity: 0.85}} />))}</div>
  );
  return (
    <div style={{display: 'inline-block', background: c, border: `6px solid ${S.ink}`, borderRadius: 18, padding: `${w * 0.09}px ${w * 0.1}px`}}>
      {holes}<div style={{display: 'flex', gap: w * 0.09, margin: `${w * 0.08}px 0`}}>{steps.map((s, i) => <div key={i} style={slap(g, i * step, 0, 1.25)}><StepI {...s} w={w} /></div>)}</div>{holes}
    </div>
  );
};
export const FilmP: React.FC<{x: number; y: number; anim?: React.CSSProperties} & React.ComponentProps<typeof Film>> = ({x, y, anim, ...p}) => <Pin x={x} y={y} r={18} anim={anim}><Film {...p} /></Pin>;

// ------------------------------------------------------------------ props
/** Four tries at one question. `r`: 1 right, 0 wrong. */
export const Tries: React.FC<{r: (0 | 1)[]; g: number; s?: number; step?: number}> = ({r, g, s = 84, step = 5}) => <div style={{display: 'flex', gap: s * 0.2}}>{r.map((v, i) => { const k = g - i * step; return <div key={i} style={{width: s, height: s, borderRadius: s, boxSizing: 'border-box', border: `6px ${k >= 0 ? 'solid' : 'dashed'} ${k >= 0 ? S.ink : S.greyDk}`, background: k < 0 ? 'transparent' : v ? S.green : S.tomato, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{k >= 0 && <svg width={s * 0.55} height={s * 0.55} viewBox="-12 -12 24 24" style={{transform: `scale(${ease(k, 0, 6)})`}}>{v ? <path d="M-9 1L-2 8L10 -7" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /> : <path d="M-7 -7L7 7M7 -7L-7 7" stroke="#fff" strokeWidth={5} strokeLinecap="round" />}</svg>}</div>; })}</div>;
export const CamI: React.FC<D & {on?: boolean}> = ({w = 150, on}) => box(w, 150, 110, <><rect x="8" y="24" width="92" height="76" rx="14" fill={S.lilac} {...L} /><path d="M100 50L138 30V94L100 74Z" fill="#fff" {...L} /><circle cx="54" cy="62" r="20" fill="#fff" {...L} /><circle cx="84" cy="38" r="7" fill={on ? S.tomato : S.grey} stroke={S.ink} strokeWidth={4} /></>);
export const ShovelI: React.FC<D> = ({w = 120}) => box(w, 120, 150, <><path d="M60 14V84" {...L} strokeWidth={13} /><path d="M60 14V84" stroke="#C88A4A" strokeWidth={6} strokeLinecap="round" /><path d="M42 12H78" {...L} strokeWidth={13} /><path d="M34 82H86V104Q86 132 60 142Q34 132 34 104Z" fill={S.grey} {...L} /></>);
export const WrenchI: React.FC<D & {c?: string}> = ({w = 120, c = S.grey}) => box(w, 120, 120, <path d="M14 92L58 48Q50 22 78 10L74 34L88 48L112 42Q102 70 74 64L30 108Q14 116 10 104Q8 98 14 92Z" fill={c} {...L} />);
export const BugI: React.FC<D & {c?: string}> = ({w = 90, c = S.tomato}) => box(w, 100, 100, <><path d="M18 38L34 46M14 60H32M18 84L34 74M82 38L66 46M86 60H68M82 84L66 74" {...L} /><ellipse cx="50" cy="60" rx="24" ry="30" fill={c} {...L} /><path d="M50 32V90" {...L} strokeWidth={5} /><circle cx="50" cy="26" r="14" fill={S.ink} /></>);
export const StarI: React.FC<D & {c?: string}> = ({w = 80, c = S.yellow}) => box(w, 100, 100, <path d="M50 8L62 37L93 40L69 60L77 91L50 74L23 91L31 60L7 40L38 37Z" fill={c} {...L} />);
export const PhoneI: React.FC<D & {hot?: number}> = ({w = 150, hot = -1}) => box(w, 120, 190, <><rect x="8" y="8" width="104" height="174" rx="20" fill="#fff" {...L} /><path d="M46 20H74" {...L} strokeWidth={5} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={24 + (i % 2) * 40} y={36 + Math.floor(i / 2) * 42} width="32" height="32" rx="9" fill={i === hot ? S.tomato : [S.lemon, S.sky, S.mint, S.lilac, S.peach, S.pink][i]} {...L} strokeWidth={5} />)}</>);
/** Lines of code in a window body; `bad`: index of the broken line, `fix`: shown mended. */
export const Code: React.FC<{w: number; n?: number; bad?: number; fix?: boolean; h?: number}> = ({w, n = 5, bad = -1, fix, h = 22}) => <div style={{width: w}}>{Array.from({length: n}, (_, i) => <div key={i} style={{height: h, borderRadius: h / 2, background: i === bad ? (fix ? S.green : S.tomato) : '#C9C4D6', width: `${[78, 56, 88, 64, 72, 50, 82][i % 7]}%`, marginLeft: `${[0, 8, 8, 16, 8, 0, 8][i % 7]}%`, marginBottom: h * 0.75, border: i === bad ? `4px solid ${S.ink}` : undefined, boxSizing: 'border-box'}} />)}</div>;
/** A card row: icon, text, state on the right. */
export const Line: React.FC<{w?: number; h?: number; bg?: string; icon?: React.ReactNode; children: React.ReactNode; right?: React.ReactNode; size?: number}> = ({w = 860, h = 130, bg = '#fff', icon, children, right, size = 50}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 24, background: bg, border: `6px solid ${S.ink}`, borderRadius: 32, padding: '0 28px', whiteSpace: 'nowrap', overflow: 'hidden'}}>{icon}<Tx size={size}>{children}</Tx>{right && <div style={{marginLeft: 'auto'}}>{right}</div>}</div>
);
export const LineP: React.FC<{x?: number; y: number; g: number; rot?: number} & React.ComponentProps<typeof Line>> = ({x = 100, y, g, rot = 0.4, ...p}) => g < 0 ? null : <Pin x={x + (p.w ?? 860) / 2} y={y + (p.h ?? 130) / 2} r={32} anim={slap(g, 0, rot, 1.12)}><Line {...p} /></Pin>;
/** Big number with a small unit after it. */
export const Big: React.FC<{n: React.ReactNode; u?: string; size?: number; c?: string}> = ({n, u, size = 110, c = S.ink}) => <span style={{whiteSpace: 'nowrap'}}><Mo size={size} color={c}>{n}</Mo>{u && <Tx size={size * 0.46} style={{display: 'inline', marginLeft: 8}}>{u}</Tx>}</span>;

// ------------------------------------------------------------------ section strips
const cells = (parts: readonly (readonly [string, string])[], cur: number, f: number, y: number, size: number, dark?: boolean) => (
  <Pin x={530} y={y} r={26} anim={slap(f, 2, 0, 1.08)}><div style={{display: 'flex', width: 860, background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 26, overflow: 'hidden', height: 76, boxSizing: 'border-box'}}>
    {parts.map(([n, c], i) => <div key={n} style={{flex: i === cur ? 1.25 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: i === cur ? c : i < cur ? '#FFFDF5' : '#EFEBF7', borderRight: i < parts.length - 1 ? `4px solid ${S.ink}` : undefined}}><Tx size={i === cur ? size + 5 : size} color={i === cur ? S.ink : i < cur ? '#5F5778' : S.greyDk}>{n}</Tx></div>)}
  </div></Pin>
);
/** Four ways to get questions. */
export const Roads: React.FC<{cur: number; f: number; y?: number}> = ({cur, f, y = 502}) => cells([['请人录', S.mint], ['网上挖', S.peach], ['自己造', S.lemon], ['模型演', S.pink]], cur, f, y, 38);
/** Five things to do before training on them. */
export const Steps: React.FC<{cur: number; f: number; y?: number}> = ({cur, f, y = 502}) => cells([['验题', C.q], ['挑难度', C.q], ['查过程', C.run], ['做错的', C.run], ['多少够', C.amt]], cur, f, y, 36);
export {ease, clamp01, FONT_ST};
// one worked-through run as a small card, n of them stacked: stands for 做题过程 wherever a film strip is too long
export const Proc: React.FC<{w?: number; n?: number; c?: string}> = ({w = 130, n = 1, c = C.run}) => <div style={{position: 'relative', width: w + (n - 1) * 12, height: w * 1.1 + (n - 1) * 12}}>{Array.from({length: n}, (_, i) => <div key={i} style={{position: 'absolute', left: (n - 1 - i) * 12, top: i * 12, width: w, height: w * 1.1, boxSizing: 'border-box', background: c, border: `5px solid ${S.ink}`, borderRadius: 20, display: 'grid', gridTemplateColumns: 'repeat(2, auto)', gap: w * 0.06, justifyContent: 'center', alignContent: 'center'}}>{(['think', 'do', 'see', 'ok'] as const).map((k) => <StepI key={k} k={k} w={w * 0.34} />)}</div>)}</div>;
