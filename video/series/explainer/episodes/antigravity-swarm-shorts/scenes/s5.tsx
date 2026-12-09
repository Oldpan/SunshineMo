// outro — the recap and the sign-off.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {At, Bee, Bell, Confetti, Pin, Pow, S, Stage, TagP, Title, Tx, bob, ease, grow, slap, FONT_MONO} from './kit';

const clamp = (x: number) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------------ outro
export const Outro: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const ti = b[2] >= 0 ? 2 : b[1] >= 0 ? 1 : 0;
  return (
    <Stage dark>
      <Title y={395} size={68} anim={slap(b[ti], 0, -1.5)}>
        {b[1] >= 0 ? '代价在配额' : '靠什么协调'}
      </Title>

      {/* beat 0: board + mention rule + doorbell */}
      {b[0] >= 0 && b[1] < 0 && (
        <>
          {[
            ['一块只追加的板', S.lemon, 0],
            ['一套点名规则', S.sky, 1],
            ['一个门铃', S.mint, 2],
          ].map(([t, c, i]) => (
            <Pin key={t as string} x={540} y={660 + (i as number) * 210} r={34} anim={slap(b[0], 8 + (i as number) * 22, (i as number) % 2 ? 1.5 : -1.5)}>
              <div style={{width: 780, height: 165, background: c as string, border: `6px solid ${S.ink}`, borderRadius: 34, boxSizing: 'border-box', padding: '0 34px', display: 'flex', alignItems: 'center', gap: 26}}>
                {i === 0 && (
                  <svg width={110} height={100} viewBox="0 0 110 100">
                    <rect x="6" y="8" width="98" height="84" rx="14" fill="#F6D9A8" stroke={S.ink} strokeWidth={6} />
                    {[0, 1, 2].map((k) => (
                      <rect key={k} x={20} y={20 + k * 22} width={60 + (k % 2) * 14} height={14} rx={6} fill="#fff" stroke={S.ink} strokeWidth={3} />
                    ))}
                  </svg>
                )}
                {i === 1 && <Tx size={90} style={{fontFamily: FONT_MONO}}>@</Tx>}
                {i === 2 && <Bell s={100} f={b[0] - 60} />}
                <Tx size={50}>{t as string}</Tx>
              </div>
            </Pin>
          ))}
          <TagP x={540} y={1300} bg={S.white} size={30} anim={slap(b[0], 90, 0)}>
            没有中心，靠共享状态协调
          </TagP>
        </>
      )}

      {/* beat 1: the cost is quota */}
      {b[1] >= 0 && (
        <>
          {[
            ['单个对话', 1, 0.28, 290],
            ['一群同时醒着', 5, 0.95, 790],
          ].map(([t, n, rate, x]) => (
            <Pin key={t as string} x={x as number} y={800} r={32} anim={slap(b[1], x === 290 ? 0 : 14, x === 290 ? -2 : 2)}>
              <div style={{width: 400, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 32, boxSizing: 'border-box', padding: '16px 18px 18px', textAlign: 'center'}}>
                <div style={{display: 'flex', justifyContent: 'center', height: 130, alignItems: 'center'}}>
                  {Array.from({length: n as number}, (_, i) => (
                    <div key={i} style={{marginLeft: i ? -26 : 0}}>
                      <Bee s={(n as number) > 1 ? 104 : 124} color={[S.sky, S.mint, S.peach, S.lilac, S.pink][i]} t={f + i * 6} shadow={false} />
                    </div>
                  ))}
                </div>
                <Tx size={34} style={{display: 'block', marginTop: 8}}>{t as string}</Tx>
                <div style={{height: 34, borderRadius: 17, border: `5px solid ${S.ink}`, background: S.grey, overflow: 'hidden', marginTop: 12}}>
                  <div style={{height: '100%', width: `${Math.max(2, (1 - (rate as number) * ease(b[1], 16, 110)) * 100)}%`, background: S.green}} />
                </div>
                <Tx size={24} color={S.greyDk} w={800} style={{display: 'block', marginTop: 6}}>配额</Tx>
              </div>
            </Pin>
          ))}
          <Pin x={880} y={640} r={12} anim={{opacity: 1}}>
            <div style={{background: S.white, border: `3px solid ${S.ink}`, borderRadius: 12, padding: '0 10px'}}>
              <Tx size={22} color={S.greyDk}>示意</Tx>
            </div>
          </Pin>
          <TagP x={540} y={1070} bg={S.yellow} size={36} anim={slap(b[1], 50, -1)}>
            睡着不花，醒着的一起算
          </TagP>
        </>
      )}

      {/* beat 2: sign-off */}
      {b[2] >= 0 && (
        <>
          {[S.sky, S.mint, S.peach, S.lilac, S.pink].map((c, i) => (
            <At key={i} x={160 + i * 190} y={930 + bob(f, 8, 40, i * 9)} anim={grow(b[2], 10 + i * 6, 0.2)}>
              <Bee s={128} color={c} t={f + i * 6} mood="happy" />
            </At>
          ))}
          <Pin x={540} y={1215} r={60} anim={slap(b[2], 0, -2, 1.7)}>
            <div style={{background: S.yellow, border: `7px solid ${S.ink}`, borderRadius: 60, padding: '16px 52px', textAlign: 'center'}}>
              <Tx size={74}>我是老潘</Tx>
              <Tx size={50} w={800} style={{display: 'block'}}>下期再见</Tx>
            </div>
          </Pin>
          <Pow x={540} y={1215} f={b[2] - 2} n={14} r0={190} r1={300} color={S.tomato} seed={61} />
          <Confetti f={b[2] - 6} seed={11} n={30} />
        </>
      )}
    </Stage>
  );
};
