// Scene 04 [V6 IMAGE-FIRST · PRISM GLASS]: Full-Stage 1032×1152 Portrait Showcase + Cinema Camera Zoom (F01/F02) + Full-Bleed Solo Gallery!
import React from 'react';
import {MEDIA} from './media';
import {
  CameraZoomStage916,
  CompactHeader916,
  HeroFrame916,
  KineticCallout916,
  PRISM,
  PrismStage,
  ShutterFlash916,
  SoloFocusToCollage916,
  TransitionWrap916,
  useBeats,
  useDurs,
  useScene,
  useSubFrame,
  useSubMatch,
} from './vfx916';

export const S04PhotoLight: React.FC = () => {
  const scene = useScene();
  const b = useBeats();
  const d = useDurs();
  const subAt = useSubFrame();
  const subM = useSubMatch();

  const triggers = [1, 2, 3, 4].map((i) => scene.beats[i]?.from ?? i * 180);

  const stageOpen = b[1] < 0;
  const stageF01 = b[1] >= 0 && b[2] < 0;
  const stageF02 = b[2] >= 0 && b[3] < 0;
  const stageF03 = b[3] >= 0 && b[4] < 0;
  const stageSolo5 = b[4] >= 0;

  const b3Start = scene.beats[3]?.from ?? 580;
  const b3Dur = d[3] ?? 220;
  const duoItems = [
    {
      src: MEDIA.f03_ccd.src,
      w: MEDIA.f03_ccd.w,
      h: MEDIA.f03_ccd.h,
      badge: 'F03 · CCD 直闪',
      title: '夜景直打闪光 · 硬高光棉花糖',
      sub: '早期便携 CCD 复古质感自然逼真',
      soloAt: b3Start,
      slot: {x: 24, y: 184, w: 506, h: 1120},
    },
    {
      src: MEDIA.t2i_005_lib.src,
      w: MEDIA.t2i_005_lib.w,
      h: MEDIA.t2i_005_lib.h,
      badge: 'T2I · 图书馆',
      title: '图书馆柔光 · 麻花针织与发丝',
      sub: '毛线纹理与自然发丝根根分明',
      soloAt: subAt(3, '图书馆', 0.52),
      slot: {x: 550, y: 184, w: 506, h: 1120},
    },
  ];
  const duoAssembleAt = b3Start + Math.max(150, b3Dur - 42);

  const b4Start = scene.beats[4]?.from ?? 800;
  const b5Start = scene.beats[5]?.from ?? 1020;
  const solo5Items = [
    {
      src: MEDIA.t2i_006_badminton.src,
      w: MEDIA.t2i_006_badminton.w,
      h: MEDIA.t2i_006_badminton.h,
      badge: '01 · 动态抓拍',
      title: '秋日夕阳 · 羽毛球挥拍',
      sub: '发丝飞扬与运动姿态自然不崩坏',
      soloAt: b4Start,
      slot: {x: 24, y: 184, w: 310, h: 556},
    },
    {
      src: MEDIA.t2i_025_pool.src,
      w: MEDIA.t2i_025_pool.w,
      h: MEDIA.t2i_025_pool.h,
      badge: '02 · 光学焦散',
      title: '泳池水下 · 阳光折射网纹',
      sub: '流体波光与水底光斑符合物理规律',
      soloAt: subAt(4, '泳池', 0.38),
      slot: {x: 350, y: 184, w: 380, h: 556},
    },
    {
      src: MEDIA.t2i_027_tokyo.src,
      w: MEDIA.t2i_027_tokyo.w,
      h: MEDIA.t2i_027_tokyo.h,
      badge: '03 · 冬巷街拍',
      title: '东京冬巷 · 咖啡女孩',
      sub: '街头景深与自然肤色毫无塑料感',
      soloAt: subAt(4, '东京', 0.62),
      slot: {x: 746, y: 184, w: 310, h: 556},
    },
    {
      src: MEDIA.t2i_029_bund.src,
      w: MEDIA.t2i_029_bund.w,
      h: MEDIA.t2i_029_bund.h,
      badge: '04 · 蓝调夜景',
      title: '上海外滩 · 蓝调风衣人像',
      sub: '陆家嘴散景与环境漫反光一体',
      soloAt: subAt(4, '外滩', 0.80),
      slot: {x: 350, y: 758, w: 706, h: 492},
      zoomTo: {fx: 0.48, fy: 0.44, scale: 1.38, delay: 12},
    },
    {
      src: MEDIA.t2i_054_fjord.src,
      w: MEDIA.t2i_054_fjord.w,
      h: MEDIA.t2i_054_fjord.h,
      badge: '05 · 极地航拍',
      title: '挪威峡湾 · 黄昏倒影',
      sub: '大场景纵深与山体雪线干净通透',
      soloAt: b5Start,
      slot: {x: 24, y: 758, w: 310, h: 492},
    },
  ];
  const solo5AssembleAt = subAt(5, '自然光影', 0.56);

  return (
    <TransitionWrap916 enter="iris" exit="flare" accent={PRISM.cyan}>
      <PrismStage>
        <ShutterFlash916 triggers={triggers} color="#FFFFFF" maxAlpha={0.22} />

        {/* Beat 0: Enlarged 4-Shot Portrait Opening Wall (506×564 per card!) */}
        {stageOpen && (
          <>
            <HeroFrame916 x={24} y={184} w={506} h={564} src={MEDIA.f01_window.src} f={b[0]} delay={0} fit="contain" mode="prism" badge="F01" title="自然侧窗肖像" />
            <HeroFrame916 x={550} y={184} w={506} h={564} src={MEDIA.f02_bubbles.src} f={b[0]} delay={5} fit="contain" mode="prism" badge="F02" title="仰拍虹彩皂泡" />
            <HeroFrame916 x={24} y={768} w={506} h={564} src={MEDIA.f03_ccd.src} f={b[0]} delay={10} fit="contain" mode="prism" badge="F03" title="CCD 夜景直闪" />
            <HeroFrame916 x={550} y={768} w={506} h={564} src={MEDIA.t2i_006_badminton.src} f={b[0]} delay={15} fit="contain" mode="prism" badge="T2I" title="夕阳腾空挥拍" />
            <KineticCallout916 text="美学 +10.5%" sub="ZERO AI GLOSS" f={subM(0, '10.5', 0.55)} hold={40} y={690} mode="prism" size={84} />
          </>
        )}

        {/* Beat 1: F01 Window Sidelight -> Full-Viewport 2.3× Camera Push on Stubble/Pores -> Glide to Cotton Ribbing */}
        {stageF01 && (
          <CameraZoomStage916
            src={MEDIA.f01_window.src}
            imgW={MEDIA.f01_window.w}
            imgH={MEDIA.f01_window.h}
            mode="prism"
            badge="F01 · 1536×2720 原图"
            metaLabel="PROMPT · 窗边侧光肖像"
            metaText="「杂志内页自然侧窗光」白棉背心，保留柔和阴影与真实皮肤肌理。"
            metaTags={['自然侧光', '微距检片']}
            metaF={b[1]}
            pipCorner="tr"
            shots={[
              {at: subAt(1, '3.2', 0.36), scale: 2.30, fx: 0.50, fy: 0.34, dur: 26, caption: '3.2× 微距 · 真实毛孔与胡茬肌理'},
              {at: subAt(1, '罗纹', 0.66), scale: 2.15, fx: 0.45, fy: 0.65, dur: 24, caption: '白棉背心罗纹 · 零塑料 AI 味'},
            ]}
          />
        )}

        {/* Beat 2: F02 Low-Angle Bubbles -> Full-Viewport 2.1× Iridescence Camera Push */}
        {stageF02 && (
          <CameraZoomStage916
            src={MEDIA.f02_bubbles.src}
            imgW={MEDIA.f02_bubbles.w}
            imgH={MEDIA.f02_bubbles.h}
            mode="prism"
            badge="F02 · 低仰拍光学"
            metaLabel="PROMPT · 极低仰拍皂泡"
            metaText="蓝天下「七八枚透明皂泡」前后自然虚化，边缘呈现细薄虹彩色散。"
            metaTags={['薄膜干涉', '自然虚化']}
            metaF={b[2]}
            pipCorner="br"
            shots={[
              {at: subAt(2, '放大', 0.44), scale: 2.10, fx: 0.64, fy: 0.34, dur: 26, caption: '全画幅放大 · 皂泡薄膜虹彩色散'},
            ]}
          />
        )}

        {/* Beat 3: Full-Stage Solo Spotlight F03 CCD -> Library Knit -> Twin Vertical Diptych */}
        {stageF03 && <SoloFocusToCollage916 items={duoItems} assembleAt={duoAssembleAt} mode="prism" />}

        {/* Beats 4-5: Full-Stage 5-Photo Solo Spotlight -> Expanded Wall Collage */}
        {stageSolo5 && (
          <SoloFocusToCollage916
            items={solo5Items}
            assembleAt={solo5AssembleAt}
            mode="prism"
            collageBanner="五组写实光影 · 原比例全览"
          />
        )}

        <CompactHeader916
          index={1}
          title={
            stageSolo5
              ? '五连写实实景 · 自然光影全览'
              : stageF03
                ? 'CCD 夜景直闪 × 图书馆针织'
                : stageF02
                  ? '极低仰拍 · 透明皂泡虹彩色散'
                  : stageF01
                    ? '自然侧窗人像 · 真实皮肤纹理'
                    : '写实摄影人像 · 美学 +10.5% 实测'
          }
          mode="prism"
        />
      </PrismStage>
    </TransitionWrap916>
  );
};
