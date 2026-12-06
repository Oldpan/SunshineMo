// Scene registry for 四个多 agent 协同框架 (横版). Scene files sit beside this one and import the renderer as
// '@atv/lib/...'; common.tsx re-exports the landscape sticker kit (registers themes `sticker` and `stickerdark`).
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import {Diff, Hook, Outro, Pick, Same, What} from './story';
import {HerdrScene, OrcaScene, PaseoScene, T3Scene} from './profiles';

/** Composition id: must equal the project directory name (render.sh checks). */
export const id = 'multi-agent-frameworks';

export const nav: Record<string, NavGroup> = {};

export const tipOf = defaultTipOf;

export const registry: Record<string, SceneComponent> = {
  hook: Hook,
  what: What,
  t3: T3Scene,
  orca: OrcaScene,
  paseo: PaseoScene,
  herdr: HerdrScene,
  same: Same,
  diff: Diff,
  pick: Pick,
  outro: Outro,
};

export {poster} from './poster';
export * from './common';
