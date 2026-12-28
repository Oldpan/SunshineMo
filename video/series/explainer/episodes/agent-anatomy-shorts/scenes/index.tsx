// Scene registry for Agent 到底由什么组成（竖屏）. Look: shared/stickersheet.tsx, same as qwen4-local-deploy-shorts.
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as s1 from './s1';
import * as s2 from './s2';
import * as s3 from './s3';
import * as s4 from './s4';

export const id = 'agent-anatomy-shorts';
export const nav: Record<string, NavGroup> = {};
export const tipOf = defaultTipOf;
export const registry: Record<string, SceneComponent> = {
  hook: s1.Hook,
  origin: s1.Origin,
  anatomy: s1.Anatomy,
  loop: s1.LoopS,
  why: s2.Why,
  remote: s2.RemoteS,
  errors: s2.Errors,
  reflect: s2.Reflect,
  memory: s3.Memory,
  kinds: s3.Kinds,
  lost: s3.Lost,
  tools: s3.Tools,
  call: s3.Call,
  workflow: s4.Workflow,
  hard: s4.Hard,
  trap: s4.Trap,
  layers: s4.Layers,
  outro: s4.Outro,
};
export {poster} from './poster';
