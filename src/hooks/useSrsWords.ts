import { useCallback, useEffect, useState } from 'react';
import type { SrsWord } from '../types';

const SRS_WORDS_KEY = 'kang_srs_words';

export function useSrsWords() {
  const [words, setWords] = useState<SrsWord[]>(() => {
    try {
      const saved = localStorage.getItem(SRS_WORDS_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SRS_WORDS_KEY, JSON.stringify(words));
    } catch {}
  }, [words]);

  const addWord = useCallback((word: string, meaning: string) => {
    setWords((previous) => {
      if (previous.some((item) => item.word === word)) return previous;
      return [...previous, { word, meaning, addedAt: Date.now() }];
    });
  }, []);

  const removeWord = useCallback((word: string) => {
    setWords((previous) => previous.filter((item) => item.word.toLowerCase() !== word.toLowerCase()));
  }, []);

  return { words, addWord, removeWord };
}
