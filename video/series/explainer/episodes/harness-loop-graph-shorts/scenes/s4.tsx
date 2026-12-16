// graphintro · graphrules · gates · which · outro — the path between steps, the gates, which layer broke, and the four steps.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {
  Arr, At, Bubble, CardP, Clawd, ClawdAt, CodeCard, Confetti, Cross, Diamond, Dot, FONT_MONO, GrokBot, L, LayerChip, Lock, Mark, MuseChar, Node, NoBox, Packet, Pill, PillP, Pin, Rows, S,
  Stage, Stamp, Strike, TagP, Title, Tx, Wall, Zzz, at, bob, clamp, ease, fade, grow, lerp, out, peel, slap, span, wiggle,
} from './kit';

// ------------------------------------------------------------------ graphintro
const STEPS = ['修 Bug', '查注册和邀请邮件是否共用一个函数', '更新文档'];
export const GraphIntro: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const title = span(b, 5) ? 'Loop = 单节点 + 自环' : span(b, 4) ? 'Graph 的五个部件' : span(b, 3) ? '轮到 Graph' : span(b, 1) ? '一个上下文串到底' : '问题单不止一步';
  const tkey = span(b, 5) ? 5 : span(b, 4) ? 4 : span(b, 3) ? 3 : span(b, 1) ? 1 : 0;
  return (
    <Stage>
      <Title y={405} size={76} anim={slap(at(b, tkey), 0, -1.5)}>
        {title}
      </Title>
      {span(b, 0, 3) && (
        <>
          {/* one big context bubble with Clawd doing everything in order */}
          {at(b, 1) >= 0 && (
            <At x={540} y={830} anim={grow(at(b, 1), 0, 0.8)}>
              <div style={{width: 900, height: 700, borderRadius: 60, background: '#FCE3D8', border: `7px dashed ${S.ink}`}} />
            </At>
          )}
          {at(b, 1) >= 0 && (
            <TagP x={250} y={500} bg={S.white} size={30} anim={slap(at(b, 1), 6, -4)}>
              同一个上下文
            </TagP>
          )}
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <PillP x={600} y={620 + i * 150} bg={at(b, 1) >= 0 && Math.floor((at(b, 1) - 20) / 40) === i ? S.yellow : '#fff'} size={i === 1 ? 32 : 38} anim={slap(at(b, 0), 6 + i * 10, [-1, 1, -1][i])}>
                {`${i + 1}. ${s}`}
              </PillP>
              {i < 2 && at(b, 1) >= 0 && <Arr x1={600} y1={660 + i * 150} x2={600} y2={730 + i * 150} p={ease(at(b, 1), 20 + i * 40, 34 + i * 40)} w={7} />}
            </React.Fragment>
          ))}
          {at(b, 1) >= 0 && <ClawdAt x={180} y={720 + Math.min(2, Math.max(0, Math.floor((at(b, 1) - 20) / 40))) * 150} s={150} pose={{arms: 'up'}} hop anim={slap(at(b, 1), 0, -3)} />}
          {span(b, 1, 2) && (
            <TagP x={600} y={1110} bg={S.peach} size={32} anim={slap(at(b, 1), 70, 1)}>
              第二步顺着第一步的笔记复读
            </TagP>
          )}
          {span(b, 2, 3) && (
            <>
              {['慢 · 串行', '只有一种视角', '自己给自己打分'].map((t, i) => (
                <PillP key={t} x={[260, 540, 820][i]} y={1130} bg={S.tomato} color="#fff" size={30} anim={slap(at(b, 2), i * 10, [-3, 2, -2][i])}>
                  {t}
                </PillP>
              ))}
              <TagP x={540} y={1270} bg={S.yellow} size={36} anim={slap(at(b, 2), 50, -1)}>
                问题出在步骤和步骤之间
              </TagP>
            </>
          )}
        </>
      )}
      {span(b, 3, 4) && <StepsApart t0={at(b, 3)} f={f} />}
      {span(b, 4, 5) && <FiveParts t0={at(b, 4)} f={f} />}
      {span(b, 5) && <LoopIsNode t0={at(b, 5)} f={f} />}
    </Stage>
  );
};
/** beat 3: the same three steps, each in its own context bubble, wired through a router (Grok Bot). */
const StepsApart: React.FC<{t0: number; f: number}> = ({t0, f}) => {
  const P = [
    {x: 250, y: 640, t: '修 Bug', who: 'clawd'},
    {x: 800, y: 640, t: '查邀请邮件', who: 'felipe'},
    {x: 540, y: 1120, t: '更新文档', who: 'todd'},
  ];
  return (
    <>
      {P.map((p, i) => (
        <React.Fragment key={p.t}>
          <At x={p.x} y={p.y} anim={grow(t0, i * 8, 0.6)}>
            <div style={{width: 300, height: 250, borderRadius: 120, background: '#FCE3D8', border: `6px dashed ${S.ink}`}} />
          </At>
          <Pin x={p.x} y={p.y - 30 + bob(f, 4, 34, i * 11)} anim={slap(t0, 6 + i * 8, [-3, 3, -2][i])}>
            {p.who === 'clawd' ? <Clawd size={130} pose={{arms: 'up'}} /> : <Dot who={p.who as 'felipe' | 'todd'} w={120} />}
          </Pin>
          <PillP x={p.x} y={p.y + 80} bg="#fff" size={28} anim={slap(t0, 12 + i * 8, 0)}>
            {p.t}
          </PillP>
        </React.Fragment>
      ))}
      <Arr x1={470} y1={840} x2={360} y2={720} p={ease(t0, 30, 42)} w={7} />
      <Arr x1={610} y1={840} x2={690} y2={720} p={ease(t0, 36, 48)} w={7} />
      <TagP x={700} y={915} bg={S.white} size={26} anim={slap(t0, 40, 2)}>
        分诊
      </TagP>
      <Arr x1={540} y1={960} x2={540} y2={1000} p={ease(t0, 42, 52)} w={7} />
      <Pin x={540} y={880} anim={slap(t0, 24, 0)}>
        <Diamond s={160}>
          <GrokBot shape="circle" s={70} look={[0, -4]} />
        </Diamond>
      </Pin>
      <TagP x={540} y={1290} bg={L.graph} size={34} anim={slap(t0, 56, -1)}>
        Graph：管步骤和步骤之间
      </TagP>
    </>
  );
};
const FiveParts: React.FC<{t0: number; f: number}> = ({t0, f}) => (
  <>
    <Pin x={210} y={700} r={22} anim={slap(t0, 0, -2)}>
      <Node label="复现" w={170} h={84} />
    </Pin>
    <Arr x1={300} y1={700} x2={430} y2={700} p={ease(t0, 14, 26)} w={7} />
    <Pin x={540} y={700} anim={slap(t0, 20, 0)}>
      <Diamond s={150}>
        <GrokBot shape="circle" s={64} />
      </Diamond>
    </Pin>
    <Arr x1={620} y1={680} x2={760} y2={600} p={ease(t0, 30, 42)} w={7} />
    <Arr x1={620} y1={720} x2={760} y2={800} p={ease(t0, 34, 46)} w={7} />
    <Pin x={860} y={590} r={22} anim={slap(t0, 40, 2)}>
      <Node label="修复" w={170} h={84} />
    </Pin>
    <Pin x={860} y={810} r={22} anim={slap(t0, 44, -2)}>
      <Node label="查文档" w={170} h={84} />
    </Pin>
    <Pin x={860} y={980} anim={slap(t0, 56, 3)}>
      <Lock s={90} />
    </Pin>
    {[
      ['节点', '边界明确的单步任务', S.white],
      ['边', '真实的依赖关系', S.white],
      ['状态', '步骤之间留下的数据', S.lemon],
      ['路由器', '选下一条边', L.graph],
      ['门控关卡', '要凭证才能过', S.peach],
    ].map(([k, v, c], i) => (
      <PillP key={k} x={i < 3 ? 300 : 720} y={i < 3 ? 900 + i * 120 : 1140 + (i - 3) * 120} bg={c} size={30} anim={slap(t0, 60 + i * 8, (i % 2) * 2 - 1)}>
        {`${k}：${v}`}
      </PillP>
    ))}
  </>
);
const LoopIsNode: React.FC<{t0: number; f: number}> = ({t0, f}) => {
  const many = ease(t0, 70, 90);
  return (
    <>
      <Pin x={lerp(540, 240, many)} y={lerp(800, 880, many)} r={24} anim={slap(t0, 0, 0)}>
        <Node label="修复" w={180} h={90} bg={L.loop} />
      </Pin>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {(() => {
          const x = lerp(540, 240, many);
          const y = lerp(800, 880, many);
          const p = ease(t0, 10, 30);
          return (
            <g>
              <path d={`M${x + 60} ${y - 45} C ${x + 160} ${y - 200}, ${x - 160} ${y - 200}, ${x - 60} ${y - 52}`} fill="none" stroke={S.ink} strokeWidth="8" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
              {p > 0.95 && <polygon points={`${x - 60},${y - 46} ${x - 88},${y - 84} ${x - 50},${y - 88}`} fill={S.ink} stroke={S.ink} strokeWidth="3" strokeLinejoin="round" />}
            </g>
          );
        })()}
      </svg>
      {many > 0 && (
        <>
          {[540, 840].map((x, i) => (
            <Pin key={x} x={x} y={880} r={24} anim={slap(t0, 74 + i * 8, 0)}>
              <Node label={i ? '审查' : '验证'} w={180} h={90} bg={L.loop} />
            </Pin>
          ))}
          <Arr x1={335} y1={880} x2={445} y2={880} p={ease(t0, 84, 96)} w={8} color={S.purple} />
          <Arr x1={635} y1={880} x2={745} y2={880} p={ease(t0, 90, 102)} w={8} color={S.purple} />
        </>
      )}
      <TagP x={540} y={1080} bg={S.white} size={34} anim={slap(t0, 30, -1)}>
        一个 Loop = 一个节点 + 指回自己的箭头
      </TagP>
      {many > 0 && (
        <TagP x={540} y={1220} bg={L.graph} size={36} anim={slap(t0, 100, 1)}>
          Graph 把多个 Loop 串起来交接
        </TagP>
      )}
    </>
  );
};

