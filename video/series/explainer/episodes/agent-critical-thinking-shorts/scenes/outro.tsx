// 86–95 s: 干活、审查都能外包 (two stickers fly into the agent), 责任 stays: a big red 责任 sticker slaps down, the
// agent's ✕ bounces it back to Clawd, who holds the wheel; confetti and a wave to close.
import React from 'react';
import {useBeats} from '@atv/lib/timing';
import {Check, Confetti, Cross, Mascot, Pin, Pow, Robot, S, Stage, Tag, Title, Wheel, ease, grow, lerp, peel, shakeAt, slap, wiggle} from './common';

export const Outro: React.FC = () => {
  const b = useBeats();
  const sh = shakeAt(b[1], [6], 14);
  const f1 = ease(b[0], 14, 44);
  const f2 = ease(b[0], 46, 76);
  return (
    <Stage bg={S.lemon} shake={sh}>
      <Title y={400} size={84} anim={slap(b[0], 0, -2)}>
        {b[1] >= 0 ? '留在你手里' : '可以外包'}
      </Title>

      <Pin x={830} y={760} anim={{...slap(b[0], 6, 4), ...(b[1] >= 0 ? {} : {})}}>
        <div style={{transform: `translateY(${wiggle(b[0], 5, 26)}px)`}}>
          <Robot s={250} eyes={b[1] >= 0 ? 'x' : f2 >= 1 ? 'happy' : 'open'} mouth={b[1] < 0} flap={wiggle(b[0], 6, 14)} />
        </div>
      </Pin>

      {/* beat 0: two jobs fly into the agent */}
      {b[1] < 0 && (
        <>
          <Pin x={lerp(250, 760, f1)} y={lerp(640, 740, f1) - Math.sin(f1 * Math.PI) * 90} anim={{...slap(b[0], 10, -4, 1.4), opacity: f1 >= 1 ? 0 : undefined}}>
            <Tag bg={S.white} size={56}>
              干活
            </Tag>
          </Pin>
          <Pin x={lerp(250, 760, f2)} y={lerp(900, 770, f2) - Math.sin(f2 * Math.PI) * 90} anim={{...slap(b[0], 30, 4, 1.4), opacity: f2 >= 1 ? 0 : undefined}}>
            <Tag bg={S.white} size={56}>
              审查
            </Tag>
          </Pin>
          {f1 >= 1 && (
            <Pin x={700} y={900} anim={slap(b[0], 44, 0, 1.8)}>
              <Check s={90} />
            </Pin>
          )}
          {f2 >= 1 && (
            <Pin x={960} y={900} anim={slap(b[0], 76, 0, 1.8)}>
              <Check s={90} />
            </Pin>
          )}
          <Mascot x={300} y={1100} size={300} pose={{eyes: 'right'}} anim={slap(b[0], 4, 0, 1.4)} />
        </>
      )}

      {/* beat 1: 责任 stays */}
      {b[1] >= 0 && (
        <>
          <Pin x={470} y={940} anim={slap(b[1], 6, -4, 2.4)}>
            <Tag bg={S.tomato} color={S.white} size={150} style={{padding: '26px 80px'}}>
              责任
            </Tag>
          </Pin>
          <Pow x={470} y={940} f={b[1] - 8} n={16} r0={260} r1={420} seed={61} />
          <Pin x={880} y={640} anim={slap(b[1], 20, 8, 2.2)}>
            <Cross s={140} p={ease(b[1], 22, 40)} />
          </Pin>
          <Mascot x={760} y={1170} size={300} pose={{arms: 'up', eyes: 'open'}} anim={grow(b[1], 0, 0.9)} />
          <Pin x={760} y={1215} anim={slap(b[1], 30, 0, 1.6)}>
            <Wheel s={110} spin={wiggle(b[1], 8, 40)} />
          </Pin>
        </>
      )}
      {b[2] >= 0 && <Confetti f={b[2]} seed={63} />}
    </Stage>
  );
};
