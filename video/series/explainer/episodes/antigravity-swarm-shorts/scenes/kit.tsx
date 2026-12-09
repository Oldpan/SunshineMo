// Parts for antigravity-swarm-shorts on top of the portrait sticker kit (shared/stickerv.tsx): an original flat bee (the
// product itself draws every swarm member as a bee, queen = coordinator), sticky-note messages, a doorbell, a code card,
// evidence stamps and arrows. Everything here is drawn by us, nothing is copied from Google.
import React from 'react';
import {FONT_MONO} from '@atv/lib/theme';
import {Card, Pin, S, Tag, Tx, clamp01, ease, FONT_ST} from '../../../shared/stickerv';

export * from '../../../shared/stickerv';
export {FONT_MONO};

/** members get a colour each (the CLI derives a hue from the name; we just rotate through the palette) */
export const WHO: Record<string, string> = {
  coordinator: S.lemon,
  parser: S.sky,
  api: S.mint,
  docs: S.peach,
  verifier: S.lilac,
  monitor: S.pink,
  'fix-1': S.sky,
  'fix-2': S.mint,
  'fix-3': S.peach,
  'fix-4': S.lilac,
  narrator: S.grey,
  you: S.white,
};
export const whoColor = (n: string) => WHO[n] ?? S.sky;

