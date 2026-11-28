// Scene 01 [V6 IMAGE-FIRST · KINETIC-REEL]: Expanded 12-Shot Montage -> Enlarged 12-Card Matrix -> Acid-Lime +10.5% -> Larger 4-Power Showcase Grid
import React from 'react';
import {Img} from 'remotion';
import {MEDIA} from './media';
import {
  ChromaticImpact916,
  clamp01,
  CompactHeader916,
  EASE,
  FONT_COND,
  FONT_MONO,
  FONT_ZH,
  KIN,
  KineticStage,
  KineticStarburst,
  lerp,
  pop,
  RapidBeatMontage916,
  rise,
  ShutterFlash916,
  TransitionWrap916,
  useBeats,
  useDurs,
  useScene,
  useSubMatch,
} from './vfx916';

const FLASH_12 = [
  {src: MEDIA.f01_window.src, tag: '窗边胶片人像', sub: 'ZERO AI GLOSS · F01'},
  {src: MEDIA.t2i_022_cathedral.src, tag: '三色丁达尔光束', sub: 'VOLUMETRIC LIGHT'},
  {src: MEDIA.d01_on.src, tag: '中英菜单零错字', sub: 'DENSE TEXT · 12 ITEMS'},
  {src: MEDIA.t2i_010_forest.src, tag: '原生 4K 森林光', sub: '4096 × 4096 DIRECT'},
  {src: MEDIA.f17_guixu.src, tag: '「归墟」中文海报', sub: 'EDITORIAL POSTER'},
  {src: MEDIA.d04_on.src, tag: '百字 KPI 经营表', sub: 'ZERO TYPO BI TABLE'},
  {src: MEDIA.t2i_034_icefire.src, tag: '冰火双神概念画', sub: 'CONCEPT ART'},
  {src: MEDIA.e17_after.src, tag: '漓江青绿水墨卷', sub: 'INK WASH RESTYLE'},
  {src: MEDIA.f15_after.src, tag: '40 颗蜂蜜琥珀', sub: 'PIXEL-LOCKED EDIT'},
  {src: MEDIA.m17_out.src, tag: '教堂三色光弹琴', sub: 'MULTI-REF FUSION'},
  {src: MEDIA.t2i_002_cybercar.src, tag: '赛博雨夜紫超跑', sub: 'CYBERPUNK RAYLIGHT'},
  {src: MEDIA.m27_out.src, tag: '终极 4 图大一统', sub: '4-REF GRAND FINALE'},
];

