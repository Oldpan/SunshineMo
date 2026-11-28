// Publishing covers (16:9 1920×1080 and 3:4 1080×1440) for minimax-h3-spark-review.
// Rendered standalone at frame 0 by covers.mjs (no SceneProvider — never call useScene/useBeats here).
import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {useFonts} from '@atv/lib/Video';
import {FONT_MONO, FONT_NUM, FONT_SERIF, FONT_ZH, PAL, useSerif} from './vfx';
import heroBundCar from './figs/r5cn_medit_18.jpg';
import heroGenshin from './figs/r5cn_t2i_001.jpg';
import failCairn from './figs/r3_edit_22.jpg';

const AspectCard: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  src: string;
  border?: string;
  badge?: string;
  badgeBg?: string;
  badgeFg?: string;
  rot?: number;
}> = ({x, y, w, h, src, border = PAL.gold, badge, badgeBg = PAL.goldHi, badgeFg = '#161412', rot = 0}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      background: '#0E0D0B',
      border: `4px solid ${border}`,
      borderRadius: 14,
      boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
      overflow: 'hidden',
      transform: rot ? `rotate(${rot}deg)` : undefined,
      boxSizing: 'border-box',
    }}
  >
    <Img src={src} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
    {badge && (
      <div
        style={{
          position: 'absolute',
          right: 14,
          top: 14,
          background: badgeBg,
          color: badgeFg,
          fontFamily: FONT_ZH,
          fontWeight: 900,
          fontSize: 24,
          padding: '4px 14px',
          borderRadius: 8,
          border: '3px solid #161412',
          boxShadow: '4px 4px 0 #161412',
        }}
      >
        {badge}
      </div>
    )}
  </div>
);

