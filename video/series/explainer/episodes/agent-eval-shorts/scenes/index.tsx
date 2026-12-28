// Scene registry for 分数涨了，它真的变强了吗（竖屏，从零搭 Agent 第 9 集）. Look: shared/stickersheet.tsx, same as episodes 1 to 8.
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as s1 from './s1';
import * as s2 from './s2';
import * as s3 from './s3';
import * as s4 from './s4';

export const id = 'agent-eval-shorts';
export const nav: Record<string, NavGroup> = {};
export const tipOf = defaultTipOf;
export const registry: Record<string, SceneComponent> = {
  hook: s1.Hook,
  exam: s1.Exam,
  end: s1.End,
  code: s2.CodeS,
  judge: s2.Judge,
  bias: s2.Bias,
  fix: s2.Fix,
  runs: s3.Runs,
  noise: s3.Noise,
  own: s4.Own,
  old: s4.Old,
  outro: s4.Outro,
};
export {poster} from './poster';
