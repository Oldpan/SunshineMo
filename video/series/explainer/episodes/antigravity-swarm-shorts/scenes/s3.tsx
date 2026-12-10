// park · wake · lifecycle · limits — the heart of the mechanism: how waiting costs nothing and how the doorbell rings.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {Arr, At, Bee, Bell, CardP, Check, Cross, Note, Pill, Pin, Pow, S, Stage, TagP, Title, Tx, Zzz, bob, ease, grow, peel, slap, FONT_MONO} from './kit';

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const Illus: React.FC = () => (
  <div style={{background: S.ink, border: '3px solid #fff', borderRadius: 14, padding: '0 12px'}}>
    <Tx size={28} color={S.cream}>示意</Tx>
  </div>
);
const Toggle: React.FC<{on: boolean; a: string; b: string}> = ({on, a, b}) => (
  <div style={{display: 'flex', border: `6px solid ${S.ink}`, borderRadius: 40, overflow: 'hidden', background: S.white}}>
    <div style={{padding: '4px 30px', background: on ? S.white : S.mint}}>
      <Tx size={34} style={{fontFamily: FONT_MONO}}>{a}</Tx>
    </div>
    <div style={{padding: '4px 30px', background: on ? S.yellow : S.white, borderLeft: `6px solid ${S.ink}`}}>
      <Tx size={34} style={{fontFamily: FONT_MONO}}>{b}</Tx>
    </div>
  </div>
);