const WideCover: React.FC = () => (
  <AbsoluteFill style={{background: '#141210', overflow: 'hidden'}}>
    {/* Subtle dot texture & warm gallery/terracotta glow */}
    <AbsoluteFill
      style={{
        backgroundImage: 'radial-gradient(rgba(233,201,135,0.12) 1.6px, transparent 1.8px)',
        backgroundSize: '32px 32px',
      }}
    />
    <AbsoluteFill
      style={{
        background: 'radial-gradient(ellipse 65% 60% at 75% 42%, rgba(226,96,63,0.22) 0%, rgba(20,18,16,0) 70%)',
      }}
    />
    <AbsoluteFill
      style={{
        background: 'radial-gradient(ellipse 55% 50% at 22% 30%, rgba(233,201,135,0.15) 0%, rgba(20,18,16,0) 70%)',
      }}
    />

    {/* Left editorial column */}
    <div style={{position: 'absolute', left: 86, top: 82, width: 900}}>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 14,
          background: 'rgba(233,201,135,0.12)',
          border: `2.5px solid ${PAL.goldHi}`,
          borderRadius: 999,
          padding: '8px 24px',
        }}
      >
        <span style={{fontFamily: FONT_MONO, fontWeight: 800, fontSize: 24, color: PAL.goldHi, letterSpacing: 2}}>
          DGX SPARK · FP8 · VLLM-OMNI
        </span>
      </div>

      <div style={{marginTop: 28, display: 'flex', alignItems: 'baseline', gap: 18}}>
        <span style={{fontFamily: FONT_NUM, fontWeight: 900, fontSize: 156, lineHeight: 0.95, color: PAL.goldHi, textShadow: '0 0 42px rgba(233,201,135,0.38)'}}>
          330
        </span>
        <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 64, color: '#F5F2EA'}}>张通宵实测</span>
        <span
          style={{
            background: PAL.terracotta,
            color: '#fff',
            fontFamily: FONT_ZH,
            fontWeight: 900,
            fontSize: 42,
            padding: '6px 20px',
            borderRadius: 12,
            border: '4px solid #161412',
            boxShadow: '6px 6px 0 #161412',
            transform: 'rotate(-4deg)',
          }}
        >
          0 崩溃
        </span>
      </div>

      <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 82, color: '#F5F2EA', lineHeight: 1.12, marginTop: 22, whiteSpace: 'nowrap'}}>
        MiniMax <span style={{color: PAL.terracotta}}>H3-Image</span>
      </div>
      <div style={{fontFamily: FONT_SERIF, fontWeight: 900, fontSize: 74, color: PAL.goldHi, lineHeight: 1.15, marginTop: 10}}>
        真香画质与大型翻车实录
      </div>

      <div style={{width: 180, height: 8, background: PAL.terracotta, borderRadius: 4, margin: '34px 0 30px'}} />

      <div style={{display: 'flex', flexWrap: 'wrap', gap: 16}}>
        {[
          {k: '2K 均值', v: '~19.5s'},
          {k: '4K 均值', v: '~115s'},
          {k: '中英同种', v: '全对比'},
          {k: '单/多图编辑', v: '含翻车'},
        ].map((item) => (
          <div
            key={item.k}
            style={{
              background: '#1E1B18',
              border: `2px solid rgba(233,201,135,0.45)`,
              borderRadius: 12,
              padding: '10px 20px',
              display: 'flex',
              alignItems: 'baseline',
              gap: 10,
            }}
          >
            <span style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 700, color: 'rgba(245,242,234,0.72)'}}>{item.k}</span>
            <span style={{fontFamily: FONT_NUM, fontSize: 30, fontWeight: 900, color: PAL.goldHi}}>{item.v}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Right showcase collage (aspect-preserving 16:9 + two 1:1 frames) */}
    <AspectCard
      x={1028}
      y={76}
      w={806}
      h={454}
      src={heroBundCar}
      border={PAL.goldHi}
      badge="4K 多图置入 · 真香"
      badgeBg={PAL.goldHi}
      badgeFg="#161412"
    />
    <AspectCard
      x={1028}
      y={562}
      w={388}
      h={388}
      src={heroGenshin}
      border={PAL.gold}
      badge="中文 4K 闪卡"
      badgeBg="#1E9E5B"
      badgeFg="#FFFFFF"
    />
    <AspectCard
      x={1446}
      y={562}
      w={388}
      h={388}
      src={failCairn}
      border={PAL.red}
      badge="钉子户翻车!"
      badgeBg={PAL.red}
      badgeFg="#FFFFFF"
    />

    {/* Bottom terracotta credit strip */}
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 76,
        background: PAL.terracotta,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 86px',
      }}
    >
      <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 30, color: '#FFFFFF'}}>
        完整 Prompt 原文 · 15 对 2K/4K 对照 · 多图翻车现场逐帧拆解
      </span>
      <span style={{fontFamily: FONT_MONO, fontWeight: 800, fontSize: 24, color: '#FFF3EA'}}>
        R3 (150) + R5-CN (180) = 330/330
      </span>
    </div>
  </AbsoluteFill>
);

