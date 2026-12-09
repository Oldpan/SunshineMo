// hook · core · layers — the one-sentence answer and the skeleton.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {Arr, At, Bee, Bell, CardP, Cross, Note, Pin, Pill, S, Stage, Stamp, TagP, Title, Tx, Zzz, bob, ease, grow, peel, slap, FONT_MONO, Pow} from './kit';

const clamp = (x: number) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------------ hook
const HB = [
  {x: 230, y: 640, c: S.sky},
  {x: 420, y: 560, c: S.mint},
  {x: 650, y: 590, c: S.peach},
  {x: 850, y: 680, c: S.lilac},
  {x: 320, y: 790, c: S.pink},
  {x: 760, y: 810, c: S.lemon},
];

export const Hook: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const title = b[5] >= 0 ? '它是怎么工作的' : b[2] >= 0 ? '偏偏没有调度中心' : '一群 agent 同时干活';
  const tf = b[5] >= 0 ? b[5] : b[2] >= 0 ? b[2] : b[0];
  return (
    <Stage>
      <Title y={410} size={74} anim={slap(tf, 0, -1.5)}>
        {title}
      </Title>

      {/* the bees (all through the scene) */}
      {HB.map((p, i) => {
        const g = grow(b[0], 4 + i * 5, 0.2);
        return (
          <At key={i} x={p.x} y={p.y + bob(f, 9, 46, i * 9)} anim={g}>
            <Bee s={118} color={p.c} t={f + i * 7} mood={b[1] >= 0 && b[2] < 0 ? 'alert' : 'work'} flip={i % 2 === 1} />
          </At>
        );
      })}

      {/* beat 1: a control tower with dashed wires to every bee */}
      {b[1] >= 0 && b[2] < 18 && (
        <>
          {HB.map((p, i) => (
            <Arr key={i} x1={540} y1={700} x2={p.x} y2={p.y + 40} p={ease(b[1], 10 + i * 3, 30 + i * 3) * (b[2] >= 0 ? 1 - ease(b[2], 0, 8) : 1)} color={S.greyDk} w={6} dash head={false} bend={0.08} />
          ))}
          <Pin x={540} y={700} r={34} anim={b[2] >= 0 ? peel(b[2], 0, 40, -330, -24) : slap(b[1], 0, 0)}>
            <div style={{width: 320, height: 160, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 34, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4}}>
              <Tx size={50}>调度中心</Tx>
              <Tx size={26} color={S.greyDk} w={800}>scheduler</Tx>
            </div>
          </Pin>
          {['派任务', '收结果', '盯进度'].map((t, i) => (
            <Pin key={t} x={[300, 540, 790][i]} y={[760, 940, 760][i] + (i === 1 ? -20 : 0)} anim={b[2] >= 0 ? peel(b[2], 0, 0, -200, 10) : slap(b[1], 14 + i * 7, i - 1)} r={26}>
              <Pill bg={[S.sky, S.mint, S.peach][i]} size={38}>
                {t}
              </Pill>
            </Pin>
          ))}
        </>
      )}
      {b[2] >= 24 && b[3] < 0 && (
        <Pin x={540} y={700} shadow={false} o={0} anim={{opacity: 0.9 * ease(b[2], 24, 36)}}>
          <div style={{position: 'relative', width: 320, height: 160, borderRadius: 34, border: `6px dashed ${S.greyDk}`, boxSizing: 'border-box'}}>
            <div style={{position: 'absolute', left: 120, top: 40}}>
              <Cross s={80} />
            </div>
          </div>
        </Pin>
      )}
      {b[2] >= 0 && b[2] < 40 && (
        <>
          <Pin x={540} y={700} anim={{...slap(b[2], 4, 0), opacity: 1 - clamp((b[2] - 24) / 14)}}>
            <Cross s={190} p={clamp(b[2] / 14)} />
          </Pin>
          <Pow x={540} y={700} f={b[2] - 4} n={12} r0={100} r1={210} color={S.tomato} seed={5} />
        </>
      )}

      {/* beat 3–5: a board and a roster, nothing else */}
      {b[3] >= 0 && (
        <>
          <CardP x={330} y={1095} w={470} h={350} bg="#F6D9A8" r={36} anim={slap(b[3], 0, -2)}>
            <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, padding: 20, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center', justifyContent: 'center'}}>
              <Note seq={1} who="coordinator" w={410} size={22} text="@parser 你负责解析器" />
              <Note seq={2} who="parser" w={410} size={22} text="@coordinator 已完成，见 #5" />
              <Note seq={3} who="verifier" w={410} size={22} text="@parser 有 2 处失败" />
            </div>
          </CardP>
          <TagP x={330} y={885} bg={S.lemon} size={40} anim={slap(b[3], 6, 3)}>
            消息板
          </TagP>
          <CardP x={800} y={1095} w={300} h={350} bg={S.white} r={36} anim={slap(b[3], 10, 2)}>
            <div style={{padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: 18}}>
              {[
                ['coordinator', S.lemon],
                ['parser', S.sky],
                ['verifier', S.lilac],
              ].map(([n, c]) => (
                <div key={n} style={{display: 'flex', alignItems: 'center', gap: 10}}>
                  <div style={{width: 26, height: 26, borderRadius: 13, background: c as string, border: `4px solid ${S.ink}`}} />
                  <Tx size={30} style={{fontFamily: FONT_MONO}} w={800}>
                    {n}
                  </Tx>
                </div>
              ))}
              <Tx size={24} color={S.greyDk} w={800}>
                … 在跑 / 在等
              </Tx>
            </div>
          </CardP>
          <TagP x={800} y={885} bg={S.mint} size={40} anim={slap(b[3], 14, -3)}>
            名册
          </TagP>
        </>
      )}
      {/* beat 4: no code does the dispatching */}
      {b[4] >= 0 && (
        <Pin x={540} y={1330} r={36} anim={slap(b[4], 0, -2)}>
          <div style={{position: 'relative', background: S.white, border: `6px solid ${S.ink}`, borderRadius: 36, padding: '8px 34px'}}>
            <Tx size={44}>代码在派活</Tx>
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: 0}}>
              <line x1="4" y1="52" x2="96" y2="52" stroke={S.tomato} strokeWidth={5} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(b[4], 8, 22)} strokeLinecap="round" />
            </svg>
          </div>
        </Pin>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ core
