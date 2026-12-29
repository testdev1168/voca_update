import { writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent',
});

try {
  const { vocabData } = await server.ssrLoadModule('/src/data/vocabData.ts');
  const canonicalByWord = new Map();
  const migration = {};

  for (const word of vocabData) {
    const key = word.word.toLowerCase();
    const canonical = canonicalByWord.get(key);
    if (canonical) {
      migration[word.id] = canonical.id;
      continue;
    }
    canonicalByWord.set(key, word);
  }

  const canonical = [...canonicalByWord.values()];
  const meta = {
    total: canonical.length,
    elementary: canonical.filter((word) => word.level === 'elementary').length,
    middle: canonical.filter((word) => word.level === 'middle').length,
    high: canonical.filter((word) => word.level === 'high').length,
    daysAt30: Math.ceil(canonical.length / 30),
  };

  const dayMigration = {};
  for (const level of ['all', 'elementary', 'middle', 'high']) {
    const sourceWords = level === 'all' ? vocabData : vocabData.filter((word) => word.level === level);
    const canonicalWords = level === 'all' ? canonical : canonical.filter((word) => word.level === level);
    const canonicalPositions = new Map(canonicalWords.map((word, index) => [word.id, index]));
    const sourceDayCount = Math.ceil(sourceWords.length / 30);
    const canonicalDayCount = Math.max(1, Math.ceil(canonicalWords.length / 30));
    const days = {};
    let previousDay = 1;

    for (let day = 1; day <= sourceDayCount; day += 1) {
      const sourceDayWords = sourceWords.slice((day - 1) * 30, day * 30);
      const firstNewWord = sourceDayWords.find((word) => word.id === canonicalByWord.get(word.word.toLowerCase()).id);
      const representative = firstNewWord ?? sourceDayWords[0];
      const representativePosition = canonicalPositions.get(canonicalByWord.get(representative.word.toLowerCase()).id) ?? 0;
      const mappedDay = firstNewWord ? Math.floor(representativePosition / 30) + 1 : previousDay;
      previousDay = Math.min(Math.max(previousDay, mappedDay), canonicalDayCount);
      days[String(day)] = previousDay;
    }
    dayMigration[level] = days;
  }

  const chunks = [];
  for (let index = 0; index < canonical.length; index += 250) {
    chunks.push(canonical.slice(index, index + 250));
  }
  const declarations = chunks.map((chunk, index) => `const chunk${index}: WordItem[] = ${JSON.stringify(chunk, null, 2)};`).join('\n\n');
  const exports = chunks.map((_, index) => `...chunk${index}`).join(', ');
  writeFileSync(
    'src/data/vocabCanonicalData.ts',
    `import { WordItem } from '../types';\n\n${declarations}\n\nexport const vocabData: WordItem[] = [${exports}];\n`,
  );
  writeFileSync(
    'src/data/vocabMeta.ts',
    `export const VOCAB_META = ${JSON.stringify(meta, null, 2)} as const;\n`,
  );
  writeFileSync(
    'src/data/vocabIdMigration.ts',
    `export { VOCAB_META } from './vocabMeta';\n\nexport const vocabIdMigration: Record<string, string> = ${JSON.stringify(migration, null, 2)};\n`,
  );
  writeFileSync(
    'src/data/vocabDayMigration.ts',
    `export const vocabDayMigration: Record<string, Record<string, number>> = ${JSON.stringify(dayMigration, null, 2)};\n`,
  );

  console.log(JSON.stringify({ source: vocabData.length, canonical: canonical.length, migratedIds: Object.keys(migration).length, meta }, null, 2));
} finally {
  await server.close();
}
