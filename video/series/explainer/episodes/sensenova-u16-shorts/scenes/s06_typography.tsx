// Scene 06 [V6 IMAGE-FIRST · BAUHAUS × SWISS]: Full-Stage Posters + Camera Pan Menu/Spec Sheet + Full-Size A/B SplitWipe with Detail Zoom!
import React from 'react';
import {MEDIA} from './media';
import {
  BAU,
  BauhausGate916,
  BauhausStage,
  CameraSplitWipe916,
  CameraZoomStage916,
  clamp01,
  CompactHeader916,
  EASE,
  FloatingMeta916,
  HeroFrame916,
  SoloFocusToCollage916,
  TransitionWrap916,
  useBeats,
  useDurs,
  useScene,
  useSubFrame,
  useSubMatch,
} from './vfx916';

/** Completes wipe across first 60% of beat so the remaining 40% holds cleanly at 100% AFTER for detail zoom-in! */
const abSweepForZoom = (f: number, span: number): number => {
  const t = clamp01(f / Math.max(24, span * 0.62));
  if (t < 0.14) return 0.10;
  if (t < 0.48) return 0.10 + 0.40 * EASE((t - 0.14) / 0.34);
  if (t < 0.64) return 0.50;
  return 0.50 + 0.50 * EASE((t - 0.64) / 0.36);
};

