// Parts for agent-proactive-shorts (从零搭 Agent, episode 11, the last one) on top of shared/sticker{sheet,cast,parts}.tsx.
// One example runs through it: you copy the totals of 12 PDFs into a table, and something you never called speaks up.
// Colours that stay put: yellow = you, sky = what the agent guesses or says, mint = worth it, tomato = a bother.
// Cast: Muse plays you and Clawd the helper in the table example and the season map; every paper, product or number uses
// the unbranded Robot / Person.
import React from 'react';
import {box, D, L} from '../../../shared/stickercast';
import {clamp01, CrossI, ease, FONT_ST, makeSheets, Mo, Pin, S, SheetDef, slap, TickI, Tx as TxI} from '../../../shared/stickersheet';
import {Mono} from '../../../shared/stickerparts';

export * from '../../../shared/stickersheet';
export * from '../../../shared/stickercast';
export * from '../../../shared/stickerparts';
// one text per line: the shared Tx is inline, so two in a row would run together
export const Tx: React.FC<React.ComponentProps<typeof TxI>> = ({style, ...p}) => <TxI {...p} style={{display: 'block', ...style}} />;

export const C = {you: S.yellow, it: '#BFE6FF', itBg: '#E7F6FF', good: '#8FE3BD', goodBg: '#DDF8EA', bad: '#FF8A7E', badBg: '#FFE1DD', sub: '#5F5778', idle: '#EFEBF7', night: '#1D2547', term: '#211A38'} as const;

