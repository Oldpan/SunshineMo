// The guest cast of AI mascots, shared by every explainer episode. Files live in the repo's asset library,
// video/assets/mascots/ (sources and usage notes: video/assets/README.md). Every look comes from official material and
// is never redrawn by eye; when a scene needs a mascot to "act", it moves the official artwork, it does not repaint it.
//   Clawd     Claude Code — the CLI's own glyph rows, from @atv/lib/brand/claude (re-exported here).
//   GrokBot   xAI Grok Bot avatars — head + eye paths copied from x.ai/news/designing-grok-bot (assets/mascots/grokbot).
//   Dot       OpenAI dots — the transparent poster images from openai.com/index/introducing-dots (assets/mascots/dots).
//   MuseChar  Meta Muse's plush default character — cut-outs of Meta's own images (assets/mascots/muse).
// In a video they only play roles; say so on screen or in the narration, and never imply the product works that way.
import React from 'react';
import {Img, useCurrentFrame} from 'remotion';
import {Clawd, ClawdPose} from '@atv/lib/brand/claude';
import {GROK_EYE, GROK_SHAPES} from '../../../assets/mascots/grokbot/grokbot';
import alfredPng from '../../../assets/mascots/dots/alfred.png';
import felipePng from '../../../assets/mascots/dots/felipe.png';
import iggyPng from '../../../assets/mascots/dots/iggy.png';
import toddPng from '../../../assets/mascots/dots/todd.png';
import musWave from '../../../assets/mascots/muse/muse-wave.png';
import musTravel from '../../../assets/mascots/muse/muse-travel.png';
import musBust from '../../../assets/mascots/muse/muse-bust.png';
import museLogo from '../../../assets/mascots/muse/muse-logo.svg';

export {Clawd, GROK_SHAPES};
export type {ClawdPose};

// ------------------------------------------------------------------ Grok Bot
export const GROK_ORDER = ['circle', 'blob', 'squircle', 'pill', 'triangle', 'hexagon', 'cloud', 'drop'];
export const grokColor = (shape: string) => (GROK_SHAPES[shape] ?? GROK_SHAPES.circle).color;
/** Grok Bot avatar (official vector). s = width. look: eye shift in px; blink: closes now and then; ring: "working" spinner. */
export const GrokBot: React.FC<{shape?: string; s?: number; look?: [number, number]; blink?: boolean; ring?: boolean; seed?: number; style?: React.CSSProperties}> = ({shape = 'circle', s = 160, look = [0, 0], blink = true, ring = false, seed = 0, style}) => {
  const f = useCurrentFrame();
  const g = GROK_SHAPES[shape] ?? GROK_SHAPES.circle;
  const id = `gk-${shape}-${seed}`;
  const closed = blink && (f + seed * 41) % 110 < 5;
  const ex = look[0] * (259 / s);
  const ey = look[1] * (259 / s);
  return (
    <svg width={s} height={s} viewBox="-15 -15 259 259" style={{display: 'block', overflow: 'visible', ...style}}>
      <defs>
        <clipPath id={id}>
          <path d={g.head} />
        </clipPath>
      </defs>
      {ring && <circle cx="114.27" cy="114.27" r="138" fill="none" stroke={g.color} strokeWidth="14" strokeDasharray="60 40" transform={`rotate(${f * 6} 114.27 114.27)`} />}
      <path d={g.head} fill={g.color} />
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${ex} ${ey}) ${closed ? 'translate(0 120) scale(1 0.15) translate(0 -120)' : ''}`}>
          {g.eyes.map((e, i) => (
            <path key={i} d={e.d} fill={GROK_EYE} transform={`matrix(${e.m})`} />
          ))}
        </g>
      </g>
    </svg>
  );
};

// ------------------------------------------------------------------ OpenAI dots
const DOTS = {
  alfred: {src: alfredPng, ratio: 238 / 253}, // yellow triangle, round glasses, bow tie
  felipe: {src: felipePng, ratio: 236 / 225}, // blue cloud, black beret
  iggy: {src: iggyPng, ratio: 246 / 265}, // pink heart, round sunglasses
  todd: {src: toddPng, ratio: 238 / 276}, // green frog, bow tie
};
export type DotName = keyof typeof DOTS;
export const DOT_NAMES = Object.keys(DOTS) as DotName[];
/** One of OpenAI's dots (official transparent image, ~250 px wide: keep it at or under ~300 px). */
export const Dot: React.FC<{who: DotName; w?: number; style?: React.CSSProperties}> = ({who, w = 200, style}) => (
  <Img src={DOTS[who].src} style={{width: w, height: w * DOTS[who].ratio, display: 'block', ...style}} />
);

// ------------------------------------------------------------------ Meta Muse
type MusePose = 'wave' | 'travel' | 'bust';
const MUSE: Record<MusePose, {src: string; ratio: number}> = {
  wave: {src: musWave, ratio: 399 / 450}, // waving, head and shoulders
  travel: {src: musTravel, ratio: 1174 / 1300}, // full body with two suitcases
  bust: {src: musBust, ratio: 653 / 700}, // head and shoulders, cropped from travel
};
/** Meta Muse's plush default character (official cut-out). */
export const MuseChar: React.FC<{pose?: MusePose; w?: number; style?: React.CSSProperties}> = ({pose = 'wave', w = 260, style}) => (
  <Img src={MUSE[pose].src} style={{width: w, height: w * MUSE[pose].ratio, display: 'block', ...style}} />
);
/** Muse's blue hand-written "m" (muse.ai). */
export const MuseLogo: React.FC<{s?: number}> = ({s = 120}) => <Img src={museLogo} style={{width: s, height: s, display: 'block'}} />;