// ------------------------------------------------------------------ bee
type Mood = 'work' | 'sleep' | 'dead' | 'alert' | 'happy';
export const Bee: React.FC<{s?: number; color?: string; mood?: Mood; queen?: boolean; t?: number; flip?: boolean; shadow?: boolean}> = ({s = 160, color = S.lemon, mood = 'work', queen = false, t = 0, flip = false, shadow = true}) => {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const dead = mood === 'dead';
  const body = dead ? S.grey : color;
  const flap = mood === 'sleep' ? 4 : dead ? -22 : Math.sin(t * 0.85) * 17 + 6;
  const outline = (
    <g fill="#fff" stroke="#fff" strokeWidth={20} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="80" cy="82" rx="54" ry="42" />
      <g transform={`rotate(${-flap} 70 60)`}>
        <ellipse cx="62" cy="36" rx="20" ry="32" transform="rotate(-26 62 36)" />
      </g>
      <g transform={`rotate(${flap} 96 60)`}>
        <ellipse cx="102" cy="34" rx="20" ry="32" transform="rotate(26 102 34)" />
      </g>
      <path d="M132 84 L152 80 L134 96 Z" />
      {queen ? <path d="M38 48 L42 20 L54 34 L62 14 L70 34 L82 20 L84 48 Z" /> : <path d="M44 48 Q36 28 26 16 M62 46 Q66 26 72 12" fill="none" />}
    </g>
  );
  const eyes =
    mood === 'sleep' ? (
      <g fill="none" stroke={S.ink} strokeWidth={5} strokeLinecap="round">
        <path d="M34 78 Q41 86 48 78" />
        <path d="M56 78 Q63 86 70 78" />
      </g>
    ) : mood === 'dead' ? (
      <g stroke={S.ink} strokeWidth={5} strokeLinecap="round">
        <path d="M34 72 L48 86 M48 72 L34 86" />
        <path d="M56 72 L70 86 M70 72 L56 86" />
      </g>
    ) : mood === 'happy' ? (
      <g fill="none" stroke={S.ink} strokeWidth={5} strokeLinecap="round">
        <path d="M34 82 Q41 70 48 82" />
        <path d="M56 82 Q63 70 70 82" />
      </g>
    ) : mood === 'alert' ? (
      <g>
        <circle cx="42" cy="78" r="10" fill="#fff" stroke={S.ink} strokeWidth={4} />
        <circle cx="64" cy="78" r="10" fill="#fff" stroke={S.ink} strokeWidth={4} />
        <circle cx="44" cy="79" r="5" fill={S.ink} />
        <circle cx="66" cy="79" r="5" fill={S.ink} />
      </g>
    ) : (
      <g fill={S.ink}>
        <circle cx="42" cy="78" r="6" />
        <circle cx="64" cy="78" r="6" />
      </g>
    );
  return (
    <svg width={s} height={(s * 142) / 160} viewBox="0 0 160 142" style={{display: 'block', overflow: 'visible', transform: flip ? 'scaleX(-1)' : undefined}} strokeLinecap="round" strokeLinejoin="round">
      {shadow && <ellipse cx="82" cy="136" rx="46" ry="6" fill="rgba(43,33,64,0.22)" />}
      {outline}
      <defs>
        <clipPath id={`b${uid}`}>
          <ellipse cx="80" cy="82" rx="54" ry="42" />
        </clipPath>
      </defs>
      <g transform={`rotate(${-flap} 70 60)`}>
        <ellipse cx="62" cy="36" rx="20" ry="32" transform="rotate(-26 62 36)" fill="rgba(255,255,255,0.88)" stroke={S.ink} strokeWidth={5} />
      </g>
      <g transform={`rotate(${flap} 96 60)`}>
        <ellipse cx="102" cy="34" rx="20" ry="32" transform="rotate(26 102 34)" fill="rgba(255,255,255,0.88)" stroke={S.ink} strokeWidth={5} />
      </g>
      <path d="M132 84 L152 80 L134 96 Z" fill={S.ink} />
      <ellipse cx="80" cy="82" rx="54" ry="42" fill={body} />
      <g clipPath={`url(#b${uid})`} fill={S.ink}>
        <rect x="84" y="30" width="15" height="100" rx="3" />
        <rect x="110" y="30" width="15" height="100" rx="3" />
      </g>
      <ellipse cx="80" cy="82" rx="54" ry="42" fill="none" stroke={S.ink} strokeWidth={6} />
      {!queen && (
        <g fill="none" stroke={S.ink} strokeWidth={5}>
          <path d="M44 48 Q36 28 26 16" />
          <path d="M62 46 Q66 26 72 12" />
          <circle cx="26" cy="16" r="5" fill={S.ink} />
          <circle cx="72" cy="12" r="5" fill={S.ink} />
        </g>
      )}
      {queen && (
        <g>
          <path d="M38 48 L42 20 L54 34 L62 14 L70 34 L82 20 L84 48 Z" fill={S.yellow} stroke={S.ink} strokeWidth={5} />
          <circle cx="42" cy="20" r="4" fill={S.tomato} stroke={S.ink} strokeWidth={2} />
          <circle cx="62" cy="14" r="4" fill={S.tomato} stroke={S.ink} strokeWidth={2} />
          <circle cx="82" cy="20" r="4" fill={S.tomato} stroke={S.ink} strokeWidth={2} />
        </g>
      )}
      {eyes}
      <circle cx="30" cy="92" r="6" fill={S.pink} opacity={0.7} />
      <circle cx="76" cy="92" r="6" fill={S.pink} opacity={0.7} />
      {mood === 'happy' ? <path d="M44 90 Q53 104 62 90 Z" fill={S.ink} /> : mood === 'dead' ? <path d="M44 96 L62 96" stroke={S.ink} strokeWidth={4} /> : <path d="M46 92 Q53 99 60 92" fill="none" stroke={S.ink} strokeWidth={4} />}
    </svg>
  );
};

/** A bee on a stand with a name tag under it. */
export const NamedBee: React.FC<{name: string; color?: string; s?: number; mood?: Mood; queen?: boolean; t?: number; tag?: boolean; flip?: boolean}> = ({name, color, s = 150, mood, queen, t, tag = true, flip}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4}}>
    <Bee s={s} color={color ?? whoColor(name)} mood={mood} queen={queen} t={t} flip={flip} />
    {tag && (
      <div style={{background: S.white, border: `4px solid ${S.ink}`, borderRadius: 18, padding: '1px 12px', marginTop: -4}}>
        <Tx size={Math.round(s * 0.2)} color={S.ink}>
          {name}
        </Tx>
      </div>
    )}
  </div>
);

