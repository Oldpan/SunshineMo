// Parts for agent-optimize-shorts (从零搭 Agent, episode 7) on top of shared/sticker{sheet,cast,parts}.tsx.
// Cast: `Robot` in blue-grey is the small model, `Robot` in yellow the strong one (both stand for named models with real
// scores, so no mascot next to them). Clawd, Muse and the Dots only play roles: learning chess, writing the mail, checking.
// One prop runs through the episode: the 20 mails of the exam (`Mails`), 11 right at first and 20 at the end.
// Colours: 提示词 lemon, 训练 sky, 交给 Agent lilac; right green, wrong red.
import React from 'react';
import {box, D, L, Robot} from '../../../shared/stickercast';
import {clamp01, ease, FONT_ST, makeSheets, Mo, Pin, S, SheetDef, slap, Tx} from '../../../shared/stickersheet';

export * from '../../../shared/stickersheet';
export * from '../../../shared/stickercast';
export * from '../../../shared/stickerparts';

export const C = {prompt: S.lemon, train: S.sky, agent: S.lilac, up: '#5FD39A', down: '#FF8A7E', small: '#B9C6DB', big: S.yellow} as const;

// ------------------------------------------------------------------ papers
const st = (c: string, w = 5) => ({fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
const DEFS = {
  mail: {bg: '#CFE8FF', line: 'rgba(20,80,160,0.14)', tile: 124, pat: (c) => <g {...st(c)}><path d="M8 14H72V58H8ZM8 16L40 40L72 16" /><circle cx="98" cy="96" r="8" /></g>},
  kit: {bg: '#FFF0A8', line: 'rgba(120,90,0,0.14)', tile: 120, pat: (c) => <g {...st(c)}><path d="M8 26H68V62H8ZM26 26V14H50V26M8 42H68" /><path d="M88 98H108M98 88V108" /></g>},
  dice: {bg: '#FFD9E6', line: 'rgba(170,30,90,0.13)', tile: 124, pat: (c) => <><rect x="10" y="10" width="50" height="50" rx="12" {...st(c)} /><circle cx="25" cy="25" r="5" fill={c} /><circle cx="45" cy="45" r="5" fill={c} /><circle cx="35" cy="35" r="5" fill={c} /><circle cx="96" cy="96" r="7" fill={c} /></>},
  card: {bg: '#D8F3DF', line: 'rgba(20,100,70,0.15)', tile: 124, pat: (c) => <g {...st(c)}><rect x="8" y="20" width="44" height="54" rx="8" /><path d="M24 8H68V60" /><path d="M20 46L28 54L42 36" /><circle cx="98" cy="98" r="7" /></g>},
  red: {bg: '#FFE3D3', line: 'rgba(200,50,20,0.15)', tile: 120, pat: (c) => <g {...st(c)}><path d="M10 10L34 34M34 10L10 34" /><path d="M62 66L74 78L98 50" /><path d="M8 92H46" /></g>},
  pool: {bg: '#12395A', line: 'rgba(150,215,255,0.13)', tile: 124, pat: (c) => <g {...st(c)}><path d="M12 62V44H30V62M34 62V20H52V62M56 62V34H74V62" /><path d="M92 102L102 90L112 102" /></g>, dark: true},
  school: {bg: '#DDD6FF', line: 'rgba(60,30,150,0.12)', tile: 124, pat: (c) => <g {...st(c)}><path d="M8 26L42 10L76 26L42 42ZM22 34V54Q42 66 62 54V34M76 26V48" /><circle cx="100" cy="98" r="7" /></g>},
  chess: {bg: '#F6E6C8', line: 'rgba(120,80,20,0.12)', tile: 128, pat: (c) => <><rect x="0" y="0" width="64" height="64" fill={c} /><rect x="64" y="64" width="64" height="64" fill={c} /></>},
  loop: {bg: '#2B2450', line: 'rgba(200,185,255,0.12)', tile: 124, pat: (c) => <g {...st(c)}><path d="M20 40A24 24 0 1 1 34 62M34 62L22 56M34 62L30 74" /><path d="M92 92L108 108M108 92L92 108" /></g>, dark: true},
  cream: {bg: '#FFF1D6', line: 'rgba(43,33,64,0.09)', pat: (c) => <><circle cx="24" cy="24" r="8" fill={c} /><circle cx="72" cy="72" r="8" fill={c} /></>},
} satisfies Record<string, SheetDef>;
export type SheetId = keyof typeof DEFS;
export const {Sheet, SheetPattern, SHEETS} = makeSheets<SheetId>('o_', DEFS);

// ------------------------------------------------------------------ mails and the exam
export const Mail: React.FC<D & {c?: string; mark?: 'ok' | 'bad' | null; p?: number}> = ({w = 110, c = '#fff', mark, p = 1}) => box(w, 110, 84, <>
  <rect x="6" y="8" width="98" height="68" rx="10" fill={mark === 'ok' ? C.up : mark === 'bad' ? C.down : c} {...L} /><path d="M8 14L55 48L102 14" fill="none" {...L} strokeWidth={5} />
  {mark && <g transform={`translate(80 58) scale(${0.5 + 0.5 * clamp01(p)})`}><circle r="21" fill={mark === 'ok' ? S.green : S.tomato} stroke="#fff" strokeWidth={5} />{mark === 'ok' ? <path d="M-9 1L-2 8L10 -7" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /> : <path d="M-7 -7L7 7M7 -7L-7 7" stroke="#fff" strokeWidth={6} strokeLinecap="round" />}</g>}
</>);
/** Which of the 20 the small model misses at first (9 of them; the deck gives only the count, so the places are ours). */
const MISS = [1, 4, 5, 8, 10, 13, 14, 17, 19];
/** The 20 exam mails as a 5×4 grid. `g`: frames since marking began (<0 = unmarked). `all`: every one right. */
export const Mails: React.FC<{g: number; all?: boolean; w?: number; gap?: number; step?: number; cols?: number}> = ({g, all, w = 130, gap = 22, step = 1.6, cols = 5}) => (
  <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${w}px)`, gap: `${gap * 0.8}px ${gap}px`}}>
    {Array.from({length: 20}, (_, i) => { const k = g - i * step; return <Mail key={i} w={w} mark={k < 0 ? null : all || !MISS.includes(i) ? 'ok' : 'bad'} p={k / 5} />; })}
  </div>
);
export const MailsP: React.FC<{x: number; y: number; anim?: React.CSSProperties} & React.ComponentProps<typeof Mails>> = ({x, y, anim, ...p}) => <Pin x={x} y={y} o={3} anim={anim}><Mails {...p} /></Pin>;
/** Big n/20. */
export const Of20: React.FC<{n: React.ReactNode; size?: number; c?: string; d?: number}> = ({n, size = 120, c = S.ink, d = 20}) => <div style={{display: 'flex', alignItems: 'baseline', whiteSpace: 'nowrap'}}><Mo size={size} color={c}>{n}</Mo><Mo size={size * 0.5} color={S.greyDk} style={{marginLeft: 10}}>/{d}</Mo></div>;

/** One answer: field name, value, right or wrong. */
export const Field: React.FC<{k: string; v?: React.ReactNode; ok?: boolean | null; w?: number; h?: number; size?: number; g?: number}> = ({k, v, ok = null, w = 400, h = 96, size = 46, g = 99}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', display: 'flex', alignItems: 'center', background: ok === false ? '#FFE1DD' : ok ? '#DDF8EA' : '#fff', border: `5px ${v == null ? 'dashed' : 'solid'} ${v == null ? S.greyDk : S.ink}`, borderRadius: 22, padding: '0 20px', whiteSpace: 'nowrap', overflow: 'hidden'}}>
    <Tx size={size * 0.74} color="#5F5778" style={{width: size * 1.9, flex: 'none'}}>{k}</Tx>{v != null && <span style={{opacity: ease(g, 0, 6)}}><Mo size={size} color={ok === false ? '#A31212' : S.ink}>{v}</Mo></span>}
    {ok != null && <div style={{marginLeft: 'auto', width: size, height: size, borderRadius: size, background: ok ? S.green : S.tomato, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ease(g, 0, 8)})`}}><svg width={size * 0.6} height={size * 0.6} viewBox="-12 -12 24 24">{ok ? <path d="M-9 1L-2 8L10 -7" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /> : <path d="M-7 -7L7 7M7 -7L-7 7" stroke="#fff" strokeWidth={5} strokeLinecap="round" />}</svg></div>}
  </div>
);

