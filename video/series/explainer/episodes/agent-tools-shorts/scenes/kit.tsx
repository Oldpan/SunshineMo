// Parts for agent-tools-shorts (从零搭 Agent, episode 4) on top of shared/stickersheet.tsx and shared/stickercast.tsx.
// Cast: Clawd plays the model, Muse the person asking, the dots are the program around the model (Alfred checks, Felipe
// carries, Todd keeps the log). They only play roles; anything measured on a named product uses Robot.
// The five blocks keep one colour all episode: 写法 sky, 说明 lemon, 检查 lilac, 循环 mint, 刹车 peach. Errors are tomato.
import React from 'react';
import {box, D, L} from '../../../shared/stickercast';
import {B, CardP, clamp01, ease, FONT_MONO, FONT_ST, makeSheets, Mo, Pin, S, SheetDef, slap, Tx} from '../../../shared/stickersheet';

export * from '../../../shared/stickersheet';
export * from '../../../shared/stickercast';
export * from '../../../shared/stickerparts';

export const C = {fmt: S.sky, doc: S.lemon, check: S.lilac, loop: S.mint, brake: S.peach} as const;
export const BLOCKS = [{t: '约好写法', c: C.fmt}, {t: '工具说明', c: C.doc}, {t: '先检查', c: C.check}, {t: '循环', c: C.loop}, {t: '刹车', c: C.brake}] as const;

