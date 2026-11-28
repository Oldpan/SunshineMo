// Data-story interlude: context_chart (7 beats). Redraws the article's Figure 5 (context used over time) and grows
// the line sentence by sentence: fixed band → first run → asleep → existing session (whole transcript) climbs →
// compaction drop → asleep → new session (last few messages) starts above the band. Values are illustrative (示意).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {ACC, Abs, at, clamp01, COL, DataBg, Drift, Illus, Label, lerp, PrimNav, prog, rise, Sans, Src, useDurs, Wire} from './common';

type Pt = [number, number];
const INK = '#1B1B1B';
const SUB = '#6F6C66';
const GREY = '#9A968E';
const FILL = 'rgba(242,190,160,0.32)';
const BAND = '#E4DED2';
const EN_FONT = 'Inter, "Noto Sans SC", sans-serif';

// chart geometry (Figure 5 scaled: fig x 90..1130 → 180..1720, fig y 470 → 730 at 4/3)
const X0 = 180;
const X1 = 1720;
const AXIS = 730;
const BAND_TOP = 650;
const LIMIT = 226;
const STORE = {y: 798, h: 58};

const G1: Pt[] = [
  [X0, BAND_TOP],
  [402, 539],
];
const A1: Pt[] = [
  [402, 539],
  [528, 539],
];
const G2: Pt[] = [
  [528, 539],
  [1017, 299],
  [1017, 510],
  [1209, 414],
];
const A2: Pt[] = [
  [1209, 414],
  [1335, 414],
  [1335, 610],
];
const G3: Pt[] = [
  [1335, 610],
  [X1, 420],
];