// ------------------------------------------------------------------ the prompt
/** The prompt as a sheet of paper. `lines`: texts, the ones from `hot` on are freshly added. `ghost`: number of blank lines after them. */
export const Prompt: React.FC<{w?: number; h?: number; lines: React.ReactNode[]; hot?: number; size?: number; t?: string; ghost?: number; mark?: number; c?: string}> = ({w = 400, h = 480, lines, hot = 99, size = 34, t = '提示词', ghost = 0, mark = 0, c = '#fff'}) => (
  <div style={{position: 'relative', width: w, height: h, boxSizing: 'border-box', background: c, border: `6px solid ${S.ink}`, borderRadius: 24, overflow: 'hidden'}}>
    <div style={{height: 62, background: C.prompt, borderBottom: `5px solid ${S.ink}`, display: 'flex', alignItems: 'center', paddingLeft: 24}}><Tx size={36}>{t}</Tx></div>
    <div style={{padding: '18px 22px'}}>
      {lines.map((l, i) => <div key={i} style={{display: 'inline-block', clear: 'both', float: 'left', background: i >= hot ? '#FFE98A' : 'transparent', borderRadius: 10, padding: '4px 8px', marginBottom: size * 0.24, whiteSpace: 'nowrap'}}><Tx size={size}>{l}</Tx></div>)}
      {Array.from({length: ghost}, (_, i) => <div key={i} style={{clear: 'both', height: 14, borderRadius: 7, background: [3, 9, 1, 12, 6, 15].indexOf(i) >= 0 && [3, 9, 1, 12, 6, 15].indexOf(i) < mark ? '#F2A900' : '#D8D2E6', width: `${[92, 78, 86, 64, 90, 72, 82, 58, 88, 70][i % 10]}%`, marginTop: 18}} />)}
    </div>
  </div>
);
export const PromptP: React.FC<{x: number; y: number; anim?: React.CSSProperties} & React.ComponentProps<typeof Prompt>> = ({x, y, anim, ...p}) => <Pin x={x} y={y} r={24} anim={anim}><Prompt {...p} /></Pin>;

