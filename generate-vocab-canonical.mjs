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
    'src/data/vocabIdMigration.ts',
    `export const VOCAB_META = ${JSON.stringify(meta, null, 2)} as const;\n\nexport const vocabIdMigration: Record<string, string> = ${JSON.stringify(migration, null, 2)};\n`,
  );

  console.log(JSON.stringify({ source: vocabData.length, canonical: canonical.length, migratedIds: Object.keys(migration).length, meta }, null, 2));
} finally {
  await server.close();
}
