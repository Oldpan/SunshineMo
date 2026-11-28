// Scene registry for sensenova-u16-shorts (1080×1920 @ 30fps · High-Energy Multi-Style Showcase)
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as s01_hook from './s01_hook';
import * as s04_photo_light from './s04_photo_light';
import * as s05_native_4k from './s05_native_4k';
import * as s06_typography from './s06_typography';
import * as s07_edit_lock from './s07_edit_lock';
import * as s08_relight_style from './s08_relight_style';
import * as s09_multiref from './s09_multiref';
import * as s10_outro from './s10_outro';

export const id = 'sensenova-u16-shorts';

export const nav: Record<string, NavGroup> = {};

export const tipOf = defaultTipOf;

export const registry: Record<string, SceneComponent> = {
  s01_hook: s01_hook.S01Hook,
  s04_photo_light: s04_photo_light.S04PhotoLight,
  s05_native_4k: s05_native_4k.S05Native4k,
  s06_typography: s06_typography.S06Typography,
  s07_edit_lock: s07_edit_lock.S07EditLock,
  s08_relight_style: s08_relight_style.S08RelightStyle,
  s09_multiref: s09_multiref.S09Multiref,
  s10_outro: s10_outro.S10Outro,
};

export {poster} from './poster';
export * from './vfx916';