// ------------------------------------------------------------------ models
export const SmallP: React.FC<{x: number; y: number; w?: number; f: number; mood?: 'ok' | 'busy' | 'dizzy'; anim?: React.CSSProperties; t?: string}> = ({x, y, w = 170, f, mood, anim, t}) => <><Pin x={x} y={y} anim={anim}><Robot w={w} f={f} mood={mood} c={C.small} /></Pin>{t && <Name x={x} y={y + w * 0.66} anim={anim}>{t}</Name>}</>;
export const BigP: React.FC<{x: number; y: number; w?: number; f: number; mood?: 'ok' | 'busy' | 'dizzy'; anim?: React.CSSProperties; t?: string}> = ({x, y, w = 230, f, mood, anim, t}) => <><Pin x={x} y={y} anim={anim}><Robot w={w} f={f} mood={mood} c={C.big} /></Pin>{t && <Name x={x} y={y + w * 0.64} bg={C.big} anim={anim}>{t}</Name>}</>;
export const Name: React.FC<{x: number; y: number; bg?: string; size?: number; anim?: React.CSSProperties; children: React.ReactNode}> = ({x, y, bg = '#fff', size = 34, anim, children}) => <Pin x={x} y={y} r={size * 0.7} anim={anim}><div style={{background: bg, border: `4px solid ${S.ink}`, borderRadius: size * 0.7, padding: '4px 18px'}}><Tx size={size}>{children}</Tx></div></Pin>;

