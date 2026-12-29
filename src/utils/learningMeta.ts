export const LEARNING_META = {
  grammar: { chapters: 14, units: 50, sentences: 261, quizzes: 70 },
  vocab: { total: 9189, elementary: 2764, middle: 3397, high: 3028, daysAt30: 307 },
  opic: { total: 450, weeks: 8, im: 266, ih: 184, repeatedIds: { 'opic-228': 2 } },
  listening: { songs: 234, poems: 30, lines: 2350 },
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

function readArrayCount(key: string, repetitions: Readonly<Record<string, number>> = {}): number {
  const parsed = readJson(key);
  if (!Array.isArray(parsed)) return 0;
  const ids = new Set(parsed.filter((id): id is string => typeof id === 'string'));
  const repeatedCount = Object.entries(repetitions).reduce(
    (sum, [id, count]) => sum + (ids.has(id) ? count - 1 : 0),
    0,
  );
  return ids.size + repeatedCount;
}

function readVocabCount(): number {
  const status = readJson('vocab_status_v2');
  if (status && typeof status === 'object' && !Array.isArray(status)) {
    return Object.values(status).filter((value) => value === 'known').length;
  }
  return readArrayCount('memorized_words');
}

export function getStoredModuleCounts() {
  return {
    vocab: Math.min(readVocabCount(), LEARNING_META.vocab.total),
    opic: Math.min(readArrayCount('kang_opic_memorized', LEARNING_META.opic.repeatedIds), LEARNING_META.opic.total),
    listening: Math.min(readArrayCount('kang_listening_done'), LEARNING_META.listening.songs),
    reading: Math.min(readArrayCount('kang_reading_done'), LEARNING_META.reading.total),
  };
}
