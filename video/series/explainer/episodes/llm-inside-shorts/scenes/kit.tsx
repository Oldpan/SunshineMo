// Parts for llm-inside-shorts (从零搭 Agent, episode 2) on top of shared/stickersheet.tsx and shared/stickercast.tsx.
// Cast: Clawd plays the model, Muse the person asking, the dots the helpers (Alfred looks things up = Q, Todd keeps the
// notes = K and the cache, Felipe carries things = V and "the program outside"). They only play roles.
// Colours that keep one meaning all episode: 模型 yellow, 读 sky, 写 peach, KV 缓存 mint, 上下文 lilac, 概率 tomato bars.
import React from 'react';
import {box, D, L} from '../../../shared/stickercast';
import {B, CardP, clamp01, ease, fade, FONT_ST, makeSheets, Mo, Pin, Pill, S, SheetDef, slap, TickI, Tx} from '../../../shared/stickersheet';

export * from '../../../shared/stickersheet';
export * from '../../../shared/stickercast';

export const C = {model: S.yellow, read: S.sky, write: S.peach, kv: S.mint, ctx: S.lilac} as const;

// ------------------------------------------------------------------ papers
const st = (c: string, w = 4) => ({fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
const DEFS = {
  chat: {bg: '#FFF1D6', line: 'rgba(43,33,64,0.10)', tile: 120, pat: (c) => <g {...st(c)}><path d="M12 18H62Q70 18 70 26V46Q70 54 62 54H32L20 66V54H12Q4 54 4 46V26Q4 18 12 18Z" /><path d="M94 78Q94 70 101 70Q109 70 109 77Q109 83 101 86V91" /><circle cx="101" cy="101" r="3" fill={c} stroke="none" /></g>},
  domino: {bg: '#CDEBFF', line: 'rgba(20,90,160,0.13)', tile: 128, pat: (c) => <g {...st(c)}><rect x="10" y="16" width="72" height="36" rx="8" /><path d="M46 16V52" /><circle cx="28" cy="34" r="4" fill={c} stroke="none" /><circle cx="58" cy="26" r="4" fill={c} stroke="none" /><circle cx="70" cy="42" r="4" fill={c} stroke="none" /><rect x="84" y="72" width="34" height="50" rx="8" /><path d="M84 97H118" /></g>},
  dice: {bg: '#FFD9E6', line: 'rgba(200,40,110,0.14)', tile: 116, pat: (c) => <g {...st(c, 5)}><rect x="12" y="14" width="44" height="44" rx="10" transform="rotate(-10 34 36)" />{[[24, 28], [34, 36], [44, 44]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill={c} stroke="none" />)}<rect x="68" y="70" width="36" height="36" rx="9" transform="rotate(12 86 88)" /><circle cx="86" cy="88" r="4" fill={c} stroke="none" /></g>},
  eyes: {bg: '#FFE98A', line: 'rgba(43,33,64,0.11)', tile: 120, pat: (c) => <g {...st(c, 5)}><path d="M8 36Q34 10 60 36Q34 62 8 36Z" /><circle cx="28" cy="36" r="8" fill={c} stroke="none" /><path d="M76 92Q92 76 108 92Q92 108 76 92Z" /><circle cx="88" cy="92" r="5" fill={c} stroke="none" /></g>},
  scroll: {bg: '#D8F3E4', line: 'rgba(20,110,80,0.14)', tile: 120, pat: (c) => <g {...st(c, 5)}><path d="M18 14H62Q70 14 70 22V64H26Q18 64 18 56ZM30 30H58M30 44H50" /><path d="M84 88H112M84 100H104" /></g>},
  sieve: {bg: '#F4E3C3', line: 'rgba(120,80,10,0.16)', tile: 112, pat: (c) => <g {...st(c, 5)}><path d="M10 18H70L48 46V68L32 60V46Z" /><circle cx="92" cy="86" r="5" fill={c} stroke="none" /><circle cx="76" cy="96" r="4" fill={c} stroke="none" /><circle cx="96" cy="102" r="3" fill={c} stroke="none" /></g>},
  medal: {bg: '#EADFFF', line: 'rgba(43,33,64,0.10)', tile: 116, pat: (c) => <g {...st(c, 5)}><path d="M20 8L32 30M52 8L40 30" /><circle cx="36" cy="46" r="17" /><path d="M29 46L34 52L44 40" /><path d="M82 84L96 98M96 84L82 98" /></g>},
  pages: {bg: '#FFD8C6', line: 'rgba(150,60,20,0.15)', tile: 120, pat: (c) => <g {...st(c)}><path d="M14 12H44L56 24V62H14ZM44 12V24H56M24 34H46M24 44H46M24 54H38" /><path d="M76 104L80 90L102 68L112 78L90 100ZM96 74L106 84" /></g>},
  bulb: {bg: '#1E1F4B', line: 'rgba(255,255,255,0.10)', tile: 120, pat: (c) => <g {...st(c)}><path d="M36 10A20 20 0 0 1 47 46V54H25V46A20 20 0 0 1 36 10ZM28 62H44" /><path d="M94 82V92M94 104V114M78 98H88M100 98H110" /></g>, dark: true},
  form: {bg: '#DDE4F0', line: 'rgba(30,60,120,0.14)', tile: 120, pat: (c) => <g {...st(c)}><rect x="12" y="10" width="54" height="66" rx="7" /><path d="M24 28L29 33L38 23M46 28H56M24 48H56M24 60H46" /><path d="M86 92H112M86 104H104" /></g>},
  window: {bg: '#D9E6FF', line: 'rgba(8,45,255,0.10)', tile: 108, pat: (c) => <g {...st(c)}><rect x="12" y="16" width="62" height="46" rx="8" /><path d="M12 30H74M24 44H56" /><circle cx="92" cy="88" r="4" fill={c} stroke="none" /></g>},
  stack: {bg: '#0F3D3A', line: 'rgba(150,255,225,0.12)', tile: 120, pat: (c) => <g {...st(c, 5)}><rect x="12" y="48" width="58" height="18" rx="5" /><rect x="18" y="28" width="46" height="18" rx="5" /><rect x="26" y="8" width="30" height="18" rx="5" /><path d="M94 78V108M80 93H108" /></g>, dark: true},
  cream: {bg: '#FFF1D6', line: 'rgba(43,33,64,0.09)', pat: (c) => <><circle cx="24" cy="24" r="8" fill={c} /><circle cx="72" cy="72" r="8" fill={c} /></>},
} satisfies Record<string, SheetDef>;
export type SheetId = keyof typeof DEFS;
export const {Sheet, SheetPattern, SHEETS} = makeSheets<SheetId>('b_', DEFS);

// ------------------------------------------------------------------ tokens
/** One token as a tile. `ghost`: the empty place of the next one. */
export const Tok: React.FC<{children?: React.ReactNode; bg?: string; size?: number; w?: number; ghost?: boolean; color?: string}> = ({children, bg = '#fff', size = 46, w, ghost, color = S.ink}) => (
  <div style={{width: w, minWidth: size * 1.5, height: size * 1.75, boxSizing: 'border-box', padding: `0 ${size * 0.38}px`, borderRadius: size * 0.36, background: ghost ? 'rgba(255,255,255,0.55)' : bg, border: `${Math.max(4, size * 0.12)}px ${ghost ? 'dashed' : 'solid'} ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Mo size={size} color={color}>{children}</Mo>
  </div>
);
export const TokP: React.FC<{x: number; y: number; size?: number; w?: number; bg?: string; ghost?: boolean; color?: string; anim?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, size = 46, anim, ghost, ...p}) => (
  <Pin x={x} y={y} r={size * 0.36} anim={anim} shadow={!ghost}><Tok size={size} ghost={ghost} {...p} /></Pin>
);

/** The next-token chances after "The class was about" (lecture 2, page 16). */
export const NEXT: [string, number][] = [['to', 0.3171], ['as', 0.0491], ['the', 0.036], ['a', 0.033], ['two', 0.0147], ['how', 0.0124], ['getting', 0.0101], ['three', 0.01]];

// ------------------------------------------------------------------ the three questions that open and close the episode
export const QS = [
  {q: '问两遍，答案不一样', a: '它在按概率抽签', c: S.lemon},
  {q: '越聊越慢，越聊越贵', a: '它不记事，每次都要重看', c: S.sky},
  {q: '塞得越多，越容易答错', a: '内容一长，注意力容易散', c: S.peach},
] as const;
export const QCard: React.FC<{i: 0 | 1 | 2; x?: number; y: number; w?: number; h?: number; g: number; a?: number; hot?: boolean; ask?: number}> = ({i, x = 100, y, w = 860, h = 136, g, a, hot, ask = 99}) => {
  const k = a === undefined ? 0 : ease(a, 0, 10);
  return (
    <CardP x={x} y={y} w={w} h={h} r={30} bg={QS[i].c} anim={slap(g, 0, i % 2 ? 0.7 : -0.7, 1.25)}>
      <B x={24} y={(h - 12 - 84) / 2}><div style={{width: 84, height: 84, borderRadius: 84, background: S.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{k > 0.5 ? <TickI s={54} c="#7DF0B0" p={(k - 0.5) * 2} /> : <Tx size={50} color="#fff">{i + 1}</Tx>}</div></B>
      {ask < 0 ? <B x={132} y={(h - 12 - 84) / 2}><Tx size={70}>？</Tx></B> : <B x={132} y={k > 0 ? 9 : (h - 12 - 66) / 2}><Tx size={k > 0 ? 34 : 56} w={k > 0 ? 800 : 900} style={{opacity: k > 0 ? 0.75 : ease(ask, 0, 6)}}>{QS[i].q}</Tx></B>}
      {a !== undefined && a >= 0 && <B x={132} y={53} style={{opacity: k}}><Tx size={56}>{QS[i].a}</Tx></B>}
      {hot && ask >= 0 && <B x={w - 96} y={(h - 12 - 70) / 2}><Tx size={64}>？</Tx></B>}
    </CardP>
  );
};
/** Small sticker: "question n has its answer now". */
export const Solved: React.FC<{n: 1 | 2 | 3; x: number; y: number; g: number}> = ({n, x, y, g}) => (
  <Pin x={x} y={y} r={24} anim={slap(g, 0, 4, 1.8)}><div style={{display: 'flex', alignItems: 'center', gap: 12, background: S.ink, border: `5px solid ${S.ink}`, borderRadius: 24, padding: '8px 20px'}}><Tx size={36} color="#fff">问题 {n}</Tx><TickI s={36} c="#7DF0B0" p={ease(g, 3, 11)} /></div></Pin>
);

// ------------------------------------------------------------------ props
export const Dice: React.FC<D & {n?: number}> = ({w = 110, n = 5}) => {
  const P: Record<number, number[][]> = {1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[30, 30], [70, 30], [30, 70], [70, 70]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[30, 26], [70, 26], [30, 50], [70, 50], [30, 74], [70, 74]]};
  return box(w, 100, 100, <><rect x="7" y="7" width="86" height="86" rx="20" fill="#fff" {...L} />{P[n].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="9" fill={n === 1 ? S.tomato : S.ink} />)}</>);
};
export const Crown: React.FC<D> = ({w = 80}) => box(w, 100, 70, <path d="M10 60L4 16L30 34L50 6L70 34L96 16L90 60Z" fill={S.yellow} {...L} />);
export const Scissors: React.FC<D> = ({w = 90}) => box(w, 100, 90, <><path d="M30 26L92 66M30 64L92 24" {...L} strokeWidth={9} /><circle cx="20" cy="20" r="13" fill="#fff" {...L} /><circle cx="20" cy="70" r="13" fill="#fff" {...L} /></>);
export const Jacket: React.FC<D> = ({w = 190}) => box(w, 160, 150, <><path d="M52 14L16 34L4 92L30 98L36 74V140H124V74L130 98L156 92L144 34L108 14Q80 34 52 14Z" fill={S.blue} {...L} /><path d="M80 28V140" {...L} strokeWidth={5} /><path d="M52 14Q60 40 80 44Q100 40 108 14" fill="#8FA6FF" {...L} strokeWidth={5} /><rect x="48" y="96" width="20" height="22" rx="4" fill="#8FA6FF" {...L} strokeWidth={4} /><rect x="92" y="96" width="20" height="22" rx="4" fill="#8FA6FF" {...L} strokeWidth={4} /></>);
export const Notebook: React.FC<D & {lines?: number; full?: boolean}> = ({w = 150, lines = 5}) => box(w, 120, 140, <><rect x="16" y="8" width="96" height="124" rx="10" fill="#fff" {...L} /><path d="M32 8V132" stroke={S.tomato} strokeWidth="4" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx="16" cy={24 + i * 23} r="6" fill={S.grey} {...L} strokeWidth={4} />)}{Array.from({length: Math.min(5, lines)}, (_, i) => <path key={i} d={`M42 ${30 + i * 21}H${98 - (i % 3) * 12}`} stroke={S.ink} strokeWidth="6" strokeLinecap="round" />)}</>);
export const Chip: React.FC<D & {t?: string; c?: string}> = ({w = 130, t = '算力', c = S.green}) => box(w, 120, 120, <>{[30, 50, 70, 90].map((v) => <path key={v} d={`M${v} 6V20M${v} 100V114M6 ${v}H20M100 ${v}H114`} {...L} />)}<rect x="18" y="18" width="84" height="84" rx="12" fill={c} {...L} /><text x="60" y="71" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize="28" fill={S.ink}>{t}</text></>);
export const Fridge: React.FC<D & {fill?: number; t?: string}> = ({w = 200, fill = 0.4, t = 'KV 缓存'}) => box(w, 200, 260, <>
  <rect x="8" y="8" width="184" height="236" rx="24" fill="#F4FFF9" {...L} />
  <rect x="22" y="66" width="156" height="164" rx="12" fill="#DFF3EA" {...L} strokeWidth={5} />
  <clipPath id="frg"><rect x="25" y="69" width="150" height="158" rx="9" /></clipPath>
  <g clipPath="url(#frg)"><rect x="22" y={230 - 164 * clamp01(fill)} width="156" height="164" fill={S.mint} />{Array.from({length: 16}, (_, i) => i / 16 < fill && <g key={i} transform={`translate(${32 + (i % 4) * 35} ${196 - Math.floor(i / 4) * 40})`}><rect width="30" height="28" rx="6" fill={i % 2 ? S.sky : S.yellow} stroke={S.ink} strokeWidth="4" /><text x="15" y="21" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize="18" fill={S.ink}>{i % 2 ? 'V' : 'K'}</text></g>)}</g>
  <text x="100" y="48" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize="30" fill={S.ink}>{t}</text>
</>);
export const Mail: React.FC<{w: number; children: React.ReactNode}> = ({w, children}) => (
  <div style={{width: w, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', padding: '18px 26px 22px', borderTop: `18px solid ${S.tomato}`}}>{children}</div>
);
export const BugI: React.FC<D> = ({w = 70}) => box(w, 80, 80, <><path d="M12 24L24 34M68 24L56 34M6 46H22M74 46H58M12 70L24 58M68 70L56 58" {...L} /><ellipse cx="40" cy="48" rx="20" ry="24" fill={S.tomato} {...L} /><circle cx="40" cy="22" r="11" fill={S.ink} /><path d="M40 26V70" {...L} strokeWidth={4} /></>);
/** Horizontal bar in a card. */
export const HBar: React.FC<{x: number; y: number; w: number; h: number; c: string; p?: number}> = ({x, y, w, h, c, p = 1}) => <div style={{position: 'absolute', left: x, top: y, width: Math.max(h * 0.35, w * p), height: h, background: c, border: `5px solid ${S.ink}`, borderRadius: Math.min(14, h / 2), boxSizing: 'border-box'}} />;
void Pill; void fade;

/** Looking back: an arc above the sentence, from the word being read to an earlier one. */
export const Look: React.FC<{x1: number; x2: number; y: number; h: number; p: number; w: number; color: string}> = ({x1, x2, y, h, p, w, color}) => {
  const d = `M${x1} ${y}C${x1 - 10} ${y - h},${x2 + 10} ${y - h},${x2} ${y}`;
  return p <= 0 ? null : (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="#fff" strokeWidth={w + 12} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} /><path d={d} stroke={color} strokeWidth={w} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      {p > 0.96 && <path d={`M${x2 - 17} ${y - 15}L${x2} ${y + 3}L${x2 + 17} ${y - 15}`} stroke={color} strokeWidth={w} />}
    </svg>
  );
};
/** A closed book lying flat; the label on its spine is the K of the library comparison. */
export const Book: React.FC<{t: string; w?: number; h?: number; hot?: boolean}> = ({t, w = 220, h = 66, hot}) => (
  <div style={{position: 'relative', width: w, height: h, background: hot ? S.peach : '#fff', border: `5px solid ${S.ink}`, borderRadius: '12px 6px 6px 12px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{position: 'absolute', left: 14, top: 0, bottom: 0, width: 7, background: S.ink, opacity: 0.8}} /><div style={{position: 'absolute', right: 12, top: 0, bottom: 0, width: 7, background: S.ink, opacity: 0.25}} /><Tx size={38}>{t}</Tx>
  </div>
);
/** An open book: what you take home, the V. */
export const OpenBook: React.FC<{w?: number; hot?: boolean}> = ({w = 240, hot}) => box(w, 200, 130, <>
  <path d="M100 26C78 8 40 8 14 18V108C40 98 78 98 100 116C122 98 160 98 186 108V18C160 8 122 8 100 26Z" fill={hot ? '#FFF3C4' : '#fff'} {...L} /><path d="M100 26V116" {...L} />
  <path d="M32 40Q58 34 82 44M32 60Q58 54 82 64M32 80Q58 74 82 84M118 44Q142 34 168 40M118 64Q142 54 168 60M118 84Q142 74 168 80" fill="none" stroke={S.greyDk} strokeWidth={7} strokeLinecap="round" />
</>);
