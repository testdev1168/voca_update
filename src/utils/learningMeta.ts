import { VOCAB_META } from '../data/vocabMeta';

export const LEARNING_META = {
  grammar: { chapters: 14, units: 50, sentences: 261, quizzes: 70 },
  vocab: VOCAB_META,
  opic: { total: 450, weeks: 8, im: 266, ih: 184 },
  listening: { songs: 234, poems: 30, lines: 2639, songLines: 2350, poemLines: 289 },
  reading: { total: 1600, questions: 4920, daysAt20: 80, modes: 6 },
} as const;
