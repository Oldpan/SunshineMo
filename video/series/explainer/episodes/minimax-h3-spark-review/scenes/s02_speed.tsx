// Scene 2: s02_speed (5 beats: b[0]..b[4], v2 streamlined) · DataStage16.
// Proportional latency racer bars (0..460s scale) across T2I 2K/4K, Single Edit 2K/4K, and Multi-Edit 2/3/4-ref 2K/4K.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  at,
  Chip,
  DataStage16,
  FONT_MONO,
  FONT_NUM,
  FONT_ZH,
  lerp,
  PAL,
  PP,
  ProdCard,
  prog,
  rise,
  SceneHead16,
  ShutterFlashIn,
  ShutterFlashOut,
  SparkTimer,
  SrcCaption16,
  StampSlam,
  subStart,
  useBeats,
  useDurs,
  useImpactShake,
  useScene,
} from './vfx';

export const S02Speed: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();
  const d = useDurs();

  // Impact micro-shakes synced to 5.8x 4K jump (b1 sub 1) and 455.9s / 7.5 min max load (b4 sub 1)
  const sh = useImpactShake([subStart(scene, 1, 1), subStart(scene, 4, 1)], 10);

  const phase = b[4] >= 0 ? 4 : b[3] >= 0 ? 3 : b[2] >= 0 ? 2 : b[1] >= 0 ? 1 : 0;

  const panelStyle = (lit: boolean, accent: string): React.CSSProperties => ({
    position: 'absolute',
    borderRadius: 18,
    background: PP.card,
    border: `${lit ? 3 : 2}px solid ${lit ? accent : PP.line}`,
    boxShadow: lit ? '0 12px 30px rgba(40,30,20,0.10)' : '0 4px 16px rgba(40,30,20,0.05)',
    padding: '14px 24px',
    boxSizing: 'border-box',
  });

  return (
    <DataStage16 chapter={1} shake={sh} accent={PAL.purple}>
      <ShutterFlashIn dur={10} color="#FFFFFF" />

      <SceneHead16
        eyebrow="BENCHMARK 02 · CLIENT LATENCY AUDIT"
        title={
          <>
            出图速度：<span style={{color: PAL.purple}}>2K 飞快，但 4K 叠多图真磨性子</span>
          </>
        }
        sub="同台 DGX Spark FP8 实测"
        right={
          <Chip tone="ink" size={22}>
            统一坐标尺 0 – 460 秒
          </Chip>
        }
      />

      {/* ---------------- Left Column: 3 Proportional Latency Cards (maxValue=460) ---------------- */}
      {/* Group 1 Card (y 192..362): T2I 2K (b0) & 4K (b1) */}
      <div style={{...panelStyle(b[2] < 0, PAL.purple), left: 88, top: 192, width: 1120, height: 170}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <span style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 900, color: PAL.ink}}>
            ① 纯文生图 T2I（各 120 张均值）
          </span>
          <span style={{fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: PAL.sub}}>
            r3 英文 vs r5-cn 中文成绩几乎一致
          </span>
        </div>
      </div>
      <SparkTimer
        x={112}
        y={238}
        w={1072}
        f={Math.max(0, b[0])}
        maxValue={460}
        raceFrames={26}
        barH={36}
        items={[{label: '文生图 2K', sub: '19.3s – 19.7s', value: 19.7, color: PAL.green, tag: '刷两条消息', highlight: true}]}
      />
      {b[1] >= 0 && (
        <SparkTimer
          x={112}
          y={298}
          w={1072}
          f={b[1]}
          maxValue={460}
          raceFrames={44}
          barH={36}
          items={[{label: '文生图 4K', sub: '114.6s – 115.0s', value: 115.0, color: PAL.purple, tag: '约 5.8×', highlight: true}]}
        />
      )}

      {/* Group 2 Card (y 374..544): Single Edit 2K & 4K (b2) */}
      <div
        style={{
          ...panelStyle(b[2] >= 0 && b[3] < 0, PAL.blue),
          left: 88,
          top: 374,
          width: 1120,
          height: 170,
          background: b[2] < 0 ? PP.idle : PP.card,
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: b[2] < 0 ? 0.55 : 1}}>
          <span style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 900, color: PAL.ink}}>
            ② 单图 / 双参考编辑（各 30 张均值）
          </span>
          <span style={{fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: PAL.sub}}>
            2K 72–73.4s · 4K 209–210s
          </span>
        </div>
      </div>
      {b[2] >= 0 && (
        <SparkTimer
          x={112}
          y={420}
          w={1072}
          f={b[2]}
          maxValue={460}
          raceFrames={32}
          barH={36}
          items={[{label: '单图编辑 2K', sub: 'r3 72s / r5-cn 73.4s', value: 73.4, color: PAL.blue, tag: '1 分钟+'}]}
        />
      )}
      {at(b, d, 2, 0.44) >= 0 && (
        <SparkTimer
          x={112}
          y={480}
          w={1072}
          f={at(b, d, 2, 0.44)}
          maxValue={460}
          raceFrames={44}
          barH={36}
          items={[{label: '单图编辑 4K', sub: 'r3 209s / r5-cn 210s', value: 210.0, color: '#F29A00', tag: '三分半一张', highlight: true}]}
        />
      )}

      {/* Group 3 Card (y 556..878): Multi-Edit 2K (b3) -> 4-ref 4K (b4) */}
      <div
        style={{
          ...panelStyle(b[3] >= 0, b[4] >= 0 ? PAL.red : PAL.terracotta),
          left: 88,
          top: 556,
          width: 1120,
          height: 322,
          background: b[3] < 0 ? PP.idle : PP.card,
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: b[3] < 0 ? 0.55 : 1}}>
          <span style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 900, color: PAL.ink}}>
            ③ 中文多图合成 Multi-Edit（2–4 张参考图）
          </span>
          <span style={{fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: b[4] >= 0 ? PAL.red : PAL.sub}}>
            {b[4] >= 0 ? '4图 4K 逼近 7 分半 · MemAvailable 最低 23.2 GiB!' : '2K 阶梯上升 · r5-cn 实测'}
          </span>
        </div>
      </div>
      {b[3] >= 0 && (
        <SparkTimer
          x={112}
          y={604}
          w={1072}
          f={b[3]}
          maxValue={460}
          raceFrames={52}
          barH={32}
          items={[
            {label: '多图 2K · 2张', sub: 'n=3', value: 125.7, color: '#5B7CFF'},
            {label: '多图 2K · 3张', sub: 'n=6', value: 184.8, color: '#7254F3'},
            {label: '多图 2K · 4张', sub: 'n=6', value: 291.2, color: PAL.terracotta, tag: '近 5 分钟'},
          ]}
        />
      )}
      {b[4] >= 0 && (
        <SparkTimer
          x={112}
          y={812}
          w={1072}
          f={b[4]}
          maxValue={460}
          raceFrames={56}
          barH={38}
          items={[
            {
              label: '多图 4K · 4张',
              sub: 'n=2 · 极限满载',
              value: 455.9,
              color: PAL.red,
              tag: '将近 7 分半!',
              highlight: true,
            },
          ]}
        />
      )}

      {/* ---------------- Right Column: Dynamic Multiplier & Reality Check ---------------- */}
      <ProdCard
        x={1232}
        y={196}
        w={600}
        h={330}
        f={Math.max(0, frame)}
        state="lit"
        accent={phase === 4 ? PAL.red : phase === 1 ? PAL.purple : PAL.terracotta}
        style={{background: '#16141C', borderColor: phase === 4 ? PAL.red : PAL.purple}}
      >
        <div style={{fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, color: '#B79BFF', letterSpacing: 2}}>
          {phase === 0 && 'T2I · 2K SWEET SPOT'}
          {phase === 1 && '2K vs 4K · 15 PAIRS RATIO'}
          {phase === 2 && 'EDIT OVERHEAD · 单图编辑'}
          {phase === 3 && 'MULTI-REF 2K STAIRCASE'}
          {phase === 4 && 'MAX LOAD · 4图 + 4K'}
        </div>

        {phase === 0 && (
          <div style={{marginTop: 18, ...rise(Math.max(0, frame), 0, 12)}}>
            <div style={{fontFamily: FONT_NUM, fontSize: 92, fontWeight: 900, color: '#3FB950', lineHeight: 1}}>
              {lerp(0, 19.5, prog(Math.max(0, b[0]), 22)).toFixed(1)}
              <span style={{fontSize: 38, marginLeft: 8}}>秒</span>
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 900, color: '#FFFFFF', marginTop: 14}}>
              2K 文生图：刷两条消息就出
            </div>
            <div style={{fontFamily: FONT_MONO, fontSize: 20, color: 'rgba(255,255,255,0.75)', marginTop: 10}}>
              r3 英文 19.3s · r5-cn 中文 19.7s
            </div>
          </div>
        )}

        {phase === 1 && (
          <div style={{marginTop: 18, ...rise(b[1], 4, 12)}}>
            <div style={{fontFamily: FONT_NUM, fontSize: 104, fontWeight: 900, color: '#FFD23F', lineHeight: 1}}>
              ~5.8<span style={{fontSize: 52}}>×</span>
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 900, color: '#FFFFFF', marginTop: 14}}>
              4K 比 2K 稳定慢了近 6 倍
            </div>
            <div style={{fontFamily: FONT_MONO, fontSize: 20, color: 'rgba(255,255,255,0.75)', marginTop: 10}}>
              15 对同题均比：r3 5.83× · r5-cn 5.81×
            </div>
          </div>
        )}

        {phase === 2 && (
          <div style={{marginTop: 18, ...rise(b[2], 4, 12)}}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
              <span style={{fontFamily: FONT_NUM, fontSize: 64, fontWeight: 900, color: '#6AA8FF'}}>73.4s</span>
              <span style={{fontFamily: FONT_ZH, fontSize: 34, color: 'rgba(255,255,255,0.6)'}}>→</span>
              <span style={{fontFamily: FONT_NUM, fontSize: 78, fontWeight: 900, color: '#FFD23F'}}>210s</span>
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: '#FFFFFF', marginTop: 14}}>
              单图编辑：2K 一分多，4K 三分半
            </div>
            <div style={{fontFamily: FONT_MONO, fontSize: 19, color: 'rgba(255,255,255,0.75)', marginTop: 10}}>
              r3 2K 72s / 4K 209s · r5-cn 2K 73.4s / 4K 210.0s
            </div>
          </div>
        )}

        {phase === 3 && (
          <div style={{marginTop: 18, ...rise(b[3], 4, 12)}}>
            <div style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 900, color: '#FFFFFF'}}>
              每多塞一张图，2K 就要多等一截
            </div>
            <div style={{display: 'flex', gap: 12, marginTop: 22}}>
              {[
                {k: '2 图', v: '125.7s'},
                {k: '3 图', v: '184.8s'},
                {k: '4 图', v: '291.2s'},
              ].map((s) => (
                <div key={s.k} style={{flex: 1, background: 'rgba(255,255,255,0.08)', borderRadius: 10, padding: '12px 14px'}}>
                  <div style={{fontFamily: FONT_ZH, fontSize: 20, color: '#B79BFF', fontWeight: 800}}>{s.k}</div>
                  <div style={{fontFamily: FONT_NUM, fontSize: 34, color: '#FFFFFF', fontWeight: 900, marginTop: 4}}>{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {phase === 4 && (
          <div style={{marginTop: 14, ...rise(b[4], 4, 12)}}>
            <div style={{fontFamily: FONT_NUM, fontSize: 90, fontWeight: 900, color: '#FF6B5B', lineHeight: 1}}>
              {lerp(291.2, 455.9, prog(b[4], 32)).toFixed(1)}
              <span style={{fontSize: 36, marginLeft: 6}}>秒</span>
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: '#FFFFFF', marginTop: 14}}>
              4 张参考图 + 4K ≈ 将近 7 分半一张!
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 20, color: '#FFD23F', fontWeight: 700, marginTop: 8}}>
              既耗时又把可用内存压到 23.2 GiB，批量抽卡要练好耐心
            </div>
          </div>
        )}
      </ProdCard>

      {/* Comedic Impact Stamps placed cleanly in right open space of top-right card */}
      {phase === 1 && <StampSlam x={1690} y={316} f={frame - subStart(scene, 1, 1) + 4} text="慢了 5.8 倍!" tone="warn" rot={-8} size={30} />}
      {phase === 4 && <StampSlam x={1690} y={310} f={frame - subStart(scene, 4, 1) + 4} text="憋出一张图!" tone="red" rot={-8} size={30} />}

      {/* Bottom Right: Full r5-cn Multi-Edit 4K Table + Practical Advice */}
      <ProdCard
        x={1232}
        y={544}
        w={600}
        h={336}
        f={frame}
        state={b[3] >= 0 ? 'lit' : 'done'}
        accent={PAL.purple}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <span style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 900, color: PP.ink}}>
            r5-cn 多图合成实测完整对照表
          </span>
          <span style={{fontFamily: FONT_MONO, fontSize: 17, color: PAL.purple, fontWeight: 800}}>30 张样本</span>
        </div>

        <div style={{marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8}}>
          <div style={{fontFamily: FONT_ZH, fontSize: 20, fontWeight: 800, color: PP.sub, borderBottom: `2px solid ${PP.line}`, paddingBottom: 6}}>参考数</div>
          <div style={{fontFamily: FONT_ZH, fontSize: 20, fontWeight: 800, color: PP.sub, borderBottom: `2px solid ${PP.line}`, paddingBottom: 6}}>2K 均值</div>
          <div style={{fontFamily: FONT_ZH, fontSize: 20, fontWeight: 800, color: PP.sub, borderBottom: `2px solid ${PP.line}`, paddingBottom: 6}}>4K 均值</div>
          {[
            {n: '2 张参考', k2: '125.7s (3张)', k4: '279.3s (5张)', on: b[3] >= 0},
            {n: '3 张参考', k2: '184.8s (6张)', k4: '347.5s (8张)', on: b[3] >= 0},
            {n: '4 张参考', k2: '291.2s (6张)', k4: '455.9s (2张)', on: b[4] >= 0, hi: true},
          ].map((row) => (
            <React.Fragment key={row.n}>
              <div style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 900, color: row.hi ? PAL.red : PP.ink, padding: '6px 0'}}>
                {row.n}
              </div>
              <div style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: row.on ? PAL.ink : PP.sub, padding: '6px 0'}}>
                {row.k2}
              </div>
              <div style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, color: row.hi ? PAL.red : row.on ? PAL.purple : PP.sub, padding: '6px 0'}}>
                {row.k4}
              </div>
            </React.Fragment>
          ))}
        </div>

        <div
          style={{
            marginTop: 14,
            background: '#F3EFFC',
            borderLeft: `5px solid ${PAL.purple}`,
            borderRadius: 8,
            padding: '10px 14px',
            fontFamily: FONT_ZH,
            fontSize: 20,
            fontWeight: 700,
            color: PAL.ink,
          }}
        >
          💡 规律：4K ≈ 2K 的 5.8 倍；多图叠 4K 耗时再翻倍
        </div>
      </ProdCard>

      <SrcCaption16 f={frame}>
        数据来源：r3 (150张) &amp; r5-cn (180张) 客户端实测均值 · 15 对 p01–p15 2K/4K 耗时比均值 5.83 / 5.81
      </SrcCaption16>

      <ShutterFlashOut win={10} color="#161412" />
    </DataStage16>
  );
};
