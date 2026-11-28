// Scene 02 [V3 STYLE C · PRISM GLASS]: Fixes Screenshot 3 Overflow + Spoken Red-Slash Removal & Capsule Convergence + Enlarged 8B-MoT + Uncropped 4K Forest
import React from 'react';
import {Img, useCurrentFrame} from 'remotion';
import {MEDIA} from './media';
import {
  clamp01,
  EASE,
  FONT_MONO,
  FONT_NUM,
  FONT_ZH,
  lerp,
  pop,
  PRISM,
  PrismCard,
  PrismStage,
  prog,
  rise,
  SceneHead916,
  ShutterFlash916,
  SpecularSweep916,
  TopChapterHud916,
  TransitionWrap916,
  useBeats,
  useScene,
  useSubMatch,
} from './vfx916';

export const S02ArchNeo: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();
  const subM = useSubMatch();

  const b1f = scene.beats[1]?.from ?? 240;
  const b3f = scene.beats[3]?.from ?? 635;
  const b5f = scene.beats[5]?.from ?? 1085;
  const triggers = [b1f, b3f, b5f];

  const stageCompare = b[3] < 0;
  const stageMoT = b[3] >= 0 && b[5] < 0;
  const stageConv = b[5] >= 0;

  // Voice-synced architectural choreography!
  const fDrop = subM(1, '拿掉', 0.52); // "直接拿掉独立视觉编码器和 VAE！"
  const slashP = EASE(prog(fDrop, 14));
  const slideOut = EASE(prog(fDrop, 18, 12));

  const fMerge = subM(2, '深度融合', 0.45); // "每层计算深度融合"
  const mergeP = EASE(prog(fMerge, 22));
  const fUnite = subM(2, '合体', 0.72); // "看图和画图彻底合体"

  // MoT voice-synced card reveals
  const fExp1 = subM(3, '8.12B', 0.30);
  const fExp2 = subM(3, '8.19B', 0.55);
  const fExp3 = subM(3, '1.25B', 0.72);

  // ConvDecoder seam wipe synced to "消除拼缝"
  const fSeam = subM(5, '拼缝', 0.30);
  const seamClear = EASE(prog(fSeam >= 0 ? fSeam : b[5] - 24, 34));

  // Capsule centers (340px wide capsules -> generous >=45px horizontal margin inside!)
  const leftCx = lerp(225, 255, mergeP);
  const rightCx = lerp(675, 645, mergeP);

  return (
    <TransitionWrap916 enter="iris" exit="bauhaus" accent={PRISM.cyan}>
      <PrismStage>
        <ShutterFlash916 triggers={triggers} color="#FFFFFF" maxAlpha={0.28} />
        <SceneHead916
          mode="prism"
          kicker="ARCHITECTURE · 光学透明拆解"
          title={
            stageConv ? (
              <>
                ConvDecoder：<span style={{color: PRISM.indigo}}>无缝原生 4K</span>
              </>
            ) : stageMoT ? (
              <>
                8B-MoT：<span style={{color: PRISM.cyan}}>17.55B 双脑架构</span>
              </>
            ) : (
              <>
                NEO-unify：<span style={{color: PRISM.cyan}}>原生统一范式</span>
              </>
            )
          }
        />

        {/* Beats 0-2: Legacy Red-Slash Removal -> Spacious Centered Capsule Convergence (ZERO overflow!) */}
        {stageCompare && (
          <div style={{position: 'absolute', left: 60, right: 60, top: 376, display: 'flex', flexDirection: 'column', gap: 24}}>
            {/* Legacy 4-module pipeline — ViT & VAE get red-slashed & fade on spoken "直接拿掉"! */}
            <div
              style={{
                borderRadius: 24,
                background: 'rgba(226,232,240,0.88)',
                border: '3px dashed rgba(100,116,139,0.55)',
                padding: '20px 22px',
                ...rise(b[0], 0, 14),
              }}
            >
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14}}>
                <span style={{fontFamily: FONT_MONO, fontSize: 23, fontWeight: 900, color: '#475569'}}>LEGACY · 传统拼接方案</span>
                <span style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: '#DC2626'}}>
                  {fDrop >= 0 ? '直接拿掉 ViT 与 VAE!' : '跨模块转译丢细节'}
                </span>
              </div>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8}}>
                {['独立 ViT', 'LLM 主干', '外挂 VAE', '扩散模块'].map((item, idx) => {
                  const doomed = idx === 0 || idx === 2;
                  const fadeOp = doomed ? lerp(1, 0.28, slideOut) : 1;
                  const dropY = doomed ? lerp(0, 12, slideOut) : 0;
                  return (
                    <React.Fragment key={item}>
                      <div
                        style={{
                          flex: 1,
                          position: 'relative',
                          background: doomed && fDrop >= 0 ? 'rgba(254,226,226,0.9)' : 'rgba(255,255,255,0.9)',
                          border: doomed && fDrop >= 0 ? '3px solid #DC2626' : '2.5px solid rgba(100,116,139,0.40)',
                          borderRadius: 14,
                          padding: '15px 6px',
                          textAlign: 'center',
                          fontFamily: FONT_ZH,
                          fontSize: 29,
                          fontWeight: 900,
                          color: doomed && fDrop >= 0 ? '#B91C1C' : '#1E293B',
                          opacity: fadeOp,
                          transform: `translateY(${dropY}px)`,
                          overflow: 'hidden',
                        }}
                      >
                        {item}
                        {/* Animated diagonal red strike-through line right when "直接拿掉" is spoken! */}
                        {doomed && fDrop >= 0 && (
                          <svg style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} viewBox="0 0 180 70" preserveAspectRatio="none">
                            <line
                              x1={10}
                              y1={62}
                              x2={lerp(10, 170, slashP)}
                              y2={lerp(62, 8, slashP)}
                              stroke="#DC2626"
                              strokeWidth={8}
                              strokeLinecap="round"
                            />
                          </svg>
                        )}
                      </div>
                      {idx < 3 && <span style={{fontFamily: FONT_MONO, fontSize: 26, color: '#64748B', fontWeight: 900}}>→</span>}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* NEO-unify Spacious Capsule Diagram (340px wide capsules — 100% ZERO text overflow!) */}
            {b[1] >= 0 && (
              <PrismCard sweepF={b[1]} style={{...pop(b[1], 0)}} innerStyle={{padding: '26px 26px'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <span style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: PRISM.cyan, letterSpacing: 1.4}}>
                    NEO-UNIFY · 原生统一架构
                  </span>
                  <span style={{background: 'rgba(2,132,199,0.16)', color: PRISM.cyan, fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, padding: '6px 16px', borderRadius: 99}}>
                    NO ViT · NO VAE
                  </span>
                </div>

                <div style={{fontFamily: FONT_ZH, fontSize: 44, fontWeight: 900, color: PRISM.ink, marginTop: 14, lineHeight: 1.15}}>
                  看图理解与画图生成，彻底合体
                </div>

                <div style={{marginTop: 22, height: 368}}>
                  <svg width="100%" height={368} viewBox="0 0 900 368" style={{display: 'block'}}>
                    <defs>
                      <linearGradient id="neoRing3" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#06B6D4" />
                        <stop offset="50%" stopColor="#6366F1" />
                        <stop offset="100%" stopColor="#EC4899" />
                      </linearGradient>
                    </defs>
                    {/* Outer unified representation box */}
                    <rect x={16} y={14} width={868} height={340} rx={36} fill="rgba(240,247,255,0.92)" stroke="url(#neoRing3)" strokeWidth={4.5} />

                    {/* Animated cross-layer fusion streams between the two capsules */}
                    {[0, 1, 2].map((k) => {
                      const t = (frame * 0.042 + k * 0.33) % 1;
                      const xA = leftCx + 160;
                      const xB = rightCx - 160;
                      const px = lerp(xA, xB, t);
                      const py = 104 + k * 46;
                      return (
                        <g key={k}>
                          <line x1={xA - 20} y1={py} x2={xB + 20} y2={py} stroke="url(#neoRing3)" strokeWidth={5} strokeDasharray="10 6" opacity={0.85} />
                          <circle cx={px} cy={py} r={9} fill={k === 1 ? '#EC4899' : '#0284C7'} />
                        </g>
                      );
                    })}

                    {/* LEFT Spacious Pill-Capsule: 340×184 centered strictly at leftCx! */}
                    <rect
                      x={leftCx - 170}
                      y={58}
                      width={340}
                      height={184}
                      rx={92}
                      fill="rgba(6,182,212,0.16)"
                      stroke="#0284C7"
                      strokeWidth={4}
                    />
                    <text x={leftCx} y={142} textAnchor="middle" fill={PRISM.ink} fontFamily={FONT_ZH} fontSize={44} fontWeight={900}>
                      视觉理解
                    </text>
                    <text x={leftCx} y={188} textAnchor="middle" fill={PRISM.cyan} fontFamily={FONT_MONO} fontSize={23} fontWeight={900} letterSpacing={1}>
                      UNDERSTANDING
                    </text>

                    {/* RIGHT Spacious Pill-Capsule: 340×184 centered strictly at rightCx! */}
                    <rect
                      x={rightCx - 170}
                      y={58}
                      width={340}
                      height={184}
                      rx={92}
                      fill="rgba(99,102,241,0.16)"
                      stroke="#4F46E5"
                      strokeWidth={4}
                    />
                    <text x={rightCx} y={142} textAnchor="middle" fill={PRISM.ink} fontFamily={FONT_ZH} fontSize={44} fontWeight={900}>
                      图像生成
                    </text>
                    <text x={rightCx} y={188} textAnchor="middle" fill={PRISM.indigo} fontFamily={FONT_MONO} fontSize={23} fontWeight={900} letterSpacing={1}>
                      FLOW MATCHING
                    </text>

                    {/* Unified space caption pill */}
                    <rect x={92} y={272} width={716} height={58} rx={29} fill={fUnite >= 0 ? PRISM.ink : 'rgba(15,23,42,0.08)'} />
                    <text
                      x={450}
                      y={311}
                      textAnchor="middle"
                      fill={fUnite >= 0 ? '#FFFFFF' : PRISM.ink}
                      fontFamily={FONT_ZH}
                      fontSize={31}
                      fontWeight={900}
                    >
                      {fUnite >= 0 ? '✓ 同一表征空间 · 看图与画图彻底合体' : '同一表征空间 · 每层 Transformer 深度融合'}
                    </text>
                  </svg>
                </div>
              </PrismCard>
            )}
          </div>
        )}

        {/* Beats 3-4: 3-Layer Big-Font Optical Teardown of 17.55B 8B-MoT (Voice-Synced!) */}
        {stageMoT && (
          <div style={{position: 'absolute', left: 60, right: 60, top: 376, display: 'flex', flexDirection: 'column', gap: 20}}>
            <PrismCard sweepF={b[3]} style={{...rise(fExp1 >= 0 ? fExp1 : b[3], 0, 18)}} accent="linear-gradient(100deg, #06B6D4, #3B82F6)">
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <div>
                  <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: PRISM.cyan, letterSpacing: 1.4}}>EXPERT 01 · VISION UNDERSTANDING</div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 42, fontWeight: 900, color: PRISM.ink, marginTop: 4}}>视觉理解专家分支</div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 29, fontWeight: 800, color: PRISM.sub, marginTop: 6}}>精准吃透复杂指令与排版约束</div>
                </div>
                <div style={{textAlign: 'right', flexShrink: 0}}>
                  <div style={{fontFamily: FONT_NUM, fontSize: 76, fontWeight: 900, color: PRISM.cyan, lineHeight: 0.94}}>8.12B</div>
                  <div style={{fontFamily: FONT_MONO, fontSize: 23, fontWeight: 900, color: PRISM.sub, marginTop: 4}}>46.3%</div>
                </div>
              </div>
            </PrismCard>

            <PrismCard sweepF={fExp2} style={{...rise(fExp2 >= 0 ? fExp2 : b[3] - 24, 0, 18)}} accent="linear-gradient(100deg, #6366F1, #8B5CF6)">
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <div>
                  <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: PRISM.indigo, letterSpacing: 1.4}}>EXPERT 02 · FLOW MATCHING</div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 42, fontWeight: 900, color: PRISM.ink, marginTop: 4}}>图像生成专家分支</div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 29, fontWeight: 800, color: PRISM.sub, marginTop: 6}}>专注美学光影与高密度像素合成</div>
                </div>
                <div style={{textAlign: 'right', flexShrink: 0}}>
                  <div style={{fontFamily: FONT_NUM, fontSize: 76, fontWeight: 900, color: PRISM.indigo, lineHeight: 0.94}}>8.19B</div>
                  <div style={{fontFamily: FONT_MONO, fontSize: 23, fontWeight: 900, color: PRISM.sub, marginTop: 4}}>46.6%</div>
                </div>
              </div>
            </PrismCard>

            <PrismCard sweepF={fExp3} style={{...rise(fExp3 >= 0 ? fExp3 : b[3] - 48, 0, 18)}} accent="linear-gradient(100deg, #EC4899, #F59E0B)">
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <div>
                  <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: PRISM.pink, letterSpacing: 1.4}}>SHARED BRIDGE · EMBED + LM_HEAD</div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 40, fontWeight: 900, color: PRISM.ink, marginTop: 4}}>共享词表与输出头</div>
                </div>
                <div style={{textAlign: 'right', flexShrink: 0}}>
                  <div style={{fontFamily: FONT_NUM, fontSize: 72, fontWeight: 900, color: PRISM.pink, lineHeight: 0.94}}>1.25B</div>
                  <div style={{fontFamily: FONT_MONO, fontSize: 23, fontWeight: 900, color: PRISM.sub, marginTop: 4}}>7.1%</div>
                </div>
              </div>
            </PrismCard>

            <div
              style={{
                borderRadius: 24,
                background: 'rgba(15,23,42,0.96)',
                color: '#FFFFFF',
                padding: '24px 28px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 22px 46px rgba(15,23,42,0.22)',
                ...pop(b[4] >= 0 ? b[4] : b[3] - 60, 0),
              }}
            >
              <div>
                <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: '#38BDF8', letterSpacing: 1.4}}>SPARSE ACTIVE · 稀疏激活</div>
                <div style={{fontFamily: FONT_ZH, fontSize: 36, fontWeight: 900, marginTop: 6}}>总参 17.55B · 单任务激活</div>
                <div style={{fontFamily: FONT_ZH, fontSize: 28, color: '#CBD5E1', marginTop: 6}}>顶尖看图推理 × 轻快出图速度</div>
              </div>
              <div
                style={{
                  fontFamily: FONT_NUM,
                  fontSize: 88,
                  fontWeight: 900,
                  background: PRISM.grad,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  lineHeight: 1,
                }}
              >
                ~9.4B
              </div>
            </div>
          </div>
        )}

        {/* Beat 5: ConvDecoder Seamless 4K Reconstruction (True 1:1 Uncropped Preview!) */}
        {stageConv && (
          <div style={{position: 'absolute', left: 60, right: 60, top: 376, display: 'flex', flexDirection: 'column', gap: 22}}>
            <PrismCard sweepF={b[5]} style={{...rise(b[5], 0, 14)}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 23, fontWeight: 900, color: PRISM.indigo, letterSpacing: 1.4, marginBottom: 14}}>
                CONVDECODER · 无缝 4K 像素重构
              </div>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8}}>
                {[
                  {t: '2D 网格', sub: '特征重塑'},
                  {t: 'Pixel Shuffle', sub: '多级上采样'},
                  {t: '3×3 Conv', sub: '消除拼缝'},
                  {t: 'Native 4K', sub: '4096² 直出'},
                ].map((step, idx) => (
                  <React.Fragment key={step.t}>
                    <div
                      style={{
                        flex: 1,
                        borderRadius: 16,
                        padding: '15px 6px',
                        textAlign: 'center',
                        background: idx === 3 ? 'rgba(15,23,42,0.95)' : 'rgba(241,245,249,0.96)',
                        border: idx === 3 ? `2.5px solid ${PRISM.cyan}` : '2px solid rgba(15,23,42,0.12)',
                      }}
                    >
                      <div style={{fontFamily: FONT_MONO, fontSize: 21, fontWeight: 900, color: idx === 3 ? '#38BDF8' : PRISM.indigo}}>{step.t}</div>
                      <div style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 900, color: idx === 3 ? '#FFFFFF' : PRISM.ink, marginTop: 6}}>{step.sub}</div>
                    </div>
                    {idx < 3 && <span style={{fontFamily: FONT_MONO, fontSize: 24, color: PRISM.cyan, fontWeight: 900}}>→</span>}
                  </React.Fragment>
                ))}
              </div>
            </PrismCard>

            <PrismCard sweepF={b[5] - 10} style={{...pop(b[5], 8)}} innerStyle={{padding: 20}}>
              <div style={{display: 'flex', gap: 22, alignItems: 'center'}}>
                {/* Exact 1:1 500x500 box matching 2048x2048 forest -> ZERO crop! */}
                <div style={{width: 500, height: 500, borderRadius: 18, overflow: 'hidden', position: 'relative', flexShrink: 0, background: '#0B0D14'}}>
                  <Img src={MEDIA.t2i_010_forest.src} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundImage: 'linear-gradient(90deg, rgba(255,255,255,0.48) 2px, transparent 2px), linear-gradient(rgba(255,255,255,0.48) 2px, transparent 2px)',
                      backgroundSize: '84px 84px',
                      clipPath: `inset(0 ${seamClear * 100}% 0 0)`,
                    }}
                  />
                  <SpecularSweep916 f={b[5]} period={64} opacity={0.38} />
                  <div style={{position: 'absolute', left: 14, top: 14, background: 'rgba(15,23,42,0.92)', color: '#38BDF8', fontFamily: FONT_MONO, fontSize: 23, fontWeight: 900, padding: '6px 15px', borderRadius: 99}}>
                    ZERO SEAM · 4K
                  </div>
                </div>
                <div style={{flex: 1}}>
                  <div style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: PRISM.cyan}}>4096 × 4096</div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 44, fontWeight: 900, color: PRISM.ink, lineHeight: 1.18, marginTop: 10}}>
                    彻底抹掉拼缝
                    <br />
                    原生 4K 直出
                  </div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 29, fontWeight: 800, color: PRISM.sub, lineHeight: 1.44, marginTop: 16}}>
                    无需二次放大，单次直出 1600 万像素锐利光影。
                  </div>
                </div>
              </div>
            </PrismCard>
          </div>
        )}

        <TopChapterHud916 index={1} label="NEO-unify 架构拆解" mode="prism" />
      </PrismStage>
    </TransitionWrap916>
  );
};
