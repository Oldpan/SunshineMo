// Master `prodpage` scenes (Part 2):
// - Scene 8 `observe_all` (4 beats): Full lifecycle observability + locked-down security logs
// - Scene 9 `oce_pilot` (4 beats): OpenClaw Enterprise (OCE) + standard codex preset + 1.0 roadmap
// - Scene 10 `outro` (5 beats): Complete 5-layer defense-in-depth architecture stack
import React from 'react';
import {SceneComponent} from '@atv/lib/Video';
import {prog, useBeats} from '@atv/lib/timing';
import {
  A,
  Abs,
  ACC,
  at,
  BLUE,
  Card,
  cardState,
  Chip,
  CodexAppIcon,
  Drift,
  FONT_MONO,
  FONT_ZH,
  Halo,
  Head,
  LayerNav,
  LoopPacket,
  OPENCLAW,
  OpenClawMascot,
  PP,
  ProdBg,
  rise,
  Src,
  Stamp,
  StepNum,
  Tray,
  useDurs,
  Wire,
} from './common';

// ============================================================================
// Scene 8: `observe_all` (4 beats: b[0]..b[3])
// ============================================================================
export const ObserveAll: SceneComponent = () => {
  const b = useBeats();
  const d = useDurs();

  const stages = [
    {k: '01', zh: '控制面创建配置', en: 'Config Created'},
    {k: '02', zh: '会话路由准入', en: 'Session Admitted'},
    {k: '03', zh: '多轮推理交互', en: 'Agent Turns'},
    {k: '04', zh: '工具执行落地', en: 'Tool Actions'},
  ];

  return (
    <>
      <ProdBg />
      <Drift>
        <Head eyebrow="LAYER 05 · OBSERVE EVERYTHING" f={b[0]} x={96} y={56} size={56}>
          全量可观测性：<A>全链路留痕</A>与敏感日志锁死
        </Head>
        <LayerNav cur={4} f={b[0]} />

        {/* b[0] & b[1]: Top Full Lifecycle Trace Pipeline */}
        <div
          style={{
            position: 'absolute',
            left: 96,
            top: 196,
            width: 1728,
            height: 158,
            borderRadius: 22,
            background: '#FFFFFF',
            border: `2.5px solid ${PP.line}`,
            padding: '20px 30px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            ...rise(b[0], 4),
          }}
        >
          {stages.map((st, idx) => {
            const flagMisaligned = b[1] >= 0 && idx === 2;
            return (
              <React.Fragment key={st.k}>
                <div
                  style={{
                    flex: 1,
                    height: 112,
                    borderRadius: 16,
                    background: flagMisaligned ? '#FFF3EE' : '#F8F6F1',
                    border: `3px solid ${flagMisaligned ? ACC : PP.line}`,
                    padding: '14px 20px',
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                  }}
                >
                  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                    <span style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, color: flagMisaligned ? ACC : PP.sub}}>
                      STAGE {st.k} · {st.en}
                    </span>
                    {flagMisaligned && (
                      <Chip tone="bad" size={20}>
                        跑偏可溯源
                      </Chip>
                    )}
                  </div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 900, color: PP.ink, marginTop: 6}}>{st.zh}</div>
                </div>
                {idx < stages.length - 1 && (
                  <span style={{fontFamily: FONT_MONO, fontSize: 30, fontWeight: 900, color: ACC}}>→</span>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* b[2]: Two Full Log Streams Captured */}
        <Tray
          x={96}
          y={382}
          w={1040}
          h={460}
          f={b[2]}
          title="全量采集两类核心日志"
          sub="Control Plane + All Agent Turns"
          bg="#ECE7DD"
          color={BLUE}
          on={b[2] >= 0 && b[3] < 0}
        >
          <div style={{position: 'absolute', left: 26, right: 26, top: 76, display: 'flex', flexDirection: 'column', gap: 20}}>
            <div
              style={{
                height: 164,
                borderRadius: 18,
                background: '#FFFFFF',
                border: `3px solid ${BLUE}`,
                padding: '20px 26px',
                boxSizing: 'border-box',
                ...rise(b[2], 2),
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <span style={{fontFamily: FONT_ZH, fontSize: 33, fontWeight: 900, color: PP.ink}}>
                  1. 控制面每一次配置变更
                </span>
                <Chip tone="ink" size={22}>
                  Control-plane Config
                </Chip>
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 600, color: PP.sub, marginTop: 12}}>
                完整记录策略修改、权限变更、沙箱白名单调整与谁改了什么
              </div>
            </div>

            <div
              style={{
                height: 164,
                borderRadius: 18,
                background: '#FFFFFF',
                border: `3px solid ${ACC}`,
                padding: '20px 26px',
                boxSizing: 'border-box',
                ...rise(at(b, d, 2, 0.42), 0),
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <span style={{fontFamily: FONT_ZH, fontSize: 33, fontWeight: 900, color: PP.ink}}>
                  2. Agent 每一轮交互记录（All Turns）
                </span>
                <Chip tone="accent" size={22}>
                  含敏感业务信息
                </Chip>
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 600, color: PP.sub, marginTop: 12}}>
                覆盖全部推理上下文、生成代码与工具调用返回结果
              </div>
            </div>
          </div>
        </Tray>

        {/* Placeholder slot before b[2] so canvas stays structured from beat 0 */}
        {b[2] < 0 && (
          <Card x={96} y={382} w={1040} h={460} f={b[1]} state={b[1] >= 0 ? 'lit' : 'wait'} accent={ACC}>
            <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', gap: 18}}>
              <Chip tone="accent" size={24} style={{alignSelf: 'flex-start'}}>
                TRACE & DETECT MISALIGNED ACTIONS
              </Chip>
              <div style={{fontFamily: FONT_ZH, fontSize: 38, fontWeight: 900, color: PP.ink}}>
                为什么常驻 Agent 必须全生命周期留痕？
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 29, fontWeight: 600, color: PP.sub, lineHeight: 1.45}}>
                后台 24/7 自动执行时无人实时盯屏；只有完整保留配置起点到每一步动作，出现跑偏才能回放追查根因。
              </div>
            </div>
          </Card>
        )}

        {/* b[3]: Strict Security Team Vault Lock on Right */}
        <Card
          x={1172}
          y={382}
          w={652}
          h={460}
          f={b[3]}
          state={b[3] >= 0 ? 'lit' : 'wait'}
          accent={PP.good}
        >
          <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%'}}>
            <div>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <Chip tone="bad" size={24}>
                  LOCKED DOWN · 权限严锁
                </Chip>
                <span style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: PP.sub}}>ACCESS CONTROL</span>
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 36, fontWeight: 900, color: PP.ink, marginTop: 18}}>
                敏感交互日志隔离封存
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 600, color: PP.sub, marginTop: 12, lineHeight: 1.4}}>
                因 Turn 记录常含内部敏感数据，常规员工与业务方一律不可见
              </div>
            </div>

            <div style={{display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18}}>
              <div
                style={{
                  borderRadius: 14,
                  background: '#FDECE9',
                  border: `2px solid ${PP.bad}`,
                  padding: '14px 20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 800, color: PP.bad}}>普通员工 / 研发团队</span>
                <span style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: PP.bad}}>✕ DENY</span>
              </div>
              <div
                style={{
                  borderRadius: 14,
                  background: '#E3F6EC',
                  border: `3px solid ${PP.good}`,
                  padding: '16px 20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 900, color: '#17623C'}}>安全团队极少数获批人员</span>
                <span style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: PP.good}}>✓ ALLOW</span>
              </div>
            </div>
          </div>
        </Card>

        {b[3] >= 0 && <Wire pts={[[1136, 612], [1172, 612]]} p={prog(b[3], 14)} color={PP.good} w={6} />}

        <Src f={b[0]}>
          出处：原文 “Observe everything — locked down and only available to a select few individuals in the security team”
        </Src>
      </Drift>
    </>
  );
};

