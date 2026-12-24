// Scene registry for 大模型到底怎么工作（竖屏，从零搭 Agent 第 2 集）. Look: shared/stickersheet.tsx, same as episode 1.
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as s1 from './s1';
import * as s2 from './s2';
import * as s3 from './s3';
import * as s4 from './s4';

export const id = 'llm-inside-shorts';
export const nav: Record<string, NavGroup> = {};
export const tipOf = defaultTipOf;
export const registry: Record<string, SceneComponent> = {
  hook: s1.Hook,
  next: s1.Next,
  sample: s1.Sample,
  train: s2.Train,
  post: s3.Post,
  attn: s2.Attn,
  serve: s3.Serve,
  linear: s2.Linear,
  think: s3.Think,
  format: s4.Format,
  context: s4.Context,
  rules: s4.Rules,
  outro: s4.Outro,
};
export {poster} from './poster';
