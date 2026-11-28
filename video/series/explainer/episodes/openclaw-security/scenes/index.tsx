import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as blueprint from './blueprint';
import * as comic from './comic';
import * as glass from './glass';
import * as prod_arch from './prod_arch';
import * as prod_ops from './prod_ops';
import * as term from './term';

export const id = 'openclaw-security';
export const nav: Record<string, NavGroup> = {};
export const tipOf = defaultTipOf;

export const registry: Record<string, SceneComponent> = {
  open: glass.Open,
  inside_threat: comic.InsideThreat,
  gateway_split: prod_arch.GatewaySplit,
  sandbox_four: prod_arch.SandboxFour,
  toml_lock: term.TomlLock,
  auto_review: prod_arch.AutoReview,
  agent_identity: blueprint.AgentIdentity,
  observe_all: prod_ops.ObserveAll,
  oce_pilot: prod_ops.OcePilot,
  outro: prod_ops.Outro,
};

export * from './common';
export {Poster as poster} from './poster';
