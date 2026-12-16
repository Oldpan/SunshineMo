// Orca demo panel (light UI). Beats follow the orca scene in script.yaml:
// 2 每个任务一个 worktree · 3 并排干活 · 4 Chat⇄终端 · 5 行级批注 · 6 协调 agent 拆任务 · 7 拉起 worker ·
// 8 worker 再拉 worker · 9 实验功能 · 10 Bots 接需求 · 11 回来一个 PR
import React from 'react';
import {S, ease, lerp} from './common';
import {Act, Box, Cursor, LT, Panel, Pill, Spin, T, Term, Tick, Wire, MONO, typed} from './mock';

const P = LT;
const CLAUDE = '#c96442';

const Worktrees: React.FC<{b: number[]}> = ({b}) => {
  const cards = [
    {n: 'checkout-flow-v2', a: 'Claude Code', c: CLAUDE, f: b[2]},
    {n: 'eu-promo-checkout', a: 'Codex', c: '#0f9d6e', f: b[3]},
    {n: 'handoff-summary', a: 'Pi', c: P.accent, f: b[3] - 22},
  ];
  return (
    <>
      <T x={34} y={20} size={26} color={P.dim}>每个任务 = 一个 worktree = 一份独立目录</T>
      <Box x={30} y={196} w={210} h={120} bg={P.panel} line={P.line} op={ease(b[2], 0, 10)}>
        <T x={18} y={16} size={26} color={P.text}>acme-web</T>
        <T x={18} y={58} size={20} color={P.dim} mono>origin/main</T>
        <div style={{position: 'absolute', left: 18, top: 86}}><Pill text="base ref" bg={P.dim} size={17} /></div>
      </Box>
      {cards.map((c, i) => {
        const y = 62 + i * 150;
        const t = ease(c.f, 0, 12);
        return (
          <React.Fragment key={c.n}>
            <Wire x1={246} y1={256} x2={346} y2={y + 52} p={ease(c.f, 0, 14)} color={P.line} width={4} />
            <Box x={350 + (1 - t) * 50} y={y} w={500} h={108} bg={P.panel} line={P.line} op={t}>
              <T x={20} y={14} size={26} color={P.text} mono>⎇ {c.n}</T>
              <div style={{position: 'absolute', left: 20, top: 58, display: 'flex', alignItems: 'center', gap: 10}}>
                <Pill text={c.a} bg={c.c} size={20} />
                <Spin f={b[3] + i * 3} c={c.c} s={22} />
                <T size={20} color={P.dim}>working</T>
              </div>
              <div style={{position: 'absolute', right: 16, top: 16}}><Pill text="独立目录" bg="#ececf3" fg={P.dim} size={18} /></div>
            </Box>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: 36, top: 380, opacity: ease(b[3], 40, 54)}}><Pill text="互不踩文件" bg={S.green} size={26} /></div>
    </>
  );
};

const ChatTerm: React.FC<{b: number[]}> = ({b}) => {
  const f = b[4];
  const term = f > 56;
  return (
    <>
      <div style={{position: 'absolute', left: 34, top: 22, display: 'flex', gap: 0, border: `2px solid ${P.line}`, borderRadius: 14, overflow: 'hidden'}}>
        <div style={{padding: '8px 26px', fontSize: 24, fontWeight: 800, background: term ? P.panel : P.accent, color: term ? P.dim : '#fff'}}>Chat UI</div>
        <div style={{padding: '8px 26px', fontSize: 24, fontWeight: 800, background: term ? P.accent : P.panel, color: term ? '#fff' : P.dim}}>Terminal</div>
      </div>
      {!term ? (
        <>
          <Box x={34} y={100} w={560} h={70} bg="#ececf3" r={18} op={ease(f, 4, 14)}><T x={20} y={20} size={24} color={P.text}>把 checkout 的税率改成含税价</T></Box>
          <Box x={254} y={190} w={600} h={96} bg="#e8e3ff" r={18} op={ease(f, 20, 30)}><T x={20} y={16} size={24} color={P.text}>{'好的，我先看 tax-rules，\n再改 changelog。'}</T></Box>
        </>
      ) : (
        <Term x={34} y={100} w={820} h={230} f={f - 56} pal={P} bg="#15151b" lines={[
          {t: '> 把 checkout 的税率改成含税价', at: 0, c: '#e5e5ea'},
          {t: '● 好的，我先看 tax-rules，', at: 14, c: '#9ece6a'},
          {t: '  再改 changelog。', at: 40, c: '#9ece6a'},
        ]} size={23} />
      )}
      <T x={34} y={380} size={26} color={P.text} op={ease(f, 60, 74)}>同一段对话，来回切换，上下文不丢</T>
      <T x={34} y={420} size={22} color={P.dim} op={ease(f, 60, 74)}>任何命令行 agent 都能跑</T>
    </>
  );
};

const DIFF: [string, string, string][] = [
  ['12', ' ', 'const total = items.reduce(sum)'],
  ['13', '-', 'const rate = region.taxRate'],
  ['13', '+', 'const rate = region?.taxRate ?? 0'],
  ['14', ' ', 'return total * (1 + rate)'],
];
const Annotate: React.FC<{b: number[]}> = ({b}) => {
  const f = b[5];
  return (
    <>
      <T x={34} y={20} size={26} color={P.dim}>Review · 在 diff 的某一行写批注</T>
      <Box x={34} y={64} w={560} h={190} bg="#15151b" r={12} style={{overflow: 'hidden'}}>
        {DIFF.map(([n, m, t], i) => (
          <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 10 + i * 42, height: 38, background: m === '+' ? 'rgba(52,211,153,0.2)' : m === '-' ? 'rgba(248,113,113,0.2)' : 'transparent', fontFamily: MONO, fontSize: 19, color: '#e5e5ea', display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 12, outline: i === 2 && f > 18 ? `3px solid ${S.yellow}` : undefined}}>
            <span style={{color: '#777'}}>{n}</span>
            <span style={{color: m === '+' ? '#34d399' : m === '-' ? '#f87171' : '#777'}}>{m}</span>
            <span>{t}</span>
          </div>
        ))}
      </Box>
      <Box x={110} y={278} w={460} h={80} bg="#fff6c9" line={S.yellow} r={12} op={ease(f, 16, 26)}>
        <T x={16} y={12} size={22} color="#6a5a00">批注 · 第 13 行</T>
        <T x={16} y={42} size={24} color="#33300a">{typed('这里要处理 region 为空', f - 22, 16)}</T>
      </Box>
      <Wire x1={330} y1={362} x2={330} y2={410} p={ease(f, 52, 66)} color={P.accent} width={5} />
      <Pill text="发回给 agent" bg={P.accent} size={22} style={{position: 'absolute', left: 350, top: 372, opacity: ease(f, 54, 64)}} />
      <Box x={110} y={416} w={460} h={70} bg="#e8e3ff" r={16} op={ease(f, 66, 78)}>
        <div style={{position: 'absolute', left: 16, top: 18, display: 'flex', alignItems: 'center', gap: 10}}>
          <Tick c={P.green} s={26} />
          <T size={23} color={P.text}>收到，已按批注修改</T>
        </div>
      </Box>
    </>
  );
};