// ------------------------------------------------------------------ papers
const st = (c: string, w = 5) => ({fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
const DEFS = {
  desk: {bg: '#D3F0D6', line: 'rgba(20,110,60,0.15)', tile: 128, pat: (c) => <g {...st(c)}><path d="M8 12H76V60H8ZM8 28H76M8 44H76M30 12V60M53 12V60" /><path d="M90 84H112L120 92V120H90Z" /></g>},
  term: {bg: '#2A2145', line: 'rgba(200,180,255,0.13)', tile: 124, pat: (c) => <g {...st(c)}><path d="M12 22L32 38L12 54M42 56H70" /><path d="M86 92H116M86 106H106" /></g>, dark: true},
  shell: {bg: '#DDE7FF', line: 'rgba(30,60,170,0.14)', tile: 124, pat: (c) => <g {...st(c)}><path d="M44 6L78 24V60L44 78L10 60V24ZM44 6V42M10 24L44 42L78 24" /><path d="M92 96H118M92 110H108" /></g>},
  thin: {bg: '#FFE7C7', line: 'rgba(170,95,10,0.15)', tile: 124, pat: (c) => <g {...st(c)}><path d="M12 14H70M12 30H54M12 46H64M12 62H40" /><path d="M96 84V116M86 106L96 116L106 106" /></g>},
  bugs: {bg: '#FFDCD6', line: 'rgba(190,45,25,0.13)', tile: 124, pat: (c) => <g {...st(c)}><ellipse cx="40" cy="42" rx="17" ry="22" /><path d="M40 20V64M8 26L23 34M6 44H23M8 62L23 52M72 26L57 34M74 44H57M72 62L57 52" /><circle cx="98" cy="98" r="11" /><path d="M106 106L118 118" /></g>},
  night: {bg: '#1D2547', line: 'rgba(170,195,255,0.15)', tile: 128, pat: (c) => <g {...st(c)}><path d="M44 10Q20 26 34 50Q48 70 72 58Q50 80 24 62Q0 40 18 18Q28 8 44 10Z" /><path d="M100 90V104M93 97H107M112 34V42M108 38H116" /></g>, dark: true},
  eye: {bg: '#D6F0F6', line: 'rgba(10,95,120,0.15)', tile: 128, pat: (c) => <g {...st(c)}><path d="M6 36Q40 4 74 36Q40 68 6 36Z" /><circle cx="40" cy="36" r="10" /><path d="M86 88H120V110H86ZM96 118H110" /></g>},
  scale: {bg: '#FFF0A8', line: 'rgba(125,95,0,0.16)', tile: 128, pat: (c) => <g {...st(c)}><path d="M42 10V66M26 68H58M10 22H74M10 22L2 44H18ZM74 22L66 44H82Z" /><circle cx="104" cy="104" r="11" /></g>},
  pair: {bg: '#DDF3C4', line: 'rgba(60,110,10,0.15)', tile: 128, pat: (c) => <g {...st(c)}><circle cx="28" cy="34" r="20" /><circle cx="74" cy="34" r="20" /><path d="M48 34H54M88 96H118M108 86L118 96L108 106" /></g>},
  notes: {bg: '#E6DEFF', line: 'rgba(75,45,175,0.13)', tile: 124, pat: (c) => <g {...st(c)}><path d="M14 40V66H26L30 40ZM30 40L40 12Q52 12 48 34H66Q72 36 70 44L64 64Q62 68 54 68H30" /><path d="M90 92L110 112M110 92L90 112" /></g>},
  lock: {bg: '#FFD9E6', line: 'rgba(170,30,90,0.13)', tile: 124, pat: (c) => <g {...st(c)}><path d="M22 34V24Q22 8 38 8Q54 8 54 24V34M12 34H64V72H12ZM38 48V58" /><path d="M88 94H116V114H98L90 120V114H88Z" /></g>},
  map: {bg: '#CFE9FF', line: 'rgba(20,90,160,0.14)', tile: 128, pat: (c) => <g {...st(c)}><rect x="8" y="10" width="28" height="28" rx="8" /><rect x="52" y="10" width="28" height="28" rx="8" /><rect x="8" y="54" width="28" height="28" rx="8" /><path d="M36 24H52M22 38V54" /><circle cx="104" cy="104" r="11" /></g>},
  cream: {bg: '#FFF1D6', line: 'rgba(43,33,64,0.09)', pat: (c) => <><circle cx="24" cy="24" r="8" fill={c} /><circle cx="72" cy="72" r="8" fill={c} /></>},
} satisfies Record<string, SheetDef>;
export type SheetId = keyof typeof DEFS;
export const {Sheet, SheetPattern, SHEETS} = makeSheets<SheetId>('z_', DEFS, 1246);

// ------------------------------------------------------------------ icons
export const PdfI: React.FC<D & {c?: string}> = ({w = 90, c = '#fff'}) => box(w, 100, 124, <><path d="M10 8H66L90 32V116H10Z" fill={c} {...L} /><path d="M66 8V32H90" fill="none" {...L} /><rect x="2" y="56" width="78" height="38" rx="8" fill={S.tomato} {...L} strokeWidth={5} /><text x="41" y="84" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize={28} fill="#fff">PDF</text></>);
export const InboxI: React.FC<D & {c?: string; up?: boolean}> = ({w = 130, c = '#fff', up}) => box(w, 130, 116, <><path d="M8 62L26 30H104L122 62V108H8Z" fill={c} {...L} /><path d="M8 62H42Q46 80 65 80Q84 80 88 62H122" fill="none" {...L} /><path d={up ? 'M65 50V8M50 22L65 6L80 22' : 'M65 4V46M50 32L65 48L80 32'} fill="none" {...L} strokeWidth={9} stroke={S.tomato} /></>);
export const MoonI: React.FC<D> = ({w = 110}) => box(w, 110, 110, <path d="M66 8Q32 26 42 60Q54 92 96 84Q74 110 42 98Q6 82 12 46Q20 12 66 8Z" fill={S.yellow} {...L} />);
export const ScreenI: React.FC<D & {c?: string}> = ({w = 150, c = '#fff'}) => box(w, 150, 128, <><rect x="8" y="8" width="134" height="84" rx="12" fill={c} {...L} /><path d="M75 92V114M44 118H106" {...L} strokeWidth={8} /></>);
export const PhoneI: React.FC<D & {hot?: number}> = ({w = 150, hot = -1}) => box(w, 120, 190, <><rect x="8" y="8" width="104" height="174" rx="20" fill="#fff" {...L} /><path d="M46 20H74" {...L} strokeWidth={5} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={24 + (i % 2) * 40} y={36 + Math.floor(i / 2) * 42} width="32" height="32" rx="9" fill={i === hot ? S.tomato : [S.lemon, S.sky, S.mint, S.lilac, S.peach, S.pink][i]} {...L} strokeWidth={5} />)}</>);
export const ThumbI: React.FC<D & {c?: string; down?: boolean}> = ({w = 100, c = C.good, down}) => box(w, 100, 100, <g transform={down ? 'rotate(180 50 50)' : undefined}><path d="M10 46H30V90H10Z" fill="#fff" {...L} /><path d="M30 48L46 12Q62 12 58 38H82Q92 40 90 52L84 80Q82 90 70 90H30Z" fill={c} {...L} /></g>);
export const CalI: React.FC<D> = ({w = 110}) => box(w, 110, 110, <><rect x="8" y="18" width="94" height="84" rx="14" fill="#fff" {...L} /><path d="M8 32Q8 18 22 18H88Q102 18 102 32V44H8Z" fill={S.tomato} {...L} /><path d="M32 8V26M78 8V26" {...L} strokeWidth={9} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={24 + (i % 3) * 24} y={56 + Math.floor(i / 3) * 20} width="13" height="12" rx="3" fill={i === 4 ? S.tomato : S.greyDk} />)}</>);
export const CoinI: React.FC<D & {c?: string; t?: string}> = ({w = 90, c = S.yellow, t = '+'}) => box(w, 100, 100, <><circle cx="50" cy="50" r="42" fill={c} {...L} /><text x="50" y="71" textAnchor="middle" fontFamily={FONT_ST} fontWeight={900} fontSize={62} fill={S.ink}>{t}</text></>);