// ------------------------------------------------------------------ graphrules
export const GraphRules: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const title = span(b, 6) ? '副作用放在暂停后' : span(b, 5) ? '汇聚规则' : span(b, 3) ? '边就是契约' : span(b, 1) ? '提前启动测试' : '四种基本形态';
  const tkey = span(b, 6) ? 6 : span(b, 5) ? 5 : span(b, 3) ? 3 : span(b, 1) ? 1 : 0;
  return (
    <Stage dark>
      <Title y={405} size={76} anim={slap(at(b, tkey), 0, -1.5)}>
        {title}
      </Title>
      {span(b, 0, 1) && <FourShapes t0={at(b, 0)} f={f} />}
      {span(b, 1, 3) && <EarlyStart b={b} />}
      {span(b, 3, 5) && <EdgeContract b={b} f={f} />}
      {span(b, 5, 6) && <FanIn t0={at(b, 5)} f={f} />}
      {span(b, 6) && <PauseOrder t0={at(b, 6)} />}
    </Stage>
  );
};
const MiniShape: React.FC<{kind: number}> = ({kind}) => {
  const c = (x: number, y: number, fill = '#fff') => <circle cx={x} cy={y} r="17" fill={fill} stroke={S.ink} strokeWidth="5" />;
  const ln = (x1: number, y1: number, x2: number, y2: number) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={S.ink} strokeWidth="5" />;
  return (
    <svg width={300} height={150} viewBox="0 0 300 150">
      {kind === 0 && (
        <>
          {ln(40, 75, 260, 75)}
          {c(40, 75, S.lemon)}
          {c(150, 75)}
          {c(260, 75)}
        </>
      )}
      {kind === 1 && (
        <>
          {ln(50, 75, 240, 25)}
          {ln(50, 75, 240, 75)}
          {ln(50, 75, 240, 125)}
          {c(50, 75, L.graph)}
          {c(240, 25)}
          {c(240, 75)}
          {c(240, 125)}
        </>
      )}
      {kind === 2 && (
        <>
          {ln(30, 75, 150, 25)}
          {ln(30, 75, 150, 75)}
          {ln(30, 75, 150, 125)}
          {ln(150, 25, 270, 75)}
          {ln(150, 75, 270, 75)}
          {ln(150, 125, 270, 75)}
          {c(30, 75, S.lemon)}
          {c(150, 25)}
          {c(150, 75)}
          {c(150, 125)}
          {c(270, 75, S.mint)}
        </>
      )}
      {kind === 3 && (
        <>
          <path d="M80 75 L220 75 M220 75 C 220 10, 80 10, 80 60" fill="none" stroke={S.ink} strokeWidth="5" />
          {c(80, 75)}
          {c(220, 75, S.lemon)}
        </>
      )}
    </svg>
  );
};
const FourShapes: React.FC<{t0: number; f: number}> = ({t0}) => {
  const items = [
    ['串行链', '复现 → 修复 → 验证'],
    ['路由器', '分诊：缺陷去复现\n咨询去查文档'],
    ['并行分发再汇聚', '验证同时跑：单测、E2E\nLint、类型检查'],
    ['循环回路', '修复 ⇄ 验证，最多 3 次'],
  ];
  return (
    <>
      {items.map(([k, v], i) => (
        <CardP key={k} x={i % 2 ? 770 : 310} y={690 + Math.floor(i / 2) * 380} w={400} h={350} r={30} bg="#fff" anim={slap(t0, i * 10, [-2, 2, 1, -1][i])}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '18px 16px', gap: 8}}>
            <Tx size={38}>{k}</Tx>
            <MiniShape kind={i} />
            <Tx size={25} w={800} style={{whiteSpace: 'pre-line', textAlign: 'center', lineHeight: 1.3}}>
              {v}
            </Tx>
          </div>
        </CardP>
      ))}
      <TagP x={540} y={1300} bg={S.yellow} size={32} anim={slap(t0, 60, -1)}>
        #3107 四种全用上了
      </TagP>
    </>
  );
};
const EarlyStart: React.FC<{b: number[]}> = ({b}) => {
  const t1 = at(b, 1);
  const t2 = at(b, 2);
  const cutA = ease(t2, 14, 26);
  return (
    <>
      <Pin x={260} y={720} r={22} anim={slap(t1, 0, -2)}>
        <Node label="A · 修复" w={210} h={90} bg={L.loop} />
      </Pin>
      <Pin x={800} y={600} r={22} anim={slap(t1, 8, 2)}>
        <Node label="B · 查邀请邮件" w={280} h={90} />
      </Pin>
      <Pin x={800} y={860} r={22} anim={slap(t1, 14, -1)}>
        <Node label="B · 开 PR" w={220} h={90} />
      </Pin>
      <Arr x1={365} y1={700} x2={650} y2={610} p={ease(t1, 18, 30)} w={8} op={1 - cutA} />
      <Arr x1={365} y1={745} x2={685} y2={850} p={ease(t1, 22, 34)} w={8} color={t2 >= 0 ? S.green : S.ink} />
      {span(b, 1, 2) && (
        <Pin x={540} y={1100} r={30} anim={slap(t1, 30, -1)}>
          <Bubble w={820} size={38} tail="bl">
            B 在 A 做完之前就启动，会坏什么？
          </Bubble>
        </Pin>
      )}
      {t2 >= 0 && (
        <>
          <At x={530} y={655}>
            <div style={{opacity: ease(t2, 6, 12)}}>
              <Tx size={60} color={S.yellow}>
                ✂
              </Tx>
            </div>
          </At>
          <TagP x={800} y={505} bg={S.white} size={28} anim={slap(t2, 24, 2)}>
            不会坏 → 改成并行
          </TagP>
          <TagP x={540} y={1000} bg={S.green} color="#fff" size={30} anim={slap(t2, 40, -2)}>
            真依赖：开 PR 要等修复完成
          </TagP>
          <TagP x={540} y={1260} bg={S.white} size={30} anim={slap(t2, 50, 1)}>
            大多数箭头只是画图的习惯
          </TagP>
        </>
      )}
    </>
  );
};
const EdgeContract: React.FC<{b: number[]; f: number}> = ({b, f}) => {
  const t3 = at(b, 3);
  const t4 = at(b, 4);
  const blocked = t4 >= 0;
  const pt = blocked ? Math.min(0.5, clamp((t4 - 4) / 30) * 0.5) : clamp(((t3 - 20) % 80) / 70);
  return (
    <>
      <Pin x={200} y={760} r={22} anim={slap(t3, 0, -2)}>
        <Node label="分诊" w={170} h={90} />
      </Pin>
      <Pin x={880} y={760} r={22} anim={slap(t3, 6, 2)}>
        <Node label="修复" w={170} h={90} bg={L.loop} />
      </Pin>
      <Arr x1={290} y1={760} x2={790} y2={760} p={ease(t3, 10, 24)} w={8} color={blocked ? S.tomato : '#fff'} />
      {/* the typed object travelling along the edge */}
      <At x={lerp(300, 780, pt)} y={585}>
        <div style={{transform: `rotate(${wiggle(f, 2, 20)}deg)`}}>
          <CodeCard
            w={340}
            size={22}
            name="TaskContract"
            lines={['goal: …', 'inputs: …', 'outputs: PR', 'constraints: …', blocked ? {t: 'done_when: ∅', c: S.tomato} : 'done_when: […]']}
          />
        </div>
      </At>
      {!blocked && (
        <>
          <Pin x={540} y={1000} r={20} anim={slap(t3, 40, -2)}>
            <NoBox p={ease(t3, 60, 72)} size={32}>
              自由文本：「大概是这么回事……」
            </NoBox>
          </Pin>
          <TagP x={540} y={1150} bg={S.yellow} size={34} anim={slap(t3, 70, 1)}>
            传带类型的对象，在代码里校验
          </TagP>
        </>
      )}
      {blocked && (
        <>
          <At x={540} y={790}>
            <Stamp f={t4 - 30} size={48} rot={-6}>
              缺完成条件 · 拦下
            </Stamp>
          </At>
          <TagP x={540} y={1010} bg={S.white} size={36} anim={slap(t4, 40, -1)}>
            一个 Token 都不浪费
          </TagP>
          <TagP x={540} y={1150} bg={L.graph} size={32} anim={slap(t4, 56, 1)}>
            管道交给代码，判断交给模型
          </TagP>
        </>
      )}
    </>
  );
};
const FanIn: React.FC<{t0: number; f: number}> = ({t0, f}) => {
  const who = ['felipe', 'alfred', 'iggy'] as const;
  return (
    <>
      <Pin x={170} y={800} r={22} anim={slap(t0, 0, -2)}>
        <Node label="分发" w={130} h={80} size={30} />
      </Pin>
      {who.map((w, i) => (
        <React.Fragment key={w}>
          <Arr x1={240} y1={800} x2={360} y2={600 + i * 200} p={ease(t0, 6 + i * 4, 18 + i * 4)} w={6} />
          <Pin x={440} y={600 + i * 200 + bob(f, 4, 30, i * 9)} anim={slap(t0, 10 + i * 6, [-3, 2, -2][i])}>
            <div style={{position: 'relative'}}>
              <Dot who={w} w={140} />
              {i === 2 && (
                <div style={{position: 'absolute', right: -60, top: -40}}>
                  <Zzz size={40} f={f} />
                </div>
              )}
            </div>
          </Pin>
          {i < 2 && <Arr x1={520} y1={600 + i * 200} x2={580} y2={760} p={ease(t0, 24 + i * 4, 34 + i * 4)} w={6} />}
        </React.Fragment>
      ))}
      <TagP x={440} y={1120} bg={S.white} size={26} anim={slap(t0, 30, 2)}>
        这个超时了
      </TagP>
      <Pin x={775} y={790} r={26} anim={slap(t0, 36, 1)}>
        <Rows
          w={360}
          size={28}
          leftW={130}
          rows={[
            ['全票通过', '都得过'],
            ['任一胜出', '先达标的'],
            ['多数仲裁', 'N 个里 K 个'],
            ['全量汇总', '收齐标缺'],
          ]}
          show={Math.floor(clamp((t0 - 40) / 60) * 4 + 0.999)}
        />
      </Pin>
      <TagP x={540} y={1260} bg={S.yellow} size={34} anim={slap(t0, 80, -1)}>
        派出去之前，先定好怎么汇聚
      </TagP>
    </>
  );
};
const PauseOrder: React.FC<{t0: number}> = ({t0}) => {
  const resumed = ease(t0, 70, 80);
  return (
    <>
      <CardP x={540} y={680} w={860} h={300} bg="#fff" r={30} anim={slap(t0, 0, -1)}>
        <div style={{padding: '16px 26px'}}>
          <Tx size={34} color={S.tomato} style={{display: 'block'}}>
            ✗ 错误顺序
          </Tx>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 14}}>
            <Pill bg={S.peach} size={30} mono>
              open_pr()
            </Pill>
            <Tx size={36}>→</Tx>
            <Pill bg={S.grey} size={30}>
              暂停等批准
            </Pill>
            <Tx size={36}>→</Tx>
            <Pill bg={S.lemon} size={30}>
              恢复重跑
            </Pill>
          </div>
          <div style={{display: 'flex', gap: 14, marginTop: 18, opacity: resumed}}>
            {[0, 1].map((i) => (
              <div key={i} style={{background: S.tomato, border: `4px solid ${S.ink}`, borderRadius: 14, padding: '4px 16px', transform: `rotate(${i ? 4 : -3}deg)`}}>
                <Tx size={30} color="#fff">
                  PR #{i ? 'B' : 'A'}
                </Tx>
              </div>
            ))}
            <Tx size={32} style={{alignSelf: 'center'}}>
              开出两个 PR
            </Tx>
          </div>
        </div>
      </CardP>
      <CardP x={540} y={1040} w={860} h={250} bg={S.mint} r={30} anim={slap(t0, 90, 1)}>
        <div style={{padding: '16px 26px'}}>
          <Tx size={34} color="#178A43" style={{display: 'block'}}>
            ✓ 正确顺序
          </Tx>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 14}}>
            <Pill bg={S.grey} size={30}>
              暂停等批准
            </Pill>
            <Tx size={36}>→</Tx>
            <Pill bg="#fff" size={30} mono>
              open_pr()
            </Pill>
          </div>
        </div>
      </CardP>
      <TagP x={540} y={1260} bg={S.white} size={30} anim={slap(t0, 110, -1)}>
        中断恢复时，被打断的那一步通常从头重跑
      </TagP>
    </>
  );
};

