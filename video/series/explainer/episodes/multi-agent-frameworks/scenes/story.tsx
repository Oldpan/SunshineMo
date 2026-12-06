// The non-profile scenes: hook (light), what (dark), same (light), diff (dark), pick (light), outro (dark).
// Beat numbers follow script.yaml.
import React from 'react';
import {useBeats, useScene} from '@atv/lib/timing';
import {BRANDS, BrandId, Card, Check, Confetti, Cross, LogoPin, Logo, ORDER, Pin, Pow, Question, S, Stage, Sweat, Tag, Title, Tx, ease, grow, lerp, peel, shakeAt, slap, wiggle} from './common';

const names = ORDER.map((k) => BRANDS[k].name);

// ------------------------------------------------------------------ 0 hook
const STAT = [
  {t: 'working', bg: S.green, c: S.white},
  {t: 'needs you', bg: S.tomato, c: S.white},
  {t: 'working', bg: S.green, c: S.white},
  {t: 'done', bg: S.sky, c: S.ink},
  {t: '谁改了它？', bg: S.yellow, c: S.ink},
];

const Win: React.FC<{i: number; f: number}> = ({i, f}) => (
  <Card w={330} h={214} r={22} bg={S.white}>
    <div style={{height: 44, background: S.grey, borderBottom: `5px solid ${S.ink}`, display: 'flex', alignItems: 'center', gap: 9, paddingLeft: 16}}>
      {[S.tomato, S.yellow, S.green].map((c) => (
        <div key={c} style={{width: 15, height: 15, borderRadius: 8, background: c, border: `3px solid ${S.ink}`}} />
      ))}
      <Tx size={22} color={S.greyDk} style={{marginLeft: 8}}>
        agent {i + 1}
      </Tx>
    </div>
    <div style={{padding: '14px 18px'}}>
      {[0.92, 0.7, 0.82].map((w, k) => (
        <div key={k} style={{height: 13, width: `${w * 100}%`, background: S.grey, borderRadius: 7, marginBottom: 14}} />
      ))}
    </div>
    <div style={{position: 'absolute', right: 14, bottom: 12, transform: i === 1 ? `scale(${1 + 0.05 * wiggle(f, 1, 14)})` : undefined}}>
      <Tag bg={STAT[i].bg} color={STAT[i].c} size={26} style={{padding: '4px 18px'}}>
        {STAT[i].t}
      </Tag>
    </div>
  </Card>
);

export const Hook: React.FC = () => {
  const b = useBeats();
  const xs = [230, 595, 960, 1325, 1690];
  const big = b[1] < 0 ? 1.55 : lerp(1.55, 1, ease(b[1], 0, 16));
  const sh = shakeAt(b[1], [22], 7);
  const title = b[3] >= 0 ? '今天讲这四个' : b[2] >= 0 ? '新工具：专门管 agent' : b[1] >= 0 ? '同时开五个呢？' : '一个 agent，盯着就行';
  const tb = b[3] >= 0 ? 3 : b[2] >= 0 ? 2 : b[1] >= 0 ? 1 : 0;
  return (
    <Stage bg={S.lemon} shake={sh}>
      <Title y={150} size={104} anim={slap(b[tb], 0, tb % 2 ? 2 : -2)}>
        {title}
      </Title>
      {/* windows */}
      {xs.map((x, i) => {
        const d = i === 2 ? 0 : i * 5;
        const bi = i === 2 ? 0 : 1;
        const anim = slap(b[bi], d, i % 2 ? 2.5 : -2.5, 1.5);
        const pl = peel(b[2], i * 3, (i - 2) * 60, -420, (i - 2) * 6);
        return (
          <Pin key={i} r={22} x={x} y={i === 2 && b[1] < 0 ? 480 : 520} anim={{...anim, transform: `${anim.transform} ${pl.transform}`, opacity: Math.min(Number(anim.opacity ?? 1), Number(pl.opacity ?? 1))}}>
            <div style={{transform: `scale(${i === 2 ? big : 1})`}}>
              <Win i={i} f={b[1]} />
            </div>
          </Pin>
        );
      })}
      {b[1] >= 0 && b[2] < 0 && (
        <>
          <Pin x={150} y={330} anim={slap(b[1], 26, -10, 2)}>
            <Question s={120} bg={S.pink} />
          </Pin>
          <Pin x={1780} y={340} anim={slap(b[1], 38, 10, 2)}>
            <Question s={150} />
          </Pin>
          <Pin x={960} y={740} anim={slap(b[1], 50, 0, 1.6)}>
            <Sweat s={70} />
          </Pin>
        </>
      )}
      {/* the category */}
      <Pin x={960} y={320} r={32} anim={slap(b[2], 4, -2, 1.7)}>
        <Tag bg={S.white} size={64} sub="多 agent 协同框架">
          {b[3] >= 0 ? '四个常用的' : '管 agent 的工具'}
        </Tag>
      </Pin>
      {/* the four */}
      {ORDER.map((k, i) => (
        <React.Fragment key={k}>
          <LogoPin id={k} x={390 + i * 380} y={600} s={190} anim={slap(b[3], 6 + i * 14, i % 2 ? 4 : -4, 1.6)} />
          <Pin x={390 + i * 380} y={748} r={19} anim={slap(b[3], 14 + i * 14, 0, 1.4)}>
            <Tag bg={BRANDS[k].color} size={38}>
              {names[i]}
            </Tag>
          </Pin>
          <Pow x={390 + i * 380} y={600} f={b[3] - 8 - i * 14} n={10} r0={110} r1={190} seed={30 + i} />
        </React.Fragment>
      ))}
      {['核心机制', '相同点', '不同点', '短板'].map((t, i) => (
        <Pin key={t} r={20} x={390 + i * 380} y={868} anim={slap(b[4], i * 12, i % 2 ? 2 : -2, 1.5)}>
          <Tag bg={[S.pink, S.mint, S.sky, S.peach][i]} size={40}>
            {t}
          </Tag>
        </Pin>
      ))}
    </Stage>
  );
};

