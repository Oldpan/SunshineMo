// Scene 7 `agent_identity` (6 beats): Engineering Blueprint — Split agent identity from user identity
import React from 'react';
import {SceneComponent} from '@atv/lib/Video';
import {prog, useBeats} from '@atv/lib/timing';
import {
  Abs,
  at,
  BlueprintBg,
  BpBox,
  COL,
  Drift,
  FONT_MONO,
  FONT_ZH,
  LayerNav,
  LoopPacket,
  OpenClawMascot,
  rise,
  Src,
  useDurs,
  Wire,
} from './common';

export const AgentIdentity: SceneComponent = () => {
  const b = useBeats();
  const d = useDurs();

  return (
    <>
      <BlueprintBg />
      <Drift>
        {/* Blueprint Header */}
        <Abs x={84} y={54} style={rise(b[0], 4)}>
          <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: '#FFC531', letterSpacing: 2.5}}>
            LAYER 04 · SPLIT AGENT IDENTITY FROM USER IDENTITY
          </div>
          <div style={{fontFamily: FONT_ZH, fontSize: 56, fontWeight: 900, color: '#FFFFFF', marginTop: 4}}>
            拆分人类与 Agent 身份：权限、服务账号与断路器
          </div>
        </Abs>
        <LayerNav cur={3} f={b[0]} dark />

        {/* b[0]: Left Split — Human Identity vs Unique Agent Identity */}
        <BpBox x={84} y={204} w={430} h={210} p={prog(b[0], 18)}>
          <div style={{fontFamily: FONT_MONO, fontSize: 21, fontWeight: 800, color: '#9CC8FF'}}>USER IDENTITY</div>
          <div style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: '#FFFFFF', marginTop: 8}}>人类用户身份</div>
          <div style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 600, color: '#CBE2FF', marginTop: 8}}>人工交互发起的操作主体</div>
        </BpBox>

        <BpBox x={84} y={462} w={430} h={246} p={prog(b[0], 20)}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <OpenClawMascot size={96} id="oc_bp_identity" />
            <div style={{textAlign: 'left'}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 21, fontWeight: 800, color: '#FFC531'}}>UNIQUE AGENT ID</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: '#FFFFFF', marginTop: 4}}>独立 Agent 身份</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 23, fontWeight: 600, color: '#CBE2FF', marginTop: 6}}>
                后台自发行动的唯一标识
              </div>
            </div>
          </div>
        </BpBox>

        {/* b[1]: Three Audit & Authz Capabilities */}
        {b[1] >= 0 && (
          <Abs x={84} y={734} w={430} style={{...rise(b[1], 0), display: 'flex', gap: 12}}>
            {['精准审计', '按需授权', '人机区分'].map((tag, i) => (
              <div
                key={tag}
                style={{
                  flex: 1,
                  border: '2px solid #FFC531',
                  background: 'rgba(255,197,49,0.14)',
                  borderRadius: 10,
                  padding: '10px 8px',
                  textAlign: 'center',
                  fontFamily: FONT_ZH,
                  fontSize: 22,
                  fontWeight: 800,
                  color: '#FFE58F',
                  opacity: prog(at(b, d, 1, i * 0.18), 10),
                }}
              >
                {tag}
              </div>
            ))}
          </Abs>
        )}

        {/* b[2]: Center Column — Emerging IETF Specs WAG & XAA */}
        {b[2] >= 0 && (
          <>
            <Wire pts={[[514, 540], [588, 308]]} p={prog(b[2], 14)} color="#FFC531" w={4} />
            <Wire pts={[[514, 600], [588, 578]]} p={prog(at(b, d, 2, 0.35), 14)} color="#7CE3FF" w={4} />

            <BpBox x={588} y={204} w={520} h={210} p={prog(b[2], 16)}>
              <div style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: '#FFC531'}}>IETF WAG 规范</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 31, fontWeight: 900, color: '#FFFFFF', marginTop: 8}}>
                授予 Agent 自身资源访问权
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 600, color: '#CBE2FF', marginTop: 8}}>
                Workload Authz Grant · 独立主体直连资源
              </div>
            </BpBox>

            <BpBox x={588} y={462} w={520} h={246} p={prog(at(b, d, 2, 0.35), 16)}>
              <div style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: '#7CE3FF'}}>IETF XAA 规范</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 31, fontWeight: 900, color: '#FFFFFF', marginTop: 8}}>
                经 OAuth 委托代表人类办事
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 600, color: '#CBE2FF', marginTop: 8}}>
                Identity Assertion Authz Grant · 受控代办
              </div>
            </BpBox>
          </>
        )}

        {/* b[3]: Pairing note — Agent Identity != Service Account, use together */}
        {b[3] >= 0 && (
          <Abs
            x={588}
            y={734}
            w={520}
            style={{
              ...rise(b[3], 0),
              border: `2.5px dashed ${COL.bpLine}`,
              background: 'rgba(10,35,70,0.65)',
              borderRadius: 12,
              padding: '12px 20px',
              textAlign: 'center',
            }}
          >
            <span style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 800, color: '#FFFFFF'}}>
              Agent 身份 ≠ 服务账号：自身身份行动 + 绑定服务账号连外部
            </span>
          </Abs>
        )}

        {/* b[4] & b[5]: Right Column — OpenAI Internal ChatGPT Service Account + Kill Switch */}
        {b[4] >= 0 && (
          <>
            <Wire pts={[[1108, 462], [1184, 462]]} p={prog(b[4], 14)} color="#FFC531" w={5} />
            <LoopPacket pts={[[1108, 462], [1184, 462]]} f={b[4]} period={50} color="#FFC531" r={9} />

            <BpBox x={1184} y={204} w={652} h={340} p={prog(b[4], 18)}>
              <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: '#FFC531'}}>
                OPENAI INTERNAL DEPLOYMENT
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 36, fontWeight: 900, color: '#FFFFFF', marginTop: 8}}>
                绑定独立 ChatGPT 服务账号
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 18, width: '92%'}}>
                <div
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    border: '2px solid rgba(255,255,255,0.38)',
                    borderRadius: 10,
                    padding: '12px 18px',
                    fontFamily: FONT_ZH,
                    fontSize: 26,
                    fontWeight: 700,
                    color: '#FFFFFF',
                  }}
                >
                  ✓ 与人类分开的专属推理凭证（Inference Credential）
                </div>
                {b[5] >= 0 && (
                  <div
                    style={{
                      ...rise(b[5], 0),
                      background: 'rgba(255,255,255,0.1)',
                      border: '2px solid rgba(255,255,255,0.38)',
                      borderRadius: 10,
                      padding: '12px 18px',
                      fontFamily: FONT_ZH,
                      fontSize: 26,
                      fontWeight: 700,
                      color: '#FFFFFF',
                    }}
                  >
                    ✓ 按身份挂载团队自定义插件 + 独立操作审计
                  </div>
                )}
              </div>
            </BpBox>
          </>
        )}

        {/* b[5]: Emergency Inference Kill-Switch Box */}
        {b[5] >= 0 && (
          <BpBox x={1184} y={574} w={652} h={226} p={prog(at(b, d, 5, 0.34), 16)} red>
            <div style={{fontFamily: FONT_MONO, fontSize: 23, fontWeight: 900, color: '#FF9B8A'}}>
              EMERGENCY KILL-SWITCH · TURN OFF INFERENCE
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 36, fontWeight: 900, color: '#FFFFFF', marginTop: 10}}>
              异常时一键掐断单账号推理开关
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 600, color: '#FFD2C9', marginTop: 8}}>
              精准停机止损，不影响人类账号与其他正常运行的 Agent
            </div>
          </BpBox>
        )}

        <Src f={b[0]} color="rgba(220,238,255,0.8)" x={84}>
          出处：原文 “Split agent identity from user identity — WAG, XAA & ChatGPT Service Account”
        </Src>
      </Drift>
    </>
  );
};
