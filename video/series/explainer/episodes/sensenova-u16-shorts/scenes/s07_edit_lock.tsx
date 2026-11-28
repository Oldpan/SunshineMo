// Scene 07 [V6 IMAGE-FIRST · CHINESE INK WASH]: 5 Full-Stage 1032×1152 Pixel-Locked Wipe + Post-Wipe Detail Camera Zooms!
import React from 'react';
import {MEDIA} from './media';
import {
  CameraSplitWipe916,
  clamp01,
  CompactHeader916,
  EASE,
  INK,
  InkBrushReveal916,
  InkWashStage,
  TransitionWrap916,
  useBeats,
  useDurs,
  useScene,
  useSubFrame,
} from './vfx916';

/** Full-frame sweep across first 58% of beat -> locks at 100% AFTER so detail zoom inspects pure edited pixels! */
const inkSweepForZoom = (localF: number, span: number): number => {
  const t = clamp01(localF / Math.max(24, span * 0.58));
  if (t < 0.12) return 0.08;
  return 0.08 + 0.92 * EASE((t - 0.12) / 0.88);
};

export const S07EditLock: React.FC = () => {
  const scene = useScene();
  const b = useBeats();
  const d = useDurs();
  const subAt = useSubFrame();

  const triggers = [1, 2, 3, 4, 5].map((i) => scene.beats[i]?.from ?? i * 160);

  const stageF13 = b[2] < 0;
  const stageF15 = b[2] >= 0 && b[3] < 0;
  const stageF14 = b[3] >= 0 && b[4] < 0;
  const stageF16 = b[4] >= 0 && b[5] < 0;
  const stageInk = b[5] >= 0;

  return (
    <TransitionWrap916 enter="ink" exit="flare" accent={INK.seal}>
      <InkWashStage>
        <InkBrushReveal916 triggers={triggers} />

        {/* Beats 0-1: F13 Telephone -> Silver-Black Film Camera (Full 650×1152 + 1.65× Detail Zoom) */}
        {stageF13 && (
          <CameraSplitWipe916
            beforeSrc={MEDIA.f13_before.src}
            afterSrc={MEDIA.f13_after.src}
            imgW={MEDIA.f13_after.w}
            imgH={MEDIA.f13_after.h}
            p={b[1] >= 0 ? inkSweepForZoom(b[1], d[1] ?? 280) : clamp01(Math.max(0, b[0]) / 80) * 0.14}
            beforeLabel="原图 · 复古电话"
            afterLabel="U1.6 · 银黑胶片机"
            mode="ink"
            metaLabel="墨批指令 · F13 整套物体替换"
            metaText="整套「复古电话听筒卷线底座」换「银黑胶片机」，五官、毛衣与相纸裂边锁死。"
            metaTags={['去听筒底座', '背景锁死']}
            metaF={b[1] >= 0 ? b[1] : b[0]}
            pipCorner="br"
            shots={
              b[1] >= 0
                ? [{at: subAt(1, '五官', 0.56), scale: 1.65, fx: 0.58, fy: 0.40, dur: 26, caption: '胶片机自然融入 · 五官毛衣与相纸裂边锁死'}]
                : []
            }
          />
        )}

        {/* Beat 2: F15 40+ Slate Beads -> Honey Amber + Vermilion Cord (Full 1032×1032 + 1.58× Zoom) */}
        {stageF15 && (
          <CameraSplitWipe916
            beforeSrc={MEDIA.f15_before.src}
            afterSrc={MEDIA.f15_after.src}
            imgW={MEDIA.f15_after.w}
            imgH={MEDIA.f15_after.h}
            p={inkSweepForZoom(b[2], d[2] ?? 220)}
            beforeLabel="原图 · 青灰珠串"
            afterLabel="U1.6 · 蜂蜜琥珀"
            mode="ink"
            metaLabel="墨批指令 · F15 高密度材质替换"
            metaText="保持「S 形串珠排列」，40+ 颗青灰珠改「通透蜂蜜琥珀配朱红绳」。"
            metaTags={['40+ 颗对齐', '温润折射']}
            metaF={b[2]}
            pipCorner="br"
            shots={[
              {at: subAt(2, '颗颗', 0.62), scale: 1.58, fx: 0.50, fy: 0.52, dur: 24, caption: '蜂蜜琥珀透光折射 · 颗颗位置精准'},
            ]}
          />
        )}

        {/* Beat 3: F14 3 White Feathers -> 3 Faceted Ice Crystals (Full 1032×1032 + 1.62× Zoom) */}
        {stageF14 && (
          <CameraSplitWipe916
            beforeSrc={MEDIA.f14_before.src}
            afterSrc={MEDIA.f14_after.src}
            imgW={MEDIA.f14_after.w}
            imgH={MEDIA.f14_after.h}
            p={inkSweepForZoom(b[3], d[3] ?? 215)}
            beforeLabel="原图 · 三片羽毛"
            afterLabel="U1.6 · 棱面冰晶"
            mode="ink"
            metaLabel="墨批指令 · F14 材质置换"
            metaText="三片「白色羽毛」替换为「三块棱面冰晶」，陶碗反光与亚麻布褶皱原样保留。"
            metaTags={['物理折射', '陶碗不变']}
            metaF={b[3]}
            pipCorner="br"
            shots={[
              {at: subAt(3, '反光', 0.56), scale: 1.62, fx: 0.48, fy: 0.42, dur: 24, caption: '棱面冰晶剔透折射 · 碗沿反光原样保留'},
            ]}
          />
        )}

        {/* Beat 4: F16 JWW Adventure Land -> Coral Underwater (Full 650×1152 + 1.48× Zoom) */}
        {stageF16 && (
          <CameraSplitWipe916
            beforeSrc={MEDIA.f16_before.src}
            afterSrc={MEDIA.f16_after.src}
            imgW={MEDIA.f16_after.w}
            imgH={MEDIA.f16_after.h}
            p={inkSweepForZoom(b[4], d[4] ?? 230)}
            beforeLabel="原图 · 森林关卡"
            afterLabel="U1.6 · 珊瑚海底"
            mode="ink"
            metaLabel="墨批指令 · F16 像素换生态"
            metaText="陆地关卡改为「珊瑚海底」，顶上「JWW Adventure」标题、蘑菇与每枚金币全留原位。"
            metaTags={['标题锁死', '金币原位']}
            metaF={b[4]}
            pipCorner="br"
            shots={[
              {at: subAt(4, '金币', 0.62), scale: 1.48, fx: 0.50, fy: 0.48, dur: 24, caption: '标题、蘑菇与每枚金币均在原位'},
            ]}
          />
        )}

        {/* Beat 5: Guilin Lijiang Photo -> Traditional Blue-Green Ink Wash (Adaptive 16:9 1032×740 + Top Ink Meta + Horizontal Scroll Pan!) */}
        {stageInk && (
          <CameraSplitWipe916
            beforeSrc={MEDIA.e17_before.src}
            afterSrc={MEDIA.e17_after.src}
            imgW={MEDIA.e17_after.w}
            imgH={MEDIA.e17_after.h}
            p={inkSweepForZoom(b[5], d[5] ?? 260)}
            beforeLabel="实拍 · 桂林漓江"
            afterLabel="U1.6 · 青绿水墨卷"
            mode="ink"
            metaLabel="风格转绘 · 漓江实拍化水墨"
            metaText="桂林漓江实拍风景直接转成「青绿水墨山水画」，山峰轮廓与竹筏位置都在原处。"
            metaTags={['青绿山水', '结构保留']}
            metaF={b[5]}
            pipCorner="br"
            shots={[
              {at: subAt(5, '山峰', 0.54), scale: 1.52, fx: 0.34, fy: 0.60, dur: 22, caption: '渔翁竹筏与喀斯特山峰轮廓保留'},
              {at: subAt(5, '意境', 0.78), scale: 1.52, fx: 0.62, fy: 0.50, dur: 28, caption: '宣纸青绿水墨笔触横卷展开'},
            ]}
          />
        )}

        <CompactHeader916
          index={4}
          title={
            stageInk
              ? '漓江实拍 → 青绿水墨山水画'
              : stageF16
                ? '像素陆地 → 珊瑚海底关卡'
                : stageF14
                  ? '三片羽毛 → 三块棱面冰晶'
                  : stageF15
                    ? '四十珠串 → 蜂蜜琥珀红绳'
                    : '像素级精修 · 复古电话换胶片机'
          }
          mode="ink"
        />
      </InkWashStage>
    </TransitionWrap916>
  );
};