// ------------------------------------------------------------------ gates
export const Gates: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const tiers = at(b, 3) >= 0;
  const title = tiers ? '按回滚代价设门控' : span(b, 2) ? '人是最贵的节点' : span(b, 1) ? '每个节点独立上下文' : '怎么切节点';
  const tkey = tiers ? 3 : span(b, 2) ? 2 : span(b, 1) ? 1 : 0;
  return (
    <Stage>
      <Title y={405} size={76} anim={slap(at(b, tkey), 0, -1.5)}>
        {title}
      </Title>
      {span(b, 0, 1) &&
        [
          ['不同原因出错', '拆开', S.sky],
          ['答案固定', '交给代码', S.lemon],
          ['已经通过', '冻结成只读', '#D6F1FF'],
        ].map(([a, c, bg], i) => (
          <CardP key={a} x={540} y={640 + i * 220} w={860} h={180} bg={bg} r={30} anim={slap(at(b, 0), i * 24, [-1.5, 1, -1][i])}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 34px'}}>
              <Tx size={44}>{a}</Tx>
              <Tx size={46}>→ {c}</Tx>
              {i === 2 && <Tx size={50}>🧊</Tx>}
            </div>
          </CardP>
        ))}
      {span(b, 0, 1) && (
        <TagP x={540} y={1290} bg={S.white} size={30} anim={slap(at(b, 0), 70, 1)}>
          合并 · 排序 · 去重 · 计数：不花 Token
        </TagP>
      )}
      {span(b, 1, 2) && (
        <>
          <At x={330} y={830} anim={grow(at(b, 1), 0, 0.7)}>
            <div style={{width: 470, height: 520, borderRadius: 230, background: '#FCE3D8', border: `7px dashed ${S.ink}`}} />
          </At>
          {(['felipe', 'alfred', 'iggy', 'todd'] as const).map((w, i) => (
            <Pin key={w} x={250 + (i % 2) * 160} y={720 + Math.floor(i / 2) * 200 + bob(f, 3, 30, i * 7)} anim={slap(at(b, 1), i * 6, [-4, 3, -2, 4][i])}>
              <Dot who={w} w={150} />
            </Pin>
          ))}
          <TagP x={330} y={1150} bg={S.white} size={30} anim={slap(at(b, 1), 30, -2)}>
            挤在一个上下文里
          </TagP>
          <Arr x1={590} y1={830} x2={690} y2={830} p={ease(at(b, 1), 40, 52)} w={9} />
          <Pin x={830} y={820} anim={slap(at(b, 1), 56, 3)}>
            <div style={{position: 'relative', width: 200, height: 260}}>
              <div style={{position: 'absolute', left: 30, top: 120}}>
                <Clawd size={150} pose={{arms: 'down', eyes: 'closed'}} />
              </div>
              {['🎩', '👒', '🧢', '🎓'].map((h, i) => (
                <div key={h} style={{position: 'absolute', left: 52 + (i % 2) * 14, top: 74 - i * 34, fontSize: 70, transform: `rotate(${(i % 2 ? 8 : -8) + wiggle(f, 3, 20, i * 5)}deg)`}}>
                  {h}
                </div>
              ))}
            </div>
          </Pin>
          <TagP x={800} y={1080} bg={S.yellow} size={26} anim={slap(at(b, 1), 64, 2)}>
            一个 Agent 戴四顶帽子
          </TagP>
          <TagP x={540} y={1280} bg={S.white} size={30} anim={slap(at(b, 1), 80, -1)}>
            最先写下的判断，会变成所有人的共识
          </TagP>
        </>
      )}
      {span(b, 2, 3) && (
        <>
          <Pin x={540} y={760} anim={slap(at(b, 2), 0, -2)}>
            <HumanNode />
          </Pin>
          <PillP x={300} y={1010} bg={S.peach} size={36} anim={slap(at(b, 2), 20, -3)}>
            最慢
          </PillP>
          <PillP x={780} y={1010} bg={S.peach} size={36} anim={slap(at(b, 2), 26, 3)}>
            最贵
          </PillP>
          <TagP x={540} y={1180} bg={S.yellow} size={36} anim={slap(at(b, 2), 50, -1)}>
            只留在出错后没法挽回的地方
          </TagP>
        </>
      )}
      {tiers && <Tiers b={b} />}
    </Stage>
  );
};
const HumanNode: React.FC = () => (
  <svg width={260} height={260} viewBox="0 0 120 120">
    <circle cx="60" cy="60" r="56" fill={S.lemon} stroke={S.ink} strokeWidth="6" />
    <circle cx="60" cy="44" r="18" fill="#fff" stroke={S.ink} strokeWidth="6" />
    <path d="M28 96 Q30 68 60 68 Q90 68 92 96" fill="#fff" stroke={S.ink} strokeWidth="6" />
  </svg>
);
const Tiers: React.FC<{b: number[]}> = ({b}) => {
  const t3 = at(b, 3);
  const t4 = at(b, 4);
  const T = [
    {k: '一键可回滚', e: '文档、测试、单个函数', g: '检查全绿 → 自动放行', bg: S.mint, show: t3},
    {k: '清理后可回滚', e: '公共函数、鉴权、数据结构', g: '全绿 + 轨迹 + 独立复审', bg: S.lemon, show: t3 - 40},
    {k: '不可回滚', e: '数据库迁移、删数据、发邮件、动钱', g: '必须人工签字', bg: S.peach, show: t4},
  ];
  return (
    <>
      {T.map((t, i) => {
        if (t.show < 0) return null;
        return (
          <CardP key={t.k} x={540} y={600 + i * 250} w={860} h={220} bg={t.bg} r={30} anim={slap(t.show, 0, [-1, 1, -0.6][i])}>
            <div style={{padding: '16px 28px'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <Tx size={42}>{t.k}</Tx>
                <Pill bg="#fff" size={28}>
                  {t.g}
                </Pill>
              </div>
              <Tx size={30} w={800} style={{display: 'block', marginTop: 16}}>
                {t.e}
              </Tx>
            </div>
          </CardP>
        );
      })}
      {t4 >= 0 && (
        <>
          <PillP x={260} y={1290} bg="#fff" size={34} mono anim={slap(t4, 30, -3)}>
            评分 0.99
          </PillP>
          <Tx size={50} style={{position: 'absolute', left: 430, top: 1258, opacity: ease(t4, 40, 44)}}>
            →
          </Tx>
          <At x={720} y={1290}>
            <Stamp f={t4 - 50} size={46} rot={-5}>
              仍需人签字
            </Stamp>
          </At>
        </>
      )}
    </>
  );
};

// ------------------------------------------------------------------ which layer broke
const SYM: {s: string; k: 'harness' | 'loop' | 'graph'; fix: string; beat: number}[] = [
  {s: '在聊天框和终端之间复制粘贴', k: 'harness', fix: '补工具', beat: 1},
  {s: '老在重试走不通的路', k: 'harness', fix: '补记忆', beat: 1},
  {s: '说「已完成」却得你亲自查', k: 'loop', fix: '加验收', beat: 2},
  {s: '在同一个报错上烧预算', k: 'loop', fix: '设退出条件', beat: 2},
  {s: '每步都对，整体很慢', k: 'graph', fix: '调形态', beat: 3},
  {s: '一处失败，全线重跑', k: 'graph', fix: '冻结通过的节点', beat: 3},
];
export const Which: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const end = at(b, 4) >= 0;
  return (
    <Stage dark>
      <Title y={405} size={76} anim={slap(at(b, end ? 4 : 0), 0, -1.5)}>
        {end ? '表里没有 Prompt' : '到底坏在哪一层'}
      </Title>
      {span(b, 0, 1) && (
        <>
          <Arr x1={150} y1={540} x2={150} y2={1240} p={ease(at(b, 0), 10, 40)} color={S.yellow} w={10} />
          <TagP x={540} y={820} bg={S.white} size={40} anim={slap(at(b, 0), 20, -2)}>
            从上往下，找最早出现的症状
          </TagP>
          <Pin x={600} y={1060} anim={slap(at(b, 0), 40, 3)}>
            <div style={{display: 'flex', gap: 30, alignItems: 'center'}}>
              <Clawd size={160} pose={{arms: 'down', eyes: 'left'}} />
              <GrokBot shape="squircle" s={120} look={[-8, 0]} />
            </div>
          </Pin>
        </>
      )}
      {span(b, 1, 4) &&
        SYM.map((r, i) => {
          if (at(b, r.beat) < 0) return null;
          const d = (i % 2) * 20;
          return (
            <CardP key={r.s} x={540} y={560 + i * 128} w={860} h={110} r={24} anim={slap(at(b, r.beat), d, (i % 2) * 1.2 - 0.6)}>
              <div style={{display: 'flex', alignItems: 'center', height: '100%', padding: '0 18px', gap: 14}}>
                <Tx size={30} style={{flex: 1, whiteSpace: 'nowrap', overflow: 'hidden'}}>
                  {r.s}
                </Tx>
                <LayerChip k={r.k} size={26} />
                <Pill bg={S.white} size={24}>
                  {r.fix}
                </Pill>
              </div>
            </CardP>
          );
        })}
      {end && (
        <>
          <Pin x={540} y={620} r={20} anim={slap(at(b, 4), 0, -2)}>
            <NoBox p={ease(at(b, 4), 20, 34)} size={44}>
              Prompt：「注意别重复干活」
            </NoBox>
          </Pin>
          <CardP x={300} y={960} w={400} h={360} bg={S.peach} r={30} anim={slap(at(b, 4), 40, -2)}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 14, padding: 20}}>
              <Tx size={40}>Prompt</Tx>
              <Tx size={28} w={800} style={{whiteSpace: 'normal', textAlign: 'center'}}>
                下个季度的模型，换种方式理解
              </Tx>
              <Tx size={60}>🤷</Tx>
            </div>
          </CardP>
          <CardP x={780} y={960} w={400} h={360} bg={S.mint} r={30} anim={slap(at(b, 4), 60, 2)}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 14, padding: 20}}>
              <Tx size={40}>一条测试</Tx>
              <Tx size={28} w={800} style={{whiteSpace: 'normal', textAlign: 'center'}}>
                永远按同一种方式执行
              </Tx>
              <Mark ok s={70} />
            </div>
          </CardP>
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ outro
const STAIRS = [
  {n: 1, t: '1 个 Agent + 契约 + 地图', k: 'harness' as const},
  {n: 2, t: '失败测试 + 三个退出条件', k: 'loop' as const},
  {n: 3, t: '隔离墙 + 状态文件 + 轨迹', k: 'harness' as const},
  {n: 4, t: '拆节点 + 按回滚代价设门控', k: 'graph' as const},
];
export const Outro: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const steps = at(b, 3) < 0;
  const title = span(b, 5) ? '' : span(b, 4) ? '哪一层给的结论？' : span(b, 3) ? '三层各管一件事' : '四步搭起来';
  const tkey = span(b, 4) ? 4 : span(b, 3) ? 3 : 0;
  return (
    <Stage>
      {title && (
        <Title y={405} size={76} anim={slap(at(b, tkey), 0, -1.5)}>
          {title}
        </Title>
      )}
      {steps &&
        STAIRS.map((s, i) => {
          const show = i === 0 ? at(b, 0) : i === 1 ? at(b, 0) - 125 : at(b, 1) - (i - 2) * 30;
          if (show < 0) return null;
          return (
            <CardP key={s.n} x={420 + i * 70} y={1180 - i * 170} w={640} h={140} bg={L[s.k]} r={26} anim={slap(show, 0, [-1, 1, -1, 1][i])} style={{outline: span(b, 2) && i === 1 ? `9px solid ${S.tomato}` : undefined}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 18, height: '100%', padding: '0 20px'}}>
                <div style={{width: 76, height: 76, borderRadius: 76, background: S.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>
                  <Tx size={42} color="#fff">
                    {s.n}
                  </Tx>
                </div>
                <Tx size={34} style={{whiteSpace: 'normal', lineHeight: 1.2}}>
                  {s.t}
                </Tx>
              </div>
            </CardP>
          );
        })}
      {span(b, 1, 3) && (
        <TagP x={760} y={540} bg={S.white} size={28} anim={slap(at(b, 1), 40, 3)}>
          轨迹证明需要了再加
        </TagP>
      )}
      {span(b, 2, 3) && (
        <>
          <ClawdAt x={160} y={700} s={170} pose={{arms: 'up'}} hop anim={slap(at(b, 2), 0, -3)} />
          <TagP x={420} y={1290} bg={S.tomato} color="#fff" size={32} anim={slap(at(b, 2), 20, -2)}>
            做到这一步，已经强过大多数人的做法
          </TagP>
        </>
      )}
      {span(b, 3, 4) &&
        [
          ['harness', '让 Agent 能干活'],
          ['loop', '让它靠证据交卷'],
          ['graph', '让流程有条理'],
        ].map(([k, t], i) => (
          <CardP key={k} x={540} y={650 + i * 220} w={860} h={180} bg={L[k as 'harness']} r={30} anim={slap(at(b, 3), i * 12, [-1, 1, -1][i])}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 34px'}}>
              <Tx size={54}>{k === 'harness' ? 'Harness' : k === 'loop' ? 'Loop' : 'Graph'}</Tx>
              <Tx size={40}>{t}</Tx>
            </div>
          </CardP>
        ))}
      {span(b, 4, 5) && (
        <>
          <Pin x={540} y={600} r={34} anim={slap(at(b, 4), 0, -1)}>
            <Bubble w={500} size={44} tail="bl">
              已完成！
            </Bubble>
          </Pin>
          <ClawdAt x={300} y={860} s={220} pose={{arms: 'up'}} hop anim={slap(at(b, 4), 6, -3)} />
          <Pin x={560} y={880 + bob(f, 5, 36)} anim={slap(at(b, 4), 18, 2)}>
            <GrokBot shape="hexagon" s={150} look={[-10, -4]} />
          </Pin>
          <Pin x={790} y={860} anim={slap(at(b, 4), 26, -2)}>
            <Dot who="felipe" w={170} />
          </Pin>
          <Pin x={580} y={1150} anim={slap(at(b, 4), 34, 0)}>
            <div style={{display: 'flex', gap: 16}}>
              {(['harness', 'loop', 'graph'] as const).map((k) => (
                <LayerChip key={k} k={k} size={40} />
              ))}
            </div>
          </Pin>
          <Pin x={190} y={1130} anim={slap(at(b, 4), 40, 3)}>
            <MuseChar pose="bust" w={180} />
          </Pin>
        </>
      )}
      {span(b, 5) && (
        <>
          <div style={{position: 'absolute', left: -430, top: 620, width: 1080, height: 1920}}>
            <Confetti f={at(b, 5) - 10} n={14} seed={8} />
          </div>
          <div style={{position: 'absolute', left: 430, top: 620, width: 1080, height: 1920}}>
            <Confetti f={at(b, 5) - 14} n={14} seed={12} />
          </div>
          <Pin x={540} y={720} r={40} anim={slap(at(b, 5), 0, -2)}>
            <div style={{background: S.yellow, border: `7px solid ${S.ink}`, borderRadius: 40, padding: '26px 50px'}}>
              <Tx size={78} style={{display: 'block'}}>
                我是老潘
              </Tx>
              <Tx size={78} style={{display: 'block'}}>
                下期再见
              </Tx>
            </div>
          </Pin>
          <ClawdAt x={220} y={1080} s={200} wave={10} anim={slap(at(b, 5), 10, -3)} />
          <Pin x={430} y={1110} anim={slap(at(b, 5), 16, 2)}>
            <GrokBot shape="cloud" s={130} />
          </Pin>
          <Pin x={640} y={1100} anim={slap(at(b, 5), 22, -2)}>
            <Dot who="todd" w={150} />
          </Pin>
          <Pin x={860} y={1060} anim={slap(at(b, 5), 28, 3)}>
            <MuseChar pose="wave" w={220} />
          </Pin>
        </>
      )}
    </Stage>
  );
};
