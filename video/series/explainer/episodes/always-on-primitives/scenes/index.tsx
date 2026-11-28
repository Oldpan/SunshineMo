// Scene registry for 别让常驻 Agent 真的一直醒着：Claude 官方拆解背后五个核心元语 (William Hu, "Building always-on agents").
// Styles picked by the user (2026-11-15): master prodpage (shared/prodpage.tsx) + interludes glass (open) /
// comic (inbox_pain) / blueprint (timers) / data story (context_chart) / kraft (outbox). One file per look.
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as blueprint from './blueprint';
import * as comic from './comic';
import * as data from './data';
import * as glass from './glass';
import * as kraft from './kraft';
import * as loop from './loop';
import * as memory from './memory';
import * as whole from './whole';

/** Composition id: must equal the project directory name (render.sh checks). */
export const id = 'always-on-primitives';

export const nav: Record<string, NavGroup> = {};

export const tipOf = defaultTipOf;

export const registry: Record<string, SceneComponent> = {
  open: glass.Open,
  cycle: loop.Cycle,
  inbox_pain: comic.InboxPain,
  inbox_arch: loop.InboxArch,
  timers: blueprint.Timers,
  memory_files: memory.MemoryFiles,
  context_chart: data.ContextChart,
  permissions: memory.Permissions,
  outbox: kraft.Outbox,
  fit_together: whole.FitTogether,
  outro: whole.Outro,
};

export * from './common';
export {Poster as poster} from './poster';
