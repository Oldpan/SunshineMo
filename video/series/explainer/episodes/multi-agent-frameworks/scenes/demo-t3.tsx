// T3 Code demo panel (dark UI). Beats follow the t3 scene in script.yaml:
// 2 驱动已登录的 agent · 3 各家 agent 都能接 · 4 一个 server 多端 · 5 手机点批准 · 6 worktree · 7 审 diff / 提 PR ·
// 8 四档权限 · 9 交接 · 10 MCP · 11 默认完全放开
import React from 'react';
import {S, ease, wiggle} from './common';
import {Act, Box, Cursor, DK, Panel, Phone, Pill, Spin, T, Term, Tick, Wire, MONO} from './mock';

const P = DK;
const PROVIDERS = ['Claude Code', 'Codex', 'OpenCode', 'Grok Build', 'Kiro'];

const Providers: React.FC<{b: number[]}> = ({b}) => (
  <>
    <T x={34} y={22} size={26} color={P.dim}>Providers · 已登录的 agent</T>
    {PROVIDERS.map((n, i) => {
      const f = i < 3 ? b[2] - i * 7 : b[3] - (i - 3) * 9;
      const t = ease(f, 0, 10);
      return (
        <Box key={n} x={34 + (1 - t) * 60} y={74 + i * 74} w={520} h={60} bg={P.panel} line={P.line} op={t}>
          <T x={20} y={14} size={28} color={P.text}>{n}</T>
          <div style={{position: 'absolute', right: 18, top: 15, display: 'flex', alignItems: 'center', gap: 8}}>
            <Tick c={P.green} s={26} />
            <T size={21} color={P.green}>signed in</T>
          </div>
        </Box>
      );
    })}
    <Box x={34} y={452} w={520} h={58} bg={P.panel} line={P.accent} r={29} op={ease(b[2], 14, 24)}>
      <T x={24} y={14} size={24} color={P.dim}>Ask anything…</T>
      <div style={{position: 'absolute', right: 14, top: 10}}>
        <Pill text={b[3] > 50 ? 'GPT-5.5 ▾' : 'Opus 5.5 ▾'} bg={b[3] > 50 ? S.green : '#c96442'} size={22} />
      </div>
    </Box>
    <Box x={600} y={120} w={256} h={150} bg="transparent" op={ease(b[3], 10, 22)}>
      <T x={0} y={0} size={26} color={P.text}>你的订阅</T>
      <T x={0} y={40} size={26} color={P.text}>你的 agent</T>
      <div style={{position: 'absolute', left: 0, top: 96}}>
        <Pill text="不转卖 token" bg={S.tomato} size={26} />
      </div>
    </Box>
  </>
);

const Sync: React.FC<{b: number[]}> = ({b}) => {
  const f5 = b[5];
  const clicked = f5 > 10 + 22 + 2;
  const done = f5 > 10 + 22 + 50;
  const ph = ease(b[4], 4, 24);
  return (
    <>
      <T x={34} y={22} size={26} color={P.dim}>Threads</T>
      {[
        {n: 'Rate limit the public search…', s: 'a'},
        {n: 'Sync offline edits on reconnect', s: 'w'},
        {n: 'Rewrite the quickstart guide', s: 'd'},
      ].map((th, i) => (
        <Box key={th.n} x={34} y={66 + i * 104} w={470} h={92} bg={P.panel} line={th.s === 'a' && !clicked ? P.amber : P.line}>
          <T x={20} y={12} size={25} color={P.text}>{th.n}</T>
          <div style={{position: 'absolute', left: 20, top: 54}}>
            {th.s === 'a' ? (
              done ? <Pill text="Done" bg={P.green} size={20} /> : clicked ? <span style={{display: 'inline-flex', gap: 8, alignItems: 'center'}}><Spin f={b[5]} c={P.accent} /><T size={20} color={P.accent}>running</T></span> : <Pill text="Approval" bg={P.amber} fg="#222" size={20} style={{opacity: 0.7 + 0.3 * Math.sin(b[4] / 5)}} />
            ) : th.s === 'w' ? (
              <span style={{display: 'inline-flex', gap: 8, alignItems: 'center'}}><Spin f={b[4]} c={P.accent} /><T size={20} color={P.accent}>running</T></span>
            ) : (
              <Pill text="Done" bg={P.green} size={20} />
            )}
          </div>
        </Box>
      ))}
      <T x={34} y={392} size={24} color={P.dim} op={ease(b[4], 20, 32)}>桌面 · 网页 · 手机，同一批 thread</T>
      <Phone x={560} y={40} dx={(1 - ph) * 320} op={ph} pal={P}>
        <T x={16} y={14} size={20} color={P.dim}>Rate limit the public…</T>
        <Box x={14} y={52} w={192} h={150} bg={P.panel} line={P.line} op={ease(f5, 0, 12)}>
          <T x={12} y={10} size={15} color={P.amber}>APPROVAL NEEDED</T>
          <T x={12} y={34} size={21} color={P.text}>command</T>
          <T x={12} y={64} size={16} color={P.dim} mono>pnpm db:migrate</T>
          <Box x={12} y={96} w={168} h={38} bg={clicked ? '#2f6bd8' : P.accent} r={10} scale={clicked && f5 < 10 + 22 + 8 ? 0.94 : 1}>
            <T x={40} y={7} size={20} color="#fff">Allow once</T>
          </Box>
        </Box>
      </Phone>
      {b[5] >= 0 && !clicked && <Cursor f={f5} a={10} dur={22} x0={800} y0={420} x1={690} y1={235} />}
      {clicked && f5 < 80 && <Cursor f={f5} a={10} dur={22} x0={800} y0={420} x1={690} y1={235} />}
    </>
  );
};

