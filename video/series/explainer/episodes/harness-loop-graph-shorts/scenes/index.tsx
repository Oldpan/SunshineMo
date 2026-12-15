// Scene registry for Harness、Loop 和 Graph（竖屏）. Scene files sit beside this one and import the renderer as
// '@atv/lib/...'; kit.tsx re-exports the portrait sticker kit (registers themes `sticker` and `stickerdark`).
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import {Ask, Cast, Hook, Layers} from './s1';
import {Contract, Harness, Tools, Twice, Walls} from './s2';
import {Exits, Feedback, Hacking, Ladder, LoopCore} from './s3';
import {Gates, GraphIntro, GraphRules, Outro, Which} from './s4';

/** Composition id: must equal the project directory name (render.sh checks). */
export const id = 'harness-loop-graph-shorts';

export const nav: Record<string, NavGroup> = {};

export const tipOf = defaultTipOf;

export const registry: Record<string, SceneComponent> = {
  hook: Hook,
  cast: Cast,
  layers: Layers,
  ask: Ask,
  harness: Harness,
  contract: Contract,
  tools: Tools,
  walls: Walls,
  twice: Twice,
  loopcore: LoopCore,
  ladder: Ladder,
  feedback: Feedback,
  exits: Exits,
  hacking: Hacking,
  graphintro: GraphIntro,
  graphrules: GraphRules,
  gates: Gates,
  which: Which,
  outro: Outro,
};

export {poster} from './poster';
export * from './kit';
