// Scene 05 [V6 IMAGE-FIRST · SHINKAI DAY]: Full-Stage 4K Volumetric Camera Zooms + 1032×1152 Montage + Enlarged 548px Dual-Track Carousel!
import React from 'react';
import {MEDIA} from './media';
import {
  CameraZoomStage916,
  CompactHeader916,
  FilmstripCarousel916,
  RapidBeatMontage916,
  SHIN,
  ShinkaiLensStreak916,
  ShinkaiStage,
  SoloFocusToCollage916,
  TransitionWrap916,
  useBeats,
  useDurs,
  useScene,
  useSubFrame,
} from './vfx916';

const ART_MONTAGE_10 = [
  {src: MEDIA.t2i_032_inazuma.src, tag: '4K 夜樱雷电神社', sub: 'ANIME SPLASH · 4096²'},
  {src: MEDIA.t2i_033_blade.src, tag: '蓝焰水墨刀光少年', sub: 'CHARACTER SPLASH ART'},
  {src: MEDIA.t2i_034_icefire.src, tag: '冰火双神断崖对决', sub: 'EPIC BATTLE POSTER'},
  {src: MEDIA.t2i_031_windmill.src, tag: '风车蒲公英奇幻城', sub: 'OPEN WORLD FANTASY'},
  {src: MEDIA.t2i_002_cybercar.src, tag: '赛博雨夜紫霓虹超跑', sub: 'RAYTRACED REFLECTION'},
  {src: MEDIA.t2i_041_sunsetcar.src, tag: '加州椰林落日敞篷车', sub: 'GOLDEN HOUR CINEMA'},
  {src: MEDIA.t2i_046_dragon.src, tag: '重甲巨剑迎战古龙', sub: 'AAA GAME CONCEPT'},
  {src: MEDIA.t2i_047_valkyrie.src, tag: '火海废墟神明腾空', sub: 'EPIC KEY VISUAL'},
  {src: MEDIA.t2i_048_treehouse.src, tag: '奇幻荧光蘑菇树屋', sub: 'STORYBOOK ILLUMINATION'},
  {src: MEDIA.f04_clover.src, tag: '四叶草暖阳治愈绘本', sub: 'WATERCOLOR PICTURE BOOK'},
];

const CAROUSEL_R1 = [
  {...MEDIA.t2i_032_inazuma, tag: '夜樱雷电神社'},
  {...MEDIA.t2i_033_blade, tag: '蓝焰水墨少年'},
  {...MEDIA.t2i_034_icefire, tag: '冰火双神对决'},
  {...MEDIA.t2i_031_windmill, tag: '风车奇幻山城'},
  {...MEDIA.t2i_043_coast, tag: '海岸摩天轮落日'},
  {...MEDIA.t2i_044_wild, tag: '旷野草原古堡'},
];

const CAROUSEL_R2 = [
  {...MEDIA.t2i_002_cybercar, tag: '赛博霓虹跑车'},
  {...MEDIA.t2i_046_dragon, tag: '重甲战巨龙'},
  {...MEDIA.t2i_048_treehouse, tag: '荧光奇幻树屋'},
  {...MEDIA.f04_clover, tag: '四叶草治愈绘本'},
  {...MEDIA.f05_cats, tag: '粉彩四只花猫'},
  {...MEDIA.f07_trumpet, tag: '蓝金爵士海报'},
  {...MEDIA.f06_duck, tag: '锥桶萌鸭插画'},
];

