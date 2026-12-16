// Paseo demo panel (dark UI). Beats follow the paseo scene in script.yaml:
// 2 本机 daemon + 多客户端 · 3 一个任务一个 workspace · 4 agent 自己建 worktree、拉起 agent · 5 跨 provider 对话 ·
// 6 三个 skill · 7 交接 · 8 委员会 · 9 手机端 + 加密 relay · 10 无遥测 · 11 一个人开发 · 12 插件
import React from 'react';
import {S, ease} from './common';
import {Act, Box, DK, Panel, Phone, Pill, Spin, T, Tick, Wire, MONO} from './mock';

const P = DK;
const GREEN = '#34d399';
const CL = '#e08560';
const CX = '#10a37f';
const CP = '#a78bfa';

const Daemon: React.FC<{b: number[]}> = ({b}) => {
  const clients = [
    {n: '桌面 app', x: 30, y: 30},
    {n: '手机', x: 640, y: 30},
    {n: '网页', x: 30, y: 400},
    {n: '命令行 paseo', x: 640, y: 400},
  ];
  return (
    <>
      <Box x={330} y={200} w={240} h={130} bg="#20304f" line={P.accent} op={ease(b[2], 0, 10)} style={{borderWidth: 4}}>
        <T x={0} y={20} size={30} color={P.text} style={{width: 240, textAlign: 'center'}}>daemon</T>
        <T x={0} y={66} size={21} color={P.dim} style={{width: 240, textAlign: 'center'}}>管理你的 agent</T>
        <div style={{position: 'absolute', left: 96, top: 98}}><Spin f={b[2]} c={P.accent} s={22} /></div>
      </Box>
      {clients.map((c, i) => {
        const f = b[2] - 12 - i * 9;
        const cx = c.x + 110;
        const cy = c.y + 46;
        const tx = c.x < 300 ? 330 : 570;
        const ty = c.y < 200 ? 240 : 292;
        return (
          <React.Fragment key={c.n}>
            <Wire x1={cx + (c.x < 300 ? 110 : -110)} y1={cy} x2={tx} y2={ty} p={ease(f, 0, 14)} color={P.accent} width={4} head={false} packet={(b[2] + i * 14) / 40} />
            <Box x={c.x} y={c.y} w={220} h={92} bg={P.panel} line={P.line} op={ease(f, 0, 10)} scale={0.8 + 0.2 * ease(f, 0, 12)}>
              <T x={0} y={26} size={26} color={P.text} style={{width: 220, textAlign: 'center'}}>{c.n}</T>
              <T x={0} y={58} size={18} color={P.dim} style={{width: 220, textAlign: 'center'}}>client</T>
            </Box>
          </React.Fragment>
        );
      })}
    </>
  );
};

const TABS = ['Agent', 'Terminal', 'Changes', 'Browser'];
const Workspace: React.FC<{b: number[]}> = ({b}) => {
  const f = b[3];
  const tab = Math.min(3, Math.floor(Math.max(0, f - 20) / 34));
  return (
    <>
      <Box x={30} y={20} w={820} h={64} bg={P.panel} line={P.line} op={ease(f, 0, 10)}>
        <T x={20} y={16} size={26} color={P.text} mono>fix-138-number-keys</T>
        <div style={{position: 'absolute', right: 16, top: 14, display: 'flex', gap: 10}}>
          <Pill text="⎇ worktree" bg={P.accent} size={20} />
          <Pill text="branch" bg="#3b3b48" size={20} />
        </div>
      </Box>
      <div style={{position: 'absolute', left: 30, top: 102, display: 'flex', gap: 10, opacity: ease(f, 8, 18)}}>
        {TABS.map((t, i) => (
          <div key={t} style={{padding: '8px 22px', borderRadius: 12, fontSize: 24, fontWeight: 800, background: i === tab ? P.accent : P.panel, color: i === tab ? '#fff' : P.dim, border: `2px solid ${i === tab ? P.accent : P.line}`}}>{t}</div>
        ))}
      </div>
      <Box x={30} y={166} w={820} h={330} bg="#101015" line={P.line} op={ease(f, 12, 22)} style={{overflow: 'hidden'}}>
        {tab === 0 && ['● 我先看 git status', '● 在 fix-138 分支上，工作区干净', '● 开始改 keyboard-shortcuts.ts'].map((t, i) => <T key={t} x={22} y={20 + i * 52} size={24} color="#9ece6a" mono op={ease(f, 22 + i * 7, 32 + i * 7)}>{t}</T>)}
        {tab === 1 && ['$ npm run test -w packages/app', '✓ 128 passed', '$'].map((t, i) => <T key={t + i} x={22} y={20 + i * 52} size={24} color={i === 1 ? GREEN : '#e5e5ea'} mono>{t}</T>)}
        {tab === 2 && [0.8, 0.5, 0.65, 0.3].map((w, i) => <div key={i} style={{position: 'absolute', left: 22, top: 24 + i * 44, height: 22, width: 700 * w, borderRadius: 11, background: i === 3 ? P.red : GREEN, opacity: 0.8}} />)}
        {tab === 3 && <><Box x={22} y={18} w={776} h={46} bg={P.panel} r={23}><T x={20} y={10} size={22} color={P.dim} mono>localhost:3001</T></Box><T x={22} y={96} size={26} color={P.text}>在内置浏览器里点一遍改动的流程</T></>}
      </Box>
    </>
  );
};

