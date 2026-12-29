import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createServer } from 'vite';

let server;
let vocabData;
let vocabIdMigration;
let vocabDayMigration;
let VOCAB_META;
let migrateVocabIds;
let migrateVocabDay;
let migrateVocabStatus;
let getCanonicalVocabId;
let opicQuestions;
let readingPassages;
let allChapters;
let lyricSongs;
let allPoemSongs;
let LEARNING_META;
let getStoredModuleCounts;

before(async () => {
  server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' });
  ({ vocabData } = await server.ssrLoadModule('/src/data/vocabCanonicalData.ts'));
  ({ vocabIdMigration, VOCAB_META } = await server.ssrLoadModule('/src/data/vocabIdMigration.ts'));
  ({ vocabDayMigration } = await server.ssrLoadModule('/src/data/vocabDayMigration.ts'));
  ({ migrateVocabIds, migrateVocabStatus, getCanonicalVocabId } = await server.ssrLoadModule('/src/utils/vocabMigration.ts'));
  ({ migrateVocabDay } = await server.ssrLoadModule('/src/utils/vocabDayMigration.ts'));
  ({ opicQuestions } = await server.ssrLoadModule('/src/data/opicData.ts'));
  ({ readingPassages } = await server.ssrLoadModule('/src/data/readingData.ts'));
  ({ allChapters } = await server.ssrLoadModule('/src/data/allChapters.ts'));
  ({ lyricSongs } = await server.ssrLoadModule('/src/data/lyricsData.ts'));
  ({ allPoemSongs } = await server.ssrLoadModule('/src/data/poemData.ts'));
  ({ LEARNING_META } = await server.ssrLoadModule('/src/utils/learningMeta.ts'));
  ({ getStoredModuleCounts } = await server.ssrLoadModule('/src/utils/storedModuleCounts.ts'));
});

after(async () => {
  await server.close();
});

test('단어 데이터는 고유 ID와 표제어만 포함하고 마이그레이션 대상이 유효하다', () => {
  const ids = new Set(vocabData.map((word) => word.id));
  const words = new Set(vocabData.map((word) => word.word.toLowerCase()));
  assert.equal(vocabData.length, 8490);
  assert.equal(ids.size, vocabData.length);
  assert.equal(words.size, vocabData.length);
  assert.equal(VOCAB_META.total, vocabData.length);
  assert.equal(VOCAB_META.daysAt30, Math.ceil(vocabData.length / 30));
  assert.equal(Object.keys(vocabIdMigration).length, 699);
  for (const [sourceId, targetId] of Object.entries(vocabIdMigration)) {
    assert.equal(ids.has(sourceId), false);
    assert.equal(ids.has(targetId), true);
  }
});

test('단어 상태 마이그레이션은 ID를 합치고 가장 높은 학습 상태를 유지한다', () => {
  const [duplicateId, canonicalId] = Object.entries(vocabIdMigration)[0];
  assert.equal(getCanonicalVocabId(duplicateId), canonicalId);
  assert.deepEqual(migrateVocabIds([duplicateId, canonicalId, duplicateId]), [canonicalId]);
  assert.deepEqual(
    migrateVocabStatus({ [duplicateId]: 'known', [canonicalId]: 'vague' }),
    { [canonicalId]: 'known' },
  );
  assert.deepEqual(
    migrateVocabStatus({ [duplicateId]: 'unknown', [canonicalId]: 'known' }),
    { [canonicalId]: 'known' },
  );
  assert.deepEqual(migrateVocabStatus({ [duplicateId]: 'invalid' }), {});
});

