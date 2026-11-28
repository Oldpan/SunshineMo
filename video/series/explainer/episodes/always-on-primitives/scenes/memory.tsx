// Prodpage scenes, part 2: memory_files (fig 4, a directory of files) and permissions (article §Permissions).
// memory_files keeps fig 4's table on the right the whole time and changes the left "stage" every sentence
// (the problem -> Run + the three arrows -> rule of thumb -> pointer -> dreaming).
// permissions: a tool-call decision strip on top, then the three components as cards (wait -> lit -> done), each
// with a small diagram that plays while it is being talked about.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {Clawd} from '@atv/lib/brand/claude';
import {A, Abs, ACC, ACC_SOFT, at, Card, Chip, FONT_MONO, FONT_ZH, Halo, Head, Illus, Node, Packet, PP, PrimNav, ProdBg, prog, rise, Src, StepNum, useDurs, Wire, WireLabel, Zzz, Drift} from './common';

const st = (on: number, off: number): 'wait' | 'lit' | 'done' => (on < 0 ? 'wait' : off >= 0 ? 'done' : 'lit');

const SwapHead: React.FC<{eyebrow: string; f: number; swap: number; a: React.ReactNode; b: React.ReactNode; size?: number}> = ({eyebrow, f, swap, a, b, size = 60}) => {
  const k = prog(swap, 14);
  return (
    <>
      <div style={{opacity: 1 - k}}>
        <Head eyebrow={eyebrow} f={f} size={size}>
          {a}
        </Head>
      </div>
      <div style={{opacity: k}}>
        <Head eyebrow={eyebrow} f={swap} size={size}>
          {b}
        </Head>
      </div>
    </>
  );
};

/** One file row of fig 4, in the prodpage card states. */
const FileRow: React.FC<{x: number; y: number; w: number; h: number; f: number; state: 'wait' | 'lit' | 'done'; name: string; zh: string; en: string; read: 'every' | 'needed'; note?: string; extra?: React.ReactNode}> = ({
  x,
  y,
  w,
  h,
  f,
  state,
  name,
  zh,
  en,
  read,
  note,
  extra,
}) => {
  const p = prog(f, 14);
  const lit = state === 'lit';
  const wait = state === 'wait';
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: 16,
        background: wait ? PP.idle : PP.card,
        border: `${lit ? 3 : 2}px solid ${lit ? ACC : PP.line}`,
        boxShadow: wait ? 'none' : `0 ${6 + 8 * (lit ? p : 0)}px 22px rgba(40,30,20,${lit ? 0.1 : 0.05})`,
        opacity: wait ? 0.7 : 1,
        transform: `translateX(${wait ? 0 : (1 - p) * -24}px)`,
        display: 'flex',
        alignItems: 'center',
        padding: '0 26px',
        boxSizing: 'border-box',
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', width: '100%', opacity: wait ? 0 : state === 'done' ? 0.72 : p}}>
        <div style={{width: 270, fontFamily: FONT_MONO, fontWeight: 800, fontSize: 27, color: lit ? ACC : PP.ink, whiteSpace: 'nowrap'}}>{name}</div>
        <div style={{flex: 1}}>
          <div style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 30, color: PP.ink, lineHeight: 1.2}}>
            {zh}
            {note && <span style={{fontWeight: 600, fontSize: 24, color: PP.sub, marginLeft: 12}}>{note}</span>}
          </div>
          <div style={{fontFamily: FONT_ZH, fontWeight: 600, fontSize: 22, color: PP.sub, marginTop: 4}}>{en}</div>
        </div>
        <div style={{width: 190, textAlign: 'right', fontFamily: FONT_ZH, fontWeight: 900, fontSize: 26, color: read === 'every' ? ACC : '#9A968E', lineHeight: 1.2}}>
          {read === 'every' ? '每轮必读' : '需要时读'}
          <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 18}}>{read === 'every' ? 'Every run' : 'When needed'}</div>
        </div>
      </div>
      {extra}
    </div>
  );
};

