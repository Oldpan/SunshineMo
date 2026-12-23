import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as high from './high';
import * as intro from './intro';
import * as low from './low';
import * as mid from './mid';
import * as model from './model';

export const id = 'qwen4-local-deploy-shorts';
export const nav: Record<string, NavGroup> = {};
export const tipOf = defaultTipOf;
export const registry: Record<string, SceneComponent> = {
  hook: intro.Hook,
  active: model.Active,
  experts: model.Experts,
  table_kv: model.TableKv,
  three: intro.Three,
  ladder: intro.Ladder,
  cpu: low.Cpu,
  cpu_wait: low.CpuWait,
  phone: low.PhoneScene,
  gb4_6: low.Gb46,
  gb8_12: mid.Gb812,
  gb16: mid.Gb16,
  gb24: mid.Gb24,
  gb32: mid.Gb32,
  mac: high.Mac,
  spark: high.SparkScene,
  fit: high.Fit,
  choose: high.Choose,
  tips: high.Tips,
  bye: high.Bye,
};
export {poster} from './poster';
export * from './kit';
