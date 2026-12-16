// Scene registry for 当 agent 替你干活时，别交出判断（竖屏）. Scene files sit beside this one and import the renderer
// as '@atv/lib/...'; common.tsx re-exports the shared sticker kit (registers theme `sticker`).
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import {Hook} from './hook';
import {Slope} from './slope';
import {Green} from './green';
import {Habits} from './habits';
import {Line} from './line';
import {Outro} from './outro';

/** Composition id: must equal the project directory name (render.sh checks). */
export const id = 'agent-critical-thinking-shorts';

export const nav: Record<string, NavGroup> = {};

export const tipOf = defaultTipOf;

export const registry: Record<string, SceneComponent> = {
  hook: Hook,
  slope: Slope,
  green: Green,
  habits: Habits,
  line: Line,
  outro: Outro,
};

export {poster} from './poster';
export * from './common';