// ------------------------------------------------------------------ messages
/** Render a message body with @mentions highlighted. */
export const MT: React.FC<{text: string; size?: number; color?: string; mark?: string}> = ({text, size = 32, color = S.ink, mark = S.sky}) => {
  const parts = text.split(/(@[#A-Za-z0-9_-]+)/g);
  return (
    <span style={{fontFamily: FONT_ST, fontWeight: 800, fontSize: size, color, lineHeight: 1.3}}>
      {parts.map((p, i) =>
        p.startsWith('@') ? (
          <span key={i} style={{background: mark, color: S.ink, borderRadius: 10, padding: '0 8px', fontFamily: FONT_MONO, fontWeight: 800, fontSize: size * 0.94, border: `3px solid ${S.ink}`}}>
            {p}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </span>
  );
};

/** A message sticky note: sequence badge, author tag, body. Wrap in <Pin r={26}> to place it. */
export const Note: React.FC<{seq?: React.ReactNode; who: string; w?: number; size?: number; kind?: 'post' | 'brief' | 'control'; ch?: string; time?: string; text: string; mark?: string; hi?: boolean; dim?: number}> = ({seq, who, w = 640, size = 30, kind = 'post', ch, time, text, mark, hi = false, dim = 1}) => {
  const bg = kind === 'brief' ? '#FFF4B8' : kind === 'control' ? '#E9E5F5' : S.white;
  return (
    <div style={{width: w, background: bg, border: `${hi ? 8 : 5}px solid ${hi ? S.tomato : S.ink}`, borderRadius: 26, boxSizing: 'border-box', padding: '14px 20px 16px', opacity: dim, borderStyle: kind === 'control' ? 'dashed' : 'solid'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6}}>
        {seq !== undefined && (
          <div style={{background: S.ink, color: '#fff', borderRadius: 12, padding: '0 12px', fontFamily: FONT_MONO, fontWeight: 800, fontSize: size * 0.82, lineHeight: 1.4}}>#{seq}</div>
        )}
        <div style={{background: whoColor(who), border: `3px solid ${S.ink}`, borderRadius: 14, padding: '0 12px'}}>
          <Tx size={size * 0.8} color={S.ink}>
            {who}
          </Tx>
        </div>
        {kind !== 'post' && (
          <div style={{background: kind === 'brief' ? S.yellow : S.greyDk, border: `3px solid ${S.ink}`, borderRadius: 14, padding: '0 10px'}}>
            <Tx size={size * 0.7} color={kind === 'brief' ? S.ink : '#fff'} style={{fontFamily: FONT_MONO}}>
              {kind}
            </Tx>
          </div>
        )}
        {time && (
          <div style={{marginLeft: 'auto'}}>
            <Tx size={size * 0.66} color={S.greyDk} style={{fontFamily: FONT_MONO}}>
              {time}
            </Tx>
          </div>
        )}
        {ch && (
          <div style={{marginLeft: time ? 0 : 'auto', background: S.ink, borderRadius: 14, padding: '0 10px'}}>
            <Tx size={size * 0.7} color="#fff" style={{fontFamily: FONT_MONO}}>
              #{ch}
            </Tx>
          </div>
        )}
      </div>
      <MT text={text} size={size} mark={mark} />
    </div>
  );
};

// ------------------------------------------------------------------ doorbell
export const Bell: React.FC<{s?: number; f?: number}> = ({s = 130, f = -1}) => {
  const ringing = f >= 0 && f < 40;
  const a = ringing ? Math.sin(f * 1.1) * 20 * (1 - f / 40) : 0;
  const w = ringing ? clamp01(1 - f / 40) : 0;
  return (
    <svg width={s} height={s} viewBox="0 0 120 120" style={{display: 'block', overflow: 'visible'}} strokeLinecap="round" strokeLinejoin="round">
      {ringing && (
        <g fill="none" stroke={S.ink} strokeWidth={6} opacity={w}>
          <path d={`M14 ${50 - f * 0.3} Q4 ${60} 14 ${70 + f * 0.3}`} />
          <path d={`M106 ${50 - f * 0.3} Q116 ${60} 106 ${70 + f * 0.3}`} />
        </g>
      )}
      <g transform={`rotate(${a} 60 18)`}>
        <circle cx="60" cy="16" r="7" fill={S.ink} />
        <path d="M24 90 Q24 36 60 28 Q96 36 96 90 Z" fill={S.yellow} stroke={S.ink} strokeWidth={6} />
        <path d="M34 80 Q34 48 54 40" fill="none" stroke="#fff" strokeWidth={6} opacity={0.8} />
        <rect x="16" y="88" width="88" height="14" rx="7" fill={S.yellow} stroke={S.ink} strokeWidth={6} />
        <circle cx={60 + a * 0.3} cy="108" r="8" fill={S.ink} />
      </g>
    </svg>
  );
};

// ------------------------------------------------------------------ code card
export const CodeCard: React.FC<{w: number; lines: React.ReactNode[]; size?: number; title?: string; shown?: number; bg?: string}> = ({w, lines, size = 28, title, shown = 99, bg = '#2B2140'}) => (
  <div style={{width: w, background: bg, border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', padding: '14px 22px 18px', overflow: 'hidden'}}>
    {title && (
      <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: size * 0.8, color: '#A99BD8', marginBottom: 8}}>{title}</div>
    )}
    {lines.map((l, i) => (
      <div key={i} style={{fontFamily: FONT_MONO, fontWeight: 600, fontSize: size, lineHeight: 1.45, color: '#F4F1FF', whiteSpace: 'pre', opacity: clamp01(shown - i), transform: `translateX(${(1 - clamp01(shown - i)) * 14}px)`}}>
        {l}
      </div>
    ))}
  </div>
);
export const K: React.FC<{c?: string; children: React.ReactNode}> = ({c = '#FFD60A', children}) => <span style={{color: c}}>{children}</span>;

// ------------------------------------------------------------------ evidence stamps
export const LEVEL = {
  实证: {bg: S.green, fg: '#fff'},
  推断: {bg: S.yellow, fg: S.ink},
  未知: {bg: S.lilac, fg: S.ink},
} as const;
export const Stamp: React.FC<{kind: keyof typeof LEVEL; size?: number; sub?: string}> = ({kind, size = 50, sub}) => (
  <div style={{display: 'inline-block', background: LEVEL[kind].bg, border: `${Math.max(5, size * 0.1)}px solid ${S.ink}`, borderRadius: size * 0.34, padding: `${size * 0.1}px ${size * 0.5}px`, textAlign: 'center', boxShadow: `inset 0 0 0 3px rgba(255,255,255,0.55)`}}>
    <Tx size={size} color={LEVEL[kind].fg} style={{display: 'block', letterSpacing: size * 0.12}}>
      {kind}
    </Tx>
    {sub && (
      <Tx size={size * 0.46} color={LEVEL[kind].fg} w={800} style={{display: 'block', opacity: 0.9}}>
        {sub}
      </Tx>
    )}
  </div>
);

// ------------------------------------------------------------------ arrows
/** Curved arrow that draws itself (p 0..1). Full-canvas svg layer; white under-stroke gives the die-cut look. */
export const Arr: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number; bend?: number; dash?: boolean; head?: boolean}> = ({x1, y1, x2, y2, p = 1, color = S.ink, w = 8, bend = 0, dash = false, head = true}) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const cx = (x1 + x2) / 2 - (dy / len) * bend * len;
  const cy = (y1 + y2) / 2 + (dx / len) * bend * len;
  const d = `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`;
  const ang = Math.atan2(y2 - cy, x2 - cx);
  const hs = w * 2.6;
  const hp = [
    [x2, y2],
    [x2 - Math.cos(ang - 0.5) * hs, y2 - Math.sin(ang - 0.5) * hs],
    [x2 - Math.cos(ang + 0.5) * hs, y2 - Math.sin(ang + 0.5) * hs],
  ]
    .map((q) => q.join(','))
    .join(' ');
  const t = clamp01(p);
  const da = dash ? `${w * 1.6} ${w * 1.4}` : undefined;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible'}} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="#fff" strokeWidth={w + 8} pathLength={1} strokeDasharray={dash ? undefined : 1} strokeDashoffset={dash ? 0 : 1 - t} opacity={dash ? t : 1} />
      <path d={d} stroke={color} strokeWidth={w} pathLength={dash ? undefined : 1} strokeDasharray={dash ? da : 1} strokeDashoffset={dash ? 0 : 1 - t} opacity={dash ? t : 1} />
      {head && t > 0.96 && <polygon points={hp} fill={color} stroke={color} strokeWidth={4} />}
    </svg>
  );
};

/** Little pill label. */
export const Pill: React.FC<{bg?: string; color?: string; size?: number; mono?: boolean; children: React.ReactNode; style?: React.CSSProperties}> = ({bg = S.white, color = S.ink, size = 28, mono = false, children, style}) => (
  <div style={{display: 'inline-block', background: bg, border: `${Math.max(3, size * 0.12)}px solid ${S.ink}`, borderRadius: size * 0.7, padding: `${size * 0.1}px ${size * 0.5}px`, ...style}}>
    <Tx size={size} color={color} style={{display: 'block', fontFamily: mono ? FONT_MONO : FONT_ST}}>
      {children}
    </Tx>
  </div>
);

/** Corner chip: what kind of evidence a scene rests on. */
export const Ev: React.FC<{kind: keyof typeof LEVEL; text: string}> = ({kind, text}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
    <Stamp kind={kind} size={30} />
    <Tx size={28} color={S.ink} w={800} style={{whiteSpace: 'nowrap'}}>
      {text}
    </Tx>
  </div>
);

export {ease};
export const bob = (f: number, amp = 8, period = 40, ph = 0) => Math.sin(((f + ph) / period) * Math.PI * 2) * amp;
export const useId0 = () => 0;
export const Dot: React.FC<{c?: string; s?: number}> = ({c = S.green, s = 18}) => <span style={{display: 'inline-block', width: s, height: s, borderRadius: s, background: c, border: `3px solid ${S.ink}`}} />;
export const Pn = Pin;

/** Pin + Tag with the cheap die-cut. */
export const TagP: React.FC<{x: number; y: number; anim?: React.CSSProperties; bg?: string; color?: string; size?: number; sub?: string; children: React.ReactNode}> = ({x, y, anim, bg, color, size = 44, sub, children}) => (
  <Pin x={x} y={y} anim={anim} r={size * 0.5}>
    <Tag bg={bg} color={color} size={size} sub={sub}>
      {children}
    </Tag>
  </Pin>
);
/** Pin + Card with the cheap die-cut. */
export const CardP: React.FC<{x: number; y: number; w: number; h: number; bg?: string; r?: number; anim?: React.CSSProperties; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, bg, r = 30, anim, style, children}) => (
  <Pin x={x} y={y} anim={anim} r={r}>
    <Card w={w} h={h} bg={bg} r={r} style={style}>
      {children}
    </Card>
  </Pin>
);
/** a sheet-coloured scrim: dims everything painted before it (used to push earlier content back) */
export const gone = (f: number, dur = 16) => f >= dur;

/** Centred absolute placement WITHOUT the die-cut filter (for things that draw their own outline, like Bee). */
export const At: React.FC<{x: number; y: number; anim?: React.CSSProperties; style?: React.CSSProperties; children: React.ReactNode}> = ({x, y, anim, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, ...style}}>
    <div style={{position: 'absolute', left: 0, top: 0, transform: 'translate(-50%, -50%)'}}>
      <div style={{...anim}}>{children}</div>
    </div>
  </div>
);
