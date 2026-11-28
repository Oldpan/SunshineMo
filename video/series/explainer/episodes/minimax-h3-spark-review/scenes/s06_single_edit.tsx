// Scene 6: s06_single_edit (5 beats: b[0]..b[4]) · GalleryStage16 + ComicStage16 finale.
// v2 streamlined focus:
//   b[0]: edits_swap_outfit_03_07 + edits_relight_13_16 scrolling lightboxes + "指哪打哪" stamp
//   b[1]: r3_edit_29 (library girl -> Li River bamboo raft) + verbatim prompt
//   b[2]: LoupeZoom on r3_edit_29 (knitted cardigan + dark trousers + barefoot on bamboo raft)
//   b[3]: r3_edit_30 (winter camel coat + scarf + backpack mid-air badminton smash!) + "喜剧拉满" stamp
//   b[4]: r3_edit_22 comedy finale (SplitWipe flags gone & boat added, GreaseCircle + LoupeZoom on cairn + "钉子户!" stamp)
import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame} from 'remotion';
import {
  Abs,
  at,
  Chip,
  ComicBanner,
  ComicStage16,
  ComicSweat,
  ComicWipeOut,
  CP,
  EASE,
  FONT_MONO,
  FONT_ZH,
  GalleryStage16,
  GreaseCircle,
  InkPanel,
  lerp,
  LoupeZoom,
  MediaFrame16,
  PAL,
  prog,
  PromptTyper,
  rise,
  SceneHead16,
  ShutterFlashIn,
  SplitWipe,
  SrcCaption16,
  StampSlam,
  subStart,
  TopProgressBar16,
  useBeats,
  useDurs,
  useImpactShake,
  useScene,
} from './vfx';
import swapStrip from './figs/edits_swap_outfit_03_07.jpg';
import relightStrip from './figs/edits_relight_13_16.jpg';
import r3T2i005 from './figs/r3_t2i_005.jpg';
import r3T2i003 from './figs/r3_t2i_003.jpg';
import r3Edit29 from './figs/r3_edit_29.jpg';
import r3T2i006 from './figs/r3_t2i_006.jpg';
import r3T2i027 from './figs/r3_t2i_027.jpg';
import r3Edit30 from './figs/r3_edit_30.jpg';
import r3T2i020 from './figs/r3_t2i_020.jpg';
import r3Edit22 from './figs/r3_edit_22.jpg';