// ============================================================================
// Scene 9: `oce_pilot` (4 beats: b[0]..b[3])
// ============================================================================
export const OcePilot: SceneComponent = () => {
  const b = useBeats();
  const d = useDurs();

  const presetItems = [
    'Dedicated Codex 远程执行器隔离',
    'Codex Linux 沙箱与文件读写收口',
    'GitHub 白名单 + 云元数据地址拉黑',
    '全流程内置 Auto-review 动态审批',
  ];

  return (
    <>
      <ProdBg bg={PP.paleBlue} />
      <Drift>
        <Head eyebrow="OPEN SOURCE · OPENCLAW ENTERPRISE" f={b[0]} x={96} y={56} size={56}>
          把安全经验开源：<A>OpenClaw Enterprise</A>（OCE）
        </Head>

        {/* b[0]: Industry Adoption Barrier Card on Left */}
        <Card x={96} y={204} w={500} h={456} f={b[0]} state={cardState([b[0], b[1]], 0)} accent={ACC}>
          <Chip tone="accent" size={24}>
            ADOPTION GAP
          </Chip>
          <div style={{fontFamily: FONT_ZH, fontSize: 36, fontWeight: 900, color: PP.ink, marginTop: 20, lineHeight: 1.3}}>
            企业落地还在最早期
          </div>
          <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 600, color: PP.sub, marginTop: 18, lineHeight: 1.48}}>
            常驻 Agent 能力很强，但绝大多数团队缺少现成的安全架构与配置最佳实践，不敢直接上生产。
          </div>
        </Card>

        {/* b[1]: Center Hero OCE Card */}
        <Card x={628} y={204} w={560} h={456} f={b[1]} state={cardState([b[1], b[2]], 0)} accent={BLUE}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <Chip tone="ink" size={22}>
              OpenAI DevDay 发布
            </Chip>
            <span style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: BLUE}}>APACHE-2.0</span>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 24}}>
            <OpenClawMascot size={126} id="oc_oce_card" />
            <div>
              <div style={{fontFamily: FONT_ZH, fontSize: 38, fontWeight: 900, color: PP.ink, lineHeight: 1.15}}>
                OpenClaw
                <br />
                Enterprise
              </div>
              <div style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 800, color: OPENCLAW.red, marginTop: 6}}>OCE</div>
            </div>
          </div>
          <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 700, color: PP.ink, marginTop: 24, lineHeight: 1.42}}>
            开源 · 厂商中立（Vendor-neutral）的企业级常驻 Agent 控制面
          </div>
        </Card>

        {/* b[2]: Right Standard Codex Preset Turnkey Card */}
        <Card x={1220} y={204} w={604} h={456} f={b[2]} state={b[2] >= 0 ? 'lit' : 'wait'} accent={PP.good}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <span style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: PP.good}}>standard-codex preset</span>
            <Chip tone="good" size={22}>
              开箱即用
            </Chip>
          </div>
          <div style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 900, color: PP.ink, marginTop: 14}}>
            一键启用内置多层安全防护
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 14, marginTop: 20}}>
            {presetItems.map((txt, idx) => {
              const pf = at(b, d, 2, idx * 0.18);
              return (
                <div
                  key={txt}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    background: '#F2FBF6',
                    border: `2px solid ${PP.good}`,
                    borderRadius: 12,
                    padding: '12px 16px',
                    opacity: prog(pf, 10),
                  }}
                >
                  <span style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: PP.good}}>✓</span>
                  <span style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 700, color: PP.ink}}>{txt}</span>
                </div>
              );
            })}
          </div>
        </Card>

        <Wire pts={[[596, 432], [628, 432]]} p={prog(b[1], 14)} color={BLUE} w={5} />
        <Wire pts={[[1188, 432], [1220, 432]]} p={prog(b[2], 14)} color={PP.good} w={5} />

        {/* b[3]: Bottom Release Roadmap Bar (Pilot -> 1.0 by end of year) */}
        {b[3] >= 0 && (
          <div
            style={{
              position: 'absolute',
              left: 96,
              top: 696,
              width: 1728,
              height: 146,
              borderRadius: 22,
              background: '#FFFFFF',
              border: `3px solid ${BLUE}`,
              padding: '0 40px',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              ...rise(b[3], 0),
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <Chip tone="accent" size={26}>
                当前状态 · Pilot Phase
              </Chip>
              <span style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 900, color: PP.ink}}>正在试点阶段打磨验证</span>
            </div>

            <div style={{flex: 1, margin: '0 44px', height: 8, borderRadius: 4, background: '#DCE7F7', position: 'relative'}}>
              <div
                style={{
                  height: '100%',
                  width: `${prog(at(b, d, 3, 0.2), 22) * 100}%`,
                  borderRadius: 4,
                  background: `linear-gradient(90deg, ${ACC}, ${BLUE})`,
                }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                opacity: prog(at(b, d, 3, 0.35), 12),
              }}
            >
              <Chip tone="good" size={26}>
                目标里程碑 · 2026 年底
              </Chip>
              <span style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: BLUE}}>正式发布 1.0 版本</span>
            </div>
          </div>
        )}

        <Src f={b[0]}>
          出处：原文 “Closing thoughts — OpenClaw Enterprise (OCE) / standard codex preset / 1.0 release by the end of the year”
        </Src>
      </Drift>
    </>
  );
};

