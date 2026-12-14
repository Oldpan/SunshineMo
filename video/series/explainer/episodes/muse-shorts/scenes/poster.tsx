// Covers for the vertical cut: 9:16 (抖音), 3:4 (小红书), 6:7 (视频号) from one layout, in the sticker look.
// 「Muse 是怎么运转的」: the official plush Muse with its suitcases, the app icon, a cloud VM, and the hook number.
// Everything sits in a 1080×1260 band centred vertically (the 6:7 area is common to all three).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {At, MUSE_BLUE, MuseChar, MuseIcon, Pin, Rack, S, Tag, Title, Tx, VMBox} from './kit';

const DOTS = 'rgba(24,119,242,0.10)';

export const poster: React.FC<{w: number; h: number}> = ({w, h}) => {
  const top = (h - 1260) / 2;
  const y = (v: number) => top + v;
  return (
    <AbsoluteFill style={{background: '#E3EEFF', overflow: 'hidden'}}>
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <pattern id="posterdots" width="96" height="96" patternUnits="userSpaceOnUse">
            <circle cx="24" cy="24" r="8" fill={DOTS} />
            <circle cx="72" cy="72" r="8" fill={DOTS} />
          </pattern>
        </defs>
        <rect width={w} height={h} fill="url(#posterdots)" />
      </svg>

      <Pin x={470} y={y(90)} anim={{transform: 'rotate(-2deg)'}}>
        <Tag bg={S.white} size={50}>
          Meta Muse 机制图解
        </Tag>
      </Pin>
      <Pin x={900} y={y(110)} r={34} anim={{transform: 'rotate(8deg)'}}>
        <MuseIcon s={150} />
      </Pin>
      <Title x={470} y={y(280)} size={150} anim={{transform: 'rotate(-3deg)'}}>
        Muse 是
      </Title>
      <Title x={540} y={y(480)} size={170} color={MUSE_BLUE} anim={{transform: 'rotate(2deg)'}}>
        怎么运转的
      </Title>

      <At x={790} y={y(760)} anim={{transform: 'rotate(4deg)'}}>
        <VMBox w={430} label="云端 VM 大脑">
          <Rack s={60} />
        </VMBox>
      </At>
      <Pin x={330} y={y(890)} anim={{transform: 'rotate(-4deg)'}}>
        <MuseChar pose="travel" w={560} />
      </Pin>
      <Pin x={800} y={y(990)} r={30} anim={{transform: 'rotate(6deg)'}}>
        <div style={{background: S.tomato, border: `6px solid ${S.ink}`, borderRadius: 30, padding: '8px 22px', textAlign: 'center'}}>
          <Tx size={34} color="#fff" style={{display: 'block'}}>
            聊天只占
          </Tx>
          <Tx size={64} color="#fff" style={{display: 'block', fontFamily: 'monospace'}}>
            0.135%
          </Tx>
        </div>
      </Pin>
      <Pin x={540} y={y(1190)} anim={{transform: 'rotate(-2deg)'}}>
        <Tag bg={S.yellow} size={44}>
          云端大脑 · 三层记忆 · Mac 手眼
        </Tag>
      </Pin>
    </AbsoluteFill>
  );
};
