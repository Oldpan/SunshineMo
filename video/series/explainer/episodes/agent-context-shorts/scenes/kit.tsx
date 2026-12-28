// Parts for agent-context-shorts (从零搭 Agent, episode 5) on top of shared/sticker{sheet,cast,parts}.tsx.
// Cast: Clawd plays the model, Muse the person planning the offsite, the dots are the program (Felipe picks what the model
// sees, Todd keeps the log). They only play roles; anything measured on a named product or in a paper uses Robot.
// One prop runs through the episode: `Want`, the note with the two requirements. Every scene shows whether the model can see
// it. The window (`Ctx`) is drawn to scale from SIM, a replay of the assignment's compaction test (source/article.md).
// Colours: 你说的 mint, 模型 peach, 工具结果 lilac-grey, 摘要 lemon, 要求 pink. 少让它绕 sky, 每圈少带 mint.
import React from 'react';
import {box, D, L} from '../../../shared/stickercast';
import {clamp01, ease, FONT_MONO, FONT_ST, lerp, makeSheets, Mo, Pin, S, SheetDef, slap, Tx} from '../../../shared/stickersheet';

export * from '../../../shared/stickersheet';
export * from '../../../shared/stickercast';
export * from '../../../shared/stickerparts';

export const RES = '#B9AEE0';
export const WANT = '#FFB3D1';
export const C = {turn: S.sky, carry: S.mint} as const;