// ------------------------------------------------------------------ the running example: 12 PDFs into one table
const SUMS = ['4,210', '18,650', '7,980', '2,345', '9,120', '15,400'];
/** The table being filled: `n` rows done; `g`: frames since the last one landed; rows from `mine` on were filled by the
 *  helper (blue); `all`: the last two rows read “……” and 12. */
export const Ledger: React.FC<{w?: number; h?: number; rows?: number; n: number; g?: number; f: number; size?: number; mine?: number; all?: boolean}> = ({w = 540, h = 420, rows = 4, n, g = 99, f, size = 42, mine = 99, all}) => { const rh = (h - 64 - 64 - 12) / rows; return (
  <div style={{position: 'relative', width: w, height: h, boxSizing: 'border-box', background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 26, overflow: 'hidden'}}>
    <div style={{height: 64, background: C.good, borderBottom: `5px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', paddingLeft: 24}}><TxI size={38}>对账表</TxI></div>
    <div style={{height: 64, display: 'flex', borderBottom: `4px solid ${S.ink}`, boxSizing: 'border-box', background: '#F4F1FB'}}>{['第几份', '合计'].map((t, i) => <div key={t} style={{width: i ? undefined : w * 0.4, flex: i ? 1 : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', borderLeft: i ? `4px solid ${S.ink}` : undefined}}><TxI size={36} color={C.sub}>{t}</TxI></div>)}</div>
    {Array.from({length: rows}, (_, i) => { const on = i < n, last = i === n - 1, dots = all && i === rows - 2; const sum = dots ? '……' : all && i === rows - 1 ? '6,730' : SUMS[i]; return <div key={i} style={{height: rh, display: 'flex', borderBottom: i < rows - 1 ? '3px solid rgba(43,33,64,0.25)' : undefined, boxSizing: 'border-box', background: on && i >= mine ? C.itBg : last && mine > 90 ? '#FFF6D0' : undefined}}>
      <div style={{width: w * 0.4, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mo size={size} color={on ? S.ink : S.greyDk}>{dots ? '…' : all && i === rows - 1 ? 12 : i + 1}</Mo></div>
      <div style={{flex: 1, borderLeft: `4px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{on ? <Mo size={size}>{last ? sum.slice(0, Math.max(0, Math.floor(ease(g, 0, 12) * sum.length))) : sum}</Mo> : i === n ? <div style={{width: 5, height: size, background: S.ink, opacity: f % 30 < 16 ? 1 : 0}} /> : null}</div>
    </div>; })}
  </div>
); };
/** What pops up beside it. Both buttons stay white until one is pressed (`on`). */
export const Pop: React.FC<{w?: number; h?: number; size?: number; children: React.ReactNode; btn?: boolean; on?: 'yes' | 'no'; bs?: number}> = ({w = 620, h, size = 56, children, btn, on, bs = size * 0.82}) => (
  <div style={{width: w, height: h, whiteSpace: 'nowrap', display: 'flex', flexDirection: 'column', alignItems: 'center', boxSizing: 'border-box', background: C.it, border: `6px solid ${S.ink}`, borderRadius: 34, padding: `${size * 0.4}px ${size * 0.4}px ${size * 0.52}px`}}>
    <Tx size={size} style={{lineHeight: 1.25}}>{children}</Tx>
    {btn && <div style={{display: 'flex', gap: 22, marginTop: size * 0.36}}>{(['yes', 'no'] as const).map((k) => <div key={k} style={{background: on === k ? S.yellow : '#fff', border: `5px solid ${S.ink}`, borderRadius: 24, padding: `${bs * 0.08}px ${bs * 0.72}px ${bs * 0.24}px`, transform: on === k ? 'scale(1.1)' : undefined, opacity: on && on !== k ? 0.5 : 1}}><TxI size={bs}>{k === 'yes' ? '好' : '不用'}</TxI></div>)}</div>}
  </div>
);

