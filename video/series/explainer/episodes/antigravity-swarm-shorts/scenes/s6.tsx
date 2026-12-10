// tools · story — the four tools in detail, and one whole run told on the board.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {Arr, At, Bee, Bell, CardP, CodeCard, Cross, K, Note, Pill, Pin, S, Stage, TagP, Title, Tx, Zzz, bob, ease, grow, peel, slap, FONT_MONO} from './kit';

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const Illus: React.FC = () => (
  <div style={{background: S.ink, border: '3px solid #fff', borderRadius: 14, padding: '0 12px'}}>
    <Tx size={28} color={S.cream}>示意</Tx>
  </div>
);

// ------------------------------------------------------------------ tools
const TABS = [
  {n: 'swarm', zh: '管成员', c: S.sky, i: 0},
  {n: 'post_message', zh: '发帖', c: S.mint, i: 1},
  {n: 'read_board', zh: '读板', c: S.peach, i: 2},
  {n: 'swarm_wait', zh: '等待', c: S.lilac, i: 3},
];
const ACTIONS = [
  ['add', '加人'],
  ['kill', '移除'],
  ['status', '查状态'],
  ['title', '改标题'],
  ['model', '换模型'],
  ['models', '看模型'],
  ['channel', '管频道'],
  ['join', '加入'],
];
const active = (b: number[]) => (b[7] >= 0 ? 3 : b[4] >= 0 ? 2 : b[3] >= 0 ? 1 : b[1] >= 0 ? 0 : -1);

