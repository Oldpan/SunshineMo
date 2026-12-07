// One scene template for the four project profiles (T3 Code / Orca / Paseo / herdr): the project's mark and name slap
// onto the sheet, its official UI shot is stuck down on the right, five feature cards slap onto the left column as the
// narration reaches each point, and a red 「短板」 sticker closes the scene. Light / dark sheet alternates by scene.
import React from 'react';
import {useBeats} from '@atv/lib/timing';
import {ease, lerp, BRANDS, BrandId, Card, LogoPin, PHONE, Pin, Pow, S, Shot, Stage, Tag, Title, Tx, shakeAt, slap, wiggle} from './common';

export type Item = {beat: number; title: string; sub: string};
export type ProfileCfg = {
  brand: BrandId;
  dark: boolean;
  tagline: string;
  taglineBeat?: number;
  shotBeat: number;
  items: Item[];
  weak: {beat: number; text: string};
  /** 实验 / 新 / 等小印章：贴在第 n 张卡右上角 */
  stamps?: {item: number; beat: number; text: string; bg?: string}[];
  phone?: {beat: number};
  /** 动画界面演示：从 demoBeat 起接管右侧，官方截图缩成角上的小贴纸 */
  demo?: React.FC<{b: number[]}>;
  demoBeat?: number;
  hideAt?: number;
};

const CARD_W = 800;
const CARD_H = 104;
const TOP = 318;
const GAP = 16;

export const Profile: React.FC<{cfg: ProfileCfg}> = ({cfg}) => {
  const b = useBeats();
  const br = BRANDS[cfg.brand];
  const tl = cfg.taglineBeat ?? 1;
  const weakHit = shakeAt(b[cfg.weak.beat], [10], 7);
  const shotW = cfg.brand === 'herdr' ? 880 : 900;
  const shotH = Math.round(shotW * br.ratio);
  const shotY = cfg.brand === 'herdr' ? 400 : 438;
  const rot = cfg.brand === 'orca' || cfg.brand === 'herdr' ? -2 : 2;
  const demoOn = !!cfg.demo && cfg.demoBeat !== undefined && b[cfg.demoBeat] >= 0;
  const dT = demoOn ? ease(b[cfg.demoBeat as number], 0, 16) : 0;
  const phoneH = 520;
  const phoneW = Math.round(phoneH / PHONE.ratio);
  return (
    <Stage dark={cfg.dark} shake={weakHit}>
      {/* mark + name */}
      <LogoPin id={cfg.brand} x={168} y={150} s={172} anim={slap(b[0], 0, -6, 1.7)} />
      <Title x={560} y={152} size={118} anim={slap(b[0], 5, 2)}>
        {br.name}
      </Title>
      <Pin x={470} y={262} anim={slap(b[tl], 0, -2, 1.3)} r={19}>
        <Tag bg={br.color} size={38}>
          {cfg.tagline}
        </Tag>
      </Pin>

      {/* official UI */}
      <Pin x={1380} y={shotY} r={26} anim={demoOn ? {transform: `translate(${lerp(0, 372, dT)}px, ${lerp(0, 96 - shotY, dT)}px) rotate(${rot}deg) scale(${lerp(1, 0.25, dT)})`} : {...slap(b[cfg.shotBeat], 0, rot, 1.35), ...(b[cfg.shotBeat] > 30 ? {transform: `rotate(${rot + wiggle(b[cfg.shotBeat], 0.35, 90)}deg) scale(1)`} : {})}}>
        <Shot src={br.ui} w={shotW} h={shotH} f={b[cfg.shotBeat]} frame={S.ink} />
      </Pin>
      {demoOn && dT > 0.9 && (
        <Pin x={1752} y={196} anim={{transform: 'rotate(3deg)'}} r={17}>
          <Tag bg={S.white} size={22}>官方界面</Tag>
        </Pin>
      )}
      {cfg.demo && cfg.demoBeat !== undefined && (
        <Pin x={1380} y={440} r={26} anim={slap(b[cfg.demoBeat], 6, -1.5, 1.25)}>
          <cfg.demo b={b} />
        </Pin>
      )}
      <Pow x={1380} y={shotY} f={b[cfg.shotBeat] - 4} n={12} r0={Math.round(shotW * 0.52)} r1={Math.round(shotW * 0.52) + 90} color={br.color === S.lemon ? S.ink : br.color} seed={5} />
      {cfg.phone && (
        <Pin x={1760} y={shotY + shotH / 2 - phoneH / 2 + 40} anim={slap(b[cfg.phone.beat], 0, 4, 1.5)} r={30}>
          <img src={PHONE.src} style={{width: phoneW, height: phoneH, display: 'block', borderRadius: 30, border: `6px solid ${S.ink}`, boxSizing: 'border-box'}} />
        </Pin>
      )}

      {/* feature cards */}
      {cfg.items.map((it, i) => {
        const y = TOP + i * (CARD_H + GAP) + CARD_H / 2;
        const rotC = i % 2 === 0 ? -1.2 : 1;
        return (
          <React.Fragment key={it.title}>
            <Pin x={70 + CARD_W / 2} y={y} anim={slap(b[it.beat], 0, rotC, 1.4)} r={28}>
              <Card w={CARD_W} h={CARD_H} r={28}>
                <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 22, background: br.color, borderRight: `5px solid ${S.ink}`}} />
                <div style={{position: 'absolute', left: 50, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                  <Tx size={42}>{it.title}</Tx>
                  <Tx size={27} color={S.greyDk} w={700} style={{marginTop: 2}}>
                    {it.sub}
                  </Tx>
                </div>
              </Card>
            </Pin>
            <Pow x={70 + CARD_W - 40} y={y} f={b[it.beat] - 4} n={8} r0={36} r1={96} color={br.color === S.lemon ? S.ink : br.color} seed={20 + i} />
          </React.Fragment>
        );
      })}
      {(cfg.stamps ?? []).map((st) => (
        <Pin key={st.text} x={70 + CARD_W - 40} y={TOP + st.item * (CARD_H + GAP) + 6} anim={slap(b[st.beat], 0, 8, 2)} r={15}>
          <Tag bg={st.bg ?? S.yellow} size={30}>
            {st.text}
          </Tag>
        </Pin>
      ))}

      {/* the catch */}
      <Pin x={1380} y={cfg.brand === 'herdr' ? 836 : 856} anim={slap(b[cfg.weak.beat], 0, -3, 1.8)} r={20}>
        <Tag bg={S.tomato} color={S.white} size={40} sub="短板 / 限制">
          {cfg.weak.text}
        </Tag>
      </Pin>
      <Pow x={1380} y={cfg.brand === 'herdr' ? 836 : 856} f={b[cfg.weak.beat] - 6} n={12} r0={150} r1={250} color={S.tomato} seed={9} />
    </Stage>
  );
};

