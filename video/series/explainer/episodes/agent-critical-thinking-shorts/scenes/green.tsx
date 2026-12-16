// 32–48 s: a green tick proves one thing. Big tick → "= 1 件事" → a coverage board where most cells were never checked
// (a magnifier sweeps over them) → the test and the feature share the very same bug, and it is still green.
import React from 'react';
import {useBeats} from '@atv/lib/timing';
import {Bug, Card, Check, Magnifier, Pin, Pow, S, Stage, Tag, Title, Tx, ease, grow, lerp, peel, slap, wiggle, Question} from './common';

const COLS = 8;
const ROWS = 3;
const GREEN = new Set([3, 9, 14, 20]);

export const Green: React.FC = () => {
  const b = useBeats();
  const t1 = ease(b[1], 0, 16);
  const s = lerp(440, 220, t1);
  const x = lerp(540, 270, t1);
  const y = lerp(820, 700, t1);
  const board = b[2] >= 0 && b[3] < 0;
  const pair = b[3] >= 0;
  const sweep = ease(b[2], 14, 66);
  return (
    <Stage bg={S.mint}>
      <Title y={400} size={86} anim={slap(b[0], 0, -2)}>
        {b[3] >= 80 ? '同样的错，照样全绿' : '陷阱：绿勾'}
      </Title>

      <Pin x={x} y={y} anim={{...slap(b[0], 32, 0, 2), transform: pair ? `scale(${1 + 0.05 * Math.sin(b[3] / 5)})` : slap(b[0], 32, 0, 2).transform}}>
        <Check s={s} />
      </Pin>
      <Pow x={540} y={820} f={b[0] - 34} n={14} r0={250} r1={390} color={S.green} seed={31} />
      {b[1] >= 0 && (
        <>
          <Pin x={500} y={700} anim={slap(b[1], 20, 0, 1.8)}>
            <Tx size={110}>=</Tx>
          </Pin>
          <Pin x={750} y={700} anim={slap(b[1], 30, 4, 1.8)}>
            <Tag bg={S.yellow} size={68} sub="只说明">
              1 件事
            </Tag>
          </Pin>
        </>
      )}

      {/* coverage board */}
      {board && (
        <>
          <Pin x={540} y={1090} anim={{...slap(b[2], 0, -1.5, 1.4), ...peel(b[3] < 0 ? -100 : b[3], 0)}}>
            <Card w={800} h={330} bg={S.white}>
              {Array.from({length: COLS * ROWS}, (_, i) => {
                const c = i % COLS;
                const r = Math.floor(i / COLS);
                const on = GREEN.has(i);
                return (
                  <div key={i} style={{position: 'absolute', left: 26 + c * 92, top: 26 + r * 92, width: 78, height: 78, borderRadius: 18, background: on ? S.green : S.grey, border: `5px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ease(b[2], 6 + i * 0.6, 14 + i * 0.6), transform: `scale(${0.6 + 0.4 * ease(b[2], 6 + i * 0.6, 16 + i * 0.6)})`}}>
                    {on ? <Check s={46} bg="transparent" p={ease(b[2], 20 + i, 30 + i)} /> : <Tx size={36} color={S.greyDk}>?</Tx>}
                  </div>
                );
              })}
            </Card>
          </Pin>
          <Pin x={300} y={900} anim={grow(b[2], 14, 0.4)}>
            <Tag bg={S.green} color={S.white} size={34}>
              查了
            </Tag>
          </Pin>
          <Pin x={850} y={905} anim={grow(b[2], 8, 0.4)}>
            <Tag bg={S.grey} size={28}>
              示意
            </Tag>
          </Pin>
          <Pin x={470} y={900} anim={grow(b[2], 40, 0.4)}>
            <Tag bg={S.grey} size={34}>
              没查
            </Tag>
          </Pin>
          <Pin x={lerp(170, 860, sweep)} y={1090 + Math.sin(sweep * Math.PI * 3) * 80} anim={{...grow(b[2], 10, 0.4), transform: `rotate(${wiggle(b[2], 8, 20)}deg)`}}>
            <Magnifier s={190} />
          </Pin>
        </>
      )}

      {/* the test and the feature share one bug */}
      {pair && (
        <>
          <Pin x={290} y={1080} anim={slap(b[3], 0, -3, 1.5)}>
            <Card w={340} h={260} bg={S.white}>
              <div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center'}}>
                <Tx size={44}>写测试</Tx>
              </div>
              <div style={{position: 'absolute', left: 120, top: 100, ...grow(b[3], 84, 0.2)}}>
                <Bug s={100} />
              </div>
            </Card>
          </Pin>
          <Pin x={790} y={1080} anim={slap(b[3], 22, 3, 1.5)}>
            <Card w={340} h={260} bg={S.white}>
              <div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center'}}>
                <Tx size={44}>写功能</Tx>
              </div>
              <div style={{position: 'absolute', left: 120, top: 100, ...grow(b[3], 94, 0.2)}}>
                <Bug s={100} />
              </div>
            </Card>
          </Pin>
          <Pin x={540} y={1080} anim={slap(b[3], 104, 0, 2)}>
            <Tx size={110}>=</Tx>
          </Pin>
          <Pin x={540} y={900} anim={slap(b[3], 56, -2)}>
            <Tag bg={S.lemon} size={40}>
              同一个 AI 写的
            </Tag>
          </Pin>
          <Pin x={540} y={1250} anim={slap(b[3], 138, 2, 1.8)}>
            <Tag bg={S.green} color={S.white} size={48}>
              ✓ 全绿
            </Tag>
          </Pin>
          <Pow x={540} y={1250} f={b[3] - 138} n={10} r0={110} r1={200} color={S.green} seed={32} />
        </>
      )}
    </Stage>
  );
};
