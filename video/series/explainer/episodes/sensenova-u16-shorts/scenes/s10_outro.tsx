// Scene 10 [V3 STYLE E · CHINESE INK WASH FINALE]: Enlarged Roomy Plaques + Strictly 3 Ecosystems (NO 小浣熊!) + Swirl Gallery Finale!
import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame} from 'remotion';
import {MEDIA} from './media';
import {
  CinnabarSeal,
  clamp01,
  EASE,
  FONT_MONO,
  FONT_NUM,
  FONT_SERIF,
  FONT_ZH,
  INK,
  InkBrushReveal916,
  InkWashStage,
  lerp,
  pop,
  prog,
  rise,
  TopChapterHud916,
  TransitionWrap916,
  useBeats,
  useScene,
  useSubMatch,
} from './vfx916';

const WALL = [
  MEDIA.f01_window, MEDIA.t2i_022_cathedral, MEDIA.d01_on, MEDIA.t2i_010_forest,
  MEDIA.f02_bubbles, MEDIA.t2i_062_aurora, MEDIA.d03_on, MEDIA.t2i_052_souls,
  MEDIA.f03_ccd, MEDIA.e17_after, MEDIA.d04_on, MEDIA.t2i_031_windmill,
  MEDIA.f17_guixu, MEDIA.t2i_047_valkyrie, MEDIA.d06_on, MEDIA.m17_out,
  MEDIA.e14_after, MEDIA.f15_after, MEDIA.m13_out, MEDIA.m27_out,
];

// Strictly 3 integrated ecosystems per user instruction (NO 小浣熊!)
const PRODUCTS = [
  {name: '商汤 Seko', role: '短剧创作 · 分镜角色', tag: 'SHORT DRAMA', col: INK.seal},
  {name: '商汤如影', role: '商业营销 · 创意贴片', tag: 'MARKETING', col: INK.ochre},
  {name: 'ComfyUI', role: '原生创作工作流', tag: 'WORKFLOW', col: INK.cyanInk},
];