/** Points revealed so far, given a progress value per segment. */
const reveal = (pts: Pt[], ps: number[]): Pt[] => {
  if (ps[0] <= 0) return [];
  const out: Pt[] = [pts[0]];
  for (let i = 0; i < pts.length - 1; i++) {
    const p = clamp01(ps[i] ?? 0);
    if (p <= 0) break;
    out.push([lerp(pts[i][0], pts[i + 1][0], p), lerp(pts[i][1], pts[i + 1][1], p)]);
    if (p < 1) break;
  }
  return out;
};
const poly = (pts: Pt[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');

const Run: React.FC<{pts: Pt[]}> = ({pts}) => {
  if (pts.length < 2) return null;
  const last = pts[pts.length - 1];
  const area = `${poly(pts)} L${last[0]} ${BAND_TOP} L${pts[0][0]} ${BAND_TOP} Z`;
  return (
    <>
      <path d={area} fill={FILL} />
      <path d={poly(pts)} fill="none" stroke={ACC} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
    </>
  );
};

const Dashed: React.FC<{pts: Pt[]; ps: number[]}> = ({pts, ps}) => {
  const r = reveal(pts, ps);
  if (r.length < 2) return null;
  return <path d={poly(r)} fill="none" stroke={GREY} strokeWidth={4} strokeDasharray="12 9" />;
};

const T: React.FC<{children: React.ReactNode; size?: number; w?: number; c?: string; style?: React.CSSProperties}> = ({children, size = 30, w = 700, c = INK, style}) => (
  <Sans size={size} w={w} color={c} style={{lineHeight: 1.25, ...style}}>
    {children}
  </Sans>
);
const En: React.FC<{children: React.ReactNode; c?: string; size?: number; inline?: boolean}> = ({children, c = SUB, size = 24, inline}) =>
  inline ? (
    <span style={{marginLeft: 10, fontFamily: EN_FONT, fontSize: size, fontWeight: 500, color: c, whiteSpace: 'nowrap'}}>{children}</span>
  ) : (
    <div style={{fontFamily: EN_FONT, fontSize: size, fontWeight: 500, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'}}>{children}</div>
  );

export const ContextChart: React.FC = () => {
  const b = useBeats();
  const d = useDurs();
  const frame = useCurrentFrame();

  // ---- cues
  const fAxes = b[0];
  const fBand = b[1];
  const fG1 = at(b, d, 1, 0.5);
  const fLean = b[2];
  const fCache = at(b, d, 2, 0.4);
  const fA1 = b[3];
  const fEvent = at(b, d, 3, 0.2);
  const fStore = at(b, d, 3, 0.45);
  const fExist = at(b, d, 3, 0.7);
  const fWhole = b[4] + 4;
  const fClimb = at(b, d, 4, 0.12);
  const climbDur = Math.max(40, Math.round(d[4] * 0.78));
  const fLimit = b[5];
  const fDrop = at(b, d, 5, 0.32);
  const fRegrow = at(b, d, 5, 0.6);
  const fA2 = b[6];
  const fLast = at(b, d, 6, 0.14);
  const fG3 = at(b, d, 6, 0.24);
  const fTake = at(b, d, 6, 0.55);

  // ---- line pieces
  const g1 = reveal(G1, [prog(fG1, 46)]);
  const a1 = [prog(fA1, 26)];
  const g2 = reveal(G2, [prog(fClimb, climbDur), prog(fDrop, 9), prog(fRegrow, 40)]);
  const a2 = [prog(fA2, 16), prog(fA2, 12, 16)];
  const g3 = reveal(G3, [prog(fG3, 70)]);

  const pulse = 0.5 + 0.5 * Math.sin(frame / 7);
  const limitHot = fLimit >= 0 ? prog(fLimit, 10) * (1 - prog(fDrop, 30, 20)) : 0;
  const leanCard = prog(fLean, 16) * (1 - prog(b[3], 12));
  const bandHot = fLean >= 0 && b[3] < 0 ? prog(fLean, 12) : 0;
  const memHot = fTake >= 0 ? prog(fTake, 12) : 0;
  const sheenT = fCache >= 0 ? ((fCache % 90) / 90) : -1;

  const svg = {position: 'absolute' as const, left: 0, top: 0, overflow: 'visible' as const, pointerEvents: 'none' as const};

  return (
    <>
      <DataBg />
      <PrimNav cur={2} f={b[0]} />
      <Drift zoom={0.01} dy={-4}>
        {/* title */}
        <Abs x={100} y={58}>
          <div style={rise(b[0], 10)}>
            <Label color={ACC}>INSIDE THE CONTEXT WINDOW</Label>
          </div>
          <div style={rise(b[0], 16)}>
            <Sans size={60} w={900} color={INK}>
              上下文窗口，怎么管？
            </Sans>
          </div>
        </Abs>

        {/* axes */}
        <svg width={1920} height={1080} style={svg}>
          <line x1={X0} y1={AXIS} x2={X0} y2={AXIS - (AXIS - 206) * prog(fAxes, 20, 10)} stroke={INK} strokeWidth={3} />
          <line x1={X0} y1={AXIS} x2={X0 + (1770 - X0) * prog(fAxes, 26, 10)} y2={AXIS} stroke={INK} strokeWidth={3} />
          {prog(fAxes, 26, 10) > 0.97 && <path d={`M1772 ${AXIS} l-18 -9 v18 z`} fill={INK} />}
          <line
            x1={X0}
            y1={LIMIT}
            x2={X0 + (X1 - X0) * prog(fAxes, 30, 24)}
            y2={LIMIT}
            stroke={limitHot > 0 ? COL.bad : GREY}
            strokeWidth={limitHot > 0 ? 4 : 3}
            strokeDasharray="12 10"
            opacity={limitHot > 0 ? 0.6 + 0.4 * pulse : 1}
          />
        </svg>
        <Abs x={X0 - 4} y={176} style={rise(fAxes, 8, 16)}>
          <T size={26} w={700} c={SUB}>
            上下文占用
          </T>
          <En inline>Context used</En>
        </Abs>
        <Illus x={470} y={180} f={fAxes - 20} />
        <Abs x={X1 - 500} y={182} w={500} style={{...rise(fAxes - 24, 8), textAlign: 'right'}}>
          <T size={26} w={800} c={limitHot > 0 ? COL.bad : SUB}>
            窗口上限
          </T>
          <En inline c={limitHot > 0 ? COL.bad : SUB}>
            Context limit
          </En>
        </Abs>
        <Abs x={1786} y={700} style={rise(fAxes - 24, 8)}>
          <T size={26} w={700} c={SUB}>
            时间
          </T>
          <En>Time</En>
        </Abs>

        {/* b0: disk state is handled by the memory directory; what about the context window? */}
        <Abs x={X0} y={330} w={X1 - X0} style={{...rise(at(b, d, 0, 0.2), 14, 16, fBand), textAlign: 'center'}}>
          <div>
            <T size={32} w={600} c={GREY}>
              磁盘上的状态 → 记忆目录 ✓
            </T>
          </div>
          <div style={{marginTop: 18, opacity: prog(at(b, d, 0, 0.35), 14)}}>
            <T size={52} w={900}>
              模型的上下文窗口 → <span style={{color: ACC, fontFamily: EN_FONT}}>?</span>
            </T>
            <En inline size={28}>
              context window
            </En>
          </div>
        </Abs>

        {/* fixed band: on every run */}
        <div
          style={{
            position: 'absolute',
            left: X0 + 2,
            top: BAND_TOP,
            width: (X1 - X0) * prog(fBand, 24),
            height: AXIS - BAND_TOP - 2,
            background: BAND,
            overflow: 'hidden',
            boxShadow: bandHot > 0 ? `inset 0 0 0 ${3 + 2 * pulse}px ${ACC}` : 'none',
          }}
        >
          {sheenT >= 0 && <div style={{position: 'absolute', top: 0, bottom: 0, left: `${-20 + sheenT * 130}%`, width: '14%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)', transform: 'skewX(-20deg)'}} />}
        </div>
        <Abs x={556} y={BAND_TOP + 6} w={750} style={{...rise(fBand - 12, 8), textAlign: 'center', whiteSpace: 'nowrap'}}>
          <div>
            <T size={26} w={900}>
              每轮都带：
            </T>
            <T size={26} w={600}>
              系统提示词 · 工具定义 ·{' '}
              <span style={{color: memHot > 0 ? ACC : INK, fontWeight: memHot > 0 ? 900 : 600, background: memHot > 0 ? `rgba(226,96,63,${0.14 + 0.1 * pulse})` : 'transparent', borderRadius: 6, padding: '0 6px'}}>记忆</span>
            </T>
          </div>
          <En size={24}>On every run: system prompt, tools, memory</En>
        </Abs>

        {/* b2: keep it lean + prompt caching */}
        {leanCard > 0 && (
          <>
            <svg width={1920} height={1080} style={{...svg, opacity: leanCard}}>
              <path d="M1180 586 L1180 640" stroke={ACC} strokeWidth={4} fill="none" />
              <path d="M1180 646 l-10 -16 h20 z" fill={ACC} />
            </svg>
            <Abs x={900} y={384} w={600} style={{opacity: leanCard, transform: `translateY(${(1 - prog(fLean, 16)) * 16}px)`, background: '#FFFFFF', border: `3px solid ${ACC}`, borderRadius: 18, padding: '20px 28px', boxShadow: '0 10px 28px rgba(0,0,0,0.08)'}}>
              <div>
                <T size={34} w={900}>
                  ① 尽量精简
                </T>
                <En inline>keep it lean</En>
              </div>
              <div style={{marginTop: 8, opacity: prog(fCache, 12), transform: `translateY(${(1 - prog(fCache, 12)) * 10}px)`}}>
                <T size={34} w={900} c={ACC}>
                  ② 提示词缓存
                </T>
                <En inline>prompt caching</En>
                <div>
                  <T size={28} w={600} c={SUB}>
                    降低成本 · lower costs
                  </T>
                </div>
              </div>
            </Abs>
          </>
        )}
        <Abs x={X1 - 230} y={BAND_TOP + 20} w={220} style={{opacity: prog(b[3], 12), textAlign: 'right'}}>
          <span style={{fontFamily: '"Noto Sans SC", sans-serif', fontSize: 24, fontWeight: 800, color: ACC, border: `2px solid ${ACC}`, borderRadius: 999, padding: '2px 12px'}}>精简 + 缓存</span>
        </Abs>

        {/* the line */}
        <svg width={1920} height={1080} style={svg}>
          <Run pts={g1} />
          <Dashed pts={A1} ps={a1} />
          <Run pts={g2} />
          <Dashed pts={A2} ps={a2} />
          <Run pts={g3} />
          {g3.length >= 2 && prog(fG3, 70) >= 1 && (
            <>
              <circle cx={X1} cy={420} r={22 + 6 * pulse} fill={ACC} opacity={0.18} />
              <circle cx={X1} cy={420} r={11} fill={ACC} stroke="#fff" strokeWidth={4} />
            </>
          )}
        </svg>
        {/* compaction flash */}
        {fDrop >= 0 && fDrop < 24 && <div style={{position: 'absolute', left: 1017 - 40, top: 290, width: 80, height: 230, background: `radial-gradient(ellipse, rgba(226,96,63,${0.35 * (1 - fDrop / 24)}) 0%, transparent 70%)`}} />}

        {/* asleep labels */}
        <Abs x={402} y={556} w={126} style={{...rise(fA1 - 10, 8), textAlign: 'center'}}>
          <T size={26} w={700} c={SUB}>
            睡着
          </T>
          <En c={GREY}>Asleep</En>
        </Abs>
        <Abs x={1209} y={432} w={126} style={{...rise(fA2 - 10, 8), textAlign: 'center'}}>
          <T size={26} w={700} c={SUB}>
            睡着
          </T>
          <En c={GREY}>Asleep</En>
        </Abs>

        {/* b3: new event — the user replied */}
        <Abs x={300} y={386} style={{...rise(fEvent, 10, 16, fDrop), background: INK, color: '#fff', borderRadius: 12, padding: '6px 16px', fontFamily: '"Noto Sans SC", sans-serif', fontSize: 28, fontWeight: 800, whiteSpace: 'nowrap'}}>
          新事件：用户回复了
        </Abs>

        {/* stored state */}
        <div style={{position: 'absolute', left: X0, top: STORE.y, width: X1 - X0, height: STORE.h, borderRadius: 14, background: BAND, opacity: prog(fStore, 16), transform: `translateY(${(1 - prog(fStore, 16)) * 12}px)`}} />
        <Abs x={X0} y={STORE.y + 10} w={X1 - X0} style={{...rise(fStore, 8), textAlign: 'center', whiteSpace: 'nowrap'}}>
          <T size={30} w={900}>
            存储的状态
          </T>
          <En inline>Stored state</En>
          <T size={26} w={600} c={SUB} style={{marginLeft: 22}}>
            跨轮保留
          </T>
          <En inline>Carries over between runs</En>
        </Abs>

        {/* whole transcript → existing session */}
        <Wire pts={[[528, STORE.y - 4], [528, 548]]} p={prog(fWhole, 18)} color={ACC} w={5} />
        <Abs x={546} y={738} style={rise(fWhole, 8)}>
          <T size={28} w={800} c={ACC}>
            完整对话记录
          </T>
          <En inline c={ACC}>
            whole transcript
          </En>
        </Abs>
        <Abs x={548} y={566} style={rise(fExist, 10)}>
          <T size={32} w={900}>
            复用现有会话
          </T>
          <En inline size={26} c={INK}>
            Existing session
          </En>
        </Abs>

        {/* compaction */}
        <Abs x={1040} y={258} style={rise(fDrop, 10)}>
          <T size={34} w={900}>
            上下文压缩
          </T>
          <En inline size={28} c={INK}>
            Compaction
          </En>
          <div>
            <T size={28} w={600} c={SUB}>
              老对话浓缩成摘要
            </T>
          </div>
          <En>Older transcript becomes a summary</En>
        </Abs>

        {/* last few messages → new session */}
        <Wire pts={[[1335, STORE.y - 4], [1335, 620]]} p={prog(fLast, 18)} color={ACC} w={5} />
        <Abs x={1353} y={738} style={rise(fLast, 8)}>
          <T size={28} w={800} c={ACC}>
            最近几条消息
          </T>
          <En inline c={ACC}>
            last few messages
          </En>
        </Abs>
        <Abs x={1372} y={392} style={rise(fG3 - 6, 10)}>
          <T size={32} w={900}>
            开新会话
          </T>
          <En inline size={26} c={INK}>
            New session
          </En>
        </Abs>

        {/* b6 takeaway */}
        <Abs x={214} y={238} w={590} style={{...rise(fTake, 14), background: '#FFFFFF', border: `3px solid ${INK}`, borderRadius: 18, padding: '18px 26px', boxShadow: '0 10px 28px rgba(0,0,0,0.08)'}}>
          <T size={34} w={900}>
            两种做法都会丢细节
          </T>
          <div style={{marginTop: 4, opacity: prog(fTake, 12, 16)}}>
            <T size={32} w={900} c={ACC}>
              → 要紧的，随时写进记忆
            </T>
          </div>
          <div style={{opacity: prog(fTake, 12, 24)}}>
            <En>Both approaches lose detail · save to memory</En>
          </div>
        </Abs>

        <Src f={b[0]} color={SUB}>
          来源：Anthropic · William Hu《Building always-on agents》§Inside the context window · Figure 5（曲线高度为示意）
        </Src>
      </Drift>
    </>
  );
};
