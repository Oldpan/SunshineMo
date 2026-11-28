// Scene 09 [V6 IMAGE-FIRST · KINETIC MULT-REF CINEMA]: Two-Phase MultiRefCinema916 (Refs Dock to Corner -> Masterpiece Claims 1032×1152 Full Stage + Detail Zoom!)
import React from 'react';
import {MEDIA} from './media';
import {
  ChromaticImpact916,
  CompactHeader916,
  KIN,
  KineticStage,
  MultiRefCinema916,
  ShutterFlash916,
  SoloFocusToCollage916,
  TransitionWrap916,
  useBeats,
  useDurs,
  useScene,
  useSubFrame,
} from './vfx916';

export const S09Multiref: React.FC = () => {
  const scene = useScene();
  const b = useBeats();
  const d = useDurs();
  const subAt = useSubFrame();

  const b7f = scene.beats[7]?.from ?? 1450;

  const stageM09 = b[2] < 0;
  const stageM13 = b[2] >= 0 && b[3] < 0;
  const stageM03 = b[3] >= 0 && b[4] < 0;
  const stageCross5 = b[4] >= 0 && b[5] < 0;
  const stageM26 = b[5] >= 0 && b[6] < 0;
  const stageM27 = b[6] >= 0;

  const b4Start = scene.beats[4]?.from ?? 810;
  const b4Dur = d[4] ?? 310;
  const cross5Items = [
    {
      src: MEDIA.m17_out.src,
      w: MEDIA.m17_out.w,
      h: MEDIA.m17_out.h,
      badge: '01 · 教堂弹琴',
      title: '三色教堂 × 弹钢琴',
      sub: '彩窗丁达尔光柱真实落在肩头与琴键',
      soloAt: b4Start,
      slot: {x: 24, y: 184, w: 506, h: 616},
    },
    {
      src: MEDIA.m18_out.src,
      w: MEDIA.m18_out.w,
      h: MEDIA.m18_out.h,
      badge: '02 · 跑车外滩',
      title: '紫跑车 × 外滩夜景',
      sub: '霓虹高光精准贴合金属车身漆面',
      soloAt: subAt(4, '紫跑车', 0.38),
      slot: {x: 24, y: 818, w: 332, h: 432},
    },
    {
      src: MEDIA.m21_out.src,
      w: MEDIA.m21_out.w,
      h: MEDIA.m21_out.h,
      badge: '03 · 全息巨鲸',
      title: '赛博雨夜 × 全息巨鲸',
      sub: '雨幕街道与巨型蓝光投影浑然一体',
      soloAt: subAt(4, '赛博', 0.56),
      slot: {x: 374, y: 818, w: 332, h: 432},
    },
    {
      src: MEDIA.m10_out.src,
      w: MEDIA.m10_out.w,
      h: MEDIA.m10_out.h,
      badge: '04 · 极光栈桥',
      title: '极光夜空 × 栈桥留影',
      sub: '人物肤色受极光真实漫反射映照',
      soloAt: subAt(4, '极光', 0.72) - 8,
      slot: {x: 550, y: 184, w: 506, h: 616},
    },
    {
      src: MEDIA.m29_out.src,
      w: MEDIA.m29_out.w,
      h: MEDIA.m29_out.h,
      badge: '05 · 夜樱双人',
      title: '夜樱大道 × 双人漫步',
      sub: '双人五官服饰与暖灯氛围同步锁死',
      soloAt: subAt(4, '夜樱', 0.82) - 14,
      slot: {x: 724, y: 818, w: 332, h: 432},
    },
  ];
  const cross5Assemble = b4Start + Math.max(240, b4Dur - 32);

  return (
    <TransitionWrap916 enter="zoom" exit="ink" accent={KIN.lime}>
      <KineticStage
        variant="ink"
        topLeft="07 // 9 MULTI-REF FUSIONS"
        topRight="2→4 REFS · FULL STAGE"
        tape="✳ 2-REF SNOW ↗ 3.5× RAIN NIGHT ✳ 5-SHOT CROSSOVER ↗ 4-REF FUSION ✳ "
        chapterIdx={6}
      >
        {/* Beats 0-1: M09 2-Ref Snow Forest (Refs Dock to Corner -> 650×1152 Full Stage -> 1.72× Breath Detail Zoom!) */}
        {stageM09 && (
          <MultiRefCinema916
            refs={[
              {src: MEDIA.ref_027_tokyo.src, tag: '图1 东京女孩'},
              {src: MEDIA.ref_058_snow.src, tag: '图2 北海道雪林'},
            ]}
            outSrc={MEDIA.m09_out.src}
            outW={MEDIA.m09_out.w}
            outH={MEDIA.m09_out.h}
            outBadge="2→1 · 1536×2720"
            caption="五官与大衣保持一致 · 自动补出冬日哈气与雪地脚印"
            f={b[1] >= 0 ? b[1] : b[0] - 12}
            mode="kinetic"
            pipCorner="br"
            shots={
              b[1] >= 0
                ? [{at: subAt(1, '顺带', 0.50) - 8, scale: 1.72, fx: 0.49, fy: 0.50, dur: 22, caption: '五官大衣锁死 · 冬日哈气自然生成'}]
                : []
            }
          />
        )}

        {/* Beat 2: M13 3-Ref Rain Night (Refs Dock -> Full Stage -> 2.35× Pearl Earring -> 2.30× Umbrella Raindrops!) */}
        {stageM13 && (
          <MultiRefCinema916
            refs={[
              {src: MEDIA.ref_105_studio.src, tag: '图1 棚拍五官'},
              {src: MEDIA.ref_108_outfit.src, tag: '图2 针织格裙'},
              {src: MEDIA.ref_102_umbrella.src, tag: '图3 透明雨伞'},
            ]}
            outSrc={MEDIA.m13_out.src}
            outW={MEDIA.m13_out.w}
            outH={MEDIA.m13_out.h}
            outBadge="3→1 · 雨夜街拍"
            caption="棚拍五官 + 格裙穿搭 + 透明雨伞 → 霓虹雨夜实拍"
            f={b[2]}
            mode="kinetic"
            pipCorner="br"
            shots={[
              {at: subAt(2, '珍珠', 0.34), scale: 2.35, fx: 0.50, fy: 0.38, dur: 24, caption: '3.5× 放大 · 珍珠耳钉与五官稳稳在线'},
              {at: subAt(2, '水珠', 0.62), scale: 2.30, fx: 0.42, fy: 0.20, dur: 24, caption: '透明伞面挂满晶莹水珠'},
            ]}
          />
        )}

        {/* Beat 3: M03 3-Ref Hanfu + Yukata (Adaptive 4:3 Landscape -> Refs Dock Above -> 1.62× Duo Detail Zoom!) */}
        {stageM03 && (
          <MultiRefCinema916
            refs={[
              {src: MEDIA.ref_090_hanfu.src, tag: '图1 汉服女孩'},
              {src: MEDIA.ref_103_yukata.src, tag: '图2 浴衣女孩'},
              {src: MEDIA.ref_094_sakura.src, tag: '图3 樱花大道'},
            ]}
            outSrc={MEDIA.m03_out.src}
            outW={MEDIA.m03_out.w}
            outH={MEDIA.m03_out.h}
            outBadge="3→1 · 4736×3552"
            caption="双人挽臂漫步樱花道 · 神态、团扇与金鱼袋完整保留"
            f={b[3]}
            mode="kinetic"
            pipCorner="br"
            shots={[
              {at: subAt(3, '团扇', 0.56), scale: 1.62, fx: 0.51, fy: 0.48, dur: 24, caption: '双人神态、团扇与金鱼袋细节'},
            ]}
          />
        )}

        {/* Beat 4: Full-Stage 5-Shot Multi-Ref Crossovers -> Enlarged 5-Card Bento */}
        {stageCross5 && (
          <SoloFocusToCollage916
            items={cross5Items}
            assembleAt={cross5Assemble}
            mode="kinetic"
            collageBanner="五组跨场景多图融合 · 原比例全览"
          />
        )}

        {/* Beat 5: M26 3-Ref 4K Banff × Rose Window × Souls Concept Art (1032×1032 Full Stage + 1.42× Zoom!) */}
        {stageM26 && (
          <MultiRefCinema916
            refs={[
              {src: MEDIA.ref_071_banff.src, tag: '图1 班夫红舟'},
              {src: MEDIA.ref_021_rose.src, tag: '图2 玫瑰花窗'},
              {src: MEDIA.ref_052_souls.src, tag: '图3 魂系画风'},
            ]}
            outSrc={MEDIA.m26_out.src}
            outW={MEDIA.m26_out.w}
            outH={MEDIA.m26_out.h}
            outBadge="3→1 · 原生 4K"
            caption="红独木舟 × 哥特玫瑰窗 × 魂系暗黑 → 4K 概念原画"
            f={b[5]}
            mode="kinetic"
            pipCorner="br"
            shots={[
              {at: subAt(5, '概念原画', 0.60), scale: 1.42, fx: 0.50, fy: 0.56, dur: 24, caption: '4K 概念原画 · 暗黑纵深与光影张力'},
            ]}
          />
        )}

        {/* Beats 6-7: M27 4-Ref Grand Fusion (860×1152 Full Stage -> 1.65× Duo/Camera Detail -> Pull Back to 1.02× Full Alpine Panorama!) */}
        {stageM27 && (
          <MultiRefCinema916
            refs={[
              {src: MEDIA.ref_011_lib.src, tag: '图1 麻花开衫'},
              {src: MEDIA.ref_089_camgirl.src, tag: '图2 胶片女孩'},
              {src: MEDIA.ref_055_swiss.src, tag: '图3 瑞士雪村'},
              {src: MEDIA.ref_001_genshin.src, tag: '图4 动漫闪卡'},
            ]}
            outSrc={MEDIA.m27_out.src}
            outW={MEDIA.m27_out.w}
            outH={MEDIA.m27_out.h}
            outBadge="4→1 · 四图融合"
            caption="两位实拍女孩 + 瑞士高山村 + 动漫闪卡画风无缝融成一帧"
            f={b[6]}
            mode="kinetic"
            pipCorner="br"
            shots={
              b[7] >= 0
                ? [
                    {at: subAt(7, '麻花开衫', 0.06), scale: 1.65, fx: 0.50, fy: 0.54, dur: 24, caption: '麻花开衫 · 藏青背心 · 手持小胶片机'},
                    {at: subAt(7, '同一帧', 0.68), scale: 1.02, fx: 0.50, fy: 0.50, dur: 24, caption: '雪峰教堂与花瓣 · 四组元素自然同框'},
                  ]
                : []
            }
          />
        )}

        <ChromaticImpact916 triggers={[b7f]} accent={KIN.lime} />
        <ShutterFlash916 triggers={[b7f]} color={KIN.lime} maxAlpha={0.22} />

        <CompactHeader916
          index={6}
          title={
            stageM27
              ? '终极四图融合 · 四组元素同框'
              : stageM26
                ? '3 图 4K · 班夫 × 玫瑰窗 × 魂系'
                : stageCross5
                  ? '五组跨场景多图融合实测'
                  : stageM03
                    ? '3 图双人同框 · 汉服 × 浴衣樱花道'
                    : stageM13
                      ? '3 图雨夜街拍 · 全画幅放大看水珠'
                      : '多图融合 · 2 图雪林自动补哈气'
          }
          mode="kinetic"
        />
      </KineticStage>
    </TransitionWrap916>
  );
};