// ------------------------------------------------------------------ terminal, code, dots
/** A terminal: dark window, one Mono line per row; a line is [text, colour?]. `n`: lines shown. */
export const Term: React.FC<{w?: number; h: number; title?: string; size?: number; lines: readonly (readonly [string, string?])[]; n?: number; f?: number; lh?: number}> = ({w = 860, h, title = '终端', size = 42, lines, n = 99, f = 0, lh = 1.5}) => (
  <div style={{position: 'relative', width: w, height: h, boxSizing: 'border-box', background: C.term, border: `6px solid ${S.ink}`, borderRadius: 26, overflow: 'hidden'}}>
    <div style={{height: 60, background: S.grey, borderBottom: `5px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 9, paddingLeft: 18}}>{[S.tomato, S.yellow, S.green].map((c) => <div key={c} style={{width: 18, height: 18, borderRadius: 18, background: c, border: `3px solid ${S.ink}`, boxSizing: 'border-box'}} />)}<TxI size={36} style={{marginLeft: 10}}>{title}</TxI></div>
    <div style={{padding: '16px 30px'}}>{lines.slice(0, n).map(([t, c], i) => <div key={i} style={{height: size * lh, display: 'flex', alignItems: 'center', whiteSpace: 'pre'}}><Mono size={size} color={c ?? '#fff'} style={{whiteSpace: 'pre'}}>{t}</Mono>{i === Math.min(n, lines.length) - 1 && <span style={{width: size * 0.5, height: size, marginLeft: 8, background: '#fff', opacity: f % 30 < 16 ? 0.9 : 0}} />}</div>)}</div>
  </div>
);
/** 300 questions as dots, 30 to a row; the first `n` solved, the ones past `was` in a second colour. */
export const Three: React.FC<{n: number; was?: number; g: number; s?: number; gap?: number; c?: string}> = ({n, was = 0, g, s = 21, gap = 6, c = S.green}) => (
  <div style={{display: 'grid', gridTemplateColumns: `repeat(30, ${s}px)`, gap}}>{Array.from({length: 300}, (_, i) => { const on = i < was || (i < n && g >= ((i - was) / Math.max(1, n - was)) * 20); return <div key={i} style={{width: s, height: s, borderRadius: s, boxSizing: 'border-box', background: on ? (i < was ? '#BDEBD4' : c) : s < 16 ? '#DAD5EA' : '#fff', border: s < 16 ? undefined : `3px solid ${on ? S.ink : 'rgba(43,33,64,0.3)'}`}} />; })}</div>
);

// ------------------------------------------------------------------ guesses and the reckoning
/** One guess about you with how sure it is, 0..10 lamps (below 0: not said yet). */
export const Guess: React.FC<{w?: number; h?: number; t: React.ReactNode; k: number; size?: number; off?: boolean; bg?: string}> = ({w = 860, h = 150, t, k, size = 52, off, bg = '#fff'}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', background: off ? C.idle : bg, border: `6px solid ${S.ink}`, borderRadius: 30, padding: '0 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', whiteSpace: 'nowrap'}}>
    <TxI size={size}>{t}</TxI>
    {k >= 0 && <div style={{display: 'flex', alignItems: 'center', gap: 16}}><div style={{display: 'flex', gap: 5}}>{Array.from({length: 10}, (_, i) => <div key={i} style={{width: 17, height: 46, borderRadius: 7, boxSizing: 'border-box', border: `4px solid ${S.ink}`, background: i < Math.round(k) ? S.sky : '#fff'}} />)}</div><TxI size={size * 0.86} style={{width: size * 2, textAlign: 'right'}}>{['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'][Math.round(k)]}成</TxI></div>}
  </div>
);
export const GuessP: React.FC<{x?: number; y: number; g: number; rot?: number} & React.ComponentProps<typeof Guess>> = ({x = 100, y, g, rot = 0.4, ...p}) => g < 0 ? null : <Pin x={x + (p.w ?? 860) / 2} y={y + (p.h ?? 150) / 2} r={30} anim={slap(g, 0, rot, 1.1)}><Guess {...p} /></Pin>;
/** A pair of scales; `t` -1..1 tips it right (+) or left (-). Pans hang at x = 150 and 710 of an 860×h box. */
export const Scales: React.FC<{w?: number; h?: number; t: number; left?: React.ReactNode; right?: React.ReactNode}> = ({w = 860, h = 420, t, left, right}) => { const a = t * 9, r = 280, dy = Math.sin((a * Math.PI) / 180) * r, cx = w / 2, top = 70; const pan = (s: -1 | 1, kid: React.ReactNode, c: string) => { const x = cx + s * r, y = top + s * dy; return <><path d={`M${x} ${y}L${x - 105} ${y + 175}M${x} ${y}L${x + 105} ${y + 175}`} {...L} strokeWidth={5} /><path d={`M${x - 130} ${y + 175}H${x + 130}Q${x + 110} ${y + 232} ${x} ${y + 232}Q${x - 110} ${y + 232} ${x - 130} ${y + 175}Z`} fill={c} {...L} /><foreignObject x={x - 130} y={y + 15} width={260} height={160} style={{overflow: 'visible'}}><div style={{width: 260, height: 160, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 6, flexWrap: 'wrap'}}>{kid}</div></foreignObject></>; }; return (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block', overflow: 'visible'}}>
    <path d={`M${cx} ${top}V${h - 34}`} {...L} strokeWidth={18} /><path d={`M${cx - 130} ${h - 14}H${cx + 130}L${cx + 90} ${h - 50}H${cx - 90}Z`} fill={S.greyDk} {...L} />
    <path d={`M${cx - r} ${top - dy}L${cx + r} ${top + dy}`} {...L} strokeWidth={16} /><circle cx={cx} cy={top} r={20} fill={S.yellow} {...L} />
    {pan(-1, left, C.good)}{pan(1, right, C.bad)}
  </svg>
); };

// ------------------------------------------------------------------ where we are
const HALF = [['你喊它', S.lemon], ['你没喊它', C.it]] as const;
/** The two halves of the episode. */
export const Halves: React.FC<{cur: 0 | 1; f: number; y?: number; dark?: boolean}> = ({cur, f, y = 502}) => (
  <Pin x={530} y={y} r={26} anim={slap(f, 2, 0, 1.08)}><div style={{display: 'flex', width: 860, height: 76, background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 26, overflow: 'hidden', boxSizing: 'border-box'}}>
    {HALF.map(([n, c], i) => <div key={n} style={{flex: i === cur ? 1.3 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: i === cur ? c : i < cur ? '#FFFDF5' : C.idle, borderRight: i ? undefined : `4px solid ${S.ink}`, whiteSpace: 'nowrap'}}><TxI size={i === cur ? 44 : 38} color={i <= cur ? S.ink : S.greyDk}>{n}</TxI></div>)}
  </div></Pin>
);
/** z z z above someone asleep. */
export const Zzz: React.FC<{f: number; s?: number; c?: string}> = ({f, s = 60, c = '#fff'}) => <div style={{position: 'relative', width: s * 2, height: s * 2}}>{[0, 1, 2].map((i) => <span key={i} style={{position: 'absolute', left: i * s * 0.55, bottom: i * s * 0.6, fontFamily: FONT_ST, fontWeight: 900, fontSize: s * (0.6 + i * 0.22), color: c, opacity: 0.35 + 0.65 * (Math.sin(f / 12 - i) > 0 ? 1 : 0)}}>z</span>)}</div>;
/** A round tick or cross badge. */
export const Badge: React.FC<{ok: boolean; s?: number}> = ({ok, s = 84}) => <div style={{width: s, height: s, borderRadius: s, background: ok ? S.green : S.tomato, border: `6px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{ok ? <TickI s={s * 0.56} c="#fff" /> : <CrossI s={s * 0.5} c="#fff" />}</div>;
export {ease, clamp01, FONT_ST};
