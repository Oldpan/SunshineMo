// Scene 4: s04_2k_vs_4k (5 beats: b[0]..b[4], v2 streamlined) · DarkroomStage16.
// Audits same-prompt same-seed 2K vs 4K identity/layout drift:
// b0 workflow myth + verdict, b1 p14 Tokyo 2K/4K side-by-side, b2 pairs_07 face crops & awning drift,
// b3 p15 Bund SplitWipe (2K Lujiazui -> 4K Old Bund Clocktower) + pairs_08, b4 final darkroom conclusion.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  DarkroomStage16,
  FilmSlideIn,
  FONT_MONO,
  FONT_NUM,
  FONT_ZH,
  GreaseCircle,
  lerp,
  MediaFrame16,
  PAL,
  prog,
  rise,
  SceneHead16,
  ShutterFlashOut,
  SplitWipe,
  SrcCaption16,
  StampSlam,
  subStart,
  useBeats,
  useImpactShake,
  useScene,
} from './vfx';
import imgPairs07 from './figs/pairs_07.jpg';
import imgPairs08 from './figs/pairs_08.jpg';
import imgTokyo2k from './figs/r3_t2i_027.jpg';
import imgTokyo4k from './figs/r3_t2i_028.jpg';
import imgBund2k from './figs/r3_t2i_029.jpg';
import imgBund4k from './figs/r3_t2i_030.jpg';