// =================================================================== memory_files (fig 4)
export const MemoryFiles: React.FC = () => {
  const b = useBeats();
  const d = useDurs();
  const frame = useCurrentFrame();

  const TBL = {x: 640, y: 236, w: 1180, h: 636};
  const RX = 660;
  const RW = 1140;
  const RH = 94;
  const RY = [346, 449, 552, 655, 758];

  // row lighting
  const r0 = at(b, d, 2, 0.15);
  const r1 = at(b, d, 2, 0.4);
  const r2 = at(b, d, 2, 0.64);
  const r3 = b[3];
  const r4 = at(b, d, 3, 0.58);
  const end = b[4];
  const rows: [number, number, string, string, string, 'every' | 'needed', string?][] = [
    [r0, r1, 'instructions.md', '用户的指令', 'Instructions from the user', 'every'],
    [r1, r2, 'index.md', 'notes/ 和 progress/ 的目录', 'Index of notes/ and progress/', 'every'],
    [r2, r3, 'reported.md', '已经告诉用户的事', "What it's already told the user", 'every'],
    [r3, r4, 'notes/', '学到的用户信息', "What it's learned about the user", 'needed', '小而专的文件'],
    [r4, end, 'progress/', '进行中任务的进度', 'Progress on ongoing tasks', 'needed', '每个任务一个文件'],
  ];

  // left stage phases
  const s0 = 1 - prog(b[1], 14); // problem
  const s1 = prog(b[1], 16, 4) * (1 - prog(b[4], 14)); // run + arrows
  const s2 = prog(b[4], 16, 4) * (1 - prog(b[6], 14)); // rule + pointer
  const s3 = prog(b[6], 16, 4); // dreaming

  const RUN = {x: 100, y: 300, w: 220, h: 520};
  const arrows: {y: number; dir: 'l' | 'r'; en: string; zh: string; on: number; c: string}[] = [
    {y: 430, dir: 'l', en: 'Load at the start', zh: '开头加载', on: r0, c: ACC},
    {y: 560, dir: 'r', en: 'Write during the run', zh: '运行中写入', on: at(b, d, 2, 0.8), c: ACC},
    {y: 700, dir: 'l', en: 'Read when needed', zh: '需要时读', on: r3, c: '#9A968E'},
  ];

  return (
    <>
      <ProdBg />
      <Drift zoom={0.025} dy={-12}>
      <SwapHead
        eyebrow="元语 3 · MEMORY"
        f={b[0]}
        swap={b[1]}
        a={
          <>
            每轮都是全新运行，怎么<A>记住</A>之前的事？
          </>
        }
        b={
          <>
            记忆 = 一个<A>文件目录</A>
          </>
        }
      />
      <PrimNav cur={2} f={b[0]} />

      {/* ---------- left stage · b0: the problem ---------- */}
      <div style={{opacity: s0}}>
        <Card x={100} y={236} w={500} h={620} f={b[0] - 4} state="lit">
          <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: PP.sub}}>EVERY RUN IS FRESH</div>
          {['Run #1', 'Run #2', 'Run #3'].map((t, i) => (
            <div key={t} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: i ? 30 : 26, ...rise(b[0] - 10 - i * 12, 10)}}>
              <span style={{padding: '10px 22px', borderRadius: 14, background: ACC_SOFT, border: `2px solid ${ACC}`, fontFamily: FONT_MONO, fontWeight: 800, fontSize: 28, color: ACC}}>{t}</span>
              {i < 2 && <span style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 26, color: PP.sub}}>醒来 → 干活 → 睡</span>}
              {i === 2 && <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 40, color: PP.bad}}>？</span>}
            </div>
          ))}
          <div style={{marginTop: 34, fontFamily: FONT_ZH, fontWeight: 800, fontSize: 30, color: PP.ink, ...rise(b[0] - 40, 10)}}>上一轮发生了什么？</div>
          <div style={{marginTop: 22, ...rise(at(b, d, 0, 0.68), 12)}}>
            <Chip tone="accent" size={30}>
              第三个元语：记忆 Memory
            </Chip>
          </div>
        </Card>
      </div>

      {/* ---------- left stage · b1–b3: Run + the three arrows (fig 4) ---------- */}
      <div style={{opacity: s1}}>
        <Node x={RUN.x} y={RUN.y} w={RUN.w} h={RUN.h} f={b[1]} name="Run" role="The agent loop" on={b[2] >= 0} size={40} />
        {arrows.map((a) => (
          <React.Fragment key={a.en}>
            <Wire pts={a.dir === 'l' ? [[628, a.y], [RUN.x + RUN.w + 8, a.y]] : [[RUN.x + RUN.w + 8, a.y], [628, a.y]]} p={prog(a.on, 14)} color={a.c} w={6} />
            <Abs x={RUN.x + RUN.w + 14} y={a.y - 76} w={290} style={{...rise(a.on, 10), textAlign: 'center'}}>
              <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 28, color: a.c}}>{a.zh}</div>
              <div style={{fontFamily: FONT_ZH, fontWeight: 700, fontSize: 20, color: a.c, opacity: 0.85}}>{a.en}</div>
            </Abs>
            <Packet pts={a.dir === 'l' ? [[628, a.y], [RUN.x + RUN.w + 8, a.y]] : [[RUN.x + RUN.w + 8, a.y], [628, a.y]]} t={prog(a.on + 8, 20)} color={a.c} />
          </React.Fragment>
        ))}
      </div>

      {/* ---------- left stage · b4–b5: rule of thumb + pointer ---------- */}
      <div style={{opacity: s2}}>
        <Card x={100} y={236} w={500} h={300} f={b[4]} state={b[5] >= 0 ? 'done' : 'lit'}>
          <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: ACC}}>RULE OF THUMB · 经验法则</div>
          <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 44, color: PP.ink, marginTop: 18, lineHeight: 1.3, ...rise(at(b, d, 4, 0.35), 12)}}>
            记忆里只存
            <br />
            agent <A>再也查不到</A>的东西
          </div>
        </Card>
        <Card x={100} y={556} w={500} h={300} f={b[5]} state={b[5] >= 0 ? 'lit' : 'wait'}>
          <div style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 28, color: PP.ink}}>已经在别的系统里？</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 20}}>
            <div style={{padding: '14px 18px', borderRadius: 14, border: `2px solid ${PP.ink}`, background: '#fff', fontFamily: FONT_ZH, fontWeight: 800, fontSize: 26, textAlign: 'center', lineHeight: 1.25}}>
              工单系统
              <div style={{fontFamily: FONT_MONO, fontSize: 18, color: PP.sub}}>issue tracker</div>
            </div>
            <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 34, color: ACC, opacity: prog(at(b, d, 5, 0.6), 10)}}>←</span>
            <div style={{padding: '14px 16px', borderRadius: 14, border: `3px dashed ${ACC}`, background: ACC_SOFT, fontFamily: FONT_ZH, fontWeight: 800, fontSize: 26, color: ACC, lineHeight: 1.25, ...rise(at(b, d, 5, 0.65), 10)}}>
              只存一条指针
              <div style={{fontFamily: FONT_MONO, fontSize: 18}}>save a pointer</div>
            </div>
          </div>
          <div style={{marginTop: 18, fontFamily: FONT_ZH, fontWeight: 600, fontSize: 24, color: PP.sub, ...rise(at(b, d, 5, 0.7), 10)}}>要用时再去原处查</div>
        </Card>
      </div>

      {/* ---------- left stage · b6: dreaming ---------- */}
      <div style={{opacity: s3}}>
        <Card x={100} y={236} w={500} h={620} f={b[6]} state="lit">
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <span style={{fontSize: 44}}>🌙</span>
            <span style={{fontFamily: FONT_MONO, fontWeight: 800, fontSize: 40, color: ACC}}>dreaming</span>
          </div>
          <div style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 28, color: PP.sub, marginTop: 6}}>可选的“做梦”整理</div>
          {[
            ['回看过去的会话', 'reviews past sessions', b[6] + 6],
            ['替换过期条目', 'replace outdated entries', at(b, d, 6, 0.53)],
            ['找出跨很多轮才看得出的规律', 'find patterns across many runs', at(b, d, 6, 0.72)],
          ].map(([zh, en, f], i) => (
            <div key={zh as string} style={{display: 'flex', gap: 16, marginTop: i ? 18 : 26, ...rise(f as number, 12)}}>
              <StepNum n={i + 1} size={42} />
              <div>
                <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 28, color: PP.ink, lineHeight: 1.28, whiteSpace: 'nowrap'}}>{zh}</div>
                <div style={{fontFamily: 'Inter, "Noto Sans SC", sans-serif', fontWeight: 600, fontSize: 24, color: PP.sub, lineHeight: 1.25}}>{en}</div>
              </div>
            </div>
          ))}
          <div style={{position: 'absolute', left: 28, right: 28, bottom: 22, padding: '12px 18px', borderRadius: 14, background: '#F5F2EC', fontFamily: 'Inter, "Noto Sans SC", sans-serif', fontWeight: 600, fontSize: 24, color: PP.sub, lineHeight: 1.35, ...rise(at(b, d, 6, 0.85), 10)}}>
            “Dreaming can replace outdated entries and find patterns that only show up across many runs.”
          </div>
        </Card>
        <Zzz x={520} y={290} on={s3} color={ACC} size={30} />
      </div>

      {/* ---------- the memory directory (fig 4) ---------- */}
      <div style={{position: 'absolute', left: TBL.x, top: TBL.y, width: TBL.w, height: TBL.h, borderRadius: 24, background: '#ECE7DD', border: `3px solid ${b[1] >= 0 && b[2] < 0 ? ACC : 'transparent'}`, ...rise(b[1] - 4, 16)}}>
        <div style={{position: 'absolute', left: 28, top: 18, display: 'flex', alignItems: 'baseline', gap: 14}}>
          <span style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: ACC}}>Memory 记忆</span>
          <span style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 600, color: PP.sub}}>Directory of files · 文件目录</span>
        </div>
        <div style={{position: 'absolute', right: 24, top: 16, display: 'flex', gap: 10}}>
          <span style={rise(at(b, d, 1, 0.32), 10)}>
            <Chip tone="ink" size={22}>
              存在数据库 / 对象存储
            </Chip>
          </span>
          <span style={rise(at(b, d, 1, 0.74), 10)}>
            <Chip tone="accent" size={22}>
              比 worker 活得更久
            </Chip>
          </span>
        </div>
      </div>
      <Abs x={RX + 26} y={308} w={RW - 52} style={{...rise(b[1] + 6, 10), display: 'flex', fontFamily: FONT_ZH, fontWeight: 800, fontSize: 22, color: PP.sub}}>
        <span style={{width: 270}}>Name</span>
        <span style={{flex: 1}}>What it holds</span>
        <span>Read</span>
      </Abs>
      {rows.map(([on, off, name, zh, en, read, note], i) => (
        <FileRow key={name} x={RX} y={RY[i]} w={RW} h={RH} f={on} state={b[1] < 0 ? 'wait' : st(on, off)} name={name} zh={zh} en={en} read={read} note={note} />
      ))}
      {/* brace grouping the three every-run files */}
      <div style={{position: 'absolute', left: RX - 10, top: RY[0] - 6, width: 6, height: RY[2] + RH - RY[0] + 12, borderRadius: 3, background: ACC, opacity: prog(r2 + 20, 12) * (b[3] >= 0 ? 0.5 : 1)}} />
      {/* b4: dim everything that is not memory-worthy; b6: dreaming touches notes/ */}
      <Halo x={RX} y={RY[3]} w={RW} h={RH * 2 + 10} f={b[6] + 10} on={b[6] >= 0} />
      <Src f={b[0]}>重绘自原文 Fig. 4 · 文件名与用途照原图</Src>
      <Abs x={0} y={0} style={{opacity: 0}}>{frame}</Abs>
      </Drift>
    </>
  );
};

