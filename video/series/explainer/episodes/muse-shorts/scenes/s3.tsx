// background · selfimprove · feed · ideas — what the VM does all day, and the open loops.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {
  Arr, At, BarRow, BigNum, CardP, Check, Clock, Cross, Eye, FONT_MONO, Magnifier, MuseAvatar, NoBox, Pencil, Phone, Pill, PillP, Pin, S, Shot, Stage, TagP, Title, Tx,
  at, bob, clamp, count, ease, fmt, grow, lerp, peel, slap, span,
} from './kit';

// ------------------------------------------------------------------ background
const REQ: [string, number, string][] = [
  ['存储', 44.53, S.sky],
  ['执行动作', 19.39, S.mint],
  ['自我改进', 18.04, S.lilac],
  ['监控', 7.57, S.peach],
  ['恢复', 3.43, S.pink],
  ['定时任务', 2.53, S.lemon],
  ['聊天', 0.135, S.tomato],
];

export const Background: React.FC = () => {
  const b = useBeats();
  const agents = span(b, 5);
  return (
    <Stage dark>
      <Title y={400} size={74} anim={slap(at(b, 0), 0, -1.5)}>
        后台才是主业
      </Title>
      {!agents && (
        <Pin x={540} y={560} r={30} anim={slap(at(b, 0), 6, -1)}>
          <BigNum n="274,434" unit="次内部请求" size={74} />
        </Pin>
      )}
      {span(b, 0, 5) && (
        <CardP x={540} y={900} w={840} h={500} bg={S.white} r={34} anim={slap(at(b, 0), 14, -0.5)}>
          <div style={{padding: '22px 20px'}}>
            {REQ.map(([k, v, c], i) => {
              const start = i < 2 ? at(b, 1) - i * 10 : i < 6 ? at(b, 2) - (i - 2) * 8 : at(b, 3);
              return (
                <div key={k} style={{opacity: start >= 0 ? 1 : 0}}>
                  <BarRow label={k} frac={v / 44.53} value={`${v}%`} color={c} maxW={480} size={30} labelW={150} p={ease(start, 4, 24)} />
                </div>
              );
            })}
          </div>
          {!span(b, 1) && (
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Tx size={40} color={S.greyDk}>
                这些请求都在干什么？
              </Tx>
            </div>
          )}
        </CardP>
      )}
      {span(b, 3, 5) && (
        <>
          <Pin x={760} y={1080} r={36} anim={slap(at(b, 3), 10, 3)}>
            <div style={{background: S.yellow, border: `6px solid ${S.ink}`, borderRadius: 36, padding: '8px 24px', display: 'flex', alignItems: 'center', gap: 14}}>
              <Magnifier s={64} />
              <Tx size={38}>聊天 370 次</Tx>
            </div>
          </Pin>
          <Arr x1={620} y1={1070} x2={300} y2={995} p={ease(at(b, 3), 18, 32)} color={S.tomato} w={6} bend={-0.2} />
        </>
      )}
      {span(b, 4, 5) && (
        <Pin x={540} y={1240} r={30} anim={slap(at(b, 4), 4, -2)}>
          <div style={{background: S.white, border: `6px solid ${S.ink}`, borderRadius: 30, padding: '6px 26px', display: 'flex', alignItems: 'center', gap: 16}}>
            <Tx size={38}>请求次数</Tx>
            <Tx size={50} color={S.tomato}>
              ≠
            </Tx>
            <Tx size={38}>token 花费</Tx>
          </div>
        </Pin>
      )}
      {/* beat 5: 592 agents, a big share doing self-improvement */}
      {agents && (
        <>
          <Pin x={540} y={570} r={30} anim={slap(at(b, 5), 0, -1)}>
            <BigNum n={count(at(b, 5), 0, 30, 592)} unit="个 agent" size={80} />
          </Pin>
          <div style={{position: 'absolute', left: 133, top: 690, width: 814, height: 360}}>
            {Array.from({length: 592}, (_, i) => {
              const c = i < 250 ? S.lilac : i < 367 ? S.mint : i < 437 ? S.peach : '#6E648E';
              return <div key={i} style={{position: 'absolute', left: (i % 37) * 22, top: Math.floor(i / 37) * 22, width: 18, height: 18, borderRadius: 9, background: c, ...grow(at(b, 5), 6 + Math.floor(i / 37) * 2, 0.1)}} />;
            })}
          </div>
          {[
            ['自我改进 ≈250', S.lilac],
            ['Feed 117', S.mint],
            ['浏览器任务 70', S.peach],
          ].map(([t, c], i) => (
            <PillP key={t} x={[260, 560, 830][i]} y={1130} bg={c} size={28} anim={slap(at(b, 5), 30 + i * 8, i - 1)}>
              {t}
            </PillP>
          ))}
          <TagP x={540} y={1235} bg={S.yellow} size={36} anim={slap(at(b, 5), 56, 1)}>
            四成多在做自我改进
          </TagP>
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ selfimprove
const OBJ: [string, string][] = [
  ['购物', ''],
  ['记忆', '每小时'],
  ['目标记账', ''],
  ['人际关系', '每小时'],
  ['对齐', '每晚'],
  ['技能改进', '每天'],
  ['出行', ''],
  ['想点子', '每天'],
  ['学习', '每天'],
];

export const SelfImprove: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const hi = span(b, 2, 3) ? [0] : span(b, 3, 4) ? [1, 3] : span(b, 4, 5) ? [7] : [];
  const panelBeat = [1, 2, 3, 4, 5, 6].filter((i) => span(b, i)).pop() ?? -1;
  const pf = panelBeat >= 0 ? at(b, panelBeat) : -1;
  return (
    <Stage>
      <Title y={400} size={72} anim={slap(at(b, 0), 0, -1.5)}>
        九个自我改进目标
      </Title>
      {OBJ.map(([n, sch], i) => {
        const x = [245, 540, 835][i % 3];
        const y = 560 + Math.floor(i / 3) * 120;
        const lit = hi.includes(i);
        const dim = hi.length > 0 && !lit;
        return (
          <Pin key={n} x={x} y={y} r={24} anim={{...slap(at(b, 0), 4 + i * 9, [-2, 1, 2, -1, 2, -2, 1, -1, 2][i], 1.2), opacity: dim ? 0.35 : 1}}>
            <div style={{width: 250, height: 96, background: lit ? S.yellow : S.white, border: `${lit ? 7 : 5}px solid ${S.ink}`, borderRadius: 24, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
              <Tx size={36}>{n}</Tx>
              {sch && (
                <Tx size={22} color={S.greyDk}>
                  文档：{sch}
                </Tx>
              )}
            </div>
          </Pin>
        );
      })}

      {/* the detail panel below the grid */}
      {panelBeat >= 1 && (
        <CardP x={540} y={1105} w={840} h={330} bg={S.white} r={34} anim={grow(pf, 0, 0.85)}>
          <div style={{position: 'absolute', inset: 0, padding: '20px 30px', display: 'flex', alignItems: 'center', gap: 26}}>
            {panelBeat === 1 && (
              <>
                <div style={{position: 'relative'}}>
                  <Clock s={170} t={(f % 90) / 90} />
                  <div style={{position: 'absolute', left: 25, top: 25}}>
                    <Cross s={120} p={ease(pf, 16, 28)} />
                  </div>
                </div>
                <div>
                  <Tx size={50} style={{display: 'block'}}>
                    是上限
                  </Tx>
                  <Tx size={40} color={S.greyDk} style={{display: 'block'}}>
                    到点了也不一定跑
                  </Tx>
                </div>
              </>
            )}
            {panelBeat === 2 && (
              <div style={{width: '100%'}}>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 12}}>
                  <Tx size={40}>购物：30 天尝试</Tx>
                  <Tx size={52} style={{fontFamily: FONT_MONO}}>
                    175
                  </Tx>
                  <Tx size={36}>次</Tx>
                </div>
                <div style={{display: 'flex', height: 64, border: `5px solid ${S.ink}`, borderRadius: 14, overflow: 'hidden', marginTop: 12}}>
                  <div style={{width: `${91.43 * ease(pf, 10, 30)}%`, background: S.tomato, display: 'flex', alignItems: 'center', paddingLeft: 14, borderRight: `4px solid ${S.ink}`, boxSizing: 'border-box'}}>
                    <Tx size={30} color="#fff">
                      被每日限额拦下 91%
                    </Tx>
                  </div>
                  <div style={{flex: 1, background: S.mint}} />
                </div>
                <div style={{display: 'flex', gap: 18, marginTop: 14}}>
                  <Pill bg={S.lemon} size={28}>
                    平均 1.7 秒结束
                  </Pill>
                  <Pill bg={S.mint} size={28}>
                    放行 15 次
                  </Pill>
                </div>
              </div>
            )}
            {panelBeat === 3 && (
              <>
                <div style={{background: S.sky, border: `5px solid ${S.ink}`, borderRadius: 26, padding: '10px 20px'}}>
                  <Tx size={36}>新对话</Tx>
                </div>
                <Tx size={50}>→</Tx>
                <div>
                  <Tx size={44} style={{display: 'block'}}>
                    记忆 + 人际关系
                  </Tx>
                  <Tx size={36} color={S.greyDk} style={{display: 'block'}}>
                    成对触发 · 一天一两次
                  </Tx>
                </div>
              </>
            )}
            {panelBeat === 4 && (
              <div style={{display: 'flex', gap: 18, width: '100%', justifyContent: 'space-between'}}>
                {[
                  ['19', '分钟 / 次'],
                  ['3.8', '小时排队'],
                  ['4', '次 / 30 天'],
                ].map(([n, u], i) => (
                  <div key={u} style={{flex: 1, textAlign: 'center', background: [S.lilac, S.peach, S.lemon][i], border: `5px solid ${S.ink}`, borderRadius: 24, padding: '14px 6px', ...grow(pf, 6 + i * 10, 0.3)}}>
                    <Tx size={70} style={{fontFamily: FONT_MONO, display: 'block'}}>
                      {n}
                    </Tx>
                    <Tx size={30} style={{display: 'block'}}>
                      {u}
                    </Tx>
                  </div>
                ))}
              </div>
            )}
            {panelBeat === 5 && (
              <>
                <svg width={170} height={150} viewBox="0 0 120 106" strokeLinecap="round" strokeLinejoin="round">
                  <g transform={`rotate(${Math.sin(f / 10) * 6} 60 30)`}>
                    <line x1="14" y1="30" x2="106" y2="30" stroke={S.ink} strokeWidth={7} />
                    <path d="M4 62 L24 30 L44 62 Z" fill={S.sky} stroke={S.ink} strokeWidth={5} />
                    <path d="M76 62 L96 30 L116 62 Z" fill={S.peach} stroke={S.ink} strokeWidth={5} />
                  </g>
                  <line x1="60" y1="24" x2="60" y2="96" stroke={S.ink} strokeWidth={7} />
                  <rect x="34" y="94" width="52" height="10" rx="5" fill={S.ink} />
                </svg>
                <div>
                  <Tx size={46} style={{display: 'block'}}>
                    改之前先评估
                  </Tx>
                  <Tx size={38} color={S.greyDk} style={{display: 'block'}}>
                    证据够不够？
                  </Tx>
                </div>
              </>
            )}
            {panelBeat === 6 && (
              <div style={{width: '100%'}}>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 12}}>
                  <Tx size={52} style={{fontFamily: FONT_MONO}}>
                    666
                  </Tx>
                  <Tx size={38}>次评估</Tx>
                </div>
                <div style={{display: 'flex', height: 64, border: `5px solid ${S.ink}`, borderRadius: 14, overflow: 'hidden', marginTop: 12}}>
                  <div style={{width: `${98.5 * ease(pf, 10, 30)}%`, background: S.grey, display: 'flex', alignItems: 'center', paddingLeft: 14}}>
                    <Tx size={32}>证据不足 98.5%</Tx>
                  </div>
                  <div style={{flex: 1, background: S.lemon}} />
                </div>
                <div style={{marginTop: 16, display: 'flex', alignItems: 'center', gap: 14, ...slap(pf, 34, -3)}}>
                  <div style={{background: S.tomato, border: `5px solid ${S.ink}`, borderRadius: 16, padding: '2px 20px'}}>
                    <Tx size={40} color="#fff">
                      那就先不改
                    </Tx>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardP>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ feed
const FIELDS = ['kicker', 'why_did_i_see_this', 'reader_link', 'stake_type', '…'];

const FeedPhone: React.FC<{f: number}> = ({f}) => (
  <Phone w={210}>
    <div style={{position: 'absolute', inset: 0, padding: '18px 12px', display: 'flex', flexDirection: 'column', gap: 10}}>
      <Tx size={24}>Feed</Tx>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{borderRadius: 12, border: `3px solid ${S.ink}`, padding: 8, background: [S.lemon, '#fff', S.sky][i], transform: `translateY(${-((f / 2) % 20)}px)`}}>
          <div style={{height: 10, width: '80%', borderRadius: 5, background: S.ink, opacity: 0.7}} />
          <div style={{height: 8, width: '95%', borderRadius: 4, background: S.greyDk, marginTop: 6}} />
          <div style={{height: 8, width: '60%', borderRadius: 4, background: S.greyDk, marginTop: 4}} />
        </div>
      ))}
    </div>
  </Phone>
);

export const Feed: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const grid = span(b, 4);
  return (
    <Stage dark>
      <Title y={400} size={74} anim={slap(at(b, 0), 0, -1.5)}>
        Feed 是现写的
      </Title>
      {!grid && (
        <Pin x={230} y={800} r={36} anim={slap(at(b, 0), 0, -3)}>
          <FeedPhone f={f} />
        </Pin>
      )}
      {span(b, 0, 1) && (
        <>
          <PillP x={700} y={700} bg={S.sky} size={40} anim={slap(at(b, 0), 16, 2)}>
            照着你的口味
          </PillP>
          <TagP x={700} y={860} bg={S.yellow} size={40} anim={slap(at(b, 0), 50, -2)}>
            一篇一篇现写
          </TagP>
        </>
      )}
      {span(b, 1, 3) && (
        <>
          <Pin x={690} y={660} r={20} anim={slap(at(b, 1), 0, 2)}>
            <div style={{width: 400, background: '#FFF4B8', border: `5px solid ${S.ink}`, borderRadius: 20, boxSizing: 'border-box', padding: '12px 18px'}}>
              <Tx size={30} style={{display: 'block'}}>
                口味说明
              </Tx>
              <Tx size={24} w={700} style={{display: 'block', whiteSpace: 'normal'}}>
                AI 工具、跑步、旅行……
              </Tx>
            </div>
          </Pin>
          <Arr x1={690} y1={745} x2={690} y2={820} p={ease(at(b, 1), 14, 26)} color={S.yellow} w={8} under="#1E1736" />
          <Pin x={690} y={900} r={24} anim={slap(at(b, 1), 22, -2)}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, background: S.white, border: `5px solid ${S.ink}`, borderRadius: 24, padding: '8px 20px'}}>
              <Pencil s={56} />
              <Tx size={34}>现搜 · 现写 · 1 篇</Tx>
            </div>
          </Pin>
          <PillP x={880} y={585} bg={S.white} size={26} anim={slap(at(b, 1), 30, 6)}>
            示意
          </PillP>
        </>
      )}
      {span(b, 2, 4) && (
        <CardP x={540} y={1165} w={840} h={200} bg={S.white} r={30} anim={slap(at(b, 2), 0, -1)}>
          <div style={{padding: '16px 24px'}}>
            {[
              ['选方向', 18.9, S.sky],
              ['搜索 + 写作', 165, S.lilac],
            ].map(([k, v, c], i) => (
              <div key={k as string} style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10}}>
                <div style={{width: 190, textAlign: 'right'}}>
                  <Tx size={30}>{k as string}</Tx>
                </div>
                <div style={{width: (v as number) * 2.4 * ease(at(b, 2), 6 + i * 16, 24 + i * 16), height: 44, background: c as string, border: `4px solid ${S.ink}`, borderRadius: 10}} />
                <Tx size={30} style={{fontFamily: FONT_MONO}}>
                  {i ? '≈2.8 分钟' : '≈20 秒'}
                </Tx>
              </div>
            ))}
          </div>
        </CardP>
      )}
      {span(b, 3, 4) && (
        <Pin x={690} y={790} r={24} anim={slap(at(b, 3), 0, 1)}>
          <div style={{width: 470, background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 24, boxSizing: 'border-box', padding: '12px 18px'}}>
            <Tx size={28} style={{display: 'block', marginBottom: 6}}>
              每篇 20 多个字段
            </Tx>
            {FIELDS.map((k, i) => (
              <div key={k} style={{fontFamily: FONT_MONO, fontWeight: 800, fontSize: 25, lineHeight: 1.5, color: S.ink, background: k === 'why_did_i_see_this' ? S.yellow : 'transparent', borderRadius: 8, padding: '0 8px', ...grow(at(b, 3), 6 + i * 5, 0.4)}}>
                {k}
              </div>
            ))}
            <Tx size={26} color={S.tomato} style={{display: 'block', marginTop: 4, ...grow(at(b, 3), 40, 0.4)}}>
              ↑ 你为什么会看到这条
            </Tx>
          </div>
        </Pin>
      )}
      {/* beat 4–5: 345 posts, 44 seen, zero reactions */}
      {grid && !span(b, 6) && (
        <>
          <div style={{position: 'absolute', left: 172, top: 540, width: 736, height: 480}}>
            {Array.from({length: 345}, (_, i) => {
              const seen = (i * 37) % 345 < 44;
              return <div key={i} style={{position: 'absolute', left: (i % 23) * 32, top: Math.floor(i / 23) * 32, width: 26, height: 26, borderRadius: 6, background: seen && at(b, 4) > 30 ? S.yellow : '#4A3F72', border: `2px solid ${seen && at(b, 4) > 30 ? S.ink : '#5E5388'}`, ...grow(at(b, 4), Math.floor(i / 23) * 1.5, 0.2)}} />;
            })}
          </div>
          <Pin x={540} y={1070} r={30} anim={slap(at(b, 4), 34, -1)}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, background: S.white, border: `6px solid ${S.ink}`, borderRadius: 30, padding: '6px 24px'}}>
              <Eye s={60} />
              <Tx size={40}>被看过 44 / 345 篇</Tx>
            </div>
          </Pin>
        </>
      )}
      {span(b, 5, 6) &&
        ['点赞', '讨论', '分享'].map((t, i) => (
          <Pin key={t} x={[250, 540, 830][i]} y={1210} r={26} anim={slap(at(b, 5), 4 + i * 10, i - 1)}>
            <div style={{width: 240, background: S.white, border: `5px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', padding: '6px 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
              <Tx size={34}>{t}</Tx>
              <Tx size={56} color={S.tomato} style={{fontFamily: FONT_MONO}}>
                0
              </Tx>
            </div>
          </Pin>
        ))}
      {/* beat 6: the taste summary never folded in any feedback */}
      {span(b, 6) && (
        <>
          <CardP x={540} y={760} w={820} h={300} bg={S.white} r={32} anim={slap(at(b, 6), 0, -1)}>
            <div style={{padding: '18px 26px'}}>
              <Tx size={40} style={{display: 'block'}}>
                口味摘要
              </Tx>
              <Tx size={28} color={S.greyDk} style={{display: 'block', marginTop: 6}}>
                已吸收的互动反馈
              </Tx>
              <div style={{position: 'relative', height: 40, marginTop: 20, borderRadius: 20, border: `5px solid ${S.ink}`, background: '#F1EEF8'}}>
                <div style={{position: 'absolute', left: -14, top: -22, ...grow(at(b, 6), 14, 0.4)}}>
                  <svg width={40} height={30} viewBox="0 0 40 30">
                    <path d="M4 2 L36 2 L20 26 Z" fill={S.tomato} stroke={S.ink} strokeWidth={4} />
                  </svg>
                </div>
              </div>
              <Tx size={44} color={S.tomato} style={{display: 'block', marginTop: 10, fontFamily: FONT_MONO}}>
                0
              </Tx>
            </div>
          </CardP>
          <Pin x={290} y={1100} r={28} anim={slap(at(b, 6), 24, -3)}>
            <div style={{background: S.sky, border: `5px solid ${S.ink}`, borderRadius: 28, padding: '10px 22px'}}>
              <Tx size={36}>主聊天</Tx>
            </div>
          </Pin>
          <Arr x1={420} y1={1100} x2={600} y2={1100} p={ease(at(b, 6), 34, 46)} color={S.yellow} w={8} under="#1E1736" />
          <TagP x={790} y={1100} bg={S.yellow} size={34} anim={slap(at(b, 6), 44, 2)}>
            只能从这里猜
          </TagP>
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ ideas
const Slot: React.FC<{f: number; s?: number}> = ({f, s = 420}) => (
  <div style={{width: s, background: S.tomato, border: `6px solid ${S.ink}`, borderRadius: 34, boxSizing: 'border-box', padding: 18}}>
    <div style={{background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 18, padding: 10, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8}}>
      {Array.from({length: 20}, (_, i) => {
        const pulled = Math.floor(f / 6) % 20 === i;
        return (
          <div key={i} style={{height: 46, borderRadius: 10, background: pulled ? S.yellow : S.grey, border: `3px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{width: 6, height: pulled ? 14 : 28, background: S.ink, borderRadius: 3}} />
          </div>
        );
      })}
    </div>
    <Tx size={30} color="#fff" style={{display: 'block', textAlign: 'center', marginTop: 10}}>
      20 个臂
    </Tx>
  </div>
);

