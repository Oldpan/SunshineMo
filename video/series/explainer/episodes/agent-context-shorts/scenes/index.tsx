// Scene registry for 对话太长，装不下了怎么办（竖屏，从零搭 Agent 第 5 集）. Look: shared/stickersheet.tsx, same as episodes 1 to 4.
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as s1 from './s1';
import * as s2 from './s2';
import * as s3 from './s3';
import * as s4 from './s4';

export const id = 'agent-context-shorts';
export const nav: Record<string, NavGroup> = {};
export const tipOf = defaultTipOf;
export const registry: Record<string, SceneComponent> = {
  hook: s1.Hook,
  grow: s1.Grow,
  flow: s2.Flow,
  code: s2.Code,
  plan: s2.Plan,
  log: s3.Log,
  mask: s3.Mask,
  compact: s3.Compact,
  test: s4.Test,
  split: s4.Split,
  outro: s4.Outro,
};
export {poster} from './poster';
