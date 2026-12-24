// Parts for agent-anatomy-shorts on top of shared/stickersheet.tsx (the look of qwen4-local-deploy-shorts: die-cut stickers,
// and paper that changes with what each scene is about).
// Cast, one role each for the whole episode: Clawd plays the Agent, Muse the person giving the task, the dots the helpers
// (Alfred checks, Todd keeps the memory, Felipe is "the program outside"). They only play roles. The two scenes about a real
// incident and an attack paper (lost, trap) use the unbranded Robot and Person below instead, so no product is shown at fault
// (the person in the mail incident works at Meta, so Muse must not play them).
import React from 'react';
import {Clawd, ClawdPose, Dot, DotName, MuseChar} from '../../../shared/mascots';
import {B, bob, clamp01, ease, FONT_MONO, FONT_ST, makeSheets, Mo, Pin, PillP, S, SheetDef, slap, Tx} from '../../../shared/stickersheet';

export * from '../../../shared/stickersheet';
export {Clawd, Dot, MuseChar};

// ------------------------------------------------------------------ the five parts keep one colour each
export const PART = {
  model: {t: '模型', c: S.yellow},
  think: {t: '推理', c: S.sky},
  tool: {t: '工具', c: S.lilac},
  env: {t: '环境', c: S.peach},
  mem: {t: '记忆', c: S.mint},
} as const;
export type PartId = keyof typeof PART;

