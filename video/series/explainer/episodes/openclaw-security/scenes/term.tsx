// Scene 5 `toml_lock` (6 beats): Dark Console / TOML configuration ceiling vs runtime profile
import React from 'react';
import {SceneComponent} from '@atv/lib/Video';
import {useBeats} from '@atv/lib/timing';
import {
  Chip,
  Code,
  Head as ConsoleHead,
  LoopPacket,
  Mo,
  prog,
  rise,
  Shell,
  SrcLine,
  V,
  Win,
  Wire as ConsoleWire,
  Zh,
} from '../../../shared/console';
import {at, LayerNav, useDurs} from './common';

const RuleRow: React.FC<{
  f: number;
  k: string;
  v: string;
  note: string;
  tone?: 'good' | 'bad' | 'blue' | 'amber';
}> = ({f, k, v, note, tone = 'blue'}) => {
  if (f < 0) return null;
  const col = {good: V.green, bad: V.red, blue: V.cyan, amber: V.amber}[tone];
  return (
    <div
      style={{
        ...rise(f, 0, 12),
        background: V.panel2,
        border: `1.5px solid ${col}66`,
        borderLeft: `5px solid ${col}`,
        borderRadius: 10,
        padding: '11px 16px',
        marginBottom: 12,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10}}>
        <Mo size={22} color={V.ink} w={700}>
          {k} = <span style={{color: col}}>{v}</span>
        </Mo>
      </div>
      <div style={{marginTop: 4}}>
        <Zh size={23} color={V.dim} w={600}>
          {note}
        </Zh>
      </div>
    </div>
  );
};

