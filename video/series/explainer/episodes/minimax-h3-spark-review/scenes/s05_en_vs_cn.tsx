// Scene 5: s05_en_vs_cn (3 beats: b[0]..b[2]) · ProdStage16 + DarkroomStage16 hybrid.
// v2 streamlined focus:
//   b[0]: 150 EN->CN verbatim prompt parity (quality & speed matched: 2K 19.3s vs 19.7s, 4K 114.6s vs 115.0s)
//   b[1]: r3_t2i_001 vs r5cn_t2i_001 same-seed Genshin cliff bridge flip (EN right -> CN left)
//   b[2]: cmp_r5cn_t2i_090 Hanfu (EN round silk fan + left moon gate -> CN book + far-right moon gate)
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {
  A,
  Abs,
  at,
  Chip,
  clamp01,
  ComicBanner,
  ComicSweat,
  CP,
  DarkroomStage16,
  EASE,
  FONT_MONO,
  FONT_NUM,
  FONT_ZH,
  GreaseCircle,
  InkPanel,
  lerp,
  MediaFrame16,
  PAL,
  ProdCard,
  ProdStage16,
  prog,
  PromptTyper,
  rise,
  SceneHead16,
  ShutterFlashIn,
  ShutterFlashOut,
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
import r3T2i001 from './figs/r3_t2i_001.jpg';
import r5cnT2i001 from './figs/r5cn_t2i_001.jpg';
import cmp090 from './figs/cmp_r5cn_t2i_090.jpg';

/** Compute exact letterboxed draw rect inside an objectFit:'contain' box. */
const containRect = (bx: number, by: number, bw: number, bh: number, iw: number, ih: number) => {
  const s = Math.min(bw / iw, bh / ih);
  const w = iw * s;
  const h = ih * s;
  return {x: bx + (bw - w) / 2, y: by + (bh - h) / 2, w, h};
};

export const S05EnVsCn: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();
  const d = useDurs();

  // Micro-shakes synced to Genshin bridge swap reveal (b1 sub 2) and Hanfu "团扇变书?!" punchline (b2 sub 3)
  const sh = useImpactShake([subStart(scene, 1, 2), subStart(scene, 2, 3)], 9);

  // Darkroom stage cross-fades cleanly at b1
  const darkP = prog(b[1], 14);
  const darkOn = darkP > 0.45;

  // Mutually exclusive phase visibility
  const phaseParity = b[1] < 12;
  const parityFade = b[1] >= 0 ? 1 - prog(b[1], 12) : 1;

  const phase001 = b[1] >= 0 && b[2] < 12;
  const fade001 = prog(b[1], 12) * (b[2] >= 0 ? 1 - prog(b[2], 12) : 1);

  const phase090 = b[2] >= 0;
  const fade090 = prog(b[2], 12);

  // Flip animation for EN -> CN prompt cards in beat 0
  const flipP = EASE(prog(b[0] - 14, 22));
  const speedLit = frame >= subStart(scene, 0, 1);

  // Wipe progress for Genshin 001 (sweeps 0.86 -> 0.14 -> 0.50 across b1)
  const wipe001 = (() => {
    if (b[1] < 0) return 0.85;
    const t = clamp01(b[1] / Math.max(1, d[1] - 12));
    if (t < 0.5) return lerp(0.86, 0.14, EASE(t * 2));
    return lerp(0.14, 0.5, EASE((t - 0.5) * 2));
  })();

  // Hanfu sub-beat marks inside b2:
  // sub 0..1: EN round silk fan only (wipe090 = 0.495, NO spoiler)
  // sub 2: CN moon gate jumps far right -> sweep wipe090 0.495 -> 1.0
  // sub 3: round silk fan turned into a book!
  const cnGateF = frame - subStart(scene, 2, 2);
  const cnBookF = frame - subStart(scene, 2, 3);
  const wipe090 = cnGateF < 0 ? 0.495 : lerp(0.495, 1.0, EASE(prog(cnGateF, 22)));

  // Exact contain geometry for cmp_r5cn_t2i_090 (1452x650 inside 1140x510 at x:96, y:365)
  const rect090 = containRect(96, 365, 1140, 510, 1452, 650);

  return (
    <AbsoluteFill style={{background: PAL.cream, overflow: 'hidden'}}>
      {/* Base ProdStage16 (b0) */}
      <div style={{position: 'absolute', inset: 0, opacity: darkP >= 1 ? 0 : 1}}>
        <ProdStage16 chapter={4} shake={sh} showProgress={false}>
          <SceneHead16
            eyebrow="EPISODE 05 · EN VS CN SAME-SEED"
            size={48}
            title={
              <>
                150 条直译中文：<A>画质打平，构图不复现</A>
              </>
            }
            sub="同 Seed 同输出尺寸 · r3 (EN) vs r5-cn (CN)"
            right={
              <Chip tone="accent" size={22}>
                同种对照 150 组
              </Chip>
            }
          />
        </ProdStage16>
      </div>

      {/* DarkroomStage16 cross-fade (b1..b2) */}
      {darkP > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: darkP}}>
          <DarkroomStage16 chapter={4} shake={sh} showProgress={false}>
            <SceneHead16
              dark
              accent={PAL.safeRed}
              eyebrow="EPISODE 05 · DARKROOM INSPECTION"
              size={48}
              title={
                <>
                  同 Seed 跨语言暗房：<span style={{color: PAL.safeRed}}>构图漂移实锤</span>
                </>
              }
              sub={b[2] >= 0 ? 't2i_090 江南汉服 (4K · 115.1s)' : 't2i_001 原神闪卡悬崖 (4K · 117.6s)'}
              right={
                <Chip tone="ink" size={22} style={{background: 'rgba(255,90,60,0.18)', color: '#FFB199', border: `1.5px solid ${PAL.safeRed}`}}>
                  SEED LOCKED
                </Chip>
              }
            />
          </DarkroomStage16>
        </div>
      )}

      {/* ---------------- Phase 0 (b0): 150 EN -> CN Verbatim Parity ---------------- */}
      {phaseParity && (
        <div style={{position: 'absolute', inset: 0, opacity: parityFade}}>
          <ProdCard x={88} y={208} w={840} h={304} f={frame} state="lit" accent={PAL.blue}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <span style={{background: PAL.blue, color: '#fff', fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, padding: '3px 10px', borderRadius: 6}}>
                  r3 · ENGLISH
                </span>
                <span style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 900, color: PAL.ink}}>英文原版 Prompt（150 条）</span>
              </div>
              <Chip tone="plain" size={18}>
                SEED 31001 / 31090
              </Chip>
            </div>
            <div style={{fontFamily: FONT_MONO, fontSize: 21, lineHeight: 1.5, color: '#2E3440', background: '#F4F6FA', padding: '14px 18px', borderRadius: 10, border: '1.5px solid #DCE3F0'}}>
              &ldquo;...she stands slightly left of center, looking down at a koi pond...{' '}
              <span style={{background: '#DCE8FF', color: '#1746A2', fontWeight: 800, padding: '1px 6px', borderRadius: 4}}>
                left hand holding a round silk fan closed
              </span>{' '}
              ... white walls,{' '}
              <span style={{background: '#DCE8FF', color: '#1746A2', fontWeight: 800, padding: '1px 6px', borderRadius: 4}}>
                a moon gate
              </span>
              , and willows under a soft sky.&rdquo;
            </div>
            <div style={{marginTop: 14, display: 'flex', gap: 14, alignItems: 'center'}}>
              <Chip tone="ink" size={19}>
                2K 19.3s · 4K 114.6s
              </Chip>
              <span style={{fontFamily: FONT_ZH, fontSize: 20, fontWeight: 600, color: PAL.sub}}>
                同种子、同尺寸原样锁死对照基线
              </span>
            </div>
          </ProdCard>

          <Abs x={936} y={326} w={48} style={{textAlign: 'center', opacity: flipP}}>
            <div style={{fontFamily: FONT_MONO, fontSize: 34, fontWeight: 900, color: PAL.terracotta}}>⇄</div>
            <div style={{fontFamily: FONT_ZH, fontSize: 16, fontWeight: 800, color: PAL.sub}}>直译</div>
          </Abs>

          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 1920,
              height: 1080,
              pointerEvents: 'none',
              transform: `perspective(1200px) rotateY(${(1 - flipP) * 75}deg)`,
              transformOrigin: '1410px 360px',
              opacity: flipP,
            }}
          >
            <ProdCard x={992} y={208} w={840} h={304} f={b[0] - 10} state={b[0] - 10 >= 0 ? 'lit' : 'wait'} accent={PAL.terracotta}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                  <span style={{background: PAL.terracotta, color: '#fff', fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, padding: '3px 10px', borderRadius: 6}}>
                    r5-cn · 中文直译
                  </span>
                  <span style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 900, color: PAL.ink}}>中文对照 Prompt（同种同尺）</span>
                </div>
                <Chip tone="accent" size={18}>
                  完全相同 SEED
                </Chip>
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 22, lineHeight: 1.55, color: PAL.ink, fontWeight: 600, background: '#FDF4F0', padding: '14px 18px', borderRadius: 10, border: '1.5px solid #F4D2C5'}}>
                「……站在画面中央略偏左处，低头望着锦鲤池……
                <span style={{background: '#FBE0D6', color: '#B22A1D', fontWeight: 900, padding: '1px 6px', borderRadius: 4}}>
                  左手在身侧握着一把合上的圆形绢扇
                </span>
                ……背景中，是白墙、
                <span style={{background: '#FBE0D6', color: '#B22A1D', fontWeight: 900, padding: '1px 6px', borderRadius: 4}}>
                  一座月亮门
                </span>
                ，以及柔和天空下的柳树。」
              </div>
              <div style={{marginTop: 14, display: 'flex', gap: 14, alignItems: 'center'}}>
                <Chip tone="accent" size={19}>
                  2K 19.7s · 4K 115.0s
                </Chip>
                <span style={{fontFamily: FONT_ZH, fontSize: 20, fontWeight: 600, color: PAL.sub}}>
                  150 条英文忠实直译 · 一字不改参数
                </span>
              </div>
            </ProdCard>
          </div>

          <ProdCard x={88} y={538} w={848} h={324} f={b[0] - 8} state="lit" accent={PAL.green}>
            <Chip tone="good" size={20}>
              中文直出表现 · 画质与理解力
            </Chip>
            <div style={{fontFamily: FONT_ZH, fontSize: 44, fontWeight: 900, color: PAL.ink, marginTop: 22}}>
              与英文原轮处于同一梯队
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 600, color: PAL.sub, marginTop: 14, lineHeight: 1.55}}>
              光影层次、人物面容与复杂中文场景修饰词都能稳稳理解，没有明显中文降智。
            </div>
            <div style={{marginTop: 22, fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, color: PAL.green}}>
              150 / 150 QUALITY PARITY ✓
            </div>
          </ProdCard>

          <ProdCard x={984} y={538} w={848} h={324} f={frame - subStart(scene, 0, 1)} state={speedLit ? 'lit' : 'wait'} accent={PAL.green}>
            <Chip tone="good" size={20}>
              双语出图耗时 · 基本打平
            </Chip>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 46, marginTop: 24}}>
              <div>
                <div style={{fontFamily: FONT_MONO, fontSize: 19, color: PAL.sub}}>2K 均值 (EN / CN)</div>
                <div style={{fontFamily: FONT_NUM, fontSize: 46, fontWeight: 900, color: PAL.ink, marginTop: 4}}>
                  19.3s <span style={{fontSize: 30, color: PAL.green}}>≈ 19.7s</span>
                </div>
              </div>
              <div>
                <div style={{fontFamily: FONT_MONO, fontSize: 19, color: PAL.sub}}>4K 均值 (EN / CN)</div>
                <div style={{fontFamily: FONT_NUM, fontSize: 46, fontWeight: 900, color: PAL.ink, marginTop: 4}}>
                  114.6s <span style={{fontSize: 30, color: PAL.green}}>≈ 115.0s</span>
                </div>
              </div>
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 600, color: PAL.sub, marginTop: 22}}>
              15 对 4K/2K 耗时比分别为 5.83× 与 5.81×，出图速度几乎无差别
            </div>
          </ProdCard>

          <StampSlam x={1704} y={806} f={frame - subStart(scene, 0, 1) - 18} text="画质速度打平" tone="green" size={34} rot={-6} />
        </div>
      )}

      {/* ---------------- Phase 1 (b1): Genshin Bridge Flip (r3_t2i_001 vs r5cn_t2i_001) ---------------- */}
      {phase001 && (
        <div style={{position: 'absolute', inset: 0, opacity: fade001}}>
          <SplitWipe
            x={96}
            y={212}
            w={652}
            h={652}
            leftSrc={r3T2i001}
            rightSrc={r5cnT2i001}
            p={wipe001}
            leftLabel="EN 英文 · r3_001"
            rightLabel="CN 中文 · r5cn_001"
            leftBadgeColor={PAL.blue}
            rightBadgeColor={PAL.safeRed}
            accent={PAL.safeRed}
            caption="seed 31001 · 原神闪卡悬崖 4K 左右互换对照"
          />

          <PromptTyper
            x={784}
            y={212}
            w={1044}
            h={192}
            f={b[1]}
            tone="dark"
            lang="t2i_001"
            title="同 SEED=31001 · 换语言不复现原构图"
            accent={PAL.safeRed}
            tags={['4K 4096×4096', 'EN 114.6s / CN 117.6s']}
            prompt="木制货船在挂着红灯笼的拱桥下漂流；薄荷绿风元素法球悬浮身旁，风之符文从掌心迸发。"
            fontSize={24}
          />

          <MediaFrame16
            x={784}
            y={424}
            w={505}
            h={440}
            src={r3T2i001}
            f={b[1] - 4}
            variant="darkroom"
            state="lit"
            title="EN 英文版 · 红灯笼拱桥在右"
            badge="RIGHT"
            badgeColor={PAL.blue}
            caption="风之符文居中 · 拱桥在右侧"
          />
          <MediaFrame16
            x={1323}
            y={424}
            w={505}
            h={440}
            src={r5cnT2i001}
            f={b[1] - 10}
            variant="darkroom"
            state="lit"
            title="CN 中文版 · 红灯笼拱桥挪到左"
            badge="LEFT"
            badgeColor={PAL.safeRed}
            caption="拱桥挪左边 · 绿法球升至右上"
          />

          {/* Directional bridge swap badge between the two frames */}
          <Abs x={1232} y={612} w={148} style={{textAlign: 'center', ...rise(frame - subStart(scene, 1, 2), 10)}}>
            <div style={{background: PAL.safeRed, color: '#fff', border: '3px solid #FFF3EA', borderRadius: 10, padding: '6px 10px', fontFamily: FONT_ZH, fontSize: 20, fontWeight: 900, boxShadow: '0 8px 20px rgba(0,0,0,0.6)'}}>
              ← 左右互换
            </div>
          </Abs>

          <GreaseCircle
            cx={870 + 0.81 * 334}
            cy={478 + 0.50 * 334}
            rx={52}
            ry={42}
            f={frame - subStart(scene, 1, 1)}
            color="#52C4FF"
            label="EN: 桥在右"
            labelPos="top"
          />
          <GreaseCircle
            cx={1409 + 0.16 * 334}
            cy={478 + 0.48 * 334}
            rx={52}
            ry={42}
            f={frame - subStart(scene, 1, 2)}
            color="#FF3B30"
            label="CN: 桥挪左!"
            labelPos="top"
          />
        </div>
      )}

      {/* ---------------- Phase 2 (b2): Hanfu Fan -> Book + Moon Gate Jump (cmp_r5cn_t2i_090.jpg) ---------------- */}
      {phase090 && (
        <div style={{position: 'absolute', inset: 0, opacity: fade090}}>
          <PromptTyper
            x={96}
            y={204}
            w={844}
            h={144}
            f={b[2]}
            tone="dark"
            lang="EN r3_090"
            title="SEED=31090 · 英文原句"
            accent="#52C4FF"
            prompt="...her left hand holding a round silk fan closed at her side... white walls, a moon gate..."
            fontSize={22}
          />
          <PromptTyper
            x={980}
            y={204}
            w={844}
            h={144}
            f={b[2] - 8}
            tone="dark"
            lang="CN r5cn_090"
            title="SEED=31090 · 中文直译"
            accent={PAL.safeRed}
            prompt="……左手在身侧握着一把合上的圆形绢扇……背景中，是白墙、一座月亮门……"
            fontSize={22}
          />

          <SplitWipe
            x={96}
            y={365}
            w={1140}
            h={510}
            leftSrc={cmp090}
            mode="side-by-side"
            p={wipe090}
            leftLabel="EN r3_090 · 115.0s"
            rightLabel={cnGateF >= 0 ? 'CN r5cn_090 · 115.1s' : 'CN 待揭晓...'}
            leftBadgeColor={PAL.blue}
            rightBadgeColor={PAL.safeRed}
            accent={PAL.safeRed}
          />

          {cnGateF < 0 && (
            <Abs x={720} y={565} w={460} style={{textAlign: 'center', ...rise(b[2] - 12, 12)}}>
              <div style={{display: 'inline-block', background: 'rgba(13,8,7,0.88)', border: `3px solid ${PAL.safeRed}`, borderRadius: 12, padding: '14px 26px'}}>
                <div style={{fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, color: PAL.safeRed, letterSpacing: 2}}>DARKROOM DEVELOPING</div>
                <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: '#FFF3EA', marginTop: 4}}>中文版同种显影中……</div>
              </div>
            </Abs>
          )}

          {cnGateF < 0 ? (
            <div
              style={{
                position: 'absolute',
                left: 1268,
                top: 365,
                width: 556,
                height: 510,
                background: '#17100F',
                border: '2px dashed #6B362C',
                borderRadius: 16,
                padding: 32,
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 18,
                ...rise(b[2], 12),
              }}
            >
              <Chip tone="accent" size={22}>
                4K 4736×3552 · 对照看点
              </Chip>
              <div style={{fontFamily: FONT_ZH, fontSize: 38, fontWeight: 900, color: '#FFF3EA', lineHeight: 1.35}}>
                中英提示词都明写着
                <br />
                <span style={{color: '#52C4FF'}}>「左手拿圆形绢扇」</span>
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 600, color: 'rgba(255,243,234,0.72)'}}>
                同种子换中文直出，手里的扇子与月亮门还在原位吗？
              </div>
            </div>
          ) : (
            <InkPanel x={1268} y={365} w={556} h={510} f={cnGateF} bg={CP.panel} rot={0.8} pad={28}>
              <ComicBanner x={24} y={22} f={cnGateF} bg={CP.yellow} size={32} rot={-1.5}>
                CN 版离谱漂移实录
              </ComicBanner>
              <div style={{marginTop: 94, display: 'flex', flexDirection: 'column', gap: 18}}>
                <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 900, color: CP.ink, ...rise(cnGateF, 10)}}>
                  • 背景「月亮门」 <span style={{color: CP.red}}>→ 从左侧跳到最右</span>
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 900, color: CP.ink, ...rise(cnBookF, 10)}}>
                  • 左手「圆形绢扇」 <span style={{color: CP.red}}>→ 直接变成一本书！</span>
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 23, fontWeight: 700, color: '#5A6272', lineHeight: 1.45, ...rise(cnBookF - 6, 12)}}>
                  提示词白纸黑字写着「圆形绢扇」，但模型在跨语言重采样时把道具偷偷换了货。
                </div>
              </div>
              <ComicSweat x={470} y={18} f={cnBookF} />
            </InkPanel>
          )}

          {/* GreaseCircles on cmp_r5cn_t2i_090 */}
          <GreaseCircle
            cx={rect090.x + 0.232 * rect090.w}
            cy={rect090.y + 0.385 * rect090.h}
            rx={44}
            ry={40}
            f={frame - subStart(scene, 2, 1)}
            color="#52C4FF"
            label="EN: 团扇 ✓"
            labelPos="bottom"
          />
          {cnGateF >= 0 && (
            <GreaseCircle
              cx={rect090.x + 0.955 * rect090.w}
              cy={rect090.y + 0.305 * rect090.h}
              rx={46}
              ry={52}
              f={cnGateF}
              color="#FFD23F"
              label="月亮门跳最右"
              labelPos="left"
            />
          )}
          {cnBookF >= 0 && (
            <>
              <GreaseCircle
                cx={rect090.x + 0.792 * rect090.w}
                cy={rect090.y + 0.395 * rect090.h}
                rx={44}
                ry={44}
                f={cnBookF}
                color="#FF3B30"
                label="CN: 变成一本书!"
                labelPos="bottom"
              />
              <StampSlam x={1650} y={780} f={cnBookF} text="团扇变书?!" tone="red" size={50} rot={-10} />
            </>
          )}
        </div>
      )}

      <SrcCaption16 dark={darkOn}>
        数据与原图来自 r3 (150) &amp; r5-cn (150) 同种对照实测 · seed 31001 / 31090
      </SrcCaption16>

      <TopProgressBar16 dark={darkOn} accent={darkOn ? PAL.safeRed : PAL.terracotta} chapter={4} />
      <ShutterFlashIn />
      <ShutterFlashOut />
    </AbsoluteFill>
  );
};