// ------------------------------------------------------------------ chess
type Pc = [number, number, 'p' | 'k' | 'q', 0 | 1];
/** Small chess board, n×n. `hot`: square that is being talked about, with its colour. */
export const Chess: React.FC<{w?: number; n?: number; pcs: Pc[]; hot?: [number, number, string]; path?: string; pathP?: number}> = ({w = 360, n = 5, pcs, hot, path, pathP = 1}) => { const q = 100; return (
  <svg width={w} height={w} viewBox={`-10 -10 ${n * q + 20} ${n * q + 20}`} style={{display: 'block', overflow: 'visible'}}>
    <rect x="-6" y="-6" width={n * q + 12} height={n * q + 12} rx="22" fill="#FFF9EC" stroke={S.ink} strokeWidth={11} />
    {Array.from({length: n * n}, (_, i) => (Math.floor(i / n) + i % n) % 2 ? <rect key={i} x={(i % n) * q} y={Math.floor(i / n) * q} width={q} height={q} fill="#C9A36B" /> : null)}
    {hot && <rect x={hot[0] * q + 5} y={hot[1] * q + 5} width={q - 10} height={q - 10} rx="12" fill={hot[2]} stroke={S.ink} strokeWidth={6} />}
    {path && <path d={path} fill="none" stroke={S.tomato} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(pathP)} />}
    {pcs.map(([x, y, k, side], i) => <g key={i} transform={`translate(${x * q + 50} ${y * q + 52})`} fill={side ? S.ink : '#fff'} stroke={side ? '#fff' : S.ink} strokeWidth={5} strokeLinejoin="round">
      {k === 'p' ? <path d="M-24 34H24L16 16Q12 6 10 -2A15 15 0 1 0 -10 -2Q-12 6 -16 16Z" /> : k === 'k' ? <path d="M-28 36H28L22 14L30 -10L12 -4L6 -16H12V-26H5V-36H-5V-26H-12V-16H-6L-12 -4L-30 -10L-22 14Z" /> : <path d="M-28 36H28L24 14L34 -20L14 -2L0 -30L-14 -2L-34 -20L-24 14Z" />}
    </g>)}
  </svg>); };
/** Grade of one move, as a coach writes it. */
export const Grade: React.FC<{t: string; c: string; size?: number}> = ({t, c, size = 40}) => <div style={{background: c, border: `5px solid ${S.ink}`, borderRadius: size * 0.7, padding: '4px 20px', whiteSpace: 'nowrap'}}><Tx size={size}>{t}</Tx></div>;

