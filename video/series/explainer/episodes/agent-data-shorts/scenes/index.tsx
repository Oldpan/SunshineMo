// Scene registry for 好题从哪儿来，多少才够（竖屏，从零搭 Agent 第 8 集）. Look: shared/stickersheet.tsx, same as episodes 1 to 7.
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as s1 from './s1';
import * as s2 from './s2';
import * as s3 from './s3';
import * as s4 from './s4';

export const id = 'agent-data-shorts';
export const nav: Record<string, NavGroup> = {};
export const tipOf = defaultTipOf;
export const registry: Record<string, SceneComponent> = {
  hook: s1.Hook,
  two: s1.Two,
  dig: s1.Dig,
  make: s2.Make,
  check: s2.Check,
  level: s2.Level,
  audit: s3.Audit,
  fail: s3.Fail,
  few: s3.Few,
  both: s4.Both,
  outro: s4.Outro,
};
export {poster} from './poster';
