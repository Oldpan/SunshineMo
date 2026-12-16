// herdr demo panel (dark UI). Beats follow the herdr scene in script.yaml:
// 2 herdr-core / hc · 3 桌面 app + 手机端 · 4 手机 SSH 直连 · 5 关掉窗口照样跑 · 6 不包装 agent · 7 OSC 7501 状态 ·
// 8 hc 指挥 agent · 9 纯文件 · 10 社区布局七百多个 · 11 限制
// The phone inbox and the six layout tiles are herdr's own images (herdr.dev); everything else is drawn here.
import React from 'react';
import {S, ease, lerp, PHONE} from './common';
import {Act, Box, Cursor, DK, Panel, Phone, Pill, Spin, T, Term, Wire, MONO} from './mock';
import tile1 from './brand/herdr-tile1.jpg';
import tile2 from './brand/herdr-tile2.jpg';
import tile3 from './brand/herdr-tile3.jpg';
import tile4 from './brand/herdr-tile4.jpg';
import tile5 from './brand/herdr-tile5.jpg';
import tile6 from './brand/herdr-tile6.jpg';

const P = DK;
const AMBER = '#fbbf24';
const BLUE = '#5b9bff';
const OK = '#34d399';

const Stack: React.FC<{b: number[]}> = ({b}) => (
  <>
    <T x={34} y={20} size={26} color={P.dim}>三层：运行时 → 桌面 app → 手机</T>
    <Box x={40} y={340} w={820} h={150} bg="#16241f" line={OK} op={ease(b[2], 0, 12)} style={{borderWidth: 3}}>
      <T x={22} y={14} size={30} color={OK} mono>herdr-core · hc</T>
      <T x={22} y={56} size={21} color={P.dim}>让终端一直活着的运行时：程序住在这里，不在窗口里</T>
      {['claude', 'codex', 'npm run dev'].map((t, i) => (
        <Box key={t} x={22 + i * 262} y={94} w={240} h={40} bg="#0d0d11" r={10} op={ease(b[2], 14 + i * 7, 24 + i * 7)}>
          <div style={{position: 'absolute', left: 12, top: 9}}><Spin f={b[2] + i * 4} c={OK} s={22} /></div>
          <T x={44} y={7} size={21} color="#e5e5ea" mono>{t}</T>
        </Box>
      ))}
    </Box>
    <Wire x1={290} y1={336} x2={290} y2={282} p={ease(b[3], 0, 12)} color={P.accent} width={5} />
    <Wire x1={700} y1={336} x2={700} y2={282} p={ease(b[3], 10, 22)} color={P.accent} width={5} />
    <Box x={40} y={150} w={500} h={130} bg={P.panel} line={P.accent} op={ease(b[3], 0, 12)} style={{borderWidth: 3}}>
      <T x={22} y={16} size={30} color={P.text}>Herdr 桌面 app</T>
      <T x={22} y={64} size={21} color={P.dim}>macOS · Windows · Linux</T>
    </Box>
    <Box x={580} y={150} w={280} h={130} bg={P.panel} line={P.accent} op={ease(b[3], 12, 24)} style={{borderWidth: 3}}>
      <T x={22} y={16} size={30} color={P.text}>手机端</T>
      <T x={22} y={64} size={21} color={P.dim}>iPhone · iPad · Android</T>
    </Box>
  </>
);

