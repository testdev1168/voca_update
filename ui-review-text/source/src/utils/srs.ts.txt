import type { SrsWord } from '../types';

export function getSrsWordId(word: string): string {
  return `word-${word}`;
}

export function getDueSrsWords(words: SrsWord[], dueIds: ReadonlySet<string>): SrsWord[] {
  return words.filter((item) => dueIds.has(getSrsWordId(item.word)));
}