export const Ideas: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const mv = ease(at(b, 1), 0, 16);
  return (
    <Stage>
      <Title y={400} size={72} anim={slap(at(b, 0), 0, -1.5)}>
        Ideas 也一样
      </Title>
      {/* the official Ideas page */}
      {!span(b, 2) && (
        <At x={lerp(540, 815, mv)} y={lerp(810, 600, mv)} anim={{...slap(at(b, 0), 4, -2)}}>
          <div style={{transform: `scale(${lerp(1, 0.34, mv)})`, boxShadow: '0 0 0 6px #fff, 0 10px 12px rgba(43,33,64,0.3)', borderRadius: 28}}>
            <Shot id="mobile" w={820} />
          </div>
        </At>
      )}
      {span(b, 0, 1) && (
        <PillP x={540} y={1180} bg={S.white} size={26} anim={slap(at(b, 0), 20, 1)}>
          官方截图 · Ideas 页
        </PillP>
      )}
      {span(b, 1, 2) && (
        <>
          <div style={{position: 'absolute', left: 120, top: 560, width: 560, height: 560}}>
            {Array.from({length: 169}, (_, i) => (
              <div key={i} style={{position: 'absolute', left: (i % 13) * 42, top: Math.floor(i / 13) * 42, width: 34, height: 34, borderRadius: 8, background: i < 142 ? S.yellow : S.sky, border: `3px solid ${S.ink}`, ...grow(at(b, 1), 4 + Math.floor(i / 13) * 2, 0.2)}} />
            ))}
          </div>
          <Pin x={830} y={930} r={30} anim={slap(at(b, 1), 30, 3)}>
            <div style={{background: S.white, border: `6px solid ${S.ink}`, borderRadius: 30, padding: '10px 20px', textAlign: 'center'}}>
              <Tx size={60} style={{fontFamily: FONT_MONO, display: 'block'}}>
                169
              </Tx>
              <Tx size={30} style={{display: 'block'}}>
                个点子
              </Tx>
            </div>
          </Pin>
          <PillP x={830} y={1090} bg={S.yellow} size={30} anim={slap(at(b, 1), 40, -2)}>
            探索 84%
          </PillP>
        </>
      )}
      {span(b, 2) && (
        <Pin x={350} y={850} r={34} anim={slap(at(b, 2), 0, -2)}>
          <Slot f={f} s={460} />
        </Pin>
      )}
      {span(b, 2, 4) && (
        <Pin x={800} y={760} r={30} anim={slap(at(b, 2), 20, 3)}>
          <div style={{background: S.white, border: `6px solid ${S.ink}`, borderRadius: 30, padding: '10px 18px', textAlign: 'center'}}>
            <Tx size={56} style={{fontFamily: FONT_MONO, display: 'block'}}>
              {fmt(count(at(b, 2), 20, 50, 4198))}
            </Tx>
            <Tx size={28} style={{display: 'block'}}>
              次投放决策
            </Tx>
          </div>
        </Pin>
      )}
      {span(b, 3, 4) && (
        <>
          <Pin x={800} y={980} r={26} anim={slap(at(b, 3), 0, -2)}>
            <div style={{background: S.white, border: `5px solid ${S.ink}`, borderRadius: 26, padding: '8px 20px', display: 'flex', alignItems: 'center', gap: 12}}>
              <Tx size={36}>奖励</Tx>
              <Tx size={60} color={S.tomato} style={{fontFamily: FONT_MONO}}>
                0
              </Tx>
            </div>
          </Pin>
          <Pin x={540} y={1200} r={28} anim={slap(at(b, 3), 20, 1)}>
            <div style={{background: S.mint, border: `5px solid ${S.ink}`, borderRadius: 28, padding: '6px 26px', opacity: 0.85}}>
              <Tx size={38}>采纳</Tx>
            </div>
          </Pin>
          <TagP x={830} y={1200} bg={S.white} size={28} anim={slap(at(b, 3), 34, 3)}>
            没人点过
          </TagP>
        </>
      )}
      {span(b, 4) && (
        <>
          <Pin x={790} y={890} anim={slap(at(b, 4), 0, 2)}>
            <svg width={300} height={300} viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="44" fill={S.sky} stroke={S.ink} strokeWidth={5} />
              <circle cx="50" cy="50" r="22" fill="none" stroke={S.yellow} strokeWidth={44} strokeDasharray={`${2 * Math.PI * 22 * 0.84 * ease(at(b, 4), 6, 30)} 999`} transform="rotate(-90 50 50)" />
              <circle cx="50" cy="50" r="44" fill="none" stroke={S.ink} strokeWidth={5} />
            </svg>
          </Pin>
          <PillP x={790} y={1080} bg={S.yellow} size={30} anim={slap(at(b, 4), 20, -2)}>
            八成多投给探索
          </PillP>
          <TagP x={540} y={1230} bg={S.white} size={34} anim={slap(at(b, 4), 34, 1)}>
            没有奖励，只能按保底规则
          </TagP>
        </>
      )}
    </Stage>
  );
};