const TallCover: React.FC = () => (
  <AbsoluteFill style={{background: '#141210', overflow: 'hidden'}}>
    <AbsoluteFill
      style={{
        backgroundImage: 'radial-gradient(rgba(233,201,135,0.12) 1.6px, transparent 1.8px)',
        backgroundSize: '30px 30px',
      }}
    />
    <AbsoluteFill
      style={{
        background: 'radial-gradient(ellipse 75% 45% at 50% 42%, rgba(226,96,63,0.22) 0%, rgba(20,18,16,0) 70%)',
      }}
    />

    <div style={{position: 'absolute', left: 72, top: 68, width: 936}}>
      <div
        style={{
          display: 'inline-block',
          background: 'rgba(233,201,135,0.14)',
          border: `2.5px solid ${PAL.goldHi}`,
          borderRadius: 999,
          padding: '8px 24px',
        }}
      >
        <span style={{fontFamily: FONT_MONO, fontWeight: 800, fontSize: 24, color: PAL.goldHi, letterSpacing: 2}}>
          DGX SPARK · FP8 · 330 张双轮实测
        </span>
      </div>

      <div style={{marginTop: 22, display: 'flex', alignItems: 'center', gap: 18}}>
        <span style={{fontFamily: FONT_NUM, fontWeight: 900, fontSize: 120, lineHeight: 0.95, color: PAL.goldHi}}>330</span>
        <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 56, color: '#F5F2EA'}}>张通宵狂跑</span>
        <span
          style={{
            background: PAL.terracotta,
            color: '#fff',
            fontFamily: FONT_ZH,
            fontWeight: 900,
            fontSize: 38,
            padding: '6px 18px',
            borderRadius: 10,
            border: '4px solid #161412',
            boxShadow: '5px 5px 0 #161412',
            transform: 'rotate(-4deg)',
          }}
        >
          0 崩溃
        </span>
      </div>

      <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 80, color: '#F5F2EA', lineHeight: 1.12, marginTop: 14}}>
        MiniMax <span style={{color: PAL.terracotta}}>H3-Image</span>
      </div>
      <div style={{fontFamily: FONT_SERIF, fontWeight: 900, fontSize: 64, color: PAL.goldHi, lineHeight: 1.15, marginTop: 8}}>
        真香画质与大型翻车实录
      </div>
    </div>

    {/* Main 16:9 showcase frame (936x526 matches 2400x1347 ratio) */}
    <AspectCard
      x={72}
      y={462}
      w={936}
      h={526}
      src={heroBundCar}
      border={PAL.goldHi}
      badge="4K 多图置入 · 外滩紫车"
      badgeBg={PAL.goldHi}
      badgeFg="#161412"
    />

    {/* Bottom two 1:1 contrast cards */}
    <div
      style={{
        position: 'absolute',
        left: 72,
        top: 1018,
        width: 454,
        height: 234,
        background: '#1D1A17',
        border: `3px solid ${PAL.gold}`,
        borderRadius: 14,
        display: 'flex',
        overflow: 'hidden',
      }}
    >
      <div style={{width: 234, height: 234, flex: 'none', background: '#0E0D0B'}}>
        <Img src={heroGenshin} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
      </div>
      <div style={{flex: 1, padding: '18px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 10}}>
        <span style={{background: '#1E9E5B', color: '#fff', fontFamily: FONT_ZH, fontWeight: 900, fontSize: 22, padding: '3px 10px', borderRadius: 6, alignSelf: 'flex-start'}}>
          画质真香
        </span>
        <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 30, color: '#F5F2EA', lineHeight: 1.2}}>
          2K ~19.5s
          <br />
          4K ~115s
        </span>
      </div>
    </div>

    <div
      style={{
        position: 'absolute',
        left: 554,
        top: 1018,
        width: 454,
        height: 234,
        background: '#1D1A17',
        border: `3px solid ${PAL.red}`,
        borderRadius: 14,
        display: 'flex',
        overflow: 'hidden',
      }}
    >
      <div style={{width: 234, height: 234, flex: 'none', background: '#0E0D0B'}}>
        <Img src={failCairn} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
      </div>
      <div style={{flex: 1, padding: '18px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 10}}>
        <span style={{background: PAL.red, color: '#fff', fontFamily: FONT_ZH, fontWeight: 900, fontSize: 22, padding: '3px 10px', borderRadius: 6, alignSelf: 'flex-start'}}>
          大型翻车
        </span>
        <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 30, color: '#F5F2EA', lineHeight: 1.2}}>
          石堆钉子户
          <br />
          橙子进水坑
        </span>
      </div>
    </div>

    {/* Bottom terracotta strip */}
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 152,
        background: PAL.terracotta,
        padding: '24px 72px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 8,
      }}
    >
      <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 38, color: '#FFFFFF'}}>
        2K/4K 变脸 · 中英跨语言漂移 · 编辑硬核实测
      </div>
      <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: '#FFF3EA'}}>
        vLLM-Omni FP8 · R3 (150) + R5-CN (180)
      </div>
    </div>
  </AbsoluteFill>
);

export const Poster: React.FC<{w: number; h: number}> = ({w, h}) => {
  useFonts();
  useSerif();
  return h > w ? <TallCover /> : <WideCover />;
};