test('단어 Day 마이그레이션은 레벨별 범위를 유지하고 한 번만 적용된다', () => {
  const expectedSourceDays = { all: 307, elementary: 93, middle: 114, high: 101 };
  for (const level of ['all', 'elementary', 'middle', 'high']) {
    const days = vocabDayMigration[level];
    const total = level === 'all' ? vocabData.length : vocabData.filter((word) => word.level === level).length;
    const maxDay = Math.ceil(total / 30);
    assert.equal(Object.keys(days).length, expectedSourceDays[level]);
    let previousDay = 1;
    for (const [sourceDay, targetDay] of Object.entries(days)) {
      assert.ok(Number.isInteger(targetDay), `${level} Day ${sourceDay}`);
      assert.ok(targetDay >= previousDay && targetDay <= maxDay, `${level} Day ${sourceDay} → ${targetDay}`);
      previousDay = targetDay;
    }
    const lastSourceDay = Number(Object.keys(days).at(-1));
    const migratedDay = migrateVocabDay(lastSourceDay, level);
    assert.equal(migratedDay, days[String(lastSourceDay)]);
    assert.equal(migrateVocabDay(migratedDay, level, true), migratedDay);
    assert.equal(migrateVocabDay(0, level), 0);
    assert.equal(migrateVocabDay(999999, level), maxDay);
  }
  assert.equal(migrateVocabDay('invalid', 'all'), 1);
});

test('OPIc 질문 ID와 메타 수량이 일치한다', () => {
  const ids = new Set(opicQuestions.map((question) => question.id));
  assert.equal(opicQuestions.length, 450);
  assert.equal(ids.size, opicQuestions.length);
  assert.equal(LEARNING_META.opic.total, opicQuestions.length);
  assert.equal(LEARNING_META.opic.im, opicQuestions.filter((question) => question.level === 'IM').length);
  assert.equal(LEARNING_META.opic.ih, opicQuestions.filter((question) => question.level === 'IH').length);
});

test('독해 선택지는 중복이 없고 정답 인덱스가 유효하다', () => {
  const questions = readingPassages.flatMap((passage) => passage.questions);
  assert.equal(readingPassages.length, 1600);
  assert.equal(questions.length, 4920);
  for (const question of questions) {
    assert.equal(new Set(question.options).size, question.options.length, question.id);
    assert.ok(Number.isInteger(question.answerIndex), question.id);
    assert.ok(question.answerIndex >= 0 && question.answerIndex < question.options.length, question.id);
  }
});

test('학습 메타는 문법과 리스닝 실제 총합과 일치한다', () => {
  const units = allChapters.flatMap((chapter) => chapter.units);
  const sentences = units.flatMap((unit) => unit.sentences);
  const quizzes = units.flatMap((unit) => unit.quizzes);
  assert.deepEqual(LEARNING_META.grammar, {
    chapters: allChapters.length,
    units: units.length,
    sentences: sentences.length,
    quizzes: quizzes.length,
  });
  const songLines = lyricSongs.reduce((sum, song) => sum + song.lines.length, 0);
  const poemLines = allPoemSongs.reduce((sum, song) => sum + song.lines.length, 0);
  assert.equal(LEARNING_META.listening.songLines, songLines);
  assert.equal(LEARNING_META.listening.poemLines, poemLines);
  assert.equal(LEARNING_META.listening.lines, songLines + poemLines);
});

test('홈 학습 집계도 마이그레이션된 단어 ID 기준으로 중복을 제거한다', () => {
  const [duplicateId, canonicalId] = Object.entries(vocabIdMigration)[0];
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const values = new Map();
  globalThis.localStorage = {
    get length() { return values.size; },
    key(index) { return [...values.keys()][index] ?? null; },
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(String(key), String(value)); },
    removeItem(key) { values.delete(key); },
    clear() { values.clear(); },
  };

  try {
    localStorage.setItem('vocab_status_v2', JSON.stringify({ [duplicateId]: 'known', [canonicalId]: 'known' }));
    assert.equal(getStoredModuleCounts().vocab, 1);
    localStorage.removeItem('vocab_status_v2');
    localStorage.setItem('memorized_words', JSON.stringify([duplicateId, canonicalId, duplicateId]));
    assert.equal(getStoredModuleCounts().vocab, 1);
  } finally {
    if (original) Object.defineProperty(globalThis, 'localStorage', original);
    else delete globalThis.localStorage;
  }
});
