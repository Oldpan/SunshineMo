// Covers for the vertical cut: 9:16 (抖音), 3:4 (小红书), 6:7 (视频号) from one layout, in the sticker look.
// 「Harness、Loop 和 Graph」: the three layer chips stacked, the guest cast underneath, and the hook line.
// Everything sits in a 1080×1260 band centred vertically (the 6:7 area is common to all three).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts} from '@atv/lib/Video';
import {Clawd, Dot, GrokBot, LayerChip, MuseChar, Pin, S, Tag, Tx} from './kit';

const DOTS = 'rgba(43,33,64,0.09)';

export const poster: React.FC<{w: number; h: number}> = ({w, h}) => {
  useFonts();
  const top = (h - 1260) / 2;
  const y = (v: number) => top + v;
  return (
    <AbsoluteFill style={{background: S.cream, overflow: 'hidden'}}>
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <pattern id="posterdots" width="96" height="96" patternUnits="userSpaceOnUse">
            <circle cx="24" cy="24" r="8" fill={DOTS} />
            <circle cx="72" cy="72" r="8" fill={DOTS} />
          </pattern>
        </defs>
        <rect width={w} height={h} fill="url(#posterdots)" />
      </svg>
      <Pin x={540} y={y(95)} anim={{transform: 'rotate(-2deg)'}}>
        <Tag bg={S.white} size={46}>
          Agent 为什么说「已完成」却没做完
        </Tag>
      </Pin>
      {(['harness', 'loop', 'graph'] as const).map((k, i) => (
        <Pin key={k} x={540 + (i - 1) * 40} y={y(260 + i * 170)} r={50} anim={{transform: `rotate(${[-3, 2, -2][i]}deg)`}}>
          <LayerChip k={k} size={96} sub={['空间', '时间', '路径'][i]} />
        </Pin>
      ))}
      <Pin x={540} y={y(800)} anim={{transform: 'rotate(-1deg)'}}>
        <Tx size={64} style={{display: 'block', background: S.yellow, border: `7px solid ${S.ink}`, borderRadius: 30, padding: '8px 30px'}}>
          把活真正干完的三层
        </Tx>
      </Pin>
      <Pin x={200} y={y(1060)} o={6}>
        <Clawd size={250} pose={{arms: 'up'}} blink={false} />
      </Pin>
      <Pin x={440} y={y(1070)} o={6}>
        <GrokBot shape="hexagon" s={170} blink={false} />
      </Pin>
      <Pin x={660} y={y(1070)} o={6}>
        <Dot who="felipe" w={190} />
      </Pin>
      <Pin x={900} y={y(1040)} o={6}>
        <MuseChar pose="wave" w={250} />
      </Pin>
    </AbsoluteFill>
  );
};
