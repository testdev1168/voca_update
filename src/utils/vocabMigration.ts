import { vocabIdMigration } from '../data/vocabIdMigration';

export type VocabStatus = 'unknown' | 'vague' | 'known';

const STATUS_RANK: Record<VocabStatus, number> = {
  unknown: 0,
  vague: 1,
  known: 2,
};

export function getCanonicalVocabId(id: string): string {
  return vocabIdMigration[id] ?? id;
}

export function migrateVocabIds(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((id): id is string => typeof id === 'string').map(getCanonicalVocabId))];
}

export function migrateVocabStatus(value: unknown): Record<string, VocabStatus> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const migrated: Record<string, VocabStatus> = {};

  for (const [id, rawStatus] of Object.entries(value as Record<string, unknown>)) {
    if (rawStatus !== 'unknown' && rawStatus !== 'vague' && rawStatus !== 'known') continue;
    const status: VocabStatus = rawStatus;
    const canonicalId = getCanonicalVocabId(id);
    const previous = migrated[canonicalId];
    if (!previous || STATUS_RANK[status] > STATUS_RANK[previous]) {
      migrated[canonicalId] = status;
    }
  }

  return migrated;
}