// ------------------------------------------------------------------ papers
const st = (c: string, w = 4) => ({fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
const DEFS = {
  chat: {bg: '#FFF1D6', line: 'rgba(43,33,64,0.10)', tile: 120, pat: (c) => <g {...st(c)}><path d="M12 18H62Q70 18 70 26V46Q70 54 62 54H32L20 66V54H12Q4 54 4 46V26Q4 18 12 18Z" /><path d="M18 36H56" /><circle cx="94" cy="92" r="6" fill={c} stroke="none" /></g>},
  go: {bg: '#F6DDA8', line: 'rgba(110,70,10,0.20)', tile: 108, pat: (c) => <><path d="M0 27H108M0 81H108M27 0V108M81 0V108" stroke={c} strokeWidth="2.5" /><circle cx="27" cy="27" r="15" fill={c} /><circle cx="81" cy="81" r="14" fill="none" stroke={c} strokeWidth="4" /></>},
  kitchen: {bg: '#CDEBFF', line: 'rgba(20,90,160,0.13)', tile: 120, pat: (c) => <g {...st(c)}><path d="M14 24H50V50Q50 60 40 60H24Q14 60 14 50ZM50 32H66" /><path d="M84 76H104L108 108H80ZM88 76Q88 64 94 64Q100 64 100 76" /></g>},
  loop: {bg: '#FFE98A', line: 'rgba(43,33,64,0.11)', tile: 120, pat: (c) => <g {...st(c, 6)}><path d="M50 22A22 22 0 1 0 56 44" /><path d="M42 12L52 22L40 30" /><circle cx="94" cy="94" r="7" fill={c} stroke="none" /></g>},
  sauce: {bg: '#FFD8C6', line: 'rgba(150,60,20,0.15)', tile: 108, pat: (c) => <g fill={c}><path d="M28 10Q46 34 46 44A18 18 0 0 1 10 44Q10 34 28 10Z" /><circle cx="78" cy="78" r="5" /><circle cx="92" cy="68" r="4" /><circle cx="90" cy="88" r="4" /></g>},
  remote: {bg: '#E1E7F2', line: 'rgba(43,33,64,0.11)', tile: 120, pat: (c) => <g {...st(c)}><rect x="16" y="8" width="26" height="64" rx="12" /><circle cx="29" cy="24" r="7" /><path d="M29 46V47M29 58V59" /><path d="M84 78A16 16 0 0 1 100 94M84 64A30 30 0 0 1 114 94" /></g>},
  dark: {bg: '#1E1736', line: 'rgba(255,255,255,0.075)', pat: (c) => <><circle cx="24" cy="24" r="8" fill={c} /><circle cx="72" cy="72" r="8" fill={c} /></>, dark: true},
  note: {bg: '#FFFBEB', line: 'rgba(40,110,200,0.17)', tile: 90, pat: (c) => <><path d="M0 44H90M0 89H90" stroke={c} strokeWidth="3" /><path d="M70 12L78 20M78 12L70 20" stroke="rgba(255,90,77,0.28)" strokeWidth="4" strokeLinecap="round" /></>},
  window: {bg: '#D9E6FF', line: 'rgba(8,45,255,0.10)', tile: 108, pat: (c) => <g {...st(c)}><rect x="12" y="16" width="62" height="46" rx="8" /><path d="M12 30H74M24 44H56" /><circle cx="92" cy="88" r="4" fill={c} stroke="none" /></g>},
  shelf: {bg: '#EADFFF', line: 'rgba(43,33,64,0.09)', pat: (c) => <><path d="M0 90H96" stroke={c} strokeWidth="7" /><path d="M12 88V46M24 88V34M36 88V50M54 88V30M66 88V42M82 87L74 44" stroke={c} strokeWidth="8" /></>},
  mail: {bg: '#161B45', line: 'rgba(255,255,255,0.12)', tile: 120, pat: (c) => <g {...st(c)}><rect x="12" y="16" width="58" height="40" rx="6" /><path d="M14 20L41 40L68 20" /><rect x="70" y="80" width="40" height="28" rx="5" /><path d="M72 83L90 97L108 83" /></g>, dark: true},
  wrench: {bg: '#CFF5E2', line: 'rgba(20,110,80,0.15)', tile: 120, pat: (c) => <g {...st(c, 6)}><path d="M18 18A13 13 0 0 0 34 34L60 60A13 13 0 0 0 76 76" /><path d="M34 34L60 60" strokeWidth="12" /><circle cx="94" cy="26" r="9" strokeWidth="5" /></g>},
  code: {bg: '#DDE4F0', line: 'rgba(30,60,120,0.14)', tile: 120, pat: (c) => <g {...st(c, 5)}><path d="M30 14Q20 14 20 24V32Q20 40 12 40Q20 40 20 48V56Q20 66 30 66M50 14Q60 14 60 24V32Q60 40 68 40Q60 40 60 48V56Q60 66 50 66" /><path d="M84 92L94 100L84 108M100 108H112" /></g>},
  path: {bg: '#FFD9E6', line: 'rgba(200,40,110,0.14)', tile: 120, pat: (c) => <g {...st(c, 5)}><path d="M20 0V40Q20 60 40 60H80Q100 60 100 80V120M20 40V120" /><circle cx="20" cy="40" r="8" fill={c} /><circle cx="100" cy="80" r="8" fill={c} /></g>},
  steps: {bg: '#0F3D3A', line: 'rgba(150,255,225,0.13)', tile: 120, pat: (c) => <g {...st(c, 5)}><path d="M0 120V90H30V60H60V30H90V0H120" /></g>, dark: true},
  popup: {bg: '#FFC9C2', line: 'rgba(170,30,20,0.14)', tile: 120, pat: (c) => <g {...st(c)}><rect x="10" y="12" width="66" height="48" rx="7" /><path d="M10 28H76M60 16L68 24M68 16L60 24" /><path d="M94 82L110 108H78ZM94 92V98" /></g>},
  layers: {bg: '#DDF3C4', line: 'rgba(50,110,10,0.15)', tile: 108, pat: (c) => <g {...st(c, 5)}><path d="M54 10L92 28L54 46L16 28Z" /><path d="M16 44L54 62L92 44M16 60L54 78L92 60" /></g>},
  cream: {bg: '#FFF1D6', line: 'rgba(43,33,64,0.09)', pat: (c) => <><circle cx="24" cy="24" r="8" fill={c} /><circle cx="72" cy="72" r="8" fill={c} /></>},
} satisfies Record<string, SheetDef>;
export type SheetId = keyof typeof DEFS;
export const {Sheet, SheetPattern, SHEETS} = makeSheets<SheetId>('a_', DEFS);

// ------------------------------------------------------------------ cast
export const ClawdAt: React.FC<{x: number; y: number; s?: number; pose?: ClawdPose; anim?: React.CSSProperties; hop?: boolean; wave?: number; flip?: boolean; seed?: number}> = ({x, y, s = 200, pose, anim, hop, wave, flip, seed = 1}) => (
  <Pin x={x} y={y} anim={anim} o={5}><div style={{transform: flip ? 'scaleX(-1)' : undefined}}><Clawd size={s} pose={pose} hop={hop} wave={wave} seed={seed} /></div></Pin>
);
export const DotAt: React.FC<{who: DotName; x: number; y: number; w?: number; anim?: React.CSSProperties; f?: number}> = ({who, x, y, w = 150, anim, f = 0}) => <Pin x={x} y={y + bob(f, 4, 58, w)} anim={anim} o={4}><Dot who={who} w={w} /></Pin>;
/** Muse is a half figure: `y` is the centre; the flat bottom edge should sit on a card edge. */
export const MuseAt: React.FC<{x: number; y: number; w?: number; anim?: React.CSSProperties; flip?: boolean}> = ({x, y, w = 190, anim, flip}) => <Pin x={x} y={y} anim={anim} o={4}><div style={{transform: flip ? 'scaleX(-1)' : undefined}}><MuseChar pose="wave" w={w} /></div></Pin>;

type D = {w?: number; f?: number};
const L = {stroke: S.ink, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export const box = (w: number, vw: number, vh: number, kids: React.ReactNode) => <svg width={w} height={(w * vh) / vw} viewBox={`0 0 ${vw} ${vh}`} style={{display: 'block', overflow: 'visible'}}>{kids}</svg>;
/** Unbranded robot, for real incidents and attack papers. */
export const Robot: React.FC<D & {mood?: 'ok' | 'busy' | 'dizzy'; c?: string}> = ({w = 180, f = 0, mood = 'ok', c = '#B9C6DB'}) => box(w, 140, 150, <>
  <path d="M70 22V8" {...L} /><circle cx="70" cy="8" r="7" fill={mood === 'ok' ? S.green : S.tomato} {...L} strokeWidth={4} />
  <rect x="20" y="22" width="100" height="74" rx="22" fill={c} {...L} />
  <rect x="32" y="36" width="76" height="44" rx="14" fill={S.ink} />
  {mood === 'dizzy' ? [52, 88].map((x) => <path key={x} d={`M${x - 8} 50L${x + 8} 66M${x + 8} 50L${x - 8} 66`} stroke={S.yellow} strokeWidth="5" strokeLinecap="round" />)
    : [52, 88].map((x) => <rect key={x} x={x - 6} y={f % 96 > 91 ? 57 : 49} width="12" height={f % 96 > 91 ? 4 : 18} rx="5" fill={mood === 'busy' ? S.yellow : '#7DF0FF'} />)}
  <rect x="38" y="100" width="64" height="38" rx="12" fill={c} {...L} />
  <path d={`M38 112Q20 ${112 + bob(f, 6, 22)} 14 ${126 + bob(f, 6, 22)}M102 112Q120 ${112 - bob(f, 6, 22)} 126 ${126 - bob(f, 6, 22)}`} fill="none" {...L} strokeWidth={8} />
</>);
/** Unbranded person, the other half of that pair. */
export const Person: React.FC<D & {alarm?: boolean}> = ({w = 170, f = 0, alarm}) => box(w, 140, 150, <>
  <path d="M16 146Q16 98 70 98Q124 98 124 146Z" fill={S.mint} {...L} />
  <path d={`M108 112Q128 ${104 + bob(f, 5, 20)} 130 ${80 + bob(f, 8, 20)}`} fill="none" stroke={S.ink} strokeWidth={22} strokeLinecap="round" /><path d={`M108 112Q128 ${104 + bob(f, 5, 20)} 130 ${80 + bob(f, 8, 20)}`} fill="none" stroke={S.mint} strokeWidth={11} strokeLinecap="round" />
  <circle cx="70" cy="58" r="40" fill={S.peach} {...L} />
  <path d="M30 56Q26 12 70 12Q114 12 110 56Q98 36 78 34Q50 40 30 56Z" fill={S.ink} {...L} />
  <circle cx="56" cy="62" r="5" fill={S.ink} /><circle cx="84" cy="62" r="5" fill={S.ink} />{alarm ? <><ellipse cx="70" cy="81" rx="8" ry="9" fill={S.ink} /><path d="M46 48L62 53M94 48L78 53" fill="none" {...L} strokeWidth={5} /></> : <path d="M60 78Q70 84 80 78" fill="none" {...L} strokeWidth={5} />}
</>);

// ------------------------------------------------------------------ props
export const Brain: React.FC<D> = ({w = 150, f = 0}) => box(w, 140, 120, <>
  <path d="M70 18Q58 4 42 12Q24 12 22 32Q6 42 14 60Q8 80 26 88Q34 106 54 100Q64 110 70 100Q76 110 86 100Q106 106 114 88Q132 80 126 60Q134 42 118 32Q116 12 98 12Q82 4 70 18Z" fill={S.yellow} {...L} />
  <path d="M70 20V98M36 34Q48 36 46 48M28 62Q42 58 48 70M104 34Q92 36 94 48M112 62Q98 58 92 70" fill="none" {...L} strokeWidth={4.5} />
  {[0, 1, 2].map((i) => <circle key={i} cx={46 + i * 24} cy={82} r="5" fill={Math.floor(f / 8) % 3 === i ? S.tomato : S.ink} />)}
</>);
export const Shaker: React.FC<D> = ({w = 80}) => box(w, 80, 110, <><path d="M20 40H60L70 98Q70 104 62 104H18Q10 104 10 98Z" fill="#fff" {...L} /><path d="M20 40V28Q20 8 40 8Q60 8 60 28V40Z" fill={S.greyDk} {...L} />{[30, 40, 50].map((x) => <circle key={x} cx={x} cy={22 + (x === 40 ? -5 : 0)} r="3" fill={S.ink} />)}<text x="40" y="86" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize="28" fill={S.ink}>椒</text></>);
export const Salt: React.FC<D & {empty?: boolean}> = ({w = 80}) => box(w, 80, 110, <><path d="M20 40H60L70 98Q70 104 62 104H18Q10 104 10 98Z" fill="#fff" {...L} /><path d="M20 40V28Q20 8 40 8Q60 8 60 28V40Z" fill={S.sky} {...L} /><text x="40" y="80" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize="28" fill={S.ink}>盐</text><path d="M16 98H64" stroke={S.grey} strokeWidth="6" strokeLinecap="round" /></>);
export const Soy: React.FC<D> = ({w = 70}) => box(w, 70, 130, <><path d="M26 8H44V34Q60 42 60 60V114Q60 122 52 122H18Q10 122 10 114V60Q10 42 26 34Z" fill="#6B3410" {...L} /><rect x="24" y="4" width="22" height="16" rx="4" fill={S.tomato} {...L} /><rect x="10" y="66" width="50" height="36" fill="#FFF1D6" {...L} strokeWidth={5} /><text x="35" y="92" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize="20" fill={S.ink}>酱油</text></>);
export const Vase: React.FC<D> = ({w = 70}) => box(w, 80, 120, <><path d="M40 46Q24 30 28 14M40 46Q42 26 40 10M40 46Q58 32 54 16" fill="none" stroke={S.green} strokeWidth="6" strokeLinecap="round" />{[[28, 14, S.pink], [40, 9, S.yellow], [54, 16, S.tomato]].map(([x, y, c]) => <circle key={x as number} cx={x as number} cy={y as number} r="10" fill={c as string} {...L} strokeWidth={4} />)}<path d="M28 46H52Q50 60 62 76Q70 112 40 112Q10 112 18 76Q30 60 28 46Z" fill={S.blue} {...L} /></>);
/** Kitchen cabinet with a number; `open` swings to a dark inside. */
export const Cabinet: React.FC<D & {n?: React.ReactNode; c?: string; drawer?: number}> = ({w = 150, n, c = S.peach, drawer}) => box(w, 140, 120, <>
  <rect x="8" y="10" width="124" height="100" rx="10" fill={c} {...L} />
  {drawer === undefined ? <><path d="M70 12V108" {...L} /><circle cx="58" cy="60" r="5" fill={S.ink} /><circle cx="82" cy="60" r="5" fill={S.ink} /></>
    : <><rect x="20" y="22" width="100" height="34" rx="6" fill="#fff" {...L} strokeWidth={5} /><g transform={`translate(0 ${drawer * 14})`}><rect x="14" y="62" width="112" height="36" rx="6" fill={S.yellow} {...L} /><path d="M58 80H82" {...L} /></g></>}
  {n !== undefined && <text x="33" y="42" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize="30" fill={S.ink}>{n}</text>}
</>);
export const Counter: React.FC<D & {n?: React.ReactNode}> = ({w = 190, n}) => box(w, 180, 90, <><rect x="6" y="10" width="168" height="22" rx="8" fill="#fff" {...L} /><path d="M22 32V82M158 32V82" {...L} strokeWidth={10} /><rect x="60" y="40" width="60" height="38" rx="8" fill={S.peach} {...L} strokeWidth={5} /><text x="90" y="69" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize="28" fill={S.ink}>{n}</text></>);
export const Stove: React.FC<D & {n?: React.ReactNode; pan?: boolean; on?: boolean}> = ({w = 210, n, pan}) => box(w, 200, 130, <>
  {pan && <><path d="M46 46H138V58Q138 72 124 72H60Q46 72 46 58Z" fill={S.greyDk} {...L} /><path d="M138 52H190" {...L} strokeWidth={11} /></>}
  <rect x="14" y="76" width="172" height="46" rx="10" fill="#fff" {...L} /><path d="M56 76H128" stroke={S.tomato} strokeWidth="10" strokeLinecap="round" />
  <circle cx="44" cy="100" r="9" fill={S.grey} {...L} strokeWidth={4} /><circle cx="156" cy="100" r="9" fill={S.grey} {...L} strokeWidth={4} /><text x="100" y="112" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize="30" fill={S.ink}>{n}</text>
</>);
/** A plain little remote (our own drawing, no logo). */
export const Remote: React.FC<D> = ({w = 80}) => box(w, 70, 190, <><rect x="8" y="6" width="54" height="178" rx="26" fill="#F7F8FB" {...L} /><circle cx="35" cy="46" r="18" fill="#fff" {...L} strokeWidth={5} /><circle cx="35" cy="46" r="6" fill={S.ink} /><circle cx="35" cy="90" r="9" fill={S.grey} {...L} strokeWidth={4} /><path d="M28 118H42M28 132H42" {...L} strokeWidth={4} /></>);
export const Keyboard: React.FC<D & {hot?: boolean}> = ({w = 230, hot}) => box(w, 220, 96, <><rect x="6" y="8" width="208" height="80" rx="12" fill="#fff" {...L} />{Array.from({length: 8}, (_, i) => <rect key={i} x={18 + i * 23.4} y="18" width="19" height="16" rx="4" fill={hot ? S.tomato : S.grey} stroke={S.ink} strokeWidth="3" />)}{Array.from({length: 16}, (_, i) => <rect key={i} x={18 + (i % 8) * 23.4} y={40 + Math.floor(i / 8) * 20} width="19" height="15" rx="4" fill={S.grey} />)}</>);
export const Book: React.FC<D & {t: string; c?: string}> = ({w = 150, t, c = S.tomato}) => box(w, 120, 140, <><path d="M14 16Q14 6 26 6H106V120H26Q14 120 14 130Z" fill={c} {...L} /><path d="M106 120V134H26Q14 134 14 126" fill="#fff" {...L} /><rect x="30" y="28" width="60" height="36" rx="5" fill="#fff" {...L} strokeWidth={4} /><text x="60" y="54" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize="22" fill={S.ink}>{t}</text></>);
export const GoBoard: React.FC<D & {n?: number}> = ({w = 200, n = 12}) => {
  const p = [[3, 3], [1, 1], [2, 3], [3, 2], [4, 3], [3, 4], [1, 4], [2, 2], [4, 1], [5, 3], [1, 2], [4, 4], [2, 5], [5, 5]];
  return box(w, 160, 160, <><rect x="6" y="6" width="148" height="148" rx="12" fill="#E8B96A" {...L} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${23 + i * 19} 23V137M23 ${23 + i * 19}H137`} stroke="#8A5A14" strokeWidth="2.5" />)}{p.slice(0, n).map(([x, y], i) => <circle key={i} cx={23 + x * 19} cy={23 + y * 19} r="8.5" fill={i % 2 ? '#fff' : S.ink} stroke={S.ink} strokeWidth="2.5" />)}</>);
};
export const Envelope: React.FC<D & {c?: string}> = ({w = 90, c = '#fff'}) => box(w, 100, 70, <><rect x="6" y="8" width="88" height="56" rx="8" fill={c} {...L} /><path d="M8 14L50 44L92 14" fill="none" {...L} /></>);
export const Trash: React.FC<D> = ({w = 130}) => box(w, 110, 130, <><path d="M18 34H92L84 122H26Z" fill={S.greyDk} {...L} /><path d="M8 32H102M40 32V18H70V32" fill="none" {...L} strokeWidth={8} /><path d="M42 52L45 104M68 52L65 104" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></>);
export const Lock: React.FC<D & {bg?: string}> = ({w = 90, bg = S.yellow}) => box(w, 100, 110, <><path d="M30 50V32Q30 12 50 12Q70 12 70 32V50" fill="none" {...L} strokeWidth={9} /><rect x="16" y="48" width="68" height="54" rx="12" fill={bg} {...L} /><circle cx="50" cy="72" r="7" fill={S.ink} /><rect x="47" y="72" width="6" height="16" rx="3" fill={S.ink} /></>);
export const Calendar: React.FC<D & {t?: string}> = ({w = 150, t = '？'}) => box(w, 120, 120, <><rect x="10" y="18" width="100" height="92" rx="12" fill="#fff" {...L} /><path d="M10 44V30Q10 18 22 18H98Q110 18 110 30V44Z" fill={S.tomato} {...L} /><path d="M36 10V26M84 10V26" {...L} strokeWidth={8} /><text x="60" y="94" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize="48" fill={S.ink}>{t}</text></>);
export const Flag: React.FC<D & {bg?: string}> = ({w = 54, bg = S.tomato}) => box(w, 60, 80, <><path d="M12 6V76" {...L} /><path d="M12 8H52L42 22L52 36H12Z" fill={bg} {...L} strokeWidth={5} /></>);
export const Cursor: React.FC<D> = ({w = 64}) => box(w, 60, 76, <path d="M8 6L52 40L32 43L44 66L33 71L22 48L8 62Z" fill="#fff" {...L} />);
/** App window with a title bar. */
export const Win: React.FC<{w: number; h: number; bar?: string; title?: React.ReactNode; bg?: string; children?: React.ReactNode}> = ({w, h, bar = S.grey, title, bg = '#fff', children}) => (
  <div style={{position: 'relative', width: w, height: h, background: bg, border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', overflow: 'hidden'}}>
    <div style={{height: 50, background: bar, borderBottom: `5px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 9, paddingLeft: 18}}>
      {[S.tomato, S.yellow, S.green].map((c) => <div key={c} style={{width: 18, height: 18, borderRadius: 18, background: c, border: `3px solid ${S.ink}`, boxSizing: 'border-box'}} />)}
      {title && <Tx size={26} style={{marginLeft: 10}}>{title}</Tx>}
    </div>
    {children}
  </div>
);
/** Thin flow line of dashes that keeps moving, so a held picture never freezes. */
export const Flow: React.FC<{d: string; f: number; c?: string; w?: number; p?: number}> = ({d, f, c = S.tomato, w = 9, p = 1}) => p <= 0 ? null : (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: clamp01(p * 3)}} fill="none" strokeLinecap="round"><path d={d} stroke="#fff" strokeWidth={w + 9} /><path d={d} stroke={c} strokeWidth={w} strokeDasharray={`${w * 2.2} ${w * 2}`} strokeDashoffset={-f * 1.8} /></svg>
);