// ------------------------------------------------------------------ park
export const Park: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const cut = b[1] >= 0 ? f - b[1] + 34 : 9999; // frame at which the turn ends
  const pts: string[] = [];
  const end = Math.min(f, cut + 200);
  for (let t = 0; t <= end; t += 3) {
    const v = t < cut ? 30 + 160 * (1 - Math.exp(-t / 70)) + 10 * Math.sin(t / 5) : 0;
    pts.push(`${(t * 1.15 + 14).toFixed(1)},${(214 - v).toFixed(1)}`);
  }
  const running = b[1] < 0 || b[1] < 34;
  const asleep = b[1] >= 40 && !(b[4] >= 80 && b[5] < 0) && !(b[5] >= 50) && b[6] < 0;
  const mood = b[6] >= 0 ? 'alert' : asleep ? 'sleep' : b[4] >= 80 || b[5] >= 50 ? 'alert' : 'work';
  const modeAny = b[5] >= 0;
  return (
    <Stage dark>
      <Title y={395} size={68} anim={slap(b[0], 0, -1.5)}>
        等待 = 结束这一轮
      </Title>

      {/* beat 0–2: token meter */}
      {b[0] >= 0 && b[3] < 0 && (
        <Pin x={540} y={700} r={30} anim={b[3] >= 0 ? peel(b[3], 0, 0, -300, 4) : slap(b[0], 6, -1)}>
          <div style={{width: 820, height: 340, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', position: 'relative', overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 22, top: 12, display: 'flex', gap: 12, alignItems: 'center'}}>
              <Tx size={32}>token 消耗</Tx>
              <Illus />
            </div>
            <svg width={820} height={340} viewBox="0 0 820 340" style={{position: 'absolute', left: 0, top: 0}}>
              <line x1="14" y1="214" x2="806" y2="214" stroke={S.greyDk} strokeWidth={3} strokeDasharray="8 8" />
              <polyline points={pts.join(' ')} fill="none" stroke={running ? S.tomato : S.green} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" transform="translate(0 50)" />
            </svg>
            <div style={{position: 'absolute', right: 26, top: 14}}>
              <Tx size={46} color={running ? S.tomato : S.green} style={{fontFamily: FONT_MONO}}>{running ? '▲ 消耗中' : '0'}</Tx>
            </div>
            {b[1] >= 34 && (
              <div style={{position: 'absolute', right: 40, bottom: 18, opacity: clamp((b[1] - 34) / 8)}}>
                <Tx size={34} w={800}>没有任何一轮在跑</Tx>
              </div>
            )}
          </div>
        </Pin>
      )}
      {b[1] >= 0 && b[3] < 0 && (
        <>
          <Pin x={330} y={1010} r={26} anim={slap(b[1], 0, -2)}>
            <Pill bg={S.yellow} mono size={32}>swarm_wait</Pill>
          </Pin>
          <Arr x1={420} y1={1020} x2={470} y2={1070} p={ease(b[1], 6, 24)} w={7} color={S.yellow} />
        </>
      )}
      {b[2] >= 0 && b[3] < 0 && (
        <Pin x={800} y={1010} r={26} anim={slap(b[2], 0, 2)}>
          <Pill bg={S.green} color="#fff" size={34}>成本 = 0</Pill>
        </Pin>
      )}

      {/* beat 3: what survives on disk */}
      {b[3] >= 0 && b[4] < 0 && (
        <>
          {[
            ['wake_mode', '唤醒方式', S.sky],
            ['wait_since', '从哪条开始等', S.mint],
            ['last_read_seq', '读到哪条', S.peach],
          ].map(([k, v, c], i) => (
            <Pin key={k} x={540} y={600 + i * 120} r={30} anim={slap(b[3], i * 16, i % 2 ? 1.5 : -1.5)}>
              <div style={{width: 800, background: c as string, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', padding: '10px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <Tx size={38} style={{fontFamily: FONT_MONO}}>{k}</Tx>
                <Tx size={36}>{v}</Tx>
              </div>
            </Pin>
          ))}
          <TagP x={540} y={960} bg={S.white} size={34} anim={slap(b[3], 56, 0)}>
            落盘的，只有这三个数
          </TagP>
        </>
      )}

      {/* beat 4–5: the two wake modes and the posts that drift by */}
      {b[4] >= 0 && b[6] < 0 && (
        <>
          <Pin x={540} y={560} r={40} anim={slap(b[4], 0, -1)}>
            <Toggle on={modeAny} a="mentions" b="anything" />
          </Pin>
          <TagP x={540} y={660} bg={modeAny ? S.yellow : S.mint} size={30} anim={{opacity: 1}}>
            {modeAny ? '听全部：任何可见的新帖' : '只听点名（默认）'}
          </TagP>
          {b[5] < 0 && (
            <>
              <Pin x={540} y={765 - 20 * (1 - ease(b[4], 24, 40))} r={26} anim={{opacity: ease(b[4], 24, 40)}}>
                <Note who="api" w={720} size={30} text="接口先定下来，别改" />
              </Pin>
              {b[4] >= 52 && (
                <TagP x={770} y={850} bg={S.grey} size={26} anim={slap(b[4] - 52, 0, 2)}>
                  没点名：继续睡
                </TagP>
              )}
              {b[4] >= 80 && (
                <>
                  <Pin x={540} y={945} r={26} anim={slap(b[4] - 80, 0, -1)}>
                    <Note who="coordinator" w={720} size={30} text="@parser 该你了" />
                  </Pin>
                  <Pin x={800} y={1055} anim={{opacity: 1}}>
                    <Bell s={90} f={b[4] - 90} />
                  </Pin>
                </>
              )}
            </>
          )}
          {b[5] >= 0 && (
            <>
              <Pin x={540} y={790} r={26} anim={slap(Math.max(0, b[5] - 40), 0, 1)}>
                <div style={{opacity: b[5] >= 40 ? 1 : 0}}>
                  <Note who="api" w={720} size={30} text="接口先定下来，别改" />
                </div>
              </Pin>
              {b[5] >= 50 && (
                <Pin x={800} y={1000} anim={{opacity: 1}}>
                  <Bell s={90} f={b[5] - 50} />
                </Pin>
              )}
            </>
          )}
        </>
      )}

      {/* beat 6: the stop hook */}
      {b[6] >= 0 && (
        <>
          <Pin x={330} y={640} r={26} anim={b[6] >= 60 ? {opacity: 0.4} : slap(b[6], 0, -2)}>
            <Pill bg={S.yellow} mono size={34}>swarm_wait</Pill>
          </Pin>
          <Arr x1={420} y1={660} x2={620} y2={760} p={ease(b[6], 8, 26)} w={7} color={S.yellow} bend={0.1} />
          <Pin x={700} y={800} anim={{...slap(b[6], 24, 0), opacity: clamp((b[6] - 24) / 5)}}>
            <svg width={150} height={150} viewBox="0 0 150 150">
              <polygon points="45,6 105,6 144,45 144,105 105,144 45,144 6,105 6,45" fill={S.tomato} stroke={S.ink} strokeWidth={7} strokeLinejoin="round" />
              <text x="75" y="88" textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={42} fill="#fff">STOP</text>
            </svg>
          </Pin>
          <Pin x={540} y={1000} r={26} anim={slap(b[6], 40, 1)}>
            <div style={{width: 800, background: '#2B2140', border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', padding: '14px 22px', fontFamily: FONT_MONO, fontWeight: 600, fontSize: 25, lineHeight: 1.45, color: '#F4F1FF'}}>
              <span style={{color: '#FFD60A'}}>[board]</span> new messages arrived;
              <br />
              <span style={{color: '#8DEFC3'}}>read_board</span> before waiting again
            </div>
          </Pin>
          <Pin x={330} y={800} r={26} anim={slap(b[6], 70, 2)}>
            <Pill bg={S.mint} mono size={34}>read_board</Pill>
          </Pin>
        </>
      )}

      {/* the sleeper */}
      <At x={540} y={1160 + bob(f, mood === 'sleep' ? 3 : 7, 44)} anim={grow(b[0], 8, 0.2)}>
        <Bee s={150} color={S.sky} mood={mood as any} t={f} />
      </At>
      {mood === 'sleep' && (
        <Pin x={640} y={1090} anim={{opacity: 1}} shadow={false}>
          <Zzz size={52} f={f} />
        </Pin>
      )}
      <TagP x={540} y={1262} bg={S.white} size={28} anim={grow(b[0], 12, 0.3)}>
        parser
      </TagP>
    </Stage>
  );
};

// ------------------------------------------------------------------ wake
const CHK = ['还在吗', '看得见', '点名了'];
const ROWS: Record<string, number[]> = {parser: [1, 1, 1], api: [1, 1, 0], docs: [1, 0, 0]};
const WB = [
  {n: 'parser', x: 340, c: S.sky},
  {n: 'api', x: 580, c: S.mint},
  {n: 'docs', x: 820, c: S.peach},
];
export const Wake: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const parserAwake = b[3] >= 0;
  return (
    <Stage>
      <Title y={395} size={68} anim={slap(b[0], 0, -1.5)}>
        谁会被门铃叫醒
      </Title>

      {b[0] >= 0 && b[1] < 0 && (
        <>
          {WB.map((w, i) => (
            <React.Fragment key={w.n}>
              <At x={w.x} y={800 + bob(f, 4, 50, i * 12)} anim={grow(b[0], 6 + i * 8, 0.2)}>
                <Bee s={150} color={w.c} mood="sleep" t={f + i * 9} />
              </At>
              <Pin x={w.x + 60} y={720} anim={{opacity: 1}} shadow={false}>
                <Zzz size={46} f={f + i * 20} />
              </Pin>
              <TagP x={w.x} y={910} bg={S.white} size={28} anim={grow(b[0], 12 + i * 8, 0.3)}>
                {w.n}
              </TagP>
            </React.Fragment>
          ))}
        </>
      )}
      {b[1] >= 0 && b[5] < 0 && (
        <>
          <Pin x={540} y={555} r={26} anim={slap(b[4] >= 0 ? b[4] : b[1], 0, -1)}>
            {b[4] >= 0 ? <Note seq={9} who="verifier" w={720} size={30} text="@parser 再确认一下" /> : <Note seq={8} who="coordinator" ch="db" w={720} size={30} text="@parser 该你了" />}
          </Pin>
          <Arr x1={540} y1={618} x2={540} y2={672} p={ease(b[1], 14, 28)} w={8} color={S.tomato} />
          <Pin x={540} y={745} r={32} anim={slap(b[1], 24, 1)}>
            <div style={{background: S.white, border: `6px solid ${S.ink}`, borderRadius: 32, padding: '8px 30px', display: 'flex', alignItems: 'center', gap: 16}}>
              <Bell s={64} f={b[3] - 8} />
              <div>
                <Tx size={38} style={{display: 'block'}}>唤醒引擎</Tx>
                <Tx size={22} color={S.greyDk} w={800} style={{display: 'block'}}>逐个成员评估</Tx>
              </div>
            </div>
          </Pin>
          {WB.map((w, i) => (
            <Arr key={w.n} x1={540} y1={805} x2={w.x} y2={845} p={ease(b[1], 40 + i * 6, 58 + i * 6)} w={6} color={S.greyDk} bend={i === 1 ? 0 : i === 0 ? 0.1 : -0.1} />
          ))}
          {WB.map((w, i) => {
            const awake = parserAwake && i === 0;
            return (
              <React.Fragment key={w.n}>
                <At x={w.x} y={910 + bob(f, 6, 44, i * 12)} anim={grow(b[1], 30 + i * 8, 0.2)}>
                  <Bee s={112} color={w.c} mood={awake ? 'alert' : 'sleep'} t={f + i * 9} />
                </At>
                {!awake && (
                  <Pin x={w.x + 46} y={845} anim={{opacity: 1}} shadow={false}>
                    <Zzz size={34} f={f + i * 20} />
                  </Pin>
                )}
                <Pin x={w.x} y={985} r={26} anim={grow(b[1], 36 + i * 8, 0.3)}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 8, background: S.white, border: `5px solid ${S.ink}`, borderRadius: 26, padding: '2px 14px'}}>
                    <Tx size={24}>{w.n}</Tx>
                    {i < 2 && (
                      <div style={{background: S.sky, border: `3px solid ${S.ink}`, borderRadius: 12, padding: '0 8px'}}>
                        <Tx size={20} style={{fontFamily: FONT_MONO}}>#db</Tx>
                      </div>
                    )}
                  </div>
                </Pin>
              </React.Fragment>
            );
          })}
        </>
      )}

      {/* beat 2: the three questions */}
      {b[2] >= 0 && b[5] < 0 && (
        <>
          {CHK.map((c, k) => (
            <Pin key={c} x={140} y={1060 + k * 70} r={20} anim={slap(b[2], k * 16, -2)}>
              <Pill bg={S.white} size={26}>{`${k + 1} ${c}`}</Pill>
            </Pin>
          ))}
          {WB.map((w, i) =>
            CHK.map((_, k) => {
              const t = b[2] - 14 - k * 22 - i * 5;
              const ok = ROWS[w.n][k] === 1;
              // after a fail the later checks never run
              const ran = k === 0 || ROWS[w.n][k - 1] === 1;
              if (!ran) return <Pin key={`${i}-${k}`} x={w.x} y={1060 + k * 70} shadow={false} o={0} anim={{opacity: t >= 0 ? 0.5 : 0}}><Tx size={36} color={S.greyDk}>–</Tx></Pin>;
              return (
                <Pin key={`${i}-${k}`} x={w.x} y={1060 + k * 70} anim={{...grow(t, 0, 0.3), opacity: t < 0 ? 0 : 1}}>
                  {ok ? <Check s={56} p={clamp(t / 10)} /> : <Cross s={56} p={clamp(t / 10)} />}
                </Pin>
              );
            }),
          )}
        </>
      )}
      {parserAwake && b[5] < 0 && (
        <>
          {b[4] >= 0 && (
            <Pin x={340} y={1275} r={22} anim={slap(b[4], 0, -2)}>
              <Pill bg={S.yellow} mono size={24}>mentions → working</Pill>
            </Pin>
          )}
          <Pin x={340} y={1275} r={26} anim={b[4] >= 0 ? {opacity: 0} : slap(b[3], 10, -2)}>
            <Pill bg={S.green} color="#fff" size={26}>命中：拉起新一轮</Pill>
          </Pin>
          <Pow x={340} y={880} f={b[3] - 4} n={10} r0={70} r1={140} color={S.yellow} seed={14} />
        </>
      )}
      {/* beat 4: working mode blocks a second ring */}
      {b[4] >= 0 && b[5] < 0 && (
        <>
          <Pin x={730} y={1275} r={26} anim={slap(b[4], 0, 2)}>
            <Pill bg={S.white} size={26}>已经在干活，不再重复按铃</Pill>
          </Pin>
          <Arr x1={500} y1={790} x2={360} y2={850} p={ease(b[4], 26, 44)} w={7} color={S.tomato} bend={0.1} />
          <Pin x={430} y={822} anim={{...grow(b[4], 44, 0.3), opacity: clamp((b[4] - 44) / 6)}}>
            <Cross s={66} p={clamp((b[4] - 44) / 12)} />
          </Pin>
        </>
      )}
      {/* beat 5–6: what it receives */}
      {b[5] >= 0 && (
        <>
          <At x={540} y={1100 + bob(f, 7, 44)} anim={grow(b[5], 0, 0.3)}>
            <Bee s={170} color={S.sky} mood="alert" t={f} />
          </At>
          <TagP x={540} y={1230} bg={S.white} size={28} anim={slap(b[5], 4, 0)}>
            parser
          </TagP>
          {[
            ['api', '接口先定下来，别改', 6, 0],
            ['coordinator', '@parser 该你了', 8, 1],
            ['verifier', '@parser 再确认一下', 9, 2],
          ].map(([w, t, n, i]) => (
            <Pin key={n as number} x={540} y={590 + (i as number) * 120} r={26} anim={slap(b[5], 8 + (i as number) * 16, ((i as number) % 2 ? 1.5 : -1.5))}>
              <Note seq={n as number} who={w as string} w={720} size={30} text={t as string} hi={b[6] >= 0 && i === 0} />
            </Pin>
          ))}
          <Arr x1={540} y1={950} x2={540} y2={1010} p={ease(b[5], 50, 70)} w={8} color={S.tomato} />
          <TagP x={540} y={960} bg={S.yellow} size={30} sub="自上次读到的位置起" anim={slap(b[5], 44, 0)}>
            全部可见消息
          </TagP>
          {b[6] >= 0 && (
            <>
              <TagP x={790} y={490} bg={S.mint} size={28} anim={slap(b[6], 6, 3)}>
                没点名，也读得到
              </TagP>
              <Pin x={300} y={1110} r={24} anim={slap(b[6], 20, -2)}>
                <Pill bg={S.white} size={28}>只过滤打断</Pill>
              </Pin>
              <Pin x={780} y={1110} r={24} anim={slap(b[6], 30, 2)}>
                <Pill bg={S.white} size={28}>不丢消息</Pill>
              </Pin>
            </>
          )}
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ lifecycle
const RAILS = [
  {t: '展示状态', chips: ['在跑 working', '在等 waiting', '被移除 killed'], c: S.sky, b: 1},
  {t: '唤醒方式 wake_mode', chips: ['working', 'mentions', 'anything'], c: S.mint, b: 2},
  {t: '远程阶段 phase', chips: ['starting', 'running', 'failed', 'killed'], c: S.peach, b: 3},
];
export const Lifecycle: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const railsOn = b[4] < 0;
  const cur = (ri: number, n: number) => Math.floor((f + ri * 37) / 36) % n;
  const brainSwap = clamp((b[5] - 20) / 24);
  return (
    <Stage dark>
      <Title y={395} size={68} anim={slap(b[0], 0, -1.5)}>
        成员的三套状态
      </Title>

      {railsOn && (
        <>
          {b[0] >= 0 && b[1] < 0 && (
            <At x={540} y={800 + bob(f, 8, 36)} anim={grow(b[0], 10, 0.2)}>
              <div style={{display: 'flex', gap: 20, alignItems: 'center'}}>
                <Bee s={150} color={S.sky} mood="alert" t={f} />
                <Tx size={110} color={S.yellow}>?</Tx>
              </div>
            </At>
          )}
          {RAILS.map((r, i) => (
            <React.Fragment key={r.t}>
              {b[r.b] >= 0 && (
                <Pin x={540} y={610 + i * 200} r={30} anim={slap(b[r.b], 0, i % 2 ? 1 : -1)}>
                  <div style={{width: 840, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', padding: '10px 18px 16px'}}>
                    <div style={{display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8}}>
                      <div style={{background: r.c, border: `4px solid ${S.ink}`, borderRadius: 14, padding: '0 14px'}}>
                        <Tx size={30}>{`第 ${i + 1} 套 · ${r.t}`}</Tx>
                      </div>
                    </div>
                    <div style={{display: 'flex', gap: 10}}>
                      {r.chips.map((c, k) => {
                        const on = cur(i, r.chips.length) === k && b[r.b] > 24;
                        return (
                          <div key={c} style={{flex: 1, textAlign: 'center', background: on ? r.c : S.grey, border: `4px solid ${S.ink}`, borderRadius: 16, padding: '4px 0', opacity: on ? 1 : 0.55, transform: `scale(${on ? 1.06 : 1})`}}>
                            <Tx size={c.length > 10 ? 22 : 26} style={{fontFamily: FONT_MONO}}>{c}</Tx>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </Pin>
              )}
            </React.Fragment>
          ))}
          {b[3] >= 20 && (
            <TagP x={540} y={1180} bg={S.yellow} size={34} anim={slap(b[3], 20, 0)}>
              三套并行，互不替代
            </TagP>
          )}
        </>
      )}

      {/* beat 4: kill is permanent, and only your own hires */}
      {b[4] >= 0 && b[5] < 0 && (
        <>
          <At x={540} y={585} anim={grow(b[4], 0, 0.3)}>
            <Bee s={110} color={S.lemon} queen t={f} />
          </At>
          <TagP x={540} y={665} bg={S.white} size={24} anim={grow(b[4], 4, 0.3)}>coordinator</TagP>
          <At x={300} y={830} anim={grow(b[4], 8, 0.3)}>
            <Bee s={110} color={S.sky} t={f} />
          </At>
          <TagP x={300} y={905} bg={S.white} size={24} anim={grow(b[4], 10, 0.3)}>parser</TagP>
          <At x={780} y={830} anim={grow(b[4], 12, 0.3)}>
            <Bee s={110} color={S.mint} t={f + 9} />
          </At>
          <TagP x={780} y={905} bg={S.white} size={24} anim={grow(b[4], 14, 0.3)}>api</TagP>
          <At x={300} y={1090} anim={b[4] >= 70 ? {opacity: 1} : grow(b[4], 16, 0.3)}>
            <Bee s={100} color={S.lilac} mood={b[4] >= 70 ? 'dead' : 'work'} t={f + 4} />
          </At>
          <TagP x={300} y={1165} bg={S.white} size={24} anim={grow(b[4], 18, 0.3)}>helper</TagP>
          <Arr x1={500} y1={705} x2={320} y2={780} p={ease(b[4], 10, 24)} w={5} color={S.greyDk} dash head={false} bend={0.1} />
          <Arr x1={580} y1={705} x2={760} y2={780} p={ease(b[4], 12, 26)} w={5} color={S.greyDk} dash head={false} bend={-0.1} />
          <Arr x1={300} y1={935} x2={300} y2={1030} p={ease(b[4], 14, 28)} w={5} color={S.greyDk} dash head={false} />
          {b[4] >= 40 && (
            <>
              <Arr x1={370} y1={830} x2={690} y2={830} p={ease(b[4], 44, 60)} w={7} color={S.tomato} />
              <Pin x={530} y={830} anim={{...grow(b[4], 60, 0.3), opacity: clamp((b[4] - 60) / 6)}}>
                <Cross s={70} p={clamp((b[4] - 60) / 12)} />
              </Pin>
              <TagP x={530} y={750} bg={S.white} size={26} anim={slap(b[4], 62, -2)}>
                不是你加的
              </TagP>
            </>
          )}
          {b[4] >= 66 && (
            <>
              <Pin x={560} y={1085} r={22} anim={slap(b[4] - 66, 0, 2)}>
                <Pill bg={S.tomato} color="#fff" size={30}>移除 · 永久</Pill>
              </Pin>
              <Pin x={800} y={1085} r={22} anim={slap(b[4] - 66, 14, -2)}>
                <Pill bg={S.white} size={28}>不能复活</Pill>
              </Pin>
            </>
          )}
        </>
      )}

      {/* beat 5: swap the model, keep the conversation */}
      {b[5] >= 0 && b[6] < 0 && (
        <>
          <At x={540} y={640 + bob(f, 6, 44)} anim={grow(b[5], 0, 0.3)}>
            <Bee s={190} color={S.sky} mood="work" t={f} />
          </At>
          <Pin x={300} y={900} r={26} anim={{opacity: 1 - brainSwap * 0.8, ...slap(b[5], 8, -2)}}>
            <Pill bg={S.lemon} size={40}>模型 A</Pill>
          </Pin>
          <Pin x={780} y={900} r={26} anim={{opacity: 0.3 + brainSwap * 0.7, ...slap(b[5], 14, 2)}}>
            <Pill bg={S.mint} size={40}>模型 B</Pill>
          </Pin>
          <Arr x1={380} y1={900} x2={700} y2={900} p={ease(b[5], 18, 40)} w={9} color={S.tomato} />
          <Pin x={540} y={1080} r={26} anim={slap(b[5], 30, 0)}>
            <div style={{position: 'relative', width: 720, height: 150}}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{position: 'absolute', left: i * 30, top: i * 18, width: 620, height: 80, background: S.white, border: `5px solid ${S.ink}`, borderRadius: 22, display: 'flex', alignItems: 'center', padding: '0 24px'}}>
                  <Tx size={i === 2 ? 34 : 30} color={i === 2 ? S.ink : S.greyDk}>{['… 前面的对话', '… 已经读过的板', '同一个 conversation'][i]}</Tx>
                </div>
              ))}
            </div>
          </Pin>
          <TagP x={540} y={1230} bg={S.yellow} size={34} anim={slap(b[5], 44, -1)}>
            对话保留，只换模型
          </TagP>
        </>
      )}

      {/* beat 6: three workspace modes */}
      {b[6] >= 0 && b[7] < 0 && (
        <>
          {[
            ['inherit', '继承', S.sky],
            ['share', '共享', S.yellow],
            ['branch', '独立分支', S.mint],
          ].map(([k, v, c], i) => (
            <Pin key={k} x={540} y={640 + i * 190} r={30} anim={slap(b[6], i * 18, i % 2 ? 1.5 : -1.5)}>
              <div style={{width: 760, background: c as string, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', padding: '12px 30px', display: 'flex', alignItems: 'center', gap: 22}}>
                <svg width={80} height={70} viewBox="0 0 80 70">
                  {k === 'branch' ? (
                    <g fill="none" stroke={S.ink} strokeWidth={6} strokeLinecap="round">
                      <path d="M20 8 L20 62 M20 30 Q20 20 44 20 L60 20" />
                      <circle cx="20" cy="8" r="7" fill="#fff" />
                      <circle cx="20" cy="62" r="7" fill="#fff" />
                      <circle cx="60" cy="20" r="7" fill="#fff" />
                    </g>
                  ) : (
                    <g fill={S.white} stroke={S.ink} strokeWidth={6} strokeLinejoin="round">
                      <path d="M6 20 L6 60 L74 60 L74 26 L36 26 L30 14 L6 14 Z" />
                      {k === 'share' && <path d="M24 42 L56 42 M46 34 L56 42 L46 50" fill="none" />}
                    </g>
                  )}
                </svg>
                <Tx size={40} style={{fontFamily: FONT_MONO}}>{k}</Tx>
                <Tx size={38} style={{marginLeft: 'auto'}}>{v}</Tx>
              </div>
            </Pin>
          ))}
          {b[6] >= 50 && (
            <TagP x={540} y={1190} bg={S.tomato} color="#fff" size={32} anim={slap(b[6] - 50, 0, -3)}>
              默认：共用用户的工作区
            </TagP>
          )}
        </>
      )}

      {/* beat 7–8: quota */}
      {b[7] >= 0 && (
        <>
          <At x={540} y={700} anim={grow(b[7], 0, 0.3)}>
            <Bee s={190} color={S.sky} mood={b[8] >= 70 ? 'alert' : 'sleep'} t={f} />
          </At>
          {b[8] < 70 && (
            <Pin x={650} y={620} anim={{opacity: 1}} shadow={false}>
              <Zzz size={54} f={f} />
            </Pin>
          )}
          <Pin x={540} y={880} r={26} anim={slap(b[7], 14, -1)}>
            <div style={{width: 620, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', padding: '10px 22px'}}>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <Tx size={30}>配额</Tx>
                <Tx size={30} color={b[8] >= 70 ? S.green : S.tomato}>{b[8] >= 70 ? '再试一次' : '耗尽'}</Tx>
              </div>
              <div style={{height: 30, borderRadius: 15, border: `5px solid ${S.ink}`, background: S.grey, overflow: 'hidden', marginTop: 4}}>
                <div style={{height: '100%', width: '0%', background: S.green}} />
              </div>
            </div>
          </Pin>
          {b[8] < 0 && (
            <>
              <Pin x={300} y={1010} r={26} anim={slap(b[7], 30, -2)}>
                <Pill bg={S.white} size={32}>↻ 重试</Pill>
              </Pin>
              <Pin x={415} y={985} anim={{...grow(b[7], 44, 0.3), opacity: clamp((b[7] - 44) / 6)}}>
                <Cross s={80} p={clamp((b[7] - 44) / 12)} />
              </Pin>
              <TagP x={730} y={1010} bg={S.yellow} size={34} anim={slap(b[7], 50, 2)}>
                坐着不动
              </TagP>
            </>
          )}
          {b[8] >= 0 && (
            <>
              {[
                ['板上有新帖', S.lemon, 330],
                ['换了模型', S.mint, 600],
                ['用户发消息', S.sky, 820],
              ].map(([t, c, x], i) => (
                <React.Fragment key={t as string}>
                  <Pin x={x as number} y={1060} r={26} anim={slap(b[8], i * 14, i % 2 ? 2 : -2)}>
                    <Pill bg={c as string} size={28}>{t}</Pill>
                  </Pin>
                  <Arr x1={x as number} y1={1020} x2={540} y2={920} p={ease(b[8], 20 + i * 12, 40 + i * 12)} w={6} color={S.tomato} bend={i === 1 ? 0 : i === 0 ? 0.1 : -0.1} />
                </React.Fragment>
              ))}
              <Pin x={540} y={1190} r={26} anim={slap(b[8], 60, 0)}>
                <Pill bg={S.white} size={28}>配额刷新，不会自己醒</Pill>
              </Pin>
            </>
          )}
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ limits
export const Limits: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  // bucket: level wobbles around "full"; posts leave at the bottom, drops fall from the tap
  const level = 0.86 + 0.04 * Math.sin(f / 9);
  const CUP = {x: 540, y: 760, w: 300, h: 300};
  return (
    <Stage>
      <Title y={395} size={68} anim={slap(b[0], 0, -1.5)}>
        限流与上限
      </Title>

      {b[0] >= 0 && b[2] < 0 && (
        <>
          {/* tap */}
          <Pin x={540} y={555} r={20} anim={slap(b[0], 0, 0)}>
            <div style={{width: 80, height: 40, background: S.greyDk, border: `5px solid ${S.ink}`, borderRadius: 14}} />
          </Pin>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{position: 'absolute', left: 534, top: 580 + (((f * 5 + i * 40) % 120)), width: 14, height: 20, borderRadius: 10, background: S.sky, border: `3px solid ${S.ink}`, opacity: b[0] > 10 ? 1 : 0}} />
          ))}
          {/* cup */}
          <Pin x={CUP.x} y={CUP.y} r={30} anim={slap(b[0], 4, 0)}>
            <div style={{width: CUP.w, height: CUP.h, background: S.white, border: `7px solid ${S.ink}`, borderRadius: '24px 24px 60px 60px', position: 'relative', overflow: 'hidden', boxSizing: 'border-box'}}>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${level * 100}%`, background: S.sky}} />
              <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center'}}>
                <Tx size={84} style={{fontFamily: FONT_MONO}}>600</Tx>
              </div>
            </div>
          </Pin>
          <TagP x={800} y={600} bg={S.sky} size={34} anim={slap(b[0], 14, 3)}>
            每秒补 10 个
          </TagP>
          <TagP x={280} y={700} bg={S.yellow} size={34} anim={slap(b[0], 24, -3)}>
            容量 600
          </TagP>
          {/* posts leaving */}
          {[0, 1, 2].map((i) => {
            const t = ((f * 3 + i * 40) % 120) / 120;
            return (
              <Pin key={i} x={540 + (i - 1) * 40 + t * 110} y={960 + t * 70} r={12} anim={{opacity: b[0] > 20 ? 1 - t * 0.7 : 0}}>
                <div style={{width: 74, height: 44, background: S.white, border: `4px solid ${S.ink}`, borderRadius: 12}} />
              </Pin>
            );
          })}
          <TagP x={800} y={1010} bg={S.white} size={30} anim={slap(b[0], 30, 2)}>
            每帖 −1
          </TagP>
          {/* beat 1: one bucket for everybody */}
          {b[1] >= 0 && (
            <>
              {[
                [200, 1160, S.sky],
                [370, 1200, S.mint],
                [540, 1215, S.peach],
                [710, 1200, S.lilac],
                [880, 1160, S.pink],
              ].map(([x, y, c], i) => (
                <React.Fragment key={i}>
                  <At x={x as number} y={(y as number) + bob(f, 5, 40, i * 10)} anim={grow(b[1], i * 6, 0.2)}>
                    <Bee s={100} color={c as string} t={f + i * 7} />
                  </At>
                  <Arr x1={540} y1={960} x2={x as number} y2={(y as number) - 60} p={ease(b[1], 8 + i * 5, 26 + i * 5)} w={5} color={S.greyDk} dash head={false} bend={0.08} />
                </React.Fragment>
              ))}
              <TagP x={540} y={1110} bg={S.tomato} color="#fff" size={34} anim={slap(b[1], 30, -1)}>
                整个进程共用一个桶
              </TagP>
            </>
          )}
        </>
      )}

      {/* beat 2–3: worker cap = 0 = no limit, and it is off */}
      {b[2] >= 0 && (
        <>
          <Pin x={540} y={690} r={50} anim={slap(b[2], 0, -1)}>
            <div style={{width: 560, background: S.white, border: `7px solid ${S.ink}`, borderRadius: 50, boxSizing: 'border-box', padding: '14px 30px', textAlign: 'center'}}>
              <Tx size={36} color={S.greyDk} style={{display: 'block'}}>live worker cap</Tx>
              <Tx size={120} style={{display: 'block', fontFamily: FONT_MONO}}>{b[2] >= 40 ? '0 = ∞' : '0'}</Tx>
            </div>
          </Pin>
          {Array.from({length: 12}, (_, i) => i).map((i) => (
            <At key={i} x={190 + (i % 6) * 140} y={880 + Math.floor(i / 6) * 110 + bob(f, 6, 40, i * 7)} anim={grow(b[2], 30 + i * 3, 0.2)}>
              <Bee s={104} color={[S.sky, S.mint, S.peach, S.lilac, S.pink, S.lemon][i % 6]} t={f + i * 5} />
            </At>
          ))}
          <TagP x={540} y={1130} bg={S.yellow} size={34} anim={slap(b[2], 50, 1)}>
            默认：不限人数
          </TagP>
          {b[3] >= 0 && (
            <>
              <Pin x={300} y={1230} r={44} anim={slap(b[3], 0, -2)}>
                <div style={{width: 190, height: 88, background: S.grey, border: `6px solid ${S.ink}`, borderRadius: 44, boxSizing: 'border-box', position: 'relative'}}>
                  <div style={{position: 'absolute', left: 8, top: 8, width: 62, height: 62, borderRadius: 31, background: S.white, border: `5px solid ${S.ink}`}} />
                </div>
              </Pin>
              <TagP x={680} y={1230} bg={S.white} size={36} anim={slap(b[3], 12, 2)}>
                机制有，默认没开
              </TagP>
            </>
          )}
        </>
      )}
    </Stage>
  );
};
