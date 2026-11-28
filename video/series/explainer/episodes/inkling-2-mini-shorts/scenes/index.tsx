import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as hook from './hook';
import * as loop_run from './loop_run';
import * as attn_res from './attn_res';
import * as moe_precision from './moe_precision';
import * as arch_vs_qwen from './arch_vs_qwen';
import * as bench_advantage from './bench_advantage';
import * as local_deploy from './local_deploy';
import * as outro from './outro';

export const id = 'inkling-2-mini-shorts';

export const nav: Record<string, NavGroup> = {};

export const tipOf = defaultTipOf;

export const registry: Record<string, SceneComponent> = {
  hook: hook.Hook,
  loop_run: loop_run.LoopRun,
  attn_res: attn_res.AttnRes,
  moe_precision: moe_precision.MoePrecision,
  arch_vs_qwen: arch_vs_qwen.ArchVsQwen,
  bench_advantage: bench_advantage.BenchAdvantage,
  local_deploy: local_deploy.LocalDeploy,
  outro: outro.Outro,
};

export {poster} from './poster';
export * from './common';
