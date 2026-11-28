// Scene 7: s07_multi_edit (6 beats: b[0]..b[5]) · ConsoleStage16 + Gallery + Red Comic Alarm Finale.
// v2 streamlined focus:
//   b[0]: <Picture 1..3> console header + multi_r5cn_medit_05.jpg (3-ref Irish coast, 4K 319.0s) + verbatim prompt
//   b[1]: Detail focus on multi_r5cn_medit_05 (racket/bike removed, faces/outfits/white lighthouse kept) + "真香!" stamp
//   b[2]: r5cn_medit_18.jpg (GTA purple coupe on Bund promenade, 2-ref 4K) + verbatim prompt
//   b[3]: r5cn_medit_22.jpg (Li River x Genshin splash style, traveler removed, boatman + golden particles kept) + prompt
//   b[4]: Red comic alarm into multi_r5cn_medit_20.jpg (3-ref 2K 171.5s, source refs + verbatim CN prompt)
//   b[5]: Zoomed callouts on multi_r5cn_medit_20 ("男主变群像" + "橙子进水坑" + "大型翻车!" StampSlam + shake)
import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame} from 'remotion';
import {
  Chip,
  ComicBanner,
  ComicBurst,
  ComicStage16,
  ComicSweat,
  ComicWipeIn,
  ComicWipeOut,
  CON,
  ConsoleChip,
  ConsoleStage16,
  CP,
  EASE,
  FONT_MONO,
  FONT_NUM,
  FONT_ZH,
  GalleryStage16,
  GreaseCircle,
  INK,
  InkPanel,
  MediaFrame16,
  PAL,
  prog,
  PromptTyper,
  rise,
  SceneHead16,
  SrcCaption16,
  StampSlam,
  subStart,
  TopProgressBar16,
  useBeats,
  useImpactShake,
  useScene,
} from './vfx';
import medit05 from './figs/multi_r5cn_medit_05.jpg';
import r3T2i002 from './figs/r3_t2i_002.jpg';
import r3T2i029 from './figs/r3_t2i_029.jpg';
import medit18 from './figs/r5cn_medit_18.jpg';
import r3T2i003 from './figs/r3_t2i_003.jpg';
import r3T2i001 from './figs/r3_t2i_001.jpg';
import medit22 from './figs/r5cn_medit_22.jpg';
import medit20 from './figs/multi_r5cn_medit_20.jpg';

