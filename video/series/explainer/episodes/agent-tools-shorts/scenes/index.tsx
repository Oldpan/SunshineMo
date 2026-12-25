// Scene registry for 怎么让模型真的动手（竖屏，从零搭 Agent 第 4 集）. Look: shared/stickersheet.tsx, same as episodes 1 to 3.
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as s1 from './s1';
import * as s2 from './s2';
import * as s3 from './s3';
import * as s4 from './s4';

export const id = 'agent-tools-shorts';
export const nav: Record<string, NavGroup> = {};
export const tipOf = defaultTipOf;
export const registry: Record<string, SceneComponent> = {
  hook: s1.Hook,
  format: s1.Format,
  manual: s1.Manual,
  check: s2.Check,
  loop: s2.Loop,
  learn: s3.Learn,
  many: s3.Many,
  shell: s3.Shell,
  frame: s4.Frame,
  durable: s4.Durable,
  test: s4.Test,
  outro: s4.Outro,
};
export {poster} from './poster';
