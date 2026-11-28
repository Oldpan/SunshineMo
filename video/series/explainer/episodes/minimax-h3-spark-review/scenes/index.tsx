// Scene registry for minimax-h3-spark-review (1920×1080 @ 30fps · Option A 综艺评测混搭).
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as s01_hook from './s01_hook';
import * as s02_speed from './s02_speed';
import * as s03_gallery from './s03_gallery';
import * as s04_2k_vs_4k from './s04_2k_vs_4k';
import * as s05_en_vs_cn from './s05_en_vs_cn';
import * as s06_single_edit from './s06_single_edit';
import * as s07_multi_edit from './s07_multi_edit';
import * as s08_verdict from './s08_verdict';

/** Composition id: must equal the episode directory name. */
export const id = 'minimax-h3-spark-review';

export const nav: Record<string, NavGroup> = {};

export const tipOf = defaultTipOf;

export const registry: Record<string, SceneComponent> = {
  s01_hook: s01_hook.S01Hook,
  s02_speed: s02_speed.S02Speed,
  s03_gallery: s03_gallery.S03Gallery,
  s04_2k_vs_4k: s04_2k_vs_4k.S042kVs4k,
  s05_en_vs_cn: s05_en_vs_cn.S05EnVsCn,
  s06_single_edit: s06_single_edit.S06SingleEdit,
  s07_multi_edit: s07_multi_edit.S07MultiEdit,
  s08_verdict: s08_verdict.S08Verdict,
};

export {Poster as poster} from './poster';
export * from './vfx';