export const S06Typography: React.FC = () => {
  const scene = useScene();
  const b = useBeats();
  const d = useDurs();
  const subAt = useSubFrame();
  const subM = useSubMatch();

  const triggers = [2, 5, 6, 7, 8, 9].map((i) => scene.beats[i]?.from ?? i * 190);

  const stageWake = b[2] < 0;
  const stagePosters3 = b[2] >= 0 && b[3] < 0;
  const stageDenseIntro = b[3] >= 0 && b[4] < 0;
  const stageD01Loupe = b[4] >= 0 && b[5] < 0;
  const stageD01AB = b[5] >= 0 && b[6] < 0;
  const stageD03AB = b[6] >= 0 && b[7] < 0;
  const stageD04AB = b[7] >= 0 && b[8] < 0;
  const stageD02Spec = b[8] >= 0 && b[9] < 0;
  const stageDenseTrio = b[9] >= 0;

  const b2Start = scene.beats[2]?.from ?? 340;
  const poster3Items = [
    {
      src: MEDIA.f17_guixu.src,
      w: MEDIA.f17_guixu.w,
      h: MEDIA.f17_guixu.h,
      badge: 'F17',
      title: '「归墟」废土大片',
      sub: '左肩单橙织带 + 圆形闸门零漏项',
      soloAt: b2Start,
      slot: {x: 24, y: 184, w: 332, h: 1060},
    },
    {
      src: MEDIA.f18_soda.src,
      w: MEDIA.f18_soda.w,
      h: MEDIA.f18_soda.h,
      badge: 'F18',
      title: '「奶油苏打」丝网',
      sub: '唯一红樱桃点缀与清爽叠印排版',
      soloAt: subAt(2, '奶油苏打', 0.44),
      slot: {x: 374, y: 184, w: 332, h: 1060},
    },
    {
      src: MEDIA.f19_jalopy.src,
      w: MEDIA.f19_jalopy.w,
      h: MEDIA.f19_jalopy.h,
      badge: 'F19',
      title: '27 号复古赛车',
      sub: '车身编号与英文主标一次写准',
      soloAt: subAt(2, '27', 0.62),
      slot: {x: 724, y: 184, w: 332, h: 1060},
    },
  ];
  const poster3AssembleAt = subAt(2, '同样', 0.78);

  const b9Start = scene.beats[9]?.from ?? 1860;
  const dense3Items = [
    {
      src: MEDIA.d06_on.src,
      w: MEDIA.d06_on.w,
      h: MEDIA.d06_on.h,
      badge: 'D06 · 印刷展日程',
      title: '两天八场楷体展讯日程表',
      sub: '场次时间与展厅编号逐行工整无误',
      soloAt: b9Start,
      slot: {x: 24, y: 204, w: 492, h: 1044},
    },
    {
      src: MEDIA.d07_off.src,
      w: MEDIA.d07_off.w,
      h: MEDIA.d07_off.h,
      badge: 'D07 · 营养背标',
      title: '山岬燕麦包装正视营养成分表',
      sub: '配料、净含量、能量与 NRV% 全部对齐',
      soloAt: subAt(9, '燕麦', 0.26),
      slot: {x: 536, y: 204, w: 520, h: 510},
      zoomTo: {fx: 0.50, fy: 0.52, scale: 1.48, delay: 14},
    },
    {
      src: MEDIA.d08_on.src,
      w: MEDIA.d08_on.w,
      h: MEDIA.d08_on.h,
      badge: 'D08 · LLM 速查卡',
      title: '带分式公式的 LLM 延迟速查卡',
      sub: 'TPOT = (E2E - TTFT)/(N_out - 1) 丝毫不差',
      soloAt: subAt(9, 'LLM', 0.48),
      slot: {x: 536, y: 738, w: 520, h: 510},
      zoomTo: {fx: 0.72, fy: 0.34, scale: 1.82, delay: 14},
    },
  ];
  const dense3AssembleAt = subAt(9, '全套商图', 0.78);

  return (
    <TransitionWrap916 enter="bauhaus" exit="ink" accent={BAU.red}>
      <BauhausStage variant="poster">
        <BauhausGate916 triggers={triggers} />

        {/* Beats 0-1: F08 WAKE uP Full-Stage 1032×1152 + 1.45× Camera Push & Camera-Locked Red Highlight */}
        {stageWake && (
          <CameraZoomStage916
            src={MEDIA.f08_wakeup.src}
            imgW={MEDIA.f08_wakeup.w}
            imgH={MEDIA.f08_wakeup.h}
            mode="bauhaus"
            badge="F08 · 1536×2720"
            metaLabel="CASE F08 · 严苛大小写陷阱"
            metaText="要求画面唯一文字为「WAKE uP」：大写 WAKE、小写 u、大写 P、零多余字。"
            metaTags={['零多余字', '展厅平面']}
            metaF={b[1] >= 0 ? b[1] : b[0]}
            pipCorner="tr"
            shots={
              b[1] >= 0
                ? [{at: subAt(1, '小写', 0.30), scale: 1.45, fx: 0.56, fy: 0.54, dur: 22, caption: '小写 u · 大写 P 零错字成片'}]
                : []
            }
            highlightRect={b[1] >= 0 ? {x0: 0.18, y0: 0.39, x1: 0.97, y1: 0.685, f: subM(1, '小写', 0.36)} : undefined}
          />
        )}

        {/* Beat 2: Full-Stage Solo Spotlight 归墟 -> 奶油苏打 -> 27 号赛车 -> 3-Col Vertical Exhibition */}
        {stagePosters3 && (
          <SoloFocusToCollage916
            items={poster3Items}
            assembleAt={poster3AssembleAt}
            mode="bauhaus"
            collageBanner="三组高难度海报 · 一次成片"
          />
        )}

        {/* Beat 3: Dense-Text A/B Grand Entrance Quad (Expanded 506×496 cards + Docked Top Meta) */}
        {stageDenseIntro && (
          <>
            <FloatingMeta916
              f={b[3]}
              label="百字级密集文字商图 · A/B 实测"
              text="同等高推理强度下，实跑「菜单、40 格规格、科普长图、KPI 报表」对比关闭扩写与开启扩写。"
              tags={['高推理', '扩写关/开']}
              mode="bauhaus"
              dock="above"
              y={184}
            />
            <HeroFrame916 x={24} y={316} w={506} h={496} src={MEDIA.d01_on.src} f={b[3]} delay={2} fit="contain" mode="bauhaus" badge="D01 菜单" title="12 项中英双语" kbZoom={0.01} />
            <HeroFrame916 x={550} y={316} w={506} h={496} src={MEDIA.d02_on.src} f={b[3]} delay={6} fit="contain" mode="bauhaus" badge="D02 规格" title="40 格硬件参数表" kbZoom={0.01} />
            <HeroFrame916 x={24} y={832} w={506} h={496} src={MEDIA.d03_on.src} f={b[3]} delay={10} fit="contain" mode="bauhaus" badge="D03 科普" title="一杯水的旅行" kbZoom={0.01} />
            <HeroFrame916 x={550} y={832} w={506} h={496} src={MEDIA.d04_on.src} f={b[3]} delay={14} fit="contain" mode="bauhaus" badge="D04 KPI" title="书店季度简报" kbZoom={0.01} />
          </>
        )}

        {/* Beat 4: D01 Coffee Menu Full-Stage 864×1152 + 1.78× Top-to-Bottom Reading Pan */}
        {stageD01Loupe && (
          <CameraZoomStage916
            src={MEDIA.d01_off.src}
            imgW={MEDIA.d01_off.w}
            imgH={MEDIA.d01_off.h}
            mode="bauhaus"
            badge="D01 · 12 款零错字"
            metaLabel="D01 · 中英双语咖啡菜单"
            metaText="「耶加雪菲 Yirgacheffe、桂花乌龙、海盐可颂」12 款饮品中英文与价格全准。"
            metaTags={['扩写关闭', '平面菜单']}
            metaF={b[4]}
            pipCorner="tr"
            shots={[
              {at: subAt(4, '耶加雪菲', 0.24), scale: 1.78, fx: 0.50, fy: 0.34, dur: 22, caption: '手冲单品 · 耶加雪菲 Yirgacheffe 全准'},
              {at: subAt(4, '海盐可颂', 0.54), scale: 1.78, fx: 0.50, fy: 0.68, dur: 26, caption: '桂花乌龙 · 海盐可颂与价格一字不差'},
            ]}
          />
        )}

        {/* Beat 5: D01 Coffee Menu OFF vs ON Full-Stage 864×1152 Wipe -> 1.50× Tabletop Stand Zoom */}
        {stageD01AB && (
          <CameraSplitWipe916
            beforeSrc={MEDIA.d01_off.src}
            afterSrc={MEDIA.d01_on.src}
            imgW={MEDIA.d01_on.w}
            imgH={MEDIA.d01_on.h}
            p={abSweepForZoom(b[5], d[5] ?? 260)}
            beforeLabel="扩写关闭 · 平面排版"
            afterLabel="扩写开启 · 木桌立牌"
            mode="bauhaus"
            metaLabel="A/B 对比 · D01 中英菜单"
            metaText="关扩写是「干净平面菜单」，开扩写文字全对且自动变成「木桌实物立牌」。"
            metaTags={['同高推理', '实景升级']}
            metaF={b[5]}
            pipCorner="br"
            shots={[
              {at: subAt(5, '打开扩写', 0.45), scale: 1.48, fx: 0.50, fy: 0.54, dur: 24, caption: '扩写开启 · 字全对 + 木桌立牌实景'},
            ]}
          />
        )}

        {/* Beat 6: D03 Water Cycle Infographic OFF vs ON Full-Stage 864×1152 Wipe -> 1.52× Round-Icon Zoom */}
        {stageD03AB && (
          <CameraSplitWipe916
            beforeSrc={MEDIA.d03_off.src}
            afterSrc={MEDIA.d03_on.src}
            imgW={MEDIA.d03_on.w}
            imgH={MEDIA.d03_on.h}
            p={abSweepForZoom(b[6], d[6] ?? 270)}
            beforeLabel="扩写关闭 · 框线版"
            afterLabel="扩写开启 · 圆图标插画"
            mode="bauhaus"
            metaLabel="A/B 对比 · D03 科普长图"
            metaText="关扩写「严格按框线排布」，开扩写自动升级为「圆图标插画版式」。"
            metaTags={['100+ 汉字', '版式升级']}
            metaF={b[6]}
            pipCorner="br"
            shots={[
              {at: subAt(6, '圆图标', 0.62), scale: 1.50, fx: 0.50, fy: 0.44, dur: 24, caption: '扩写开启 · 圆图标插画清晰工整'},
            ]}
          />
        )}

        {/* Beat 7: D04 Bookstore KPI Dashboard OFF vs ON Adaptive Landscape 1032×840 + Top Meta + 1.58× BI Zoom */}
        {stageD04AB && (
          <CameraSplitWipe916
            beforeSrc={MEDIA.d04_off.src}
            afterSrc={MEDIA.d04_on.src}
            imgW={MEDIA.d04_on.w}
            imgH={MEDIA.d04_on.h}
            p={abSweepForZoom(b[7], d[7] ?? 290)}
            beforeLabel="扩写关闭 · 单色报表"
            afterLabel="扩写开启 · 绿涨红跌 BI"
            mode="bauhaus"
            metaLabel="A/B 对比 · D04 书店季度经营简报"
            metaText="「24,680 / +12.4% / 37.4%」3 卡 + 20 格表零错数，开扩写补齐绿红 BI。"
            metaTags={['零错数', 'BI 色标']}
            metaF={b[7]}
            pipCorner="br"
            shots={[
              {at: subAt(7, '打开扩写', 0.56), scale: 1.58, fx: 0.50, fy: 0.36, dur: 24, caption: '24,680 / +12.4% · 绿涨红跌色标全准'},
            ]}
          />
        )}

        {/* Beat 8: D02 40-Cell Monitor Spec Sheet Adaptive Landscape 1032×840 + 2.15× Macro Push on cd/m² & DCI-P3 */}
        {stageD02Spec && (
          <CameraZoomStage916
            src={MEDIA.d02_on.src}
            imgW={MEDIA.d02_on.w}
            imgH={MEDIA.d02_on.h}
            mode="bauhaus"
            badge="D02 · 40 格规格全准"
            metaLabel="D02 · 40 格显示器硬件规格表"
            metaText="10×4 规格表放大检视：「450 cd/m²」上标与「98% DCI-P3」色域全准。"
            metaTags={['10×4 表格', '上标全准']}
            metaF={b[8]}
            pipCorner="br"
            shots={[
              {at: subAt(8, '3.2', 0.28), scale: 2.15, fx: 0.54, fy: 0.50, dur: 26, caption: '350/450 cd/m² 平方上标与 98% DCI-P3 全准'},
            ]}
          />
        )}

        {/* Beat 9: Full-Stage Solo Spotlight D06 -> D07 -> D08 (with 1.82× TPOT Formula Zoom!) -> 3-Card Board */}
        {stageDenseTrio && (
          <SoloFocusToCollage916
            items={dense3Items}
            assembleAt={dense3AssembleAt}
            mode="bauhaus"
            collageBanner="全套密集商图 · 直接可用"
          />
        )}

        <CompactHeader916
          index={3}
          title={
            stageDenseTrio
              ? '日程 · 营养背标 · LLM 延迟速查卡'
              : stageD02Spec
                ? '40 格显示器规格表 · 上标全准'
                : stageD04AB
                  ? 'KPI 经营简报 · 扩写关 vs 扩写开'
                  : stageD03AB
                    ? '百字科普长图 · 扩写关 vs 扩写开'
                    : stageD01AB
                      ? '中英菜单 A/B · 平面 → 木桌立牌'
                      : stageD01Loupe
                        ? '中英咖啡菜单 · 12 项逐行细看'
                        : stageDenseIntro
                          ? '百字级密集文字商图 · A/B 实测'
                          : stagePosters3
                            ? '归墟 · 奶油苏打 · 27 号赛车海报'
                            : '大小写陷阱海报 · WAKE uP'
          }
          mode="bauhaus"
        />
      </BauhausStage>
    </TransitionWrap916>
  );
};
