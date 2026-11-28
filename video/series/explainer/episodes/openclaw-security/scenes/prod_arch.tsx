// Master `prodpage` scenes (Part 1):
// - Scene 3 `gateway_split`: Separate trusted Gateway control plane & untrusted Harness execution
// - Scene 4 `sandbox_four`: Four hard Codex Linux sandbox locks + cached search
// - Scene 6 `auto_review`: Model-based Auto-review safeguard & nested escalation boundaries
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
  FONT_NUM,
  FONT_ZH,
  Halo,
  Head,
  LayerNav,
  LoopPacket,
  NodeBox,
  OpenClawMascot,
  PP,
  ProdBg,
  rise,
  Src,
  Stamp,
  StepNum,
  Struck,
  Tray,
  useDurs,
  Wire,
} from './common';

// ============================================================================
// Scene 3: `gateway_split` (6 beats)
// ============================================================================
export const GatewaySplit: SceneComponent = () => {
  const b = useBeats();
  const d = useDurs();

  return (
    <>
      <ProdBg />
      <Drift>
        <Head eyebrow="LAYER 01 · SEPARATE EXECUTION" f={b[0]} x={96} y={56} size={56}>
          拆开<A>受信任控制面</A>与不受信任执行面
        </Head>
        <LayerNav cur={0} f={b[0]} />

        {/* Central isolation fault-line */}
        <Wire pts={[[960, 196], [960, 845]]} p={prog(b[0], 18)} color={ACC} w={4} dashed />
        <Abs
          x={846}
          y={166}
          w={228}
          style={{
            ...rise(b[0], 8),
            zIndex: 6,
            textAlign: 'center',
            background: PP.ink,
            color: '#fff',
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 800,
            padding: '6px 14px',
            borderRadius: 999,
          }}
        >
          TRUST BOUNDARY
        </Abs>

        {/* Left: Trusted Deterministic Control Plane */}
        <Tray
          x={96}
          y={204}
          w={756}
          h={636}
          f={b[0]}
          title="受信任侧 · 确定性逻辑"
          sub="Trusted Static Code"
          bg="#E7F3EC"
          color={PP.good}
          on={b[1] >= 0 && b[2] < 0}
        >
          {/* b[1]: Static deterministic components */}
          <div style={{position: 'absolute', left: 26, right: 26, top: 74, display: 'flex', gap: 16}}>
            {[
              {zh: '网络策略', en: 'Networking'},
              {zh: '身份鉴权', en: 'Identity'},
              {zh: '沙箱管控', en: 'Sandboxing'},
            ].map((item, idx) => {
              const f1 = at(b, d, 1, idx * 0.18);
              return (
                <div
                  key={item.en}
                  style={{
                    flex: 1,
                    background: f1 >= 0 ? '#FFFFFF' : 'rgba(255,255,255,0.45)',
                    border: `2.5px ${f1 >= 0 ? 'solid' : 'dashed'} ${f1 >= 0 ? PP.good : '#9BBAA8'}`,
                    borderRadius: 16,
                    padding: '16px 16px',
                    opacity: b[1] >= 0 ? prog(f1, 12) : 0.45,
                  }}
                >
                  <div style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, color: PP.good}}>{item.en}</div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 900, color: PP.ink, marginTop: 4}}>{item.zh}</div>
                </div>
              );
            })}
          </div>

          {/* b[4]: OpenClaw Gateway in Dedicated Container / Cluster A */}
          {b[4] >= 0 && (
            <div
              style={{
                position: 'absolute',
                left: 26,
                right: 26,
                top: 214,
                height: 206,
                borderRadius: 20,
                background: '#FFFFFF',
                border: `3px solid ${PP.good}`,
                boxShadow: '0 10px 26px rgba(30,120,70,0.12)',
                padding: '20px 26px',
                boxSizing: 'border-box',
                ...rise(b[4], 0),
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <Chip tone="good" size={24}>
                  独立容器 · OpenAI 独立集群 A
                </Chip>
                <span style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: PP.good}}>CONTROL PLANE</span>
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 38, fontWeight: 900, color: PP.ink, marginTop: 14}}>OpenClaw Gateway</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 600, color: PP.sub, marginTop: 8}}>
                负责配置 Agent · 会话路由准入 · 工具权限策略审批
              </div>
            </div>
          )}

          {/* b[5]: Isolated Gateway Storage */}
          {b[5] >= 0 && (
            <div
              style={{
                position: 'absolute',
                left: 26,
                right: 26,
                top: 444,
                height: 166,
                borderRadius: 18,
                background: '#F4FBF7',
                border: `2.5px solid ${PP.good}`,
                padding: '18px 26px',
                boxSizing: 'border-box',
                ...rise(b[5], 0),
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <span style={{fontFamily: FONT_ZH, fontSize: 31, fontWeight: 900, color: '#1A6842'}}>Gateway 独立存储（Gateway Storage）</span>
                <Chip tone="good" size={22}>
                  物理隔离
                </Chip>
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 600, color: PP.ink, marginTop: 10}}>
                会话记录数据库 · 通道密钥凭证 · 不挂载进执行侧
              </div>
            </div>
          )}
        </Tray>

        {/* Right: Untrusted Dynamic LLM Execution */}
        <Tray
          x={1068}
          y={204}
          w={756}
          h={636}
          f={b[0]}
          title="不受信任侧 · LLM 动态执行"
          sub="Untrusted Workload"
          bg="#F7EAE4"
          color={ACC}
          dashed
          on={b[2] >= 0 && b[4] < 0}
        >
          {/* b[2]: Agent + Environment + Arbitrary Code */}
          <div style={{position: 'absolute', left: 26, right: 26, top: 74, display: 'flex', alignItems: 'center', gap: 18}}>
            {[
              {zh: 'Agent 本体', en: 'LLM Agent'},
              {zh: '运行环境', en: 'Runtime Env'},
              {zh: '动态写代码', en: 'Dynamic Code'},
            ].map((item, idx) => {
              const f2 = at(b, d, 2, idx * 0.18);
              return (
                <div
                  key={item.en}
                  style={{
                    flex: 1,
                    background: f2 >= 0 ? '#FFF9F6' : 'rgba(255,255,255,0.4)',
                    border: `2.5px dashed ${f2 >= 0 ? ACC : '#CFA89C'}`,
                    borderRadius: 16,
                    padding: '16px 16px',
                    opacity: b[2] >= 0 ? prog(f2, 12) : 0.45,
                  }}
                >
                  <div style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, color: ACC}}>{item.en}</div>
                  <div style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 900, color: PP.ink, marginTop: 4}}>{item.zh}</div>
                </div>
              );
            })}
          </div>

          {/* b[4]: Agent Harness in Separate Container / Cluster B */}
          {b[4] >= 0 && (
            <div
              style={{
                position: 'absolute',
                left: 26,
                right: 26,
                top: 214,
                height: 206,
                borderRadius: 20,
                background: '#FFFFFF',
                border: `3px solid ${ACC}`,
                boxShadow: '0 10px 26px rgba(210,80,50,0.14)',
                padding: '18px 26px',
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'center',
                gap: 22,
                ...rise(at(b, d, 4, 0.28), 0),
              }}
            >
              <OpenClawMascot size={118} id="oc_gw_harness" />
              <div style={{flex: 1}}>
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                  <Chip tone="accent" size={24}>
                    独立容器 · OpenAI 独立集群 B
                  </Chip>
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 38, fontWeight: 900, color: PP.ink, marginTop: 10}}>Agent Harness</div>
                <div style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 600, color: PP.sub, marginTop: 6}}>
                  调用大模型推理 · 在沙箱内跑文件与命令工具
                </div>
              </div>
            </div>
          )}

          {/* b[5]: Isolated Harness Storage + Credential Split */}
          {b[5] >= 0 && (
            <div
              style={{
                position: 'absolute',
                left: 26,
                right: 26,
                top: 444,
                height: 166,
                borderRadius: 18,
                background: '#FFF7F4',
                border: `2.5px solid ${ACC}`,
                padding: '18px 26px',
                boxSizing: 'border-box',
                ...rise(at(b, d, 5, 0.22), 0),
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <span style={{fontFamily: FONT_ZH, fontSize: 31, fontWeight: 900, color: ACC}}>Harness 工作区存储 + 推理凭证</span>
                <Chip tone="bad" size={22}>
                  失陷不外溢
                </Chip>
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 600, color: PP.ink, marginTop: 10}}>
                仅含 Agent 工作目录文件 · 无法触碰 Gateway 库与密钥
              </div>
            </div>
          )}
        </Tray>

        {/* b[3]: Remote Harness Execution bridge across the fault line */}
        {b[3] >= 0 && (
          <>
            <Wire pts={[[852, 520], [1068, 520]]} p={prog(b[3], 16)} color={BLUE} w={6} both flow />
            <LoopPacket pts={[[852, 520], [1068, 520]]} f={b[3]} period={54} color={BLUE} r={10} />
            <Abs
              x={812}
              y={448}
              w={296}
              style={{
                ...rise(b[3], 4),
                zIndex: 6,
                background: BLUE,
                color: '#fff',
                borderRadius: 16,
                padding: '10px 14px',
                textAlign: 'center',
                boxShadow: '0 10px 26px rgba(47,111,235,0.35)',
                border: '3px solid #fff',
              }}
            >
              <div style={{fontFamily: FONT_MONO, fontSize: 19, fontWeight: 800}}>remote harness</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 23, fontWeight: 800, marginTop: 2}}>远程派发轮次</div>
            </Abs>
          </>
        )}

        {/* b[5]: Red blocked X across storage boundary */}
        {b[5] >= 0 && (
          <Abs
            x={875}
            y={712}
            w={170}
            style={{
              ...rise(at(b, d, 5, 0.4), 4),
              background: PP.bad,
              color: '#fff',
              borderRadius: 999,
              padding: '8px 16px',
              textAlign: 'center',
              fontFamily: FONT_ZH,
              fontSize: 24,
              fontWeight: 900,
              border: '3px solid #fff',
              boxShadow: '0 8px 20px rgba(217,72,59,0.35)',
            }}
          >
            ✕ 禁止互挂
          </Abs>
        )}

        <Src f={b[0]}>
          出处：原文 “Separate trusted and untrusted execution” 及 OpenClaw Enterprise《Remote Harness execution》架构文档
        </Src>
      </Drift>
    </>
  );
};

