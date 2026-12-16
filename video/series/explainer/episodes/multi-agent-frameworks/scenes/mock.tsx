// Mock-UI kit for the animated demos: a window frame, status pills, a phone, a typing terminal, a mouse cursor and
// animated connectors. Everything is plain divs / svg (no filters), positioned in the panel's 900×556 content area.
// The demos are drawn from the products' documented behaviour and their official screenshots; they are labelled 「界面示意」.
import React from 'react';
import {Tx, S, ease, lerp, clamp01, wiggle} from './common';

export const MONO = '"JetBrains Mono", "Noto Sans SC", monospace';
export const UIF = '"Noto Sans SC", sans-serif';
export type Pal = {bg: string; panel: string; line: string; text: string; dim: string; accent: string; green: string; amber: string; red: string};
export const DK: Pal = {bg: '#15151a', panel: '#1f1f26', line: '#33333d', text: '#ececf1', dim: '#8d8d9c', accent: '#5b9bff', green: '#34d399', amber: '#fbbf24', red: '#f87171'};
export const LT: Pal = {bg: '#f4f4f7', panel: '#ffffff', line: '#e2e2ea', text: '#1d1d24', dim: '#7b7b8a', accent: '#6d4aff', green: '#16a34a', amber: '#d97706', red: '#dc2626'};

export const PW = 900;
export const PH = 556; // content height (panel is 600 high with a 44 px title bar)

/** Which acts are showing: an act is visible from beat `from` until beat `to` (exclusive), with a short fade. */
export const actOpacity = (b: number[], from: number, to?: number) => Math.min(clamp01(b[from] / 9), to === undefined ? 1 : 1 - clamp01(b[to] / 9));
export const Act: React.FC<{b: number[]; from: number; to?: number; children: React.ReactNode}> = ({b, from, to, children}) => {
  const o = actOpacity(b, from, to);
  return <div style={{position: 'absolute', inset: 0, opacity: o, display: o > 0.001 ? 'block' : 'none'}}>{children}</div>;
};

export const Panel: React.FC<{pal: Pal; title: string; badge?: string; children: React.ReactNode}> = ({pal, title, badge = '界面示意', children}) => (
  <div style={{width: PW, height: 600, background: pal.bg, borderRadius: 26, border: `7px solid ${S.ink}`, boxSizing: 'border-box', overflow: 'hidden', position: 'relative', fontFamily: UIF}}>
    <div style={{height: 44, background: pal.panel, borderBottom: `2px solid ${pal.line}`, display: 'flex', alignItems: 'center', padding: '0 18px', gap: 9}}>
      {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
        <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />
      ))}
      <span style={{marginLeft: 12, color: pal.dim, fontSize: 21, fontWeight: 700}}>{title}</span>
      <span style={{marginLeft: 'auto', color: pal.dim, fontSize: 18, fontWeight: 700, border: `2px solid ${pal.line}`, borderRadius: 12, padding: '1px 12px'}}>{badge}</span>
    </div>
    <div style={{position: 'relative', width: PW - 14, height: PH - 14 + 14}}>{children}</div>
  </div>
);

export const Box: React.FC<{x: number; y: number; w: number; h?: number; bg?: string; line?: string; r?: number; op?: number; scale?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, bg = '#fff', line, r = 14, op = 1, scale = 1, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: bg, border: line ? `2px solid ${line}` : undefined, borderRadius: r, boxSizing: 'border-box', opacity: op, transform: scale === 1 ? undefined : `scale(${scale})`, transformOrigin: 'center', ...style}}>{children}</div>
);

