// Covers for the vertical cut: 9:16 (抖音), 3:4 (小红书), 6:7 (视频号) from one layout, in the sticker look.
// 「当 agent 替你干活时 / 别交出 判断」: a row of green ticks with a big ？ slapped over the last one, Clawd holding the
// wheel on the left, the three agents on the right (greyed: they only get the work, not the say). No source line.
// Everything sits in a 1080×1260 band centred vertically (the 6:7 area is common to all three); taller covers just show
// more sheet around it.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Agents, Check, Mascot, Pin, Question, S, Sweat, Tag, Title, Tx, Wheel} from './common';

const DOTS = 'rgba(43,33,64,0.10)';

export const poster: React.FC<{w: number; h: number}> = ({w, h}) => {
  const top = (h - 1260) / 2;
  const y = (v: number) => top + v;
  return (
    <AbsoluteFill style={{background: S.lemon, overflow: 'hidden'}}>
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <pattern id="posterdots" width="96" height="96" patternUnits="userSpaceOnUse">
            <circle cx="24" cy="24" r="8" fill={DOTS} />
            <circle cx="72" cy="72" r="8" fill={DOTS} />
          </pattern>
        </defs>
        <rect width={w} height={h} fill="url(#posterdots)" />
      </svg>

      {/* headline */}
      <Pin x={540} y={y(90)} anim={{transform: 'rotate(-2deg)'}}>
        <Tag bg={S.white} size={56}>
          当 agent 替你干活时
        </Tag>
      </Pin>
      <Title x={540} y={y(275)} size={190} anim={{transform: 'rotate(-3deg)'}}>
        别交出
      </Title>
      <Title x={550} y={y(570)} size={290} color={S.tomato} anim={{transform: 'rotate(2deg)'}}>
        判断
      </Title>

      {/* four green ticks, the last one smothered by a ？ */}
      {[0, 1, 2, 3].map((i) => (
        <Pin key={i} x={170 + i * 150} y={y(850) + (i % 2 ? 14 : -6)} anim={{transform: `rotate(${[-8, 6, -4, 9][i]}deg)`}}>
          <Check s={118} />
        </Pin>
      ))}
      <Pin x={860} y={y(820)} anim={{transform: 'rotate(12deg)'}}>
        <Question s={180} />
      </Pin>
      <Pin x={975} y={y(740)} anim={{transform: 'rotate(10deg)'}}>
        <Sweat s={64} />
      </Pin>

      {/* Clawd keeps the wheel; the agents get the work */}
      <Mascot x={285} y={y(1085)} size={380} pose={{arms: 'up', eyes: 'open'}} />
      <Pin x={285} y={y(1130)} anim={{transform: 'rotate(-12deg)'}}>
        <Wheel s={140} />
      </Pin>
      <Pin x={790} y={y(1035)} anim={{transform: 'rotate(4deg)'}}>
        <Agents s={370} t={0} />
      </Pin>
      <Pin x={780} y={y(1190)} anim={{transform: 'rotate(-2deg)'}}>
        <Tag bg={S.tomato} color={S.white} size={46}>
          责任外包不出去
        </Tag>
      </Pin>
    </AbsoluteFill>
  );
};
