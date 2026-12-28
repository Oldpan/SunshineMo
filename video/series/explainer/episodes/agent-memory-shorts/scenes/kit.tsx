// Parts for agent-memory-shorts (从零搭 Agent, episode 6) on top of shared/sticker{sheet,cast,parts}.tsx.
// Cast: Clawd plays the model, Muse the person planning the offsite, Todd keeps the memory folder, Felipe hands out work.
// They only play roles; anything measured on a named product or taken from a real project uses Robot / Bot.
// One prop runs through the episode: `Slip`, the memory card 老地方 = 博尔德那家酒店. It is written down, found again, and
// still on the table at the end. Colours: 记忆 lemon, 发生过的事 peach, 步骤 mint, 分工 sky, 领头 yellow.
import React from 'react';
import {box, D, L} from '../../../shared/stickercast';
import {clamp01, ease, makeSheets, Mo, Pin, S, SheetDef, slap, Tx} from '../../../shared/stickersheet';

export * from '../../../shared/stickersheet';
export * from '../../../shared/stickercast';
export * from '../../../shared/stickerparts';

export const MEM = {raw: S.peach, fact: S.lemon, how: S.mint} as const;
export const C = {mem: S.lemon, team: S.sky, one: S.grey, up: '#5FD39A', down: '#FF8A7E'} as const;

// ------------------------------------------------------------------ papers
const st = (c: string, w = 5) => ({fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
const DEFS = {
  note: {bg: '#FFE3D3', line: 'rgba(170,70,30,0.13)', tile: 124, pat: (c) => <g {...st(c)}><path d="M10 12H74V50H40L26 64V50H10Z" /><path d="M24 26H60M24 37H48" /><circle cx="98" cy="96" r="8" /></g>},
  shelf: {bg: '#FFF0A8', line: 'rgba(120,90,0,0.14)', tile: 124, pat: (c) => <g {...st(c)}><path d="M8 18Q8 10 16 10H34L42 20H70Q76 20 76 26V60H8Z" /><path d="M90 98H112M101 87V109" /></g>},
  drawer: {bg: '#D8F3DF', line: 'rgba(20,100,70,0.15)', tile: 120, pat: (c) => <g {...st(c)}><path d="M10 10H70V62H10ZM10 36H70M34 23H46M34 49H46" /><circle cx="96" cy="94" r="7" /></g>},
  tidy: {bg: '#FFD9E6', line: 'rgba(170,30,90,0.13)', tile: 124, pat: (c) => <g {...st(c)}><path d="M12 60L44 28L58 42L26 74ZM52 20L66 34" /><path d="M88 92L98 102L114 84" /></g>},
  exam: {bg: '#2B2450', line: 'rgba(200,185,255,0.12)', tile: 120, pat: (c) => <g {...st(c)}><path d="M12 10H62V66H12ZM22 24H52M22 38H52M22 52H40" /><path d="M84 96L94 106L112 84" /></g>, dark: true},
  team: {bg: '#CFE8FF', line: 'rgba(20,80,160,0.14)', tile: 124, pat: (c) => <g {...st(c)}><circle cx="26" cy="22" r="10" /><path d="M8 58Q8 38 26 38Q44 38 44 58" /><circle cx="66" cy="28" r="8" /><path d="M54 58Q54 42 66 42Q80 42 80 58" /><path d="M92 100H112" /></g>},
  shape: {bg: '#12395A', line: 'rgba(150,215,255,0.13)', tile: 124, pat: (c) => <g {...st(c)}><circle cx="40" cy="14" r="8" /><circle cx="16" cy="58" r="8" /><circle cx="64" cy="58" r="8" /><path d="M36 21L20 51M44 21L60 51" /><path d="M94 96L108 110" /></g>, dark: true},
  clash: {bg: '#FFD2C4', line: 'rgba(170,40,10,0.13)', tile: 120, pat: (c) => <g {...st(c)}><path d="M8 36H36M28 26L38 36L28 46M76 36H48M56 26L46 36L56 46" /><path d="M88 88L108 108M108 88L88 108" /></g>},
  board: {bg: '#DDD6FF', line: 'rgba(60,30,150,0.12)', tile: 124, pat: (c) => <g {...st(c)}><path d="M8 12H76V64H8ZM30 12V64M54 12V64" /><path d="M14 24H24M36 24H48M36 36H48M60 24H70" /><circle cx="100" cy="98" r="8" /></g>},
  cream: {bg: '#FFF1D6', line: 'rgba(43,33,64,0.09)', pat: (c) => <><circle cx="24" cy="24" r="8" fill={c} /><circle cx="72" cy="72" r="8" fill={c} /></>},
} satisfies Record<string, SheetDef>;
export type SheetId = keyof typeof DEFS;
export const {Sheet, SheetPattern, SHEETS} = makeSheets<SheetId>('m_', DEFS);

// ------------------------------------------------------------------ the memory card
/** One thing the memory holds. `k = v` on one line, or just `v`. `off`: struck out and faded; `from`: who said it, when. */
export const Slip: React.FC<{k?: string; v: React.ReactNode; w?: number; h?: number; size?: number; bg?: string; from?: string; off?: number; dash?: boolean}> = ({k, v, w = 760, h = 120, size = 52, bg = C.mem, from, off = 0, dash}) => (
  <div style={{position: 'relative', width: w, height: h, boxSizing: 'border-box', background: dash ? 'rgba(255,255,255,0.5)' : bg, border: `6px ${dash ? 'dashed' : 'solid'} ${dash ? S.greyDk : S.ink}`, borderRadius: '10px 26px 26px 10px', display: 'flex', alignItems: 'center', gap: 16, padding: '0 26px 0 40px', whiteSpace: 'nowrap', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 16, background: dash ? S.greyDk : S.ink, opacity: 0.85}} />
    <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: 1 - 0.45 * clamp01(off)}}>{k && <><Tx size={size}>{k}</Tx><Mo size={size} color={S.tomato}>=</Mo></>}<Tx size={size}>{v}</Tx></div>
    {from && <Tx size={30} color="#5B4E1E" style={{marginLeft: 'auto'}}>{from}</Tx>}
    {off > 0 && <svg width={w} height={h} style={{position: 'absolute', left: -6, top: -6}}><path d={`M34 ${h / 2 + 4}H${34 + (w - 70) * clamp01(off)}`} stroke={S.tomato} strokeWidth={11} strokeLinecap="round" /></svg>}
  </div>
);
export const SlipP: React.FC<{x: number; y: number; anim?: React.CSSProperties; shadow?: boolean} & React.ComponentProps<typeof Slip>> = ({x, y, anim, shadow = true, ...p}) => <Pin x={x} y={y} r={18} anim={anim} shadow={shadow && !p.dash}><Slip {...p} /></Pin>;

