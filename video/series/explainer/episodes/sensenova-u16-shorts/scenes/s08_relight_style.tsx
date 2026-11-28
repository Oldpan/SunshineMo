// Scene 08 [V6 IMAGE-FIRST · SHINKAI TWILIGHT]: Full-Stage 1032×1152 Relight & Restyle Wipes + Post-Wipe Detail Zooms (Clocktower / Rembrandt / Snow)!
import React from 'react';
import {MEDIA} from './media';
import {
  CameraSplitWipe916,
  clamp01,
  CompactHeader916,
  EASE,
  SHIN,
  ShinkaiLensStreak916,
  ShinkaiStage,
  ShutterFlash916,
  SoloWipeSequence916,
  TransitionWrap916,
  useBeats,
  useDurs,
  useScene,
  useSubFrame,
} from './vfx916';

const relightSweepForZoom = (f: number, span: number): number => {
  const t = clamp01(f / Math.max(22, span * 0.56));
  if (t < 0.12) return 0.08;
  return 0.08 + 0.92 * EASE((t - 0.12) / 0.88);
};

export const S08RelightStyle: React.FC = () => {
  const scene = useScene();
  const b = useBeats();
  const d = useDurs();
  const subAt = useSubFrame();

  const b3Start = scene.beats[3]?.from ?? 565;
  const b3Dur = d[3] ?? 240;
  const b5Start = scene.beats[5]?.from ?? 956;
  const b5Dur = d[5] ?? 340;

  const hitBs = [1, 2, 3, 4, 5].map((i) => scene.beats[i]?.from ?? i * 180);

  const stageLib = b[2] < 0;
  const stageViolin = b[2] >= 0 && b[3] < 0;
  const stageAnimeSolo = b[3] >= 0 && b[4] < 0;
  const stageFjordSnow = b[4] >= 0 && b[5] < 0;
  const stageWeatherSolo = b[5] >= 0;

  const b3Split2 = subAt(3, '羽毛球', 0.48);
  const b3Assemble = b3Start + Math.max(160, b3Dur - 42);
  const animePairs = [
    {
      beforeSrc: MEDIA.e20_before.src,
      afterSrc: MEDIA.e20_after.src,
      beforeLabel: '原图 · 冰岛蓝冰',
      afterLabel: 'U1.6 · 塞尔达赛璐璐',
      title: '冰岛极地实拍 → 塞尔达赛璐璐画风',
      sub: '蓝冰拱门、黑沙与旅人几何严丝合缝',
      startAt: b3Start,
      span: Math.max(40, b3Split2 - b3Start),
      slot: {x: 24, y: 184, w: 506, h: 1120},
    },
    {
      beforeSrc: MEDIA.e21_before.src,
      afterSrc: MEDIA.e21_after.src,
      beforeLabel: '原图 · 羽毛球抓拍',
      afterLabel: 'U1.6 · 新海诚夕阳动漫',
      title: '夕阳挥拍实拍 → 新海诚夕阳动漫',
      sub: '人物神态、球拍轨迹与晚霞完整保留',
      startAt: b3Split2,
      span: Math.max(40, b3Assemble - b3Split2),
      slot: {x: 550, y: 184, w: 506, h: 1120},
    },
  ];

  const w2At = subAt(5, '漓江', 0.28);
  const w3At = subAt(5, '高原湖', 0.56);
  const w4At = subAt(5, '张家界', 0.72);
  const b5Assemble = Math.max(w4At + 42, b5Start + b5Dur - 36);
  const weatherPairs = [
    {
      beforeSrc: MEDIA.e13_before.src,
      afterSrc: MEDIA.e13_after.src,
      beforeLabel: '原图 · 森林日光',
      afterLabel: 'U1.6 · 满月银光柱',
      title: '原始森林日光 → 满月银色光柱',
      sub: '清冷月色丁达尔穿过林梢与溪流',
      startAt: b5Start,
      span: Math.max(36, w2At - b5Start),
      slot: {x: 24, y: 184, w: 506, h: 616},
    },
    {
      beforeSrc: MEDIA.e02_before.src,
      afterSrc: MEDIA.e02_after.src,
      beforeLabel: '原图 · 漓江晴日',
      afterLabel: 'U1.6 · 火烧云晚霞',
      title: '桂林漓江晴空 → 火烧云晚霞',
      sub: '喀斯特山峰与江面同步染上晚霞',
      startAt: w2At,
      span: Math.max(36, w3At - w2At),
      slot: {x: 24, y: 818, w: 506, h: 496},
    },
    {
      beforeSrc: MEDIA.e22_before.src,
      afterSrc: MEDIA.e22_after.src,
      beforeLabel: '原图 · 岸边经幡',
      afterLabel: '4K · 去经幡加木船',
      title: '4K 高原湖泊 · 去经幡加搁岸木船',
      sub: '干净消除彩旗并自然补出船身倒影',
      startAt: w3At,
      span: Math.max(30, w4At - w3At),
      slot: {x: 550, y: 184, w: 506, h: 616},
    },
    {
      beforeSrc: MEDIA.e15_before.src,
      afterSrc: MEDIA.e15_after.src,
      beforeLabel: '原图 · 张家界晴空',
      afterLabel: 'U1.6 · 暴雨彩虹',
      title: '张家界峰林 → 暴雨云海跨峰彩虹',
      sub: '云雾翻涌与双峰霓虹光感自然写实',
      startAt: w4At,
      span: Math.max(30, b5Assemble - w4At),
      slot: {x: 550, y: 818, w: 506, h: 496},
    },
  ];

  return (
    <TransitionWrap916 enter="flare" exit="zoom" accent={SHIN.gold}>
      <ShinkaiStage mood="twilight">
        {/* Beats 0-1: e14 Library Daylight -> Night Warm Desk Lamp + 1.72× Zoom to Lit Clocktower Outside Window! */}
        {stageLib && (
          <CameraSplitWipe916
            beforeSrc={MEDIA.e14_before.src}
            afterSrc={MEDIA.e14_after.src}
            imgW={MEDIA.e14_after.w}
            imgH={MEDIA.e14_after.h}
            p={b[1] >= 0 ? relightSweepForZoom(b[1], d[1] ?? 230) : 0.08}
            beforeLabel="原图 · 白天窗光"
            afterLabel="U1.6 · 深夜暖台灯"
            mode="shinkai"
            metaLabel="RELIGHT 01/09 · 图书馆昼夜重打光"
            metaText="人物姿态与毛衣不变，改为「深夜暖台灯照明」，窗外同步切入「亮灯钟楼」。"
            metaTags={['暖台灯', '同步夜景']}
            metaF={b[1] >= 0 ? b[1] : b[0]}
            pipCorner="br"
            shots={
              b[1] >= 0
                ? [{at: subAt(1, '窗外', 0.52) - 10, scale: 1.72, fx: 0.34, fy: 0.28, dur: 20, caption: '放大看窗外 · 远处钟楼同步亮起夜灯'}]
                : []
            }
          />
        )}

        {/* Beat 2: e16 4K Violin Rembrandt Lighting + 1.68× Zoom to Face Lighting Triangle & Violin Woodgrain */}
        {stageViolin && (
          <CameraSplitWipe916
            beforeSrc={MEDIA.e16_before.src}
            afterSrc={MEDIA.e16_after.src}
            imgW={MEDIA.e16_after.w}
            imgH={MEDIA.e16_after.h}
            p={relightSweepForZoom(b[2], d[2] ?? 260)}
            beforeLabel="原图 · 逆光冷调"
            afterLabel="4K · 伦勃朗暖光"
            mode="shinkai"
            metaLabel="RELIGHT 02/09 · 4K 提琴伦勃朗光"
            metaText="保留构图与琴弓，重打「左侧伦勃朗暖光」，呈现面部光影三角与木纹质感。"
            metaTags={['4096×4096', '电影静帧']}
            metaF={b[2]}
            pipCorner="br"
            shots={[
              {at: subAt(2, '光影三角', 0.50), scale: 1.68, fx: 0.66, fy: 0.44, dur: 24, caption: '左侧伦勃朗光影三角与琴身木纹'},
            ]}
          />
        )}

        {/* Beat 3: Full-Stage Solo Wipes e20 -> e21 -> Twin Vertical Diptych */}
        {stageAnimeSolo && <SoloWipeSequence916 items={animePairs} assembleAt={b3Assemble} mode="shinkai" />}

        {/* Beat 4: e12 Norway Fjord Summer -> Winter Blizzard + 1.55× Zoom on Snow Village & Reflection */}
        {stageFjordSnow && (
          <CameraSplitWipe916
            beforeSrc={MEDIA.e12_before.src}
            afterSrc={MEDIA.e12_after.src}
            imgW={MEDIA.e12_after.w}
            imgH={MEDIA.e12_after.h}
            p={relightSweepForZoom(b[4], d[4] ?? 224)}
            beforeLabel="原图 · 峡湾夏日"
            afterLabel="U1.6 · 漫天暴雪"
            mode="shinkai"
            metaLabel="RELIGHT 05/09 · 峡湾季节变换"
            metaText="挪威峡湾夏日晴空切进「漫天暴雪」，山体倒影保留，岸边村落覆满真实积雪。"
            metaTags={['夏日→暴雪', '倒影稳锁']}
            metaF={b[4]}
            pipCorner="br"
            shots={[
              {at: subAt(4, '村落', 0.56), scale: 1.55, fx: 0.55, fy: 0.68, dur: 24, caption: '岸边村落与坡面覆满真实积雪'},
            ]}
          />
        )}

        {/* Beat 5: Full-Stage 4 Solo Wipes -> Expanded 2×2 Bento */}
        {stageWeatherSolo && <SoloWipeSequence916 items={weatherPairs} assembleAt={b5Assemble} mode="shinkai" />}

        <ShinkaiLensStreak916 triggers={hitBs} />
        <ShutterFlash916 triggers={hitBs} color="#FFF4D4" maxAlpha={0.20} />

        <CompactHeader916
          index={5}
          title={
            stageWeatherSolo
              ? '昼夜 · 晚霞 · 高原木船与暴雨彩虹'
              : stageFjordSnow
                ? '挪威峡湾 · 夏日晴空切漫天暴雪'
                : stageAnimeSolo
                  ? '实拍转二次元 · 赛璐璐 × 新海诚'
                  : stageViolin
                    ? '4K 提琴手 · 左侧伦勃朗电影暖光'
                    : '九组重打光 · 图书馆日光切深夜台灯'
          }
          mode="shinkai"
        />
      </ShinkaiStage>
    </TransitionWrap916>
  );
};