// ------------------------------------------------------------------ props
export const ScaleI: React.FC<D & {tilt?: number}> = ({w = 170, tilt = 0}) => box(w, 160, 140, <><path d="M80 18V120M46 128H114" {...L} strokeWidth={9} /><g transform={`rotate(${tilt} 80 26)`}><path d="M22 26H138" {...L} strokeWidth={9} /><path d="M22 26L6 74H38ZM138 26L122 74H154Z" fill="none" {...L} strokeWidth={5} /><path d="M2 74H42Q40 94 22 94Q4 94 2 74Z" fill={C.prompt} {...L} /><path d="M118 74H158Q156 94 138 94Q120 94 118 74Z" fill={C.train} {...L} /></g><circle cx="80" cy="20" r="9" fill={S.yellow} {...L} strokeWidth={5} /></>);
export const CrownI: React.FC<D> = ({w = 80}) => box(w, 100, 70, <path d="M10 60L4 16L30 34L50 6L70 34L96 16L90 60Z" fill={S.yellow} {...L} />);
export const LockI: React.FC<D & {bg?: string}> = ({w = 90, bg = S.yellow}) => box(w, 100, 110, <><path d="M30 50V32Q30 12 50 12Q70 12 70 32V50" fill="none" {...L} strokeWidth={9} /><rect x="14" y="48" width="72" height="54" rx="12" fill={bg} {...L} /><circle cx="50" cy="70" r="7" fill={S.ink} /><path d="M50 72V84" {...L} /></>);
export const BinI: React.FC<D> = ({w = 120}) => box(w, 110, 120, <><path d="M18 34H92L84 112H26Z" fill={S.grey} {...L} /><path d="M8 32H102M40 32V18H70V32" fill="none" {...L} /><path d="M42 50V96M56 50V96M70 50V96" {...L} strokeWidth={5} /></>);
export const FlagI: React.FC<D & {c?: string}> = ({w = 60, c = S.tomato}) => box(w, 60, 80, <><path d="M12 6V74" {...L} strokeWidth={7} /><path d="M14 10H52L42 24L52 38H14Z" fill={c} {...L} /></>);
/** A run that was kept as an example: mail in, steps, tick. */
export const Trace: React.FC<{w?: number; h?: number; ok?: boolean | null; n?: number; c?: string}> = ({w = 170, h = 200, ok = null, n = 4, c = '#fff'}) => (
  <div style={{position: 'relative', width: w, height: h, boxSizing: 'border-box', background: ok === false ? '#FFE1DD' : c, border: `5px solid ${S.ink}`, borderRadius: 20, padding: '18px 18px'}}>
    {Array.from({length: n}, (_, i) => <div key={i} style={{height: 12, borderRadius: 6, background: '#C9C4D6', marginBottom: 13, width: `${[88, 66, 78, 52, 80][i % 5]}%`}} />)}
    {ok != null && <div style={{position: 'absolute', right: 12, bottom: 12, width: 54, height: 54, borderRadius: 54, background: ok ? S.green : S.tomato, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><svg width={32} height={32} viewBox="-12 -12 24 24">{ok ? <path d="M-9 1L-2 8L10 -7" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /> : <path d="M-7 -7L7 7M7 -7L-7 7" stroke="#fff" strokeWidth={5} strokeLinecap="round" />}</svg></div>}
  </div>
);

export const CalI: React.FC<D & {t?: React.ReactNode; c?: string}> = ({w = 150, t = '', c = S.tomato}) => box(w, 120, 120, <><rect x="10" y="18" width="100" height="92" rx="14" fill="#fff" {...L} /><path d="M10 32Q10 18 24 18H96Q110 18 110 32V46H10Z" fill={c} {...L} /><path d="M36 8V26M84 8V26" {...L} strokeWidth={8} /><text x="60" y="92" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize={38} fill={S.ink}>{t}</text></>);
export const DiceI: React.FC<D & {n?: number; c?: string}> = ({w = 110, n = 5, c = '#fff'}) => box(w, 110, 110, <><rect x="8" y="8" width="94" height="94" rx="22" fill={c} {...L} />{({1: [[55, 55]], 2: [[34, 34], [76, 76]], 3: [[32, 32], [55, 55], [78, 78]], 4: [[34, 34], [76, 34], [34, 76], [76, 76]], 5: [[32, 32], [78, 32], [55, 55], [32, 78], [78, 78]], 6: [[34, 30], [76, 30], [34, 55], [76, 55], [34, 80], [76, 80]]} as Record<number, number[][]>)[n].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" fill={S.ink} />)}</>);
/** Three round nodes joined into a loop that keeps running. */
export const Loop3: React.FC<{cx: number; cy: number; r: number; f: number; c?: string}> = ({cx, cy, r, f, c = S.tomato}) => <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}} fill="none"><circle cx={cx} cy={cy} r={r} stroke="#fff" strokeWidth={24} /><circle cx={cx} cy={cy} r={r} stroke={c} strokeWidth={12} strokeDasharray="26 22" strokeDashoffset={-f * 1.8} strokeLinecap="round" /></svg>;

// ------------------------------------------------------------------ section strip
const PARTS = [['改提示词', C.prompt], ['训练', C.train], ['交给 Agent', C.agent]] as const;
/** Section strip under the headline: which of the three ways is being told. */
export const Strip: React.FC<{cur: 0 | 1 | 2; f: number; y?: number; t?: string}> = ({cur, f, y = 500, t}) => (
  <Pin x={530} y={y} r={26} anim={slap(f, 2, 0, 1.12)}><div style={{display: 'flex', background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 26, overflow: 'hidden', height: 78, boxSizing: 'border-box'}}>
    {PARTS.map(([n, c], i) => <div key={n} style={{padding: '0 26px', display: 'flex', alignItems: 'center', background: i === cur ? c : '#EFEBF7', borderRight: i < 2 ? `5px solid ${S.ink}` : undefined}}><Tx size={i === cur ? 40 : 34} color={i === cur ? S.ink : S.greyDk}>{n}{i === cur && t ? <span>：{t}</span> : null}</Tx></div>)}
  </div></Pin>
);
export {ease, clamp01, FONT_ST};