// ------------------------------------------------------------------ the ring that comes back all through the episode
/** 想 → 做 → 看, clockwise. `t`: position of the running token in turns. */
export const Ring3: React.FC<{cx: number; cy: number; R: number; p: number; t: number; size?: number; labels?: [string, string, string]}> = ({cx, cy, R, p, t, size = 150, labels = ['想', '做', '看']}) => {
  const C = 2 * Math.PI * R;
  const pos = (u: number) => [cx + Math.sin(u * Math.PI * 2) * R, cy - Math.cos(u * Math.PI * 2) * R];
  const col = [PART.think.c, PART.tool.c, PART.env.c];
  const act = Math.floor((((t % 1) + 1) % 1) * 3 + 0.5) % 3;
  const [tx, ty] = pos(t);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}} fill="none">
        <circle cx={cx} cy={cy} r={R} stroke="#fff" strokeWidth={30} strokeDasharray={C} strokeDashoffset={C * (1 - p)} transform={`rotate(-90 ${cx} ${cy})`} />
        <circle cx={cx} cy={cy} r={R} stroke={S.ink} strokeWidth={16} strokeDasharray={C} strokeDashoffset={C * (1 - p)} transform={`rotate(-90 ${cx} ${cy})`} />
        {p > 0.98 && [1 / 6, 0.5, 5 / 6].map((u) => {
          const [x, y] = pos(u);
          return <path key={u} d="M-24 -20L18 0L-24 20Z" fill={S.ink} stroke="#fff" strokeWidth={5} transform={`translate(${x} ${y}) rotate(${u * 360})`} />;
        })}
        {p > 0.98 && <circle cx={tx} cy={ty} r={19} fill={S.tomato} stroke="#fff" strokeWidth={6} />}
      </svg>
      {labels.map((l, i) => {
        const [x, y] = pos(i / 3);
        const k = clamp01((p - i / 3) * 6);
        return (
          <div key={l} style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size, background: col[i], border: `7px solid ${S.ink}`, boxShadow: '0 0 0 6px #fff, 0 10px 12px rgba(43,33,64,0.3)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: k, transform: `scale(${(0.6 + 0.4 * k) * (p > 0.98 && act === i ? 1.1 : 1)})`}}>
            <Tx size={size * (l.length > 1 ? 0.3 : 0.48)}>{l}</Tx>
          </div>
        );
      })}
    </>
  );
};
export const Note: React.FC<{children: React.ReactNode; dark?: boolean; g: number; y?: number}> = ({children, dark, g, y = 1262}) => <Tx size={26} w={700} color={dark ? 'rgba(255,255,255,0.8)' : 'rgba(43,33,64,0.75)'} style={{position: 'absolute', left: 100, top: y, opacity: ease(g, 0, 8)}}>{children}</Tx>;
/** Red words on a coloured card: the tomato of the kit is too light there. */
export const DEEP = '#A5150F';
/** Which of the five difficulties the scene is on. */
export const Kick: React.FC<{n: number; f: number}> = ({n, f}) => <PillP x={540} y={308} size={32} bg="#fff" anim={slap(f, 2, 1)}>难点 {n}</PillP>;
/** The environment is always drawn as this dashed box: it is outside the Agent. */
export const EnvBox: React.FC<{x: number; y: number; w: number; h: number; g: number; children?: React.ReactNode}> = ({x, y, w, h, g, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', border: `6px dashed ${S.ink}`, borderRadius: 30, background: 'rgba(255,180,138,0.5)', opacity: ease(g, 0, 8)}}>{children}</div>
);
/** 做 → 环境 → 看: the acting half goes out to the environment, the feedback half comes back. (ax, ay) is under 做, ex/ey under
 * the environment box, (bx, by) its right edge and lx the left edge of 看. */
export const EnvLink: React.FC<{ax: number; ay: number; ex: number; ey: number; dip: number; bx: number; by: number; lx: number; f: number; g: number}> = ({ax, ay, ex, ey, dip, bx, by, lx, f, g}) => {
  const tip = (x: number, y: number, r: number) => <path d="M-15 -14L13 0L-15 14Z" fill={S.tomato} stroke="#fff" strokeWidth={4} strokeLinejoin="round" transform={`translate(${x} ${y}) rotate(${r})`} />;
  return (
    <>
      <Flow d={`M${ax} ${ay}C${ax} ${dip} ${ex} ${dip} ${ex} ${ey + 16}`} f={f} w={8} p={ease(g, 0, 10)} />
      <Flow d={`M${bx + 4} ${by}H${lx - 14}`} f={f} w={8} p={ease(g, 4, 12)} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: ease(g, 6, 12)}}>{tip(ex, ey + 10, -90)}{tip(lx - 10, by, 0)}</svg>
    </>
  );
};
void B; void Mo; void FONT_MONO;