/** The memory folder, open; whatever sticks out of it is drawn by the page. */
export const MemBox: React.FC<D & {t?: string; c?: string}> = ({w = 360, t = '记忆', c = C.mem}) => box(w, 240, 170, <>
  <path d="M10 30Q10 14 26 14H86L106 36H214Q230 36 230 52V150Q230 162 218 162H22Q10 162 10 150Z" fill="#F5C933" {...L} />
  <path d="M10 66H230V150Q230 162 218 162H22Q10 162 10 150Z" fill={c} {...L} />
  <text x="120" y="130" textAnchor="middle" fontFamily={'"Noto Sans SC", sans-serif'} fontWeight={900} fontSize={46} fill={S.ink}>{t}</text>
</>);

// ------------------------------------------------------------------ props
export const HotelI: React.FC<D & {c?: string}> = ({w = 130, c = S.sky}) => box(w, 110, 130, <><path d="M12 122V30L55 8L98 30V122Z" fill={c} {...L} />{[0, 1, 2].map((r) => [0, 1].map((k) => <rect key={`${r}${k}`} x={28 + k * 32} y={38 + r * 22} width="20" height="13" rx="3" fill="#fff" stroke={S.ink} strokeWidth={4} />))}<path d="M43 122V104H67V122" fill="#fff" {...L} strokeWidth={5} /></>);
export const NoodleI: React.FC<D & {no?: number}> = ({w = 150, no = 0}) => box(w, 130, 120, <><path d="M12 58H118Q114 108 65 108Q16 108 12 58Z" fill="#fff" {...L} /><path d="M24 56Q28 30 42 50Q50 24 62 48Q74 22 84 50Q98 30 106 56" fill="none" stroke="#F2B632" strokeWidth={11} strokeLinecap="round" /><path d="M24 56Q28 30 42 50Q50 24 62 48Q74 22 84 50Q98 30 106 56" fill="none" stroke={S.ink} strokeWidth={3} opacity={0.35} /><path d="M12 58H118" {...L} />{no > 0 && <><circle cx="65" cy="60" r="56" fill="none" stroke={S.tomato} strokeWidth={11} opacity={clamp01(no * 2)} /><path d="M27 22L103 98" stroke={S.tomato} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(no)} /></>}</>);
export const CarI: React.FC<D & {c?: string}> = ({w = 150, c = S.tomato}) => box(w, 140, 90, <><path d="M10 62V46Q10 38 20 36L36 34L50 14H92L110 34L122 38Q130 40 130 50V62Z" fill={c} {...L} /><path d="M50 34L58 22H70V34ZM80 22H88L98 34H80Z" fill="#fff" {...L} strokeWidth={4} /><circle cx="40" cy="66" r="13" fill="#fff" {...L} /><circle cx="102" cy="66" r="13" fill="#fff" {...L} /></>);
export const CakeI: React.FC<D> = ({w = 120}) => box(w, 120, 100, <><path d="M12 60Q12 24 60 24Q108 24 108 60Z" fill="#F7B267" {...L} /><path d="M12 60H108V72Q108 90 90 90H30Q12 90 12 72Z" fill="#FFE1B8" {...L} /><path d="M34 42L44 34M58 38L68 32M80 44L90 38" {...L} strokeWidth={5} /></>);
export const PcI: React.FC<D & {c?: string; children?: React.ReactNode}> = ({w = 340, c = '#fff', children}) => (
  <div style={{position: 'relative', width: w}}>{box(w, 240, 190, <><rect x="8" y="8" width="224" height="140" rx="16" fill={c} {...L} /><path d="M100 150L92 178H148L140 150M74 180H166" {...L} fill={S.grey} /></>)}<div style={{position: 'absolute', left: w * 0.06, top: w * 0.055, width: w * 0.88, height: w * 0.53}}>{children}</div></div>
);