export const S07MultiEdit: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();

  // Impact micro-shakes: alarm entry (b4) and "大型翻车!" slam (b5 sub 2)
  const sh = useImpactShake([subStart(scene, 4, 0), subStart(scene, 5, 2)], 11);

  // Stage cross-fades: Console (b0..b1) -> Gallery (b2..b3) -> Red Comic Alarm (b4..b5)
  const galP = prog(b[2], 12);
  const alarmP = prog(b[4], 10);
  const inAlarm = alarmP > 0.45;

  // Phase visibility
  const phase05 = b[2] < 12;
  const fade05 = b[2] >= 0 ? 1 - prog(b[2], 12) : 1;

  const phase18 = b[2] >= 0 && b[3] < 12;
  const fade18 = prog(b[2], 12) * (b[3] >= 0 ? 1 - prog(b[3], 12) : 1);

  const phase22 = b[3] >= 0 && b[4] < 10;
  const fade22 = prog(b[3], 12) * (b[4] >= 0 ? 1 - prog(b[4], 10) : 1);

  const phase20 = b[4] >= 0;
  const fade20 = prog(b[4], 10);

  // Sub-beat timings
  const medit05ShowF = frame - subStart(scene, 0, 2);
  const reveal20 = EASE(prog(b[5], 16));
  const crowdHitF = frame - subStart(scene, 5, 1);
  const orangeHitF = frame - subStart(scene, 5, 2);
  const alarmPulse = 0.5 + 0.5 * Math.sin(frame / 4);

  return (
    <AbsoluteFill style={{background: CON.bg, overflow: 'hidden'}}>
      {/* Stage 1: ConsoleStage16 (b0..b1) — uses internal TopProgressBar16 cleanly */}
      <div style={{position: 'absolute', inset: 0, opacity: galP >= 1 ? 0 : 1}}>
        <ConsoleStage16 chapter={6} shake={sh} file="multi_ref_composer.ts" status="r5-cn · 30 MULTI-REF">
          <SceneHead16
            dark
            accent={CON.cyan}
            size={46}
            eyebrow="EPISODE 07 · MULTI-REFERENCE COMPOSER"
            title={
              <>
                中文多图组合：<span style={{color: CON.cyan}}>&lt;Picture N&gt;</span> 拼进同一场戏
              </>
            }
            sub="r5-cn 新增 30 条 · 实测 2–4 图（上限 16 张）"
            right={
              <ConsoleChip color={CON.blue} solid size={18} style={{padding: '4px 14px'}}>
                30/30 COMPLETED
              </ConsoleChip>
            }
          />
        </ConsoleStage16>
      </div>

      {/* Stage 2: GalleryStage16 (b2..b3) */}
      {galP > 0 && alarmP < 1 && (
        <div style={{position: 'absolute', inset: 0, opacity: galP * (1 - alarmP)}}>
          <GalleryStage16 chapter={6} shake={sh} showProgress={false}>
            <SceneHead16
              dark
              accent={PAL.goldHi}
              size={46}
              eyebrow="EPISODE 07 · MULTI-REF SHOWCASE"
              title={
                <>
                  多图组合真香区：<span style={{color: PAL.goldHi}}>双图置入与转绘</span>
                </>
              }
              sub={b[3] >= 0 ? 'r5cn_medit_22 · 桂林漓江 × 原神闪卡画风' : 'r5cn_medit_18 · GTA 跑车停上外滩步道'}
              right={
                <Chip tone="ink" size={22} style={{background: 'rgba(61,220,151,0.16)', color: '#3DDC97', border: '1.5px solid #3DDC97'}}>
                  真香区
                </Chip>
              }
            />
          </GalleryStage16>
        </div>
      )}

      {/* Stage 3: Red Comic Alarm Stage (b4..b5) */}
      {alarmP > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: alarmP}}>
          <ComicStage16 chapter={6} shake={sh} showProgress={false} bg="#D63226" accent={CP.yellow} darkBar>
            <div
              style={{
                position: 'absolute',
                left: 72,
                top: 66,
                width: 1776,
                height: 126,
                borderRadius: 14,
                background: 'linear-gradient(90deg, rgba(28,8,8,0.80) 0%, rgba(28,8,8,0.68) 72%, rgba(28,8,8,0.46) 100%)',
                border: '1px solid rgba(255,210,63,0.22)',
                pointerEvents: 'none',
              }}
            />
            <AbsoluteFill
              style={{
                border: `10px solid rgba(255,210,63,${0.4 + 0.5 * alarmPulse})`,
                boxSizing: 'border-box',
                pointerEvents: 'none',
              }}
            />
            <SceneHead16
              dark
              accent={CP.yellow}
              size={44}
              eyebrow="ALERT · MULTI-REF FAILURE CASE #20"
              title={
                <>
                  警报！多参考塞太满：<span style={{color: CP.yellow}}>20 号大型翻车</span>
                </>
              }
              sub={
                <span
                  style={{
                    background: 'rgba(18,6,6,0.58)',
                    color: 'rgba(255,243,234,0.92)',
                    padding: '2px 12px',
                    borderRadius: 8,
                    border: '1px solid rgba(255,210,63,0.25)',
                  }}
                >
                  r5cn_medit_20 · 2K 2368×1760 · 171.5s
                </span>
              }
              right={
                <Chip tone="ink" size={22} style={{background: CP.yellow, color: CP.ink, border: `3px solid ${CP.ink}`}}>
                  ⚠ 翻车警报
                </Chip>
              }
            />
          </ComicStage16>
        </div>
      )}

      {/* ---------------- Phase 0 (b0..b1): <Picture 1..3> Header + multi_r5cn_medit_05 ---------------- */}
      {phase05 && (
        <div style={{position: 'absolute', inset: 0, opacity: fade05}}>
          {/* Top <Picture 1..3> console recipe bar (grounded from frame 0) */}
          <div
            style={{
              position: 'absolute',
              left: 96,
              top: 204,
              width: 1732,
              height: 78,
              background: CON.panel,
              border: `1.5px solid ${CON.cyan}`,
              borderRadius: 12,
              padding: '0 24px',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              ...rise(frame, 10),
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              {[
                {tag: '<Picture 1>', desc: '网球女生'},
                {tag: '<Picture 2>', desc: '单车女生'},
                {tag: '<Picture 3>', desc: '爱尔兰海岸'},
              ].map((item, idx) => (
                <React.Fragment key={item.tag}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(61,214,208,0.10)', border: `1.5px solid ${CON.cyan}`, borderRadius: 8, padding: '5px 12px'}}>
                    <span style={{fontFamily: FONT_MONO, fontSize: 17, fontWeight: 800, color: CON.cyan}}>{item.tag}</span>
                    <span style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 700, color: CON.ink}}>{item.desc}</span>
                  </div>
                  {idx < 2 && <span style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: CON.dim}}>+</span>}
                </React.Fragment>
              ))}
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <span style={{fontFamily: FONT_MONO, fontSize: 19, fontWeight: 800, color: CON.amber}}>→ multi_r5cn_medit_05</span>
              <ConsoleChip color={CON.green} solid size={17}>
                4K · 319.0s
              </ConsoleChip>
            </div>
          </div>

          <MediaFrame16
            x={96}
            y={298}
            w={600}
            h={574}
            src={medit05}
            f={b[0]}
            variant="console"
            state={medit05ShowF >= 0 ? 'lit' : 'wait'}
            title="multi_r5cn_medit_05 · 3图输入 → 4K 合影"
            badge="319.0s"
            badgeColor={CON.cyan}
            caption="网球女生 + 单车女生 + 爱尔兰海岸"
          />

          <PromptTyper
            x={728}
            y={298}
            w={1100}
            h={228}
            f={b[0] - 8}
            tone="dark"
            lang="medit_05"
            title="3-REF PROMPT · 原文提示词"
            accent={CON.cyan}
            tags={['4K 5472×3072', '319.0s', 'seed 52005']}
            prompt="<Picture 1> 网球女生不再握拍，与 <Picture 2> 不再骑车的单车女生轻挽手臂，并肩走在 <Picture 3> 爱尔兰大西洋海岸草岬上，远处白色灯塔与海蚀柱一致。"
            fontSize={24}
          />

          <div
            style={{
              position: 'absolute',
              left: 728,
              top: 546,
              width: 1100,
              height: 326,
              background: '#121722',
              border: `2px solid ${b[1] >= 0 ? CON.green : CON.line}`,
              borderRadius: 14,
              padding: '22px 28px',
              boxSizing: 'border-box',
              ...rise(b[0] - 12, 12),
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <span style={{fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, color: b[1] >= 0 ? CON.green : CON.cyan, letterSpacing: 1.5}}>
                {b[1] >= 0 ? 'VERIFIED OUTPUT · 高度保真' : 'GENERATING 4K 5472×3072...'}
              </span>
              <span style={{fontFamily: FONT_NUM, fontSize: 32, fontWeight: 900, color: CON.ink}}>319.0s</span>
            </div>
            <div style={{marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16}}>
              {[
                {title: '网球拍 & 自行车：干净摘除', sub: '手部重新自然摆动与挽手'},
                {title: '两位女生衣着 & 面容：高度一致', sub: '白帽马尾 Polo + 麻花辫蓝衬衫牛仔裤'},
                {title: '爱尔兰海蚀柱 & 白灯塔：忠实保留', sub: '晚间低阳金边与脚下阴影方向统一'},
                {title: '海岸长草与羊群远景：细节自然', sub: '两人鞋底自然落进风吹斜草丛中'},
              ].map((row, idx) => (
                <div
                  key={row.title}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: `1.5px solid ${b[1] >= 0 ? 'rgba(63,185,80,0.45)' : 'rgba(255,255,255,0.08)'}`,
                    borderRadius: 10,
                    padding: '12px 16px',
                    opacity: b[1] >= 0 ? prog(b[1] - idx * 5, 12) : 0.35,
                  }}
                >
                  <div style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 900, color: b[1] >= 0 ? CON.green : CON.ink}}>
                    ✓ {row.title}
                  </div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 18, fontWeight: 500, color: CON.dim, marginTop: 4}}>
                    {row.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {b[1] >= 0 && (
            <>
              {/* containRect inside MediaFrame16(96,298,600,574) -> inner(108,354,576,464) -> draw(172,354,452,464) */}
              <GreaseCircle
                cx={172 + 0.34 * 452}
                cy={354 + 0.67 * 464}
                rx={64}
                ry={82}
                f={frame - subStart(scene, 1, 1)}
                color="#3DDC97"
                label="挽手合影 ✓"
                labelPos="left"
              />
              <GreaseCircle
                cx={172 + 0.59 * 452}
                cy={354 + 0.595 * 464}
                rx={30}
                ry={24}
                f={frame - subStart(scene, 1, 2)}
                color={PAL.goldHi}
                label="白灯塔 ✓"
                labelPos="top"
              />
              <StampSlam x={1695} y={476} f={frame - subStart(scene, 1, 2)} text="真香!" tone="green" size={46} rot={-7} />
            </>
          )}
        </div>
      )}

      {/* ---------------- Phase 1 (b2): r5cn_medit_18 GTA Car on Bund ---------------- */}
      {phase18 && (
        <div style={{position: 'absolute', inset: 0, opacity: fade18}}>
          <MediaFrame16
            x={96}
            y={212}
            w={370}
            h={226}
            src={r3T2i002}
            f={b[2]}
            variant="gallery"
            state="lit"
            title="<Picture 1> 紫跑车"
          />
          <MediaFrame16
            x={96}
            y={452}
            w={370}
            h={226}
            src={r3T2i029}
            f={b[2] - 5}
            variant="gallery"
            state="lit"
            title="<Picture 2> 外滩步道"
          />
          <PromptTyper
            x={96}
            y={692}
            w={370}
            h={180}
            f={b[2] - 8}
            tone="dark"
            lang="medit_18"
            title="双图置入"
            accent="#52C4FF"
            prompt="<Picture 1> 紫色跑车停在 <Picture 2> 外滩步道边，原行人女生移除。"
            fontSize={21}
          />

          <MediaFrame16
            x={502}
            y={212}
            w={1326}
            h={660}
            src={medit18}
            f={b[2] - 6}
            variant="gallery"
            state="lit"
            title="生成结果 · r5cn_medit_18 (4K 5472×3072 · 2图均值 279.3s)"
            badge="蓝调融洽"
            badgeColor="#52C4FF"
            caption="洋红底盘霓虹倒映外滩石板 · 陆家嘴天际线与悬铃木落叶完整保留"
          />
          <StampSlam x={1660} y={325} f={frame - subStart(scene, 2, 2)} text="丝滑置入" tone="blue" size={44} rot={-7} />
        </div>
      )}

      {/* ---------------- Phase 2 (b3): r5cn_medit_22 Li River x Genshin Style ---------------- */}
      {phase22 && (
        <div style={{position: 'absolute', inset: 0, opacity: fade22}}>
          <MediaFrame16
            x={96}
            y={212}
            w={370}
            h={226}
            src={r3T2i003}
            f={b[3]}
            variant="gallery"
            state="lit"
            title="<Picture 1> 桂林漓江"
          />
          <MediaFrame16
            x={96}
            y={452}
            w={370}
            h={260}
            src={r3T2i001}
            f={b[3] - 5}
            variant="gallery"
            state="lit"
            title="<Picture 2> 原神闪卡风"
          />
          <PromptTyper
            x={96}
            y={726}
            w={370}
            h={146}
            f={b[3] - 8}
            tone="dark"
            lang="medit_22"
            title="风格迁移"
            accent={PAL.goldHi}
            prompt="只取 <Picture 2> 闪卡画风与金色粒子，旅行者人物不出现。"
            fontSize={21}
          />

          <MediaFrame16
            x={502}
            y={212}
            w={660}
            h={660}
            src={medit22}
            f={b[3] - 6}
            variant="gallery"
            state="lit"
            title="r5cn_medit_22 · 4K 4096×4096"
            badge="转绘稳"
          />

          <div
            style={{
              position: 'absolute',
              left: 1196,
              top: 212,
              width: 632,
              height: 660,
              background: '#1B1815',
              border: `2.5px solid ${PAL.goldHi}`,
              borderRadius: 14,
              padding: '32px 34px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              ...rise(b[3] - 10, 12),
            }}
          >
            <div>
              <Chip tone="accent" size={21} style={{background: 'rgba(233,201,135,0.16)', color: PAL.goldHi}}>
                STYLE TRANSFER AUDIT · 4K
              </Chip>
              <div style={{fontFamily: FONT_ZH, fontSize: 38, fontWeight: 900, color: '#F5F2EA', marginTop: 18, lineHeight: 1.35}}>
                保留漓江山水，
                <br />
                精准<span style={{color: PAL.goldHi}}>请走原神主角</span>
              </div>
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
              {[
                '✓ 原神旅行者：按指令完全不出现',
                '✓ 竹筏船夫 + 中景白鹭 + 渔村瓦片：保留',
                '✓ 赛璐璐色块 + 金边夕光 + 发光粒子：拉满',
              ].map((txt) => (
                <div key={txt} style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 700, color: '#3DDC97', background: 'rgba(61,220,151,0.08)', padding: '12px 16px', borderRadius: 10}}>
                  {txt}
                </div>
              ))}
            </div>
          </div>

          <StampSlam x={1695} y={488} f={frame - subStart(scene, 3, 1)} text="稳健转绘" tone="gold" size={44} rot={-7} />
        </div>
      )}

      {/* ---------------- Phase 3 (b4..b5): Red Comic Alarm Finale on multi_r5cn_medit_20 ---------------- */}
      {phase20 && (
        <div style={{position: 'absolute', inset: 0, opacity: fade20}}>
          <div
            style={{
              position: 'absolute',
              left: 100,
              top: 210,
              width: 560,
              height: 663,
              background: '#FFFFFF',
              border: `${INK}px solid ${CP.ink}`,
              borderRadius: 14,
              boxShadow: `10px 10px 0 ${CP.ink}`,
              overflow: 'hidden',
            }}
          >
            <Img src={medit20} style={{width: '100%', height: '100%', objectFit: 'contain'}} />

            {reveal20 < 1 && (
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: 252 + reveal20 * 420,
                  bottom: 0,
                  background: '#1C1E26',
                  borderTop: `6px solid ${CP.yellow}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 14,
                  opacity: 1 - reveal20,
                }}
              >
                <div style={{background: CP.yellow, color: CP.ink, fontFamily: FONT_MONO, fontSize: 20, fontWeight: 900, padding: '6px 18px', borderRadius: 8}}>
                  ⚠ 2K · 171.5s · 揭晓翻车现场
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: '#FFFFFF'}}>
                  上方 3 张参考 + 冰块橙子指令
                </div>
              </div>
            )}
          </div>

          <PromptTyper
            x={756}
            y={210}
            w={1076}
            h={226}
            f={b[4]}
            tone="comic"
            lang="medit_20"
            title="3-REF + FOREGROUND PROPS · 2K 171.5s"
            accent={CP.red}
            tags={['<Picture 1..3>', '+ 冰块橙子/饮料']}
            prompt="<Picture 1> 奶油色敞篷车 + <Picture 2> 水果摊、壁画和穿过人群的日间市集 + <Picture 3> 霓虹水洼；前景是冰块上的橙子、一杯打翻的饮料和最近的水洼。"
            fontSize={24}
          />

          {b[5] < 0 ? (
            <InkPanel x={756} y={460} w={1076} h={413} f={b[4] - 6} bg={CP.panel} rot={0} pad={30}>
              <ComicBanner x={28} y={24} f={b[4] - 6} bg={CP.yellow} size={34} rot={-1}>
                4 大核心元素合体目标
              </ComicBanner>
              <div style={{marginTop: 102, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18}}>
                {[
                  {tag: '图1', label: '奶油色敞篷车', bg: '#FFFFFF'},
                  {tag: '图2', label: '市集街道 + 白衣男主', bg: CP.yellow},
                  {tag: '图3', label: '雨夜霓虹积水倒影', bg: '#FFFFFF'},
                  {tag: '文字加料', label: '前景冰块橙子 + 打翻饮料', bg: CP.yellow},
                ].map((it, i) => (
                  <div
                    key={it.tag}
                    style={{
                      background: it.bg,
                      border: `4px solid ${CP.ink}`,
                      borderRadius: 12,
                      padding: '14px 18px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      opacity: prog(frame - subStart(scene, 4, 1) - i * 5, 10),
                    }}
                  >
                    <span style={{background: CP.red, color: '#fff', fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, padding: '3px 10px', borderRadius: 6}}>
                      {it.tag}
                    </span>
                    <span style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 900, color: CP.ink}}>{it.label}</span>
                  </div>
                ))}
              </div>
              <ComicBurst x={940} y={84} r={76} f={b[4] - 6} size={34} color="#FFFFFF">
                警报!
              </ComicBurst>
            </InkPanel>
          ) : (
            <InkPanel x={756} y={460} w={1076} h={413} f={b[5]} bg="#FFFFFF" rot={0.5} pad={30}>
              <ComicBanner x={28} y={24} f={b[5]} bg={CP.red} size={34} rot={-1}>
                <span style={{color: '#fff'}}>翻车诊断书 · 主体丢失 + 空间错位</span>
              </ComicBanner>
              <div style={{marginTop: 100, maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 16}}>
                <div style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 800, color: PAL.green}}>
                  ✓ 奶油敞篷车、夜市壁画、高架桥与霓虹水洼都在
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 900, color: CP.red, opacity: crowdHitF >= 0 ? prog(crowdHitF, 10) : 0.3}}>
                  ✕ &lt;Picture 2&gt; 白衣男主蒸发 → 变成路人群像！
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 900, color: '#B22A1D', opacity: orangeHitF >= 0 ? prog(orangeHitF, 10) : 0.3}}>
                  ✕ 冰块上的橙子 → 直接泡进霓虹水坑里！
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 700, color: '#5A6272'}}>
                  注：招牌同样为拟形伪字（文字渲染未逐张核查）
                </div>
              </div>
              <ComicSweat x={960} y={32} f={crowdHitF} />
            </InkPanel>
          )}

          {crowdHitF >= 0 && (
            <GreaseCircle
              cx={100 + 0.275 * 560}
              cy={210 + 0.65 * 663}
              rx={84}
              ry={52}
              f={crowdHitF}
              color="#FF3B30"
              width={8}
              label="男主变群像"
              labelPos="top"
            />
          )}
          {orangeHitF >= 0 && (
            <>
              <GreaseCircle
                cx={100 + 0.69 * 560}
                cy={210 + 0.865 * 663}
                rx={80}
                ry={40}
                f={orangeHitF}
                color="#FFD23F"
                width={8}
                label="橙子进水坑"
                labelPos="right"
              />
              <StampSlam x={1675} y={760} f={orangeHitF} text="大型翻车!" tone="red" size={58} rot={-9} />
            </>
          )}
        </div>
      )}

      <SrcCaption16 dark y={inAlarm ? 886 : 890} color={inAlarm ? 'rgba(255,243,234,0.94)' : undefined}>
        {inAlarm ? (
          <span style={{background: 'rgba(28,8,8,0.74)', padding: '2px 10px', borderRadius: 6}}>
            来源：r5-cn 多图编辑 r5cn_medit_20 (3图参考: r3_t2i_041/051/023 + 冰块橙子指令)
          </span>
        ) : (
          '来源：r5-cn 中文多图编辑 · multi_r5cn_medit_05 / r5cn_medit_18 / r5cn_medit_22'
        )}
      </SrcCaption16>

      {galP >= 1 && <TopProgressBar16 dark accent={inAlarm ? CP.yellow : PAL.goldHi} chapter={6} />}
      <ComicWipeIn />
      <ComicWipeOut bg={PAL.cream} accent={PAL.terracotta} />
    </AbsoluteFill>
  );
};
