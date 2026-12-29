import { VOCAB_META } from '../data/vocabIdMigration';
import { migrateVocabIds, migrateVocabStatus } from './vocabMigration';

export const LEARNING_META = {
  grammar: { chapters: 14, units: 50, sentences: 261, quizzes: 70 },
  vocab: VOCAB_META,
  opic: { total: 450, weeks: 8, im: 266, ih: 184 },
  listening: { songs: 234, poems: 30, lines: 2639, songLines: 2350, poemLines: 289 },
  reading: { total: 1600, questions: 4920, daysAt20: 80, modes: 6 },
} as const;

function readJson(key: string): unknown {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function readArrayCount(key: string): number {
  const parsed = readJson(key);
  if (!Array.isArray(parsed)) return 0;
  return new Set(parsed.filter((id): id is string => typeof id === 'string')).size;
}

function readVocabCount(): number {
  const status = readJson('vocab_status_v2');
  if (status && typeof status === 'object' && !Array.isArray(status)) {
    return Object.values(migrateVocabStatus(status)).filter((value) => value === 'known').length;
  }
  return migrateVocabIds(readJson('memorized_words')).length;
}

export function getStoredModuleCounts() {
  return {
    vocab: Math.min(readVocabCount(), LEARNING_META.vocab.total),
    opic: Math.min(readArrayCount('kang_opic_memorized'), LEARNING_META.opic.total),
    listening: Math.min(readArrayCount('kang_listening_done'), LEARNING_META.listening.songs),
    reading: Math.min(readArrayCount('kang_reading_done'), LEARNING_META.reading.total),
  };
}
