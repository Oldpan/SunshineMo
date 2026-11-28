// Scene 2 `inside_threat` — Comic Pop interlude (~16.5s): why traditional perimeter assumptions break
import React from 'react';
import {SceneComponent} from '@atv/lib/Video';
import {prog, useBeats} from '@atv/lib/timing';
import {
  Abs,
  at,
  Banner,
  Burst,
  CP,
  FONT_MONO,
  FONT_ZH,
  HalftoneBg,
  INK,
  InkPanel,
  InkStamp,
  OpenClawMascot,
  PP,
  Src,
  Sweat,
  useDurs,
} from './common';

export const InsideThreat: SceneComponent = () => {
  const b = useBeats();
  const d = useDurs();

  return (
    <>
      <HalftoneBg bg={CP.cyan} color="rgba(255,255,255,0.42)" />
      {/* Top slanted comic banner */}
      <Banner x={92} y={48} f={b[0]} bg={CP.yellow} size={50} rot={-1.2}>
        传统软件外部设防 vs 常驻 Agent 内部跑偏
      </Banner>

      {/* b[0]: Left Panel — Traditional Software */}
      <InkPanel x={92} y={176} w={804} h={652} f={b[0]} bg="#FFFDF6" rot={-0.6} pad={30}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <span
            style={{
              background: '#2C3243',
              color: '#fff',
              padding: '8px 20px',
              borderRadius: 10,
              fontFamily: FONT_ZH,
              fontSize: 30,
              fontWeight: 900,
            }}
          >
            传统软件 Traditional Software
          </span>
          <span style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 800, color: PP.good}}>DETERMINISTIC</span>
        </div>

        {/* Deterministic static boxes */}
        <div style={{display: 'flex', gap: 20, marginTop: 28}}>
          {[
            {k: 'CONFIG', zh: '确定性配置', desc: '人工写死 · 不会自己篡改'},
            {k: 'STATIC CODE', zh: '确定性代码', desc: '固定逻辑 · 按预设规则执行'},
          ].map((box) => (
            <div
              key={box.k}
              style={{
                flex: 1,
                background: '#EEF5FF',
                border: `${INK}px solid ${CP.ink}`,
                borderRadius: 14,
                padding: '22px 20px',
              }}
            >
              <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: '#2F5DA8'}}>{box.k}</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: CP.ink, marginTop: 8}}>{box.zh}</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 700, color: '#4F586B', marginTop: 10}}>{box.desc}</div>
            </div>
          ))}
        </div>

        {/* b[1]: External attacker blocked at outer firewall wall */}
        {b[1] >= 0 && (
          <div
            style={{
              marginTop: 30,
              background: '#F4F6FA',
              border: `${INK}px solid ${CP.ink}`,
              borderRadius: 16,
              padding: '24px 26px',
              opacity: prog(b[1], 12),
              transform: `translateY(${(1 - prog(b[1], 12)) * 24}px)`,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 18}}>
              <div
                style={{
                  background: '#FFE4E1',
                  border: `4px solid ${CP.red}`,
                  borderRadius: 12,
                  padding: '14px 20px',
                  fontFamily: FONT_ZH,
                  fontSize: 30,
                  fontWeight: 900,
                  color: CP.red,
                }}
              >
                外部攻击者
              </div>
              <div style={{fontFamily: FONT_MONO, fontSize: 36, fontWeight: 900, color: CP.red}}>━━━▶ ✕</div>
              <div
                style={{
                  flex: 1,
                  background: '#DFF6E8',
                  border: `4px solid ${PP.good}`,
                  borderRadius: 12,
                  padding: '14px 20px',
                  textAlign: 'center',
                }}
              >
                <div style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 900, color: '#1A6840'}}>边界防火墙外部拦截</div>
                <div style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 700, color: '#2D6B4B', marginTop: 4}}>威胁默认来自系统外部</div>
              </div>
            </div>
          </div>
        )}
      </InkPanel>

      {/* b[2]: Right Panel — Persistent Agent Inside the Perimeter */}
      {b[2] >= 0 && (
        <InkPanel x={936} y={176} w={892} h={652} f={b[2]} bg={CP.panel} rot={0.6} pad={30}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <span
              style={{
                background: CP.red,
                color: '#fff',
                padding: '8px 22px',
                borderRadius: 10,
                fontFamily: FONT_ZH,
                fontSize: 30,
                fontWeight: 900,
              }}
            >
              常驻 Agent · 已在系统内部
            </span>
          </div>

          <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 26}}>
            <div style={{position: 'relative', flex: 'none'}}>
              <OpenClawMascot size={172} id="oc_comic_inside" />
              {b[3] >= 0 && <Sweat x={135} y={10} f={b[3]} />}
            </div>

            <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 18}}>
              {/* Sub-beat 1: Self-modifying config */}
              <div
                style={{
                  background: '#FFF',
                  border: `${INK}px solid ${CP.ink}`,
                  boxShadow: `6px 6px 0 ${CP.ink}`,
                  borderRadius: 14,
                  padding: '18px 22px',
                  opacity: prog(at(b, d, 2, 0.08), 10),
                  transform: `translateX(${(1 - prog(at(b, d, 2, 0.08), 10)) * 30}px)`,
                }}
              >
                <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: CP.red}}>MUTABLE CONFIG</div>
                <div style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: CP.ink, marginTop: 4}}>自己修改运行配置</div>
              </div>

              {/* Sub-beat 2: Writing arbitrary code */}
              <div
                style={{
                  background: '#FFF',
                  border: `${INK}px solid ${CP.ink}`,
                  boxShadow: `6px 6px 0 ${CP.ink}`,
                  borderRadius: 14,
                  padding: '18px 22px',
                  opacity: prog(at(b, d, 2, 0.44), 10),
                  transform: `translateX(${(1 - prog(at(b, d, 2, 0.44), 10)) * 30}px)`,
                }}
              >
                <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: CP.red}}>ARBITRARY CODE</div>
                <div style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: CP.ink, marginTop: 4}}>现场写出任意代码执行</div>
              </div>
            </div>
          </div>

          {/* b[3]: Bottom warning banner inside right panel */}
          {b[3] >= 0 && (
            <div
              style={{
                marginTop: 32,
                background: '#FFE8E5',
                border: `${INK}px solid ${CP.red}`,
                borderRadius: 16,
                padding: '22px 26px',
                opacity: prog(b[3], 10),
              }}
            >
              <div style={{fontFamily: FONT_ZH, fontSize: 36, fontWeight: 900, color: CP.red}}>
                一旦动作跑偏（Misaligned Actions）
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 800, color: CP.ink, marginTop: 6}}>
                不需要外部黑客破门 —— 破坏直接从系统内部发生！
              </div>
            </div>
          )}
        </InkPanel>
      )}

      {/* b[3]: Starburst + InkStamp slam */}
      {b[3] >= 0 && (
        <>
          <Burst x={1700} y={138} r={148} f={b[3]} color={CP.yellow} size={52}>
            内部
            <br />
            发难!
          </Burst>
          <InkStamp x={1020} y={736} f={at(b, d, 3, 0.25)} size={50} rot={-4}>
            ATTACKS COME FROM INSIDE
          </InkStamp>
        </>
      )}

      <Abs x={96} y={872}>
        <Src f={b[0]} color="#163042" x={0}>
          出处：原文导语 “Persistent agents can change their configuration and write arbitrary code... Attacks come from the inside”
        </Src>
      </Abs>
    </>
  );
};
