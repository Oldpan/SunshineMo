// outro — the recap and the sign-off.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {At, Bee, Bell, Confetti, Pin, Pow, S, Stage, TagP, Title, Tx, bob, ease, grow, peel, slap, FONT_MONO} from './kit';

const clamp = (x: number) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------------ outro
export const Outro: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const ti = b[3] >= 0 ? 3 : b[2] >= 0 ? 2 : b[1] >= 0 ? 1 : 0;
  return (
    <Stage dark>
      <Title y={395} size={68} anim={slap(b[ti], 0, -1.5)}>
        {b[3] >= 0 ? '不靠中心' : b[2] >= 0 ? '提示词和闹钟' : '其实很朴素'}
      </Title>

      {/* beat 0: the swarm hovers */}
      {b[0] >= 0 && b[1] < 0 && (
        <>
          {[S.sky, S.mint, S.peach, S.lilac, S.pink].map((c, i) => (
            <At key={i} x={160 + i * 190} y={820 + bob(f, 8, 40, i * 9) + (i % 2) * 60} anim={grow(b[0], 6 + i * 6, 0.2)}>
              <Bee s={130} color={c} t={f + i * 6} mood="happy" />
            </At>
          ))}
          <At x={540} y={660 + bob(f, 6, 44)} anim={grow(b[0], 30, 0.2)}>
            <Bee s={200} color={S.lemon} queen mood="happy" t={f} />
          </At>
        </>
      )}

      {/* beat 1: board + mention rule + doorbell */}
      {b[1] >= 0 && b[2] < 0 && (
        <>
          {[
            ['一块只追加的板', S.lemon, 0],
            ['一套点名规则', S.sky, 1],
            ['一个门铃', S.mint, 2],
          ].map(([t, c, i]) => (
            <Pin key={t as string} x={540} y={640 + (i as number) * 200} r={34} anim={slap(b[1], (i as number) * 20, (i as number) % 2 ? 1.5 : -1.5)}>
              <div style={{width: 780, height: 160, background: c as string, border: `6px solid ${S.ink}`, borderRadius: 34, boxSizing: 'border-box', padding: '0 34px', display: 'flex', alignItems: 'center', gap: 26}}>
                {i === 0 && (
                  <svg width={110} height={100} viewBox="0 0 110 100">
                    <rect x="6" y="8" width="98" height="84" rx="14" fill="#F6D9A8" stroke={S.ink} strokeWidth={6} />
                    {[0, 1, 2].map((k) => (
                      <rect key={k} x={20} y={20 + k * 22} width={60 + (k % 2) * 14} height={14} rx={6} fill="#fff" stroke={S.ink} strokeWidth={3} />
                    ))}
                  </svg>
                )}
                {i === 1 && <Tx size={90} style={{fontFamily: FONT_MONO}}>@</Tx>}
                {i === 2 && <Bell s={100} f={b[1] - 50} />}
                <Tx size={50}>{t as string}</Tx>
              </div>
            </Pin>
          ))}
        </>
      )}

      {/* beat 2: prompts split the work, an alarm clock watches */}
      {b[2] >= 0 && b[3] < 0 && (
        <>
          <Pin x={540} y={680} r={34} anim={slap(b[2], 0, -1.5)}>
            <div style={{width: 800, background: S.lemon, border: `6px solid ${S.ink}`, borderRadius: 34, boxSizing: 'border-box', padding: '16px 34px', display: 'flex', alignItems: 'center', gap: 26}}>
              <Bee s={120} color={S.lemon} queen mood="happy" t={f} shadow={false} />
              <div>
                <Tx size={46} style={{display: 'block'}}>队长：提示词拆任务</Tx>
                <Tx size={26} w={800} style={{display: 'block', fontFamily: FONT_MONO}}>SKILL.md</Tx>
              </div>
            </div>
          </Pin>
          <Pin x={540} y={930} r={34} anim={slap(b[2], 24, 1.5)}>
            <div style={{width: 800, background: S.pink, border: `6px solid ${S.ink}`, borderRadius: 34, boxSizing: 'border-box', padding: '16px 34px', display: 'flex', alignItems: 'center', gap: 26}}>
              <Bee s={120} color={S.pink} mood="alert" t={f} shadow={false} />
              <div>
                <Tx size={46} style={{display: 'block'}}>监工：闹钟看停滞</Tx>
                <Tx size={26} w={800} style={{display: 'block'}}>每 3 分钟醒一次</Tx>
              </div>
            </div>
          </Pin>
          <TagP x={540} y={1130} bg={S.white} size={32} anim={slap(b[2], 50, 0)}>
            都是提示词，不是调度代码
          </TagP>
        </>
      )}

      {/* beat 3: no centre */}
      {b[3] >= 0 && (
        <>
          <Pin x={290} y={700} anim={slap(b[3], 0, -2)} r={30}>
            <div style={{position: 'relative', background: S.white, border: `6px solid ${S.ink}`, borderRadius: 30, padding: '16px 36px'}}>
              <Tx size={52}>中心调度</Tx>
              <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: 0}}>
                <line x1="2" y1="52" x2="98" y2="52" stroke={S.tomato} strokeWidth={6} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(b[3], 16, 30)} strokeLinecap="round" />
              </svg>
            </div>
          </Pin>
          <Pin x={790} y={700} anim={slap(b[3], 24, 2)} r={30}>
            <div style={{background: S.yellow, border: `6px solid ${S.ink}`, borderRadius: 30, padding: '16px 28px', textAlign: 'center'}}>
              <Tx size={46} style={{display: 'block'}}>共享的状态</Tx>
              <Tx size={46} style={{display: 'block'}}>＋ 按需唤醒</Tx>
            </div>
          </Pin>
          {[S.sky, S.mint, S.peach, S.lilac, S.pink].map((c, i) => (
            <At key={i} x={160 + i * 190} y={960 + bob(f, 8, 40, i * 9)} anim={grow(b[3], 36 + i * 6, 0.2)}>
              <Bee s={128} color={c} t={f + i * 6} mood="happy" />
            </At>
          ))}
        </>
      )}

      {/* beat 4: sign-off */}
      {b[4] >= 0 && (
        <>
          <Pin x={540} y={1215} r={60} anim={slap(b[4], 0, -2, 1.7)}>
            <div style={{background: S.yellow, border: `7px solid ${S.ink}`, borderRadius: 60, padding: '16px 52px', textAlign: 'center'}}>
              <Tx size={74}>我是老潘</Tx>
              <Tx size={50} w={800} style={{display: 'block'}}>下期再见</Tx>
            </div>
          </Pin>
          <Pow x={540} y={1215} f={b[4] - 2} n={14} r0={190} r1={300} color={S.tomato} seed={61} />
          <Confetti f={b[4] - 6} seed={11} n={30} />
        </>
      )}
    </Stage>
  );
};