const Agents: React.FC<{b: number[]}> = ({b}) => (
  <>
    <Box x={310} y={20} w={280} h={96} bg={P.panel} line={CL} op={ease(b[4], 0, 10)} style={{borderWidth: 3}}>
      <T x={0} y={14} size={27} color={CL} style={{width: 280, textAlign: 'center'}}>Claude Code</T>
      <T x={0} y={56} size={20} color={P.dim} style={{width: 280, textAlign: 'center'}}>你交给它的任务</T>
    </Box>
    <Wire x1={450} y1={120} x2={450} y2={180} p={ease(b[4], 14, 28)} color={P.accent} width={5} />
    <Box x={310} y={184} w={280} h={64} bg="#20304f" line={P.accent} op={ease(b[4], 24, 36)}>
      <T x={0} y={16} size={24} color={P.text} mono style={{width: 280, textAlign: 'center'}}>⎇ 新建 worktree</T>
    </Box>
    {[
      {x: 70, n: 'Codex', c: CX, k: 0},
      {x: 540, n: 'Copilot', c: CP, k: 1},
    ].map((a) => {
      const f = b[4] - 46 - a.k * 12;
      return (
        <React.Fragment key={a.n}>
          <Wire x1={450} y1={252} x2={a.x + 140} y2={316} p={ease(f, 0, 14)} color={P.accent} width={4} />
          <Box x={a.x} y={320} w={280} h={96} bg={P.panel} line={a.c} op={ease(f, 0, 10)} style={{borderWidth: 3}}>
            <T x={0} y={14} size={27} color={a.c} style={{width: 280, textAlign: 'center'}}>{a.n}</T>
            <div style={{position: 'absolute', left: 120, top: 58}}><Spin f={b[4]} c={a.c} s={24} /></div>
          </Box>
        </React.Fragment>
      );
    })}
    {/* talk across providers */}
    <Wire x1={354} y1={368} x2={534} y2={368} p={ease(b[5], 0, 14)} color={GREEN} width={5} packet={(b[5] - 14) / 36} />
    <Box x={380} y={316} w={140} h={36} bg="#1f3a33" r={18} op={ease(b[5], 10, 20)}><T x={0} y={6} size={19} color={GREEN} style={{width: 140, textAlign: 'center'}}>review my diff</T></Box>
    <Box x={380} y={382} w={140} h={36} bg="#1f3a33" r={18} op={ease(b[5], 30, 40)}><T x={0} y={6} size={19} color={GREEN} style={{width: 140, textAlign: 'center'}}>2 issues</T></Box>
    <div style={{position: 'absolute', left: 300, top: 450, opacity: ease(b[5], 20, 34)}}><Pill text="跨 provider 对话" bg={S.green} fg="#103" size={26} /></div>
  </>
);

const Skills: React.FC<{b: number[]}> = ({b}) => {
  const hi = (k: number) => (b[k] >= 0 && (k === 8 || b[8] < 0) ? P.accent : P.line);
  return (
    <>
      <Box x={30} y={20} w={820} h={150} bg={P.panel} line={b[7] >= 0 && b[8] < 0 ? P.accent : P.line} op={ease(b[6], 0, 10)} style={{borderWidth: b[7] >= 0 && b[8] < 0 ? 4 : 2}}>
        <T x={20} y={14} size={26} color={P.text} mono>/paseo-handoff</T>
        <T x={20} y={52} size={21} color={P.dim}>换手：先规划，再交给另一个 agent 实现</T>
        <Box x={20} y={90} w={170} h={44} bg="#2a2018" line={CL} r={12}><T x={0} y={8} size={22} color={CL} style={{width: 170, textAlign: 'center'}}>Claude · 计划</T></Box>
        <Wire x1={196} y1={112} x2={310} y2={112} p={ease(b[7], 0, 16)} color={P.accent} width={5} packet={(b[7] - 16) / 30} />
        <Box x={316} y={90} w={170} h={44} bg="#10302a" line={CX} r={12} op={ease(b[7], 6, 16)}><T x={0} y={8} size={22} color={CX} style={{width: 170, textAlign: 'center'}}>Codex · 实现</T></Box>
      </Box>
      <Box x={30} y={186} w={820} h={110} bg={P.panel} line={P.line} op={ease(b[6], 12, 22)}>
        <T x={20} y={14} size={26} color={P.text} mono>/paseo-advisor</T>
        <T x={20} y={56} size={21} color={P.dim}>拉起一个 agent 当顾问：给第二意见，不替你干活</T>
      </Box>
      <Box x={30} y={312} w={820} h={190} bg={P.panel} line={hi(8)} op={ease(b[6], 24, 34)} style={{borderWidth: b[8] >= 0 ? 4 : 2}}>
        <T x={20} y={14} size={26} color={P.text} mono>/paseo-committee</T>
        <T x={20} y={52} size={21} color={P.dim}>两个观点对立的 agent，退一步做根因分析、出计划</T>
        <Box x={20} y={100} w={200} h={64} bg="#2a1f33" line={CP} r={12} op={ease(b[8], 0, 12)}><T x={0} y={8} size={21} color={CP} style={{width: 200, textAlign: 'center'}}>{'观点 A\n怀疑缓存'}</T></Box>
        <Box x={250} y={100} w={200} h={64} bg="#10302a" line={CX} r={12} op={ease(b[8], 10, 22)}><T x={0} y={8} size={21} color={CX} style={{width: 200, textAlign: 'center'}}>{'观点 B\n怀疑并发'}</T></Box>
        <Wire x1={456} y1={132} x2={560} y2={132} p={ease(b[8], 36, 52)} color={P.accent} width={5} />
        <Box x={566} y={100} w={220} h={64} bg="#1f3a33" line={GREEN} r={12} op={ease(b[8], 50, 62)}><T x={0} y={18} size={24} color={GREEN} style={{width: 220, textAlign: 'center'}}>✓ 合并成计划</T></Box>
      </Box>
    </>
  );
};