// ------------------------------------------------------------------ 1 what they are
const PROBLEMS = ['并行不打架', '怎么隔离', '谁在等你', '人不在电脑前'];
const AGENTS: [string, string][] = [
  ['Claude Code', S.peach],
  ['Codex', S.sky],
  ['OpenCode', S.mint],
  ['Pi', S.lilac],
  ['任意 CLI agent', S.grey],
];

export const What: React.FC = () => {
  const b = useBeats();
  const gone = peel(b[3], 0, 0, -380, 0);
  const title = b[3] >= 0 ? '答案各不相同' : b[2] >= 0 ? '它们要解决四件事' : b[1] >= 0 ? '管的是现成的 agent' : '它们不是模型';
  const tb = b[3] >= 0 ? 3 : b[2] >= 0 ? 2 : b[1] >= 0 ? 1 : 0;
  return (
    <Stage dark>
      <Title y={120} size={100} anim={slap(b[tb], 0, tb % 2 ? 2 : -2)}>
        {title}
      </Title>
      <div style={{position: 'absolute', inset: 0, ...(b[3] >= 0 ? {opacity: gone.opacity, transform: gone.transform} : {})}}>
        {[
          ['不是模型', 560],
          ['不是新的编码 agent', 1360],
        ].map(([t, x], i) => (
          <Pin key={t as string} x={x as number} y={330} anim={slap(b[0], i * 22, i ? 2 : -2, 1.5)}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <Cross s={104} p={ease(b[0], 10 + i * 22, 24 + i * 22)} />
              <Tag bg={S.white} size={54}>
                {t}
              </Tag>
            </div>
          </Pin>
        ))}
        <Pin x={960} y={500} anim={grow(b[1], 0, 0.6)}>
          <div style={{display: 'flex', gap: 22, alignItems: 'center'}}>
            {AGENTS.map(([t, c], i) => (
              <div key={t} style={slap(b[1], 8 + i * 10, i % 2 ? 2 : -2, 1.4)}>
                <Tag bg={c} size={42}>
                  {t}
                </Tag>
              </div>
            ))}
          </div>
        </Pin>
      </div>
      {/* the four marks, once the problems are on the table */}
      {ORDER.map((k, i) => (
        <React.Fragment key={k}>
          <LogoPin id={k} x={390 + i * 380} y={380} s={190} anim={slap(b[3], 6 + i * 12, i % 2 ? 4 : -4, 1.6)} />
          <Pin x={390 + i * 380} y={528} r={19} anim={slap(b[3], 14 + i * 12, 0, 1.4)}>
            <Tag bg={BRANDS[k].color} size={38}>
              {names[i]}
            </Tag>
          </Pin>
        </React.Fragment>
      ))}
      {PROBLEMS.map((t, i) => (
        <Pin key={t} r={30} x={330 + i * 420} y={730} anim={slap(b[2], 18 + i * 52, i % 2 ? 1.5 : -1.5, 1.5)}>
          <Card w={390} h={150} r={30}>
            <div style={{position: 'absolute', left: 22, top: 0, bottom: 0, display: 'flex', alignItems: 'center', gap: 20}}>
              <div style={{width: 62, height: 62, borderRadius: 31, background: [S.green, S.sky, S.yellow, S.pink][i], border: `5px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Tx size={36}>{i + 1}</Tx>
              </div>
              <Tx size={40}>{t}</Tx>
            </div>
          </Card>
        </Pin>
      ))}
    </Stage>
  );
};

// ------------------------------------------------------------------ 6 same
const SAME: {beat: number; title: string; sub: string}[] = [
  {beat: 1, title: '都不卖模型', sub: '用你自己已经登录的 agent'},
  {beat: 2, title: '都支持多家 agent', sub: 'Claude Code 和 Codex 都在列表里'},
  {beat: 3, title: '都有手机端', sub: 'T3 Code · Orca · Paseo · herdr'},
  {beat: 4, title: '都在做 agent 指挥 agent', sub: '只是做法各不相同'},
];
const LIC: [BrandId, string][] = [
  ['t3', 'MIT'],
  ['orca', 'MIT'],
  ['paseo', 'Apache-2.0'],
  ['herdr', 'Apache-2.0'],
];

export const Same: React.FC = () => {
  const b = useBeats();
  return (
    <Stage>
      <Title y={118} size={104} anim={slap(b[0], 0, -2)}>
        四个项目的相同点
      </Title>
      {SAME.map((it, i) => {
        const x = i % 2 ? 1420 : 500;
        const y = i < 2 ? 360 : 640;
        return (
          <React.Fragment key={it.title}>
            <Pin x={x} y={y} r={36} anim={slap(b[it.beat], 0, i % 2 ? 1.5 : -1.5, 1.45)}>
              <Card w={840} h={226} r={36}>
                <div style={{position: 'absolute', left: 36, top: 0, bottom: 0, display: 'flex', alignItems: 'center', gap: 30}}>
                  <Check s={112} p={ease(b[it.beat], 8, 20)} />
                  <div>
                    <Tx size={54}>{it.title}</Tx>
                    <br />
                    <Tx size={32} color={S.greyDk} w={700}>
                      {it.sub}
                    </Tx>
                  </div>
                </div>
              </Card>
            </Pin>
            <Pow x={x + 300} y={y - 80} f={b[it.beat] - 6} n={10} r0={50} r1={130} color={S.green} seed={50 + i} />
          </React.Fragment>
        );
      })}
      {LIC.map(([k, t], i) => (
        <Pin key={k} x={330 + i * 420} y={868} anim={slap(b[5], i * 14, i % 2 ? 2 : -2, 1.5)}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <Logo id={k} s={88} />
            <Tag bg={t === 'MIT' ? S.sky : S.peach} size={38}>
              {t}
            </Tag>
          </div>
        </Pin>
      ))}
    </Stage>
  );
};

// ------------------------------------------------------------------ 7 diff
type Cell = [string, string];
// delay = fraction of the beat's narration at which the cell's name is spoken
const ROWS: {label: string; beats: number[]; delay: number[]; bg: string; cells: Cell[]}[] = [
  {
    label: '定位',
    beats: [1, 1, 1, 1],
    delay: [0, 0.27, 0.55, 0.78],
    bg: S.white,
    cells: [
      ['统一的界面', '控制面 · 多端同步'],
      ['并行工作台', 'worktree 为核心'],
      ['一体化环境', 'daemon + 多客户端'],
      ['终端运行时', 'core + app + 手机'],
    ],
  },
  {
    label: '协作',
    beats: [3, 3, 4, 4],
    delay: [0, 0.45, 0, 0.5],
    bg: S.white,
    cells: [
      ['交接 + MCP', 'Claude 转给 Codex'],
      ['Run · Task · worker', '文档标为实验功能'],
      ['内置 skill', '交接 / 顾问 / 委员会'],
      ['hc 命令', 'run · send · wait · read'],
    ],
  },
  {
    label: '限制',
    beats: [6, 6, 6, 6],
    delay: [0, 0.27, 0.57, 0.8],
    bg: '#FFE2DE',
    cells: [
      ['默认权限最松', '新功能先讨论'],
      ['编排是实验功能', '功能铺得很宽'],
      ['一个人维护', '插件需自担风险'],
      ['还没到 1.0', '状态靠协议上报'],
    ],
  },
];
const COLX = [470, 870, 1270, 1670];
const ROWY = [350, 560, 770];

export const Diff: React.FC = () => {
  const b = useBeats();
  const sc = useScene();
  const labelBeat = [0, 2, 5];
  return (
    <Stage dark>
      {ORDER.map((k, i) => (
        <React.Fragment key={k}>
          <LogoPin id={k} x={COLX[i] - 110} y={150} s={104} anim={slap(b[0], 4 + i * 8, i % 2 ? 3 : -3, 1.5)} />
          <Pin x={COLX[i] + 50} y={150} r={18} anim={slap(b[0], 10 + i * 8, 0, 1.4)}>
            <Tag bg={BRANDS[k].color} size={36}>
              {names[i]}
            </Tag>
          </Pin>
        </React.Fragment>
      ))}
      {ROWS.map((row, r) => (
        <React.Fragment key={row.label}>
          <Pin x={135} y={ROWY[r]} r={22} anim={slap(b[labelBeat[r]], 0, -3, 1.5)}>
            <Tag bg={r === 2 ? S.tomato : S.yellow} color={r === 2 ? S.white : S.ink} size={44} style={{padding: '12px 30px'}}>
              {row.label}
            </Tag>
          </Pin>
          {row.cells.map(([t, sub], i) => (
            <Pin key={t} r={30} x={COLX[i]} y={ROWY[r]} anim={slap(b[row.beats[i]], Math.max(0, Math.round(row.delay[i] * sc.beats[row.beats[i]].duration) - 4), (i + r) % 2 ? 1.2 : -1.2, 1.4)}>
              <Card w={384} h={168} r={30} bg={row.bg}>
                <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                  <Tx size={t.length > 12 ? 30 : t.length > 8 ? 36 : 42}>{t}</Tx>
                  <Tx size={26} color={S.greyDk} w={700} style={{marginTop: 6}}>
                    {sub}
                  </Tx>
                </div>
                <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 14, background: BRANDS[ORDER[i]].color, borderTop: `4px solid ${S.ink}`}} />
              </Card>
            </Pin>
          ))}
        </React.Fragment>
      ))}
      <Pin x={1560} y={900} r={15} anim={slap(b[6], Math.round(0.8 * sc.beats[6].duration), 2, 1.5)}>
        <Tag bg={S.grey} size={30}>
          限制一栏只引用官方自己写明的
        </Tag>
      </Pin>
    </Stage>
  );
};

// ------------------------------------------------------------------ 8 pick
const PICKS: {k: BrandId; want: string; pick: string}[] = [
  {k: 't3', want: '要一个统一、顺手的界面，多端同步', pick: 'T3 Code'},
  {k: 'orca', want: '派活、审 diff、提 PR 都在一个工具里', pick: 'Orca'},
  {k: 'paseo', want: '让 agent 自己调度 agent，手机随时看', pick: 'Paseo'},
  {k: 'herdr', want: '长在终端里，要终端不死、多机一个侧栏', pick: 'herdr'},
];

export const Pick: React.FC = () => {
  const b = useBeats();
  return (
    <Stage>
      <Title y={116} size={100} anim={slap(b[0], 0, -2)}>
        怎么选？看控制权放哪一层
      </Title>
      {PICKS.map((p, i) => (
        <Pin key={p.k} r={34} x={960} y={300 + i * 160} anim={slap(b[i + 1], 0, i % 2 ? 1 : -1, 1.4)}>
          <Card w={1640} h={132} r={34}>
            <div style={{position: 'absolute', left: 26, top: 0, bottom: 0, display: 'flex', alignItems: 'center', gap: 28}}>
              <Logo id={p.k} s={92} />
              <Tx size={46}>想要</Tx>
              <Tx size={48} color={S.purple}>
                {p.want}
              </Tx>
            </div>
            <div style={{position: 'absolute', right: 26, top: 0, bottom: 0, display: 'flex', alignItems: 'center'}}>
              <Tag bg={BRANDS[p.k].color} size={46} style={{padding: '8px 36px'}}>
                选 {p.pick}
              </Tag>
            </div>
          </Card>
        </Pin>
      ))}
      <Pin x={1440} y={890} r={17} anim={slap(b[5], 0, -3, 1.8)}>
        <Tag bg={S.grey} size={34}>
          按官方文档归纳 · 非实测
        </Tag>
      </Pin>
    </Stage>
  );
};

// ------------------------------------------------------------------ 9 outro
export const Outro: React.FC = () => {
  const b = useBeats();
  return (
    <Stage dark>
      <Title y={310} size={150} anim={slap(b[0], 0, -2, 1.7)}>
        看得清 · 管得住
      </Title>
      {ORDER.map((k, i) => (
        <LogoPin key={k} id={k} x={390 + i * 380} y={610} s={190} anim={{...slap(b[0], 14 + i * 12, i % 2 ? 4 : -4, 1.6)}} />
      ))}
      <Pin x={960} y={846} r={18} anim={slap(b[1], 0, 1, 1.5)}>
        <Tag bg={S.white} size={36}>
          资料：四个项目的官方仓库与文档 · 截至 2026 年 12 月
        </Tag>
      </Pin>
      <Confetti f={b[1] - 8} cx={960} cy={520} />
    </Stage>
  );
};