// ------------------------------------------------------------------ papers
const st = (c: string, w = 4) => ({fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
const DEFS = {
  cal: {bg: '#FFF1D6', line: 'rgba(43,33,64,0.10)', tile: 124, pat: (c) => <g {...st(c, 5)}><path d="M12 20H64V68H12ZM12 36H64M26 12V26M50 12V26" /><path d="M24 48H32M44 48H52" /><circle cx="96" cy="96" r="14" /><path d="M96 88V96L102 100" /></g>},
  mark: {bg: '#CDEBFF', line: 'rgba(20,90,160,0.14)', tile: 124, pat: (c) => <g {...st(c, 6)}><path d="M30 14L12 34L30 54M52 14L70 34L52 54" /><path d="M84 88H112M84 102H102" /></g>},
  book: {bg: '#FFE98A', line: 'rgba(43,33,64,0.11)', tile: 120, pat: (c) => <g {...st(c, 5)}><path d="M36 22Q22 12 8 18V58Q22 52 36 62Q50 52 64 58V18Q50 12 36 22V62" /><path d="M84 92H112M84 104H104" /></g>},
  gate: {bg: '#EADFFF', line: 'rgba(43,33,64,0.11)', tile: 120, pat: (c) => <g {...st(c, 5)}><path d="M10 62V24M62 62V24M10 30L62 44" /><path d="M84 92L94 102L112 82" /></g>},
  ring: {bg: '#D4F5E3', line: 'rgba(20,110,80,0.15)', tile: 120, pat: (c) => <g {...st(c, 5)}><path d="M54 24A24 24 0 1 0 60 42" /><path d="M44 22H58V8" /><circle cx="98" cy="96" r="6" fill={c} stroke="none" /></g>},
  school: {bg: '#FFD9E6', line: 'rgba(200,40,110,0.14)', tile: 124, pat: (c) => <g {...st(c, 5)}><path d="M10 34L42 18L74 34L42 50ZM24 42V60Q42 70 60 60V42" /><path d="M88 96H112M100 84V108" /></g>},
  plug: {bg: '#CFF1EC', line: 'rgba(10,100,95,0.15)', tile: 124, pat: (c) => <g {...st(c, 5)}><path d="M18 16V30M40 16V30M10 30H48V42Q48 56 29 56Q10 56 10 42ZM29 56V76" /><path d="M86 88H112V112H86Z" /></g>},
  shell: {bg: '#DDE4F0', line: 'rgba(30,60,120,0.14)', tile: 124, pat: (c) => <g {...st(c, 5)}><rect x="10" y="12" width="56" height="50" rx="14" /><rect x="26" y="28" width="24" height="18" rx="6" /><path d="M86 98L96 108L112 88" /></g>},
  graph: {bg: '#D9E6FF', line: 'rgba(8,45,255,0.11)', tile: 124, pat: (c) => <g {...st(c, 5)}><circle cx="20" cy="24" r="10" /><circle cx="66" cy="50" r="10" /><path d="M29 29L57 45M66 60V84" /><circle cx="66" cy="94" r="10" /></g>},
  log: {bg: '#0F3D3A', line: 'rgba(150,255,225,0.12)', tile: 124, pat: (c) => <g {...st(c, 5)}><path d="M14 18H22M34 18H70M14 38H22M34 38H60M14 58H22M34 58H66" /><path d="M92 92L100 100L114 84" /></g>, dark: true},
  exam: {bg: '#2B2450', line: 'rgba(200,185,255,0.12)', tile: 120, pat: (c) => <g {...st(c, 5)}><circle cx="36" cy="36" r="24" /><circle cx="36" cy="36" r="9" /><path d="M84 84L108 108M108 84L84 108" /></g>, dark: true},
  cream: {bg: '#FFF1D6', line: 'rgba(43,33,64,0.09)', pat: (c) => <><circle cx="24" cy="24" r="8" fill={c} /><circle cx="72" cy="72" r="8" fill={c} /></>},
} satisfies Record<string, SheetDef>;
export type SheetId = keyof typeof DEFS;
export const {Sheet, SheetPattern, SHEETS} = makeSheets<SheetId>('t_', DEFS);

// ------------------------------------------------------------------ the five blocks
/** Progress strip under the headline: the blocks fitted so far, the current one named. `n` = blocks known, `cur` = index. */
export const Blocks: React.FC<{y?: number; n: number; cur?: number; g?: number; f: number}> = ({y = 500, n, cur = n - 1, g = 99, f}) => {
  const W = [0, 1, 2, 3, 4].map((i) => (i === cur ? 332 : 104));
  return (
    <>{BLOCKS.map((b, i) => {
      const x = 540 - (W.reduce((a, c) => a + c, 0) + 4 * 28) / 2 + W.slice(0, i).reduce((a, c) => a + c + 28, 0) + W[i] / 2;
      const on = i < n;
      return (
        <Pin key={i} x={x} y={y} r={24} shadow={on} anim={i === cur ? slap(g, 0, -1, 1.4) : slap(f, i * 2, 0, 1.15)}>
          <div style={{width: W[i], height: 78, boxSizing: 'border-box', background: on ? b.c : 'rgba(255,255,255,0.5)', border: `5px ${on ? 'solid' : 'dashed'} ${on ? S.ink : S.greyDk}`, borderRadius: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
            <Mo size={42} color={on ? S.ink : S.greyDk}>{i + 1}</Mo>{i === cur && <Tx size={42}>{b.t}</Tx>}
          </div>
        </Pin>
      );
    })}</>
  );
};

// ------------------------------------------------------------------ calendar
export const hhmm = (m: number) => `${Math.floor(m / 60)}:${String(Math.round(m % 60)).padStart(2, '0')}`;
/** Wednesday from 13:00 to 17:00. `from`/`to`: the coffee, in minutes. */
export const Cal: React.FC<{w?: number; from: number; to: number; hot?: string; rowH?: number; start?: number; title?: React.ReactNode; none?: boolean}> = ({w = 860, from, to, none, hot = S.peach, rowH = 108, start = 13, title = '10 月 7 日，周三'}) => {
  const yOf = (m: number) => 84 + ((m - start * 60) / 60) * rowH;
  const zero = to - from < 1;
  const fs = (a: number, b: number) => Math.min(36, (((b - a) / 60) * rowH - 14) * 0.86);
  const ev = (a: number, b: number, c: string, t: string, time: string) => (
    <div style={{position: 'absolute', left: 156, top: yOf(a) + 2, width: w - 200, height: Math.max(10, ((b - a) / 60) * rowH - 4), background: c, border: `5px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', whiteSpace: 'nowrap'}}><Tx size={fs(a, b)}>{t}</Tx><Mo size={fs(a, b) - 2}>{time}</Mo></div>
  );
  return (
    <div style={{position: 'relative', width: w, height: 84 + (17 - start) * rowH + 24, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', overflow: 'hidden'}}>
      <div style={{height: 66, background: S.tomato, borderBottom: `6px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', paddingLeft: 28}}><Tx size={38} color="#fff">{title}</Tx></div>
      {[13, 14, 15, 16, 17].filter((h) => h >= start).map((h) => <React.Fragment key={h}><div style={{position: 'absolute', left: 150, right: 0, top: yOf(h * 60), height: 4, background: '#E4E0EE'}} /><Mo size={32} color="#5B5470" style={{position: 'absolute', left: 34, top: yOf(h * 60) - (h === 17 ? 30 : h === start ? 2 : 16)}}>{h}:00</Mo></React.Fragment>)}
      {start < 14 && ev(13.5 * 60, 14 * 60 + 50, '#E4E0EE', '上课', '13:30–14:50')}
      {none ? null : zero ? <><div style={{position: 'absolute', left: 156, top: yOf(from) - 5, width: w - 200, height: 10, background: S.tomato, borderRadius: 5}} /><div style={{position: 'absolute', left: 176, top: yOf(from) + 10, width: w - 240, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><Tx size={32} color="#A5150F">和 John 喝咖啡</Tx><Mo size={32} color="#A5150F">{hhmm(from)}–{hhmm(to)}</Mo></div></> : ev(from, to, hot, '和 John 喝咖啡', `${hhmm(from)}–${hhmm(to)}`)}
    </div>
  );
};

// ------------------------------------------------------------------ props
export const CoffeeI: React.FC<D & {empty?: number}> = ({w = 130, f = 0, empty = 0}) => box(w, 120, 120, <>
  {empty < 0.5 && [44, 62].map((x, i) => <path key={x} d={`M${x} 26Q${x - 8 + 3 * Math.sin((f + i * 20) / 9)} 16 ${x} 6`} fill="none" {...L} strokeWidth={5} opacity={0.6} />)}
  <path d="M86 50H98Q112 50 112 66Q112 82 96 82H88" fill="none" {...L} strokeWidth={8} /><path d="M18 38H88V78Q88 100 66 100H40Q18 100 18 78Z" fill="#fff" {...L} /><clipPath id="cup"><path d="M18 38H88V78Q88 100 66 100H40Q18 100 18 78Z" /></clipPath><rect x="18" y={46 + 60 * empty} width="70" height="60" fill="#9A6240" clipPath="url(#cup)" /><path d="M18 38H88V78Q88 100 66 100H40Q18 100 18 78Z" fill="none" {...L} /><path d="M10 110H96" {...L} />
</>);
export const PlugI: React.FC<D & {c?: string}> = ({w = 90, c = S.mint}) => box(w, 90, 110, <><path d="M28 8V32M62 8V32" {...L} strokeWidth={9} /><path d="M12 32H78V54Q78 78 45 78Q12 78 12 54Z" fill={c} {...L} /><path d="M45 78V104" {...L} strokeWidth={9} /></>);
/** Road barrier: `open` 0..1 lifts the arm. */
export const Barrier: React.FC<D & {open?: number}> = ({w = 260, open = 0}) => box(w, 260, 170, <>
  <rect x="14" y="60" width="40" height="100" rx="10" fill={C.check} {...L} /><circle cx="34" cy="60" r="16" fill={open > 0.5 ? S.green : S.tomato} {...L} />
  <g transform={`rotate(${-68 * open} 34 92)`}><rect x="30" y="80" width="214" height="24" rx="12" fill="#fff" {...L} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${72 + i * 44} 82L${60 + i * 44} 102`} stroke={S.tomato} strokeWidth={12} />)}</g>
</>);
export {B, CardP};