// ------------------------------------------------------------------ agents
/** Small unbranded agent for crowds. `lead` wears yellow. */
export const Bot: React.FC<D & {c?: string; sad?: boolean; seed?: number}> = ({w = 90, c = '#B9C6DB', sad, f = 0, seed = 0}) => box(w, 100, 96, <><path d="M50 18V8" {...L} /><circle cx="50" cy="8" r="5" fill={sad ? S.tomato : S.green} /><rect x="10" y="18" width="80" height="66" rx="20" fill={c} {...L} /><rect x="21" y="31" width="58" height="36" rx="12" fill={S.ink} />{[38, 62].map((x) => sad ? <path key={x} d={`M${x - 6} 43L${x + 6} 55M${x + 6} 43L${x - 6} 55`} stroke={S.yellow} strokeWidth={5} strokeLinecap="round" /> : <rect key={x} x={x - 5} y={(f + seed * 23) % 96 > 91 ? 50 : 42} width="10" height={(f + seed * 23) % 96 > 91 ? 3 : 14} rx="4" fill="#7DF0FF" />)}</>);
type Kind = 'alone' | 'lead' | 'peer' | 'both';
const POS: Record<Kind, [number, number, boolean?][]> = {
  alone: [[70, 70], [200, 70], [330, 70]],
  lead: [[200, 44, true], [70, 178], [200, 178], [330, 178]],
  peer: [[200, 44], [84, 172], [316, 172]],
  both: [[200, 44, true], [70, 178], [200, 178], [330, 178]],
};
const LINK: Record<Kind, string[]> = {
  alone: ['M70 118V178', 'M200 118V178', 'M330 118V178'],
  lead: ['M172 84L88 134', 'M200 92V130', 'M228 84L312 134'],
  peer: ['M168 82L104 130', 'M232 82L296 130', 'M134 176H266'],
  both: ['M172 84L88 134', 'M200 92V130', 'M228 84L312 134', 'M118 182H152', 'M248 182H282'],
};
/** The four ways to arrange several agents, 400×230 units. Lines keep moving so the drawing never freezes. */
export const Crew: React.FC<{kind: Kind; w?: number; f: number}> = ({kind, w = 380, f}) => (
  <div style={{position: 'relative', width: w, height: w * 0.575}}>
    <svg width={w} height={w * 0.575} viewBox="0 0 400 230" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} fill="none" strokeLinecap="round">
      {LINK[kind].map((d, i) => <path key={i} d={d} stroke={i > 2 || kind === 'peer' ? S.tomato : S.ink} strokeWidth={9} strokeDasharray="15 14" strokeDashoffset={-f * 1.1} />)}
      {kind === 'alone' && <rect x="24" y="186" width="352" height="34" rx="12" fill={S.grey} stroke={S.ink} strokeWidth={6} />}
    </svg>
    {POS[kind].map(([x, y, lead], i) => <div key={i} style={{position: 'absolute', left: (x / 400) * w, top: (y / 230) * w * 0.575, transform: 'translate(-50%, -50%)'}}><Bot w={w * 0.235} f={f} seed={i} c={lead ? S.yellow : '#B9C6DB'} /></div>)}
  </div>
);

