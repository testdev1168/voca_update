import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createServer } from 'vite';

let server;
let vocabData;
let vocabIdMigration;
let VOCAB_META;
let migrateVocabIds;
let migrateVocabStatus;
let getCanonicalVocabId;
let opicQuestions;
let readingPassages;
let allChapters;
let lyricSongs;
let allPoemSongs;
let LEARNING_META;

before(async () => {
  server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' });
  ({ vocabData } = await server.ssrLoadModule('/src/data/vocabCanonicalData.ts'));
  ({ vocabIdMigration, VOCAB_META } = await server.ssrLoadModule('/src/data/vocabIdMigration.ts'));
  ({ migrateVocabIds, migrateVocabStatus, getCanonicalVocabId } = await server.ssrLoadModule('/src/utils/vocabMigration.ts'));
  ({ opicQuestions } = await server.ssrLoadModule('/src/data/opicData.ts'));
  ({ readingPassages } = await server.ssrLoadModule('/src/data/readingData.ts'));
  ({ allChapters } = await server.ssrLoadModule('/src/data/allChapters.ts'));
  ({ lyricSongs } = await server.ssrLoadModule('/src/data/lyricsData.ts'));
  ({ allPoemSongs } = await server.ssrLoadModule('/src/data/poemData.ts'));
  ({ LEARNING_META } = await server.ssrLoadModule('/src/utils/learningMeta.ts'));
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
