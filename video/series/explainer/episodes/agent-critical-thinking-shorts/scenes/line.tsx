// 72–86 s: what to hand off and what to keep. Top: small stuff (挑酒店) goes to the agent. Bottom: heavy stuff (钱怎么投、
// 能不能上线) drops in with a thud and Clawd keeps the wheel.
import React from 'react';
import {useBeats} from '@atv/lib/timing';
import {Check, Mascot, Pin, Pow, Robot, S, Stage, Tag, Title, Wheel, ease, grow, lerp, shakeAt, slap, wiggle} from './common';

const drop = (f: number, delay: number, from = -420): React.CSSProperties => {
  const t = f - delay;
  if (t < 0) return {opacity: 0};
  const k = Math.min(1, t / 9);
  const bounce = t < 9 ? 0 : Math.sin(Math.min(1, (t - 9) / 8) * Math.PI) * -26 * (1 - Math.min(1, (t - 9) / 8));
  return {opacity: 1, transform: `translateY(${(1 - k * k) * from + bounce}px)`};
};

export const Line: React.FC = () => {
  const b = useBeats();
  const sh = shakeAt(b[2], [8, 38], 12);
  const fly = ease(b[1], 34, 64);
  return (
    <Stage bg={S.peach} shake={sh}>
      <Title y={400} size={80} anim={slap(b[0], 0, -2)}>
        放手，还是留着？
      </Title>

      {/* light stuff → agent */}
      <Pin x={290} y={570} anim={slap(b[1], 0, -3)}>
        <Tag bg={S.mint} size={50}>
          放心外包
        </Tag>
      </Pin>
      <Pin x={850} y={680} anim={slap(b[0], 10, 4)}>
        <div style={{transform: `translateY(${wiggle(b[0] + b[1], 4, 26)}px)`}}>
          <Robot s={190} eyes={fly >= 1 ? 'happy' : 'open'} flap={wiggle(b[1], 6, 14)} />
        </div>
      </Pin>
      <Pin x={lerp(290, 760, fly)} y={lerp(690, 700, fly) - Math.sin(fly * Math.PI) * 80} anim={{...slap(b[1], 14, 3, 1.4), opacity: fly >= 1 ? 0 : undefined}}>
        <Tag bg={S.white} size={46}>
          挑酒店
        </Tag>
      </Pin>
      {fly >= 1 && (
        <Pin x={850} y={810} anim={slap(b[1], 64, 0, 1.8)}>
          <Check s={80} />
        </Pin>
      )}

      {/* heavy stuff stays */}
      <Pin x={330} y={930} anim={slap(b[2], 0, -2)}>
        <Tag bg={S.tomato} color={S.white} size={50}>
          自己拿主意
        </Tag>
      </Pin>
      <Pin x={300} y={1080} anim={drop(b[2], 8)}>
        <Tag bg={S.white} size={58} style={{padding: '30px 60px'}}>
          钱怎么投
        </Tag>
      </Pin>
      <Pin x={470} y={1230} anim={drop(b[2], 38)}>
        <Tag bg={S.white} size={58} style={{padding: '30px 60px'}}>
          能不能上线
        </Tag>
      </Pin>
      <Pow x={300} y={1130} f={b[2] - 17} n={10} r0={130} r1={220} seed={51} />
      <Pow x={470} y={1280} f={b[2] - 47} n={10} r0={150} r1={250} seed={52} />

      {b[2] >= 96 && (
        <>
          <Mascot x={850} y={1140} size={250} pose={{arms: 'up', eyes: 'wink'}} anim={slap(b[2], 96, 0, 1.5)} />
          <Pin x={850} y={1175} anim={slap(b[2], 100, 0, 1.6)}>
            <Wheel s={104} spin={wiggle(b[2], 8, 40)} />
          </Pin>
        </>
      )}
    </Stage>
  );
};
