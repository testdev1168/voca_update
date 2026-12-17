import { Chapter } from '../types';
import { extraSentences1 } from './extraSentences1';
import { extraSentences2 } from './extraSentences2';
import { chapter01Data } from './chapter01';
import { chapter02Data } from './chapter02';
import { chapter03Data } from './chapter03';
import { chapter04Data } from './chapter04';
import { chapter05Data } from './chapter05';
import { chapter06Data } from './chapter06';
import { chapter07Data } from './chapter07';
import { chapter08Data } from './chapter08';
import { chapter09Data } from './chapter09';
import { chapter10Data } from './chapter10';
import { chapter11Data } from './chapter11';
import { chapter12Data } from './chapter12';
import { chapter13Data } from './chapter13';
import { chapter14Data } from './chapter14';

const extraSentencesByUnit: Record<string, typeof extraSentences1> = {};
for (const s of [...extraSentences1, ...extraSentences2]) {
  (extraSentencesByUnit[s.unitId] ??= []).push(s);
}

export const allChapters: Chapter[] = [
  chapter01Data,
  chapter02Data,
  chapter03Data,
  chapter04Data,
  chapter05Data,
  chapter06Data,
  chapter07Data,
  chapter08Data,
  chapter09Data,
  chapter10Data,
  chapter11Data,
  chapter12Data,
  chapter13Data,
  chapter14Data,
].map((ch) => ({
  ...ch,
  units: ch.units.map((u) => ({
    ...u,
    sentences: [...u.sentences, ...(extraSentencesByUnit[u.id] ?? [])],
  })),
}));
