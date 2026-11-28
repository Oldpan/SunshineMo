// V2 Signature Cover Poster (9:16, 3:4, 6:7) for sensenova-u16-shorts:
// Kinetic Acid-Lime × Pitch-Black Editorial Stamp + 4 Real Zero-Flaw SenseNova U1.6 Masterpieces (incl. Dense-Text Infographic!)
import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {FONT_MONO, FONT_NUM, FONT_ZH} from '@atv/lib/theme';
import {MEDIA} from './media';
import {FONT_COND, KIN} from './vfx916';

export const poster: React.FC<{w: number; h: number}> = ({w, h}) => {
  const is67 = h / w < 1.25;
  const is34 = !is67 && h / w < 1.5;
  const padX = Math.round(w * 0.052);
  const padY = Math.round(h * (is67 ? 0.045 : is34 ? 0.052 : 0.064));

  const titleSize = is67 ? 98 : is34 ? 108 : 118;
  const subSize = is67 ? 45 : is34 ? 48 : 54;
  const badgeSize = is67 ? 26 : 28;

  return (
    <AbsoluteFill style={{background: KIN.ink, overflow: 'hidden', fontFamily: FONT_ZH}}>
      {/* Technical Kinetic grid */}
      <svg style={{position: 'absolute', inset: 0}} width={w} height={h}>
        <defs>
          <pattern id="coverKGrid" width={48} height={48} patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(241,238,230,0.08)" strokeWidth={1} />
          </pattern>
        </defs>
        <rect width={w} height={h} fill="url(#coverKGrid)" />
      </svg>

      {/* Acid Lime bold top accent bar */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: is67 ? 16 : 20, background: KIN.lime}} />

      <div
        style={{
          position: 'absolute',
          left: padX,
          right: padX,
          top: padY,
          bottom: padY,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: is67 ? 16 : 22,
        }}
      >
        {/* Top Brand + Metric Strip */}
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{background: KIN.lime, color: KIN.ink, fontFamily: FONT_MONO, fontSize: badgeSize, fontWeight: 900, padding: '8px 18px', letterSpacing: 2}}>
            SENSETIME // U1.6
          </div>
          <div style={{display: 'flex', gap: 10}}>
            <div style={{background: KIN.blue, color: KIN.cream, fontFamily: FONT_MONO, fontSize: badgeSize - 2, fontWeight: 900, padding: '8px 14px'}}>
              美学 +10.5%
            </div>
            <div style={{background: KIN.red, color: KIN.cream, fontFamily: FONT_MONO, fontSize: badgeSize - 2, fontWeight: 900, padding: '8px 14px'}}>
              原生 4K
            </div>
          </div>
        </div>

        {/* Hero Headline Block */}
        <div>
          <div
            style={{
              fontFamily: FONT_COND,
              fontSize: titleSize,
              fontWeight: 900,
              color: KIN.cream,
              lineHeight: 0.92,
              letterSpacing: -1,
            }}
          >
            SenseNova <span style={{color: KIN.lime}}>U1.6</span>
            <span style={{color: KIN.red}}>.</span>
          </div>
          <div
            style={{
              marginTop: is67 ? 10 : 14,
              background: KIN.lime,
              color: KIN.ink,
              display: 'inline-block',
              padding: '8px 20px',
              fontSize: subSize,
              fontWeight: 900,
              lineHeight: 1.12,
            }}
          >
            美学暴涨 10.5%！65+ 原图实测
          </div>
        </div>

        {/* 4-Card High-Contrast Real SenseNova U1.6 Masterpiece Grid */}
        <div style={{flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: is67 ? 14 : 18, minHeight: 0}}>
          {[
            {src: MEDIA.f01_window.src, tag: '电影质感人像', pos: '50% 22%', border: KIN.lime},
            {src: MEDIA.d01_on.src, tag: '百字密集商图', pos: '50% 8%', border: KIN.cream},
            {src: MEDIA.t2i_010_forest.src, tag: '原生 4K 丁达尔', pos: '50% 50%', border: KIN.cream},
            {src: MEDIA.m27_out.src, tag: '终极 4 图融合', pos: '50% 20%', border: KIN.lime},
          ].map((item) => (
            <div
              key={item.tag}
              style={{
                position: 'relative',
                border: `4.5px solid ${item.border}`,
                overflow: 'hidden',
                background: '#000',
              }}
            >
              <Img src={item.src} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: item.pos}} />
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  bottom: 0,
                  background: 'rgba(14,15,14,0.92)',
                  color: item.border === KIN.lime ? KIN.lime : KIN.cream,
                  padding: '6px 15px',
                  fontSize: is67 ? 26 : 29,
                  fontWeight: 900,
                }}
              >
                {item.tag}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Architectural Colophon */}
        <div
          style={{
            background: KIN.blue,
            color: KIN.cream,
            borderLeft: `9px solid ${KIN.lime}`,
            padding: is67 ? '12px 18px' : '15px 22px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{fontSize: is67 ? 28 : 31, fontWeight: 900}}>百字密集 A/B × 3.5× 微距检片</span>
          <span style={{fontFamily: FONT_NUM, fontSize: is67 ? 28 : 31, fontWeight: 900, color: KIN.lime}}>4K RAW ↗</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