const Git: React.FC<{b: number[]}> = ({b}) => {
  const f7 = b[7];
  const pressed = f7 > 30;
  return (
    <>
      <T x={34} y={22} size={26} color={P.dim}>每个 thread 一个 worktree</T>
      <Box x={34} y={74} w={520} h={64} bg={P.panel} line={P.line} op={ease(b[6], 0, 12)} scale={0.92 + 0.08 * ease(b[6], 0, 12)}>
        <T x={20} y={16} size={26} color={P.text} mono>⎇ feat/offline-sync</T>
        <div style={{position: 'absolute', right: 16, top: 16}}><Pill text="worktree" bg={P.accent} size={20} /></div>
      </Box>
      <Box x={34} y={164} w={520} h={196} bg={P.panel} line={P.line} op={ease(b[6], 16, 28)}>
        <T x={20} y={14} size={24} color={P.dim}>Changes vs origin/main</T>
        <div style={{position: 'absolute', right: 20, top: 14, display: 'flex', gap: 12}}>
          <T size={24} color={P.green} mono>+71</T>
          <T size={24} color={P.red} mono>−2</T>
        </div>
        {[0.88, 0.62, 0.74, 0.5].map((w, i) => (
          <div key={i} style={{position: 'absolute', left: 20, top: 62 + i * 30, height: 18, width: 470 * w * ease(b[6], 24 + i * 5, 40 + i * 5), borderRadius: 9, background: i === 3 ? P.red : P.green, opacity: 0.8}} />
        ))}
      </Box>
      <Box x={34} y={392} w={340} h={64} bg={pressed ? '#2f6bd8' : P.accent} r={14} op={ease(f7, 0, 10)} scale={pressed && f7 < 40 ? 0.95 : 1}>
        <T x={24} y={16} size={26} color="#fff">Commit, push &amp; PR</T>
      </Box>
      <Box x={410} y={398} w={150} h={52} bg={P.green} r={26} op={ease(f7, 42, 52)} scale={0.6 + 0.4 * ease(f7, 42, 54)}>
        <T x={20} y={11} size={24} color="#fff">PR #142</T>
      </Box>
      <Cursor f={f7} a={4} dur={20} x0={600} y0={470} x1={200} y1={424} />
      <Box x={610} y={74} w={250} h={286} bg="transparent" op={ease(b[7], 0, 12)}>
        <T x={0} y={0} size={26} color={P.text}>审完 diff</T>
        <T x={0} y={44} size={26} color={P.text}>一个按钮</T>
        <T x={0} y={92} size={22} color={P.dim}>提交 → 推送 → 开 PR</T>
      </Box>
    </>
  );
};

const MODES = [
  ['Supervised', '命令和改文件都要批准'],
  ['Auto-accept edits', '改文件自动通过'],
  ['Auto', '例行操作自动审查'],
  ['Full access', '不再弹批准'],
];
const Perms: React.FC<{b: number[]; k: number; phase: 'tour' | 'default'}> = ({b, k, phase}) => {
  const f = b[k];
  const idx = phase === 'tour' ? Math.min(3, Math.floor(Math.max(0, f - 6) / 22)) : 3;
  return (
    <>
      <T x={34} y={22} size={26} color={P.dim}>Permission modes · 每个 thread 可单独设置</T>
      {MODES.map(([n, d], i) => {
        const on = i === idx;
        const t = ease(f, i * 5, i * 5 + 12);
        return (
          <Box key={n} x={34 + i * 208} y={110 + (1 - t) * 24} w={196} h={190} bg={on ? (i === 3 ? '#3b1f24' : '#1f3050') : P.panel} line={on ? (i === 3 ? P.red : P.accent) : P.line} op={t} style={{borderWidth: on ? 4 : 2}}>
            <T x={14} y={18} size={21} color={P.text}>{n}</T>
            <T x={14} y={96} size={20} color={P.dim} style={{whiteSpace: 'normal', width: 168}}>{d}</T>
          </Box>
        );
      })}
      {phase === 'default' && (
        <>
          <div style={{position: 'absolute', left: 34 + 3 * 208 - 40, top: 330, opacity: ease(f, 8, 20), transform: `scale(${0.7 + 0.3 * ease(f, 8, 20)})`}}>
            <Pill text="新 thread 默认" bg={S.tomato} size={28} />
          </div>
          <T x={34} y={430} size={26} color={P.amber} op={ease(f, 20, 34)}>⚠ 项目可以覆盖，管理员可以限制</T>
        </>
      )}
    </>
  );
};

