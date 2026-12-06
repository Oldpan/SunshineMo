// Covers: 16:9 and 3:4 from one layout. 「四个多 agent 框架」 + the four marks in a row + 「怎么选」.
// Everything sits in the central 1500×900 band so both crops keep it.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BRANDS, ORDER, LogoPin, Pin, S, Tag, Title} from './common';

export const poster: React.FC<{w: number; h: number}> = ({w, h}) => {
  const portrait = h > w;
  const cx = w / 2;
  const cy = h / 2;
  const sz = portrait ? 210 : 230;
  const gap = portrait ? 250 : 330;
  return (
    <AbsoluteFill style={{background: S.lemon, overflow: 'hidden'}}>
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <pattern id="pdots" width="96" height="96" patternUnits="userSpaceOnUse">
            <circle cx="24" cy="24" r="8" fill="rgba(43,33,64,0.10)" />
            <circle cx="72" cy="72" r="8" fill="rgba(43,33,64,0.10)" />
          </pattern>
        </defs>
        <rect width={w} height={h} fill="url(#pdots)" />
      </svg>
      <Pin x={cx} y={cy - (portrait ? 430 : 300)} anim={{transform: 'rotate(-2deg)'}}>
        <Tag bg={S.white} size={portrait ? 58 : 56}>
          多 agent 协同框架
        </Tag>
      </Pin>
      <Title x={cx} y={cy - (portrait ? 270 : 150)} size={portrait ? 150 : 168} anim={{transform: 'rotate(1.5deg)'}}>
        四选一？
      </Title>
      {ORDER.map((k, i) => {
        const col = portrait ? i % 2 : i;
        const row = portrait ? Math.floor(i / 2) : 0;
        const x = portrait ? cx + (col - 0.5) * 330 : cx + (col - 1.5) * gap;
        const y = portrait ? cy + 60 + row * 360 : cy + 140;
        return (
          <React.Fragment key={k}>
            <LogoPin id={k} x={x} y={y} s={sz} anim={{transform: `rotate(${i % 2 ? 4 : -4}deg)`}} />
            <Pin x={x} y={y + sz / 2 + 60} anim={{transform: `rotate(${i % 2 ? -2 : 2}deg)`}}>
              <Tag bg={BRANDS[k].color} size={portrait ? 40 : 42}>
                {BRANDS[k].name}
              </Tag>
            </Pin>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