const Orchestrate: React.FC<{b: number[]}> = ({b}) => (
  <>
    <Box x={250} y={14} w={400} h={92} bg={P.panel} line={P.accent} op={ease(b[6], 0, 10)} style={{borderWidth: 3}}>
      <T x={18} y={10} size={24} color={P.accent}>Coordinator</T>
      <T x={18} y={46} size={22} color={P.text}>{typed('拆成两个任务…', b[6] - 6, 14)}</T>
    </Box>
    {[
      {x: 20, n: 'tax-rules', a: 'Codex', c: '#0f9d6e', k: 0},
      {x: 470, n: 'promo-tests', a: 'Grok', c: '#555', k: 1},
    ].map((w) => {
      const f = b[7] - w.k * 14;
      const t = ease(f, 0, 12);
      const prog = ease(f, 12, 100);
      return (
        <React.Fragment key={w.n}>
          <Wire x1={450} y1={110} x2={w.x + 200} y2={186} p={ease(f, 0, 12)} color={P.accent} width={4} />
          <Box x={w.x} y={190} w={410} h={150} bg={P.panel} line={P.line} op={t}>
            <T x={18} y={12} size={25} color={P.text} mono>{w.n}</T>
            <div style={{position: 'absolute', right: 14, top: 12}}><Pill text={w.a} bg={w.c} size={19} /></div>
            <div style={{position: 'absolute', left: 18, right: 18, top: 62, height: 16, borderRadius: 8, background: '#ececf3'}}>
              <div style={{width: `${prog * 100}%`, height: '100%', borderRadius: 8, background: prog >= 1 ? P.green : P.accent}} />
            </div>
            <T x={18} y={96} size={21} color={prog >= 1 ? P.green : P.dim}>{prog >= 1 ? '✓ 结果回传给 Coordinator' : '在自己的工作区干活…'}</T>
          </Box>
          {prog >= 1 && <Wire x1={w.x + 205} y1={186} x2={450} y2={112} p={1} color={P.green} width={3} head={false} packet={(b[7] - 110) / 40} />}
        </React.Fragment>
      );
    })}
    {/* nested helpers */}
    {[0, 1, 2].map((i) => (
      <React.Fragment key={i}>
        <Wire x1={225 + i * 34} y1={344} x2={225 + i * 34} y2={372 + i * 6} p={ease(b[8], i * 10, i * 10 + 10)} color={P.dim} width={3} head={false} dash />
        <Box x={170 + i * 34} y={372 + i * 42} w={180} h={36} bg="#ececf3" r={10} op={ease(b[8], i * 10, i * 10 + 10)}>
          <T x={12} y={5} size={19} color={P.dim}>helper · depth {i + 2}</T>
        </Box>
      </React.Fragment>
    ))}
    <div style={{position: 'absolute', left: 520, top: 392, opacity: ease(b[8], 20, 34)}}><Pill text="默认最多嵌套 4 层" bg={P.accent} size={24} /></div>
    <div style={{position: 'absolute', left: 560, top: 8, opacity: ease(b[9], 0, 8), transform: `rotate(-8deg) scale(${1.8 - 0.8 * ease(b[9], 0, 10)})`}}>
      <Pill text="实验功能" bg={S.yellow} fg="#222" size={30} style={{border: '4px solid #222'}} />
    </div>
  </>
);

