// Publishing covers (16:9 1920x1080 and 3:4 1080x1440), rendered by renderer/covers.mjs at frame 0.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFonts} from '@atv/lib/Video';
import {ACC, CodexAppIcon, FONT_MONO, FONT_ZH, LAYERS, OpenClawMascot, PP, ProdBg} from './common';

const BIG: React.CSSProperties = {fontFamily: FONT_ZH, fontWeight: 900, letterSpacing: -3, lineHeight: 1.08};

const LayerChip: React.FC<{i: number; size: number}> = ({i, size}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: size * 0.36,
      padding: `${size * 0.26}px ${size * 0.64}px ${size * 0.26}px ${size * 0.28}px`,
      borderRadius: 999,
      background: PP.card,
      border: `3px solid ${PP.ink}`,
      boxShadow: '0 6px 0 rgba(27,27,27,0.12)',
      whiteSpace: 'nowrap',
    }}
  >
    <span
      style={{
        width: size * 1.28,
        height: size * 1.28,
        borderRadius: size,
        background: ACC,
        color: '#fff',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT_MONO,
        fontWeight: 800,
        fontSize: size * 0.7,
      }}
    >
      {i + 1}
    </span>
    <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: size, color: PP.ink}}>{LAYERS[i][0]}</span>
  </div>
);

const Wide: React.FC = () => (
  <AbsoluteFill>
    <ProdBg />
    <div style={{position: 'absolute', left: 1510, top: 0, width: 410, height: 1080, background: ACC}} />
    <div style={{position: 'absolute', left: 1595, top: 150}}>
      <OpenClawMascot size={240} id="oc_poster_wide" />
    </div>
    <div style={{position: 'absolute', left: 1665, top: 430}}>
      <CodexAppIcon size={100} id="codex_poster_wide" />
    </div>
    <div style={{position: 'absolute', left: 1554, top: 710, width: 330, color: '#fff'}}>
      <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 42, lineHeight: 1.15}}>Kevin S Lin</div>
      <div style={{width: 70, height: 5, background: '#fff', margin: '22px 0'}} />
      <div style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 34, lineHeight: 1.35}}>OpenAI 开发者博客</div>
      <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, marginTop: 10, opacity: 0.92}}>2026-11-12</div>
    </div>

    <div style={{position: 'absolute', left: 104, top: 116}}>
      <div style={{fontFamily: FONT_MONO, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: ACC}}>
        SECURING PERSISTENT AGENTS AT OPENAI
      </div>
      <div style={{...BIG, fontSize: 146, color: PP.ink, marginTop: 22}}>管住 500+ 只</div>
      <div style={{...BIG, fontSize: 146, color: ACC}}>常驻小龙虾</div>
      <div style={{width: 160, height: 10, background: PP.ink, margin: '38px 0 32px'}} />
      <div style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 54, color: PP.ink}}>OpenAI 内部 OpenClaw 五层安全防线拆解</div>
    </div>

    <div style={{position: 'absolute', left: 104, top: 836, width: 1380, display: 'flex', flexWrap: 'nowrap', gap: 16}}>
      {LAYERS.map((_, i) => (
        <LayerChip key={i} i={i} size={38} />
      ))}
    </div>
  </AbsoluteFill>
);

const Tall: React.FC = () => (
  <AbsoluteFill>
    <ProdBg />
    <div style={{position: 'absolute', left: 78, top: 104}}>
      <div style={{fontFamily: FONT_MONO, fontWeight: 800, fontSize: 26, letterSpacing: 3.5, color: ACC}}>
        SECURING PERSISTENT AGENTS
      </div>
      <div style={{...BIG, fontSize: 126, color: PP.ink, marginTop: 24}}>管住 500+</div>
      <div style={{...BIG, fontSize: 142, color: ACC}}>常驻小龙虾</div>
      <div style={{width: 140, height: 10, background: PP.ink, margin: '36px 0 28px'}} />
      <div style={{fontFamily: FONT_ZH, fontWeight: 800, fontSize: 50, color: PP.ink, lineHeight: 1.3}}>
        OpenAI 内部 OpenClaw
        <br />
        五层安全防线拆解
      </div>
    </div>
    <div style={{position: 'absolute', right: 72, top: 130}}>
      <OpenClawMascot size={210} id="oc_poster_tall" />
    </div>
    <div style={{position: 'absolute', left: 78, top: 830, width: 920, display: 'flex', flexWrap: 'wrap', gap: 20}}>
      {LAYERS.map((_, i) => (
        <LayerChip key={i} i={i} size={38} />
      ))}
    </div>
    <div style={{position: 'absolute', left: 0, top: 1200, width: 1080, height: 240, background: ACC}} />
    <div style={{position: 'absolute', left: 78, top: 1260, color: '#fff'}}>
      <div style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 42, lineHeight: 1.2}}>Kevin S Lin · OpenAI 开发者博客</div>
      <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 27, marginTop: 10, opacity: 0.92}}>
        Securing persistent agents like OpenClaw · 2026-11-12
      </div>
    </div>
  </AbsoluteFill>
);

export const Poster: React.FC<{w: number; h: number}> = ({w, h}) => {
  useFonts();
  return h > w ? <Tall /> : <Wide />;
};
