// Scene registry for Muse 个人助理是怎么运转的（竖屏）. Scene files sit beside this one and import the renderer as
// '@atv/lib/...'; kit.tsx re-exports the portrait sticker kit (registers themes `sticker` and `stickerdark`).
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import {Brain, Channels, Hook} from './s1';
import {MemFiles, MemGaps, MemIndex, Services} from './s2';
import {Background, Feed, Ideas, SelfImprove} from './s3';
import {Hands, Outro, Proactive, Security} from './s4';

/** Composition id: must equal the project directory name (render.sh checks). */
export const id = 'muse-shorts';

export const nav: Record<string, NavGroup> = {};

export const tipOf = defaultTipOf;

export const registry: Record<string, SceneComponent> = {
  hook: Hook,
  brain: Brain,
  channels: Channels,
  services: Services,
  memfiles: MemFiles,
  memindex: MemIndex,
  memgaps: MemGaps,
  background: Background,
  selfimprove: SelfImprove,
  feed: Feed,
  ideas: Ideas,
  proactive: Proactive,
  hands: Hands,
  security: Security,
  outro: Outro,
};

export {poster} from './poster';
export * from './kit';
