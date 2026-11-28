// Candidate style implementations for visual alignment preview stills (`openclaw_style_board.md`):
// - OpenProd (`open` in `prodpage` master style)
// - OpenEditorial (`open` in `SwissBg` editorial poster style)
// - GatewayBlueprint (`gateway_split` in `BlueprintBg` engineering blueprint style)
// - TomlProd (`toml_lock` in light `prodpage` Chrome Card style)
// - AutoReviewData (`auto_review` in `DataBg` + `BigNum` data-journalism style)
// - ObserveKraft (`observe_all` in `KraftBg` + `KraftBox` + `Stamp` style)
import React from 'react';
import {SceneComponent} from '@atv/lib/Video';
import {prog, useBeats} from '@atv/lib/timing';
import {
  A,
  Abs,
  ACC,
  BigNum,
  BLUE,
  BlueprintBg,
  BpBox,
  Card,
  Chip,
  CodexAppIcon,
  DataBg,
  Drift,
  FONT_MONO,
  FONT_NUM,
  FONT_ZH,
  Head,
  KRAFT,
  KraftBg,
  KraftBox,
  LAYERS,
  LayerNav,
  OPENCLAW,
  OpenClawMascot,
  PP,
  ProdBg,
  rise,
  Src,
  Stamp,
  SwissBg,
  Wire,
} from './common';

