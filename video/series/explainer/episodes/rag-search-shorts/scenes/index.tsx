// Scene registry for RAG 到底怎么查资料（竖屏，从零搭 Agent 第 3 集）. Look: shared/stickersheet.tsx, same as episodes 1 and 2.
import type {NavGroup} from '@atv/lib/chrome';
import {defaultTipOf, SceneComponent} from '@atv/lib/Video';
import * as s1 from './s1';
import * as s2 from './s2';
import * as s3 from './s3';
import * as s4 from './s4';

export const id = 'rag-search-shorts';
export const nav: Record<string, NavGroup> = {};
export const tipOf = defaultTipOf;
export const registry: Record<string, SceneComponent> = {
  hook: s1.Hook,
  why: s1.Why,
  map: s1.Map_,
  chunk: s2.Chunk,
  origin: s2.Origin,
  vector: s2.Vector,
  word: s3.Word,
  merge: s3.Merge,
  rerank: s3.Rerank,
  tree: s3.Tree,
  agent: s4.Agent,
  fail: s4.Fail,
  outro: s4.Outro,
};
export {poster} from './poster';