const Handoff: React.FC<{b: number[]}> = ({b}) => {
  const f = b[9];
  const p = ease(f, 12, 40);
  return (
    <>
      <T x={34} y={22} size={26} color={P.dim}>交接：Claude 把任务转给 Codex</T>
      <Box x={40} y={150} w={300} h={170} bg={P.panel} line="#c96442" op={ease(f, 0, 10)}>
        <T x={20} y={16} size={26} color="#e08560">Claude Code</T>
        <T x={20} y={60} size={22} color={P.dim}>规划方案…</T>
        <div style={{position: 'absolute', left: 20, top: 110}}><Pill text="Plan ✓" bg={P.green} size={22} /></div>
      </Box>
      <Box x={540} y={150} w={300} h={170} bg={P.panel} line={P.green} op={ease(f, 6, 16)}>
        <T x={20} y={16} size={26} color={P.green}>Codex</T>
        <T x={20} y={60} size={22} color={P.dim}>{p >= 1 ? '实现中…' : '等待任务'}</T>
        {p >= 1 && <div style={{position: 'absolute', left: 20, top: 110}}><Spin f={f} c={P.green} s={26} /></div>}
      </Box>
      <Wire x1={346} y1={235} x2={534} y2={235} p={p} color={P.accent} width={6} packet={p >= 1 ? (f - 40) / 30 : undefined} />
      <Pill text="task" bg={P.accent} size={22} style={{position: 'absolute', left: 405, top: 188, opacity: ease(f, 12, 22)}} />
      <T x={34} y={380} size={24} color={P.dim} op={ease(f, 40, 52)}>也可以在一个 thread 中途换模型</T>
    </>
  );
};

const Mcp: React.FC<{b: number[]}> = ({b}) => {
  const f = b[10];
  return (
    <>
      <T x={34} y={22} size={26} color={P.dim}>外部 agent 通过 MCP 接入</T>
      <Term x={30} y={80} w={470} h={300} f={f} title="外部终端" lines={[
        {t: '$ claude mcp add --transport http \\', at: 4, c: '#9ece6a'},
        {t: '    t3 https://<env>/mcp', at: 30, c: '#9ece6a'},
        {t: '$ claude mcp login t3', at: 56, c: '#9ece6a'},
        {t: '✓ connected to T3 Code', at: 84, c: '#7dcfff'},
      ]} size={20} />
      <Box x={600} y={120} w={250} h={210} bg={P.panel} line={P.accent} op={ease(f, 20, 32)}>
        <T x={20} y={16} size={26} color={P.text}>T3 Code</T>
        {['读取项目和 thread', '启动 thread', '发消息 / 停止'].map((t, i) => (
          <T key={t} x={20} y={66 + i * 42} size={22} color={P.dim} op={ease(f, 86 + i * 8, 96 + i * 8)}>· {t}</T>
        ))}
      </Box>
      <Wire x1={506} y1={230} x2={594} y2={230} p={ease(f, 70, 86)} color={P.accent} width={5} />
    </>
  );
};

export const T3Demo: React.FC<{b: number[]}> = ({b}) => (
  <Panel pal={P} title="T3 Code">
    <Act b={b} from={2} to={4}><Providers b={b} /></Act>
    <Act b={b} from={4} to={6}><Sync b={b} /></Act>
    <Act b={b} from={6} to={8}><Git b={b} /></Act>
    <Act b={b} from={8} to={9}><Perms b={b} k={8} phase="tour" /></Act>
    <Act b={b} from={9} to={10}><Handoff b={b} /></Act>
    <Act b={b} from={10} to={11}><Mcp b={b} /></Act>
    <Act b={b} from={11}><Perms b={b} k={11} phase="default" /></Act>
  </Panel>
);

export const _unused = [wiggle, MONO, Tick];
