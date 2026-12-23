import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FONT_MONO, THEMES} from '@atv/lib/theme';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import {prog} from '@atv/lib/timing';
import * as St from '../../../shared/stickerv';
import * as Vs from '../../../shared/vstyles';
import * as Po from '../../../shared/popflat';

export const id = 'agent-anatomy-look';
export const nav = {};
export const tipOf = defaultTipOf;

type Skin = {
  Stage: React.FC<{dark?: boolean; children: React.ReactNode}>;
  ink: (dark?: boolean) => string;
  mute: (dark?: boolean) => string;
  line: (dark?: boolean) => string;
  hot: string;
  c: {think: string; mem: string; llm: string; tool: string; env: string; bad: string; good: string};
  on: string; // text on coloured boxes
  box: (bg: string, i: number) => React.CSSProperties;
  title: React.CSSProperties;
  plain: string;
  plainInk: string;
};
const ZH = '"Noto Sans SC", "Noto Sans CJK SC", sans-serif';
const SK: Record<string, Skin> = {
  sticker: {
    Stage: ({dark, children}) => <St.Stage dark={dark}>{children}</St.Stage>,
    ink: (d) => (d ? '#fff' : St.S.ink), mute: (d) => (d ? '#B9AEDB' : '#7A7196'), line: (d) => (d ? '#fff' : St.S.ink), hot: St.S.tomato,
    c: {think: St.S.sky, mem: St.S.mint, llm: St.S.yellow, tool: St.S.lilac, env: St.S.peach, bad: St.S.tomato, good: St.S.green},
    on: St.S.ink, plain: '#fff', plainInk: St.S.ink,
    box: (bg, i) => ({background: bg, borderRadius: 30, border: `6px solid ${St.S.ink}`, boxShadow: '0 0 0 9px #fff, 0 14px 16px 6px rgba(20,12,45,0.28)', transform: `rotate(${[-1.4, 1.2, -0.5, 0.8, -0.8][i % 5]}deg)`}),
    title: {fontWeight: 900},
  },
  blueprint: {
    Stage: ({children}) => <Vs.BlueprintStage sheet="">{children}</Vs.BlueprintStage>,
    ink: () => Vs.V.line, mute: () => Vs.V.note, line: () => Vs.V.yellow, hot: Vs.V.yellow,
    c: {think: 'rgba(22,72,130,0.92)', mem: 'rgba(22,72,130,0.92)', llm: 'rgba(255,224,138,0.22)', tool: 'rgba(22,72,130,0.92)', env: 'rgba(9,38,76,0.92)', bad: '#FF9C8A', good: '#8FF0C4'},
    on: Vs.V.line, plain: 'rgba(9,38,76,0.85)', plainInk: Vs.V.line,
    box: (bg) => ({background: bg, border: `3px solid ${bg.startsWith('rgba(255') ? Vs.V.yellow : Vs.V.line}`}),
    title: {fontWeight: 800},
  },
  keynote: {
    Stage: ({children}) => <Vs.KeynoteStage>{children}</Vs.KeynoteStage>,
    ink: () => Vs.V.titanium, mute: () => Vs.V.slateDim, line: () => Vs.V.amber, hot: Vs.V.amber,
    c: {think: '#17222F', mem: '#17222F', llm: 'linear-gradient(135deg,#FF7A2F,#D9531A)', tool: '#17222F', env: '#10141C', bad: Vs.V.amber, good: Vs.V.ice},
    on: Vs.V.titanium, plain: 'rgba(20,24,34,0.92)', plainInk: Vs.V.titanium,
    box: (bg) => ({background: bg, borderRadius: 22, border: '2px solid rgba(238,242,248,0.20)', boxShadow: '0 18px 40px rgba(0,0,0,0.45)'}),
    title: {fontWeight: 800},
  },
  pop: {
    Stage: ({children}) => <Po.Stage>{children}</Po.Stage>,
    ink: () => '#fff', mute: () => Po.P.sky, line: () => '#fff', hot: Po.P.yellow,
    c: {think: Po.P.white, mem: Po.P.mint, llm: Po.P.yellow, tool: Po.P.pink, env: Po.P.coral, bad: Po.P.coral, good: Po.P.mint},
    on: Po.P.ink, plain: '#fff', plainInk: Po.P.ink,
    box: (bg) => ({background: bg, borderRadius: 28, boxShadow: `0 12px 0 ${Po.P.shadow}`}),
    title: {fontWeight: 900},
  },
};
const T: React.FC<{s?: number; c?: string; w?: number; mono?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({s = 40, c, w = 800, mono, style, children}) => (
  <span style={{fontFamily: mono ? FONT_MONO : ZH, fontSize: s, color: c, fontWeight: w, lineHeight: 1.25, whiteSpace: 'nowrap', ...style}}>{children}</span>
);
const Box: React.FC<{k: Skin; x: number; y: number; w: number; h: number; bg: string; i?: number; children: React.ReactNode; row?: boolean}> = ({k, x, y, w, h, bg, i = 0, children, row}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', display: 'flex', flexDirection: row ? 'row' : 'column', alignItems: 'center', justifyContent: 'center', gap: row ? 20 : 4, ...k.box(bg, i)}}>{children}</div>
);
const Title: React.FC<{k: Skin; dark?: boolean; children: React.ReactNode; sub?: string}> = ({k, dark, children, sub}) => (
  <div style={{position: 'absolute', left: 90, top: 330, width: 880, textAlign: 'center'}}>
    <T s={84} c={k.ink(dark)} style={k.title}>{children}</T>
    {sub && <div style={{marginTop: 6}}><T s={34} w={600} c={k.mute(dark)}>{sub}</T></div>}
  </div>
);
const Arr: React.FC<{d: string; tip: [number, number, number]; c: string}> = ({d, tip, c}) => (
  <g>
    <path d={d} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M0 0 L-24 -14 L-24 14 Z" fill={c} transform={`translate(${tip[0]} ${tip[1]}) rotate(${tip[2]})`} />
  </g>
);
const Loop = (n: string): React.FC => () => {
  const k = SK[n];
  const f = useCurrentFrame();
  const dash = -f * 3;
  return (
    <k.Stage>
      <Title k={k} sub="想一步 → 做一步 → 看结果">一个循环</Title>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Arr d="M275 640 L275 676" tip={[275, 702, 90]} c={k.line()} />
        <Arr d="M625 640 L625 676" tip={[625, 702, 90]} c={k.line()} />
        <Arr d="M450 850 L450 886" tip={[450, 912, 90]} c={k.line()} />
        <Arr d="M450 1050 L450 1096" tip={[450, 1122, 90]} c={k.line()} />
        <Arr d="M800 1196 L872 1196 Q912 1196 912 1156 L912 822 Q912 782 872 782 L830 782" tip={[806, 782, 180]} c={k.hot} />
        <path d="M800 1196 L872 1196 Q912 1196 912 1156 L912 822 Q912 782 872 782 L830 782" fill="none" stroke="#fff" strokeOpacity={0.75} strokeWidth={4} strokeDasharray="10 40" strokeDashoffset={dash} />
      </svg>
      <Box k={k} x={110} y={510} w={330} h={126} bg={k.c.think} i={0}><T s={44} c={k.on}>推理与规划</T><T s={26} w={600} c={k.on}>先想清楚下一步</T></Box>
      <Box k={k} x={465} y={510} w={330} h={126} bg={k.c.mem} i={1}><T s={44} c={k.on}>记忆</T><T s={26} w={600} c={k.on}>前面发生过什么</T></Box>
      <Box k={k} x={110} y={710} w={685} h={140} bg={k.c.llm} i={2}><T s={58} w={900} c={k.on}>大模型</T><T s={28} w={600} c={k.on}>每一步都由它决定</T></Box>
      <Box k={k} x={110} y={920} w={685} h={130} bg={k.c.tool} i={3}><T s={44} c={k.on}>工具</T><T s={28} w={600} c={k.on}>搜索 · 代码 · 文件 · 计算器</T></Box>
      <Box k={k} x={110} y={1130} w={685} h={130} bg={k.c.env} i={4}><T s={44} c={k.on}>环境</T><T s={28} w={600} c={k.on}>浏览器 · 操作系统 · 数据库</T></Box>
      <div style={{position: 'absolute', left: 480, top: 1064}}><T s={32} c={k.ink()}>行动</T></div>
      <div style={{position: 'absolute', left: 932, top: 940, width: 40}}><T s={34} c={k.ink()} style={{whiteSpace: 'normal', display: 'block', width: 36}}>观察</T></div>
    </k.Stage>
  );
};
const Trace = (n: string): React.FC => () => {
  const k = SK[n];
  const dark = n === 'sticker';
  const rows: [string, string, string, string, string][] = [
    ['想', '胡椒瓶多半在柜子或台面上', 'Think[First I need to find…]', k.c.think, '推理与规划'],
    ['做', '去 1 号柜子', 'Go to cabinet 1', k.c.tool, '工具'],
    ['看', '柜子上有一个花瓶', 'On the cabinet 1, you see a vase 2.', k.c.env, '环境'],
  ];
  return (
    <k.Stage dark={dark}>
      <Title k={k} dark={dark} sub="任务：找到胡椒瓶，放进抽屉">一段运行记录</Title>
      {rows.map(([a, b, c, col, tag], i) => (
        <React.Fragment key={i}>
          <Box k={k} x={110} y={530 + i * 232} w={840} h={196} bg={k.plain} i={i}>
            <div style={{position: 'absolute', left: 28, top: 26, display: 'flex', alignItems: 'center', gap: 22}}>
              <div style={{width: 76, height: 76, borderRadius: n === 'blueprint' ? 0 : 20, background: col, border: n === 'blueprint' ? '3px solid #E8F2FF' : n === 'sticker' ? '5px solid #2B2140' : n === 'keynote' ? `2px solid ${k.hot}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}><T s={44} w={900} c={k.on}>{a}</T></div>
              <T s={44} c={k.plainInk}>{b}</T>
            </div>
            <div style={{position: 'absolute', left: 126, top: 124}}><T s={26} w={500} mono c={k.plainInk} style={{opacity: 0.62}}>{c}</T></div>
            <div style={{position: 'absolute', right: 26, bottom: 20}}><T s={30} w={900} c={n === 'sticker' ? St.S.tomato : n === 'pop' ? Po.P.blue : k.hot}>{tag}</T></div>
          </Box>
        </React.Fragment>
      ))}
    </k.Stage>
  );
};
const Data = (n: string): React.FC => () => {
  const k = SK[n];
  const f = useCurrentFrame();
  const p = prog(f, 24, 6);
  const G: [string, [string, number, string][]][] = [
    ['幻觉', [['只推理', 56, k.c.bad], ['边想边查', 0, k.c.good]]],
    ['推理出错', [['只推理', 16, k.c.good], ['边想边查', 47, k.c.bad]]],
  ];
  return (
    <k.Stage>
      <Title k={k} sub="两种方法答错的题里，各类错误的占比">错在哪里？</Title>
      {G.map(([g, rs], i) => (
        <Box key={g} k={k} x={110} y={530 + i * 370} w={840} h={336} bg={k.plain} i={i}>
          <div style={{position: 'absolute', left: 34, top: 20}}><T s={46} w={900} c={k.plainInk}>{g}</T></div>
          {rs.map(([l, v, c], j) => (
            <div key={l} style={{position: 'absolute', left: 34, top: 104 + j * 112, display: 'flex', alignItems: 'center', gap: 18}}>
              <T s={34} c={k.plainInk} style={{width: 146, display: 'inline-block'}}>{l}</T>
              <div style={{width: Math.max(8, v * 7.6 * p), height: 74, background: c, borderRadius: n === 'blueprint' ? 0 : 12, border: n === 'sticker' ? '5px solid #2B2140' : undefined, boxSizing: 'border-box'}} />
              <T s={64} w={900} c={k.plainInk} style={{fontFamily: '"Outfit",' + ZH}}>{Math.round(v * p)}%</T>
            </div>
          ))}
        </Box>
      ))}
      <div style={{position: 'absolute', left: 110, top: 1262, width: 840, textAlign: 'center'}}><T s={24} w={500} c={k.mute()}>来源：ReAct 论文表 2，HotpotQA 人工抽样</T></div>
    </k.Stage>
  );
};
export const registry: Record<string, SceneComponent> = Object.fromEntries(
  Object.keys(SK).flatMap((n) => [[`loop_${n}`, Loop(n)], [`trace_${n}`, Trace(n)], [`data_${n}`, Data(n)]]),
) as Record<string, SceneComponent>;
void THEMES;