export const Tools: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const act = active(b);
  const code = (w: number, lines: React.ReactNode[], shown: number) => <CodeCard w={w} size={28} lines={lines} shown={shown} />;
  return (
    <Stage>
      <Title y={395} size={66} anim={slap(b[0], 0, -1.5)}>
        四个工具
      </Title>

      {/* the tab row stays on screen: which tool is on stage */}
      {b[1] >= 0 && (
        <>
          {TABS.map((t, i) => (
            <Pin key={t.n} x={[205, 420, 650, 870][i]} y={520} r={24} anim={{opacity: 1, transform: `scale(${act === i ? 1.12 : 0.92})`}}>
              <div style={{background: act === i ? t.c : S.grey, border: `5px solid ${S.ink}`, borderRadius: 24, padding: '2px 14px', opacity: act === i ? 1 : 0.6}}>
                <Tx size={act === i ? 24 : 22} style={{fontFamily: FONT_MONO}}>{t.n}</Tx>
              </div>
            </Pin>
          ))}
        </>
      )}

      {b[2] >= 0 && (
        <Pin x={880} y={395} r={12} anim={{opacity: 1}}>
          <Illus />
        </Pin>
      )}
      {/* beat 0: the four cards */}
      {b[0] >= 0 && b[1] < 0 && (
        <>
          {TABS.map((t, i) => (
            <Pin key={t.n} x={[300, 750, 300, 750][i]} y={[660, 660, 880, 880][i]} r={30} anim={slap(b[0], 6 + i * 12, i % 2 ? 2 : -2)}>
              <div style={{width: 400, height: 170, background: t.c, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', padding: '12px 22px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 6}}>
                <Tx size={36} style={{fontFamily: FONT_MONO}}>{t.n}</Tx>
                <Tx size={44}>{t.zh}</Tx>
              </div>
            </Pin>
          ))}
          <TagP x={540} y={1080} bg={S.white} size={34} anim={slap(b[0], 60, 0)}>
            协作接口就这四个
          </TagP>
        </>
      )}

      {/* beat 1: swarm's eight actions */}
      {b[1] >= 0 && b[3] < 0 && (
        <>
          {b[2] < 0 &&
            ACTIONS.map(([n, zh], i) => (
              <Pin key={n} x={[300, 750][i % 2]} y={640 + Math.floor(i / 2) * 120} r={28} anim={slap(b[1], 6 + i * 7, i % 2 ? 1.5 : -1.5)}>
                <div style={{width: 400, background: S.sky, border: `6px solid ${S.ink}`, borderRadius: 28, boxSizing: 'border-box', padding: '8px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                  <Tx size={34} style={{fontFamily: FONT_MONO}}>{n}</Tx>
                  <Tx size={36}>{zh}</Tx>
                </div>
              </Pin>
            ))}
          <Pin x={540} y={650} r={26} anim={b[2] >= 0 ? slap(b[2], 0, -1) : {opacity: 0}}>
            {code(840, [<><K c="#FFD60A">swarm</K>{'{action:"add", name:"fix", n:4, brief:"…"}'}</>], b[2] / 10)}
          </Pin>
          {b[2] >= 0 && (
            <>
              {[S.sky, S.mint, S.peach, S.lilac].map((c, i) => (
                <React.Fragment key={i}>
                  <Arr x1={540} y1={710} x2={190 + i * 233} y2={850} p={ease(b[2], 16 + i * 7, 34 + i * 7)} w={5} color={S.greyDk} dash head={false} bend={(i - 1.5) * 0.05} />
                  <At x={190 + i * 233} y={925 + bob(f, 6, 44, i * 9)} anim={grow(b[2], 22 + i * 8, 0.2)}>
                    <Bee s={118} color={c} t={f + i * 6} />
                  </At>
                  <TagP x={190 + i * 233} y={1020} bg={S.white} size={26} anim={grow(b[2], 30 + i * 8, 0.3)}>
                    {`fix-${i + 1}`}
                  </TagP>
                </React.Fragment>
              ))}
              <TagP x={540} y={1150} bg={S.yellow} size={36} sub="n = 4" anim={slap(b[2], 50, -1)}>
                一次加一组
              </TagP>
            </>
          )}
        </>
      )}

      {/* beat 3: post_message */}
      {b[3] >= 0 && b[4] < 0 && (
        <>
          <Pin x={540} y={650} r={26} anim={slap(b[3], 0, -1)}>
            {code(840, [<><K c="#FFD60A">post_message</K>{'{text:"@verifier 请测试"}'}</>], b[3] / 10)}
          </Pin>
          <Arr x1={540} y1={720} x2={540} y2={860} p={ease(b[3], 20, 40)} w={8} color={S.tomato} />
          <Pin x={540} y={960} r={30} anim={slap(b[3], 30, 1)}>
            <div style={{width: 800, background: S.lemon, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', padding: '12px 22px'}}>
              <Tx size={32} style={{fontFamily: FONT_MONO, display: 'block', marginBottom: 6}}>#main</Tx>
              <Note seq={13} who="parser" w={750} size={28} text="@verifier 请测试" />
            </div>
          </Pin>
          <TagP x={540} y={1150} bg={S.white} size={34} sub="没写 channel" anim={slap(b[3], 50, -1)}>
            发在自己的默认频道
          </TagP>
        </>
      )}

      {/* beat 4–5: read_board */}
      {b[4] >= 0 && b[6] < 0 && (
        <>
          <Pin x={540} y={640} r={26} anim={b[5] >= 0 ? {opacity: 0.35} : slap(b[4], 0, -1)}>
            {code(840, [<><K c="#FFD60A">read_board</K>{'{since:12, limit:20}'}</>], b[4] / 10)}
          </Pin>
          {b[5] >= 0 && (
            <Pin x={540} y={720} r={26} anim={slap(b[5], 0, 1)}>
              {code(840, [<><K c="#FFD60A">read_board</K>{'{seqs:[13, 19]}'}</>, <><K c="#FFD60A">read_board</K>{'{channel:"db"}'}</>], (b[5] - 6) / 10)}
            </Pin>
          )}
          {/* the rows of numbered squares */}
          {Array.from({length: 24}, (_, i) => {
            const n = i + 11;
            const inRange = n >= 13 && n <= 32;
            const picked = b[5] >= 0 && (n === 13 || n === 19);
            const dbHit = b[5] >= 40 && n % 3 === 0;
            const lit = b[5] < 0 ? inRange && b[4] > 14 + i * 2 : picked || dbHit;
            return (
              <Pin key={i} x={150 + (i % 8) * 110} y={(b[5] >= 0 ? 890 : 830) + Math.floor(i / 8) * 92 - (picked ? 18 : 0)} r={14} anim={{...grow(b[4], 8 + i * 1.5, 0.3), opacity: lit ? 1 : 0.28}}>
                <div style={{width: 84, height: 66, background: lit ? (dbHit && !picked ? S.sky : S.yellow) : S.white, border: `5px solid ${S.ink}`, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Tx size={26} style={{fontFamily: FONT_MONO}}>#{n}</Tx>
                </div>
              </Pin>
            );
          })}
          <TagP x={540} y={b[5] >= 0 ? 1180 : 1140} bg={S.white} size={32} anim={slap(b[4], 40, -1)}>
            {b[5] >= 0 ? '精确取帖' : '默认一次读 20 条'}
          </TagP>
          <Pin x={540} y={b[5] >= 0 ? 1250 : 1210} r={22} anim={slap(b[4], 50, 1)}>
            <Pill bg={S.cream} size={26}>{b[5] >= 0 ? '按序号，或按频道' : '从 #12 之后最旧的读起'}</Pill>
          </Pin>
        </>
      )}

      {/* beat 6: the status table */}
      {b[6] >= 0 && b[7] < 0 && (
        <>
          <Pin x={540} y={640} r={26} anim={slap(b[6], 0, -1)}>
            {code(840, [<><K c="#FFD60A">read_board</K>{'{status:true}'}</>], b[6] / 10)}
          </Pin>
          <Pin x={540} y={900} r={30} anim={slap(b[6], 14, 1)}>
            <div style={{width: 840, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', padding: '12px 18px 16px'}}>
              <div style={{display: 'flex', gap: 8, padding: '0 8px 8px', borderBottom: `4px solid ${S.ink}`}}>
                {['成员', '状态', '睡在', '最后一帖'].map((h, i) => (
                  <Tx key={h} size={26} w={800} style={{width: [230, 190, 150, 190][i]}}>{h}</Tx>
                ))}
                <Illus />
              </div>
              {[
                ['coordinator', '在等', '#9', '#8', S.lemon],
                ['parser', '在跑', '—', '#7', S.sky],
                ['api', '在等', '#5', '#5', S.mint],
                ['verifier', '在等', '#7', '#8', S.lilac],
              ].map(([n, st, pk, lp, c], i) => (
                <div key={n} style={{display: 'flex', gap: 8, padding: '8px 8px', alignItems: 'center', opacity: clamp((b[6] - 20 - i * 8) / 8)}}>
                  <div style={{width: 230, display: 'flex', alignItems: 'center', gap: 8}}>
                    <div style={{width: 22, height: 22, borderRadius: 11, background: c as string, border: `4px solid ${S.ink}`}} />
                    <Tx size={26} style={{fontFamily: FONT_MONO}}>{n}</Tx>
                  </div>
                  <Pill bg={st === '在跑' ? S.green : S.grey} color={st === '在跑' ? '#fff' : S.ink} size={24} style={{width: 150, textAlign: 'center', marginRight: 40}}>{st}</Pill>
                  <Tx size={26} style={{width: 150, fontFamily: FONT_MONO}}>{pk}</Tx>
                  <Tx size={26} style={{width: 150, fontFamily: FONT_MONO}}>{lp}</Tx>
                </div>
              ))}
            </div>
          </Pin>
          <TagP x={540} y={1150} bg={S.white} size={32} anim={slap(b[6], 56, -1)}>
            谁在跑，谁在睡，睡在哪一条
          </TagP>
        </>
      )}

      {/* beat 7: swarm_wait */}
      {b[7] >= 0 && (
        <>
          <Pin x={540} y={650} r={26} anim={slap(b[7], 0, -1)}>
            {code(840, [<><K c="#FFD60A">swarm_wait</K>{'{since:12, mentions_only:true}'}</>], b[7] / 10)}
          </Pin>
          <At x={540} y={880 + bob(f, 4, 50)} anim={grow(b[7], 10, 0.3)}>
            <Bee s={160} color={S.sky} mood="sleep" t={f} />
          </At>
          <Pin x={650} y={810} anim={{opacity: 1}} shadow={false}>
            <Zzz size={52} f={f} />
          </Pin>
          {[
            ['since', '从哪条开始等', S.mint, 270],
            ['mentions_only', '只听点名，默认开', S.yellow, 790],
          ].map(([k, v, c, x], i) => (
            <Pin key={k as string} x={x as number} y={1090} r={28} anim={slap(b[7], 26 + i * 16, i ? 2 : -2)}>
              <div style={{background: c as string, border: `6px solid ${S.ink}`, borderRadius: 28, padding: '8px 22px', textAlign: 'center'}}>
                <Tx size={30} style={{fontFamily: FONT_MONO, display: 'block'}}>{k as string}</Tx>
                <Tx size={28} w={800} style={{display: 'block'}}>{v as string}</Tx>
              </div>
            </Pin>
          ))}
          <TagP x={540} y={1220} bg={S.white} size={30} anim={slap(b[7], 56, 0)}>
            调用它，这一轮立刻结束
          </TagP>
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ story
const MEM = [
  {n: 'coordinator', x: 190, c: S.lemon, queen: true},
  {n: 'parser', x: 420, c: S.sky, queen: false},
  {n: 'api', x: 650, c: S.mint, queen: false},
  {n: 'verifier', x: 880, c: S.lilac, queen: false},
];
// (beat, frames after the beat starts) when each note lands on the board
const NOTES: {seq: number; who: string; text: string; kind: 'post' | 'brief'; at: [number, number]}[] = [
  {seq: 1, who: 'coordinator', text: '@parser 只改解析器，测试通过为止', kind: 'brief', at: [3, 0]},
  {seq: 2, who: 'coordinator', text: '@api 只改接口，别碰解析器', kind: 'brief', at: [3, 16]},
  {seq: 3, who: 'coordinator', text: '@verifier 两个包写完再测试', kind: 'brief', at: [3, 32]},
  {seq: 4, who: 'parser', text: '@verifier 解析器写完了', kind: 'post', at: [4, 28]},
  {seq: 5, who: 'api', text: '@verifier 接口写完了', kind: 'post', at: [4, 62]},
  {seq: 6, who: 'verifier', text: '@parser 有 2 处失败', kind: 'post', at: [5, 40]},
  {seq: 7, who: 'parser', text: '@verifier 已修复，请重测', kind: 'post', at: [6, 40]},
  {seq: 8, who: 'verifier', text: '@coordinator 全部通过', kind: 'post', at: [7, 36]},
  {seq: 9, who: 'coordinator', text: '[done] 两个包都完成，详见 #8', kind: 'post', at: [8, 40]},
];
const BELLS: [number, number, number][] = [
  [1, 3, 6],
  [2, 3, 22],
  [3, 3, 38],
  [3, 4, 38], // verifier wakes on #4
  [1, 5, 46],
  [3, 6, 46],
  [0, 7, 44],
];
// awake windows per member: [startBeat, startOff, endBeat, endOff]
const AWAKE: Record<number, [number, number, number, number][]> = {
  0: [[1, 0, 3, 70], [7, 44, 9, 0]],
  1: [[3, 6, 4, 40], [5, 46, 6, 56]],
  2: [[3, 22, 4, 70]],
  3: [[3, 38, 3, 100], [4, 38, 5, 52], [6, 46, 7, 46]],
};
const BARS: [number, number][][] = [
  [[0, 0.1], [0.9, 1]],
  [[0.04, 0.3], [0.6, 0.74]],
  [[0.04, 0.26]],
  [[0.04, 0.09], [0.32, 0.54], [0.76, 0.88]],
];

export const Story: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const fr = (i: number, off: number) => b[i] - off; // >= 0 once (beat i + off) has passed
  const isAwake = (m: number) => {
    for (const [a0, ao, b0, bo] of AWAKE[m]) {
      if (fr(a0, ao) >= 0 && fr(b0, bo) < 0) return true;
    }
    return false;
  };
  const here = (m: number) => (m === 0 ? b[1] >= 0 : m === 1 ? b[2] >= 12 : m === 2 ? b[2] >= 26 : b[2] >= 40);
  // the board column
  const landed = NOTES.filter((n) => fr(n.at[0], n.at[1]) >= 0);
  const newest = landed.length ? fr(landed[landed.length - 1].at[0], landed[landed.length - 1].at[1]) : 0;
  const countF = landed.length - 1 + clamp(newest / 14);
  const shift = Math.max(0, countF - 3);
  const showBoard = b[10] < 0 && b[1] >= 0;
  return (
    <Stage>
      <Title y={395} size={64} anim={slap(b[0], 0, -1.5)}>
        一次完整的协作
      </Title>

      {b[0] >= 0 && (
        <Pin x={880} y={395} r={12} anim={{opacity: 1}}>
          <Illus />
        </Pin>
      )}
      {b[0] >= 0 && b[1] < 0 && (
        <>
          <At x={540} y={700 + bob(f, 6, 44)} anim={grow(b[0], 6, 0.3)}>
            <Bee s={190} color={S.lemon} queen mood="happy" t={f} />
          </At>
          <CardP x={540} y={1030} w={700} h={320} bg="#F6D9A8" r={36} anim={slap(b[0], 18, -1)}>
            <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{width: 560, height: 200, border: `6px dashed ${S.greyDk}`, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Tx size={44} color={S.greyDk}>一块空的板</Tx>
              </div>
            </div>
          </CardP>
        </>
      )}
      {/* the four members */}
      {MEM.map((m, i) => {
        const on = isAwake(i);
        const ring = BELLS.filter((x) => x[0] === i).some(([_, bi, off]) => fr(bi, off) >= 0 && fr(bi, off) < 40);
        return (
          here(i) && (
            <React.Fragment key={m.n}>
              <At x={m.x} y={575 + bob(f, on ? 7 : 3, 44, i * 9)} anim={grow(i === 0 ? b[1] : b[2] - (12 + (i - 1) * 14), 0, 0.2)}>
                <Bee s={112} color={m.c} queen={m.queen} mood={on ? 'work' : 'sleep'} t={f + i * 7} />
              </At>
              <TagP x={m.x} y={665} bg={on ? S.green : S.white} color={on ? '#fff' : S.ink} size={22} anim={{opacity: 1}}>
                {m.n}
              </TagP>
              {!on && (
                <Pin x={m.x + 46} y={520} anim={{opacity: 1}} shadow={false}>
                  <Zzz size={32} f={f + i * 20} />
                </Pin>
              )}
              {ring && (
                <Pin x={m.x - 56} y={520} anim={{opacity: 1}} shadow={false}>
                  <Bell s={58} f={Math.max(0, ...BELLS.filter((x) => x[0] === i).map(([_, bi, off]) => fr(bi, off)).filter((v) => v >= 0 && v < 40))} />
                </Pin>
              )}
            </React.Fragment>
          )
        );
      })}

      {/* beat 1–2: the command */}
      {b[1] >= 0 && b[3] < 0 && (
        <Pin x={540} y={860} r={26} anim={slap(b[1], 6, -1)}>
          <div style={{width: 800, background: '#2B2140', border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', padding: '16px 24px', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: '#F4F1FF'}}>
            <span style={{color: '#FFD60A'}}>› </span>/swarm 重构解析器并补测试，要有人验证
          </div>
        </Pin>
      )}
      {b[2] >= 0 && b[3] < 0 && (
        <Pin x={540} y={1000} r={26} anim={slap(b[2], 50, 1)}>
          <Pill bg={S.white} mono size={26}>swarm{'{action:"add", …}'} × 3</Pill>
        </Pin>
      )}
      {b[2] >= 70 && b[3] < 0 && (
        <Pin x={540} y={1090} r={22} anim={slap(b[2] - 70, 0, -1)}>
          <Pill bg={S.cream} size={28}>这次没加监工</Pill>
        </Pin>
      )}

      {/* the board column */}
      {showBoard &&
        NOTES.map((n) => {
          const t = fr(n.at[0], n.at[1]);
          if (t < 0) return null;
          const k = n.seq - 1 - shift;
          if (k < -0.6) return null;
          return (
            <Pin key={n.seq} x={555} y={790 + k * 130} r={26} anim={{...slap(t, 0, n.seq % 2 ? -1 : 1, 1.3), opacity: clamp(t / 4) * clamp(1 + k * 1.5)}}>
              <Note seq={n.seq} who={n.who} kind={n.kind} w={800} size={30} text={n.text} hi={false} />
            </Pin>
          );
        })}
      {b[3] >= 0 && b[10] < 0 && (
        <TagP x={540} y={1300} bg={S.white} size={26} anim={{opacity: 1}}>
          {b[9] >= 0 ? '没有代码在调度' : b[8] >= 0 ? '完成摘要不点名' : b[7] >= 0 ? '通过，点名队长' : b[6] >= 0 ? '修好，再点名 verifier' : b[5] >= 0 ? '有失败，点名 parser' : b[4] >= 0 ? '已在工作：不重复按铃' : '点名 = 门铃'}
        </TagP>
      )}

      {/* beat 8: the answer to you */}
      {b[8] >= 30 && b[10] < 0 && (
        <Pin x={820} y={1230} r={30} anim={slap(b[8] - 30, 0, 2)}>
          <div style={{background: S.sky, border: `6px solid ${S.ink}`, borderRadius: 30, padding: '8px 26px'}}>
            <Tx size={30}>完成了，详见 #9</Tx>
          </div>
        </Pin>
      )}

      {/* beat 10: awake time is the only cost */}
      {b[10] >= 0 && (
        <>
          <Pin x={540} y={900} r={30} anim={slap(b[10], 0, -1)}>
            <div style={{width: 880, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', padding: '14px 20px 18px'}}>
              {MEM.map((m, i) => (
                <div key={m.n} style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: i ? 10 : 0}}>
                  <div style={{width: 150}}>
                    <Tx size={22} style={{fontFamily: FONT_MONO}}>{m.n}</Tx>
                  </div>
                  <div style={{position: 'relative', width: 640, height: 44, borderRadius: 22, background: S.grey, border: `4px solid ${S.ink}`, boxSizing: 'border-box', overflow: 'hidden'}}>
                    {BARS[i].map(([a, c], k) => (
                      <div key={k} style={{position: 'absolute', left: `${a * 100}%`, width: `${(c - a) * 100 * ease(b[10], 8 + i * 6 + k * 6, 40 + i * 6 + k * 6)}%`, top: 0, bottom: 0, background: m.c, borderRight: `4px solid ${S.ink}`, borderLeft: `4px solid ${S.ink}`, boxSizing: 'border-box'}} />
                    ))}
                  </div>
                </div>
              ))}
              <div style={{display: 'flex', gap: 24, marginTop: 14, justifyContent: 'center'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  <div style={{width: 30, height: 20, borderRadius: 6, background: S.yellow, border: `3px solid ${S.ink}`}} />
                  <Tx size={26} w={800}>醒着：花 token</Tx>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  <div style={{width: 30, height: 20, borderRadius: 6, background: S.grey, border: `3px solid ${S.ink}`}} />
                  <Tx size={26} w={800}>睡着：0</Tx>
                </div>
              </div>
            </div>
          </Pin>
          <Pin x={850} y={742} anim={{opacity: 1}}>
            <Illus />
          </Pin>
          <TagP x={540} y={1130} bg={S.green} color="#fff" size={38} anim={slap(b[10], 40, 1)}>
            睡着的时间，不花 token
          </TagP>
        </>
      )}
    </Stage>
  );
};
