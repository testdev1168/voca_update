import { vocabDayMigration } from '../data/vocabDayMigration';
import { VOCAB_META } from '../data/vocabMeta';
import type { VocabLevel } from '../types';

export const VOCAB_DAY_MIGRATION_VERSION = '2';

export function migrateVocabDay(value: unknown, level: VocabLevel | 'all', alreadyMigrated = false): number {
  const day = typeof value === 'number' ? value : Number(value);
  if (day === 0) return 0;
  if (!Number.isFinite(day) || day < 1) return 1;

  const total = level === 'all' ? VOCAB_META.total : VOCAB_META[level];
  if (!Number.isFinite(total) || total <= 0) return 1;
  const maxDay = Math.max(1, Math.ceil(total / 30));
  const normalizedDay = Math.floor(day);
  const migratedDay = alreadyMigrated
    ? normalizedDay
    : vocabDayMigration[level]?.[String(normalizedDay)] ?? normalizedDay;
  return Math.min(Math.max(1, migratedDay), maxDay);
}
