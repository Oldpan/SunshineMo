// Scene registry for 你没叫它，它该不该来（竖屏，从零搭 Agent 第 11 集，最后一集）. Look: shared/stickersheet.tsx, same as episodes 1 to 10.
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as s1 from './s1';
import * as s2 from './s2';
import * as s3 from './s3';

export const id = 'agent-proactive-shorts';
export const nav: Record<string, NavGroup> = {};
export const tipOf = defaultTipOf;
export const registry: Record<string, SceneComponent> = {
  hook: s1.Hook,
  code: s1.Code,
  iface: s1.Iface,
  thin: s1.Thin,
  sweep: s2.Sweep,
  wake: s2.Wake,
  know: s2.Know,
  speak: s2.Speak,
  two: s3.Two,
  learn: s3.Learn,
  priv: s3.Priv,
  outro: s3.Outro,
  all: s3.All,
};
export {poster} from './poster';