// ============================================================================
// Scene 4: `sandbox_four` (6 beats)
// ============================================================================
export const SandboxFour: SceneComponent = () => {
  const b = useBeats();
  const d = useDurs();

  const locks = [
    {
      num: '01',
      zh: '网络锁',
      badge: '组织级白名单 + 显式拒绝',
      desc: '仅放行获批域名端点，对高危与受限地址做显式拉黑拦截',
      x: 96,
      y: 204,
      f: b[1],
    },
    {
      num: '02',
      zh: '工作区锁',
      badge: '只准写工作目录',
      desc: '严格限制文件读写范围，仅允许向 Agent 自身工作区写入数据',
      x: 1224,
      y: 204,
      f: b[2],
    },
    {
      num: '03',
      zh: '进程锁',
      badge: 'Codex Linux Sandbox',
      desc: '直接复用 Codex 内置 Linux 沙箱机制实现底层进程级隔离',
      x: 96,
      y: 470,
      f: b[3],
    },
    {
      num: '04',
      zh: '密钥锁',
      badge: 'Credential Broker 代理',
      desc: '敏感凭证统一经由凭证代理托管调用，密钥明文对 Agent 不可见',
      x: 1224,
      y: 470,
      f: b[4],
    },
  ];

  const states = [
    cardState([b[1], b[2]], 0),
    cardState([b[2], b[3]], 0),
    cardState([b[3], b[4]], 0),
    cardState([b[4], b[5]], 0),
  ];

  return (
    <>
      <ProdBg />
      <Drift>
        <Head eyebrow="LAYER 02 · ENFORCE HARD BOUNDARIES" f={b[0]} x={96} y={56} size={56}>
          硬沙箱边界：给不受信任负载套上<A>四把铁锁</A>
        </Head>
        <LayerNav cur={1} f={b[0]} />

        {/* Center Armored Sandbox Chamber */}
        <div
          style={{
            position: 'absolute',
            left: 730,
            top: 236,
            width: 460,
            height: 432,
            borderRadius: 28,
            background: '#FFF7F3',
            border: `4px solid ${ACC}`,
            boxShadow: '0 18px 44px rgba(226,96,63,0.18)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 26,
            boxSizing: 'border-box',
            ...rise(b[0], 6),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <OpenClawMascot size={136} id="oc_sandbox_center" />
            <CodexAppIcon size={86} id="codex_sandbox_center" />
          </div>
          <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: ACC, marginTop: 18}}>CODEX HARNESS SANDBOX</div>
          <div style={{fontFamily: FONT_ZH, fontSize: 36, fontWeight: 900, color: PP.ink, marginTop: 6}}>受限 Agent 工作负载</div>
          <div style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 600, color: PP.sub, marginTop: 8, textAlign: 'center'}}>
            所有动作均被关在硬边界之内执行
          </div>
        </div>

        {/* Wires from 4 locks into center chamber */}
        <Wire pts={[[696, 318], [730, 318]]} p={prog(b[1], 14)} color={ACC} w={5} />
        <Wire pts={[[1224, 318], [1190, 318]]} p={prog(b[2], 14)} color={ACC} w={5} />
        <Wire pts={[[696, 584], [730, 584]]} p={prog(b[3], 14)} color={ACC} w={5} />
        <Wire pts={[[1224, 584], [1190, 584]]} p={prog(b[4], 14)} color={ACC} w={5} />

        {/* Four Outer Lock Cards: wait -> lit -> done */}
        {locks.map((lk, i) => (
          <React.Fragment key={lk.num}>
            <Card x={lk.x} y={lk.y} w={600} h={232} f={lk.f} state={states[i]} accent={ACC}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                  <StepNum n={lk.num} on={states[i] === 'lit'} color={ACC} />
                  <span style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: PP.ink}}>{lk.zh}</span>
                </div>
                <Chip tone={states[i] === 'lit' ? 'accent' : 'good'} size={22}>
                  {lk.badge}
                </Chip>
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 600, color: PP.sub, marginTop: 18, lineHeight: 1.42}}>
                {lk.desc}
              </div>
            </Card>
            {states[i] === 'lit' && <Halo x={lk.x} y={lk.y} w={600} h={232} f={lk.f} color={ACC} r={18} />}
          </React.Fragment>
        ))}

        {/* b[5]: Bottom Extra Hardening Strip (no danger-full-access + cached web search) */}
        {b[5] >= 0 && (
          <div
            style={{
              position: 'absolute',
              left: 96,
              top: 724,
              width: 1728,
              height: 122,
              borderRadius: 20,
              background: '#FFFFFF',
              border: `3px solid ${BLUE}`,
              boxShadow: '0 10px 28px rgba(47,111,235,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 36px',
              boxSizing: 'border-box',
              ...rise(b[5], 0),
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
              <Chip tone="bad" size={24}>
                高危模式拔除
              </Chip>
              <span style={{position: 'relative', fontFamily: FONT_MONO, fontSize: 28, fontWeight: 800, color: PP.sub}}>
                danger-full-access（无限制全权限）
                <span
                  style={{
                    position: 'absolute',
                    left: -4,
                    top: '52%',
                    height: 4,
                    width: `${prog(at(b, d, 5, 0.12), 14) * 102}%`,
                    background: PP.bad,
                    borderRadius: 2,
                  }}
                />
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                opacity: prog(at(b, d, 5, 0.42), 12),
              }}
            >
              <Chip tone="good" size={24}>
                搜索流量收口
              </Chip>
              <span style={{fontFamily: FONT_MONO, fontSize: 28, fontWeight: 800, color: BLUE}}>web_search = "cached"</span>
              <span style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 700, color: PP.ink}}>统一走 OpenAI 自有索引</span>
            </div>
          </div>
        )}

        <Src f={b[0]}>
          出处：原文 “Enforce hard security boundaries” 四项沙箱控制与附加安全开关
        </Src>
      </Drift>
    </>
  );
};