const Bots: React.FC<{b: number[]}> = ({b}) => {
  const f = b[10];
  const g = b[11];
  return (
    <>
      <T x={34} y={20} size={26} color={P.dim}>Orca Bots · 在 Slack / Linear / GitHub 里接需求</T>
      <Box x={30} y={70} w={420} h={110} bg={P.panel} line={P.line} op={ease(f, 0, 10)}>
        <div style={{position: 'absolute', left: 16, top: 16, width: 44, height: 44, borderRadius: 10, background: '#4a154b', color: '#fff', fontSize: 26, fontWeight: 900, textAlign: 'center', lineHeight: '44px'}}>#</div>
        <T x={74} y={14} size={20} color={P.dim}>#eng · 刚刚</T>
        <T x={74} y={46} size={21} color={P.text}>{typed('@orca 结账页有个 bug，修一下', f - 8, 22)}</T>
      </Box>
      <Wire x1={450} y1={125} x2={520} y2={125} p={ease(f, 40, 52)} color={P.accent} width={5} />
      <Box x={524} y={70} w={330} h={110} bg={P.panel} line={P.accent} op={ease(f, 44, 56)}>
        <T x={18} y={12} size={25} color={P.accent}>Orca Bot</T>
        <T x={18} y={52} size={18} color={P.dim}>用你自己的 Claude Code / Codex</T>
      </Box>
      <Box x={524} y={210} w={160} h={74} bg={P.panel} line={P.line} op={ease(f, 64, 76)}><T x={14} y={10} size={19} color={P.dim}>worker 1</T><div style={{position: 'absolute', left: 14, top: 40}}><Spin f={f} c={P.accent} s={22} /></div></Box>
      <Box x={694} y={210} w={160} h={74} bg={P.panel} line={P.line} op={ease(f, 72, 84)}><T x={14} y={10} size={19} color={P.dim}>worker 2</T><div style={{position: 'absolute', left: 14, top: 40}}><Spin f={f + 5} c={P.accent} s={22} /></div></Box>
      <Wire x1={690} y1={184} x2={610} y2={206} p={ease(f, 60, 72)} color={P.dim} width={3} head={false} />
      <Wire x1={690} y1={184} x2={770} y2={206} p={ease(f, 68, 80)} color={P.dim} width={3} head={false} />
      <Box x={34} y={330} w={820} h={150} bg="#f1fbf5" line={P.green} op={ease(g, 0, 12)} scale={0.9 + 0.1 * ease(g, 0, 14)} style={{borderWidth: 3}}>
        <div style={{position: 'absolute', left: 22, top: 20, display: 'flex', alignItems: 'center', gap: 14}}>
          <Tick c={P.green} s={34} />
          <T size={29} color={P.text}>fix: checkout rounding</T>
          <Pill text="#412" bg={P.green} size={22} />
        </div>
        <T x={22} y={78} size={23} color={P.dim}>测试通过 · 等你 review</T>
        <div style={{position: 'absolute', right: 22, top: 22}}><Pill text="Needs you" bg={P.amber} size={22} /></div>
      </Box>
    </>
  );
};

export const OrcaDemo: React.FC<{b: number[]}> = ({b}) => (
  <Panel pal={P} title="Orca">
    <Act b={b} from={2} to={4}><Worktrees b={b} /></Act>
    <Act b={b} from={4} to={5}><ChatTerm b={b} /></Act>
    <Act b={b} from={5} to={6}><Annotate b={b} /></Act>
    <Act b={b} from={6} to={10}><Orchestrate b={b} /></Act>
    <Act b={b} from={10}><Bots b={b} /></Act>
  </Panel>
);

export const _unused = [lerp, Cursor];