export const S042kVs4k: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();

  // Impact micro-shakes synced to "不太灵" (b0 sub 2) and "江岸直接翻去对岸老外滩" (b3 sub 3)
  const sh = useImpactShake([subStart(scene, 0, 2), subStart(scene, 3, 3)], 9);

  // Three clean movements across beats b0..b4
  const inMyth = b[1] < 0; // b0
  const inTokyo = b[1] >= 0 && b[3] < 0; // b1..b2
  const inBund = b[3] >= 0; // b3..b4

  // Bund 2K->4K SplitWipe triggers precisely at "切到 4K 不光脸变幼态" (b3 sub 2)
  const wipeCue = frame - subStart(scene, 3, 2);
  const wipeSweep1 = prog(wipeCue, 28);
  const wipeSettle = prog(wipeCue - 72, 24);
  const bundSplitP = wipeCue < 0 ? 1.0 : lerp(lerp(1.0, 0.04, wipeSweep1), 0.48, wipeSettle);

  const mythHit = frame >= subStart(scene, 0, 2);
  const tokyoDrift = b[2] >= 0;
  const bundFlipped = wipeCue >= 0;

  return (
    <DarkroomStage16 chapter={3} shake={sh}>
      <FilmSlideIn dur={10} />

      <SceneHead16
        dark
        accent={PAL.safeRed}
        eyebrow="DARKROOM 04 · 2K vs 4K SAME-SEED AUDIT"
        size={46}
        title={
          <>
            暗房对照：锁死种子升 <span style={{color: PAL.safeRed}}>4K</span> 还保得住吗？
          </>
        }
        sub="15 对同 Prompt 同 Seed 实测（p01–p15）"
        right={
          <span
            style={{
              background: 'rgba(255,90,60,0.16)',
              border: `2px solid ${PAL.safeRed}`,
              color: '#FFB199',
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 800,
              padding: '6px 16px',
              borderRadius: 999,
            }}
          >
            {inMyth ? 'WORKFLOW MYTH' : inTokyo ? 'PAIR p14 · TOKYO' : 'PAIR p15 · BUND'}
          </span>
        }
      />

      {/* ---------------- Movement 1 (b0): Workflow Myth & 15 Pairs Verdict ---------------- */}
      {inMyth && (
        <div>
          <div
            style={{
              position: 'absolute',
              left: 88,
              top: 230,
              width: 1744,
              height: 410,
              background: '#18100F',
              border: '3px solid #4A2B24',
              borderRadius: 16,
              padding: '38px 46px',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 28,
            }}
          >
            {/* Step 1 */}
            <div style={{flex: 1, background: '#231614', border: '2.5px solid #6E3E34', borderRadius: 14, padding: '28px 30px', ...rise(Math.max(0, frame), 0, 12)}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, color: '#E9C987'}}>STEP 01 · 省时抽卡</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 42, fontWeight: 900, color: '#FFFFFF', marginTop: 10}}>
                先跑 2K 挑构图
              </div>
              <div style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: '#FFB199', marginTop: 12}}>
                ~19.5s / 张 · 快速试错
              </div>
            </div>

            <div style={{fontFamily: FONT_NUM, fontSize: 48, fontWeight: 900, color: PAL.safeRed}}>→</div>

            {/* Step 2 */}
            <div style={{flex: 1, background: '#231614', border: '2.5px solid #6E3E34', borderRadius: 14, padding: '28px 30px', ...rise(Math.max(0, frame), 6, 12)}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, color: '#E9C987'}}>STEP 02 · 控制变量</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 42, fontWeight: 900, color: '#FFFFFF', marginTop: 10}}>
                🔒 锁死 Prompt + Seed
              </div>
              <div style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: '#FFB199', marginTop: 12}}>
                一字不改 · 同随机种子
              </div>
            </div>

            <div style={{fontFamily: FONT_NUM, fontSize: 48, fontWeight: 900, color: PAL.safeRed}}>→</div>

            {/* Step 3 */}
            <div
              style={{
                flex: 1,
                background: '#231614',
                border: `3px solid ${mythHit ? PAL.safeRed : '#6E3E34'}`,
                borderRadius: 14,
                padding: '28px 30px',
                position: 'relative',
                ...rise(Math.max(0, frame), 12, 12),
              }}
            >
              <div style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, color: '#E9C987'}}>STEP 03 · 常见幻想</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 42, fontWeight: 900, color: mythHit ? 'rgba(255,255,255,0.45)' : '#FFFFFF', marginTop: 10}}>
                直出 4K 原图放大？
              </div>
              <div style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: '#FFB199', marginTop: 12}}>
                ~115s / 张 · 人物构图原样保留？
              </div>
              {mythHit && (
                <div
                  style={{
                    position: 'absolute',
                    left: 24,
                    top: 98,
                    height: 7,
                    width: `${prog(frame - subStart(scene, 0, 2), 14) * 86}%`,
                    background: PAL.safeRed,
                    borderRadius: 4,
                  }}
                />
              )}
            </div>
          </div>

          <StampSlam x={1560} y={548} f={frame - subStart(scene, 0, 2) + 4} text="实测：不太灵!" tone="red" rot={-7} size={38} />

          {/* Bottom darkroom strip summary */}
          <div
            style={{
              position: 'absolute',
              left: 88,
              top: 668,
              width: 1744,
              height: 196,
              background: '#1E1413',
              border: '2px solid #59332C',
              borderRadius: 14,
              padding: '24px 36px',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              ...rise(Math.max(0, frame), 4, 14),
            }}
          >
            <div>
              <div style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, color: PAL.safeRed}}>
                DARKROOM CONTACT SHEET · r3 &amp; r5-cn 15 对同题同 Seed 对照
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: '#FFF3EA', marginTop: 8}}>
                {mythHit
                  ? '15 对实测下来：耗时稳定差 5.8 倍，但人物五官与背景机位经常悄悄重洗'
                  : '暗房底片实测：把 2K 和 4K 的原图与 100% 人脸裁切并排对照'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- Movement 2 (b1..b2): p14 Tokyo Street + pairs_07 face crop ---------------- */}
      {inTokyo && (
        <div style={{opacity: prog(b[1], 10)}}>
          {/* Left: 2K portrait (9:16 exact) */}
          <MediaFrame16
            x={88}
            y={196}
            w={372}
            h={678}
            src={imgTokyo2k}
            f={b[1]}
            variant="darkroom"
            title="2K · 19.8s"
            badge="seed 31027"
            badgeColor="#2F6FEB"
            caption="r3_t2i_027 (1536×2720)"
          />

          {/* Middle: 4K portrait (9:16 exact) */}
          <MediaFrame16
            x={482}
            y={196}
            w={372}
            h={678}
            src={imgTokyo4k}
            f={b[1] - 8}
            variant="darkroom"
            title="4K · 114.9s"
            badge="同 Seed"
            badgeColor={PAL.safeRed}
            caption="r3_t2i_028 (3072×5472)"
          />

          {/* Grease circle covering 4K green awning & lower yellow poster ONLY during b[2] */}
          {tokyoDrift && (
            <GreaseCircle
              cx={562}
              cy={408}
              rx={72}
              ry={108}
              f={frame - subStart(scene, 2, 1) + 4}
              color="#FFD23F"
              label="暖帘与海报洗牌"
              labelPos="top"
            />
          )}

          {/* Right Panel: Beat 1 specs -> Beat 2 pairs_07 100% face crop inspection */}
          {!tokyoDrift ? (
            <div
              style={{
                position: 'absolute',
                left: 884,
                top: 196,
                width: 948,
                height: 678,
                background: '#19100F',
                border: '3px solid #5A3229',
                borderRadius: 16,
                padding: '32px 36px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                ...rise(b[1], 4, 14),
              }}
            >
              <div>
                <div style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, color: PAL.safeRed}}>
                  PAIR p14 · TOKYO STREET · 控制变量对照
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 42, fontWeight: 900, color: '#FFFFFF', marginTop: 12}}>
                  左边 2K 跑 19.8 秒 vs 右边 4K 跑 114.9 秒
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 600, color: '#FFB199', marginTop: 12}}>
                  Prompt 与随机种子（seed = 31027）一字没改
                </div>
              </div>

              <div style={{display: 'flex', gap: 18}}>
                <div style={{flex: 1, background: '#241614', border: '2px solid #2F6FEB', borderRadius: 12, padding: '22px 24px'}}>
                  <div style={{fontFamily: FONT_MONO, fontSize: 19, color: '#6AA8FF', fontWeight: 800}}>2K DRAFT</div>
                  <div style={{fontFamily: FONT_NUM, fontSize: 56, color: '#FFFFFF', fontWeight: 900, marginTop: 6}}>19.8s</div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 22, color: '#D6CFC9', marginTop: 6}}>1536×2720 · r3_t2i_027</div>
                </div>
                <div style={{flex: 1, background: '#241614', border: `2px solid ${PAL.safeRed}`, borderRadius: 12, padding: '22px 24px'}}>
                  <div style={{fontFamily: FONT_MONO, fontSize: 19, color: PAL.safeRed, fontWeight: 800}}>4K SAME-SEED</div>
                  <div style={{fontFamily: FONT_NUM, fontSize: 56, color: '#FFFFFF', fontWeight: 900, marginTop: 6}}>114.9s</div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 22, color: '#D6CFC9', marginTop: 6}}>3072×5472 · r3_t2i_028</div>
                </div>
              </div>

              <div style={{background: 'rgba(255,90,60,0.12)', borderLeft: `5px solid ${PAL.safeRed}`, borderRadius: 8, padding: '16px 20px', fontFamily: FONT_ZH, fontSize: 24, fontWeight: 700, color: '#FFF3EA'}}>
                马上把原图 100% 人脸裁切并排摆开，看看脸还像不像同一个人……
              </div>
            </div>
          ) : (
            <div>
              <MediaFrame16
                x={884}
                y={196}
                w={948}
                h={558}
                src={imgPairs07}
                f={b[2]}
                variant="darkroom"
                badge="p14 原比例人脸并排"
                badgeColor={PAL.safeRed}
                kenBurns={false}
              />
              {/* Verified GreaseCircle over bottom-right p14 100% face crop region in pairs_07 */}
              <GreaseCircle
                cx={1570}
                cy={585}
                rx={228}
                ry={112}
                f={b[2] - 4}
                color="#FF3B30"
                label="脸型宽窄 & 眼距全飘了!"
                labelPos="top"
              />

              <div
                style={{
                  position: 'absolute',
                  left: 884,
                  top: 770,
                  width: 948,
                  height: 104,
                  background: '#1E1413',
                  border: `2.5px solid ${PAL.safeRed}`,
                  borderRadius: 12,
                  padding: '14px 24px',
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  ...rise(b[2], 4, 12),
                }}
              >
                <div style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 900, color: '#FFF3EA', maxWidth: 660}}>
                  脸型宽窄与眼距全飘了，店面暖帘与墙上海报也重新洗牌
                </div>
              </div>
              <StampSlam x={1705} y={822} f={b[2] - 12} text="不像同一人!" tone="red" rot={-6} size={28} />
            </div>
          )}
        </div>
      )}

      {/* ---------------- Movement 3 (b3..b4): p15 Shanghai Bund SplitWipe + pairs_08 + Verdict ---------------- */}
      {inBund && (
        <div style={{opacity: prog(b[3], 10)}}>
          <SplitWipe
            x={88}
            y={196}
            w={1120}
            h={630}
            leftSrc={imgBund2k}
            rightSrc={imgBund4k}
            p={bundSplitP}
            leftLabel="2K · 19.8s（陆家嘴）"
            rightLabel="4K · 114.8s（老外滩）"
            leftBadgeColor="#2F6FEB"
            rightBadgeColor={PAL.safeRed}
            accent={PAL.safeRed}
            caption="Pair p15 · 上海外滩蓝调行走（seed 31029 · 同英文 Prompt）"
          />

          {/* First half of b3: Circle Lujiazui skyscrapers in 2K before SplitWipe clears */}
          {!bundFlipped && (
            <GreaseCircle
              cx={518}
              cy={346}
              rx={165}
              ry={98}
              f={frame - subStart(scene, 3, 1) + 4}
              color="#6AA8FF"
              label="2K 背后：陆家嘴摩天楼"
              labelPos="right"
            />
          )}

          {/* Right Column */}
          {/* Top right: pairs_08.jpg (hidden in wait state until 4K wipe triggers so twist isn't spoiled early) */}
          <MediaFrame16
            x={1232}
            y={196}
            w={600}
            h={228}
            src={imgPairs08}
            f={Math.max(0, wipeCue)}
            variant="darkroom"
            state={bundFlipped ? 'lit' : 'wait'}
            title="p15 原比例对照与人脸裁切"
            badge={bundFlipped ? 'pairs_08' : undefined}
            badgeColor={PAL.safeRed}
            kenBurns={false}
          />

          {/* Middle right: Live comparison explanation */}
          <div
            style={{
              position: 'absolute',
              left: 1232,
              top: 440,
              width: 600,
              height: 224,
              background: '#1B1110',
              border: `2.5px solid ${bundFlipped ? PAL.safeRed : '#2F6FEB'}`,
              borderRadius: 14,
              padding: '20px 24px',
              boxSizing: 'border-box',
              ...rise(b[3], 4, 14),
            }}
          >
            <div style={{fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, color: bundFlipped ? PAL.safeRed : '#6AA8FF'}}>
              {bundFlipped ? '4K DRIFT · r3_t2i_030 (114.8s)' : '2K BUND · r3_t2i_029 (19.8s)'}
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 900, color: '#FFFFFF', marginTop: 8, lineHeight: 1.25}}>
              {bundFlipped ? '脸变幼态，整条江岸翻去老外滩钟楼群！' : '女生回头微笑，背后矗着陆家嘴摩天楼'}
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 600, color: '#D6CFC9', marginTop: 10, lineHeight: 1.35, paddingRight: bundFlipped ? 198 : 0}}>
              {bundFlipped
                ? '同 Prompt 同 Seed，4K 直接把机位翻成对岸欧式建筑'
                : '东方明珠与高楼轮廓清晰，发带丝带贴合蓝调夜色'}
            </div>
          </div>

          {bundFlipped && b[4] < 0 && (
            <StampSlam x={1718} y={622} f={frame - subStart(scene, 3, 3) + 4} text="整条江翻面了!" tone="red" rot={-7} size={26} />
          )}

          {/* Bottom right (b4): Takeaway verdict card */}
          <div
            style={{
              position: 'absolute',
              left: 1232,
              top: 680,
              width: 600,
              height: 194,
              background: b[4] >= 0 ? '#2A1412' : '#17100F',
              border: b[4] >= 0 ? '3px solid #FFD23F' : '2px dashed #4A2B24',
              borderRadius: 14,
              padding: '20px 24px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              opacity: b[4] >= 0 ? prog(b[4], 12) : 0.45,
            }}
          >
            <div style={{fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, color: '#FFD23F'}}>
              DARKROOM VERDICT · 暗房结论
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 900, color: '#FFFFFF', marginTop: 8, lineHeight: 1.32, paddingRight: 188}}>
              别指望硬锁 Seed 把 2K 草稿原样放大到 4K：五官跟机位大概率重画
            </div>
          </div>

          {b[4] >= 0 && <StampSlam x={1720} y={820} f={b[4] - 14} text="种子锁不住!" tone="warn" rot={-7} size={26} />}
        </div>
      )}

      <SrcCaption16 dark f={frame}>
        实测来源：r3 英文轮 15 对 2K/4K 同 Seed 对照（p14 seed=31027 · p15 seed=31029）
      </SrcCaption16>

      <ShutterFlashOut win={10} color="#F1EEE7" />
    </DarkroomStage16>
  );
};
