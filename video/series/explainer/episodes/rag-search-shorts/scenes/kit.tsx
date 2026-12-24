// Parts for rag-search-shorts (从零搭 Agent, episode 3) on top of shared/stickersheet.tsx and shared/stickercast.tsx.
// Cast: Clawd plays the model, Muse the person asking, Alfred (dot) the searcher, Todd the filing clerk, Felipe the carrier.
// They only play roles; anything tested on a named product or attacked in a paper uses Robot and Person.
// Colours that keep one meaning all episode: 按意思找（向量） sky, 按字面找（BM25） peach, 重排 lilac, 找到的 mint, 漏掉的 tomato.
import React from 'react';
import {box, D, L} from '../../../shared/stickercast';
import {B, CardP, clamp01, ease, FONT_ST, makeSheets, Mo, Pin, S, SheetDef, Tx} from '../../../shared/stickersheet';

export * from '../../../shared/stickersheet';
export * from '../../../shared/stickercast';

export const C = {vec: S.sky, word: S.peach, rank: S.lilac, hit: S.mint, miss: S.tomato, model: S.yellow} as const;

// ------------------------------------------------------------------ papers
const st = (c: string, w = 4) => ({fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
const DEFS = {
  chat: {bg: '#FFF1D6', line: 'rgba(43,33,64,0.10)', tile: 120, pat: (c) => <g {...st(c, 5)}><circle cx="32" cy="30" r="18" /><path d="M45 43L60 58" /><path d="M78 74H110V106H78ZM86 86H102M86 95H98" /></g>},
  globe: {bg: '#CDEBFF', line: 'rgba(20,90,160,0.14)', tile: 124, pat: (c) => <g {...st(c)}><circle cx="36" cy="36" r="24" /><path d="M12 36H60M36 12Q20 36 36 60M36 12Q52 36 36 60" /><path d="M84 88H112V114H84ZM84 97H112M92 84V91M104 84V91" /></g>},
  rail: {bg: '#DDE4F0', line: 'rgba(30,60,120,0.14)', tile: 120, pat: (c) => <g {...st(c, 5)}><path d="M0 22H120M0 44H120M14 16V50M44 16V50M74 16V50M104 16V50" /><circle cx="30" cy="92" r="9" /><circle cx="90" cy="92" r="9" /><path d="M39 92H81" /></g>},
  scissors: {bg: '#FFE98A', line: 'rgba(43,33,64,0.11)', tile: 116, pat: (c) => <g {...st(c, 5)}><circle cx="18" cy="20" r="9" /><circle cx="18" cy="48" r="9" /><path d="M26 25L60 46M26 43L60 22" /><path d="M66 90H78M88 90H100M110 90H116M0 90H8M20 90H32M42 90H54" /></g>},
  tag: {bg: '#D8F3E4', line: 'rgba(20,110,80,0.15)', tile: 116, pat: (c) => <g {...st(c, 5)}><path d="M10 34L32 12H64V44L42 66Z" /><circle cx="52" cy="24" r="4" fill={c} stroke="none" /><path d="M76 96H108M76 84H98" /></g>},
  map: {bg: '#CFF1EC', line: 'rgba(10,100,95,0.15)', tile: 128, pat: (c) => <g {...st(c)}><path d="M0 40Q30 20 60 40T128 36" strokeDasharray="10 9" /><path d="M34 74Q34 58 48 58Q62 58 62 74Q62 86 48 102Q34 86 34 74Z" /><circle cx="48" cy="73" r="5" fill={c} stroke="none" /><path d="M92 90L106 104M106 90L92 104" /></g>},
  letters: {bg: '#FFD8C6', line: 'rgba(150,60,20,0.16)', tile: 120, pat: (c) => <g fill={c} fontFamily={FONT_ST} fontWeight={900}><text x="8" y="46" fontSize="42" transform="rotate(-8 20 30)">字</text><text x="70" y="58" fontSize="34">A</text><text x="18" y="104" fontSize="34">9</text><text x="68" y="108" fontSize="38" transform="rotate(7 80 95)">词</text></g>},
  merge: {bg: '#EADFFF', line: 'rgba(43,33,64,0.11)', tile: 120, pat: (c) => <g {...st(c, 6)}><path d="M14 10Q14 42 46 46H70M14 82Q14 50 46 46" /><path d="M60 36L72 46L60 56" /><circle cx="98" cy="96" r="6" fill={c} stroke="none" /></g>},
  podium: {bg: '#FFD9E6', line: 'rgba(200,40,110,0.14)', tile: 120, pat: (c) => <g {...st(c, 5)}><path d="M8 66V44H28V26H50V52H70V66Z" /><path d="M39 6L43 14H51L45 19L47 27" opacity="0" /><path d="M88 84L112 108M112 84L88 108" /></g>},
  leaf: {bg: '#0F3D3A', line: 'rgba(150,255,225,0.12)', tile: 120, pat: (c) => <g {...st(c, 5)}><path d="M12 58Q12 14 60 12Q60 58 16 58M12 62L42 30" /><path d="M96 78V108M96 92L110 80M96 96L82 86" /></g>, dark: true},
  loop: {bg: '#D9E6FF', line: 'rgba(8,45,255,0.11)', tile: 120, pat: (c) => <g {...st(c, 5)}><path d="M54 24A24 24 0 1 0 60 42" /><path d="M44 22H58V8" /><path d="M86 88Q86 78 96 78Q106 78 106 88Q106 95 96 99V104" /><circle cx="96" cy="113" r="3" fill={c} stroke="none" /></g>},
  alarm: {bg: '#3A1420', line: 'rgba(255,170,180,0.12)', tile: 120, pat: (c) => <g {...st(c, 5)}><path d="M36 10L64 60H8Z" /><path d="M36 28V42" /><circle cx="36" cy="51" r="3" fill={c} stroke="none" /><path d="M84 88L108 112M108 88L84 112" /></g>, dark: true},
  cream: {bg: '#FFF1D6', line: 'rgba(43,33,64,0.09)', pat: (c) => <><circle cx="24" cy="24" r="8" fill={c} /><circle cx="72" cy="72" r="8" fill={c} /></>},
} satisfies Record<string, SheetDef>;
export type SheetId = keyof typeof DEFS;
export const {Sheet, SheetPattern, SHEETS} = makeSheets<SheetId>('r_', DEFS);

// ------------------------------------------------------------------ papers and chunks
/** Grey text lines that stand for "some text". */
export const Lines: React.FC<{n: number; w: number; h?: number; gap?: number; c?: string; seed?: number}> = ({n, w, h = 12, gap = 14, c = '#C9C4D6', seed = 0}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap}}>{Array.from({length: n}, (_, i) => <div key={i} style={{width: w * [1, 0.86, 0.94, 0.7, 0.9][(i + seed) % 5], height: h, borderRadius: h, background: c}} />)}</div>
);
/** One piece of a cut-up document. */
export const Piece: React.FC<{w: number; h: number; bg?: string; children?: React.ReactNode; r?: number; dash?: boolean; pad?: string}> = ({w, h, bg = '#fff', children, r = 20, dash, pad = '0 22px'}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', background: dash ? 'rgba(255,255,255,0.45)' : bg, border: `6px ${dash ? 'dashed' : 'solid'} ${S.ink}`, borderRadius: r, padding: pad, display: 'flex', flexDirection: 'column', justifyContent: 'center', overflow: 'hidden'}}>{children}</div>
);
export const PieceP: React.FC<{x: number; y: number; w: number; h: number; bg?: string; r?: number; dash?: boolean; pad?: string; anim?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, anim, r = 20, dash, ...p}) => (
  <Pin x={x} y={y} r={r} anim={anim} shadow={!dash}><Piece r={r} dash={dash} {...p} /></Pin>
);
export const DocI: React.FC<D & {c?: string; n?: number}> = ({w = 150, c = '#fff', n = 5}) => box(w, 120, 150, <><path d="M14 8H82L108 34V142H14Z" fill={c} {...L} /><path d="M82 8V34H108" fill="none" {...L} />{Array.from({length: n}, (_, i) => <path key={i} d={`M30 ${50 + i * 19}H${i % 3 === 2 ? 74 : 92}`} stroke={S.greyDk} strokeWidth={7} strokeLinecap="round" />)}</>);
export const Lens: React.FC<D & {c?: string}> = ({w = 130, c = '#E9F8FF'}) => box(w, 120, 120, <><path d="M78 78L108 108" {...L} strokeWidth={18} /><path d="M80 80L106 106" stroke={S.yellow} strokeWidth={7} strokeLinecap="round" /><circle cx="48" cy="48" r="36" fill={c} {...L} strokeWidth={8} /><path d="M28 40Q34 26 48 24" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" /></>);
export const Drawer: React.FC<D & {t?: string; c?: string}> = ({w = 200, t = '索引', c = S.mint}) => box(w, 200, 170, <><rect x="8" y="8" width="184" height="154" rx="18" fill={c} {...L} />{[0, 1].map((i) => <g key={i}><rect x="24" y={24 + i * 66} width="152" height="54" rx="10" fill="#fff" {...L} strokeWidth={5} /><path d={`M86 ${i ? 118 : 68}H114`} {...L} strokeWidth={i ? 8 : 5} /></g>)}<text x="100" y="54" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize={t.length > 5 ? 27 : 32} fill={S.ink}>{t}</text></>);
export const Scissors: React.FC<D> = ({w = 90}) => box(w, 100, 90, <><path d="M30 26L92 66M30 64L92 24" {...L} strokeWidth={9} /><circle cx="20" cy="20" r="13" fill="#fff" {...L} /><circle cx="20" cy="70" r="13" fill="#fff" {...L} /></>);
export const FlagI: React.FC<D & {c?: string}> = ({w = 60, c = S.tomato}) => box(w, 60, 80, <><path d="M12 6V74" {...L} strokeWidth={7} /><path d="M14 10H52L42 24L52 38H14Z" fill={c} {...L} strokeWidth={5} /></>);
export const CrownI: React.FC<D> = ({w = 80}) => box(w, 100, 70, <path d="M10 60L4 16L30 34L50 6L70 34L96 16L90 60Z" fill={S.yellow} {...L} />);
export const ClockI: React.FC<D & {turn?: number}> = ({w = 80, turn = 0}) => box(w, 100, 100, <><circle cx="50" cy="50" r="40" fill="#fff" {...L} /><path d={`M50 50L${50 + 26 * Math.sin(turn)} ${50 - 26 * Math.cos(turn)}M50 50L66 58`} {...L} strokeWidth={7} /></>);

// ------------------------------------------------------------------ the one number the episode follows
/** Contextual Retrieval, 1 − recall@20 averaged over domains. */
export const STEPS = [{t: '原来', v: 5.7, c: C.vec}, {t: '每块补上来历', v: 3.7, c: C.hit}, {t: '再加按字面找', v: 2.9, c: C.word}, {t: '最后重排', v: 1.9, c: C.rank}] as const;
/** The running chart. `n` rows are known; row n-1 is the one just said (g = frames since then). */
export const Miss: React.FC<{x?: number; y: number; w?: number; n: number; g: number; anim?: React.CSSProperties; rows?: number}> = ({x = 100, y, w = 860, n, g, anim, rows = 4}) => {
  const rh = 78;
  return (
    <CardP x={x} y={y} w={w} h={88 + rows * rh + 14} r={34} bg="#fff" anim={anim}>
      <B x={28} y={18}><Tx size={38}>漏掉的比例</Tx></B>
      <B x={w - 330} y={27}><Tx size={28} w={800} color="#5B5470">取前 20 块，越短越好</Tx></B>
      {STEPS.slice(0, rows).map((s, i) => {
        const known = i < n - 1 || (i === n - 1 && g >= 0);
        const k = i === n - 1 ? ease(g, 2, 22) : 1;
        const from = i ? STEPS[i - 1].v : 0;
        const v = i === n - 1 ? (i ? from + (s.v - from) * k : s.v * k) : s.v;
        return (
          <div key={s.t} style={{position: 'absolute', left: 22, top: 80 + i * rh, height: rh, display: 'flex', alignItems: 'center'}}>
            <div style={{width: 244, textAlign: 'right', paddingRight: 18, boxSizing: 'border-box'}}><Tx size={34} color={known ? S.ink : S.greyDk}>{i < Math.max(n, 2) ? s.t : ''}</Tx></div>
            {known ? <><div style={{width: 66 * v, height: 46, background: i === n - 1 ? S.tomato : '#FFB3AA', border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} /><Mo size={i === n - 1 ? 48 : 38} style={{marginLeft: 14}}>{v.toFixed(1)}%</Mo></>
              : <><div style={{width: 120, height: 42, border: `5px dashed ${S.greyDk}`, borderRadius: 12, boxSizing: 'border-box'}} /><Mo size={36} color={S.greyDk} style={{marginLeft: 14}}>?</Mo></>}
          </div>
        );
      })}
    </CardP>
  );
};
/** A hundred things that should be found; `lost` of them slip through. */
export const Hundred: React.FC<{lost: number[]; k: number; s?: number; gap?: number}> = ({lost, k, s = 30, gap = 9}) => (
  <div style={{display: 'grid', gridTemplateColumns: `repeat(20, ${s}px)`, gap}}>
    {Array.from({length: 100}, (_, i) => {
      const o = lost.includes(i) ? k : 0;
      return <div key={i} style={{width: s, height: s, borderRadius: 8, boxSizing: 'border-box', border: `4px solid ${S.ink}`, background: o > 0.5 ? S.tomato : S.mint, transform: `scale(${1 + 0.25 * o})`}} />;
    })}
  </div>
);

// ------------------------------------------------------------------ rankings
export const RankRow: React.FC<{n: React.ReactNode; t: React.ReactNode; bg?: string; w?: number; h?: number; hot?: boolean; size?: number}> = ({n, t, bg = '#fff', w = 360, h = 74, hot, size = 38}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', background: bg, border: `${hot ? 7 : 5}px solid ${S.ink}`, borderRadius: 18, display: 'flex', alignItems: 'center', gap: 16, padding: '0 18px'}}>
    <div style={{width: 46, height: 46, borderRadius: 46, background: S.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}><Mo size={30} color="#fff">{n}</Mo></div><Tx size={size}>{t}</Tx>
  </div>
);
/** Line art over the page. */
export const Ink: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', ...style}} fill="none" strokeLinecap="round" strokeLinejoin="round">{children}</svg>;
/** A line that draws itself, with a white edge so it reads on any paper. */
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; edge?: string}> = ({d, p, c = S.ink, w = 9, edge = '#fff'}) => p <= 0 ? null : <><path d={d} stroke={edge} strokeWidth={w + 10} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p)} /><path d={d} stroke={c} strokeWidth={w} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p)} /></>;
