// strategy · monitor · storage — where the "intelligence" lives (prompts, not code), the watchdog's alarm clock, and the files on disk.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {Arr, At, Bee, Bell, Check, CodeCard, Cross, K, Note, Pill, Pin, Pow, S, Stage, TagP, Title, Tx, Zzz, bob, ease, grow, peel, slap, FONT_MONO} from './kit';

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const Illus: React.FC = () => (
  <div style={{background: S.ink, border: '3px solid #fff', borderRadius: 14, padding: '0 12px'}}>
    <Tx size={28} color={S.cream}>示意</Tx>
  </div>
);

// ------------------------------------------------------------------ strategy
const SKILLS = ['native_swarm', 'native_swarm_coordination', 'swarm_monitor', 'swarm_narrator', 'swarm_pane'];
export const Strategy: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  return (
    <Stage dark>
      <Title y={395} size={66} anim={slap(b[0], 0, -1.5)}>
        拆任务的逻辑在提示词里
      </Title>

      {/* beat 0: five embedded skill files */}
      {b[0] >= 0 && b[1] < 0 && (
        <>
          {SKILLS.map((n, i) => (
            <Pin key={n} x={540 + (i - 2) * 14} y={600 + i * 112} r={24} anim={slap(b[0], 6 + i * 10, (i - 2) * 1.5, 1.4)}>
              <div style={{width: 700, background: i <= 1 ? S.yellow : S.white, border: `5px solid ${S.ink}`, borderRadius: 24, boxSizing: 'border-box', padding: '8px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <Tx size={30} style={{fontFamily: FONT_MONO}}>{n}</Tx>
                <Tx size={26} color={S.greyDk} style={{fontFamily: FONT_MONO}}>SKILL.md</Tx>
              </div>
            </Pin>
          ))}
          <TagP x={540} y={1190} bg={S.mint} size={34} anim={slap(b[0], 60, 1)}>
            共五份文档，两份管拆任务
          </TagP>
        </>
      )}

      {/* beat 1: the coordinator only coordinates */}
      {b[1] >= 0 && b[2] < 0 && (
        <>
          <At x={540} y={740 + bob(f, 6, 44)} anim={grow(b[1], 0, 0.3)}>
            <Bee s={210} color={S.lemon} queen mood="happy" t={f} />
          </At>
          <TagP x={540} y={890} bg={S.yellow} size={36} sub="coordination SKILL.md" anim={slap(b[1], 10, -1)}>
            只协调
          </TagP>
          <Pin x={290} y={1100} r={26} anim={slap(b[1], 24, -2)}>
            <div style={{position: 'relative'}}>
              <Pill bg={S.white} size={36}>技术活</Pill>
              <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: 0}}>
                <line x1="2" y1="50" x2="98" y2="50" stroke={S.tomato} strokeWidth={5} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(b[1], 40, 54)} strokeLinecap="round" />
              </svg>
            </div>
          </Pin>
          {['写代码', '跑构建'].map((t, i) => (
            <Pin key={t} x={560 + i * 210} y={1100} r={26} anim={slap(b[1], 30 + i * 8, i ? 2 : -2)}>
              <div style={{position: 'relative'}}>
                <Pill bg={S.white} size={34}>{t}</Pill>
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: 0}}>
                  <line x1="2" y1="50" x2="98" y2="50" stroke={S.tomato} strokeWidth={5} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(b[1], 46 + i * 8, 60 + i * 8)} strokeLinecap="round" />
                </svg>
              </div>
            </Pin>
          ))}
        </>
      )}

      {/* beat 2: coupled → one worker */}
      {b[2] >= 0 && b[3] < 0 && (
        <>
          <TagP x={540} y={560} bg={S.peach} size={40} sub="改动互相牵连" anim={slap(b[2], 0, -2)}>
            任务耦合
          </TagP>
          <At x={540} y={760 + bob(f, 6, 44)} anim={grow(b[2], 6, 0.3)}>
            <Bee s={120} color={S.lemon} queen t={f} />
          </At>
          <Arr x1={540} y1={830} x2={540} y2={940} p={ease(b[2], 16, 32)} w={7} />
          <At x={540} y={1030 + bob(f, 6, 44, 10)} anim={grow(b[2], 24, 0.3)}>
            <Bee s={130} color={S.sky} t={f} />
          </At>
          <TagP x={540} y={1130} bg={S.white} size={32} anim={slap(b[2], 30, 0)}>
            默认只派 1 个
          </TagP>
          {[
            ['verifier', S.lilac, 250],
            ['monitor', S.pink, 830],
          ].map(([n, c, x], i) => (
            <React.Fragment key={n as string}>
              <At x={x as number} y={1030} anim={{...grow(b[2], 40 + i * 8, 0.3), opacity: 0.35}}>
                <Bee s={100} color={c as string} mood="sleep" shadow={false} />
              </At>
              <Pin x={x as number} y={1030} anim={{...grow(b[2], 54 + i * 8, 0.3), opacity: clamp((b[2] - 54 - i * 8) / 6)}}>
                <Cross s={78} p={clamp((b[2] - 54 - i * 8) / 12)} />
              </Pin>
              <TagP x={x as number} y={1120} bg={S.white} size={26} anim={grow(b[2], 44 + i * 8, 0.3)}>
                {n as string}
              </TagP>
            </React.Fragment>
          ))}
        </>
      )}

      {/* beat 3: independent → 2–5 slices */}
      {b[3] >= 0 && b[4] < 0 && (
        <>
          <TagP x={540} y={560} bg={S.mint} size={40} sub="真能独立切开" anim={slap(b[3], 0, 2)}>
            拆成 2 到 5 片
          </TagP>
          <At x={540} y={730 + bob(f, 6, 44)} anim={grow(b[3], 4, 0.3)}>
            <Bee s={120} color={S.lemon} queen t={f} />
          </At>
          {[S.sky, S.mint, S.peach, S.lilac, S.pink].map((c, i) => {
            const x = 150 + i * 195;
            return (
              <React.Fragment key={i}>
                <Arr x1={540} y1={790} x2={x} y2={930} p={ease(b[3], 10 + i * 6, 28 + i * 6)} w={5} color={S.greyDk} dash head={false} bend={(i - 2) * 0.05} />
                <At x={x} y={1000 + bob(f, 6, 44, i * 8)} anim={grow(b[3], 18 + i * 7, 0.2)}>
                  <Bee s={110} color={c} t={f + i * 5} />
                </At>
                <Pin x={x} y={1120} r={14} anim={grow(b[3], 26 + i * 7, 0.3)}>
                  <div style={{width: 90, height: 56, background: c, border: `5px solid ${S.ink}`, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <Tx size={26}>交付物</Tx>
                  </div>
                </Pin>
              </React.Fragment>
            );
          })}
          <TagP x={540} y={1230} bg={S.white} size={30} anim={slap(b[3], 60, 0)}>
            一人一份交付物
          </TagP>
        </>
      )}

      {/* beat 4: verifier threshold */}
      {b[4] >= 0 && b[5] < 0 && (
        <>
          <TagP x={540} y={560} bg={S.lilac} size={40} sub="verifier" anim={slap(b[4], 0, -2)}>
            验证员
          </TagP>
          {[0, 1, 2].map((i) => (
            <At key={i} x={210 + i * 190} y={800 + bob(f, 6, 44, i * 9)} anim={grow(b[4], 8 + i * 8, 0.2)}>
              <Bee s={120} color={[S.sky, S.mint, S.peach][i]} t={f + i * 6} />
            </At>
          ))}
          {[0, 1, 2].map((i) => (
            <Pin key={i} x={210 + i * 190} y={895} r={16} anim={grow(b[4], 14 + i * 8, 0.3)}>
              <Pill bg={S.white} size={22}>{`worker ${i + 1}`}</Pill>
            </Pin>
          ))}
          <Pin x={760} y={800} anim={{...grow(b[4], 44, 0.2), transform: undefined, opacity: clamp((b[4] - 44) / 8)}} shadow={false} o={0}>
            <div style={{transform: `scale(${0.4 + 0.6 * ease(b[4], 44, 60)})`}}>
              <Bee s={130} color={S.lilac} t={f} mood="alert" />
            </div>
          </Pin>
          <Pin x={760} y={895} r={16} anim={grow(b[4], 52, 0.3)}>
            <Pill bg={S.lilac} size={22}>verifier</Pill>
          </Pin>
          <Pin x={540} y={1040} r={30} anim={slap(b[4], 24, 1)}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 30, padding: '8px 28px'}}>
              <Tx size={44} style={{fontFamily: FONT_MONO}}>≥ 3</Tx>
              <Tx size={34}>个 worker，才加验证员</Tx>
            </div>
          </Pin>
          <TagP x={540} y={1170} bg={S.yellow} size={34} anim={slap(b[4], 60, -1)}>
            约每 3–4 个作者配 1 个
          </TagP>
        </>
      )}

      {/* beat 5: close with a one-line [done] summary */}
      {b[5] >= 0 && b[6] < 0 && (
        <>
          <At x={540} y={640 + bob(f, 6, 44)} anim={grow(b[5], 0, 0.3)}>
            <Bee s={130} color={S.lemon} queen mood="happy" t={f} />
          </At>
          <Pin x={540} y={840} r={26} anim={slap(b[5], 14, -1)}>
            <Note seq={12} who="coordinator" w={780} size={32} text="[done] 两个包都完成，详见 #8 #11" />
          </Pin>
          <Pin x={850} y={770} r={14} anim={{opacity: 1}}>
            <Illus />
          </Pin>
          <TagP x={300} y={1010} bg={S.white} size={30} anim={slap(b[5], 34, -2)}>
            引用 #序号，不复制报告
          </TagP>
          <TagP x={760} y={1010} bg={S.white} size={30} anim={slap(b[5], 44, 2)}>
            这一帖不点名
          </TagP>
          <Pin x={540} y={1150} r={30} anim={slap(b[5], 60, 1)}>
            <div style={{background: S.sky, border: `6px solid ${S.ink}`, borderRadius: 30, padding: '8px 28px', display: 'flex', alignItems: 'center', gap: 16}}>
              <Tx size={34}>然后才回答你</Tx>
              <svg width={44} height={44} viewBox="0 0 44 44"><path d="M6 22 L38 22 M26 10 L38 22 L26 34" fill="none" stroke={S.ink} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          </Pin>
        </>
      )}

      {/* beat 6: land the changes before a worker is removed */}
      {b[6] >= 0 && (
        <>
          <At x={300} y={700 + bob(f, 6, 44)} anim={b[6] >= 60 ? {opacity: 0.2} : grow(b[6], 0, 0.3)}>
            <Bee s={130} color={S.sky} mood={b[6] >= 60 ? 'dead' : 'work'} t={f} />
          </At>
          <TagP x={300} y={810} bg={S.white} size={26} anim={grow(b[6], 6, 0.3)}>
            parser
          </TagP>
          <Pin x={300} y={940} r={26} anim={slap(b[6], 10, -2)}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, background: S.mint, border: `6px solid ${S.ink}`, borderRadius: 26, padding: '8px 22px'}}>
              <Tx size={30} style={{fontFamily: FONT_MONO}}>branch</Tx>
              <Tx size={28} w={800}>独立工作区</Tx>
            </div>
          </Pin>
          <Arr x1={470} y1={940} x2={660} y2={940} p={ease(b[6], 10, 30)} w={9} color={S.yellow} />
          <TagP x={540} y={880} bg={S.yellow} size={34} anim={slap(b[6], 12, 1)}>
            先落地
          </TagP>
          <Pin x={800} y={940} r={26} anim={slap(b[6], 24, 2)}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, background: S.sky, border: `6px solid ${S.ink}`, borderRadius: 26, padding: '8px 22px'}}>
              <Tx size={30} style={{fontFamily: FONT_MONO}}>主工作区</Tx>
            </div>
          </Pin>
          {b[6] >= 50 && (
            <>
              <Pin x={300} y={1080} anim={{...grow(b[6] - 50, 0, 0.3), opacity: clamp((b[6] - 50) / 8)}}>
                <Cross s={90} p={clamp((b[6] - 50) / 12)} />
              </Pin>
              <TagP x={540} y={1210} bg={S.tomato} color="#fff" size={34} sub="移除会删掉它的独立工作区" anim={slap(b[6] - 50, 8, -1)}>
                落地之后，才移除
              </TagP>
            </>
          )}
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ monitor
const TICK = 100; // frames per "3 minutes"
export const Monitor: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const clockOn = b[2] >= 0;
  const ft = Math.max(0, b[2]);
  const ph = (ft % TICK) / TICK;
  const ticking = clockOn && ft % TICK < 16;
  const ticks = clockOn ? Math.floor(ft / TICK) + 1 : 0;
  const dead = b[8] >= 90;
  const mood = dead ? 'sleep' : ticking || (b[3] >= 0 && b[4] < 0) ? 'alert' : 'sleep';
  // token chart (beat 6–7): spikes only at the ticks
  const pts: string[] = [];
  const t0 = b[6] >= 0 ? b[6] : 0;
  for (let t = 0; t <= Math.min(t0, 330); t += 3) {
    const k = ((t + 30) % 110) / 110;
    const v = k < 0.14 ? Math.sin((k / 0.14) * Math.PI) * 150 : 0;
    pts.push(`${(t * 2.3 + 18).toFixed(1)},${(220 - v).toFixed(1)}`);
  }
  return (
    <Stage>
      <Title y={395} size={68} anim={slap(b[0], 0, -1.5)}>
        监工的闹钟
      </Title>

      {/* beat 0–1 */}
      {b[0] >= 0 && !clockOn && (
        <>
          <At x={220} y={760 + bob(f, 6, 44)} anim={grow(b[0], 6, 0.2)}>
            <Bee s={190} color={S.pink} mood="sleep" t={f} />
          </At>
          <Pin x={330} y={640} anim={{opacity: 1}} shadow={false}>
            <Zzz size={54} f={f} />
          </Pin>
          <Pin x={630} y={780} r={26} anim={slap(b[0], 10, 1)}>
            <div style={{width: 540, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', padding: '14px 26px'}}>
              <Tx size={36} style={{fontFamily: FONT_MONO, display: 'block'}}>swarm_monitor</Tx>
              <Tx size={26} color={S.greyDk} style={{fontFamily: FONT_MONO, display: 'block', marginBottom: 8}}>SKILL.md</Tx>
              {['怎么判定停滞', '发什么帖、点谁', '什么时候该睡'].map((t, i) => (
                <div key={t} style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 6, opacity: clamp((b[0] - 24 - i * 14) / 8)}}>
                  <div style={{width: 18, height: 18, borderRadius: 9, background: S.pink, border: `3px solid ${S.ink}`}} />
                  <Tx size={30} w={800}>{t}</Tx>
                </div>
              ))}
            </div>
          </Pin>
        </>
      )}
      {b[1] >= 0 && !clockOn && (
        <>
          <Pin x={540} y={1010} r={30} anim={slap(b[1], 0, -1)}>
            <div style={{position: 'relative', background: S.white, border: `6px solid ${S.ink}`, borderRadius: 30, padding: '12px 34px', display: 'flex', alignItems: 'center', gap: 20}}>
              <svg width={80} height={80} viewBox="0 0 80 80">
                <circle cx="40" cy="42" r="30" fill="#fff" stroke={S.ink} strokeWidth={6} />
                <path d="M40 42 L40 22 M40 42 L54 50" stroke={S.ink} strokeWidth={6} strokeLinecap="round" />
                <path d="M26 8 L34 14 M54 8 L46 14" stroke={S.ink} strokeWidth={6} strokeLinecap="round" />
              </svg>
              <Tx size={42}>代码里的定时器</Tx>
              <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: 0}}>
                <line x1="2" y1="52" x2="98" y2="52" stroke={S.tomato} strokeWidth={5} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(b[1], 14, 30)} strokeLinecap="round" />
              </svg>
            </div>
          </Pin>
          <TagP x={540} y={1150} bg={S.yellow} size={30} anim={slap(b[1], 26, 1)}>
            闹钟不在代码里，在它自己的提示词里
          </TagP>
        </>
      )}

      {/* the alarm clock + the sleeper */}
      {clockOn && (
        <>
          <At x={220} y={690 + bob(f, ticking ? 7 : 3, 44)} anim={grow(b[2], 0, 0.3)}>
            <Bee s={150} color={S.pink} mood={mood as any} t={f} />
          </At>
          {mood === 'sleep' && (
            <Pin x={320} y={620} anim={{opacity: 1}} shadow={false}>
              <Zzz size={46} f={f} />
            </Pin>
          )}
          <Pin x={600} y={690} anim={slap(b[2], 4, 0)}>
            <svg width={260} height={260} viewBox="0 0 260 260">
              <circle cx="130" cy="130" r="112" fill="#fff" stroke={S.ink} strokeWidth={8} />
              {Array.from({length: 12}, (_, i) => (
                <line key={i} x1={130 + Math.sin((i / 12) * Math.PI * 2) * 92} y1={130 - Math.cos((i / 12) * Math.PI * 2) * 92} x2={130 + Math.sin((i / 12) * Math.PI * 2) * 104} y2={130 - Math.cos((i / 12) * Math.PI * 2) * 104} stroke={S.ink} strokeWidth={5} strokeLinecap="round" />
              ))}
              <circle cx="130" cy="130" r="112" fill="none" stroke={ticking ? S.tomato : S.sky} strokeWidth={14} strokeDasharray={`${ph * 704} 704`} transform="rotate(-90 130 130)" strokeLinecap="round" opacity={0.5} />
              <line x1="130" y1="130" x2={130 + Math.sin(ph * Math.PI * 2) * 84} y2={130 - Math.cos(ph * Math.PI * 2) * 84} stroke={S.tomato} strokeWidth={9} strokeLinecap="round" />
              <circle cx="130" cy="130" r="10" fill={S.ink} />
            </svg>
          </Pin>
          <Pin x={820} y={560} anim={{opacity: 1}} shadow={false}>
            <Bell s={80} f={ticking ? ft % TICK : -1} />
          </Pin>
          <TagP x={820} y={780} bg={S.yellow} size={34} sub="定时任务" anim={slap(b[2], 14, 2)}>
            每 3 分钟
          </TagP>
        </>
      )}

      {/* beat 3: read the board and check everybody */}
      {b[3] >= 0 && b[4] < 0 && (
        <>
          <Pin x={540} y={1040} r={30} anim={slap(b[3], 0, -1)}>
            <div style={{width: 820, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', padding: '12px 22px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6}}>
                <Tx size={28} w={800}>read_board status=true</Tx>
                <Illus />
              </div>
              <div style={{display: 'flex', gap: 10, flexWrap: 'wrap'}}>
                {[
                  ['coordinator', 'waiting', S.lemon],
                  ['parser', 'waiting', S.sky],
                  ['api', 'stopped', S.mint],
                  ['verifier', 'waiting', S.lilac],
                ].map(([n, st, c], i) => (
                  <div key={n} style={{background: c as string, border: `4px solid ${S.ink}`, borderRadius: 16, padding: '2px 12px', opacity: clamp((b[3] - 10 - i * 6) / 6)}}>
                    <Tx size={24} style={{fontFamily: FONT_MONO}}>{n}: {st}</Tx>
                  </div>
                ))}
              </div>
            </div>
          </Pin>
          <TagP x={540} y={1190} bg={S.mint} size={32} anim={slap(b[3], 40, 1)}>
            全员都在等，活没干完 → 停滞
          </TagP>
        </>
      )}
      {/* beat 4: at most one post, one @ */}
      {b[4] >= 0 && b[5] < 0 && (
        <>
          <Pin x={540} y={1030} r={26} anim={slap(b[4], 0, -1)}>
            <Note who="monitor" w={800} size={30} text="[stall] @verifier 结果还没人接，请跟进 #12" />
          </Pin>
          <Pin x={850} y={965} r={14} anim={{opacity: 1}}>
            <Illus />
          </Pin>
          <TagP x={310} y={1170} bg={S.white} size={30} anim={slap(b[4], 20, -2)}>
            最多一帖
          </TagP>
          <TagP x={700} y={1170} bg={S.white} size={30} anim={slap(b[4], 30, 2)}>
            只点一个人
          </TagP>
        </>
      )}
      {/* beat 5: three strikes */}
      {b[5] >= 0 && b[6] < 0 && (
        <>
          {[0, 1, 2].map((i) => (
            <Pin key={i} x={250 + i * 290} y={1030} r={22} anim={slap(b[5], i * 26, i - 1)}>
              <div style={{width: 250, background: S.white, border: `5px solid ${S.ink}`, borderRadius: 22, padding: '10px 14px', textAlign: 'center'}}>
                <Tx size={26} style={{fontFamily: FONT_MONO}}>[stall]</Tx>
                <Tx size={26} color={S.greyDk} w={800} style={{display: 'block'}}>第 {i + 1} 次 · 没人理</Tx>
              </div>
            </Pin>
          ))}
          <Pin x={880} y={965} anim={{...grow(b[5], 80, 0.3), opacity: clamp((b[5] - 80) / 6)}}>
            <Cross s={70} p={clamp((b[5] - 80) / 12)} />
          </Pin>
          <TagP x={540} y={1170} bg={S.yellow} size={34} anim={slap(b[5], 70, -1)}>
            三次没人理，就不再发
          </TagP>
        </>
      )}

      {/* beat 6–7: the cost */}
      {b[6] >= 0 && b[8] < 0 && (
        <>
          <Pin x={540} y={1040} r={30} anim={slap(b[6], 0, -1)}>
            <div style={{width: 840, height: 300, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', position: 'relative', overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 20, top: 8, display: 'flex', gap: 10, alignItems: 'center'}}>
                <Tx size={28}>token 消耗</Tx>
                <Illus />
              </div>
              <svg width={840} height={300} viewBox="0 0 840 300" style={{position: 'absolute', left: 0, top: 0}}>
                <line x1="18" y1="240" x2="822" y2="240" stroke={S.greyDk} strokeWidth={3} strokeDasharray="8 8" />
                <polyline points={pts.join(' ')} fill="none" stroke={S.tomato} strokeWidth={7} strokeLinejoin="round" transform="translate(0 20)" />
              </svg>
              <div style={{position: 'absolute', left: 22, bottom: 6}}>
                <Tx size={26} color={S.green} w={800}>两次醒来之间：0</Tx>
              </div>
            </div>
          </Pin>
          {b[6] >= 0 && (
            <TagP x={300} y={1230} bg={S.green} color="#fff" size={30} anim={slap(b[6], 20, -2)}>
              睡眠：零成本
            </TagP>
          )}
          {b[7] >= 0 && (
            <>
              <TagP x={730} y={1230} bg={S.tomato} color="#fff" size={30} anim={slap(b[7], 0, 2)}>
                每次醒来：真花配额
              </TagP>
              <Pow x={600} y={1000} f={b[7] - 4} n={10} r0={60} r1={130} color={S.tomato} seed={31} />
            </>
          )}
        </>
      )}

      {/* beat 8: five quiet ticks, then it cuts its own cron */}
      {b[8] >= 0 && (
        <>
          <Pin x={540} y={960} r={30} anim={slap(b[8], 0, -1)}>
            <div style={{display: 'flex', gap: 14, alignItems: 'center', background: S.white, border: `6px solid ${S.ink}`, borderRadius: 30, padding: '12px 24px'}}>
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} style={{width: 80, height: 80, borderRadius: 40, border: `5px solid ${S.ink}`, background: b[8] > 10 + i * 14 ? S.sky : S.grey, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Tx size={34}>{b[8] > 10 + i * 14 ? i + 1 : ''}</Tx>
                </div>
              ))}
            </div>
          </Pin>
          <TagP x={540} y={1090} bg={S.white} size={30} sub="大约 15 分钟，板没变" anim={slap(b[8], 40, 1)}>
            五次没动静，没人干活
          </TagP>
          {b[8] >= 90 && (
            <>
              <Pin x={600} y={690} anim={{...slap(b[8] - 90, 0, 0), opacity: clamp((b[8] - 90) / 5)}}>
                <Cross s={150} p={clamp((b[8] - 90) / 14)} />
              </Pin>
              <TagP x={540} y={1200} bg={S.mint} size={34} anim={slap(b[8] - 90, 10, -1)}>
                关掉定时任务，改成纯等待
              </TagP>
              <TagP x={540} y={1285} bg={S.white} size={28} anim={slap(b[8] - 90, 24, 1)}>
                有新帖，再挂回来
              </TagP>
            </>
          )}
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ storage
const LineBars: React.FC<{n: number; w: number; hot?: number; bad?: number; fade?: number}> = ({n, w, hot = -1, bad = -1, fade = 0}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 7}}>
    {Array.from({length: n}, (_, i) => (
      <div key={i} style={{height: 18, width: w - (i % 3) * 22, borderRadius: 9, background: i === hot ? S.tomato : i === bad ? S.pink : [S.sky, S.mint, S.peach][i % 3], border: `3px solid ${S.ink}`, opacity: i >= n - fade ? 0.18 : 1}} />
    ))}
  </div>
);