export const S05Native4k: React.FC = () => {
  const scene = useScene();
  const b = useBeats();
  const d = useDurs();
  const subAt = useSubFrame();

  const triggers = [1, 2, 3, 4, 5].map((i) => scene.beats[i]?.from ?? i * 160);

  const stageCathedral = b[2] < 0;
  const stageForest = b[2] >= 0 && b[3] < 0;
  const stageTriple4k = b[3] >= 0 && b[4] < 0;
  const stageMontage = b[4] >= 0 && b[5] < 0;
  const stageCarousel = b[5] >= 0;

  const b3Start = scene.beats[3]?.from ?? 570;
  const triple4kItems = [
    {
      src: MEDIA.t2i_062_aurora.src,
      w: MEDIA.t2i_062_aurora.w,
      h: MEDIA.t2i_062_aurora.h,
      badge: '4K · 极光黑冰',
      title: '原生 4K 极光 · 黑冰镜面倒影',
      sub: '4096 × 4096 冰裂与极光丝带齐飞',
      soloAt: b3Start,
      slot: {x: 536, y: 184, w: 520, h: 556},
    },
    {
      src: MEDIA.t2i_053_iceland.src,
      w: MEDIA.t2i_053_iceland.w,
      h: MEDIA.t2i_053_iceland.h,
      badge: '冰岛蓝冰拱门',
      title: '冰岛蓝冰拱门 · 黑沙通透折射',
      sub: '剔透冰墙与冷暖海岸光线自然交融',
      soloAt: subAt(3, '冰岛', 0.24),
      slot: {x: 24, y: 184, w: 496, h: 1130},
    },
    {
      src: MEDIA.t2i_052_souls.src,
      w: MEDIA.t2i_052_souls.w,
      h: MEDIA.t2i_052_souls.h,
      badge: '4K · 黑暗奇幻',
      title: '原生 4K 断桥骑士 · 哥特玫瑰窗',
      sub: '大场景纵深与暗黑氛围构图',
      soloAt: subAt(3, '黑暗奇幻', 0.40),
      slot: {x: 536, y: 758, w: 520, h: 556},
    },
  ];
  const tripleAssembleAt = subAt(3, '纵深', 0.74);

  const shotFrames = Math.max(8, Math.floor((d[4] ?? 96) / ART_MONTAGE_10.length));

  return (
    <TransitionWrap916 enter="flare" exit="bauhaus" accent={SHIN.gold}>
      <ShinkaiStage mood="day">
        <ShinkaiLensStreak916 triggers={triggers} />

        {/* Beats 0-1: Cathedral Tri-Color Tyndall Beams -> 1.9× Stained Glass -> 2.4× Tilt-Down to Shadow Book Pages */}
        {stageCathedral && (
          <CameraZoomStage916
            src={MEDIA.t2i_022_cathedral.src}
            imgW={MEDIA.t2i_022_cathedral.w}
            imgH={MEDIA.t2i_022_cathedral.h}
            mode="shinkai"
            badge="3072×5472 · 体积光"
            metaLabel="PROMPT · 哥特教堂三色丁达尔"
            metaText="「金、玫瑰、绿三道丁达尔光束」落到石地板上，连暗处翻开的书页字迹都清晰可见。"
            metaTags={['体积光', '暗部解析']}
            metaF={b[1] >= 0 ? b[1] : b[0]}
            pipCorner="tr"
            shots={[
              {at: subAt(1, '丁达尔', 0.30) - 8, scale: 1.90, fx: 0.34, fy: 0.35, dur: 22, caption: '金 · 玫瑰 · 绿三色丁达尔体积光'},
              {at: subAt(1, '暗处', 0.62) - 10, scale: 2.40, fx: 0.35, fy: 0.84, dur: 22, caption: '暗处石砖光斑与清晰书页字迹'},
            ]}
          />
        )}

        {/* Beat 2: Native 4K Forest God Rays -> 2.55× Full-Viewport Bark & Dust Detail */}
        {stageForest && (
          <CameraZoomStage916
            src={MEDIA.t2i_010_forest.src}
            imgW={MEDIA.t2i_010_forest.w}
            imgH={MEDIA.t2i_010_forest.h}
            mode="shinkai"
            badge="NATIVE 4K · 4096²"
            metaLabel="PROMPT · 原生 4K 原始森林"
            metaText="日出「浓密耶稣光」穿透森林，花旗松「树皮金边」与空气悬浮尘埃依然锐利。"
            metaTags={['4096×4096', '3.5× 检片']}
            metaF={b[2]}
            pipCorner="tr"
            shots={[
              {at: subAt(2, '3.5', 0.25), scale: 2.55, fx: 0.62, fy: 0.44, dur: 26, caption: '原生 4K 放大 · 树皮金边与悬浮尘埃'},
            ]}
          />
        )}

        {/* Beat 3: Full-Stage Solo Spotlight Aurora -> Iceland -> 4K Souls -> Enlarged 3-Panel Collage */}
        {stageTriple4k && <SoloFocusToCollage916 items={triple4kItems} assembleAt={tripleAssembleAt} mode="shinkai" />}

        {/* Beat 4: Full-Stage 1032×1152 10-Shot Art Universe Rapid Montage */}
        {stageMontage && <RapidBeatMontage916 items={ART_MONTAGE_10} f={b[4]} framesPerShot={shotFrames} y={184} h={1152} mode="shinkai" />}

        {/* Beat 5: Enlarged 548px Dual-Track Filmstrip Carousel */}
        {stageCarousel && <FilmstripCarousel916 row1={CAROUSEL_R1} row2={CAROUSEL_R2} f={b[5]} y={194} cardH={548} mode="shinkai" />}

        <CompactHeader916
          index={2}
          title={
            stageCarousel
              ? '18 张多元艺术 · 全画风跨度总览'
              : stageMontage
                ? '十组不同题材 · 画风跨度快览'
                : stageTriple4k
                  ? '极光黑冰 · 冰岛蓝冰 × 4K 黑暗奇幻'
                  : stageForest
                    ? '原生 4096² · 原始森林耶稣光'
                    : '把光当主角 · 哥特教堂三色丁达尔'
          }
          mode="shinkai"
        />
      </ShinkaiStage>
    </TransitionWrap916>
  );
};
