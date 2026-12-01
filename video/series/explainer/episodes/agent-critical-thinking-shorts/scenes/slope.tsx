// 8–32 s: the three layers as a slide. Clawd (you) starts at the top holding the wheel (外包), the agent's output becomes
// the next input on a conveyor (顺延), then the wheel is gone, eyes shut (缴械). Each stop gets a 「有道理」 bubble,
// and the last beat points at a line of code nobody can explain.
import React from 'react';
import {useBeats} from '@atv/lib/timing';
import {Card, Agents, Mascot, Pin, Pow, Question, S, Stage, Sweat, Tag, Title, Tx, Wheel, Zzz, ease, grow, lerp, peel, slap, wiggle} from './common';

const P = [
  {x: 220, y: 650},
  {x: 540, y: 890},
  {x: 860, y: 1130},
];
const ROBOT = {x: 780, y: 580};
// where each 「有道理」 lands relative to its stop (kept clear of the agent label and the stop labels)
const TALK = [
  [150, -130],
  [-130, -125],
  [-160, -180],
];
const LABELS = [
  {t: '① 外包', sub: '你掌舵', bg: S.mint},
  {t: '② 顺延', sub: '照单全收', bg: S.yellow},
  {t: '③ 缴械', sub: '不再检查', bg: S.tomato, color: S.white},
];