export const S01Hook: React.FC = () => {
  const scene = useScene();
  const b = useBeats();
  const d = useDurs();
  const subM = useSubMatch();

  const b1f = scene.beats[1]?.from ?? 180;
  const b2f = scene.beats[2]?.from ?? 350;
  const b3f = scene.beats[3]?.from ?? 540;
  const b4f = scene.beats[4]?.from ?? 720;

  const stageMontage = b[1] < 0;
  const stageGrid = b[1] >= 0 && b[2] < 0;
  const stageReveal = b[2] >= 0 && b[3] < 0;
  const stagePowers = b[3] >= 0;
  const lightLime = stageReveal || stagePowers;

  const shotFrames = Math.max(10, Math.floor((d[0] ?? 188) / FLASH_12.length));

  const hl0 = subM(1, '窗边', 0.05);
  const hl1 = subM(1, '丁达尔', 0.28);
  const hl2 = subM(1, '菜单', 0.50);
  const hl7 = subM(1, '水墨', 0.72);
  const hlActive = (idx: number): boolean => {
    if (!stageGrid) return false;
    if (idx === 0) return hl0 >= 0 && hl1 < 0;
    if (idx === 1) return hl1 >= 0 && hl2 < 0;
    if (idx === 2) return hl2 >= 0 && hl7 < 0;
    if (idx === 7) return hl7 >= 0;
    return false;
  };

  const fAesth = subM(2, '美感', 0.40);
  const fPct = subM(2, '10.5', 0.66);

  const p1 = subM(3, '写实', 0.04);
  const p2 = subM(3, '4K', 0.34);
  const p3 = subM(3, '报表', 0.66);
  const p4 = subM(4, '精修', 0.14);

  const powerCards = [
    {num: '01', title: '写实摄影人像', sub: '肤质光影自然 · 告别塑料 AI 味', src: MEDIA.f01_window.src, bg: KIN.ink, fg: KIN.cream, acc: KIN.lime, at: p1},
    {num: '02', title: '原生 4K 光影', sub: '4096² 壁纸级丁达尔体积光', src: MEDIA.t2i_010_forest.src, bg: KIN.cream, fg: KIN.ink, acc: KIN.blue, at: p2},
    {num: '03', title: '百字商业报表', sub: '中英菜单 · 40 格参数一字不差', src: MEDIA.d01_on.src, bg: KIN.cream, fg: KIN.ink, acc: KIN.red, at: p3},
    {num: '04', title: '精修 × 四图融合', sub: '局部替换锁背景 · 多图自然同框', src: MEDIA.m27_out.src, bg: KIN.blue, fg: KIN.cream, acc: KIN.lime, at: p4},
  ];

  return (
    <TransitionWrap916 enter="zoom" exit="zoom" accent={KIN.lime}>
      <KineticStage
        variant={lightLime ? 'lime' : 'ink'}
        topLeft={lightLime ? 'SENSETIME // OFFICIAL RELEASE' : 'SENSETIME // 65+ RAW SHOTS'}
        topRight="SENSENOVA U1.6 · 4K"
        tape="✳ AESTHETIC +10.5% ↗ NATIVE 4K ✳ 65+ ZERO-FLAW TESTS ↗ DENSE INFOGRAPHICS ✳ "
        chapterIdx={0}
      >
        <ChromaticImpact916 triggers={[b1f, b3f]} accent={lightLime ? KIN.red : KIN.lime} />
        <ShutterFlash916 triggers={[b1f, b4f]} color={KIN.lime} maxAlpha={0.26} />

        {/* Beat 0: Huge 1032×1152 12-Shot Rapid Montage */}
        {stageMontage && <RapidBeatMontage916 items={FLASH_12} f={b[0]} framesPerShot={shotFrames} y={184} h={1152} mode="kinetic" />}

        {/* Beat 1: Expanded 12-Card Matrix (324px/row!) with Voice-Synced Spotlight Pops */}
        {stageGrid && (
          <div style={{position: 'absolute', left: 24, right: 24, top: 184}}>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12}}>
              {FLASH_12.map((card, i) => {
                const lf = b[1] - i * 2;
                const p = EASE(clamp01(lf / 7));
                const active = hlActive(i);
                return (
                  <div
                    key={card.tag}
                    style={{
                      height: 334,
                      border: active ? `5px solid ${KIN.lime}` : `3px solid ${i % 2 === 0 ? KIN.lime : KIN.cream}`,
                      background: '#0B0D12',
                      overflow: 'hidden',
                      position: 'relative',
                      opacity: lf >= 0 ? p : 0.15,
                      transform: `scale(${active ? 1.12 : lf >= 0 ? lerp(1.08, 1, p) : 0.92})`,
                      boxShadow: active ? `0 0 38px ${KIN.lime}99` : '0 8px 20px rgba(0,0,0,0.42)',
                      zIndex: active ? 20 : 1,
                    }}
                  >
                    <Img
                      src={card.src}
                      style={{
                        position: 'absolute',
                        inset: -14,
                        width: 'calc(100% + 28px)',
                        height: 'calc(100% + 28px)',
                        objectFit: 'cover',
                        filter: 'blur(12px) brightness(0.45)',
                      }}
                    />
                    <Img src={card.src} style={{position: 'relative', width: '100%', height: '100%', objectFit: 'contain'}} />
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        padding: '6px 8px',
                        background: active ? KIN.lime : 'rgba(14,15,14,0.92)',
                        color: active ? KIN.ink : i % 2 === 0 ? KIN.lime : KIN.cream,
                        fontFamily: FONT_ZH,
                        fontSize: 23,
                        fontWeight: 900,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {card.tag}
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                marginTop: 18,
                background: KIN.blue,
                color: KIN.cream,
                padding: '15px 24px',
                borderLeft: `10px solid ${KIN.lime}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900}}>人像 · 4K 光影 · 百字商图 · 水墨 · 融合</div>
              <div style={{fontFamily: FONT_MONO, fontSize: 26, fontWeight: 900, color: KIN.lime}}>ALL IN ONE ↗</div>
            </div>
          </div>
        )}

        {/* Beat 2: Acid Lime Reveal (+10.5% Aesthetics × 65+ Raw Tests) */}
        {stageReveal && (
          <div style={{position: 'absolute', left: 36, right: 36, top: 210}}>
            <div style={{display: 'flex', gap: 14, alignItems: 'center', marginBottom: 18, ...rise(b[2], 0, 12)}}>
              <div style={{background: KIN.ink, color: KIN.lime, fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, padding: '8px 20px', letterSpacing: 2}}>
                OFFICIAL RELEASE
              </div>
              <div style={{border: `3.5px solid ${KIN.ink}`, color: KIN.ink, fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, padding: '5px 18px'}}>
                商汤日日新 · 统一多模态
              </div>
            </div>

            <div
              style={{
                fontFamily: FONT_COND,
                fontSize: 172,
                fontWeight: 900,
                lineHeight: 0.86,
                letterSpacing: -1,
                color: KIN.ink,
                textTransform: 'uppercase',
                ...rise(b[2], 2, 20),
              }}
            >
              AESTHETIC
              <br />
              EVOLUTION<span style={{color: KIN.red}}>.</span>
            </div>

            <div style={{position: 'absolute', right: 0, top: 82, zIndex: 8}}>
              <KineticStarburst text="U1.6" sub="NEW ERA" bg={KIN.blue} fg={KIN.lime} size={188} f={b[2] - 4} />
            </div>

            <div
              style={{
                marginTop: 26,
                background: KIN.ink,
                color: KIN.cream,
                padding: '20px 28px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                ...pop(b[2], 6),
              }}
            >
              <div style={{fontFamily: FONT_ZH, fontSize: 42, fontWeight: 900}}>
                SenseNova U1.6 · <span style={{color: KIN.lime}}>全能美学进阶</span>
              </div>
              <div style={{fontFamily: FONT_MONO, fontSize: 26, fontWeight: 900, color: KIN.lime}}>4K RAW ↗</div>
            </div>

            <div style={{display: 'flex', gap: 18, marginTop: 24}}>
              <div
                style={{
                  flex: 1.12,
                  background: KIN.ink,
                  color: KIN.cream,
                  padding: '28px 26px',
                  borderTop: `8px solid ${KIN.red}`,
                  ...pop(fPct >= 0 ? fPct : fAesth >= 0 ? fAesth : b[2] - 10, 0),
                }}
              >
                <div style={{fontFamily: FONT_MONO, fontSize: 21, fontWeight: 900, letterSpacing: 1.4, color: KIN.grey}}>SUBJECTIVE AESTHETICS</div>
                <div style={{fontFamily: FONT_COND, fontSize: 120, fontWeight: 900, lineHeight: 0.92, color: KIN.lime, marginTop: 12, whiteSpace: 'nowrap'}}>
                  +10.5<span style={{fontSize: 66}}>%</span>
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 900, marginTop: 12}}>综合美感较上代提升</div>
              </div>

              <div
                style={{
                  flex: 0.88,
                  background: KIN.cream,
                  color: KIN.ink,
                  padding: '28px 26px',
                  border: `4.5px solid ${KIN.ink}`,
                  borderTop: `8px solid ${KIN.blue}`,
                  ...pop(fAesth >= 0 ? fAesth : b[2] - 16, 4),
                }}
              >
                <div style={{fontFamily: FONT_MONO, fontSize: 21, fontWeight: 900, letterSpacing: 1.4, color: '#4B4F4A'}}>ALL-IN-ONE SHOWCASE</div>
                <div style={{fontFamily: FONT_COND, fontSize: 124, fontWeight: 900, lineHeight: 0.92, color: KIN.blue, marginTop: 12, whiteSpace: 'nowrap'}}>
                  65<span style={{fontSize: 74}}>+</span>
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 900, marginTop: 12}}>六维实测原图全直出</div>
              </div>
            </div>

            <div
              style={{
                marginTop: 26,
                background: KIN.ink,
                color: KIN.cream,
                padding: '20px 28px',
                borderLeft: `10px solid ${KIN.red}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                ...rise(b[2] - 18, 0, 14),
              }}
            >
              <span style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 900}}>摄影 · 4K 光影 · 百字商图 · 精修 · 多图融合</span>
              <span style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: KIN.lime}}>RAW TEST</span>
            </div>
          </div>
        )}

        {/* Beats 3-4: Enlarged 4-Power Showcase Grid spanning full y=184..1336 */}
        {stagePowers && (
          <div style={{position: 'absolute', left: 24, right: 24, top: 184}}>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16}}>
              {powerCards.map((c, idx) => {
                const hit = c.at >= 0;
                return (
                  <div
                    key={c.num}
                    style={{
                      ...pop(hit ? c.at : b[3], hit ? 0 : idx * 4),
                      height: 468,
                      background: c.bg,
                      color: c.fg,
                      border: `5px solid ${KIN.ink}`,
                      boxShadow: hit ? `9px 9px 0 ${KIN.ink}` : `4px 4px 0 ${KIN.ink}`,
                      padding: '14px 16px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      opacity: hit ? 1 : 0.30,
                      transform: hit ? pop(c.at, 0).transform : 'scale(0.96)',
                    }}
                  >
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                      <span style={{fontFamily: FONT_MONO, fontSize: 26, fontWeight: 900, color: c.acc}}>{c.num}</span>
                      <span style={{fontFamily: FONT_ZH, fontSize: 33, fontWeight: 900, color: c.fg}}>{c.title}</span>
                    </div>

                    <div
                      style={{
                        flex: 1,
                        background: '#0B0D12',
                        border: `3px solid ${c.acc}`,
                        overflow: 'hidden',
                        position: 'relative',
                        margin: '10px 0',
                      }}
                    >
                      <Img
                        src={c.src}
                        style={{
                          position: 'absolute',
                          inset: -12,
                          width: 'calc(100% + 24px)',
                          height: 'calc(100% + 24px)',
                          objectFit: 'cover',
                          filter: 'blur(14px) brightness(0.45)',
                        }}
                      />
                      <Img src={c.src} style={{position: 'relative', width: '100%', height: '100%', objectFit: 'contain'}} />
                    </div>

                    <div style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 800, color: c.bg === KIN.cream ? '#2B2E2B' : '#E8E6DF', lineHeight: 1.2}}>
                      {c.sub}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{marginTop: 18, background: KIN.ink, padding: '16px 24px', color: KIN.cream, ...rise(b[4] >= 0 ? b[4] : b[3] - 18, 0, 14)}}>
              <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 23, fontWeight: 900, letterSpacing: 1, marginBottom: 8}}>
                <span style={{color: KIN.lime}}>6 大核心实测场景 · 逐组看原图</span>
                <span style={{color: KIN.cyan}}>65+ 原图全览</span>
              </div>
              <div style={{display: 'flex', height: 14, gap: 6}}>
                <div style={{flex: 1, background: KIN.lime}} />
                <div style={{flex: 1, background: KIN.red}} />
                <div style={{flex: 1, background: KIN.blue}} />
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, marginTop: 8}}>
                <span>全画幅推镜检片 · 细节与对比直出</span>
                <span style={{color: KIN.lime, fontFamily: FONT_MONO}}>GO ↗</span>
              </div>
            </div>
          </div>
        )}

        <CompactHeader916
          index={0}
          title={
            stagePowers ? '四大核心场景 · 原图全面实测' : stageReveal ? 'SenseNova U1.6 · 美学进阶 +10.5%' : stageGrid ? '12 张同模型跨界原图直出' : '同一模型直出 · 12 幕预览'
          }
          mode="kinetic"
          lightKinetic={lightLime}
        />
      </KineticStage>
    </TransitionWrap916>
  );
};