export const T: React.FC<{x?: number; y?: number; size?: number; color?: string; w?: number; mono?: boolean; op?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({x, y, size = 24, color = '#fff', w = 700, mono, op = 1, style, children}) => (
  <div style={{position: x === undefined ? 'relative' : 'absolute', left: x, top: y, fontSize: size, color, fontWeight: w, fontFamily: mono ? MONO : UIF, whiteSpace: 'pre', opacity: op, lineHeight: 1.25, ...style}}>{children}</div>
);

export const Pill: React.FC<{text: string; bg: string; fg?: string; size?: number; style?: React.CSSProperties}> = ({text, bg, fg = '#fff', size = 22, style}) => (
  <span style={{display: 'inline-block', background: bg, color: fg, fontWeight: 800, fontSize: size, borderRadius: size, padding: `${size * 0.12}px ${size * 0.6}px`, fontFamily: UIF, whiteSpace: 'nowrap', ...style}}>{text}</span>
);

export const Spin: React.FC<{f: number; c: string; s?: number}> = ({f, c, s = 18}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" style={{display: 'block', transform: `rotate(${f * 14}deg)`}}>
    <circle cx="12" cy="12" r="9" fill="none" stroke={c} strokeOpacity={0.25} strokeWidth="4" />
    <path d="M12 3 A9 9 0 0 1 21 12" fill="none" stroke={c} strokeWidth="4" strokeLinecap="round" />
  </svg>
);

/** Mouse pointer gliding from (x0,y0) to (x1,y1) during frames [a, a+dur]; clicks (ripple) at the end. */
export const Cursor: React.FC<{f: number; a?: number; dur?: number; x0: number; y0: number; x1: number; y1: number; color?: string}> = ({f, a = 0, dur = 22, x0, y0, x1, y1, color = '#111'}) => {
  if (f < a) return null;
  const t = ease(f, a, a + dur);
  const x = lerp(x0, x1, t);
  const y = lerp(y0, y1, t);
  const click = f - (a + dur);
  return (
    <div style={{position: 'absolute', left: x, top: y, pointerEvents: 'none'}}>
      {click >= 0 && click < 14 && <div style={{position: 'absolute', left: -22 + 0, top: -22, width: 44, height: 44, borderRadius: 22, border: `4px solid ${S.tomato}`, opacity: 1 - click / 14, transform: `scale(${0.4 + click / 14})`}} />}
      <svg width="34" height="40" viewBox="0 0 34 40" style={{position: 'absolute', left: 0, top: 0, transform: click >= 0 && click < 5 ? 'scale(0.86)' : undefined}}>
        <path d="M3 2 L3 30 L11 23 L17 36 L23 33 L17 21 L28 21 Z" fill="#fff" stroke={color} strokeWidth="3" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

export const typed = (text: string, f: number, cps = 26) => text.slice(0, Math.max(0, Math.min(text.length, Math.floor((f / 30) * cps))));

/** Terminal block: lines appear one after another (each `{t, c?, at?}`: text, colour, start frame). */
export const Term: React.FC<{x: number; y: number; w: number; h: number; f: number; lines: {t: string; c?: string; at: number; cps?: number}[]; pal?: Pal; size?: number; bg?: string; title?: string}> = ({x, y, w, h, f, lines, pal = DK, size = 21, bg, title}) => (
  <Box x={x} y={y} w={w} h={h} bg={bg ?? '#0d0d11'} line={pal.line} r={12} style={{overflow: 'hidden', padding: '12px 16px', fontFamily: MONO}}>
    {title && <T size={17} color={pal.dim} style={{marginBottom: 6}}>{title}</T>}
    {lines.map((l, i) => {
      const s = typed(l.t, f - l.at, l.cps ?? 34);
      if (!s) return null;
      const cursor = s.length < l.t.length || (i === lines.length - 1 || lines[i + 1] && f < lines[i + 1].at) ? (Math.floor(f / 8) % 2 ? '▌' : ' ') : '';
      return (
        <div key={i} style={{fontSize: size, color: l.c ?? '#e5e5ea', fontWeight: 600, whiteSpace: 'pre', lineHeight: 1.45}}>
          {s}
          {s.length < l.t.length ? cursor : ''}
        </div>
      );
    })}
  </Box>
);

/** Phone outline; children are positioned inside (w × h). */
export const Phone: React.FC<{x: number; y: number; w?: number; h?: number; pal?: Pal; op?: number; scale?: number; dx?: number; children?: React.ReactNode}> = ({x, y, w = 250, h = 470, pal = DK, op = 1, scale = 1, dx = 0, children}) => (
  <div style={{position: 'absolute', left: x + dx, top: y, width: w, height: h, borderRadius: 38, background: '#0b0b0e', border: '6px solid #2c2c34', boxSizing: 'border-box', opacity: op, transform: scale === 1 ? undefined : `scale(${scale})`, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: w / 2 - 36, top: 8, width: 72, height: 18, borderRadius: 9, background: '#000'}} />
    <div style={{position: 'absolute', inset: 0, top: 34, background: pal.bg}}>{children}</div>
  </div>
);

/** Straight connector that draws itself (p 0..1), with an optional travelling packet. */
export const Wire: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; color: string; width?: number; packet?: number; head?: boolean; dash?: boolean}> = ({x1, y1, x2, y2, p, color, width = 4, packet, head = true, dash}) => {
  if (p <= 0) return null;
  const px = lerp(x1, x2, clamp01(p));
  const py = lerp(y1, y2, clamp01(p));
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return (
    <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible'}}>
      <line x1={x1} y1={y1} x2={px} y2={py} stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dash ? '10 9' : undefined} />
      {head && p >= 1 && <path d="M0 -9 L18 0 L0 9 Z" fill={color} transform={`translate(${x2} ${y2}) rotate(${ang}) translate(-14 0)`} />}
      {packet !== undefined && p >= 1 && <circle cx={lerp(x1, x2, ((packet % 1) + 1) % 1)} cy={lerp(y1, y2, ((packet % 1) + 1) % 1)} r={8} fill="#fff" stroke={color} strokeWidth={3} />}
    </svg>
  );
};

export const Dots: React.FC<{f: number; c: string; s?: number}> = ({f, c, s = 10}) => (
  <span style={{display: 'inline-flex', gap: 5}}>
    {[0, 1, 2].map((i) => (
      <span key={i} style={{width: s, height: s, borderRadius: s, background: c, opacity: 0.35 + 0.65 * Math.max(0, Math.sin(((f - i * 5) / 12) * Math.PI)) }} />
    ))}
  </span>
);

export const Tick: React.FC<{c: string; s?: number}> = ({c, s = 22}) => (
  <svg width={s} height={s} viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill={c} /><path d="M6 12.5 L10.5 17 L18 7.5" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export const _unusedMock = [wiggle, Tx];