// Candidate B for Scene 1 `open`: `prodpage` master look
export const OpenProd: SceneComponent = () => {
  const b = useBeats();
  return (
    <>
      <ProdBg />
      <Drift>
        <Head eyebrow="OPENAI DEVELOPERS BLOG · KEVIN S LIN · 2026-11-12" f={b[0]} x={96} y={56} size={58}>
          管住 <A>500+ 常驻 OpenClaw</A>：五道安全防线
        </Head>
        <Card x={96} y={196} w={760} h={470} f={b[0]} state="lit" accent={ACC}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
            <OpenClawMascot size={172} id="oc_cand_prod" />
            <div>
              <Chip tone="accent" size={24}>
                PERSISTENT AGENT · 24/7
              </Chip>
              <div style={{fontFamily: FONT_ZH, fontSize: 40, fontWeight: 900, color: PP.ink, marginTop: 14}}>
                OpenClaw 常驻智能体
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 600, color: PP.sub, marginTop: 10, lineHeight: 1.4}}>
                无需人工输入主动出手：自动提 PR、连续跑新功能数据实验
              </div>
            </div>
          </div>
          <div style={{marginTop: 28, paddingTop: 22, borderTop: `2px solid ${PP.line}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 800, color: PP.ink}}>对比普通 Codex 会话：目标固定 + 人工掌舵</span>
            <CodexAppIcon size={64} id="codex_cand_prod" />
          </div>
        </Card>

        <Card x={888} y={196} w={936} h={470} f={b[2]} state="lit" accent={BLUE}>
          <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: BLUE}}>COMPANY-WIDE DEPLOYMENT AT OPENAI</div>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 18}}>
            <span style={{fontFamily: FONT_NUM, fontSize: 132, fontWeight: 900, color: ACC, lineHeight: 1}}>500+</span>
            <span style={{fontFamily: FONT_ZH, fontSize: 36, fontWeight: 900, color: PP.ink}}>个后台常驻 Agent（含数百只 OpenClaw）</span>
          </div>
          <div style={{fontFamily: FONT_ZH, fontSize: 29, fontWeight: 600, color: PP.sub, marginTop: 22, lineHeight: 1.45}}>
            技术与非技术团队全公司铺开；一旦动作跑偏，威胁来自系统内部，必须靠纵深防御托底。
          </div>
        </Card>

        <div style={{position: 'absolute', left: 96, top: 696, width: 1728, display: 'flex', gap: 16}}>
          {LAYERS.map(([zh, en], i) => (
            <div
              key={zh}
              style={{
                flex: 1,
                height: 142,
                borderRadius: 18,
                background: '#FFFFFF',
                border: `3px solid ${ACC}`,
                padding: '18px 22px',
                boxSizing: 'border-box',
              }}
            >
              <div style={{fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, color: ACC}}>0{i + 1} · {en}</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 900, color: PP.ink, marginTop: 8}}>{zh}</div>
            </div>
          ))}
        </div>

        <Src f={b[0]}>出处：OpenAI Developers Blog · Kevin S Lin（2026-11-12）</Src>
      </Drift>
    </>
  );
};

// Candidate C for Scene 1 `open`: `SwissBg` editorial poster look
export const OpenEditorial: SceneComponent = () => {
  const b = useBeats();
  return (
    <>
      <SwissBg band={{x: 96, w: 22, f: b[0]}} />
      <Drift>
        <Abs x={152} y={76} style={rise(b[0], 6)}>
          <div style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 800, color: OPENCLAW.red, letterSpacing: 4}}>
            OPENAI ENGINEERING · PERSISTENT AGENTS SECURITY
          </div>
          <div style={{fontFamily: FONT_ZH, fontSize: 82, fontWeight: 900, color: PP.ink, lineHeight: 1.1, marginTop: 16}}>
            管住 500+ 常驻小龙虾
          </div>
          <div style={{fontFamily: FONT_ZH, fontSize: 40, fontWeight: 700, color: '#555', marginTop: 18}}>
            当智能体 24/7 自己改配置写代码，OpenAI 靠哪五道铁闸防住内部跑偏？
          </div>
        </Abs>

        <Abs x={1420} y={84}>
          <OpenClawMascot size={240} id="oc_cand_swiss" />
        </Abs>

        <Abs x={152} y={430} w={1672} style={{display: 'flex', gap: 22}}>
          {LAYERS.map(([zh, en], i) => (
            <div
              key={zh}
              style={{
                flex: 1,
                height: 380,
                background: '#FFFFFF',
                borderTop: `8px solid ${OPENCLAW.red}`,
                boxShadow: '0 12px 32px rgba(0,0,0,0.06)',
                padding: '28px 24px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <span style={{fontFamily: FONT_NUM, fontSize: 74, fontWeight: 900, color: OPENCLAW.red}}>0{i + 1}</span>
              <div>
                <div style={{fontFamily: FONT_ZH, fontSize: 36, fontWeight: 900, color: PP.ink}}>{zh}</div>
                <div style={{fontFamily: FONT_MONO, fontSize: 21, fontWeight: 700, color: PP.sub, marginTop: 8}}>{en}</div>
              </div>
            </div>
          ))}
        </Abs>
        <Src f={b[0]} x={152}>出处：Kevin S Lin · Securing persistent agents like OpenClaw at OpenAI（2026-11-12）</Src>
      </Drift>
    </>
  );
};

// Candidate B for Scene 3 `gateway_split`: `blueprint` engineering look
export const GatewayBlueprint: SceneComponent = () => {
  const b = useBeats();
  return (
    <>
      <BlueprintBg />
      <Drift>
        <Abs x={84} y={54}>
          <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: '#FFC531', letterSpacing: 2.5}}>
            LAYER 01 · SEPARATE TRUSTED & UNTRUSTED EXECUTION
          </div>
          <div style={{fontFamily: FONT_ZH, fontSize: 56, fontWeight: 900, color: '#FFFFFF', marginTop: 4}}>
            双集群物理拆分：受信任 Gateway 与不受信任 Harness
          </div>
        </Abs>
        <LayerNav cur={0} f={b[0]} dark />

        <BpBox x={84} y={206} w={760} h={410} p={1}>
          <div style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 800, color: '#8BF0B5'}}>CLUSTER A · TRUSTED DETERMINISTIC</div>
          <div style={{fontFamily: FONT_ZH, fontSize: 42, fontWeight: 900, color: '#FFFFFF', marginTop: 12}}>OpenClaw Gateway</div>
          <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 600, color: '#D2E7FF', marginTop: 14}}>
            静态确定性代码：网络 / 身份 / 会话路由 / 工具权限策略
          </div>
        </BpBox>

        <BpBox x={1076} y={206} w={760} h={410} p={1} dashed red>
          <OpenClawMascot size={110} id="oc_cand_gw_bp" />
          <div style={{fontFamily: FONT_MONO, fontSize: 24, fontWeight: 800, color: '#FF9B8A', marginTop: 10}}>
            CLUSTER B · UNTRUSTED WORKLOAD
          </div>
          <div style={{fontFamily: FONT_ZH, fontSize: 42, fontWeight: 900, color: '#FFFFFF', marginTop: 8}}>Agent Harness</div>
          <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 600, color: '#FFD2C9', marginTop: 10}}>
            LLM 推理 + 动态生成任意代码 + 本地工具执行
          </div>
        </BpBox>

        <Wire pts={[[844, 410], [1076, 410]]} p={1} color="#FFC531" w={6} both flow />

        <BpBox x={84} y={652} w={760} h={184} p={1}>
          <div style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 900, color: '#FFFFFF'}}>Gateway Storage（会话库 + 通道密钥）</div>
        </BpBox>
        <BpBox x={1076} y={652} w={760} h={184} p={1} red>
          <div style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 900, color: '#FFFFFF'}}>Harness Storage（仅工作区文件 + 独立推理凭证）</div>
        </BpBox>
        <Src f={b[0]} color="rgba(220,238,255,0.82)" x={84}>
          出处：原文 “Separate trusted and untrusted execution”
        </Src>
      </Drift>
    </>
  );
};

// Candidate B for Scene 5 `toml_lock`: light `prodpage` Chrome Card look
export const TomlProd: SceneComponent = () => {
  const b = useBeats();
  return (
    <>
      <ProdBg />
      <Drift>
        <Head eyebrow="LAYER 02 · CONFIGURATION LOCKDOWN" f={b[0]} x={96} y={56} size={56}>
          双层配置文件：<A>requirements.toml</A> 与 <A color={BLUE}>config.toml</A>
        </Head>
        <LayerNav cur={1} f={b[0]} />

        <Card x={96} y={200} w={840} h={640} f={b[0]} state="lit" chrome accent={ACC}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span style={{fontFamily: FONT_MONO, fontSize: 30, fontWeight: 900, color: ACC}}>requirements.toml</span>
            <Chip tone="accent" size={22}>管理员硬上限</Chip>
          </div>
          <div style={{marginTop: 22, display: 'flex', flexDirection: 'column', gap: 18, fontFamily: FONT_MONO, fontSize: 24, color: PP.ink}}>
            <div style={{background: '#F8F6F1', padding: '16px 20px', borderRadius: 14}}>
              allowed_sandbox_modes = ["read-only", "workspace-write"]
            </div>
            <div style={{background: '#F8F6F1', padding: '16px 20px', borderRadius: 14}}>
              managed_allowed_domains_only = true
            </div>
            <div style={{background: '#E6F7EE', padding: '16px 20px', borderRadius: 14, color: '#17623C', fontWeight: 700}}>
              allowed: github.com / api.github.com / codeload.github.com
            </div>
            <div style={{background: '#FDECE9', padding: '16px 20px', borderRadius: 14, color: PP.bad, fontWeight: 700}}>
              denied: pastebin.com / webhook.site / 169.254.169.254
            </div>
          </div>
        </Card>

        <Card x={984} y={200} w={840} h={640} f={b[0]} state="lit" chrome accent={BLUE}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span style={{fontFamily: FONT_MONO, fontSize: 30, fontWeight: 900, color: BLUE}}>config.toml</span>
            <Chip tone="good" size={22}>运行态细则</Chip>
          </div>
          <div style={{marginTop: 22, display: 'flex', flexDirection: 'column', gap: 18, fontFamily: FONT_MONO, fontSize: 24, color: PP.ink}}>
            <div style={{background: '#E6F7EE', padding: '16px 20px', borderRadius: 14}}>
              "/home/dev-user/openclaw-workspaces" = "write"
            </div>
            <div style={{background: '#FDECE9', padding: '16px 20px', borderRadius: 14, color: PP.bad, fontWeight: 700}}>
              "/home/dev-user/.ssh" = "deny"
            </div>
            <div style={{background: '#EEF5FF', padding: '16px 20px', borderRadius: 14}}>
              allow_local_binding / enable_socks5 / unix_sockets = false
            </div>
            <div style={{background: '#FFF5EB', padding: '16px 20px', borderRadius: 14}}>
              exclude = ["GH_TOKEN", "GITHUB_TOKEN", ...]
            </div>
          </div>
        </Card>
        <Src f={b[0]}>出处：原文公开 TOML 配置参考片段</Src>
      </Drift>
    </>
  );
};

// Candidate B for Scene 6 `auto_review`: `datajournal` Data Story look
export const AutoReviewData: SceneComponent = () => {
  const b = useBeats();
  return (
    <>
      <DataBg />
      <Drift>
        <Head eyebrow="LAYER 03 · DATA STORY · AUTO-REVIEW" f={b[0]} x={96} y={56} size={56}>
          用算力对抗审批疲劳：<A>Auto-review</A> 实测降噪比
        </Head>
        <LayerNav cur={2} f={b[0]} />

        <Abs x={96} y={220} w={760}>
          <BigNum f={b[0]} to={200} unit="×" size={170} color={ACC} caption="相比人工逐条弹窗，打断人类的频率压低约两百倍" />
          <div style={{marginTop: 44}}>
            <BigNum f={b[0]} to={99} unit="%" size={140} color={PP.good} caption="越界请求由第二个 LLM 自动审查放行比例（拦住高危外泄）" />
          </div>
        </Abs>

        <Card x={920} y={214} w={904} h={620} f={b[0]} state="lit" accent={ACC}>
          <div style={{fontFamily: FONT_ZH, fontSize: 34, fontWeight: 900, color: PP.ink}}>
            OpenAI 内部部署快照（720 次越界请求漏斗）
          </div>
          <div style={{marginTop: 32, display: 'flex', flexDirection: 'column', gap: 26}}>
            {[
              {label: '原本需打断人类的沙箱越界动作', n: '720 次', w: '100%', bg: '#ECE9E2', fg: PP.ink},
              {label: 'Auto-review 模型自动核准通过', n: '713 次', w: '99%', bg: '#DDF3E7', fg: '#17623C'},
              {label: '被拒后收到理由自行改走安全路径', n: '4 次', w: '28%', bg: '#DCEBFF', fg: BLUE},
              {label: '真正需要人类出手审批的高价值决策', n: '仅 3 次', w: '16%', bg: '#F8DDD3', fg: ACC},
            ].map((bar) => (
              <div key={bar.label}>
                <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT_ZH, fontSize: 27, fontWeight: 800, color: PP.ink, marginBottom: 8}}>
                  <span>{bar.label}</span>
                  <span style={{color: bar.fg, fontFamily: FONT_MONO}}>{bar.n}</span>
                </div>
                <div style={{height: 34, borderRadius: 10, background: '#F2EFE9', overflow: 'hidden'}}>
                  <div style={{height: '100%', width: bar.w, background: bar.bg, border: `2px solid ${bar.fg}`, borderRadius: 10}} />
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Src f={b[0]}>出处：原文 “Add model-based safeguards” 及 OpenAI Alignment Blog《Auto-review》实测数据</Src>
      </Drift>
    </>
  );
};

// Candidate B for Scene 8 `observe_all`: `kraft` Confidential Archive Board look
export const ObserveKraft: SceneComponent = () => {
  const b = useBeats();
  return (
    <>
      <KraftBg />
      <Drift>
        <Abs x={96} y={58}>
          <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: KRAFT.red, letterSpacing: 3}}>
            LAYER 05 · OBSERVE EVERYTHING & LOCK DOWN LOGS
          </div>
          <div style={{fontFamily: FONT_ZH, fontSize: 58, fontWeight: 900, color: KRAFT.ink, marginTop: 4}}>
            全量审计归档：记录一切，但权限严锁
          </div>
        </Abs>

        <KraftBox x={96} y={214} w={800} h={590} f={b[0]} rot={-0.8} state="lit">
          <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: KRAFT.red}}>FULL LIFECYCLE LOGGING</div>
          <div style={{fontFamily: FONT_ZH, fontSize: 38, fontWeight: 900, marginTop: 10}}>两类全量日志一网打尽</div>
          <div style={{marginTop: 28, display: 'flex', flexDirection: 'column', gap: 22}}>
            <div style={{background: '#FFFDF8', border: '2px solid #C8B496', borderRadius: 12, padding: '22px 24px'}}>
              <div style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 900}}>1. 控制面每一次配置变更</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 600, color: '#5D4B38', marginTop: 8}}>
                完整追踪策略、白名单与沙箱参数演进
              </div>
            </div>
            <div style={{background: '#FFFDF8', border: '2px solid #C8B496', borderRadius: 12, padding: '22px 24px'}}>
              <div style={{fontFamily: FONT_ZH, fontSize: 32, fontWeight: 900}}>2. Agent 每一轮交互记录（All Turns）</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 600, color: '#5D4B38', marginTop: 8}}>
                跑偏行为可回放溯源，但往往夹杂业务敏感信息
              </div>
            </div>
          </div>
        </KraftBox>

        <KraftBox x={960} y={214} w={864} h={590} f={b[0]} rot={0.8} state="lit" pin>
          <div style={{fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: KRAFT.red}}>SECURITY TEAM VAULT</div>
          <div style={{fontFamily: FONT_ZH, fontSize: 38, fontWeight: 900, marginTop: 10}}>敏感交互日志严格锁死</div>
          <div style={{fontFamily: FONT_ZH, fontSize: 29, fontWeight: 600, color: '#4F3E2D', marginTop: 22, lineHeight: 1.5}}>
            因为对话轮次中经常包含内部代码、商业数据与敏感上下文，全量日志库对常规团队完全封闭——全公司仅有安全团队里极少数获批人员有权调阅。
          </div>
          <Stamp x={260} y={390} f={prog(b[0], 10) * 20} color={KRAFT.red} size={46} rot={-6}>
            安全团队极少数人可查
          </Stamp>
        </KraftBox>

        <Src f={b[0]} color="#3B2A1C">
          出处：原文 “Observe everything — only available to a select few individuals in the security team”
        </Src>
      </Drift>
    </>
  );
};
