// Shared vertical kit imports + helpers for inkling-2-mini-shorts (1080×1920 @ 30fps).
import React from 'react';
import {THEMES} from '@atv/lib/theme';
import {EASE} from '@atv/lib/timing';
import * as PF from '../../../shared/popflat';
import * as PXKit from '../../../shared/pixelplay';
import * as VS from '../../../shared/vstyles';
import * as PT from '../../../shared/particles';

THEMES.pixel = {bg: '#1E1838', bg2: '#3B2F6B', accent: '#F0566A', accentSoft: '#4A3C7E', ink: '#FFFCF4', dark: true};

export * from '../../../shared/popflat';
export {EASE, PXKit, VS, PT};

export const OUTLINE = [-5, 0, 5].flatMap((x) => [-5, 0, 5].map((y) => `${x}px ${y}px 0 ${PF.P.navy}`)).join(', ');

export const INK_POOL = [
  '26.4B', '3.4B', '5.4B', '24层', '48步', '3×12', 'd2027', '+32.4',
  'NVFP4', 'MXFP8', '20GB', '2.8×', '48 KV', '77.9%', '1M', 'DSpark',
];

/** Top badge inside SAFE (y=334) to orient viewers across architecture & comparison parts. */
export const Kicker: React.FC<{tag: string; f?: number; bg?: string; color?: string; y?: number}> = ({
  tag,
  f = 20,
  bg = PF.P.yellow,
  color = PF.P.ink,
  y = 334,
}) => (
  <PF.Center y={y}>
    <div style={PF.pop(f, 0)}>
      <PF.Pill size={32} bg={bg} color={color}>
        {tag}
      </PF.Pill>
    </div>
  </PF.Center>
);
