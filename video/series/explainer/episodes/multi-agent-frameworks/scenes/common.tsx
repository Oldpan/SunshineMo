// Episode kit: landscape sticker look + the four projects' own marks (taken from their official repos / sites).
//   T3 Code  assets/prod/t3-black-web-icon-192x192.png     (pingdotgg/t3code)
//   Orca     resources/build/icon.png — the orca (stablyai/orca)
//   Paseo    packages/website/public/logo.svg — white strokes, so it sits on a dark tile (getpaseo/paseo)
//   herdr    assets/logo.png — the ram with a `>_` prompt (herdr README)
// and one official UI shot each (hero images from the READMEs / sites; herdr: og image + the phone inbox).
import React from 'react';
import {Img} from 'remotion';
import {S, Pin} from '../../../shared/stickerh';
import t3Icon from './brand/t3-icon.png';
import orcaIcon from './brand/orca-icon.png';
import paseoLogo from './brand/paseo-logo.svg';
import herdrLogo from './brand/herdr-logo.png';
import t3Ui from './brand/t3-ui.jpg';
import orcaUi from './brand/orca-ui.jpg';
import paseoUi from './brand/paseo-ui.jpg';
import herdrUi from './brand/herdr-ui.jpg';
import herdrPhone from './brand/herdr-phone.png';

export * from '../../../shared/stickerh';

export type BrandId = 't3' | 'orca' | 'paseo' | 'herdr';
export const BRANDS: Record<BrandId, {name: string; color: string; fg: string; ui: string; ratio: number}> = {
  t3: {name: 'T3 Code', color: S.sky, fg: S.ink, ui: t3Ui, ratio: 1367 / 2000},
  orca: {name: 'Orca', color: S.lilac, fg: S.ink, ui: orcaUi, ratio: 1250 / 1998},
  paseo: {name: 'Paseo', color: S.mint, fg: S.ink, ui: paseoUi, ratio: 1233 / 2048},
  herdr: {name: 'herdr', color: S.lemon, fg: S.ink, ui: herdrUi, ratio: 630 / 1200},
};
export const ORDER: BrandId[] = ['t3', 'orca', 'paseo', 'herdr'];
export const PHONE = {src: herdrPhone, ratio: 1311 / 603};

/** The project's mark as a rounded tile (no die-cut: wrap it in <Pin> to stick it down). */
export const Logo: React.FC<{id: BrandId; s?: number}> = ({id, s = 160}) => {
  const r = s * 0.22;
  const base: React.CSSProperties = {width: s, height: s, borderRadius: r, border: `${Math.max(4, s * 0.035)}px solid ${S.ink}`, boxSizing: 'border-box', overflow: 'hidden', display: 'block'};
  if (id === 'paseo')
    return (
      <div style={{...base, background: '#17171C', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Img src={paseoLogo} style={{width: '86%', height: '86%'}} />
      </div>
    );
  const src = id === 't3' ? t3Icon : id === 'orca' ? orcaIcon : herdrLogo;
  return (
    <div style={{...base, background: id === 'orca' ? '#000' : '#fff'}}>
      <Img src={src} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </div>
  );
};

export const LogoPin: React.FC<{id: BrandId; x: number; y: number; s?: number; anim?: React.CSSProperties}> = ({id, x, y, s = 160, anim}) => (
  <Pin x={x} y={y} anim={anim} o={Math.max(5, s * 0.035)} r={s * 0.22}>
    <Logo id={id} s={s} />
  </Pin>
);
