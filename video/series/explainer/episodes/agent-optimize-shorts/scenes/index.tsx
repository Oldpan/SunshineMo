// Scene registry for 它老出错，该改提示词，还是再训练（竖屏，从零搭 Agent 第 7 集）. Look: shared/stickersheet.tsx, same as episodes 1 to 6.
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as s1 from './s1';
import * as s2 from './s2';
import * as s3 from './s3';
import * as s4 from './s4';

export const id = 'agent-optimize-shorts';
export const nav: Record<string, NavGroup> = {};
export const tipOf = defaultTipOf;
export const registry: Record<string, SceneComponent> = {
  hook: s1.Hook,
  need: s1.Need,
  guess: s1.Guess,
  demos: s2.Demos,
  reflect: s2.Reflect,
  pool: s2.Pool,
  teach: s3.Teach,
  coach: s3.Coach,
  self: s4.Self,
  outro: s4.Outro,
};
export {poster} from './poster';
