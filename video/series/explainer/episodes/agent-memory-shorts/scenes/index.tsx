// Scene registry for 换个对话，它怎么就不记得了（竖屏，从零搭 Agent 第 6 集）. Look: shared/stickersheet.tsx, same as episodes 1 to 5.
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as s1 from './s1';
import * as s2 from './s2';
import * as s3 from './s3';
import * as s4 from './s4';

export const id = 'agent-memory-shorts';
export const nav: Record<string, NavGroup> = {};
export const tipOf = defaultTipOf;
export const registry: Record<string, SceneComponent> = {
  hook: s1.Hook,
  store: s1.Store,
  keep: s2.Keep,
  tidy: s2.Tidy,
  use: s2.Use,
  team: s3.Team,
  shape: s3.Shape,
  clash: s4.Clash,
  board: s4.Board,
  outro: s4.Outro,
};
export {poster} from './poster';
