// Scene 1 `open` — warm coral/peach gradient glass (echoing OpenAI's official cover.png)
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneComponent} from '@atv/lib/Video';
import {prog, useBeats} from '@atv/lib/timing';
import {
  Abs,
  ACC,
  at,
  CodexAppIcon,
  Drift,
  FONT_MONO,
  FONT_NUM,
  FONT_ZH,
  GL,
  GlassBg,
  GlassCard,
  LAYERS,
  OPENCLAW,
  OpenClawMascot,
  PP,
  rise,
  Src,
  useDurs,
} from './common';

export const Open: SceneComponent = () => {
  const b = useBeats();
  const d = useDurs();
  const frame = useCurrentFrame();

  return (
    <>
      <GlassBg stops={['#FFCAB8', '#FFDED2', '#F7C8D8']} />
      <Drift>
        {/* b[0]: Title + Left Hero OpenClaw persistent agent card */}
        <Abs x={96} y={56} style={{...rise(b[0], 4), display: 'flex', alignItems: 'center', gap: 18}}>
          <span style={{fontFamily: FONT_ZH, fontWeight: 900, fontSize: 60, color: GL.ink, letterSpacing: -0.5}}>
            OpenAI 怎么安全管住常驻 OpenClaw
          </span>
        </Abs>

        {/* b[1]: Author & Blog badge on top right */}
        {b[1] >= 0 && (
          <Abs
            x={1180}
            y={58}
            style={{
              ...rise(b[1], 0),
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '10px 22px 10px 12px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.78)',
              border: '2px solid rgba(255,255,255,0.95)',
              boxShadow: '0 10px 28px rgba(140,60,50,0.14)',
            }}
          >
            <CodexAppIcon size={48} id="codex_open_badge" />
            <div>
              <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: GL.ink}}>Kevin S Lin · 2026-11-12</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 20, fontWeight: 700, color: '#7A4A42'}}>OpenAI Developers · Codex 专栏</div>
            </div>
          </Abs>
        )}

        {/* Left Hero Card: OpenClaw persistent agent */}
        <GlassCard x={96} y={162} w={740} h={496} f={b[0]} tint="rgba(255,255,255,0.72)" pad={34}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <span
              style={{
                padding: '7px 18px',
                borderRadius: 999,
                background: OPENCLAW.red,
                color: '#fff',
                fontFamily: FONT_MONO,
                fontSize: 24,
                fontWeight: 800,
              }}
            >
              PERSISTENT AGENT · 24/7
            </span>
            {b[4] >= 0 && (
              <span
                style={{
                  ...rise(b[4], 0),
                  padding: '6px 16px',
                  borderRadius: 999,
                  background: '#E3F7EC',
                  border: `2px solid ${PP.good}`,
                  color: PP.good,
                  fontFamily: FONT_MONO,
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                ● PROACTIVE
              </span>
            )}
          </div>

          <div style={{display: 'flex', alignItems: 'center', gap: 28, marginTop: 28}}>
            <div style={{transform: `translateY(${Math.sin(frame / 18) * 5}px)`, flex: 'none'}}>
              <OpenClawMascot size={196} id="oc_open_hero" />
            </div>
            <div>
              <div style={{fontFamily: FONT_ZH, fontSize: 38, fontWeight: 900, color: GL.ink, lineHeight: 1.15}}>OpenClaw 常驻智能体</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 600, color: '#5D484A', marginTop: 14, lineHeight: 1.4}}>
                发布近一年 · 全天候后台运行
                <br />
                无需人工输入即可主动执行任务
              </div>
            </div>
          </div>

          {/* b[4]: Two concrete internal workloads at OpenAI */}
          <div style={{marginTop: 28, display: 'flex', gap: 16}}>
            {[
              {t: '产品反馈 → 自动提 PR', f: b[4]},
              {t: '新功能 → 连续跑数据实验', f: at(b, d, 4, 0.42)},
            ].map((item, idx) => {
              const on = item.f >= 0;
              return (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    padding: '16px 20px',
                    borderRadius: 18,
                    background: on ? '#FFF5F1' : 'rgba(255,255,255,0.42)',
                    border: `2.5px ${on ? 'solid' : 'dashed'} ${on ? OPENCLAW.red : 'rgba(120,90,90,0.28)'}`,
                    fontFamily: FONT_ZH,
                    fontSize: 25,
                    fontWeight: 800,
                    color: on ? GL.ink : 'rgba(90,70,75,0.45)',
                    opacity: on ? prog(item.f, 12) : b[0] >= 0 ? 0.55 : 0,
                  }}
                >
                  {on ? item.t : idx === 0 ? '典型后台任务 01' : '典型后台任务 02'}
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* b[2]: Top-right Comparison Card (Regular Codex Session vs Persistent Agent) */}
        <GlassCard x={868} y={162} w={956} h={232} f={b[2]} tint="rgba(255,255,255,0.68)" pad={26}>
          <div style={{display: 'flex', gap: 22, height: '100%'}}>
            <div
              style={{
                flex: 1,
                borderRadius: 20,
                background: 'rgba(255,255,255,0.65)',
                border: '2px solid rgba(80,70,100,0.18)',
                padding: '18px 24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: '#6E6882'}}>REGULAR CODEX SESSION</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: GL.ink, marginTop: 6}}>普通 Codex 会话</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 600, color: '#5A556E', marginTop: 8}}>目标固定 · 全程人工盯着掌舵</div>
            </div>

            <div
              style={{
                flex: 1.12,
                borderRadius: 20,
                background: '#FFF2EC',
                border: `3px solid ${OPENCLAW.red}`,
                padding: '18px 24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                opacity: prog(at(b, d, 2, 0.32), 14),
                transform: `scale(${0.95 + 0.05 * prog(at(b, d, 2, 0.32), 14)})`,
              }}
            >
              <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: OPENCLAW.red}}>PERSISTENT AGENT</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: GL.ink, marginTop: 6}}>常驻 Agent（24/7 在线）</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 700, color: '#8C2F22', marginTop: 8}}>权限范围广 · 不用人点主动出手</div>
            </div>
          </div>
        </GlassCard>

        {/* b[3]: Lower-right Deployment Scale Card (500+ persistent agents, hundreds of OpenClaw) */}
        <GlassCard x={868} y={420} w={956} h={238} f={b[3]} tint="rgba(255,255,255,0.74)" pad={28}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', gap: 28}}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}>
              <span style={{fontFamily: FONT_NUM, fontSize: 118, fontWeight: 900, color: OPENCLAW.red, lineHeight: 1, letterSpacing: -3}}>
                {Math.round(500 * prog(b[3], 22))}+
              </span>
              <span style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 900, color: GL.ink}}>个常驻 Agent</span>
            </div>
            <div
              style={{
                flex: 1,
                borderLeft: '3px solid rgba(224,90,71,0.3)',
                paddingLeft: 28,
              }}
            >
              <div style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: GL.ink}}>包含数百只 OpenClaw</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 600, color: '#5D484A', marginTop: 10, lineHeight: 1.38}}>
                OpenAI 内部技术团队与非技术团队全公司铺开
              </div>
            </div>
          </div>
        </GlassCard>

        {/* b[5]: Bottom 5-layer defense overview dock */}
        {b[5] >= 0 && (
          <GlassCard x={96} y={684} w={1728} h={162} f={b[5]} tint="rgba(255,255,255,0.82)" pad={22}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, height: '100%'}}>
              <div style={{padding: '0 14px', flex: 'none'}}>
                <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: OPENCLAW.red}}>DEFENSE IN DEPTH</div>
                <div style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: GL.ink, marginTop: 4}}>五道防线</div>
              </div>
              {LAYERS.map(([zh, en], i) => {
                const lf = at(b, d, 5, i * 0.14);
                const on = lf >= 0;
                return (
                  <div
                    key={zh}
                    style={{
                      flex: 1,
                      height: 108,
                      borderRadius: 18,
                      background: on ? '#FFF4EE' : 'rgba(255,255,255,0.5)',
                      border: `2.5px solid ${on ? ACC : 'rgba(120,90,90,0.2)'}`,
                      padding: '14px 18px',
                      boxSizing: 'border-box',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      opacity: prog(lf, 10),
                      transform: `translateY(${(1 - prog(lf, 10)) * 14}px)`,
                    }}
                  >
                    <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                      <span
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 16,
                          background: ACC,
                          color: '#fff',
                          fontFamily: FONT_MONO,
                          fontSize: 19,
                          fontWeight: 800,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {i + 1}
                      </span>
                      <span style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 900, color: GL.ink}}>{zh}</span>
                    </div>
                    <div style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: '#7A5B58', marginTop: 6, paddingLeft: 42}}>{en}</div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        )}

        <Src f={b[0]} color="#5C4448">
          出处：OpenAI Developers Blog · Kevin S Lin《Securing persistent agents like OpenClaw at OpenAI》（2026-11-12）
        </Src>
      </Drift>
    </>
  );
};