// ============================================================================
// Scene 6: `auto_review` (6 beats)
// ============================================================================
export const AutoReview: SceneComponent = () => {
  const b = useBeats();
  const d = useDurs();

  return (
    <>
      <ProdBg />
      <Drift>
        <Head eyebrow="LAYER 03 · MODEL-BASED SAFEGUARDS" f={b[0]} x={96} y={56} size={56}>
          随算力扩展的防线：<A>Auto-review</A> 模型动态审查
        </Head>
        <LayerNav cur={2} f={b[0]} />

        {/* Left Column (x=96, w=880): Official Nested Boundary Zones (adapted from OpenAI Auto-review figure) */}
        <div
          style={{
            position: 'absolute',
            left: 96,
            top: 198,
            width: 890,
            height: 646,
            borderRadius: 26,
            background: '#FFFFFF',
            border: `3px solid ${PP.ink}`,
            padding: '24px 28px',
            boxSizing: 'border-box',
            ...rise(b[0], 6),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <span style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 900, color: PP.ink}}>
              Agent 环境行动边界层级
            </span>
            <span style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: PP.sub}}>
              OpenAI Alignment · Auto-review 图解
            </span>
          </div>

          {/* Outer dashed orange Auto-review zone (lights up fully on b[3]) */}
          <div
            style={{
              position: 'relative',
              marginTop: 20,
              height: 468,
              borderRadius: 24,
              background: b[3] >= 0 ? '#FFF7EC' : '#F8F6F2',
              border: `3.5px dashed ${b[3] >= 0 ? '#E8831A' : '#C9C4BA'}`,
              padding: 24,
              boxSizing: 'border-box',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <span style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 900, color: b[3] >= 0 ? '#C96A0A' : PP.sub}}>
                橙色虚线区：Auto-review 动态审批放行
              </span>
              {b[3] >= 0 && (
                <Chip tone="accent" size={22}>
                  查数据库 · 重启实验
                </Chip>
              )}
            </div>

            {/* Middle Blue .rules box (shown from b[0]) */}
            <div
              style={{
                marginTop: 22,
                height: 330,
                borderRadius: 20,
                background: '#EEF5FF',
                border: `3px solid ${BLUE}`,
                padding: 22,
                boxSizing: 'border-box',
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <span style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 900, color: BLUE}}>
                  静态规则放行（approved with .rules）
                </span>
                <span style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: BLUE}}>git pull</span>
              </div>

              {/* Innermost Green Sandbox [workspace-write] box */}
              <div
                style={{
                  marginTop: 20,
                  height: 214,
                  borderRadius: 18,
                  background: '#E6F7EE',
                  border: `3px solid ${PP.good}`,
                  padding: '22px 26px',
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: PP.good}}>
                  allowed in sandbox [workspace-write]
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: '#175C3A', marginTop: 8}}>
                  静态硬沙箱直通：修改仓库代码
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 600, color: '#2B6E4C', marginTop: 6}}>
                  确定性静态代码控制（模型越强，仅靠静态层不够）
                </div>
              </div>
            </div>
          </div>

          {/* Red outside YOLO / Data exfiltration blocked bar (b[3]) */}
          {b[3] >= 0 && (
            <div
              style={{
                marginTop: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: '#FDECE9',
                border: `2.5px solid ${PP.bad}`,
                borderRadius: 14,
                padding: '10px 20px',
                ...rise(at(b, d, 3, 0.35), 0),
              }}
            >
              <span style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 900, color: PP.bad}}>
                ● 边界外高危禁区（yolo zone）：数据外泄与暴露密钥
              </span>
              <Chip tone="bad" size={22}>
                Auto-review 拦截
              </Chip>
            </div>
          )}
        </div>

        {/* Right Column (x=1016, w=808): Fatigue -> 2nd LLM Filter -> 200x Metric -> Enforced */}
        {/* b[1]: Human review fatigue card */}
        <Card
          x={1016}
          y={198}
          w={808}
          h={186}
          f={b[1]}
          state={cardState([b[1], b[2]], 0)}
          accent={PP.bad}
        >
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <span style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 900, color: PP.bad}}>痛点：人工弹窗导致审批疲劳</span>
            <Chip tone="bad" size={22}>
              Review Fatigue
            </Chip>
          </div>
          <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 600, color: PP.ink, marginTop: 14, lineHeight: 1.38}}>
            频繁打断人类 → 被训练成看都不看、盲目狂点「同意」
          </div>
        </Card>

        {/* b[2]: Second LLM Reviewer card */}
        <Card
          x={1016}
          y={404}
          w={808}
          h={206}
          f={b[2]}
          state={cardState([b[2], b[4]], 0)}
          accent={ACC}
        >
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <StepNum n="LLM" on color={ACC} size={52} />
              <span style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: PP.ink}}>派第二个 Agent 当审查员</span>
            </div>
            <Chip tone="accent" size={22}>
              Auto-review 过滤层
            </Chip>
          </div>
          <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 600, color: PP.sub, marginTop: 16, lineHeight: 1.4}}>
            监控并审批主 Agent 的越界请求，把人类注意力留给真正的高价值审批
          </div>
        </Card>
        {b[2] >= 0 && b[4] < 0 && <Halo x={1016} y={404} w={808} h={206} f={b[2]} color={ACC} r={18} />}

        {/* b[4] & b[5]: Bottom Right Metrics + Enforced Stamp */}
        {b[4] >= 0 && (
          <div
            style={{
              position: 'absolute',
              left: 1016,
              top: 630,
              width: 808,
              height: 214,
              borderRadius: 20,
              background: '#FFFFFF',
              border: `3px solid ${PP.good}`,
              boxShadow: '0 12px 30px rgba(47,158,106,0.14)',
              padding: '22px 30px',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              ...rise(b[4], 0),
            }}
          >
            <div>
              <div style={{fontFamily: FONT_ZH, fontSize: 25, fontWeight: 700, color: PP.sub}}>打断人类频率降低</div>
              <div style={{fontFamily: FONT_NUM, fontSize: 88, fontWeight: 900, color: PP.good, lineHeight: 1.05}}>
                ~200×
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 700, color: '#1E6B47', marginTop: 4}}>
                约 99% 越界请求自动甄别
              </div>
            </div>

            {b[5] >= 0 && (
              <div
                style={{
                  borderLeft: `2px solid ${PP.line}`,
                  paddingLeft: 28,
                  maxWidth: 420,
                  ...rise(b[5], 0),
                }}
              >
                <div style={{display: 'flex', gap: 10}}>
                  <Chip tone="ink" size={22}>
                    OpenClaw 原生
                  </Chip>
                  <Chip tone="ink" size={22}>
                    Codex 原生
                  </Chip>
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 29, fontWeight: 900, color: ACC, marginTop: 14, lineHeight: 1.3}}>
                  全量动作强制开启审查
                </div>
              </div>
            )}
          </div>
        )}

        {b[5] >= 0 && (
          <Stamp x={1356} y={584} f={at(b, d, 5, 0.35)} color={ACC} rot={-5} size={30}>
            ALL ACTIONS ENFORCED
          </Stamp>
        )}

        <Src f={b[0]}>
          出处：原文 “Add model-based safeguards” 及官方链接《Auto-review of agent actions》（OpenAI Alignment Blog）
        </Src>
      </Drift>
    </>
  );
};
