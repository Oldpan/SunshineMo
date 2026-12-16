// 0–7 s hook: agent finishes, four green ticks slap onto a board, Clawd glances at it and taps 「通过」, then a big
// 「？」 slaps over the whole thing — did you really look?
import React from 'react';
import {useBeats} from '@atv/lib/timing';
import {Card, Check, Mascot, Pin, Pow, Question, S, shakeAt, slap, squash, grow, peel, Title, Tx, Tag, ease, lerp, wiggle, Stage, Sweat} from './common';

const ROWS = ['改完代码', '测试通过', '检查通过', '全部完成'];

export const Hook: React.FC = () => {
  const b = useBeats();
  const sh = shakeAt(b[1], [34], 8);
  const q = shakeAt(b[2], [4, 12], 10);
  // Clawd runs in from the left during beat 1, glances left → right, then taps
  const walk = ease(b[1], 0, 20);
  const cx = lerp(150, 360, walk);
  const eyes: 'open' | 'left' | 'right' | 'closed' = b[1] < 10 ? 'open' : b[1] < 20 ? 'left' : b[1] < 30 ? 'right' : b[1] < 34 ? 'closed' : 'open';
  const press = b[1] >= 34;
  const t2 = b[2] >= 0;
  return (
    <Stage bg={S.lemon} shake={{dx: sh.dx + q.dx, dy: sh.dy + q.dy}}>
      <Title y={400} size={88} anim={t2 ? undefined : slap(b[0], 0, -2)}>
        {t2 ? '' : 'agent 干完活了'}
      </Title>
      {t2 && (
        <Title y={400} size={88} anim={slap(b[2], 0, 2)}>
          你真的看了吗？
        </Title>
      )}

      {/* the board */}
      <Pin x={540} y={800} anim={{...grow(b[0], 0, 0.6), ...(t2 ? {transform: `rotate(${wiggle(b[2], 1.6, 10)}deg) scale(1)`} : {})}}>
        <Card w={780} h={500} bg={S.white}>
          <div style={{position: 'absolute', left: 36, top: 26}}>
            <Tx size={40} color={S.greyDk}>
              任务进度
            </Tx>
          </div>
          <div style={{position: 'absolute', right: 30, top: 22}}>
            <Tag bg={S.grey} size={28}>
              示意
            </Tag>
          </div>
          {ROWS.map((t, i) => (
            <div key={t} style={{position: 'absolute', left: 36, top: 100 + i * 96, width: 708, height: 76, borderRadius: 22, background: S.cream, border: `5px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 26px', justifyContent: 'space-between'}}>
              <Tx size={40}>{t}</Tx>
              <div style={slap(b[0], 14 + i * 9, 0, 2.2)}>
                <Check s={56} p={Math.min(1, ease(b[0], 18 + i * 9, 24 + i * 9))} />
              </div>
            </div>
          ))}
        </Card>
      </Pin>
      {ROWS.map((_, i) => (
        <Pow key={i} x={880} y={800 - 250 + 140 + i * 96} f={b[0] - 16 - i * 9} n={8} r0={26} r1={70} color={S.green} seed={4 + i} />
      ))}

      {/* approve button + Clawd */}
      {b[1] > -4 && (
        <>
          <Pin x={730} y={1180} anim={{...slap(b[1], 0, 3), ...squash(b[1], 34, 9)}}>
            <Tag bg={press ? '#16A34A' : S.green} color={S.white} size={64} style={{padding: '22px 64px'}}>
              通过 ✓
            </Tag>
          </Pin>
          <Pow x={730} y={1180} f={b[1] - 34} n={12} r0={90} r1={190} color={S.ink} seed={11} />
          <Mascot x={cx} y={1170} size={320} pose={{eyes, arms: press ? 'one-up' : 'down', feet: walk < 1 ? 'left' : 'both'}} hop={walk < 1} anim={{...(t2 ? {transform: `translateY(${wiggle(b[2], 4, 8)}px)`} : {})}} />
        </>
      )}

      {/* beat 2: question marks slap over everything */}
      {t2 && (
        <>
          <Pin x={860} y={600} anim={slap(b[2], 4, 12, 2)}>
            <Question s={230} />
          </Pin>
          <Pin x={900} y={1000} anim={slap(b[2], 12, -14, 2)}>
            <Question s={150} bg={S.pink} />
          </Pin>
          <Pin x={190} y={560} anim={slap(b[2], 20, -8, 2)}>
            <Question s={110} bg={S.sky} />
          </Pin>
          <Pin x={470} y={1080} anim={slap(b[2], 18, 0, 1.6)}>
            <Sweat s={56} />
          </Pin>
          <Pow x={860} y={600} f={b[2] - 4} n={12} r0={130} r1={240} seed={17} />
        </>
      )}
    </Stage>
  );
};
