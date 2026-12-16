// The four project profiles: configs for the shared <Profile> template. Beat numbers follow script.yaml.
import React from 'react';
import {Profile, ProfileCfg} from './profile';
import {T3Demo} from './demo-t3';
import {OrcaDemo} from './demo-orca';
import {PaseoDemo} from './demo-paseo';
import {HerdrDemo} from './demo-herdr';

const T3: ProfileCfg = {
  brand: 't3',
  dark: false,
  tagline: '编码 agent 的开源控制面',
  shotBeat: 1,
  demo: T3Demo,
  demoBeat: 2,
  items: [
    {beat: 3, title: '接各家 agent', sub: 'Claude Code · Codex · OpenCode…，不转卖 token'},
    {beat: 4, title: '一个 server，多端同步', sub: '桌面 · 网页 · iOS · Android 看同一批 thread'},
    {beat: 6, title: 'thread 级 worktree', sub: '审 diff，一键提交 / 推送 / 开 PR'},
    {beat: 8, title: '四档权限', sub: '逐条批准 → 完全放开'},
    {beat: 9, title: '交接 + MCP', sub: 'Claude 转给 Codex；外部 agent 可启动 thread'},
  ],
  weak: {beat: 11, text: '默认完全放开 · 新功能先讨论'},
};

const ORCA: ProfileCfg = {
  brand: 'orca',
  dark: true,
  tagline: '装在 agent IDE 里的机器人',
  shotBeat: 1,
  demo: OrcaDemo,
  demoBeat: 2,
  items: [
    {beat: 2, title: 'worktree 为核心', sub: '每个任务一份独立的仓库副本'},
    {beat: 4, title: '任何命令行 agent', sub: 'Chat 界面 ⇄ 原生终端，来回切换'},
    {beat: 5, title: '行级批注审查', sub: '在 diff 某一行写批注，发回给 agent'},
    {beat: 6, title: '协调者 + worker 编排', sub: 'worker 可再拉 worker，默认嵌套 4 层'},
    {beat: 10, title: 'Orca Bots', sub: 'Slack / Linear / GitHub 提需求 → 回来一个 PR'},
  ],
  stamps: [{item: 3, beat: 9, text: '实验功能', bg: '#FFD60A'}],
  weak: {beat: 12, text: '功能铺得很宽 · 每天发版'},
};

const PASEO: ProfileCfg = {
  brand: 'paseo',
  dark: false,
  tagline: '开源的 agent 开发环境',
  shotBeat: 1,
  demo: PaseoDemo,
  demoBeat: 2,
  items: [
    {beat: 2, title: '本机 daemon + 多客户端', sub: '桌面 · 手机 · 网页 · 命令行'},
    {beat: 3, title: '一个任务一个 workspace', sub: 'worktree · 终端 · diff · 浏览器'},
    {beat: 4, title: 'agent 自己编排 agent', sub: '建 worktree、拉起别的 agent、跨 provider 对话'},
    {beat: 6, title: '三个编排 skill', sub: '交接 · 顾问 · 委员会（两个观点对立的 agent）'},
    {beat: 9, title: '完整手机端', sub: '可选端到端加密 relay · 无遥测、不强制登录'},
  ],
  weak: {beat: 11, text: '一人开发 · 插件只装信任的'},
};

const HERDR: ProfileCfg = {
  brand: 'herdr',
  dark: true,
  tagline: '给 agent 用的终端运行时',
  shotBeat: 1,
  demo: HerdrDemo,
  demoBeat: 2,
  items: [
    {beat: 2, title: 'herdr-core（hc）', sub: '让终端一直活着的运行时'},
    {beat: 3, title: '桌面 app + 手机端', sub: 'iPhone · iPad · Android，SSH 直连、无账号'},
    {beat: 5, title: '不包装 agent', sub: '跑的就是真终端，关掉窗口照样跑'},
    {beat: 7, title: 'OSC 7501 状态协议', sub: '谁在跑 / 做完 / 等你，由程序自己报告'},
    {beat: 8, title: 'hc 指挥 agent', sub: 'run · send · wait · read，helper 向上汇报'},
  ],
  weak: {beat: 11, text: '状态靠协议上报 · 版本 0.9.x'},
};

export const T3Scene: React.FC = () => <Profile cfg={T3} />;
export const OrcaScene: React.FC = () => <Profile cfg={ORCA} />;
export const PaseoScene: React.FC = () => <Profile cfg={PASEO} />;
export const HerdrScene: React.FC = () => <Profile cfg={HERDR} />;
