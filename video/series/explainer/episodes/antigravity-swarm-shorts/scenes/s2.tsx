// startup · board · channels · mentions — how a swarm starts, what the board stores, who sees what, how @ works.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {Arr, At, Bee, Bell, CardP, Check, CodeCard, Cross, K, MT, Note, Pill, Pin, Pow, S, Stage, TagP, Title, Tx, Zzz, bob, ease, grow, peel, slap, FONT_MONO, whoColor} from './kit';

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const typeTo = (f: number, text: string, cps = 16) => text.slice(0, Math.max(0, Math.floor((f / 30) * cps)));
const Illus: React.FC = () => (
  <div style={{background: S.ink, border: '3px solid #fff', borderRadius: 14, padding: '0 12px'}}>
    <Tx size={28} color={S.cream}>示意</Tx>
  </div>
);

// ------------------------------------------------------------------ startup
const WK = [
  {n: 'parser', x: 250, c: S.sky},
  {n: 'api', x: 540, c: S.mint},
  {n: 'docs', x: 830, c: S.peach},
];

export const Startup: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const cmd = '/swarm 重构解析器并补测试';
  return (
    <Stage dark>
      <Title y={395} size={68} anim={slap(b[0], 0, -1.5)}>
        从一行命令开始
      </Title>

      {/* the prompt */}
      <Pin x={540} y={535} r={26} anim={slap(b[0], 4, 0)}>
        <div style={{width: 800, background: '#2B2140', border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', padding: '16px 24px', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: '#F4F1FF', whiteSpace: 'pre'}}>
          <span style={{color: '#FFD60A'}}>› </span>
          {typeTo(Math.max(0, b[0] - 14), cmd, 14)}
          <span style={{opacity: Math.floor(f / 12) % 2 ? 0 : 1, color: '#FFD60A'}}>▌</span>
        </div>
      </Pin>

      {/* beat 1: three spellings */}
      {b[1] >= 0 && b[2] < 0 && (
        <>
          {[
            ['/swarm <task>', '开任务', S.lemon],
            ['/swarm join <id>', '加入', S.sky],
            ['/swarm board', '开看板', S.mint],
          ].map(([c, t, col], i) => (
            <Pin key={c} x={540} y={700 + i * 110} r={32} anim={slap(b[1], 8 + i * 14, i % 2 ? 2 : -2)}>
              <div style={{background: col as string, border: `6px solid ${S.ink}`, borderRadius: 32, padding: '8px 30px', display: 'flex', alignItems: 'center', gap: 24, minWidth: 620, justifyContent: 'space-between'}}>
                <Tx size={34} style={{fontFamily: FONT_MONO}}>{c}</Tx>
                <Tx size={36}>{t}</Tx>
              </div>
            </Pin>
          ))}
        </>
      )}
      {b[2] >= 0 && b[2] < 16 && (
        <>
          {[0, 1, 2].map((i) => (
            <Pin key={i} x={540} y={700 + i * 110} r={32} anim={peel(b[2], 0, i === 1 ? 0 : i === 0 ? -300 : 300, -80, i === 1 ? 6 : -10)}>
              <div style={{background: [S.lemon, S.sky, S.mint][i], border: `6px solid ${S.ink}`, borderRadius: 32, padding: '8px 30px', minWidth: 620, height: 64}} />
            </Pin>
          ))}
        </>
      )}

      {/* beat 2: this conversation becomes the coordinator */}
      {b[2] >= 0 && (
        <>
          <At x={540} y={675 + bob(f, 6, 46)} anim={grow(b[2], 6, 0.2)}>
            <Bee s={190} color={S.lemon} queen={b[2] >= 22} mood="happy" t={f} />
          </At>
          <Pow x={540} y={615} f={b[2] - 22} n={10} r0={90} r1={180} color={S.yellow} seed={9} />
          <TagP x={540} y={778} bg={S.yellow} size={36} sub="coordinator" anim={slap(b[2], 26, -2)}>
            队长
          </TagP>
        </>
      )}

      {/* beat 3: it adds named workers */}
      {b[3] >= 0 && (
        <>
          {WK.map((w, i) => {
            const t = b[3] - 22 - i * 16;
            const k = ease(t, 0, 24);
            return (
              <React.Fragment key={w.n}>
                <Arr x1={540} y1={845} x2={w.x} y2={1040} p={ease(b[3], 8 + i * 8, 30 + i * 8)} w={6} dash head={false} bend={i === 1 ? 0 : i === 0 ? 0.15 : -0.15} />
                {t >= 0 && (
                  <At x={w.x} y={1115 + bob(f, 6, 44, i * 14) - (1 - k) * 60} anim={grow(t, 0, 0.2)}>
                    <Bee s={118} color={w.c} t={f + i * 8} mood={b[6] >= 0 ? 'happy' : 'work'} />
                  </At>
                )}
                {t >= 6 && (
                  <TagP x={w.x} y={1210} bg={S.white} size={26} anim={slap(t - 6, 0, 0)}>
                    {w.n}
                  </TagP>
                )}
              </React.Fragment>
            );
          })}
          {b[4] < 0 && (
            <Pin x={540} y={945} r={22} anim={slap(b[3], 0, 0)}>
              <div style={{background: '#2B2140', border: `5px solid ${S.ink}`, borderRadius: 22, padding: '4px 20px', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: '#F4F1FF', whiteSpace: 'pre'}}>
                <span style={{color: '#FFD60A'}}>swarm</span>
                {'{action:"add", name:"parser", brief:"…"}'}
              </div>
            </Pin>
          )}
        </>
      )}

      {/* beat 4–5: the brief, posted publicly */}
      {b[4] >= 0 && b[6] < 0 && (
        <>
          <Pin x={540} y={940} r={26} anim={slap(b[4], 0, -1)}>
            <div style={{width: 800, background: '#FFF4B8', border: `5px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', padding: '10px 22px 12px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6}}>
                <div style={{background: S.yellow, border: `3px solid ${S.ink}`, borderRadius: 14, padding: '0 12px'}}>
                  <Tx size={24} style={{fontFamily: FONT_MONO}}>brief</Tx>
                </div>
                <MT text="@parser 公开贴在板上，点名它" size={28} />
                <div style={{marginLeft: 'auto'}}>
                  <Illus />
                </div>
              </div>
              {[
                ['负责', 'parser 包的重构', S.mint],
                ['禁区', 'api 和 docs 不要碰', S.pink],
                ['完成', '测试全部通过', S.sky],
              ].map(([k, v, c], i) => (
                <div key={k} style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 6, opacity: clamp((b[5] >= 0 ? b[5] - i * 20 : -1) / 8 + (b[4] >= 0 && b[5] < 0 ? 0.0 : 0)), transform: `translateX(${(1 - clamp((b[5] - i * 20) / 10)) * 16}px)`}}>
                  <div style={{background: c as string, border: `3px solid ${S.ink}`, borderRadius: 12, padding: '0 12px', minWidth: 76, textAlign: 'center'}}>
                    <Tx size={26}>{k}</Tx>
                  </div>
                  <Tx size={30} w={800}>{v}</Tx>
                </div>
              ))}
            </div>
          </Pin>
          <Arr x1={400} y1={1020} x2={265} y2={1070} p={ease(b[4], 14, 30)} w={6} color={S.tomato} bend={0.1} />
        </>
      )}

      {/* beat 6: clean context */}
      {b[6] >= 0 && b[7] < 0 && (
        <>
          {WK.map((w, i) => (
            <Pin key={w.n} x={w.x} y={985} r={16} anim={slap(b[6], 6 + i * 10, i - 1)}>
              <div style={{width: 96, height: 120, background: S.white, border: `5px solid ${S.ink}`, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <svg width={44} height={44} viewBox="0 0 44 44">
                  <path d="M22 4 L26 18 L40 22 L26 26 L22 40 L18 26 L4 22 L18 18 Z" fill={S.yellow} stroke={S.ink} strokeWidth={3} strokeLinejoin="round" />
                </svg>
              </div>
            </Pin>
          ))}
          <TagP x={540} y={890} bg={S.white} size={34} anim={slap(b[6], 30, 1)}>
            全新的空白上下文
          </TagP>
        </>
      )}

      {/* beat 7: models may not start one */}
      {b[7] >= 0 && b[8] < 0 && (
        <>
          <Pin x={540} y={900} r={22} anim={slap(b[7], 0, -1)}>
            <div style={{background: '#2B2140', border: `5px solid ${S.ink}`, borderRadius: 22, padding: '6px 22px', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 27, color: '#F4F1FF', whiteSpace: 'pre'}}>
              <span style={{color: '#FFD60A'}}>disable-model-invocation</span>: true
            </div>
          </Pin>
          <Pin x={280} y={1010} r={30} anim={slap(b[7], 14, -3)}>
            <div style={{position: 'relative', background: S.sky, border: `5px solid ${S.ink}`, borderRadius: 30, padding: '2px 22px'}}>
              <Tx size={34} style={{fontFamily: FONT_MONO}}>agent: /swarm</Tx>
            </div>
          </Pin>
          <Pin x={500} y={955} anim={{...grow(b[7], 30, 0.3), opacity: clamp((b[7] - 30) / 6)}}>
            <Cross s={90} p={clamp((b[7] - 30) / 12)} />
          </Pin>
          <TagP x={760} y={1010} bg={S.mint} size={34} anim={slap(b[7], 24, 2)}>
            只有用户能触发
          </TagP>
        </>
      )}

      {/* beat 8: the changelog fix — quota drains */}
      {b[8] >= 0 && (
        <>
          <TagP x={540} y={870} bg={S.white} size={34} sub="后来不再给 agent 提供这个 skill" anim={slap(b[8], 0, -1)}>
            agent 自己开 swarm
          </TagP>
          <Pin x={540} y={985} r={30} anim={slap(b[8], 10, 1)}>
            <div style={{width: 700, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', padding: '12px 22px'}}>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <Tx size={30}>配额</Tx>
                <Tx size={30} color={S.tomato}>白白烧掉</Tx>
              </div>
              <div style={{height: 34, borderRadius: 17, border: `5px solid ${S.ink}`, background: S.grey, overflow: 'hidden', marginTop: 6}}>
                <div style={{height: '100%', width: `${(1 - ease(b[8], 20, 110)) * 100}%`, background: S.green}} />
              </div>
            </div>
          </Pin>
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ board
const POSTS = [
  ['coordinator', '@parser 开工，任务书见 #1'],
  ['parser', '@coordinator 我开始了'],
  ['api', '接口先定下来，别改'],
  ['parser', '@verifier 请跑一遍测试'],
  ['verifier', '@parser 有 2 处失败'],
];
export const Board: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const jl = [
    <>
      <K c="#8DEFC3">{'{"seq":1,'}</K>
      <K c="#8FD3FF">"agent"</K>:"coordinator",…{'}'}
    </>,
    <>
      <K c="#8DEFC3">{'{"seq":2,'}</K>
      <K c="#8FD3FF">"agent"</K>:"parser",…{'}'}
    </>,
    <>
      <K c="#8DEFC3">{'{"seq":3,'}</K>
      <K c="#8FD3FF">"agent"</K>:"api",…{'}'}
    </>,
    <>
      <K c="#8DEFC3">{'{"seq":4,'}</K>
      <K c="#8FD3FF">"agent"</K>:"parser",…{'}'}
    </>,
  ];
  return (
    <Stage>
      <Title y={395} size={68} anim={slap(b[0], 0, -1.5)}>
        消息板里存了什么
      </Title>

      {/* phase A: the numbered stack */}
      {b[0] >= 0 && b[2] < 16 && (
        <>
          {POSTS.map(([w, t], i) => (
            <Pin key={i} x={b[2] >= 0 ? 450 : 460} y={560 + i * 125} r={26} anim={b[2] >= 0 ? peel(b[2], 0, -260, 30, -12) : slap(b[0], i * 16, i % 2 ? 1 : -1, 1.4)}>
              <Note seq={i + 1} who={w} w={630} size={28} text={t} hi={b[1] >= 0 && (i === 1 || i === 3)} />
            </Pin>
          ))}
          <Arr x1={102} y1={520} x2={102} y2={1130} p={ease(b[0], 6, 80)} w={8} color={S.tomato} />
          <Pin x={180} y={1190} r={20} anim={grow(b[0], 60, 0.3)}>
            <Pill bg={S.white} size={26}>只增不减</Pill>
          </Pin>
        </>
      )}
      {b[1] >= 0 && b[2] < 16 && (
        <>
          <Pin x={845} y={685} r={22} anim={{...slap(b[1], 0, 2), opacity: b[2] >= 0 ? 1 - ease(b[2], 0, 10) : 1}}>
            <Pill bg={S.sky} mono size={26}>读到 #2</Pill>
          </Pin>
          <Pin x={845} y={935} r={22} anim={{...slap(b[1], 18, -2), opacity: b[2] >= 0 ? 1 - ease(b[2], 0, 10) : 1}}>
            <Pill bg={S.mint} mono size={26}>等到 #4</Pill>
          </Pin>
          <Pin x={845} y={1185} r={22} anim={{...slap(b[1], 36, 2), opacity: b[2] >= 0 ? 1 - ease(b[2], 0, 10) : 1}}>
            <Pill bg={S.yellow} mono size={26}>head = 5</Pill>
          </Pin>
        </>
      )}

      {/* phase B: dissect one message */}
      {b[2] >= 0 && b[4] < 16 && (
        <>
          <Pin x={540} y={720} r={26} anim={b[4] >= 0 ? peel(b[4], 0, 0, -300, 6) : slap(b[2], 10, -1, 1.3)}>
            <Note seq={4} who="parser" ch="main" time="12:03:41" w={780} size={34} text="@verifier 请跑一遍测试" />
          </Pin>
          {[
            ['作者 agent', 300, 570, S.sky, 285, 652],
            ['频道 channel', 790, 570, S.lilac, 880, 652],
            ['正文 text', 300, 880, S.mint, 360, 775],
            ['时间 time', 760, 880, S.peach, 735, 790],
          ].map(([t, x, y, c, ax, ay], i) => (
            <React.Fragment key={t as string}>
              <Pin x={x as number} y={y as number} r={22} anim={b[4] >= 0 ? peel(b[4], 0, 0, -300, 6) : slap(b[2], 30 + i * 12, i % 2 ? 2 : -2)}>
                <Pill bg={c as string} size={30}>{t}</Pill>
              </Pin>
              {b[4] < 0 && <Arr x1={x as number} y1={(y as number) + ((y as number) < 700 ? 38 : -38)} x2={ax as number} y2={ay as number} p={ease(b[2], 40 + i * 12, 58 + i * 12)} w={6} color={S.tomato} bend={0.05} />}
            </React.Fragment>
          ))}
        </>
      )}
      {b[2] >= 0 && b[4] < 0 && (
        <Pin x={885} y={805} r={12} anim={{opacity: 1}}>
          <Illus />
        </Pin>
      )}
      {b[3] >= 0 && b[4] < 16 && (
        <>
          <Pin x={540} y={1010} r={26} anim={b[4] >= 0 ? peel(b[4], 0, 0, 300, 6) : slap(b[3], 0, 1)}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <div style={{width: 270, background: S.white, border: `5px dashed ${S.greyDk}`, borderRadius: 22, padding: '6px 12px', opacity: 0.55}}>
                <Tx size={22} style={{fontFamily: FONT_MONO}}>request_id: 7f3a</Tx>
                <Tx size={24} color={S.greyDk} w={800} style={{display: 'block'}}>同一请求重试</Tx>
              </div>
              <Tx size={50}>→</Tx>
              <div style={{width: 270, background: S.white, border: `5px solid ${S.ink}`, borderRadius: 22, padding: '6px 12px'}}>
                <Tx size={22} style={{fontFamily: FONT_MONO}}>request_id: 7f3a</Tx>
                <Tx size={24} w={800} style={{display: 'block'}}>只落一条 #4</Tx>
              </div>
            </div>
          </Pin>
          <TagP x={540} y={1120} bg={S.yellow} size={32} anim={slap(b[3], 14, -1)}>
            同一请求，只落一条
          </TagP>
        </>
      )}

      {/* phase C: two special kinds */}
      {b[4] >= 0 && b[6] < 16 && (
        <>
          <Pin x={540} y={620} r={26} anim={b[6] >= 0 ? peel(b[6], 0, 0, -300, 6) : slap(b[4], 0, -1)}>
            <Note kind="brief" who="coordinator" w={780} size={30} text="@parser 你负责解析器，禁区是 api/" />
          </Pin>
          <Pin x={540} y={790} r={26} anim={b[6] >= 0 ? peel(b[6], 0, 0, -300, -6) : slap(b[4], 18, 1)}>
            <Note kind="control" who="system" w={780} size={30} text="[channel] coordinator created #db" />
          </Pin>
          {b[5] >= 0 && (
            <>
              <At x={260} y={1020 + bob(f, 6, 44)} anim={b[6] >= 0 ? {opacity: 0} : grow(b[5], 0, 0.2)}>
                <Bee s={130} color={S.sky} t={f} mood="alert" />
              </At>
              <Pin x={620} y={1010} r={22} anim={b[6] >= 0 ? {opacity: 0} : slap(b[5], 10, -2)}>
                <div style={{background: S.white, border: `5px solid ${S.ink}`, borderRadius: 22, padding: '4px 18px'}}>
                  <Tx size={28} style={{fontFamily: FONT_MONO}}>kind: "brief"</Tx>
                </div>
              </Pin>
              <Arr x1={400} y1={1010} x2={470} y2={1010} p={ease(b[5], 10, 22)} w={7} />
              {b[6] < 0 && (
                <>
                  <Pin x={800} y={1010} anim={{...grow(b[5], 30, 0.3), opacity: clamp((b[5] - 30) / 6)}}>
                    <Cross s={110} p={clamp((b[5] - 30) / 12)} />
                  </Pin>
                  <TagP x={540} y={1150} bg={S.tomato} color="#fff" size={34} anim={slap(b[5], 36, 1)}>
                    只能由添加成员和频道操作生成
                  </TagP>
                </>
              )}
            </>
          )}
        </>
      )}

      {/* phase D: on disk */}
      {b[6] >= 0 && (
        <>
          <Pin x={540} y={760} r={26} anim={slap(b[6], 0, -1)}>
            <CodeCard w={830} size={26} title="board.jsonl" lines={jl} shown={(b[6] - 10) / 14} />
          </Pin>
          <TagP x={540} y={1010} bg={S.yellow} size={40} anim={slap(b[6], 24, 1)}>
            一行一条消息
          </TagP>
          <Pin x={540} y={1150} r={22} anim={slap(b[6], 36, -1)}>
            <Pill bg={S.white} size={28}>只追加的日志</Pill>
          </Pin>
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ channels
const CH = [
  {n: '#main', y: 600, c: S.lemon},
  {n: '#db', y: 740, c: S.sky},
  {n: '#ui', y: 880, c: S.pink},
];
const BEES = [
  {n: 'coordinator', x: 200, c: S.lemon, queen: true, subs: [1, 1, 1]},
  {n: 'parser', x: 410, c: S.sky, queen: false, subs: [1, 1, 0]},
  {n: 'api', x: 620, c: S.mint, queen: false, subs: [1, 0, 0]},
  {n: 'docs', x: 830, c: S.peach, queen: false, subs: [1, 0, 0]},
];
export const Channels: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const split = ease(b[1], 0, 22);
  const lanes = b[5] < 0;
  return (
    <Stage dark>
      <Title y={395} size={68} anim={slap(b[0], 0, -1.5)}>
        频道与可见性
      </Title>

      {b[1] >= 0 && (
        <Pin x={885} y={395} r={12} anim={{opacity: 1}}>
          <Illus />
        </Pin>
      )}
      {/* beat 0: one whole board */}
      {b[0] >= 0 && b[1] < 0 && (
        <Pin x={540} y={720} r={34} anim={slap(b[0], 6, -1)}>
          <div style={{width: 780, height: 220, background: S.lemon, border: `6px solid ${S.ink}`, borderRadius: 34, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
            <Tx size={50}>一整块消息板</Tx>
            <div style={{display: 'flex', gap: 14}}>
              {[0, 1, 2, 3, 4].map((k) => (
                <div key={k} style={{width: 90, height: 50, borderRadius: 14, background: S.white, border: `5px solid ${S.ink}`, opacity: clamp((b[0] - 14 - k * 6) / 8)}} />
              ))}
            </div>
          </div>
        </Pin>
      )}

      {/* beat 1+: split into lanes */}
      {b[1] >= 0 && lanes && (
        <>
          {CH.map((c, i) => (
            <Pin key={c.n} x={540} y={700 + (c.y - 700) * split} r={30} anim={{opacity: 1}}>
              <div style={{width: 800, height: 112, background: c.c, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 22px', gap: 18, opacity: i === 0 ? 1 : clamp(split * 3 - 0.3)}}>
                <Tx size={36} style={{fontFamily: FONT_MONO}}>{c.n}</Tx>
                {[0, 1, 2].map((k) => (
                  <div key={k} style={{width: 70, height: 40, borderRadius: 12, background: S.white, border: `4px solid ${S.ink}`, opacity: b[1] > 12 + k * 6 + i * 4 ? 1 : 0}} />
                ))}
                {i === 0 && (
                  <div style={{marginLeft: 'auto'}}>
                    <Tx size={26} w={800}>人人都在</Tx>
                  </div>
                )}
                {i > 0 && (
                  <div style={{marginLeft: 'auto'}}>
                    <Tx size={26} w={800}>话题频道</Tx>
                  </div>
                )}
              </div>
            </Pin>
          ))}
        </>
      )}
      {b[2] >= 0 && lanes && (
        <>
          <Pin x={650} y={600} r={22} anim={slap(b[2], 4, 2)}>
            <Pill bg={S.white} size={30}>退订</Pill>
          </Pin>
          <Pin x={750} y={600} anim={{...grow(b[2], 18, 0.3), opacity: clamp((b[2] - 18) / 6)}}>
            <Cross s={76} p={clamp((b[2] - 18) / 12)} />
          </Pin>
        </>
      )}

      {/* bees with their channel badges */}
      {b[3] >= 0 && lanes && (
        <>
          {BEES.map((w, i) => {
            const showAll = b[4] >= 0;
            const lit = (k: number) => (k === 0 ? 1 : k === 1 ? (w.queen ? (showAll ? 1 : 0) : w.n === 'parser' && !showAll ? 1 : 0) : w.queen && showAll ? 1 : 0);
            return (
              <React.Fragment key={w.n}>
                <At x={w.x} y={1130 + bob(f, 6, 44, i * 12)} anim={grow(b[3], i * 6, 0.2)}>
                  <Bee s={112} color={w.c} queen={w.queen} t={f + i * 7} mood="work" />
                </At>
                <TagP x={w.x} y={1225} bg={S.white} size={26} anim={grow(b[3], 8 + i * 6, 0.3)}>
                  {w.n}
                </TagP>
                <Pin x={w.x} y={1030} anim={{...grow(b[3], 14 + i * 6, 0.3)}} r={20}>
                  <div style={{display: 'flex', gap: 6, padding: '3px 8px', background: S.white, border: `4px solid ${S.ink}`, borderRadius: 20}}>
                    {['main', 'db', 'ui'].map((c, k) => (
                      <div key={c} style={{background: lit(k) ? CH[k].c : S.grey, opacity: lit(k) ? 1 : 0.45, border: `3px solid ${S.ink}`, borderRadius: 10, padding: '0 6px'}}>
                        <Tx size={24} style={{fontFamily: FONT_MONO}}>{c}</Tx>
                      </div>
                    ))}
                  </div>
                </Pin>
              </React.Fragment>
            );
          })}
        </>
      )}

      {/* beat 5–6: four ways to see a message */}
      {b[5] >= 0 && b[7] < 0 && (
        <>
          <Pin x={540} y={560} r={26} anim={slap(b[5], 0, -1)}>
            <Note kind="post" who="coordinator" ch="db" w={800} size={30} text="只发给数据库组的一条帖子" />
          </Pin>
          <Pin x={540} y={900} r={30} anim={slap(b[5], 14, 1)}>
            <div style={{width: 800, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', padding: '14px 24px 18px'}}>
              <Tx size={36} style={{display: 'block', marginBottom: 6}}>对你可见 = 满足任一条</Tx>
              {['在主频道', '你自己发的', '你订阅了它的频道', '点名了你'].map((t, i) => {
                const t0 = b[6] - 6 - i * 26;
                return (
                  <div key={t} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 8}}>
                    <div style={{width: 46, height: 46, borderRadius: 14, border: `5px solid ${S.ink}`, background: t0 >= 0 ? S.green : S.cream, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                      {t0 >= 0 && <Check s={38} p={clamp(t0 / 10)} bg="transparent" c="#fff" />}
                    </div>
                    <Tx size={34} w={800}>{t}</Tx>
                    {i < 3 && <Tx size={26} color={S.greyDk} style={{marginLeft: 'auto'}}>或</Tx>}
                  </div>
                );
              })}
            </div>
          </Pin>
        </>
      )}

      {/* beat 7: subscriptions only count from now on */}
      {b[7] >= 0 && (
        <>
          <Pin x={540} y={650} r={30} anim={slap(b[7], 0, -1)}>
            <div style={{width: 820, height: 150, background: S.sky, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 16, padding: '0 24px'}}>
              <Tx size={34} style={{fontFamily: FONT_MONO}}>#db</Tx>
              {[0, 1, 2, 3, 4].map((k) => (
                <div key={k} style={{width: 100, height: 60, borderRadius: 12, background: S.white, border: `4px solid ${S.ink}`, opacity: k < 2 ? 0.35 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Tx size={24} style={{fontFamily: FONT_MONO}}>#{k + 1}</Tx>
                </div>
              ))}
            </div>
          </Pin>
          <Pin x={462} y={650} anim={{opacity: clamp((b[7] - 14) / 8), transform: `scaleY(${clamp((b[7] - 14) / 10)})`}} shadow={false}>
            <div style={{width: 8, height: 190, background: S.tomato, borderRadius: 4}} />
          </Pin>
          <TagP x={462} y={790} bg={S.tomato} color="#fff" size={28} anim={slap(b[7], 20, -2)}>
            此刻订阅
          </TagP>
          <TagP x={310} y={520} bg={S.grey} size={26} anim={slap(b[7], 28, 2)}>
            订阅前：看不到
          </TagP>
          <TagP x={700} y={520} bg={S.green} color="#fff" size={26} anim={slap(b[7], 34, -2)}>
            订阅后：看得到
          </TagP>
          <At x={540} y={1000 + bob(f, 6, 44)} anim={grow(b[7], 40, 0.2)}>
            <Bee s={150} color={S.sky} t={f} mood="alert" />
          </At>
          <TagP x={540} y={1130} bg={S.white} size={28} anim={slap(b[7], 46, 0)}>
            parser
          </TagP>
          <TagP x={540} y={1220} bg={S.yellow} size={34} anim={slap(b[7], 54, -1)}>
            历史不会补给你
          </TagP>
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ mentions
const FIX = [
  {n: 'fix-1', x: 195, c: S.sky},
  {n: 'fix-2', x: 400, c: S.mint},
  {n: 'fix-3', x: 605, c: S.peach},
  {n: 'fix-4', x: 810, c: S.lilac},
];
export const Mentions: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  // which bees are alerted at the moment
  const alert = (i: number) => {
    if (b[4] >= 0) return false;
    if (b[3] >= 0) return false;
    if (b[2] >= 0) return b[2] > 20 && (b[2] < 90 ? true : i < 2);
    if (b[1] >= 0) return b[1] > 30;
    return false;
  };
  const note = b[3] >= 0 ? null : b[2] >= 0 ? ('@all 手头的先放一放') : b[1] >= 0 ? '@fix 先跑一遍测试' : '@Parser 开始吧';
  const nf = b[3] >= 0 ? -1 : b[2] >= 0 ? b[2] : b[1] >= 0 ? b[1] : b[0];
  return (
    <Stage>
      <Title y={395} size={68} anim={slap(b[0], 0, -1.5)}>
        用 @ 点名
      </Title>
      {note && (
        <Pin x={540} y={560} r={26} anim={slap(nf, 0, -1)}>
          <Note seq={b[2] >= 0 ? 7 : b[1] >= 0 ? 6 : 5} who="coordinator" w={780} size={34} text={note} mark={b[2] >= 0 ? S.yellow : S.sky} />
        </Pin>
      )}

      {/* beat 0: single worker, case-insensitive */}
      {b[0] >= 0 && b[1] < 0 && (
        <>
          <At x={540} y={900 + bob(f, 7, 44)} anim={grow(b[0], 10, 0.2)}>
            <Bee s={200} color={S.sky} t={f} mood={b[0] > 30 ? 'alert' : 'sleep'} />
          </At>
          {b[0] <= 30 && (
            <Pin x={650} y={800} anim={{opacity: 1}} shadow={false}>
              <Zzz size={54} f={b[0]} />
            </Pin>
          )}
          <Arr x1={540} y1={620} x2={540} y2={790} p={ease(b[0], 22, 40)} w={8} color={S.tomato} />
          <Pin x={760} y={1080} anim={slap(b[0], 40, 2)} r={26}>
            <Pill bg={S.yellow} size={30}>@Parser = @parser</Pill>
          </Pin>
          <Pin x={380} y={1100} anim={{...grow(b[0], 30, 0.3), transform: `rotate(${bob(b[0], 12, 8)}deg)`}}>
            <Bell s={110} f={b[0] - 28} />
          </Pin>
          <TagP x={540} y={1130} bg={S.white} size={30} anim={slap(b[0], 12, 0)}>
            parser
          </TagP>
        </>
      )}

      {/* beat 1–2: groups */}
      {b[1] >= 0 && b[3] < 0 && (
        <>
          {FIX.map((w, i) => (
            <React.Fragment key={w.n}>
              <At x={w.x} y={1000 + bob(f, 7, 44, i * 12)} anim={grow(b[1], i * 8, 0.2)}>
                <Bee s={120} color={w.c} t={f + i * 7} mood={alert(i) ? 'alert' : 'sleep'} />
              </At>
              <TagP x={w.x} y={1100} bg={S.white} size={26} anim={grow(b[1], 6 + i * 8, 0.3)}>
                {w.n}
              </TagP>
              {!alert(i) && (
                <Pin x={w.x + 40} y={920} anim={{opacity: 1}} shadow={false}>
                  <Zzz size={34} f={f + i * 20} />
                </Pin>
              )}
              {alert(i) && (
                <Pin x={w.x + 50} y={925} anim={{opacity: 1}} shadow={false}>
                  <Bell s={62} f={(b[2] >= 0 ? b[2] - 20 : b[1] - 30) % 60} />
                </Pin>
              )}
              {b[1] > 20 && b[2] < 0 && <Arr x1={540} y1={620} x2={w.x} y2={900} p={ease(b[1], 22 + i * 4, 40 + i * 4)} w={5} color={S.tomato} bend={i < 2 ? 0.12 : -0.12} head />}
            </React.Fragment>
          ))}
              {b[2] >= 0 && (
            <>
              <Pin x={540} y={760} r={26} anim={slap(b[2], 40, 1)}>
                <Note who="coordinator" w={780} size={30} text="@#db 只点 #db 频道里的人" ch="db" />
              </Pin>
              <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: clamp((b[2] - 60) / 10)}}>
                <rect x={110} y={900} width={400} height={180} rx={60} fill="none" stroke={S.tomato} strokeWidth={7} strokeDasharray="14 10" />
              </svg>
            </>
          )}
        </>
      )}

      {/* beat 3: backticks don't count */}
      {b[3] >= 0 && b[4] < 0 && (
        <>
          <Pin x={540} y={760} r={26} anim={slap(b[3], 0, -1)}>
            <div style={{background: '#2B2140', border: `6px solid ${S.ink}`, borderRadius: 26, padding: '12px 26px', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: '#F4F1FF', whiteSpace: 'pre'}}>
              {'试试这段：'}
              <span style={{background: '#4B3F78', borderRadius: 8, padding: '0 8px', color: '#FFD60A'}}>`@parser`</span>
            </div>
          </Pin>
          {FIX.map((w, i) => (
            <React.Fragment key={w.n}>
              <At x={w.x} y={1000 + bob(f, 7, 44, i * 12)} anim={grow(b[3], 0, 1)}>
                <Bee s={120} color={w.c} t={f} mood="sleep" />
              </At>
              <Pin x={w.x + 40} y={920} anim={{opacity: 1}} shadow={false}>
                <Zzz size={34} f={f + i * 20} />
              </Pin>
            </React.Fragment>
          ))}
          <TagP x={540} y={890} bg={S.grey} size={36} anim={slap(b[3], 20, 2)}>
            不算点名，没人醒
          </TagP>
        </>
      )}

      {/* beat 4–5: hard validation */}
      {b[4] >= 0 && (
        <>
          <Pin x={540} y={580} r={26} anim={slap(b[4], 0, -1)}>
            <Note who="coordinator" w={780} size={34} text="@ghost 你在吗？" mark={S.tomato} hi />
          </Pin>
          {[
            ['unknown member', '没有这个人', 740],
            ['killed member', '已被移除', 850],
            ['inactive member', '', 960],
          ].map(([e, c, y], i) => (
            <Pin key={e as string} x={540} y={y as number} r={28} anim={slap(b[4], 18 + i * 18, i % 2 ? 2 : -2)}>
              <div style={{minWidth: 640, background: S.tomato, border: `6px solid ${S.ink}`, borderRadius: 28, padding: '6px 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20}}>
                <Tx size={34} color="#fff" style={{fontFamily: FONT_MONO}}>{e}</Tx>
                <Tx size={32} color="#fff" w={800}>{c}</Tx>
              </div>
            </Pin>
          ))}
          {b[5] >= 0 && (
            <>
              <At x={300} y={1180 + bob(f, 6, 40)} anim={grow(b[5], 0, 0.2)}>
                <Bee s={130} color={S.lemon} queen t={f} mood="alert" />
              </At>
              <Pin x={560} y={1130} r={28} anim={slap(b[5], 10, -1)}>
                <div style={{background: S.white, border: `5px solid ${S.ink}`, borderRadius: 28, padding: '4px 22px', opacity: 1 - ease(b[5], 60, 110) * 0.7}}>
                  <Tx size={34}>喂？……</Tx>
                </div>
              </Pin>
              <TagP x={760} y={1240} bg={S.yellow} size={32} anim={slap(b[5], 30, 2)}>
                点名没人应：发帖就报错
              </TagP>
            </>
          )}
        </>
      )}
    </Stage>
  );
};