const Remote: React.FC<{b: number[]}> = ({b}) => (
  <>
    <Phone x={40} y={40} w={230} h={440} pal={P} op={ease(b[9], 0, 12)}>
      <T x={14} y={14} size={20} color={P.dim}>Paseo · 完整手机端</T>
      <Box x={12} y={50} w={190} h={64} bg={P.panel} line={P.line} r={10}><T x={10} y={8} size={17} color={P.text}>fix-138-number-keys</T><div style={{position: 'absolute', left: 10, top: 34}}><Spin f={b[9]} c={P.accent} s={18} /></div></Box>
      <Box x={12} y={126} w={190} h={64} bg={P.panel} line={P.line} r={10}><T x={10} y={8} size={17} color={P.text}>research-storage</T><div style={{position: 'absolute', left: 10, top: 34}}><Tick c={GREEN} s={18} /></div></Box>
    </Phone>
    <Wire x1={290} y1={260} x2={370} y2={260} p={ease(b[9], 14, 28)} color={P.accent} width={5} head={false} packet={(b[9] - 28) / 30} />
    <Box x={376} y={206} w={160} h={110} bg="#20304f" line={P.accent} r={20} op={ease(b[9], 20, 32)}>
      <svg width="160" height="52" viewBox="0 0 160 52" style={{display: 'block', marginTop: 8}}>
        <path d="M68 24 V18 a12 12 0 0 1 24 0 V24" fill="none" stroke="#ececf1" strokeWidth="5" />
        <rect x="60" y="24" width="40" height="26" rx="6" fill="#ececf1" />
        <circle cx="80" cy="37" r="4" fill="#20304f" />
      </svg>
      <T x={0} y={62} size={17} color={P.text} style={{width: 160, textAlign: 'center'}}>端到端加密 relay</T>
      <T x={0} y={84} size={14} color={P.dim} style={{width: 160, textAlign: 'center'}}>可选 · 也可直连 / VPN</T>
    </Box>
    <Wire x1={542} y1={260} x2={618} y2={260} p={ease(b[9], 30, 44)} color={P.accent} width={5} head={false} packet={(b[9] - 44) / 30} />
    <Box x={624} y={210} w={230} h={100} bg="#20304f" line={P.accent} op={ease(b[9], 36, 48)} style={{borderWidth: 3}}>
      <T x={0} y={14} size={28} color={P.text} style={{width: 230, textAlign: 'center'}}>daemon</T>
      <T x={0} y={58} size={19} color={P.dim} style={{width: 230, textAlign: 'center'}}>在你的笔记本 / VPS</T>
    </Box>
    <div style={{position: 'absolute', left: 330, top: 380, opacity: ease(b[10], 0, 12)}}><Pill text="无遥测" bg="#3b3b48" size={26} /></div>
    <div style={{position: 'absolute', left: 450, top: 380, opacity: ease(b[10], 8, 20)}}><Pill text="不强制登录" bg="#3b3b48" size={26} /></div>
    <div style={{position: 'absolute', left: 330, top: 438, opacity: ease(b[11], 0, 12)}}><Pill text="一个人开发" bg={P.amber} fg="#222" size={26} /></div>
    <div style={{position: 'absolute', left: 500, top: 438, opacity: ease(b[12], 0, 12)}}><Pill text="⚠ 插件只装信任的" bg={S.tomato} size={26} /></div>
  </>
);

export const PaseoDemo: React.FC<{b: number[]}> = ({b}) => (
  <Panel pal={P} title="Paseo">
    <Act b={b} from={2} to={3}><Daemon b={b} /></Act>
    <Act b={b} from={3} to={4}><Workspace b={b} /></Act>
    <Act b={b} from={4} to={6}><Agents b={b} /></Act>
    <Act b={b} from={6} to={9}><Skills b={b} /></Act>
    <Act b={b} from={9}><Remote b={b} /></Act>
  </Panel>
);

export const _unused = [MONO];
