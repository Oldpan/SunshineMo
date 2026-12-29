// Scene registry for 有人存心骗它，怎么办（竖屏，从零搭 Agent 第 10 集）. Look: shared/stickersheet.tsx, same as episodes 1 to 9.
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as s1 from './s1';
import * as s2 from './s2';
import * as s3 from './s3';
import * as s4 from './s4';

export const id = 'agent-safety-shorts';
export const nav: Record<string, NavGroup> = {};
export const tipOf = defaultTipOf;
export const registry: Record<string, SceneComponent> = {
  hook: s1.Hook,
  map: s1.MapS,
  goal: s1.Goal,
  over: s1.Over,
  leak: s2.Leak,
  claim: s2.Claim,
  inject: s2.Inject,
  adapt: s2.Adapt,
  design: s3.Design,
  insider: s3.Insider,
  swarm: s3.Swarm,
  watch: s4.Watch,
  you: s4.You,
  outro: s4.Outro,
};
export {poster} from './poster';