// ------------------------------------------------------------------ papers
const st = (c: string, w = 5) => ({fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
const DEFS = {
  note: {bg: '#FFF1D6', line: 'rgba(43,33,64,0.10)', tile: 124, pat: (c) => <g {...st(c)}><path d="M12 12H64V50L50 64H12Z M64 50H50V64" /><path d="M24 28H52M24 40H42" /><circle cx="96" cy="98" r="7" /></g>},
  tape: {bg: '#CDEBFF', line: 'rgba(20,90,160,0.14)', tile: 120, pat: (c) => <g {...st(c)}><path d="M8 26H112V50H8ZM22 26V36M38 26V42M54 26V36M70 26V42M86 26V36M100 26V42" /><path d="M20 92H48M74 92H100" /></g>},
  rail: {bg: '#D4F5E3', line: 'rgba(20,110,80,0.15)', tile: 124, pat: (c) => <g {...st(c)}><path d="M8 24H80M8 44H80M20 16V52M42 16V52M64 16V52" /><path d="M92 92H112M102 82V102" /></g>},
  code: {bg: '#EADFFF', line: 'rgba(43,33,64,0.11)', tile: 124, pat: (c) => <g {...st(c)}><path d="M30 14L12 34L30 54M56 14L74 34L56 54" /><path d="M84 98H112" /></g>},
  plan: {bg: '#FFE0CC', line: 'rgba(170,70,10,0.13)', tile: 120, pat: (c) => <g {...st(c)}><path d="M10 20L18 28L32 12M44 20H72M10 48L18 56L32 40M44 48H64" /><circle cx="98" cy="94" r="10" /></g>},
  log: {bg: '#0F3D3A', line: 'rgba(150,255,225,0.12)', tile: 124, pat: (c) => <g {...st(c)}><path d="M14 18H22M34 18H70M14 38H22M34 38H60M14 58H22M34 58H66" /><path d="M92 92L100 100L114 84" /></g>, dark: true},
  mask: {bg: '#DDE4F0', line: 'rgba(30,60,120,0.14)', tile: 124, pat: (c) => <g {...st(c)}><path d="M10 22H74M10 40H30M42 40H48M60 40H66M10 58H74" /><path d="M88 88L112 112M112 88L88 112" /></g>},
  press: {bg: '#FFE98A', line: 'rgba(43,33,64,0.11)', tile: 120, pat: (c) => <g {...st(c)}><path d="M36 8V26M26 18L36 28L46 18M12 38H60M36 68V50M26 58L36 48L46 58" /><path d="M84 96H112" /></g>},
  split: {bg: '#CFF1EC', line: 'rgba(10,100,95,0.15)', tile: 124, pat: (c) => <g {...st(c)}><circle cx="16" cy="36" r="8" /><circle cx="66" cy="16" r="8" /><circle cx="66" cy="56" r="8" /><path d="M24 33L58 19M24 39L58 53" /><path d="M88 98H112" /></g>},
  exam: {bg: '#2B2450', line: 'rgba(200,185,255,0.12)', tile: 120, pat: (c) => <g {...st(c)}><path d="M14 22Q14 8 28 8Q42 8 42 22Q42 32 28 36V46" /><circle cx="28" cy="60" r="3" fill={c} /><path d="M82 96L92 106L112 84" /></g>, dark: true},
  cream: {bg: '#FFF1D6', line: 'rgba(43,33,64,0.09)', pat: (c) => <><circle cx="24" cy="24" r="8" fill={c} /><circle cx="72" cy="72" r="8" fill={c} /></>},
} satisfies Record<string, SheetDef>;
export type SheetId = keyof typeof DEFS;
export const {Sheet, SheetPattern, SHEETS} = makeSheets<SheetId>('c_', DEFS);

// ------------------------------------------------------------------ the replayed session
export type Kind = 'me' | 'ai' | 'res' | 'sum';
type Ev = {id: number; k: Kind; t: number; r: number};
const LOG: Ev[] = [];
const ENDS: number[] = []; // log length when each model call is made
(() => {
  const add = (k: Kind, t: number, r: number) => LOG.push({id: LOG.length, k, t, r});
  const big = (n: number) => Array.from({length: n}, (_, i) => `line ${i + 1}: filler text for output number ${i + 1}`).join('\n').length / 4;
  add('me', 64, 0); add('ai', 18, 0);
  for (let r = 1; r <= 11; r++) {
    add('me', 32, r);
    for (const [a, res] of [[17, big(30 + r)], [17, 7], [17, big(40)], [158, 142], [16, 0]]) { ENDS.push(LOG.length); add('ai', a + 4, r); if (res) add('res', res + 4, r); }
  }
})();
export const CALLS = ENDS.length;
export const ROOM = 3000; // 4,000 minus a system prompt of about 1,000
export type Policy = 'all' | 'drop' | 'mask' | 'sum';
const total = (v: Ev[]) => v.reduce((a, e) => a + e.t, 0);
export type View = {v: Ev[]; req: number; tok: number; over: boolean};
/** One view per model call. `mask` hides all old results in one go, only when the next call would not fit; `sum` then also
 * folds everything but the latest messages into a summary. Same rules as the simulation in source/article.md. */
const replay = (p: Policy): View[] => {
  const out: View[] = [];
  let v: Ev[] = [];
  let at = 0;
  for (const end of ENDS) {
    v = [...v, ...LOG.slice(at, end)];
    at = end;
    if (p === 'drop') while (total(v) > ROOM) v = v.slice(1);
    if ((p === 'mask' || p === 'sum') && total(v) > ROOM) {
      const last = v.map((e) => e.k).lastIndexOf('res');
      v = v.map((e, k) => (e.k === 'res' && k < last && e.t > 20 ? {...e, t: 15} : e));
      if (p === 'sum' && total(v) > ROOM) {
        let k = v.map((e) => e.k).lastIndexOf('me');
        while (k > 0 && total(v.slice(k - 1)) < 1300) k--;
        v = [{id: -1, k: 'sum', t: 300, r: 0}, ...v.slice(k)];
      }
    }
    out.push({v, req: LOG[end - 1].r, tok: total(v), over: total(v) > ROOM});
  }
  return out;
};
const VIEWS: Record<Policy, View[]> = {all: replay('all'), drop: replay('drop'), mask: replay('mask'), sum: replay('sum')};
/** What the model is sent at call `i` (0-based). */
export const viewAt = (i: number, p: Policy): View => VIEWS[p][Math.max(0, Math.min(CALLS - 1, Math.floor(i)))];
/** First call that does not fit, or where the first message is gone. */
export const FULL = {all: VIEWS.all.findIndex((x) => x.over), drop: VIEWS.drop.findIndex((x) => x.v[0].id !== 0), mask: VIEWS.mask.findIndex((x) => x.over)};
export const COL: Record<Kind, string> = {me: S.mint, ai: S.peach, res: RES, sum: S.lemon};
/** The window the model sees, to scale: 3,000 tokens fill `h` px. The first message (the requirements) is drawn in pink. */
export const Ctx: React.FC<{w: number; h: number; v: Ev[]; f?: number; over?: boolean; max?: number; bg?: string; spill?: number}> = ({w, h, v, over, max = ROOM, bg = '#fff', spill = 104}) => {
  const px = (h - 20) / max;
  let y = 0;
  return (
    <div style={{position: 'relative', width: w, height: h, boxSizing: 'border-box', background: bg, border: `6px solid ${over ? S.tomato : S.ink}`, borderRadius: 26}}>
      <div style={{position: 'absolute', left: 10, top: 4, width: w - 32, height: over ? h - 10 + spill : h - 20, overflow: 'hidden'}}>
        {v.map((e) => {
          const first = e.id === 0;
          const hh = Math.max(first ? 42 : 5, e.t * px - 3);
          const top = y; y += hh + 3;
          return <div key={e.id} style={{position: 'absolute', left: 0, top, width: w - 32, height: hh, background: first ? WANT : COL[e.k], borderRadius: Math.min(8, hh / 2), border: hh > 16 ? `3px solid ${S.ink}` : undefined, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>{first && <Tx size={30}>两条要求</Tx>}{e.k === 'sum' && <Tx size={34}>摘要（含两条要求）</Tx>}</div>;
        })}
      </div>
    </div>
  );
};
/** Eleven errands as squares: `n` done, `stop` marks where it ran out of room. */
export const Eleven: React.FC<{n: number; stop?: number; c?: string; s?: number; gap?: number; dark?: boolean}> = ({n, stop, c = S.mint, s = 62, gap = 14}) => (
  <div style={{display: 'flex', gap}}>{Array.from({length: 11}, (_, i) => {
    const bad = stop === i + 1;
    const on = i + 1 <= n;
    return <div key={i} style={{width: s, height: s, boxSizing: 'border-box', borderRadius: 16, border: `5px ${on || bad ? 'solid' : 'dashed'} ${on || bad ? S.ink : S.greyDk}`, background: bad ? S.tomato : on ? c : 'rgba(255,255,255,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mo size={s * 0.52} color={bad ? '#fff' : on ? S.ink : S.greyDk} style={{letterSpacing: 0}}>{i + 1}</Mo></div>;
  })}</div>
);

// ------------------------------------------------------------------ the note
/** The two requirements. `on` false = the model cannot see it (dashed, faded). `a`/`b`: 0..1 reveal of each line. */
export const Want: React.FC<{w?: number; on?: boolean; a?: number; b?: number; size?: number}> = ({w = 400, on = true, a = 1, b = 1, size: want = 42}) => { const size = Math.min(want, (w - 12) / 9.7); return (
  <div style={{position: 'relative', width: w, boxSizing: 'border-box', background: on ? WANT : '#FFE4EF', border: `6px ${on ? 'solid' : 'dashed'} ${on ? S.ink : S.greyDk}`, borderRadius: '10px 10px 40px 10px', padding: `${size * 0.5}px ${size * 0.6}px`}}>
    {on && <svg width={44} height={44} style={{position: 'absolute', left: w / 2 - 28, top: -30, overflow: 'visible'}}><circle cx={22} cy={20} r={16} fill={S.tomato} {...L} /></svg>}
    <div style={{opacity: a, height: size * 1.35, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 10}}><Tx size={size} color={on ? S.ink : '#6B5E86'}>预算最多</Tx><Mo size={size} color={on ? S.ink : '#6B5E86'}>$18,450</Mo></div>
    <div style={{opacity: b, height: size * 1.35, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center'}}><Tx size={size} color={on ? S.ink : '#6B5E86'}>地点：博尔德</Tx></div>
  </div>
); };
export const WantP: React.FC<{x: number; y: number; anim?: React.CSSProperties} & React.ComponentProps<typeof Want>> = ({x, y, anim, ...p}) => <Pin x={x} y={y} r={14} anim={anim} shadow={p.on !== false}><Want {...p} /></Pin>;

// ------------------------------------------------------------------ props
export const HotelI: React.FC<D & {c?: string; t?: string}> = ({w = 130, c = S.sky, t}) => box(w, 110, 130, <><path d="M12 122V30L55 8L98 30V122Z" fill={c} {...L} />{(t ? [1, 2] : [0, 1, 2]).map((r) => [0, 1].map((k) => <rect key={`${r}${k}`} x={28 + k * 32} y={38 + r * 22} width="20" height="13" rx="3" fill="#fff" stroke={S.ink} strokeWidth={4} />))}<path d="M43 122V104H67V122" fill="#fff" {...L} strokeWidth={5} />{t && <text x="55" y="51" textAnchor="middle" fontFamily={FONT_MONO} fontWeight={900} fontSize={34} fill={S.ink}>{t}</text>}</>);
export const ForkI: React.FC<D & {c?: string}> = ({w = 130, c = '#fff'}) => box(w, 120, 120, <><circle cx="60" cy="60" r="38" fill={c} {...L} /><circle cx="60" cy="60" r="22" fill="none" stroke={S.greyDk} strokeWidth={4} /><path d="M12 16V44M4 16V34Q4 44 12 44Q20 44 20 34V16M12 44V108" {...L} fill="none" /><path d="M108 16Q96 30 98 58H108V108" fill="none" {...L} /></>);
export const BusI: React.FC<D & {c?: string}> = ({w = 150, c = S.lemon}) => box(w, 140, 100, <><rect x="8" y="12" width="124" height="66" rx="14" fill={c} {...L} />{[0, 1, 2].map((i) => <rect key={i} x={20 + i * 36} y="24" width="26" height="22" rx="4" fill="#fff" stroke={S.ink} strokeWidth={4} />)}<circle cx="38" cy="80" r="13" fill="#fff" {...L} /><circle cx="102" cy="80" r="13" fill="#fff" {...L} /></>);
export const DateI: React.FC<D & {c?: string}> = ({w = 120, c = '#fff'}) => box(w, 110, 110, <><rect x="8" y="16" width="94" height="86" rx="14" fill={c} {...L} /><path d="M8 42H102" {...L} /><path d="M32 6V24M78 6V24" {...L} strokeWidth={8} />{[0, 1, 2].map((i) => <rect key={i} x={24 + i * 24} y="56" width="14" height="14" rx="3" fill={i === 1 ? S.tomato : S.grey} />)}<rect x="24" y="78" width="14" height="14" rx="3" fill={S.grey} /><rect x="48" y="78" width="14" height="14" rx="3" fill={S.grey} /></>);
export const TicketI: React.FC<D & {c?: string}> = ({w = 130, c = S.peach}) => box(w, 130, 80, <><path d="M8 10H122V30Q110 40 122 50V70H8V50Q20 40 8 30Z" fill={c} {...L} /><path d="M84 14V66" stroke={S.ink} strokeWidth={5} strokeDasharray="7 8" /><path d="M26 30H66M26 48H54" stroke={S.ink} strokeWidth={6} strokeLinecap="round" /></>);
/** Two plates closing on whatever sits between them; `p` 0..1. */
export const PressP: React.FC<{x: number; y: number; w: number; gap: number; p: number}> = ({x, y, w, gap, p}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>{[-1, 1].map((k) => { const yy = y + (k * gap * (1 - 0.55 * p)) / 2; return <g key={k}><rect x={x - w / 2} y={yy - 14} width={w} height={28} rx={14} fill={S.ink} stroke="#fff" strokeWidth={6} /><path d={`M${x} ${yy + k * 74}V${yy + k * 26}M${x - 18} ${yy + k * 42}L${x} ${yy + k * 24}L${x + 18} ${yy + k * 42}`} fill="none" stroke={S.tomato} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>; })}</svg>
);
/** One box of a flow, with a label. */
export const Node: React.FC<{x: number; y: number; w?: number; h?: number; bg?: string; size?: number; anim?: React.CSSProperties; r?: number; dash?: boolean; children?: React.ReactNode}> = ({x, y, w = 190, h = 96, bg = '#fff', size = 38, anim, r = 24, dash, children}) => (
  <Pin x={x} y={y} r={r} anim={anim} shadow={!dash}><div style={{width: w, height: h, boxSizing: 'border-box', background: dash ? 'rgba(255,255,255,0.45)' : bg, border: `5px ${dash ? 'dashed' : 'solid'} ${dash ? S.greyDk : S.ink}`, borderRadius: r, display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap', gap: 10}}>{typeof children === 'string' ? <Tx size={size}>{children}</Tx> : children}</div></Pin>
);
/** The two routes of the episode, small, under the headline: 少让它绕 / 每圈少带. `cur` is the one being told. */
export const Routes: React.FC<{cur: 0 | 1; f: number; y?: number; t: string}> = ({cur, f, y = 500, t}) => (
  <Pin x={530} y={y} r={26} anim={slap(f, 2, 0, 1.12)}><div style={{display: 'flex', background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 26, overflow: 'hidden', height: 78, boxSizing: 'border-box'}}>
    {['少让它绕', '每圈少带'].map((n, i) => <div key={n} style={{padding: '0 26px', display: 'flex', alignItems: 'center', background: i === cur ? (cur ? C.carry : C.turn) : '#EFEBF7', borderRight: i === 0 ? `5px solid ${S.ink}` : undefined}}><Tx size={i === cur ? 40 : 34} color={i === cur ? S.ink : S.greyDk}>{n}{i === cur && t ? <span>：{t}</span> : null}</Tx></div>)}
  </div></Pin>
);
export {ease, clamp01, lerp, FONT_ST};