const TOOLS = [
  ['swarm', '管成员'],
  ['post_message', '发帖'],
  ['read_board', '读板'],
  ['swarm_wait', '等待'],
];
const GUARDS = ['校验', '可见性', '点名', '唤醒', '权限', '限流'];

export const Core: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const BX = [230, 400, 570, 740];
  const mood = (i: number) => (b[3] >= 0 && b[4] < 40 && i === 2 ? 'sleep' : 'work');
  return (
    <Stage dark>
      <Title y={400} size={70} anim={slap(b[0], 0, -1.5)}>
        Swarm = 板 + 名册
      </Title>

      {/* beat 0: board + roster = swarm */}
      <CardP x={300} y={620} w={350} h={190} bg="#F6D9A8" r={32} anim={slap(b[0], 4, -2)}>
        <div style={{padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 10}}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{height: 34, borderRadius: 10, background: S.white, border: `4px solid ${S.ink}`, width: 250 - i * 24, transform: `rotate(${[-2, 1.5, -1][i]}deg)`}} />
          ))}
        </div>
        <Tx size={28} style={{position: 'absolute', right: 16, bottom: 10}}>消息板</Tx>
      </CardP>
      <Pin x={540} y={620} anim={grow(b[0], 14, 0.2)}>
        <Tx size={80}>+</Tx>
      </Pin>
      <CardP x={780} y={620} w={350} h={190} bg={S.white} r={32} anim={slap(b[0], 10, 2)}>
        <div style={{padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: 10}}>
          {[S.lemon, S.sky, S.mint].map((c, i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <div style={{width: 24, height: 24, borderRadius: 12, background: c, border: `4px solid ${S.ink}`}} />
              <div style={{height: 14, borderRadius: 7, background: S.grey, width: 150 - i * 20}} />
            </div>
          ))}
        </div>
        <Tx size={28} style={{position: 'absolute', right: 16, bottom: 10}}>名册</Tx>
      </CardP>

      {/* beat 1: the members are plain conversations */}
      {b[1] >= 0 && (
        <>
          {BX.map((x, i) => (
            <At key={i} x={x} y={1000 + bob(f, 7, 44, i * 12)} anim={grow(b[1], i * 7, 0.2)}>
              <Bee s={140} color={[S.lemon, S.sky, S.mint, S.peach][i]} queen={i === 0} mood={mood(i)} t={f + i * 9} />
            </At>
          ))}
          {['队长', 'worker', 'worker', 'worker'].map((t, i) => (
            <Pin key={i} x={BX[i]} y={1105} r={18} anim={{...grow(b[1], 10 + i * 7, 0.3)}}>
              <div style={{background: S.white, border: `4px solid ${S.ink}`, borderRadius: 18, padding: '0 14px'}}>
                <Tx size={26}>{t}</Tx>
              </div>
            </Pin>
          ))}
          {b[2] < 0 && (
            <TagP x={540} y={880} bg={S.white} size={34} anim={slap(b[1], 20, 0)}>
              每一个都是普通对话
            </TagP>
          )}
        </>
      )}

      {/* beat 2: four tools */}
      {b[2] >= 0 && b[7] < 0 && (
        <>
          {TOOLS.map(([n, c], i) => (
            <Pin key={n} x={[330, 750][i % 2]} y={1190 + Math.floor(i / 2) * 76} r={26} anim={b[5] >= 0 ? {opacity: 0.2} : slap(b[2], 6 + i * 9, i % 2 ? 2 : -2)}>
              <Pill bg={S.yellow} mono size={30}>
                {n}
                <span style={{fontFamily: 'sans-serif', fontWeight: 800}}> · {c}</span>
              </Pill>
            </Pin>
          ))}
        </>
      )}

      {/* beat 3: mention bubble + sleeping bee */}
      {b[3] >= 0 && b[4] < 0 && (
        <>
          <Pin x={570} y={1060} anim={{opacity: 1}} style={{pointerEvents: 'none'}}>
            <Zzz size={50} f={b[3]} />
          </Pin>
          <Pin x={400} y={870} r={24} anim={slap(b[3], 0, -2)}>
            <div style={{background: S.sky, border: `5px solid ${S.ink}`, borderRadius: 24, padding: '2px 18px'}}>
              <Tx size={34} style={{fontFamily: FONT_MONO}}>@worker</Tx>
            </div>
          </Pin>
          <TagP x={760} y={870} bg={S.green} color="#fff" size={34} anim={slap(b[3], 22, 2)}>
            睡着：0 token
          </TagP>
        </>
      )}
      {/* beat 4: the wake engine rings the bell */}
      {b[4] >= 0 && b[5] < 0 && (
        <>
          <Pin x={540} y={880} r={32} anim={slap(b[4], 0, 0)}>
            <div style={{background: S.white, border: `6px solid ${S.ink}`, borderRadius: 32, padding: '8px 26px', display: 'flex', alignItems: 'center', gap: 14}}>
              <Bell s={70} f={b[4] - 14} />
              <Tx size={40}>唤醒引擎</Tx>
            </div>
          </Pin>
          <Arr x1={560} y1={925} x2={570} y2={960} p={ease(b[4], 14, 24)} color={S.tomato} w={7} />
        </>
      )}
      {/* beat 5–6: where the splitting lives */}
      {b[5] >= 0 && b[7] < 0 && (
        <>
          <Pin x={290} y={880} anim={b[6] >= 0 ? {...peel(b[6], 0, -120, -60, -8)} : slap(b[5], 0, -3)} r={26}>
            <Pill bg={S.white} size={40}>
              任务怎么拆？
            </Pill>
          </Pin>
          {b[6] < 0 && (
            <Pin x={540} y={780} anim={slap(b[5], 18, 2)} r={26}>
              <div style={{position: 'relative', background: S.white, border: `5px solid ${S.ink}`, borderRadius: 26, padding: '4px 22px'}}>
                <Tx size={36} color={S.ink}>代码决定？</Tx>
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: 0}}>
                  <line x1="3" y1="52" x2="97" y2="52" stroke={S.tomato} strokeWidth={5} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(b[5], 30, 46)} strokeLinecap="round" />
                </svg>
              </div>
            </Pin>
          )}
        </>
      )}
      {b[6] >= 0 && b[7] < 0 && (
        <>
          <CardP x={650} y={835} w={380} h={170} bg="#FFF4B8" r={26} anim={slap(b[6], 0, 2)}>
            <div style={{padding: '12px 18px', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, lineHeight: 1.5, color: S.ink}}>
              <div style={{fontSize: 30, fontWeight: 900}}>SKILL.md</div>
              <div># 只协调，不做活</div>
              <div># 耦合 → 1 个 worker</div>
              <div># 独立 → 拆 2–5 片</div>
            </div>
          </CardP>
          <Arr x1={470} y1={870} x2={270} y2={930} p={ease(b[6], 14, 30)} color={S.ink} w={7} bend={-0.15} />
          <TagP x={300} y={850} bg={S.yellow} size={30} anim={slap(b[6], 24, -2)}>
            队长模型照着执行
          </TagP>
        </>
      )}
      {/* beat 7: what the code does enforce */}
      {b[7] >= 0 && b[8] < 0 && (
        <>
          <TagP x={540} y={880} bg={S.tomato} color="#fff" size={42} anim={slap(b[7], 0, -2)}>
            代码硬管的
          </TagP>
          {GUARDS.map((g, i) => (
            <Pin key={g} x={[270, 540, 810][i % 3]} y={1205 + Math.floor(i / 3) * 80} r={28} anim={slap(b[7], 8 + i * 7, i % 2 ? 2 : -2)}>
              <Pill bg={[S.sky, S.mint, S.peach, S.lilac, S.pink, S.lemon][i]} size={40}>
                {g}
              </Pill>
            </Pin>
          ))}
        </>
      )}
      {/* beat 8: one core, two shells */}
      {b[8] >= 0 && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 890, height: 440, background: '#1E1736', opacity: 0.97 * ease(b[8], 0, 10)}} />
          <TagP x={290} y={900} bg={S.sky} size={42} sub="App" anim={slap(b[8], 4, -3)}>
            桌面端
          </TagP>
          <TagP x={790} y={900} bg={S.mint} size={42} sub="CLI" anim={slap(b[8], 14, 3)}>
            命令行
          </TagP>
          <Arr x1={300} y1={975} x2={440} y2={1060} p={ease(b[8], 24, 44)} w={8} color={S.yellow} bend={0.08} />
          <Arr x1={780} y1={975} x2={640} y2={1060} p={ease(b[8], 30, 50)} w={8} color={S.yellow} bend={-0.08} />
          <Pin x={540} y={1150} r={34} anim={slap(b[8], 40, -1)}>
            <div style={{width: 640, background: S.yellow, border: `6px solid ${S.ink}`, borderRadius: 34, boxSizing: 'border-box', padding: '12px 30px', textAlign: 'center'}}>
              <Tx size={50} style={{display: 'block'}}>同一套核心</Tx>
              <Tx size={26} w={800} style={{display: 'block'}}>消息板 · 名册 · 唤醒 · 限流</Tx>
            </div>
          </Pin>
        </>
      )}
    </Stage>
  );
};