export const Slope: React.FC = () => {
  const b = useBeats();
  const t1 = ease(b[2], 0, 22);
  const t2 = ease(b[3], 0, 22);
  const pos = t2 > 0 ? {x: lerp(P[1].x, P[2].x, t2), y: lerp(P[1].y, P[2].y, t2)} : {x: lerp(P[0].x, P[1].x, t1), y: lerp(P[0].y, P[1].y, t1)};
  const moving = (t1 > 0 && t1 < 1) || (t2 > 0 && t2 < 1);
  const stage = b[3] >= 0 ? 3 : b[2] >= 0 ? 2 : 1;
  const last = b[5] >= 0;
  const dim = last ? 0.35 : 1;
  const eyes = stage === 3 && b[3] >= 70 ? 'closed' : 'open';
  const cy = pos.y - 38;
  const wheelGone = b[3] >= 24;
  return (
    <Stage bg={S.sky}>
      <Title y={390} size={80} anim={slap(b[0], 0, -2)}>
        交给 agent 有三层
      </Title>

      {/* the slide */}
      <Pin x={0} y={0} style={{pointerEvents: 'none'}} o={5}>
        <svg width={1080} height={1400} style={{position: 'absolute', left: 0, top: 0}} fill="none" strokeLinecap="round">
          <path d="M220 700 C 420 700, 400 940, 540 940 C 700 940, 680 1180, 860 1180" stroke={S.ink} strokeWidth={66} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(b[0], 6, 34)} />
          <path d="M220 700 C 420 700, 400 940, 540 940 C 700 940, 680 1180, 860 1180" stroke={S.lemon} strokeWidth={50} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(b[0], 6, 34)} />
        </svg>
      </Pin>
      {P.map((p, i) => (
        <Pin key={i} x={p.x} y={p.y + 62} anim={{...grow(b[0], 10 + i * 6, 0.5), opacity: dim}}>
          <div style={{width: 250, height: 40, borderRadius: 20, background: S.white, border: `6px solid ${S.ink}`, boxSizing: 'border-box'}} />
        </Pin>
      ))}

      {/* the agent */}
      <Pin x={ROBOT.x} y={ROBOT.y} anim={{...slap(b[0], 14, 4), opacity: dim}}>
        <div style={{transform: `translateY(${wiggle(b[0] + b[1], 5, 28)}px)`}}>
          <Agents s={300} t={b[0] + b[1] + b[2] + b[3]} glow={wheelGone ? 1 : 0} />
        </div>
      </Pin>
      <Pin x={ROBOT.x - 4} y={ROBOT.y + 160} anim={{...grow(b[0], 16, 0.4), opacity: dim}}>
        <Tag bg={S.white} size={34}>
          agent
        </Tag>
      </Pin>

      {/* task card to the agent (beat 1) */}
      {b[1] >= 0 && b[2] < 0 && (
        <Pin x={lerp(P[0].x + 60, ROBOT.x - 90, ease(b[1], 28, 56))} y={lerp(cy - 20, ROBOT.y + 20, ease(b[1], 28, 56)) - Math.sin(ease(b[1], 28, 56) * Math.PI) * 60} anim={{...grow(b[1], 24, 0.4), opacity: ease(b[1], 56, 64) > 0.9 ? 0 : 1}}>
          <Tag bg={S.white} size={34}>
            任务
          </Tag>
        </Pin>
      )}
      {/* output card back (beat 2) */}
      {b[2] >= 0 && b[3] < 0 && (
        <Pin x={lerp(ROBOT.x - 90, P[1].x + 90, ease(b[2], 22, 50))} y={lerp(ROBOT.y + 20, cy + 30, ease(b[2], 22, 50)) - Math.sin(ease(b[2], 22, 50) * Math.PI) * 70} anim={grow(b[2], 18, 0.4)}>
          <Tag bg={S.lemon} size={34}>
            输出
          </Tag>
        </Pin>
      )}

      {/* conveyor for stage 2 */}
      {stage === 2 && (
        <Pin x={P[1].x} y={P[1].y + 62} anim={grow(b[2], 6, 0.4)} shadow={false}>
          <div style={{width: 250, height: 40, borderRadius: 20, background: S.ink, overflow: 'hidden', position: 'relative'}}>
            {[0, 1, 2, 3, 4].map((i) => (
              <Tx key={i} size={30} color={S.yellow} style={{position: 'absolute', top: 0, left: ((i * 52 + b[2] * 3) % 260) - 20}}>
                ›
              </Tx>
            ))}
          </div>
        </Pin>
      )}

      {/* Clawd */}
      <Mascot x={pos.x} y={cy} size={240} pose={{eyes, arms: stage === 1 ? 'one-up' : 'down', feet: moving ? 'left' : 'both'}} hop={moving} anim={grow(b[0], 4, 0.4)} />
      {stage === 3 && b[3] >= 70 && (
        <Pin x={pos.x + 90} y={pos.y - 150} anim={{opacity: dim}} shadow={false}>
          <Zzz f={b[3]} size={56} />
        </Pin>
      )}

      {/* wheel in Clawd's hands; later it drifts away to the agent */}
      {!wheelGone && (
        <Pin x={pos.x} y={cy + 34} anim={{...grow(b[1], 0, 0.3), opacity: b[2] >= 0 ? 1 - 0.65 * ease(b[2], 0, 12) : 1, transform: `rotate(${wiggle(b[1], 10, 40)}deg)`}}>
          <Wheel s={118} />
        </Pin>
      )}
      {b[3] >= 24 && b[4] < 0 && (
        <Pin x={lerp(pos.x, ROBOT.x - 110, ease(b[3], 24, 50))} y={lerp(cy + 34, ROBOT.y + 30, ease(b[3], 24, 50))} anim={{transform: `rotate(${ease(b[3], 24, 50) * 300}deg)`}}>
          <Wheel s={118} />
        </Pin>
      )}
      {b[4] >= 0 && (
        <Pin x={ROBOT.x - 110} y={ROBOT.y + 30} anim={{opacity: dim}}>
          <Wheel s={118} spin={wiggle(b[4], 20, 40)} />
        </Pin>
      )}

      {/* stop labels */}
      {LABELS.map((l, i) => {
        const f = i === 0 ? b[1] : i === 1 ? b[2] : b[3];
        return (
          <Pin key={l.t} x={P[i].x} y={P[i].y + 150} anim={{...slap(f, 0, i === 1 ? 2 : -3), opacity: f < 0 ? 0 : dim}}>
            <Tag bg={l.bg} color={l.color ?? S.ink} size={46} sub={l.sub}>
              {l.t}
            </Tag>
          </Pin>
        );
      })}
      <Pow x={P[1].x} y={P[1].y + 150} f={b[2] - 2} n={10} r0={110} r1={190} seed={21} />
      <Pow x={P[2].x} y={P[2].y + 150} f={b[3] - 2} n={10} r0={110} r1={190} seed={22} color={S.tomato} />

      {/* beat 4: "有道理" at every stop */}
      {b[4] >= 0 &&
        P.map((p, i) => (
          <Pin key={i} x={p.x + TALK[i][0]} y={p.y + TALK[i][1]} anim={{...slap(b[4], i * 16, i % 2 ? -6 : 6), opacity: dim}}>
            <Tag bg={S.white} size={34}>
              有道理
            </Tag>
          </Pin>
        ))}

      {/* beat 5: a line nobody can explain */}
      {last && (
        <>
          <Pin x={330} y={1130} anim={slap(b[5], 0, -3, 1.4)}>
            <Card w={520} h={280} bg={S.white}>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} style={{position: 'absolute', left: 32, top: 34 + i * 58, width: [380, 300, 420, 240][i], height: 24, borderRadius: 12, background: i === 2 ? S.tomato : S.grey}} />
              ))}
              <div style={{position: 'absolute', left: 14, top: 34 + 2 * 58 - 14, width: 492, height: 52, borderRadius: 14, border: `5px solid ${S.tomato}`, boxSizing: 'border-box', opacity: 0.9 + wiggle(b[5], 0.1, 10)}} />
            </Card>
          </Pin>
          <Pin x={560} y={1000} anim={slap(b[5], 36, 10, 2)}>
            <Question s={150} />
          </Pin>
          <Pin x={P[2].x + 60} y={pos.y - 160} anim={slap(b[5], 52, 0, 1.6)}>
            <Sweat s={60} />
          </Pin>
          <Pin x={330} y={940} anim={slap(b[5], 64, -4)}>
            <Tag bg={S.tomato} color={S.white} size={40}>
              解释不清
            </Tag>
          </Pin>
          <Pow x={560} y={1000} f={b[5] - 36} n={10} r0={100} r1={190} seed={23} />
        </>
      )}
    </Stage>
  );
};