export const TomlLock: SceneComponent = () => {
  const b = useBeats();
  const d = useDurs();

  return (
    <Shell file="codex-sandbox-policy.toml" status="codex-linux-sandbox · enforced">
      <ConsoleHead kicker="LAYER 02 · ADMIN CEILING VS RUNTIME CONFIG" title="双层 TOML 锁死沙箱权限细节" f={b[0]} />
      <LayerNav cur={1} f={b[0]} dark />

      {/* b[0]: Left Window — requirements.toml (Admin-enforced ceiling) */}
      <Win
        x={108}
        y={214}
        w={820}
        h={496}
        title="requirements.toml · 管理员硬上限"
        accent={b[1] >= 0 && b[3] < 0 ? V.cyan : V.line}
        tag={
          <Chip color={V.cyan} size={18}>
            ADMIN ENFORCED
          </Chip>
        }
        style={rise(b[0], 4)}
      >
        {b[1] < 0 && (
          <div style={{paddingTop: 120, textAlign: 'center'}}>
            <Zh size={30} color={V.dim} w={700}>
              上层文件：限制可用配置项上限
            </Zh>
            <div style={{marginTop: 12}}>
              <Mo size={23} color={V.cyan}>
                用户与 Agent 无法越过此边界
              </Mo>
            </div>
          </div>
        )}

        {/* b[1]: Sandbox modes + managed allowlist lock */}
        <RuleRow
          f={b[1]}
          k="allowed_sandbox_modes"
          v='["read-only", "workspace-write"]'
          note="禁掉 danger-full-access，仅保留只读与工作区可写"
          tone="good"
        />
        <RuleRow
          f={at(b, d, 1, 0.38)}
          k="managed_allowed_domains_only"
          v="true"
          note="强制受管代理，禁止用户级配置私自扩充白名单"
          tone="blue"
        />

        {/* b[2]: Allowed GitHub domains + Explicit Denied endpoints incl 169.254.169.254 */}
        <RuleRow
          f={b[2]}
          k="allowed_domains"
          v='["github.com", "api.github.com", ...]'
          note="默认仅放行 GitHub 代码与 API 必需域名"
          tone="good"
        />
        <RuleRow
          f={at(b, d, 2, 0.36)}
          k="denied_domains"
          v='["pastebin.com", "169.254.169.254", ...]'
          note="显式拉黑 pastebin、webhook.site 与云元数据 169.254.169.254"
          tone="bad"
        />
      </Win>

      {/* Connector wire between ceiling & runtime config */}
      <ConsoleWire pts={[[928, 462], [992, 462]]} p={prog(b[0], 18)} color={V.blue} width={3} />
      <LoopPacket pts={[[928, 462], [992, 462]]} f={b[3]} period={48} color={V.cyan} size={12} />

      {/* b[0]: Right Window — config.toml (Actual runtime profile) */}
      <Win
        x={992}
        y={214}
        w={836}
        h={496}
        title='config.toml · default_permissions = "openclaw"'
        accent={b[3] >= 0 && b[5] < 0 ? V.green : V.line}
        tag={
          <Chip color={V.green} size={18}>
            RUNTIME PROFILE
          </Chip>
        }
        style={rise(b[0], 10)}
      >
        {b[3] < 0 && (
          <div style={{paddingTop: 120, textAlign: 'center'}}>
            <Zh size={30} color={V.dim} w={700}>
              下层文件：实际运行态文件与网络细则
            </Zh>
            <div style={{marginTop: 12}}>
              <Mo size={23} color={V.green}>
                web_search = "cached"
              </Mo>
            </div>
          </div>
        )}

        {/* b[3]: Filesystem permissions */}
        <RuleRow
          f={b[3]}
          k='"/home/dev-user/openclaw-workspaces"'
          v='"write"'
          note="工作区可读写；/read-only 托管资产设为只读"
          tone="good"
        />
        <RuleRow
          f={at(b, d, 3, 0.38)}
          k='"/home/dev-user/.ssh"'
          v='"deny"'
          note="存放 SSH 私钥凭证目录直接拒绝访问"
          tone="bad"
        />

        {/* b[4]: Network proxy & socket locks */}
        <RuleRow
          f={b[4]}
          k="network.enabled / allow_local_binding"
          v="true / false"
          note="强制经管理员代理出网，关闭本地端口绑定与上游代理继承"
          tone="blue"
        />
        <RuleRow
          f={at(b, d, 4, 0.38)}
          k="enable_socks5 / all_unix_sockets"
          v="false / false"
          note="关死 SOCKS5 监听、非回环代理与任意 Unix 套接字"
          tone="amber"
        />
      </Win>

      {/* b[5]: Bottom Full-Width Strip — Shell env token stripping + [apps._default] lockdown */}
      {b[5] >= 0 && (
        <div
          style={{
            position: 'absolute',
            left: 108,
            top: 730,
            width: 1720,
            height: 118,
            background: V.panel,
            border: `2px solid ${V.amber}`,
            borderRadius: 14,
            padding: '16px 28px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            ...rise(b[5], 0),
          }}
        >
          <div>
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <Chip color={V.red} size={20}>
                [shell_environment_policy]
              </Chip>
              <Code size={23} color={V.amber}>
                exclude = ["GH_TOKEN", "GITHUB_TOKEN", "OPENCLAW_GITHUB_*"]
              </Code>
            </div>
            <div style={{marginTop: 8}}>
              <Zh size={25} color={V.ink} w={600}>
                命令行环境自动剔除各类 GitHub 令牌，防止脚本直接读取明文
              </Zh>
            </div>
          </div>

          <div
            style={{
              borderLeft: `1.5px solid ${V.line}`,
              paddingLeft: 28,
              opacity: prog(at(b, d, 5, 0.38), 12),
            }}
          >
            <Chip color={V.cyan} size={20}>
              [apps._default]
            </Chip>
            <div style={{marginTop: 8}}>
              <Mo size={22} color={V.green} w={700}>
                enabled / destructive / open_world = false
              </Mo>
            </div>
          </div>
        </div>
      )}

      <SrcLine f={b[0]} left={108}>
        出处：原文公开配置片段 requirements.toml 与 config.toml（Codex managed configuration）
      </SrcLine>
    </Shell>
  );
};