export const S06SingleEdit: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();
  const d = useDurs();

  // Impact micro-shakes: edit_30 coat slam (b3) and "钉子户!" slam (b4 sub 3)
  const sh = useImpactShake([subStart(scene, 3, 1), subStart(scene, 4, 3)], 10);

  // Beat 4 shifts into ComicStage16 for the cairn "钉子户!" finale
  const comicP = prog(b[4], 12);
  const comicOn = comicP > 0.45;

  // Phase visibility
  const phaseStrips = b[1] < 12;
  const fadeStrips = b[1] >= 0 ? 1 - prog(b[1], 12) : 1;

  const phaseEdit29 = b[1] >= 0 && b[3] < 12;
  const fadeEdit29 = prog(b[1], 12) * (b[3] >= 0 ? 1 - prog(b[3], 12) : 1);

  const phaseEdit30 = b[3] >= 0 && b[4] < 12;
  const fadeEdit30 = prog(b[3], 12) * (b[4] >= 0 ? 1 - prog(b[4], 12) : 1);

  const phaseEdit22 = b[4] >= 0;
  const fadeEdit22 = prog(b[4], 12);

  // Scrolling strips inside b0:
  // Start panning cleanly during sub 1 ("法师换紫色卫衣、森林切月夜和图书馆切台灯")
  const stripP = EASE(prog(frame - subStart(scene, 0, 1) + 20, Math.max(40, d[0] - 80)));
  const swapScrollY = lerp(0, -585, stripP);
  const relightScrollY = lerp(0, -475, stripP);

  // Scanline wipe for edit_29 (b1) and edit_30 (b3)
  const scan29 = prog(b[1] - 18, 24);
  const scan30 = prog(b[3] - 16, 24);

  // Sub-beat choreography inside b4 (r3_edit_22):
  // sub 0..1: source r3_t2i_020 with flags+cairn (wipe22 = 1.0)
  // sub 2: "结果彩旗撤净、划艇也有倒影" -> wipe22 sweeps 1.0 -> 0.0
  // sub 3: "偏偏岸上那堆石头当起钉子户纹丝不动" -> GreaseCircle + LoupeZoom + "钉子户!" StampSlam
  const wipeStart22 = frame - subStart(scene, 4, 2);
  const cairnHitF = frame - subStart(scene, 4, 3);
  const wipe22 = wipeStart22 < 0 ? 1.0 : 1 - EASE(prog(wipeStart22, 24));

  return (
    <AbsoluteFill style={{background: PAL.galleryBg, overflow: 'hidden'}}>
      {/* Gallery Stage (b0..b3) */}
      <div style={{position: 'absolute', inset: 0, opacity: comicP >= 1 ? 0 : 1}}>
        <GalleryStage16 chapter={5} shake={sh} showProgress={false}>
          <SceneHead16
            dark
            accent={PAL.goldHi}
            size={46}
            eyebrow="EPISODE 06 · SINGLE & DUAL-REF EDITING"
            title={
              <>
                单图与双参考编辑：<span style={{color: PAL.goldHi}}>指哪打哪，偶遇钉子户</span>
              </>
            }
            sub="30 条 r3 编辑实测 · 换装 / 换光 / 跨场"
            right={
              <Chip tone="ink" size={22} style={{background: 'rgba(233,201,135,0.14)', color: PAL.goldHi, border: `1.5px solid ${PAL.gold}`}}>
                2K ~72s · 4K ~209s
              </Chip>
            }
          />
        </GalleryStage16>
      </div>

      {/* Comic Stage (b4) */}
      {comicP > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: comicP}}>
          <ComicStage16 chapter={5} shake={sh} showProgress={false}>
            <SceneHead16
              accent={CP.red}
              size={46}
              eyebrow="EPISODE 06 · OBJECT REMOVAL AUDIT"
              title={
                <>
                  增删物件名场面：<span style={{color: CP.red}}>西藏湖泊「钉子户」</span>
                </>
              }
              sub="r3_edit_22 · seed 32022 · 4K"
              right={
                <Chip tone="ink" size={22} style={{background: CP.yellow, color: CP.ink, border: `3px solid ${CP.ink}`}}>
                  翻车名场面
                </Chip>
              }
            />
          </ComicStage16>
        </div>
      )}

      {/* ---------------- Phase 0 (b0): Swap Outfit & Relight Scrolling Lightboxes ---------------- */}
      {phaseStrips && (
        <div style={{position: 'absolute', inset: 0, opacity: fadeStrips}}>
          <div
            style={{
              position: 'absolute',
              left: 96,
              top: 210,
              width: 834,
              height: 660,
              background: '#0E0D0B',
              border: `3px solid ${PAL.goldHi}`,
              borderRadius: 12,
              boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              ...rise(frame, 10),
            }}
          >
            <div style={{height: 50, flex: 'none', padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.12)'}}>
              <span style={{fontFamily: FONT_ZH, fontSize: 23, fontWeight: 900, color: '#F5F2EA'}}>换装实测 · 砖巷灯芯绒 &amp; 漫展紫卫衣</span>
              <span style={{background: PAL.goldHi, color: '#161412', fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, padding: '2px 10px', borderRadius: 6}}>
                SWAP_OUTFIT 03–07
              </span>
            </div>
            <div style={{flex: 1, overflow: 'hidden', position: 'relative', background: '#fff', margin: 10, borderRadius: 8}}>
              <Img
                src={swapStrip}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  transform: `translateY(${swapScrollY}px)`,
                }}
              />
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              left: 964,
              top: 210,
              width: 860,
              height: 660,
              background: '#0E0D0B',
              border: `3px solid ${PAL.goldHi}`,
              borderRadius: 12,
              boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              ...rise(frame - 6, 10),
            }}
          >
            <div style={{height: 50, flex: 'none', padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.12)'}}>
              <span style={{fontFamily: FONT_ZH, fontSize: 23, fontWeight: 900, color: '#F5F2EA'}}>换光实测 · 森林切月夜 &amp; 图书馆切台灯</span>
              <span style={{background: '#3DDC97', color: '#0B1F14', fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, padding: '2px 10px', borderRadius: 6}}>
                RELIGHT 13–16
              </span>
            </div>
            <div style={{flex: 1, overflow: 'hidden', position: 'relative', background: '#fff', margin: 10, borderRadius: 8}}>
              <Img
                src={relightStrip}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  transform: `translateY(${relightScrollY}px)`,
                }}
              />
            </div>
          </div>

          <StampSlam x={1690} y={795} f={frame - subStart(scene, 0, 2)} text="指哪打哪" tone="gold" size={44} rot={-8} />
        </div>
      )}

      {/* ---------------- Phase 1 (b1..b2): r3_edit_29 Library Girl -> Li River Bamboo Raft ---------------- */}
      {phaseEdit29 && (
        <div style={{position: 'absolute', inset: 0, opacity: fadeEdit29}}>
          <MediaFrame16
            x={96}
            y={212}
            w={226}
            h={356}
            src={r3T2i005}
            f={b[1]}
            variant="gallery"
            state="lit"
            title="<Picture 1>"
            badge="女生"
          />
          <MediaFrame16
            x={338}
            y={212}
            w={284}
            h={226}
            src={r3T2i003}
            f={b[1] - 5}
            variant="gallery"
            state="lit"
            title="<Picture 2>"
            badge="漓江"
          />
          <Abs x={338} y={454} w={284} style={rise(b[1] - 8, 12)}>
            <div style={{background: '#221E1A', border: `2px solid ${PAL.gold}`, borderRadius: 10, padding: '14px 16px'}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, color: PAL.goldHi}}>SEED 32029 · 4K</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 700, color: '#F5F2EA', marginTop: 4}}>
                3072×5472 跨场景移入
              </div>
              <div style={{fontFamily: FONT_MONO, fontSize: 16, color: 'rgba(245,242,234,0.65)', marginTop: 4}}>
                均值 ~229.1s
              </div>
            </div>
          </Abs>

          <PromptTyper
            x={96}
            y={584}
            w={526}
            h={286}
            f={b[1] - 6}
            tone="dark"
            lang="edit_29"
            title="跨场迁移指令"
            accent={PAL.goldHi}
            prompt="<Subject 1> 从图书馆取出放入 <Subject 2> 漓江竹筏上，仍然握着书，保持开衫、衬衫与平静神情；<Subject 3> 图书馆室内不出现。"
            fontSize={23}
          />

          <div
            style={{
              position: 'absolute',
              left: 656,
              top: 212,
              width: 500,
              height: 658,
              background: '#0E0D0B',
              border: `3px solid ${PAL.goldHi}`,
              borderRadius: 12,
              boxShadow: '0 26px 64px rgba(0,0,0,0.7)',
              overflow: 'hidden',
              ...rise(b[1] - 10, 14),
            }}
          >
            <div style={{height: 44, padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)'}}>
              <span style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 800, color: '#F5F2EA'}}>生成结果 · r3_edit_29</span>
              <span style={{background: '#3DDC97', color: '#0B1F14', fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, padding: '2px 10px', borderRadius: 6}}>
                4K OUTPUT
              </span>
            </div>
            <div style={{position: 'relative', width: 476, height: 590, margin: 12, borderRadius: 8, overflow: 'hidden', background: '#09090B'}}>
              <Img src={r3Edit29} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
              {scan29 < 1 && (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: `${scan29 * 100}%`, bottom: 0, background: 'rgba(14,13,11,0.88)'}} />
                  <div style={{position: 'absolute', left: 0, right: 0, top: `${scan29 * 100}%`, height: 4, background: PAL.goldHi, boxShadow: `0 0 24px ${PAL.goldHi}`}} />
                </>
              )}
            </div>
          </div>

          {b[2] < 0 ? (
            <div
              style={{
                position: 'absolute',
                left: 1192,
                top: 212,
                width: 636,
                height: 658,
                background: '#1E1B18',
                border: `2px solid ${PAL.gold}`,
                borderRadius: 14,
                padding: 34,
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 22,
                ...rise(b[1] - 12, 14),
              }}
            >
              <Chip tone="accent" size={22} style={{background: 'rgba(233,201,135,0.18)', color: PAL.goldHi}}>
                双参考空间迁移动作
              </Chip>
              <div style={{fontFamily: FONT_ZH, fontSize: 40, fontWeight: 900, color: '#F5F2EA', lineHeight: 1.35}}>
                图书馆坐姿女生
                <br />
                → 直接请上<span style={{color: PAL.goldHi}}>桂林漓江竹筏</span>
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 600, color: 'rgba(245,242,234,0.75)', lineHeight: 1.55}}>
                不仅保留原本半身穿搭与手里摊开的书，还同步对齐了漓江潮湿午前光影方向。
              </div>
            </div>
          ) : (
            <>
              <LoupeZoom
                x={1192}
                y={212}
                w={636}
                h={460}
                src={r3Edit29}
                imgW={1347}
                imgH={2400}
                focusX={0.51}
                focusY={0.90}
                zoom={2.6}
                p={prog(b[2], 18)}
                lensX={470}
                lensY={155}
                lensSize={230}
                label="2.6× 赤脚+长裤"
                accent={PAL.goldHi}
              />
              <div
                style={{
                  position: 'absolute',
                  left: 1192,
                  top: 690,
                  width: 636,
                  height: 180,
                  background: '#1E1B18',
                  border: `2px solid #3DDC97`,
                  borderRadius: 14,
                  padding: '20px 26px',
                  boxSizing: 'border-box',
                  ...rise(b[2] - 6, 12),
                }}
              >
                <div style={{fontFamily: FONT_MONO, fontSize: 17, fontWeight: 800, color: '#3DDC97', letterSpacing: 1.5}}>
                  AUTO-COMPLETED DETAILS ✓
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 900, color: '#F5F2EA', marginTop: 10}}>
                  保住麻花开衫 &amp; 书本，自然补齐<span style={{color: PAL.goldHi}}>深色长裤与赤脚</span>！
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 600, color: 'rgba(245,242,234,0.72)', marginTop: 8}}>
                  原图仅到腰部，模型把站姿和竹排接触阴影也填对了。
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* ---------------- Phase 2 (b3): r3_edit_30 Badminton Jump Wearing Winter Coat ---------------- */}
      {phaseEdit30 && (
        <div style={{position: 'absolute', inset: 0, opacity: fadeEdit30}}>
          <MediaFrame16
            x={96}
            y={212}
            w={248}
            h={388}
            src={r3T2i006}
            f={b[3]}
            variant="gallery"
            state="lit"
            title="<Picture 1>"
            badge="起跳"
          />
          <MediaFrame16
            x={364}
            y={212}
            w={248}
            h={388}
            src={r3T2i027}
            f={b[3] - 5}
            variant="gallery"
            state="lit"
            title="<Picture 2>"
            badge="冬装"
          />
          <PromptTyper
            x={96}
            y={618}
            w={516}
            h={252}
            f={b[3] - 6}
            tone="dark"
            lang="edit_30"
            title="跨场换装指令"
            accent={PAL.goldHi}
            prompt="<Subject 3> 驼色大衣、奶油色毛衣、铁锈色围巾与背包转移到 <Subject 1> 身上，起跳扣杀姿势不变。"
            fontSize={22}
          />

          <div
            style={{
              position: 'absolute',
              left: 648,
              top: 212,
              width: 500,
              height: 658,
              background: '#0E0D0B',
              border: `3px solid ${PAL.goldHi}`,
              borderRadius: 12,
              boxShadow: '0 26px 64px rgba(0,0,0,0.7)',
              overflow: 'hidden',
              ...rise(b[3] - 10, 12),
            }}
          >
            <div style={{height: 44, padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)'}}>
              <span style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 800, color: '#F5F2EA'}}>生成结果 · r3_edit_30</span>
              <span style={{background: PAL.goldHi, color: '#161412', fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, padding: '2px 10px', borderRadius: 6}}>
                2K · ~78.7s
              </span>
            </div>
            <div style={{position: 'relative', width: 476, height: 590, margin: 12, borderRadius: 8, overflow: 'hidden', background: '#09090B'}}>
              <Img src={r3Edit30} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
              {scan30 < 1 && (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: `${scan30 * 100}%`, bottom: 0, background: 'rgba(14,13,11,0.88)'}} />
                  <div style={{position: 'absolute', left: 0, right: 0, top: `${scan30 * 100}%`, height: 4, background: PAL.goldHi, boxShadow: `0 0 24px ${PAL.goldHi}`}} />
                </>
              )}
            </div>
          </div>

          <LoupeZoom
            x={1184}
            y={212}
            w={644}
            h={448}
            src={r3Edit30}
            imgW={1355}
            imgH={2400}
            focusX={0.50}
            focusY={0.46}
            zoom={2.3}
            p={prog(b[3] - 20, 18)}
            lensX={475}
            lensY={150}
            lensSize={220}
            label="2.3× 大衣+背包"
            accent={PAL.goldHi}
          />

          <div
            style={{
              position: 'absolute',
              left: 1184,
              top: 678,
              width: 644,
              height: 192,
              background: '#1E1B18',
              border: `2px solid ${PAL.gold}`,
              borderRadius: 14,
              padding: '20px 26px',
              boxSizing: 'border-box',
              ...rise(b[3] - 16, 12),
            }}
          >
            <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: PAL.goldHi}}>
              空中扣杀姿势 &amp; 球拍羽球全部冻结！
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 23, fontWeight: 600, color: '#F5F2EA', marginTop: 10, lineHeight: 1.45}}>
              驼色羊毛大衣、铁锈色格纹围巾甚至棕色小背包全都飞上球场，下身依然保留百褶裙与球鞋。
            </div>
          </div>

          <StampSlam x={1055} y={325} f={frame - subStart(scene, 3, 1)} text="喜剧拉满" tone="gold" size={44} rot={-8} />
        </div>
      )}

      {/* ---------------- Phase 3 (b4): Comedy Finale on r3_edit_22 ("钉子户!" Stone Cairn) ---------------- */}
      {phaseEdit22 && (
        <div style={{position: 'absolute', inset: 0, opacity: fadeEdit22}}>
          <SplitWipe
            x={96}
            y={212}
            w={650}
            h={656}
            leftSrc={r3T2i020}
            rightSrc={r3Edit22}
            p={wipe22}
            leftLabel="BEFORE · 原图 020"
            rightLabel="AFTER · 改后 edit_22"
            leftBadgeColor={CP.ink}
            rightBadgeColor={CP.red}
            accent={CP.red}
            caption="r3_t2i_020 → r3_edit_22 · 同机位激光对比"
          />

          <PromptTyper
            x={780}
            y={212}
            w={1048}
            h={224}
            f={b[4]}
            tone="comic"
            lang="edit_22"
            title="OBJECT_REMOVAL PROMPT · 原文指令"
            accent={CP.red}
            tags={['seed 32022', '4K 4096×4096']}
            prompt="<Subject 2> 不出现在目标图像中：经幡和玛尼堆被移除。近岸下方中央添上一艘被拉上岸的小小木制划艇，空着，带着一副船桨。"
            fontSize={24}
          />

          {cairnHitF < 0 ? (
            <InkPanel x={780} y={456} w={1048} h={412} f={b[4] - 8} bg={CP.panel} rot={0} pad={30}>
              <ComicBanner x={28} y={24} f={b[4] - 8} bg={CP.yellow} size={34} rot={-1}>
                指令清单 · 精确删减与添加
              </ComicBanner>
              <div style={{marginTop: 100, display: 'flex', flexDirection: 'column', gap: 20}}>
                <div style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 900, color: CP.ink}}>
                  1. 移除左前景<span style={{color: CP.red}}>彩色经幡</span> + <span style={{color: CP.red}}>石头玛尼堆</span>
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 900, color: CP.ink}}>
                  2. 近岸下方中央添上<span style={{color: PAL.blue}}>小木划艇 + 一副船桨</span>
                </div>
                <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: '#5A6272'}}>
                  {wipeStart22 >= 0 ? '✓ 经幡已撤净 · 划艇与倒影已落位...' : 'WAITING FOR 4K OUTPUT (MEAN ~168.8s)...'}
                </div>
              </div>
            </InkPanel>
          ) : (
            <InkPanel x={780} y={456} w={1048} h={412} f={cairnHitF} bg="#FFFFFF" rot={0.4} pad={28}>
              <ComicBanner x={26} y={22} f={cairnHitF} bg={CP.yellow} size={32} rot={-1.2}>
                实际交卷验收 · 笑果拉满
              </ComicBanner>
              <div style={{marginTop: 94, maxWidth: 620, display: 'flex', flexDirection: 'column', gap: 18}}>
                <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: PAL.green}}>
                  ✓ 彩色风马经幡：撤得干干净净
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: PAL.green}}>
                  ✓ 木制划艇 + 双桨湖面倒影：稳稳加上
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: CP.red}}>
                  ✕ 左前景石堆：当起「钉子户」纹丝不动！
                </div>
              </div>
              <ComicSweat x={645} y={24} f={cairnHitF} />
            </InkPanel>
          )}

          {/* Beat 4 sub 1..2 GreaseCircle on source flags+cairn */}
          {cairnHitF < 0 && (
            <GreaseCircle
              cx={116 + 0.215 * 610}
              cy={212 + 0.72 * 610}
              rx={116}
              ry={148}
              f={at(b, d, 4, 0.14)}
              color="#FF3B30"
              label="目标：经幡 + 石堆全删"
              labelPos="top"
            />
          )}

          {/* Beat 4 sub 3: GreaseCircle + LoupeZoom on remaining stone cairn + "钉子户!" StampSlam! */}
          {cairnHitF >= 0 && (
            <>
              <GreaseCircle
                cx={116 + 0.225 * 610}
                cy={212 + 0.865 * 610}
                rx={118}
                ry={66}
                f={cairnHitF}
                color="#FF3B30"
                width={8}
                label="经幡没了 · 石堆纹丝不动!"
                labelPos="top"
              />
              <LoupeZoom
                x={1450}
                y={476}
                w={352}
                h={236}
                src={r3Edit22}
                imgW={2400}
                imgH={2400}
                focusX={0.225}
                focusY={0.865}
                zoom={2.4}
                p={prog(cairnHitF, 14)}
                lensX={255}
                lensY={118}
                lensSize={164}
                label="2.4× 石堆仍在"
                accent={CP.red}
              />
              <StampSlam x={1626} y={792} f={cairnHitF - 6} text="钉子户!" tone="red" size={58} rot={-9} />
            </>
          )}
        </div>
      )}

      <SrcCaption16 dark={!comicOn} color={comicOn ? '#1B1B1B' : undefined}>
        素材来源：r3 编辑实测 · edits_swap_outfit / edits_relight / r3_edit_29 / 30 / 22
      </SrcCaption16>

      <TopProgressBar16 dark={!comicOn} accent={comicOn ? CP.red : PAL.goldHi} chapter={5} />
      <ShutterFlashIn />
      <ComicWipeOut />
    </AbsoluteFill>
  );
};