export const S10Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();
  const subM = useSubMatch();

  const driftY = -(frame * 0.55) % 440;
  const brushTriggers = [0, 1, 2, 3].map((i) => scene.beats[i]?.from ?? i * 160);

  // On final sign-off ("欢迎在评论区聊聊"), gently swirl curated works into an ink scroll contact sheet!
  const byeF = subM(3, '评论区', 0.50);

  return (
    <TransitionWrap916 enter="ink" exit="none" accent={INK.seal}>
      <InkWashStage showMountains={true}>
        {/* Subtle Xuan-Paper Scroll Wall-of-Fame drifting gently behind */}
        <AbsoluteFill style={{opacity: byeF >= 0 ? 0.34 : 0.18, overflow: 'hidden', pointerEvents: 'none'}}>
          <div
            style={{
              position: 'absolute',
              left: 32,
              right: 32,
              top: driftY,
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 12,
            }}
          >
            {[...WALL, ...WALL].map((m, i) => (
              <div key={i} style={{height: 210, overflow: 'hidden', border: `4px solid ${INK.paperHi}`, boxShadow: '0 4px 12px rgba(22,20,18,0.18)', background: '#1A1816'}}>
                <Img src={m.src} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
              </div>
            ))}
          </div>
          <AbsoluteFill
            style={{
              background: 'radial-gradient(ellipse at 50% 44%, rgba(239,230,208,0.62) 0%, rgba(239,230,208,0.95) 82%)',
            }}
          />
        </AbsoluteFill>

        {/* Beat 0+: Enlarged Monumental Title Plaque with Cinnabar Seal */}
        <div style={{position: 'absolute', left: 60, right: 60, top: 244, ...rise(b[0], 0, 16)}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div>
              <div style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: INK.cyanInk, letterSpacing: 2.5}}>
                SENSENOVA U1.6 · 65+ 实测卷终题跋
              </div>
              <div style={{fontFamily: FONT_NUM, fontSize: 82, fontWeight: 900, color: INK.charcoal, lineHeight: 0.98, letterSpacing: -2, marginTop: 8}}>
                SenseNova U1.6
              </div>
              <div style={{fontFamily: FONT_SERIF, fontSize: 42, fontWeight: 900, color: INK.dense, marginTop: 10}}>
                美学进阶 <span style={{color: INK.seal}}>+10.5%</span> · 65+ 原图直出
              </div>
            </div>
            <CinnabarSeal text="美学进阶" f={b[0] - 4} size={96} />
          </div>
          <div style={{height: 3.5, marginTop: 14, background: `linear-gradient(90deg, ${INK.charcoal} 0%, rgba(22,20,18,0.24) 74%, transparent 100%)`}} />
        </div>

        {/* Beat 1+: 3 Integrated Ecosystems (商汤 Seko / 商汤如影 / ComfyUI) — Enlarged Mobile Fonts! */}
        {b[1] >= 0 && (
          <div style={{position: 'absolute', left: 60, right: 60, top: 478}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, ...rise(b[1], 0, 10)}}>
              <span style={{fontFamily: FONT_SERIF, fontSize: 32, fontWeight: 900, color: INK.charcoal, letterSpacing: 2}}>
                全链路生态接入
              </span>
              <span style={{fontFamily: FONT_MONO, fontSize: 23, fontWeight: 900, color: INK.seal, letterSpacing: 1.4}}>
                3 ECOSYSTEMS READY
              </span>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16}}>
              {PRODUCTS.map((p, idx) => (
                <div
                  key={p.name}
                  style={{
                    background: 'rgba(247,241,226,0.96)',
                    border: `2.5px solid rgba(22,20,18,0.34)`,
                    borderTop: `9px solid ${p.col}`,
                    padding: '24px 14px',
                    boxShadow: '0 14px 30px rgba(38,32,24,0.14)',
                    textAlign: 'center',
                    ...pop(b[1], idx * 6),
                  }}
                >
                  <div style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 900, color: p.col, letterSpacing: 1.2}}>{p.tag}</div>
                  <div style={{fontFamily: FONT_SERIF, fontSize: 40, fontWeight: 900, color: INK.charcoal, marginTop: 10}}>{p.name}</div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 800, color: INK.mid, marginTop: 10, lineHeight: 1.3}}>{p.role}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Beat 2+: Open-Source Quantization & 8-Step Acceleration */}
        {b[2] >= 0 && (
          <div
            style={{
              position: 'absolute',
              left: 60,
              right: 60,
              top: 794,
              background: 'rgba(247,241,226,0.97)',
              border: `2.5px solid rgba(22,20,18,0.38)`,
              borderLeft: `10px solid ${INK.cyanInk}`,
              padding: '22px 24px',
              boxShadow: '0 16px 34px rgba(38,32,24,0.14)',
              ...rise(b[2], 0, 16),
            }}
          >
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <span style={{fontFamily: FONT_SERIF, fontSize: 31, fontWeight: 900, color: INK.charcoal}}>开源量化与加速生态</span>
              <span style={{fontFamily: FONT_MONO, fontSize: 21, fontWeight: 900, color: INK.cyanInk}}>OpenSenseNova/U1</span>
            </div>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 16}}>
              {['Native BF16', 'FP8 W8A8', 'INT8 ConvRot', 'GGUF Q4/Q6/Q8', '8 步 V2 LoRA'].map((tg) => (
                <span
                  key={tg}
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 25,
                    fontWeight: 900,
                    padding: '7px 16px',
                    background: INK.paper,
                    border: `2px solid ${INK.charcoal}`,
                    color: INK.charcoal,
                  }}
                >
                  {tg}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Beat 3: Enlarged Ink Sign-Off CTA + Subtle Swirl Accent */}
        {b[3] >= 0 && (
          <div
            style={{
              position: 'absolute',
              left: 60,
              right: 60,
              top: 1054,
              background: INK.charcoal,
              color: INK.paperHi,
              padding: '26px 28px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              boxShadow: '0 22px 48px rgba(22,20,18,0.32)',
              transform: `scale(${lerp(1, 1.02, EASE(prog(byeF, 14)))})`,
              ...pop(b[3], 0),
            }}
          >
            <div>
              <div style={{fontFamily: FONT_SERIF, fontSize: 40, fontWeight: 900, color: INK.paperHi}}>
                最喜欢哪一组？评论区聊聊
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 800, color: '#E2D8C4', marginTop: 10}}>
                欢迎留下你想测的提示词 · 点赞收藏不迷路
              </div>
            </div>
            <CinnabarSeal text="实测精选" f={b[3] - 4} size={92} />
          </div>
        )}

        <InkBrushReveal916 triggers={brushTriggers} />
        <TopChapterHud916 index={7} label="生态落地 · 水墨收官" mode="ink" />
      </InkWashStage>
    </TransitionWrap916>
  );
};
