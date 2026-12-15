// hook · cast · layers · ask — the "已完成" that wasn't, the guest cast, the three layers and the three questions.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {
  Arr, At, Bubble, CardP, Clawd, ClawdAt, Clock, CodeCard, Cross, Dot, FONT_MONO, GrokBot, L, LayerChip, Mail, Mark, MuseChar, Node, Pill, PillP, Pin, S, Stage, Stamp, TagP, Tests, Ticket,
  Title, Tx, at, bob, clamp, ease, fade, grow, lerp, out, peel, rng, slap, span, wiggle,
} from './kit';

// ------------------------------------------------------------------ hook
export const Hook: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const title = span(b, 5) ? '拆成三层' : span(b, 4) ? '问题不在模型' : span(b, 2) ? '改 Prompt，换模型' : '「已完成」？';
  const tkey = span(b, 5) ? 5 : span(b, 4) ? 4 : span(b, 2) ? 2 : 0;
  return (
    <Stage>
      <Title y={405} size={76} anim={slap(at(b, tkey), 0, -1.5)}>
        {title}
      </Title>

      {/* beats 0–1: Clawd says done, tests are green, an hour later the user says it is not */}
      {span(b, 0, 2) && (
        <>
          <ClawdAt x={290} y={760 + bob(f, 5, 46)} s={300} pose={{arms: 'up'}} anim={fade(slap(at(b, 0), 0, -3), out(b, 2))} />
          <Pin x={640} y={560} r={34} anim={fade(slap(at(b, 0), 12, 2), out(b, 2))}>
            <Bubble w={560} size={40} tail="bl">
              已修复，所有测试全部通过 ✓
            </Bubble>
          </Pin>
          <Pin x={700} y={930} r={24} anim={fade(slap(at(b, 0), 26, 3), out(b, 2))}>
            <Tests w={460} size={30} rows={[{n: 'test_reset_email', s: 'pass'}, {n: 'test_login', s: 'pass'}, {n: 'test_signup', s: 'pass'}, {n: 'test_mail_queue', s: 'pass'}]} />
          </Pin>
        </>
      )}
      {span(b, 1, 2) && (
        <>
          <Pin x={230} y={1080} anim={slap(at(b, 1), 0, -8)}>
            <Clock s={150} t={clamp((at(b, 1) - 4) / 30) * 1 + 0.1} />
          </Pin>
          <TagP x={230} y={1200} bg={S.white} size={34} anim={slap(at(b, 1), 6, -4)}>
            一小时后
          </TagP>
          <Pin x={640} y={1180} r={34} anim={slap(at(b, 1), 20, -2)}>
            <Bubble w={520} size={40} bg={S.peach} tail="br">
              用户：问题还在！
            </Bubble>
          </Pin>
        </>
      )}

      {/* beats 2–3: rewrite the prompt, swap the model, shout IMPORTANT */}
      {span(b, 2, 4) && (
        <>
          <Pin x={540} y={720} r={26} anim={fade(slap(at(b, 2), 0, -1), out(b, 4))}>
            <CodeCard
              name="prompt.md"
              w={760}
              size={32}
              lines={[
                {t: '修好密码重置的 bug', s: at(b, 2) > 30},
                at(b, 2) > 30 ? '仔细排查，修好重置邮件' : '',
                at(b, 2) > 70 ? {t: 'IMPORTANT: 一定要真的修好!!!', c: S.tomato} : '',
              ]}
            />
          </Pin>
          <Pin x={540} y={985} r={30} anim={fade(slap(at(b, 2), 46, 2), out(b, 4))}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <Pill bg={S.grey} size={38} style={{opacity: 0.6}}>
                模型 A
              </Pill>
              <Tx size={50}>→</Tx>
              <Pill bg={S.lemon} size={38}>
                模型 B
              </Pill>
            </div>
          </Pin>
          <At x={760} y={600} anim={fade({}, out(b, 4))}>
            <Stamp f={at(b, 2) - 80} size={54} rot={9}>
              重要
            </Stamp>
          </At>
        </>
      )}
      {span(b, 3, 4) &&
        [0, 1, 2].map((i) => {
          const d = [0, 22, 34][i];
          return (
            <Pin key={i} x={260 + i * 280} y={1060 - (i % 2) * 30} anim={slap(at(b, 3), d, [-10, 6, -4][i])}>
              <Cross s={140 - i * 6} />
            </Pin>
          );
        })}
      {span(b, 3, 4) && (
        <TagP x={540} y={1230} bg={S.tomato} color="#fff" size={36} anim={slap(at(b, 3), 50, -1)}>
          失败方式一模一样，只是更快
        </TagP>
      )}

      {/* beat 4: the model is a small chip; the trouble is everything around it */}
      {span(b, 4, 5) && (
        <>
          <At x={540} y={830} anim={grow(at(b, 4), 0, 0.6)}>
            <svg width={760} height={760} viewBox="0 0 760 760" style={{overflow: 'visible'}}>
              <circle cx="380" cy="380" r="330" fill={S.white} stroke={S.ink} strokeWidth="7" strokeDasharray="26 18" transform={`rotate(${f * 0.4} 380 380)`} />
            </svg>
          </At>
          {['Prompt', '工具', '记忆', '权限', '测试', '流程', '日志', '上下文'].map((w, i) => {
            const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
            return (
              <PillP key={w} x={540 + Math.cos(a) * 300} y={830 + Math.sin(a) * 300} bg={i % 2 ? S.sky : S.lilac} size={32} anim={slap(at(b, 4), 10 + i * 4, (i % 3) - 1)}>
                {w}
              </PillP>
            );
          })}
          <Pin x={540} y={830} r={26} anim={slap(at(b, 4), 0, 0)}>
            <Node label="模型" w={190} h={110} bg={S.lemon} size={44} />
          </Pin>
          <TagP x={540} y={1260} bg={S.yellow} size={42} anim={slap(at(b, 4), 46, -1)}>
            出问题的是外围的一切
          </TagP>
        </>
      )}

      {/* beat 5: three layers, after Mori's long post */}
      {span(b, 5) && (
        <>
          {(['harness', 'loop', 'graph'] as const).map((k, i) => (
            <Pin key={k} x={540} y={640 + i * 190} r={40} anim={slap(at(b, 5), i * 10, [-2, 1.5, -1][i])}>
              <LayerChip k={k} size={64} sub={['空间', '时间', '路径'][i]} />
            </Pin>
          ))}
          <TagP x={540} y={1240} bg={S.white} size={34} anim={slap(at(b, 5), 44, 1)}>
            据 Mori（@0xjmori）的长文
          </TagP>
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ cast
const CastCard: React.FC<{name: string; org: string; role: string; bg: string; children: React.ReactNode}> = ({name, org, role, bg, children}) => (
  <div style={{width: 400, height: 400, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 34, boxSizing: 'border-box', overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>
    <div style={{flex: 1, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: `5px solid ${S.ink}`}}>{children}</div>
    <div style={{padding: '10px 18px 14px', textAlign: 'center'}}>
      <Tx size={40} style={{display: 'block'}}>
        {name}
        <span style={{fontSize: 24, fontWeight: 800, marginLeft: 10, opacity: 0.6}}>{org}</span>
      </Tx>
      <Tx size={30} color={S.tomato} style={{display: 'block', marginTop: 2}}>
        {role}
      </Tx>
    </div>
  </div>
);

export const Cast: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const P = [
    [295, 700],
    [785, 700],
    [295, 1130],
    [785, 1130],
  ];
  return (
    <Stage dark>
      <Title y={405} size={76} anim={slap(at(b, 0), 0, -1.5)}>
        这期的客串演员
      </Title>
      <Pin x={P[0][0]} y={P[0][1]} r={34} anim={slap(at(b, 0), 30, -3)}>
        <CastCard name="Clawd" org="Claude Code" role="干活的 Agent" bg="#FCE3D8">
          <div style={{transform: `translateY(${bob(f, 4, 40)}px)`}}>
            <ClawdInline s={230} />
          </div>
        </CastCard>
      </Pin>
      <Pin x={P[1][0]} y={P[1][1]} r={34} anim={slap(at(b, 1), 0, 3)}>
        <CastCard name="Grok Bot" org="xAI" role="评判者 · 路由器" bg="#EEF0F2">
          <div style={{display: 'flex', gap: 10, alignItems: 'flex-end'}}>
            <GrokBot shape="hexagon" s={110} seed={1} />
            <div style={{transform: `translateY(${bob(f, 6, 34)}px)`}}>
              <GrokBot shape="circle" s={130} seed={2} />
            </div>
            <GrokBot shape="triangle" s={100} seed={3} />
          </div>
        </CastCard>
      </Pin>
      <Pin x={P[2][0]} y={P[2][1]} r={34} anim={slap(at(b, 2), 0, 2)}>
        <CastCard name="dots" org="OpenAI" role="并行的分支" bg="#E9F4FF">
          <div style={{position: 'relative', width: 360, height: 200}}>
            <Dot who="felipe" w={120} style={{position: 'absolute', left: 0, top: 30}} />
            <Dot who="todd" w={120} style={{position: 'absolute', left: 82, top: 64}} />
            <Dot who="alfred" w={115} style={{position: 'absolute', left: 168, top: 34}} />
            <Dot who="iggy" w={110} style={{position: 'absolute', left: 248, top: 72}} />
          </div>
        </CastCard>
      </Pin>
      <Pin x={P[3][0]} y={P[3][1]} r={34} anim={slap(at(b, 2), 26, -2)}>
        <CastCard name="Muse" org="Meta" role="接班的下一个会话" bg="#F3EEE6">
          <MuseChar pose="wave" w={250} style={{marginTop: 30}} />
        </CastCard>
      </Pin>
      {span(b, 3) && (
        <>
          <At x={540} y={870}>
            <Stamp f={at(b, 3)} size={64} rot={-7} color={S.tomato}>
              客串 · 只演角色
            </Stamp>
          </At>
          <TagP x={540} y={985} bg={S.white} size={34} anim={slap(at(b, 3), 18, 0)}>
            不代表各家产品真是这么工作的
          </TagP>
        </>
      )}
    </Stage>
  );
};
/** Clawd without the die-cut, for inside cards. */
const ClawdInline: React.FC<{s: number}> = ({s}) => <Clawd size={s} pose={{arms: 'up'}} hop />;

// ------------------------------------------------------------------ layers
const WORDS = ['Agent', '子 Agent', 'Prompt', 'Context', '记忆', '运行模式', '权限', '工具', '插件', 'Skill', 'Hook', 'MCP', 'LSP', '斜杠命令', '工作流', 'IDE 集成'];

export const Layers: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const r = rng(11);
  const pos = WORDS.map((_, i) => [200 + (i % 4) * 228 + (r() - 0.5) * 40, 560 + Math.floor(i / 4) * 175 + (r() - 0.5) * 50, (r() - 0.5) * 18] as const);
  const squeeze = ease(at(b, 1), 0, 22);
  const gone = at(b, 2) >= 0;
  const title = span(b, 5) ? '三层套在一起' : span(b, 2) ? '三个层级' : '一长串新名词';
  const tkey = span(b, 5) ? 5 : span(b, 2) ? 2 : 0;
  const CARDS = [
    {k: 'harness' as const, t: '空间', s: '能看到什么 · 能碰什么 · 能记住什么'},
    {k: 'loop' as const, t: '时间', s: '一直试下去，直到拿出证据'},
    {k: 'graph' as const, t: '路径', s: '下一步跑什么，由谁来跑'},
  ];
  return (
    <Stage>
      <Title y={405} size={76} anim={slap(at(b, tkey), 0, -1.5)}>
        {title}
      </Title>
      {span(b, 0, 1) && (
        <TagP x={540} y={1300} bg={S.white} size={32} anim={slap(at(b, 0), 50, 1)}>
          Karpathy 去年年底的一条帖子
        </TagP>
      )}
      {!gone &&
        WORDS.map((w, i) => {
          const [x, y, rot] = pos[i];
          const xx = lerp(x, 540 + (i % 3 - 1) * 26, squeeze);
          const yy = lerp(y, 850 + (Math.floor(i / 3) % 3 - 1) * 22, squeeze);
          return (
            <PillP key={w} x={xx} y={yy} bg={[S.white, S.sky, S.lemon, S.lilac, S.mint][i % 5]} size={34} anim={slap(at(b, 0), 6 + i * 4, rot * (1 - squeeze))}>
              {w}
            </PillP>
          );
        })}
      {span(b, 1, 2) && (
        <TagP x={540} y={1110} bg={S.yellow} size={40} anim={slap(at(b, 1), 24, -2)}>
          三个层级，揉进了一句话
        </TagP>
      )}

      {/* beats 2–4: one card per layer */}
      {span(b, 2, 5) &&
        CARDS.map((c, i) => {
          if (at(b, 2 + i) < 0) return null;
          return (
            <CardP key={c.k} x={540} y={640 + i * 230} w={840} h={200} bg={L[c.k]} r={32} anim={slap(at(b, 2 + i), 0, [-1.5, 1, -0.8][i])}>
              <div style={{display: 'flex', alignItems: 'center', height: '100%', padding: '0 30px', gap: 26}}>
                <LayerIcon k={c.k} f={f} />
                <div>
                  <Tx size={58} style={{display: 'block'}}>
                    {c.k === 'harness' ? 'Harness' : c.k === 'loop' ? 'Loop' : 'Graph'} · {c.t}
                  </Tx>
                  <Tx size={32} w={800} style={{display: 'block', marginTop: 6}}>
                    {c.s}
                  </Tx>
                </div>
              </div>
            </CardP>
          );
        })}

      {/* beat 5: nesting — model inside a loop, the loop is one node of a graph, the graph runs inside the harness */}
      {span(b, 5) && <Nest b={b} f={f} />}
    </Stage>
  );
};

export const LayerIcon: React.FC<{k: 'harness' | 'loop' | 'graph'; f: number; s?: number}> = ({k, f, s = 120}) => {
  if (k === 'harness')
    return (
      <svg width={s} height={s} viewBox="0 0 100 100" strokeLinejoin="round">
        <rect x="8" y="14" width="84" height="74" rx="12" fill="#fff" stroke={S.ink} strokeWidth="7" />
        <rect x="8" y="14" width="84" height="18" rx="8" fill={S.ink} />
        <rect x="20" y="44" width="26" height="14" rx="4" fill={S.lemon} stroke={S.ink} strokeWidth="4" />
        <rect x="54" y="44" width="26" height="14" rx="4" fill={S.mint} stroke={S.ink} strokeWidth="4" />
        <rect x="20" y="66" width="60" height="12" rx="4" fill={S.lilac} stroke={S.ink} strokeWidth="4" />
      </svg>
    );
  if (k === 'loop')
    return (
      <svg width={s} height={s} viewBox="0 0 100 100" strokeLinecap="round" style={{transform: `rotate(${f * 2}deg)`}}>
        <path d="M50 14 A36 36 0 1 1 18 32" fill="none" stroke={S.ink} strokeWidth="10" />
        <polygon points="50,2 50,28 68,15" fill={S.ink} transform="rotate(-8 50 14)" />
      </svg>
    );
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" strokeLinecap="round">
      <line x1="24" y1="26" x2="74" y2="30" stroke={S.ink} strokeWidth="6" />
      <line x1="24" y1="26" x2="34" y2="76" stroke={S.ink} strokeWidth="6" />
      <line x1="74" y1="30" x2="34" y2="76" stroke={S.ink} strokeWidth="6" />
      <line x1="74" y1="30" x2="80" y2="78" stroke={S.ink} strokeWidth="6" />
      {[
        [24, 26],
        [74, 30],
        [34, 76],
        [80, 78],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="12" fill={i === 0 ? S.lemon : '#fff'} stroke={S.ink} strokeWidth="6" />
      ))}
    </svg>
  );
};

const Nest: React.FC<{b: number[]; f: number}> = ({b, f}) => {
  const t0 = at(b, 5);
  const g = ease(t0, 40, 60); // graph appears
  const h = ease(t0, 90, 110); // harness box appears
  return (
    <>
      {/* harness box */}
      <At x={540} y={880} anim={{opacity: h, transform: `scale(${0.9 + 0.1 * h})`}}>
        <div style={{width: 860, height: 760, borderRadius: 50, background: L.harness, border: `7px solid ${S.ink}`, boxShadow: '0 0 0 6px #fff'}} />
      </At>
      {h > 0 && (
        <TagP x={300} y={548} bg={S.white} size={36} anim={slap(t0, 96, -3)}>
          Harness
        </TagP>
      )}
      {/* graph: three nodes + edges */}
      <At x={540} y={905} anim={{opacity: g}}>
        <div style={{width: 760, height: 560, borderRadius: 40, background: L.graph, border: `6px solid ${S.ink}`}} />
      </At>
      {g > 0 && (
        <TagP x={780} y={668} bg={S.white} size={32} anim={slap(t0, 44, 3)}>
          Graph
        </TagP>
      )}
      <Arr x1={300} y1={980} x2={440} y2={980} p={ease(t0, 54, 70)} w={7} />
      <Arr x1={660} y1={980} x2={790} y2={980} p={ease(t0, 60, 76)} w={7} />
      {g > 0 && (
        <>
          <Pin x={230} y={980} r={22} anim={slap(t0, 48, -2)}>
            <Node label="复现" w={130} h={80} size={30} />
          </Pin>
          <Pin x={860} y={980} r={22} anim={slap(t0, 52, 2)}>
            <Node label="验证" w={130} h={80} size={30} />
          </Pin>
        </>
      )}
      {/* the loop node with the model inside */}
      <At x={550} y={980} anim={slap(t0, 0, 0)}>
        <div style={{position: 'relative', width: 230, height: 230}}>
          <svg width={230} height={230} viewBox="0 0 100 100" style={{position: 'absolute', inset: 0}}>
            <circle cx="50" cy="50" r="45" fill={L.loop} stroke={S.ink} strokeWidth="4" />
            <g transform={`rotate(${f * 3} 50 50)`}>
              <path d="M50 12 A38 38 0 1 1 20 26" fill="none" stroke={S.ink} strokeWidth="4" strokeLinecap="round" />
              <polygon points="50,5 50,19 60,12" fill={S.ink} />
            </g>
          </svg>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Pill bg="#fff" size={34}>
              模型
            </Pill>
          </div>
        </div>
      </At>
      <TagP x={550} y={1170} bg={S.white} size={30} anim={slap(t0, 12, -1)}>
        Loop（Graph 上的一个节点）
      </TagP>
    </>
  );
};

// ------------------------------------------------------------------ ask
const QS = [
  {q: '它能完成这项工作吗？', k: 'harness' as const},
  {q: '它证明做完了吗？', k: 'loop' as const},
  {q: '接下来该走哪一步？', k: 'graph' as const},
];
export const Ask: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const ticket = at(b, 3) >= 0;
  return (
    <Stage dark>
      <Title y={405} size={76} anim={slap(at(b, ticket ? 3 : 0), 0, -1.5)}>
        {ticket ? '贯穿全片的例子' : '按顺序问三句'}
      </Title>
      {!ticket &&
        QS.map((q, i) => {
          const s0 = i === 0 ? at(b, 0) : at(b, 1) - (i === 1 ? 0 : -50);
          if (s0 < 0) return null;
          const ans = i === 0 ? '是' : i === 1 ? '否' : '';
          return (
            <React.Fragment key={i}>
              <CardP x={600} y={600 + i * 200} w={720} h={160} r={30} anim={slap(s0, i === 0 ? 20 : 0, [-1, 1, -0.5][i])}>
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 26px'}}>
                  <Tx size={42}>{q.q}</Tx>
                  <LayerChip k={q.k} size={34} />
                </div>
              </CardP>
              {at(b, 2) >= 0 && ans && (
                <At x={160} y={600 + i * 200}>
                  <div style={slap(at(b, 2), i * 14, -8)}>
                    <Mark ok={ans === '是'} s={84} />
                  </div>
                </At>
              )}
            </React.Fragment>
          );
        })}
      {span(b, 2, 3) && (
        <>
          <TagP x={560} y={1100} bg={S.tomato} color="#fff" size={40} anim={slap(at(b, 2), 30, -2)}>
            第一个「否」= 下一步该修的层
          </TagP>
          <TagP x={560} y={1230} bg={S.white} size={34} anim={slap(at(b, 2), 70, 1.5)}>
            改错了层：白耗一整周
          </TagP>
        </>
      )}
      {ticket && (
        <>
          <Pin x={540} y={720} r={26} anim={slap(at(b, 3), 0, -1.5)}>
            <Ticket w={820} />
          </Pin>
          <ClawdAt x={270} y={1080 + bob(f, 5, 40)} s={230} pose={{arms: 'down', eyes: 'left'}} anim={slap(at(b, 3), 30, -3)} />
          <Pin x={560} y={1090} anim={slap(at(b, 3), 40, 4)}>
            <div style={{transform: `rotate(${wiggle(f, 6, 30)}deg)`}}>
              <Mail s={150} bg={S.peach} />
            </div>
          </Pin>
          <Pin x={640} y={1040} anim={slap(at(b, 3), 52, 0)}>
            <Cross s={80} />
          </Pin>
          <TagP x={800} y={1220} bg={S.white} size={30} anim={slap(at(b, 3), 60, 2)}>
            一个团队 · 一个仓库 · 一个 Agent
          </TagP>
        </>
      )}
    </Stage>
  );
};