const Ssh: React.FC<{b: number[]}> = ({b}) => {
  const f = b[4];
  const ms = [
    {n: 'laptop', y: 50},
    {n: 'studio', y: 190},
    {n: 'vps', y: 330},
  ];
  return (
    <>
      <Phone x={34} y={30} w={250} h={480} pal={P} op={ease(f, 0, 12)}>
        <img src={PHONE.src} style={{width: 238, height: 440, objectFit: 'cover', objectPosition: 'top', display: 'block', marginTop: -26}} />
      </Phone>
      {ms.map((m, i) => (
        <React.Fragment key={m.n}>
          <Wire x1={290} y1={270} x2={560} y2={m.y + 50} p={ease(f, 14 + i * 8, 34 + i * 8)} color={P.accent} width={4} head={false} packet={(f - 34 - i * 8) / 36} dash />
          <Box x={566} y={m.y} w={290} h={100} bg={P.panel} line={P.line} op={ease(f, 22 + i * 8, 34 + i * 8)}>
            <T x={20} y={14} size={27} color={P.text} mono>{m.n}</T>
            <T x={20} y={58} size={20} color={OK}>herdr-core 运行中</T>
          </Box>
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: 340, top: 440, opacity: ease(f, 56, 70)}}><Pill text="SSH 直连 · 没有中转服务器" bg={S.green} fg="#103" size={25} /></div>
      <div style={{position: 'absolute', left: 340, top: 484, opacity: ease(f, 66, 80)}}><Pill text="不需要账号" bg="#3b3b48" size={25} /></div>
    </>
  );
};

const Persist: React.FC<{b: number[]}> = ({b}) => {
  const f = b[5];
  const gone = f > 36 && f < 90;
  const closing = ease(f, 36, 48);
  const back = ease(f, 90, 102);
  const vis = f < 36 ? 1 : gone ? 1 - closing : back;
  return (
    <>
      <Box x={40} y={24} w={600} h={300} bg={P.panel} line={P.line} op={vis} scale={0.9 + 0.1 * vis}>
        <div style={{height: 36, borderBottom: `2px solid ${P.line}`, display: 'flex', alignItems: 'center', gap: 8, paddingLeft: 14}}>
          <div style={{width: 14, height: 14, borderRadius: 7, background: '#ff5f57', outline: f > 20 && f < 38 ? `3px solid #fff` : undefined}} />
          <div style={{width: 14, height: 14, borderRadius: 7, background: '#febc2e'}} />
          <div style={{width: 14, height: 14, borderRadius: 7, background: '#28c840'}} />
          <T size={19} color={P.dim} style={{marginLeft: 8}}>Herdr</T>
        </div>
        {['claude', 'codex', 'npm run dev'].map((t, i) => (
          <div key={t} style={{position: 'absolute', left: 16, top: 52 + i * 78, width: 568, height: 64, borderRadius: 10, background: '#0d0d11', border: `2px solid ${P.line}`, display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 16}}>
            <Spin f={f + i * 4} c={OK} s={24} />
            <T size={23} color="#e5e5ea" mono>{t}</T>
          </div>
        ))}
      </Box>
      {f > 44 && f < 94 && <T x={150} y={120} size={34} color={P.dim} op={ease(f, 44, 58)}>Herdr 窗口已关闭</T>}
      <Cursor f={f} a={4} dur={22} x0={720} y0={300} x1={62} y1={44} />
      <Box x={40} y={364} w={820} h={150} bg="#16241f" line={OK} style={{borderWidth: 3}}>
        <T x={22} y={12} size={26} color={OK} mono>herdr-core</T>
        {['claude', 'codex', 'npm run dev'].map((t, i) => (
          <Box key={t} x={22 + i * 262} y={58} w={240} h={40} bg="#0d0d11" r={10}>
            <div style={{position: 'absolute', left: 12, top: 9}}><Spin f={f + i * 4} c={OK} s={22} /></div>
            <T x={44} y={7} size={21} color="#e5e5ea" mono>{t}</T>
          </Box>
        ))}
        <T x={22} y={108} size={22} color={f > 44 && f < 90 ? S.yellow : P.dim}>{f > 44 && f < 90 ? '窗口关了，终端和 agent 仍在运行' : f >= 90 ? '重新打开，回到原来的位置' : '关掉窗口试试'}</T>
      </Box>
    </>
  );
};

const AGENTS = [
  {n: 'claude', c: BLUE},
  {n: 'codex', c: OK},
  {n: 'opencode', c: '#a78bfa'},
  {n: 'my-agent.sh', c: AMBER},
];
const Status: React.FC<{b: number[]}> = ({b}) => {
  const f = b[7];
  const flipped = f > 52;
  const st = (i: number) => (i === 0 ? 'working' : i === 1 ? 'done' : i === 2 ? 'idle' : flipped ? 'blocked' : 'working');
  const badge = (s: string) => {
    if (s === 'working') return <span style={{display: 'inline-flex', gap: 6, alignItems: 'center'}}><Spin f={b[6] + 3} c={BLUE} s={20} /><T size={18} color={BLUE}>working</T></span>;
    if (s === 'blocked') return <Pill text="needs you" bg={AMBER} fg="#222" size={18} />;
    if (s === 'done') return <span style={{display: 'inline-flex', gap: 6, alignItems: 'center'}}><span style={{width: 12, height: 12, borderRadius: 6, background: BLUE}} /><T size={18} color={P.text}>done</T></span>;
    return <T size={18} color={P.dim}>idle</T>;
  };
  const order = flipped ? [3, 0, 1, 2] : [0, 3, 1, 2];
  const k = ease(f, 54, 70);
  const rowY = (i: number) => {
    const from = [0, 3, 1, 2].indexOf(i);
    const to = order.indexOf(i);
    return 104 + lerp(from, to, flipped ? k : 0) * 66;
  };
  return (
    <>
      {AGENTS.map((a, i) => (
        <Box key={a.n} x={30 + (i % 2) * 290} y={24 + Math.floor(i / 2) * 150} w={274} h={134} bg="#0d0d11" line={st(i) === 'blocked' ? AMBER : P.line} op={ease(b[6], i * 6, i * 6 + 10)} style={{borderWidth: st(i) === 'blocked' ? 3 : 2}}>
          <div style={{height: 34, background: P.panel, borderBottom: `2px solid ${P.line}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px'}}>
            <T size={19} color={a.c} mono>{a.n}</T>
            {badge(st(i))}
          </div>
          <T x={12} y={46} size={16} color="#8d8d9c" mono>真终端 · 原样运行</T>
        </Box>
      ))}
      <Term x={30} y={330} w={564} h={170} f={f} title="my-agent.sh" lines={[
        {t: "$ printf '\\e]7501;state=blocked'", at: 4, c: '#9ece6a', cps: 26},
        {t: '  ← 程序自己上报状态', at: 44, c: '#7dcfff'},
      ]} size={20} />
      <T x={620} y={24} size={22} color={P.dim}>Agents</T>
      {AGENTS.map((a, i) => (
        <Box key={a.n} x={620} y={rowY(i) - 34} w={234} h={56} bg={P.panel} line={st(i) === 'blocked' ? AMBER : P.line}>
          <T x={12} y={4} size={19} color={P.text} mono>{a.n}</T>
          <div style={{position: 'absolute', left: 12, top: 28}}>{badge(st(i))}</div>
        </Box>
      ))}
      <div style={{position: 'absolute', left: 620, top: 340, opacity: ease(f, 54, 68)}}><Pill text="OSC 7501 · 开放协议" bg={S.green} fg="#103" size={22} /></div>
    </>
  );
};

const Hc: React.FC<{b: number[]}> = ({b}) => {
  const f = b[8];
  return (
    <>
      <Term x={30} y={30} w={560} h={460} f={f} title="claude · 正在指挥别的 agent" lines={[
        {t: '$ hc run --bg --name review codex \\', at: 4, c: '#9ece6a', cps: 30},
        {t: '    "review src/x.rs. Done: hc send $ID"', at: 38, c: '#9ece6a', cps: 30},
        {t: '$ hc wait review', at: 80, c: '#9ece6a'},
        {t: '✓ review finished', at: 108, c: '#7dcfff'},
        {t: '$ hc read --lines 60 review', at: 126, c: '#9ece6a'},
        {t: '3 issues found in src/x.rs …', at: 154, c: '#e5e5ea'},
        {t: '$ hc send review "also check tests"', at: 176, c: '#9ece6a'},
      ]} size={20} />
      <Box x={640} y={40} w={216} h={100} bg={P.panel} line={BLUE} op={ease(f, 4, 14)}>
        <T x={0} y={14} size={26} color={BLUE} style={{width: 216, textAlign: 'center'}}>claude</T>
        <T x={0} y={56} size={19} color={P.dim} style={{width: 216, textAlign: 'center'}}>主 agent</T>
      </Box>
      <Wire x1={748} y1={146} x2={748} y2={246} p={ease(f, 30, 50)} color={P.accent} width={5} />
      <Box x={640} y={250} w={216} h={100} bg={P.panel} line={OK} op={ease(f, 42, 54)}>
        <T x={0} y={14} size={26} color={OK} style={{width: 216, textAlign: 'center'}}>codex · review</T>
        <div style={{position: 'absolute', left: 96, top: 58}}>{f < 108 ? <Spin f={f} c={OK} s={26} /> : <Pill text="done" bg={OK} fg="#103" size={18} />}</div>
      </Box>
      <Wire x1={800} y1={246} x2={800} y2={146} p={ease(f, 110, 126)} color={OK} width={4} />
      <div style={{position: 'absolute', left: 612, top: 380, opacity: ease(f, 112, 126)}}><Pill text="报告回到 claude 输入" bg={S.green} fg="#103" size={20} /></div>
    </>
  );
};

const TILES = [tile1, tile2, tile3, tile4, tile5, tile6];
const Gallery: React.FC<{b: number[]}> = ({b}) => {
  const f = b[9];
  const f10 = b[10];
  const n = Math.round(757 * ease(f10, 0, 44));
  return (
    <>
      <T x={34} y={14} size={24} color={P.dim}>布局 / 主题 / 快捷键都是 ~/.config/herdr-app 下的纯文件</T>
      {TILES.map((t, i) => {
        const g = ease(f - 8 - i * 5, 0, 12);
        return (
          <div key={i} style={{position: 'absolute', left: 30 + (i % 3) * 282, top: 54 + Math.floor(i / 3) * 176, width: 266, height: 166, borderRadius: 14, overflow: 'hidden', border: `3px solid ${P.line}`, opacity: g, transform: `scale(${0.85 + 0.15 * g})`}}>
            <img src={t} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 30, top: 420, display: 'flex', alignItems: 'baseline', gap: 14, opacity: ease(f10, 0, 10)}}>
        <T size={64} color={S.yellow} mono w={900}>{n}</T>
        <T size={28} color={P.text}>个社区布局</T>
        <T size={22} color={P.dim}>（herdr.dev 展示）</T>
      </div>
    </>
  );
};

export const HerdrDemo: React.FC<{b: number[]}> = ({b}) => (
  <Panel pal={P} title="herdr">
    <Act b={b} from={2} to={4}><Stack b={b} /></Act>
    <Act b={b} from={4} to={5}><Ssh b={b} /></Act>
    <Act b={b} from={5} to={6}><Persist b={b} /></Act>
    <Act b={b} from={6} to={8}><Status b={b} /></Act>
    <Act b={b} from={8} to={9}><Hc b={b} /></Act>
    <Act b={b} from={9}><Gallery b={b} /></Act>
  </Panel>
);

export const _unused = [MONO];