// =================================================================== permissions
const COLX = [100, 680, 1260];
const CW = 560;
const CY = 372;
const CH = 500;

export const Permissions: React.FC = () => {
  const b = useBeats();
  const d = useDurs();
  const frame = useCurrentFrame();

  const band0 = 1 - prog(b[1], 14);
  const band1 = prog(b[1], 14, 4);
  const outcomes: [string, string, number, string][] = [
    ['自己放行', 'proceed on its own', b[1] + 6, PP.good],
    ['拦下', 'block it', at(b, d, 1, 0.3), PP.bad],
    ['等用户批准', 'wait for approval', at(b, d, 1, 0.5), ACC],
  ];

  // card 1: credential store (b2–b3)
  const c1 = st(b[2], b[4]);
  const reqT = prog(b[2] + 10, 30); // agent -> proxy, no credentials
  const inject = at(b, d, 2, 0.47);
  const fwd = at(b, d, 2, 0.85);
  // card 2: auto mode (b4)
  const c2 = st(b[4], b[5]);
  // card 3: deferred (b5–b6)
  const c3 = st(b[5], -1);

  return (
    <>
      <ProdBg />
      <Drift zoom={0.025} dy={-12}>
      <Head eyebrow="元语 4 · PERMISSIONS" f={b[0]} size={60}>
        无人值守时，<A>每次工具调用</A>怎么把关？
      </Head>
      <PrimNav cur={3} f={b[0]} />

      {/* ---- top band · b0: 3 a.m., nobody watching ---- */}
      <div style={{opacity: band0}}>
        <Abs x={100} y={226} w={1720} style={{...rise(b[0] - 6, 14), display: 'flex', alignItems: 'center', gap: 30, height: 120, padding: '0 34px', boxSizing: 'border-box', borderRadius: 22, background: PP.dark}}>
          <span style={{fontSize: 52}}>🌙</span>
          <span style={{fontFamily: FONT_MONO, fontWeight: 800, fontSize: 56, color: '#fff'}}>03:00</span>
          <Clawd size={84} />
          <span style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 32, color: '#fff'}}>agent 自己在跑：拿着用户的权限，没人盯着</span>
          <span style={{marginLeft: 'auto', fontFamily: FONT_ZH, fontWeight: 700, fontSize: 22, color: 'rgba(255,255,255,0.6)'}}>holds the user's access · operates unattended</span>
        </Abs>
      </div>
      {/* ---- top band · b1+: the per-call decision ---- */}
      <div style={{opacity: band1}}>
        <Abs x={100} y={226} w={1720} style={{display: 'flex', alignItems: 'center', gap: 22, height: 120, padding: '0 30px', boxSizing: 'border-box', borderRadius: 22, background: '#fff', border: `2px solid ${PP.line}`}}>
          <span style={{padding: '10px 20px', borderRadius: 14, background: PP.ink, color: '#fff', fontFamily: FONT_MONO, fontWeight: 800, fontSize: 28}}>tool call</span>
          <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 30, color: PP.ink}}>每次调用都要决定 →</span>
          {outcomes.map(([zh, en, f, c]) => (
            <span key={zh} style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', padding: '8px 22px', borderRadius: 16, border: `3px solid ${c}`, background: `${c}14`, ...rise(f, 10)}}>
              <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 30, color: c}}>{zh}</span>
              <span style={{fontFamily: FONT_MONO, fontWeight: 600, fontSize: 17, color: c}}>{en}</span>
            </span>
          ))}
          <span style={{marginLeft: 'auto', fontFamily: FONT_ZH, fontWeight: 900, fontSize: 30, color: ACC, ...rise(at(b, d, 1, 0.8), 10)}}>靠三个组件 ↓</span>
        </Abs>
      </div>

      {/* ---- card 1 · credential store ---- */}
      <Card x={COLX[0]} y={CY} w={CW} h={CH} f={b[2]} state={c1}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <StepNum n={1} on={c1 === 'lit'} size={40} />
          <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 36, color: c1 === 'lit' ? ACC : PP.ink}}>凭证存储</span>
          <span style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 20, color: PP.sub}}>Credential store</span>
        </div>
        {/* agent environment boundary */}
        <div style={{position: 'absolute', left: 20, top: 96, width: 208, height: 254, borderRadius: 16, border: `3px dashed ${PP.sub}`}}>
          <div style={{position: 'absolute', left: 12, top: 8, fontFamily: FONT_ZH, fontWeight: 800, fontSize: 24, color: PP.sub}}>agent 的环境</div>
          <div style={{position: 'absolute', left: 54, top: 72}}>
            <Clawd size={100} />
          </div>
          <div style={{position: 'absolute', left: 8, top: 164, width: 192, textAlign: 'center', fontFamily: FONT_ZH, fontWeight: 800, fontSize: 25, color: PP.ink, ...rise(b[2] + 4, 10)}}>
            请求<span style={{color: PP.bad}}>不带</span>凭证
          </div>
        </div>
        {/* proxy outside */}
        <div style={{position: 'absolute', left: 292, top: 96, width: 226, height: 254, borderRadius: 16, background: inject >= 0 ? ACC_SOFT : '#F5F2EC', border: `3px solid ${inject >= 0 ? ACC : PP.line}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, opacity: 0.4 + 0.6 * prog(inject + 10, 12)}}>
          <span style={{fontFamily: FONT_MONO, fontWeight: 800, fontSize: 30, color: PP.ink}}>Proxy</span>
          <span style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 25, color: PP.ink, whiteSpace: 'nowrap'}}>代理（环境之外）</span>
          <span style={{fontSize: 40, marginTop: 4, opacity: prog(inject, 10)}}>🔑</span>
          <span style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 25, color: ACC, opacity: prog(inject, 10)}}>注入真实凭证</span>
        </div>
        <div style={{position: 'absolute', left: 20, top: 366, width: 498, fontFamily: FONT_ZH, fontWeight: 800, fontSize: 27, color: PP.ink, ...rise(fwd, 10)}}>
          → 带上凭证，再转发出去
        </div>
        <div style={{position: 'absolute', left: 20, top: 412, opacity: prog(at(b, d, 3, 0.5), 10)}}>
          <Chip tone="good" size={25}>
            密码、访问令牌始终不进 agent 的环境
          </Chip>
        </div>
      </Card>
      {c1 !== 'wait' && (
        <>
          <Wire pts={[[COLX[0] + 230, CY + 220], [COLX[0] + 290, CY + 220]]} p={prog(b[2] + 8, 12)} color={PP.ink} w={4} />
          <Packet pts={[[COLX[0] + 150, CY + 220], [COLX[0] + 290, CY + 220]]} t={reqT} color={PP.sub} />
          <Packet pts={[[COLX[0] + 410, CY + 220], [COLX[0] + 560, CY + 220]]} t={prog(fwd, 24)} color={ACC} />
        </>
      )}
      <Halo x={COLX[0] + 20} y={CY + 96} w={208} h={254} f={at(b, d, 3, 0.5)} on={b[3] >= 0 && b[4] < 0} color={PP.good} r={16} />

      {/* ---- card 2 · auto mode ---- */}
      <Card x={COLX[1]} y={CY} w={CW} h={CH} f={b[4]} state={c2}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <StepNum n={2} on={c2 === 'lit'} size={40} />
          <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 36, color: c2 === 'lit' ? ACC : PP.ink}}>自动模式</span>
          <span style={{fontFamily: 'Inter, "Noto Sans SC", sans-serif', fontWeight: 700, fontSize: 24, color: PP.sub}}>Auto mode</span>
        </div>
        <div style={{display: 'grid', gap: 24, marginTop: 34}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, ...rise(b[4] + 6, 10)}}>
            <span style={{padding: '10px 18px', borderRadius: 12, background: '#F5F2EC', fontFamily: FONT_ZH, fontWeight: 800, fontSize: 28}}>较高风险的动作</span>
            <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 30, color: PP.sub}}>→</span>
            <span style={{padding: '10px 18px', borderRadius: 12, border: `3px solid ${ACC}`, fontFamily: FONT_ZH, fontWeight: 900, fontSize: 28, color: ACC, ...rise(at(b, d, 4, 0.31), 10)}}>分类器审查</span>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, ...rise(at(b, d, 4, 0.45), 10)}}>
            <StepNum n="✗" size={44} color={PP.bad} />
            <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 33, color: PP.bad}}>判定危险的，拦下</span>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, ...rise(at(b, d, 4, 0.69), 10)}}>
            <StepNum n="↻" size={44} color={PP.good} />
            <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 33, color: PP.good}}>Claude 换个更安全的做法</span>
          </div>
        </div>
        <div style={{position: 'absolute', left: 28, right: 28, bottom: 26, padding: '14px 18px', borderRadius: 14, background: '#F5F2EC', fontFamily: FONT_ZH, fontWeight: 700, fontSize: 26, color: PP.ink, lineHeight: 1.4, ...rise(at(b, d, 4, 0.8), 10)}}>
          最重要的决定，仍要用户来审（原文）
        </div>
      </Card>

      {/* ---- card 3 · deferred tool calls ---- */}
      <Card x={COLX[2]} y={CY} w={CW} h={CH} f={b[5]} state={c3}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <StepNum n={3} on={c3 === 'lit'} size={40} />
          <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 34, color: c3 === 'lit' ? ACC : PP.ink}}>延迟工具调用</span>
        </div>
        <div style={{fontFamily: 'Inter, "Noto Sans SC", sans-serif', fontWeight: 700, fontSize: 24, color: PP.sub, marginTop: 2}}>Deferred tool calls</div>
        {[
          ['⏸', '需要澄清或批准', at(b, d, 5, 0.43), ACC],
          ['💾', '本轮结束，会话停在调用中途存下', at(b, d, 5, 0.6), ACC],
          ['🪪', '请求展示给用户（如 MCP Apps 卡片）', b[6], PP.ink],
          ['📥', '答复作为新事件进收件箱', at(b, d, 6, 0.2), PP.ink],
          ['▶', '启动新一轮，恢复存下的会话', at(b, d, 6, 0.43), PP.good],
        ].map(([ic, t, f, c], i) => (
          <div key={t as string} style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: i ? 12 : 16, ...rise(f as number, 10)}}>
            <span style={{width: 40, fontSize: 28, textAlign: 'center'}}>{ic}</span>
            <span style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 26, color: c as string, lineHeight: 1.28}}>{t}</span>
          </div>
        ))}
        <div style={{position: 'absolute', left: 28, right: 28, bottom: 22, padding: '12px 16px', borderRadius: 14, background: '#DDF3E7', fontFamily: FONT_ZH, fontWeight: 800, fontSize: 25, color: PP.good, ...rise(at(b, d, 6, 0.75), 10)}}>
          等待期间，worker 照样处理别的事件
        </div>
      </Card>
      {/* sleeping session while the deferred call waits */}
      <Zzz x={COLX[2] + CW - 90} y={CY + 150} on={prog(at(b, d, 5, 0.65), 10) * (1 - prog(at(b, d, 6, 0.43), 10))} color={ACC} size={30} />
      <Src f={b[0]}>依据原文 §Permissions 三个组件</Src>
      <Illus x={1730} y={872} f={b[0]} />
      <Abs x={0} y={0} style={{opacity: 0}}>{frame}</Abs>
      </Drift>
    </>
  );
};