// ------------------------------------------------------------------ charts
/** Success rate of one agent against four ways of using several, on one scale. `best`: index of the best of the four. */
export const Five: React.FC<{one: number; four: number[]; best: number; g1: number; g4: number; c: string; w?: number; h?: number}> = ({one, four, best, g1, g4, c, w = 800, h = 330}) => {
  const bw = 104; const k = h / 70;
  const bar = (v: number, x: number, g: number, col: string, txt: string | null, big?: boolean) => <React.Fragment key={x}>
    {g >= 0 ? <div style={{position: 'absolute', left: x, bottom: 62, width: bw, height: v * k * ease(g, 0, 16), background: col, border: `6px solid ${S.ink}`, borderRadius: '14px 14px 0 0', boxSizing: 'border-box'}} /> : <div style={{position: 'absolute', left: x, bottom: 62, width: bw, height: 60, border: `5px dashed ${S.greyDk}`, borderBottom: 'none', borderRadius: '14px 14px 0 0', boxSizing: 'border-box'}} />}
    {txt && <div style={{position: 'absolute', left: x - 50, width: bw + 100, bottom: 62 + (g >= 0 ? v * k * ease(g, 0, 16) : 60) + 6, textAlign: 'center'}}><Mo size={big ? 66 : 58} color={g >= 0 ? S.ink : S.greyDk}>{g >= 0 ? txt : '?'}</Mo></div>}
  </React.Fragment>;
  return (
    <div style={{position: 'relative', width: w, height: h + 150}}>
      {bar(one, 40, g1, S.grey, `${Math.round(one)}%`)}
      {four.map((v, i) => bar(v, 260 + i * 134, g4 - (i === best ? 10 : i * 3), i === best ? c : '#E9E4F5', i === best ? `${Math.round(v)}%` : null, true))}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, height: 8, borderRadius: 4, background: S.ink}} />
      <div style={{position: 'absolute', left: 12, width: 160, bottom: 0, textAlign: 'center'}}><Tx size={42}>一个做</Tx></div>
      <div style={{position: 'absolute', left: 260, width: 506, bottom: 0, textAlign: 'center'}}><Tx size={42}>几个一起，试了四种</Tx></div>
    </div>
  );
};
/** Section strip under the headline: 记忆 / 分工, with the point being told. */
export const Strip: React.FC<{cur: 0 | 1; f: number; y?: number; t: string}> = ({cur, f, y = 500, t}) => (
  <Pin x={530} y={y} r={26} anim={slap(f, 2, 0, 1.12)}><div style={{display: 'flex', background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 26, overflow: 'hidden', height: 78, boxSizing: 'border-box'}}>
    {['记忆', '分工'].map((n, i) => <div key={n} style={{padding: '0 30px', display: 'flex', alignItems: 'center', background: i === cur ? (cur ? C.team : C.mem) : '#EFEBF7', borderRight: i === 0 ? `5px solid ${S.ink}` : undefined}}><Tx size={i === cur ? 40 : 34} color={i === cur ? S.ink : S.greyDk}>{n}{i === cur && t ? <span>：{t}</span> : null}</Tx></div>)}
  </div></Pin>
);
export {ease, clamp01};
