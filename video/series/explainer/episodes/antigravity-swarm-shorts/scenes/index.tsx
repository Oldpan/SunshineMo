// Scene registry for Antigravity Swarm 没有调度器（竖屏）. Scene files sit beside this one and import the renderer as
// '@atv/lib/...'; kit.tsx re-exports the portrait sticker kit (registers themes `sticker` and `stickerdark`).
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import {Core, Hook} from './s1';
import {Board, Channels, Mentions, Startup} from './s2';
import {Lifecycle, Limits, Park, Wake} from './s3';
import {Monitor, Storage, Strategy} from './s4';
import {Outro} from './s5';
import {Story, Tools} from './s6';

/** Composition id: must equal the project directory name (render.sh checks). */
export const id = 'antigravity-swarm-shorts';

export const nav: Record<string, NavGroup> = {};

export const tipOf = defaultTipOf;

export const registry: Record<string, SceneComponent> = {
  hook: Hook,
  core: Core,
  tools: Tools,
  startup: Startup,
  board: Board,
  channels: Channels,
  mentions: Mentions,
  park: Park,
  wake: Wake,
  lifecycle: Lifecycle,
  limits: Limits,
  strategy: Strategy,
  monitor: Monitor,
  storage: Storage,
  story: Story,
  outro: Outro,
};

export {poster} from './poster';
export * from './kit';
