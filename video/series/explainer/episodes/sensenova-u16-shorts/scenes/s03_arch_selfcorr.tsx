// Scene 03 [V3 STYLE D · BAUHAUS × SWISS]: Rolling +10% Counter + Voice-Synced 4-Domain MOPD + Animated Self-Correction Pen Scan (+7%)
import React from 'react';
import {Img, useCurrentFrame} from 'remotion';
import {MEDIA} from './media';
import {
  BAU,
  BauhausGate916,
  BauhausStage,
  clamp01,
  EASE,
  FONT_MONO,
  FONT_NUM,
  FONT_ZH,
  pop,
  prog,
  rise,
  SceneHead916,
  TopChapterHud916,
  TransitionWrap916,
  useBeats,
  useScene,
  useSubMatch,
} from './vfx916';

export const S03ArchSelfcorr: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();
  const subM = useSubMatch();

  const b3f = scene.beats[3]?.from ?? 560;
  const stageAesthetic = b[3] < 0;

  // Voice-synced rolling +10% counter on b[1]
  const f10 = subM(1, '10%', 0.50);
  const pct10 = Math.round(10 * EASE(prog(f10 >= 0 ? f10 : b[1], 24)));

  // Voice-synced 4-domain pops on b[2] ("摄影" / "插画" / "海报" / "信息图")
  const dPhoto = subM(2, '摄影', 0.35);
  const dArt = subM(2, '插画', 0.55);
  const dPoster = subM(2, '海报', 0.65);
  const dInfo = subM(2, '信息图', 0.75);

  // Voice-synced self-correction step progression on b[4] ("自主审视" -> "揪出文字问题" -> "当场改好")
  const fAudit = subM(4, '审视', 0.16);
  const fCatch = subM(4, '揪出', 0.45);
  const fFix = subM(4, '改好', 0.65);
  const activeStep = b[5] >= 0 || fFix >= 0 ? 2 : fAudit >= 0 ? 1 : 0;

  return (
    <TransitionWrap916 enter="bauhaus" exit="iris" accent={BAU.red}>
      <BauhausStage variant="arch">
        <BauhausGate916 triggers={[b3f]} />
        <SceneHead916
          mode="bauhaus"
          num="03"
          kicker={stageAesthetic ? 'EVOLUTION 01 · 美学进阶 & MOPD' : 'EVOLUTION 02 · 原生自修正（原理示意）'}
          title={
            stageAesthetic ? (
              <>
                综合美感 <span style={{color: BAU.red}}>+10%</span> · 多专家蒸馏
              </>
            ) : (
              <>
                图文交错 · <span style={{color: BAU.blue}}>学会自己改图</span>
              </>
            )
          }
        />

        {/* Beats 0-2: Rolling +10% Benchmark + Voice-Synced 4-Domain MOPD Convergence */}
        {stageAesthetic && (
          <div style={{position: 'absolute', left: 60, right: 60, top: 378}}>
            <div style={{display: 'flex', border: `5px solid ${BAU.black}`, boxShadow: `10px 10px 0 ${BAU.black}`, ...pop(b[1] >= 0 ? b[1] : b[0], 0)}}>
              <div style={{width: 360, background: BAU.red, color: BAU.canvas, padding: '24px 22px', borderRight: `5px solid ${BAU.black}`}}>
                <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, letterSpacing: 1.4}}>VS U1.5 BENCH</div>
                <div style={{fontFamily: FONT_NUM, fontSize: 126, fontWeight: 900, lineHeight: 0.88, marginTop: 8}}>
                  +{b[1] >= 0 ? pct10 : 10}%
                </div>
              </div>
              <div style={{flex: 1, background: BAU.canvas, padding: '24px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                <div style={{fontFamily: FONT_ZH, fontSize: 42, fontWeight: 900, color: BAU.black, lineHeight: 1.14}}>用户主观美感跃升</div>
                <div style={{fontFamily: FONT_ZH, fontSize: 29, fontWeight: 800, color: '#242424', marginTop: 12, lineHeight: 1.38}}>
                  多专家 · 多奖励强化学习后训练，全面拔高质感
                </div>
              </div>
            </div>

            {b[2] >= 0 && (
              <div style={{marginTop: 26}}>
                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16}}>
                  {[
                    {num: 'A', name: '摄影与人像', sub: '自然光影 · 真实肤质', bg: BAU.yellow, fg: BAU.black, at: dPhoto},
                    {num: 'B', name: '插画与艺术', sub: '多元画风 · 细腻笔触', bg: BAU.blue, fg: BAU.canvas, at: dArt},
                    {num: 'C', name: '创意海报', sub: '中低密度排版设计', bg: BAU.red, fg: BAU.canvas, at: dPoster},
                    {num: 'D', name: '商业信息图', sub: '百字级精准图文', bg: BAU.black, fg: BAU.yellow, at: dInfo},
                  ].map((dom, idx) => {
                    const hit = dom.at >= 0;
                    return (
                      <div
                        key={dom.num}
                        style={{
                          background: dom.bg,
                          color: dom.fg,
                          border: `5px solid ${BAU.black}`,
                          boxShadow: hit ? `10px 10px 0 ${BAU.black}` : `6px 6px 0 ${BAU.black}`,
                          padding: '20px 22px',
                          opacity: hit ? 1 : 0.78,
                          transform: `scale(${hit ? 1.02 : 1})`,
                          ...pop(hit ? dom.at : b[2], hit ? 0 : idx * 5),
                        }}
                      >
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                          <span style={{fontFamily: FONT_ZH, fontSize: 38, fontWeight: 900}}>{dom.name}</span>
                          <span style={{fontFamily: FONT_NUM, fontSize: 38, fontWeight: 900}}>{dom.num}</span>
                        </div>
                        <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 800, marginTop: 8}}>{dom.sub}</div>
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    marginTop: 22,
                    border: `5px solid ${BAU.black}`,
                    background: BAU.canvas,
                    boxShadow: `10px 10px 0 ${BAU.blue}`,
                    padding: '20px 26px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    ...rise(b[2] - 10, 0, 14),
                  }}
                >
                  <div>
                    <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: BAU.blue, letterSpacing: 1.4}}>
                      MOPD · 多专家在线策略蒸馏
                    </div>
                    <div style={{fontFamily: FONT_ZH, fontSize: 36, fontWeight: 900, color: BAU.black, marginTop: 6}}>
                      四路专长汇入统一模型 · 全能不偏科
                    </div>
                  </div>
                  <div
                    style={{
                      width: 76,
                      height: 76,
                      borderRadius: '50%',
                      background: BAU.red,
                      border: `4.5px solid ${BAU.black}`,
                      color: BAU.canvas,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: FONT_NUM,
                      fontSize: 32,
                      fontWeight: 900,
                      flexShrink: 0,
                    }}
                  >
                    1.6
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Beats 3-5: Voice-Synced Tri-Color Self-Correction Loop (原理示意) + Live Status + +7% Uncropped Thumbs */}
        {!stageAesthetic && (
          <div style={{position: 'absolute', left: 60, right: 60, top: 376}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, ...rise(b[3], 0, 12)}}>
              <div style={{background: BAU.black, color: BAU.yellow, fontFamily: FONT_MONO, fontSize: 23, fontWeight: 900, padding: '8px 18px', letterSpacing: 1.4}}>
                INTERLEAVED LOOP · 原理示意
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 900, color: BAU.black}}>同一次创作闭环跑完</div>
            </div>

            <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
              {[
                {idx: 0, num: '01', title: '一次生成初稿', desc: '生成分支输出信息图初版与文字排布', bg: BAU.yellow, fg: BAU.black, tag: 'DRAFT'},
                {idx: 1, num: '02', title: '理解分支自主质检', desc: '对照意图审视画面，揪出文字疏漏', bg: BAU.red, fg: BAU.canvas, tag: fCatch >= 0 ? 'FOUND!' : 'AUDIT'},
                {idx: 2, num: '03', title: '当场执行图文修正', desc: '无需重抽卡，原地完成精准改字与版式', bg: BAU.blue, fg: BAU.canvas, tag: 'FIXED ✓'},
              ].map((st) => {
                const lit = activeStep >= st.idx;
                const isCur = activeStep === st.idx;
                return (
                  <div
                    key={st.num}
                    style={{
                      display: 'flex',
                      alignItems: 'stretch',
                      border: `5px solid ${BAU.black}`,
                      background: lit ? st.bg : BAU.canvas,
                      color: lit ? st.fg : BAU.black,
                      boxShadow: lit ? `10px 10px 0 ${BAU.black}` : 'none',
                      opacity: lit ? 1 : 0.45,
                      transform: `scale(${isCur ? 1.018 : 1})`,
                    }}
                  >
                    <div
                      style={{
                        width: 118,
                        borderRight: `5px solid ${BAU.black}`,
                        background: lit ? BAU.black : 'rgba(20,20,19,0.08)',
                        color: lit ? BAU.yellow : BAU.black,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: FONT_NUM,
                        fontSize: 58,
                        fontWeight: 900,
                        flexShrink: 0,
                      }}
                    >
                      {st.num}
                    </div>
                    <div style={{padding: '16px 22px', flex: 1}}>
                      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                        <div style={{fontFamily: FONT_ZH, fontSize: 38, fontWeight: 900}}>{st.title}</div>
                        {lit && (
                          <span
                            style={{
                              fontFamily: FONT_MONO,
                              fontSize: 21,
                              fontWeight: 900,
                              padding: '4px 12px',
                              background: BAU.black,
                              color: BAU.yellow,
                            }}
                          >
                            {st.tag}
                          </span>
                        )}
                      </div>
                      <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 800, marginTop: 6, lineHeight: 1.32}}>{st.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Beat 5: +7% UltraTextBench Monumental Verdict + Uncropped Dense-Text Preview Thumbs */}
            {b[5] >= 0 && (
              <div
                style={{
                  marginTop: 22,
                  border: `5px solid ${BAU.black}`,
                  background: BAU.black,
                  color: BAU.canvas,
                  boxShadow: `10px 10px 0 ${BAU.red}`,
                  padding: '20px 24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 16,
                  ...pop(b[5], 0),
                }}
              >
                <div style={{flex: 1}}>
                  <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: BAU.yellow, letterSpacing: 1.4}}>
                    ULTRATEXTBENCH · 密集信息图
                  </div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, marginTop: 6, lineHeight: 1.22}}>
                    原生自修正平均再提
                  </div>
                </div>
                <div style={{fontFamily: FONT_NUM, fontSize: 108, fontWeight: 900, color: BAU.yellow, lineHeight: 0.88}}>+7%</div>
                <div style={{display: 'flex', gap: 10, flexShrink: 0}}>
                  <div style={{width: 96, height: 128, border: `3px solid ${BAU.yellow}`, overflow: 'hidden', background: '#fff'}}>
                    <Img src={MEDIA.d03_on.src} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
                  </div>
                  <div style={{width: 132, height: 100, alignSelf: 'center', border: `3px solid ${BAU.canvas}`, overflow: 'hidden', background: '#fff'}}>
                    <Img src={MEDIA.d04_on.src} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <TopChapterHud916 index={2} label="美学进阶 × 原生自修正" mode="bauhaus" />
      </BauhausStage>
    </TransitionWrap916>
  );
};