export const Storage: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const copy = ease(b[1], 8, 40);
  const add = ease(b[1], 46, 60);
  const back = ease(b[1], 70, 96);
  const growN = 8 + Math.floor(Math.max(0, b[2]) / 7);
  return (
    <Stage dark>
      <Title y={395} size={68} anim={slap(b[0], 0, -1.5)}>
        数据落在哪
      </Title>

      {/* beat 0: where the files live */}
      {b[0] >= 0 && b[1] < 0 && (
        <>
          <Pin x={540} y={720} r={26} anim={slap(b[0], 4, -1)}>
            <CodeCard
              w={860}
              size={29}
              title="应用数据目录"
              shown={(b[0] - 8) / 10}
              lines={[
                <>
                  <K c="#A99BD8">appData/brain/</K>
                  <K c="#8FD3FF">‹队长的对话›</K>/
                </>,
                <>
                  {'  └ '}
                  <K c="#A99BD8">.system_generated/swarm/</K>
                </>,
                <>
                  {'      ├ '}
                  <K c="#8DEFC3">board.jsonl</K>
                  {'    消息，一行一条'}
                </>,
                <>
                  {'      └ '}
                  <K c="#FFD60A">members.json</K>
                  {'   名册快照'}
                </>,
              ]}
            />
          </Pin>
        </>
      )}

      {/* beat 1–2: "append" = read all, concatenate, rewrite all */}
      {b[1] >= 0 && b[3] < 0 && (
        <>
          <Pin x={260} y={850} r={26} anim={slap(b[1], 0, -2)}>
            <div style={{width: 340, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', padding: '12px 16px'}}>
              <Tx size={26} style={{fontFamily: FONT_MONO, display: 'block', marginBottom: 8}}>board.jsonl</Tx>
              <LineBars n={b[2] >= 0 ? Math.min(growN, 14) : 8} w={300} hot={back > 0.5 ? (b[2] >= 0 ? Math.min(growN, 14) - 1 : 7) : -1} />
            </div>
          </Pin>
          <Pin x={800} y={850} r={26} anim={slap(b[1], 6, 2)}>
            <div style={{width: 340, background: '#2B2140', border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', padding: '12px 16px', minHeight: 230}}>
              <Tx size={26} color="#fff" style={{fontFamily: FONT_MONO, display: 'block', marginBottom: 8}}>内存</Tx>
              <div style={{opacity: copy}}>
                <LineBars n={b[2] >= 0 ? Math.min(growN, 14) : 8} w={300} />
              </div>
              {add > 0 && (
                <div style={{marginTop: 7, height: 18, width: 270, borderRadius: 9, background: S.tomato, border: `3px solid ${S.ink}`, opacity: add}} />
              )}
            </div>
          </Pin>
          <Arr x1={430} y1={810} x2={630} y2={810} p={copy} w={8} color={S.yellow} />
          <Arr x1={630} y1={910} x2={430} y2={910} p={back} w={8} color={S.tomato} />
          {[
            ['① 整个读出', 665, S.sky, 10],
            ['② 拼上新的一行', 1040, S.peach, 46],
            ['③ 整个重写', 1130, S.tomato, 70],
          ].map(([t, y, c, d]) => (
            <Pin key={t as string} x={540} y={y as number} r={26} anim={slap(b[1], d as number, ((d as number) % 2 ? 1 : -1) * 2)}>
              <Pill bg={c as string} color={c === S.tomato ? '#fff' : S.ink} size={32}>{t}</Pill>
            </Pin>
          ))}
          {b[2] >= 0 && (
            <>
              <TagP x={540} y={1235} bg={S.yellow} size={34} anim={slap(b[2], 0, -1)}>
                板越大，每次越重
              </TagP>
              <Pin x={880} y={1130} anim={{opacity: 1}} shadow={false}>
                <svg width={110} height={90} viewBox="0 0 110 90">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <rect key={i} x={6 + i * 20} y={86 - (14 + i * 14) * Math.min(1, 0.3 + b[2] / 120)} width={14} height={(14 + i * 14) * Math.min(1, 0.3 + b[2] / 120)} fill={S.tomato} stroke="#fff" strokeWidth={2} />
                  ))}
                </svg>
              </Pin>
            </>
          )}
        </>
      )}

      {/* beat 3: no fsync */}
      {b[3] >= 0 && b[4] < 0 && (
        <>
          <Pin x={300} y={820} r={26} anim={slap(b[3], 0, -2)}>
            <div style={{width: 340, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', padding: '12px 16px'}}>
              <Tx size={26} style={{fontFamily: FONT_MONO, display: 'block', marginBottom: 8}}>board.jsonl</Tx>
              <LineBars n={9} w={300} fade={clamp((b[3] - 50) / 20) > 0.5 ? 2 : 0} />
            </div>
          </Pin>
          <Pin x={690} y={800} anim={{...grow(b[3], 40, 0.3), opacity: clamp((b[3] - 40) / 6)}}>
            <svg width={120} height={150} viewBox="0 0 120 150">
              <polygon points="70,6 20,86 56,86 40,144 100,60 62,60" fill={S.yellow} stroke={S.ink} strokeWidth={7} strokeLinejoin="round" />
            </svg>
          </Pin>
          <Pow x={690} y={800} f={b[3] - 42} n={10} r0={70} r1={150} color={S.yellow} seed={41} />
          <TagP x={800} y={1000} bg={S.white} size={30} sub="没有 Sync 调用" anim={slap(b[3], 10, 2)}>
            不做 fsync
          </TagP>
        </>
      )}

      {/* beat 4: locks */}
      {b[4] >= 0 && b[5] < 0 && (
        <>
          {[
            ['进程内 读写锁', true, 600],
            ['跨进程 文件锁', false, 900],
          ].map(([t, ok, y], i) => (
            <Pin key={t as string} x={540} y={y as number} r={30} anim={slap(b[4], i * 30, i ? 1.5 : -1.5)}>
              <div style={{width: 760, background: ok ? S.mint : S.pink, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', padding: '14px 30px', display: 'flex', alignItems: 'center', gap: 24}}>
                <svg width={90} height={100} viewBox="0 0 90 100">
                  <path d={ok ? 'M24 46 L24 30 A21 21 0 0 1 66 30 L66 46' : 'M24 46 L24 30 A21 21 0 0 1 66 30 L66 24'} fill="none" stroke={S.ink} strokeWidth={9} strokeLinecap="round" />
                  <rect x="10" y="44" width="70" height="50" rx="10" fill={S.yellow} stroke={S.ink} strokeWidth={7} />
                  <circle cx="45" cy="66" r="7" fill={S.ink} />
                </svg>
                <Tx size={44}>{t as string}</Tx>
                <div style={{marginLeft: 'auto'}}>{ok ? <Check s={80} p={clamp((b[4] - i * 30 - 10) / 10)} /> : <Cross s={80} p={clamp((b[4] - 30 - 10) / 12)} />}</div>
              </div>
            </Pin>
          ))}
        </>
      )}

      {/* beat 5: two processes, one file */}
      {b[5] >= 0 && b[6] < 0 && (
        <>
          <Pin x={260} y={640} r={26} anim={slap(b[5], 0, -2)}>
            <Pill bg={S.sky} size={36}>桌面端</Pill>
          </Pin>
          <Pin x={820} y={640} r={26} anim={slap(b[5], 8, 2)}>
            <Pill bg={S.mint} size={36}>命令行</Pill>
          </Pin>
          <Arr x1={300} y1={700} x2={500} y2={880} p={ease(b[5], 18, 40)} w={8} color={S.sky} bend={0.1} />
          <Arr x1={780} y1={700} x2={580} y2={880} p={ease(b[5], 18, 40)} w={8} color={S.mint} bend={-0.1} />
          <Pin x={540} y={960} r={26} anim={slap(b[5], 10, 0)}>
            <div style={{width: 300, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', padding: '12px 16px'}}>
              <Tx size={26} style={{fontFamily: FONT_MONO, display: 'block', marginBottom: 8}}>board.jsonl</Tx>
              <LineBars n={5} w={260} bad={b[5] > 44 ? 4 : -1} />
            </div>
          </Pin>
          <Pow x={540} y={900} f={b[5] - 42} n={12} r0={80} r1={170} color={S.tomato} seed={51} />
          <TagP x={540} y={1120} bg={S.tomato} color="#fff" size={34} anim={slap(b[5], 50, -1)}>
            没有文件级互斥
          </TagP>
        </>
      )}

      {/* beat 6: lenient reads */}
      {b[6] >= 0 && (
        <>
          <Pin x={540} y={800} r={26} anim={slap(b[6], 0, -1)}>
            <div style={{width: 560, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', padding: '14px 20px', position: 'relative'}}>
              <Tx size={26} style={{fontFamily: FONT_MONO, display: 'block', marginBottom: 8}}>board.jsonl</Tx>
              <LineBars n={6} w={500} bad={2} />
            </div>
          </Pin>
          <At x={820} y={735 + Math.min(1, b[6] / 60) * 130 + Math.sin(b[6] / 4) * 4} anim={grow(b[6], 0, 0.3)}>
            <Bee s={90} color={S.mint} t={f} mood="happy" />
          </At>
          <TagP x={540} y={1060} bg={S.mint} size={36} anim={slap(b[6], 36, -1)}>
            坏行：直接跳过
          </TagP>
          <TagP x={540} y={1170} bg={S.white} size={30} anim={slap(b[6], 50, 1)}>
            不报错，不修复
          </TagP>
        </>
      )}
    </Stage>
  );
};
