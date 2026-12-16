// Covers for the vertical cut: 9:16 (抖音), 3:4 (小红书), 6:7 (视频号) from one layout, in the sticker look.
// 「Antigravity Swarm / 没有 调度器」: a cork board with three numbered notes in the middle, a doorbell, and a swarm of bees
// (queen on top) around it. Everything sits in a 1080×1260 band centred vertically (the 6:7 area is common to all three).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {At, Bee, Bell, CardP, Note, Pin, S, Tag, Title, Tx, Cross} from './kit';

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

      <Pin x={540} y={y(90)} anim={{transform: 'rotate(-2deg)'}}>
        <Tag bg={S.white} size={52}>
          Antigravity /swarm 拆解
        </Tag>
      </Pin>
      <Title x={440} y={y(270)} size={150} anim={{transform: 'rotate(-3deg)'}}>
        没有中心
      </Title>
      <Title x={540} y={y(530)} size={250} color={S.tomato} anim={{transform: 'rotate(2deg)'}}>
        调度器
      </Title>
      {/* a scheduler box, crossed out */}
      <Pin x={850} y={y(250)} anim={{transform: 'rotate(10deg)'}}>
        <div style={{position: 'relative', width: 200, height: 110, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 28, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Tx size={30}>调度中心</Tx>
        </div>
      </Pin>
      <Pin x={945} y={y(322)} anim={{transform: 'rotate(8deg)'}}>
        <Cross s={78} />
      </Pin>

      {/* the board, with the doorbell */}
      <CardP x={400} y={y(910)} w={560} h={440} bg="#F6D9A8" r={40} anim={{transform: 'rotate(-3deg)'}}>
        <div style={{padding: 20, display: 'flex', flexDirection: 'column', gap: 12}}>
          <Note seq={1} who="coordinator" w={500} size={28} text="@parser 开工" />
          <Note seq={2} who="parser" w={500} size={28} text="@verifier 请测试" />
          <Note seq={3} who="verifier" w={500} size={28} text="@parser 有 2 处失败" />
        </div>
      </CardP>
      <Pin x={850} y={y(870)} anim={{transform: 'rotate(10deg)'}}>
        <Bell s={190} f={6} />
      </Pin>
      {[
        [925, 1030, S.sky, 0],
        [120, 1130, S.mint, 1],
        [770, 1070, S.peach, 2],
        [95, 770, S.lilac, 3],
        [965, 660, S.pink, 4],
      ].map(([x, yy, c, i]) => (
        <At key={i as number} x={x as number} y={y(yy as number)} anim={{transform: `rotate(${[-8, 6, -4, 9, -10][i as number]}deg)`}}>
          <Bee s={150} color={c as string} t={i as number * 7} mood="happy" />
        </At>
      ))}
      <At x={165} y={y(650)} anim={{transform: 'rotate(-10deg)'}}>
        <Bee s={170} color={S.lemon} queen mood="happy" t={3} />
      </At>
      <Pin x={540} y={y(1185)} anim={{transform: 'rotate(-2deg)'}}>
        <Tag bg={S.tomato} color={S.white} size={44}>
          一块消息板，协调所有 agent
        </Tag>
      </Pin>
    </AbsoluteFill>
  );
};
