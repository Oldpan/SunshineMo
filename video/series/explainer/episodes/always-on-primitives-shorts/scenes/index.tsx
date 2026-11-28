// Scene registry for always-on-primitives-shorts (1080×1920 @ 30fps, non-technical audience).
// Uses `mod.Component` syntax so `scripts/check_beats.py` verifies every `b[N]` reference across all 9 scenes.
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as hook from './hook';
import * as loop from './loop';
import * as inbox from './inbox';
import * as timers from './timers';
import * as memory from './memory';
import * as context_data from './context_data';
import * as permissions from './permissions';
import * as outbox from './outbox';
import * as outro from './outro';

/** Composition id: must equal the project directory name. */
export const id = 'always-on-primitives-shorts';

export const nav: Record<string, NavGroup> = {};

export const tipOf = defaultTipOf;

export const registry: Record<string, SceneComponent> = {
  hook: hook.Hook,
  loop: loop.Loop,
  inbox: inbox.Inbox,
  timers: timers.Timers,
  memory: memory.Memory,
  context_data: context_data.ContextData,
  permissions: permissions.Permissions,
  outbox: outbox.Outbox,
  outro: outro.Outro,
};

export {poster, Poster} from './poster';
export * from './common';