// ============================================================================
// Scene 10: `outro` (5 beats)
// ============================================================================
export const Outro: SceneComponent = () => {
  const b = useBeats();
  const d = useDurs();

  const rows = [
    {
      n: '01',
      title: '执行物理隔离',
      en: 'Remote Harness',
      desc: '受信任 OpenClaw Gateway 控制面与不受信任 Agent Harness 分容器 / 分集群',
      f: b[1],
      color: PP.good,
    },
    {
      n: '02',
      title: '硬沙箱四把锁',
      en: 'Codex Sandbox',
      desc: '网络白名单、工作区限写、Linux 进程隔离、凭证代理 + 双层 TOML 锁死',
      f: b[2],
      color: BLUE,
    },
    {
      n: '03',
      title: '模型动态审批',
      en: 'Auto-review',
      desc: '第二个 LLM 充当越界过滤层，对抗人工弹窗疲劳（压低约 200 倍打断）',
      f: at(b, d, 2, 0.45),
      color: ACC,
    },
    {
      n: '04',
      title: '独立身份与开关',
      en: 'Agent Identity',
      desc: 'WAG / XAA 规范 + 绑定独立 ChatGPT 服务账号，异常可一键掐断推理',
      f: b[3],
      color: '#7254F3',
    },
    {
      n: '05',
      title: '全量日志封存',
      en: 'Observability',
      desc: '记录每次配置变更与全部对话轮次，敏感日志仅安全团队极少数人可查',
      f: at(b, d, 3, 0.45),
      color: '#1E8268',
    },
  ];

  return (
    <>
      <ProdBg />
      <Drift>
        <Head eyebrow="DEFENSE-IN-DEPTH SUMMARY" f={b[0]} x={96} y={56} size={56}>
          OpenAI 管住 <A>500+ 常驻小龙虾</A> 的五层防线全景
        </Head>

        {/* Left 5-Layer Stack (x=96, w=1160) */}
        <div style={{position: 'absolute', left: 96, top: 196, width: 1160, display: 'flex', flexDirection: 'column', gap: 14}}>
          {rows.map((r) => {
            const on = r.f >= 0;
            return (
              <div
                key={r.n}
                style={{
                  height: 118,
                  borderRadius: 18,
                  background: on ? '#FFFFFF' : PP.idle,
                  border: `3px solid ${on ? r.color : PP.line}`,
                  boxShadow: on ? `0 8px 22px ${r.color}20` : 'none',
                  padding: '0 26px',
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  opacity: on ? prog(r.f, 12) : 0.62,
                  transform: `translateX(${on ? (1 - prog(r.f, 12)) * -24 : 0}px)`,
                }}
              >
                <StepNum n={r.n} on={on} color={r.color} size={48} />
                <div style={{width: 240, flex: 'none'}}>
                  <div style={{fontFamily: FONT_ZH, fontSize: 31, fontWeight: 900, color: on ? PP.ink : PP.sub}}>{r.title}</div>
                  <div style={{fontFamily: FONT_MONO, fontSize: 19, fontWeight: 800, color: on ? r.color : PP.sub}}>{r.en}</div>
                </div>
                <div style={{flex: 1, fontFamily: FONT_ZH, fontSize: 25, fontWeight: 600, color: on ? PP.ink : 'transparent', lineHeight: 1.35}}>
                  {r.desc}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Synthesis Card (x=1288, w=536) */}
        <div
          style={{
            position: 'absolute',
            left: 1288,
            top: 196,
            width: 536,
            height: 646,
            borderRadius: 26,
            background: b[4] >= 0 ? '#FFF6F2' : '#FFFFFF',
            border: `3.5px solid ${b[4] >= 0 ? ACC : PP.line}`,
            boxShadow: '0 14px 36px rgba(40,30,20,0.08)',
            padding: '30px 32px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            ...rise(b[0], 8),
          }}
        >
          <div>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, marginTop: 8}}>
              <OpenClawMascot size={142} id="oc_outro_hero" />
              <CodexAppIcon size={92} id="codex_outro_hero" />
            </div>
            <div style={{textAlign: 'center', marginTop: 20}}>
              <Chip tone="accent" size={24}>
                500+ AGENTS · 24/7 ACTIVE
              </Chip>
              <div style={{fontFamily: FONT_ZH, fontSize: 36, fontWeight: 900, color: PP.ink, marginTop: 14}}>
                防得住内部跑偏
                <br />
                才敢全天候放手
              </div>
            </div>
          </div>

          {b[4] >= 0 && (
            <div
              style={{
                borderRadius: 18,
                background: '#FFFFFF',
                border: `2.5px solid ${ACC}`,
                padding: '22px 24px',
                ...rise(b[4], 0),
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <span style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: BLUE}}>静态确定性隔离</span>
                <span style={{fontFamily: FONT_MONO, fontSize: 28, fontWeight: 900, color: ACC}}>×</span>
                <span style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: ACC}}>动态模型审查</span>
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 600, color: PP.sub, marginTop: 12, lineHeight: 1.4}}>
                控制面物理拆分 + 硬沙箱锁底线 + Auto-review 扩算力 + 独立身份审计兜底
              </div>
            </div>
          )}
        </div>

        <Src f={b[0]}>
          总结自：OpenAI Developers Blog《Securing persistent agents like OpenClaw at OpenAI》（Kevin S Lin, 2026-11-12）
        </Src>
      </Drift>
    </>
  );
};
