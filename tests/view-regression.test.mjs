import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

let server;
let ReadingView;
let ListeningView;
let VocabView;
let OpicView;
let OpicQuestionCard;
let makeClozeItem;
let lookupWord;
let migrateVocabDay;
let VOCAB_DAY_MIGRATION_VERSION;
let readingPassages;
let lyricSongs;
let opicQuestions;
let vocabData;

before(async () => {
  server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' });
  ({ ReadingView } = await server.ssrLoadModule('/src/components/reading/ReadingView.tsx'));
  ({ ListeningView } = await server.ssrLoadModule('/src/components/listening/ListeningView.tsx'));
  ({ VocabView } = await server.ssrLoadModule('/src/components/vocab/VocabView.tsx'));
  ({ OpicView } = await server.ssrLoadModule('/src/components/opic/OpicView.tsx'));
  ({ OpicQuestionCard } = await server.ssrLoadModule('/src/components/opic/OpicQuestionCard.tsx'));
  ({ makeClozeItem } = await server.ssrLoadModule('/src/components/reading/modes/ClozeMode.tsx'));
  ({ lookupWord } = await server.ssrLoadModule('/src/components/common/WordTooltip.tsx'));
  ({ migrateVocabDay, VOCAB_DAY_MIGRATION_VERSION } = await server.ssrLoadModule('/src/utils/vocabDayMigration.ts'));
  ({ readingPassages } = await server.ssrLoadModule('/src/data/readingData.ts'));
  ({ lyricSongs } = await server.ssrLoadModule('/src/data/lyricsData.ts'));
  ({ opicQuestions } = await server.ssrLoadModule('/src/data/opicData.ts'));
  ({ vocabData } = await server.ssrLoadModule('/src/data/vocabCanonicalData.ts'));
});

after(async () => {
  await server.close();
});

function setStorage(entries) {
  const values = new Map(Object.entries(entries));
  globalThis.localStorage = {
    get length() { return values.size; },
    key(index) { return [...values.keys()][index] ?? null; },
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(String(key), String(value)); },
    removeItem(key) { values.delete(key); },
    clear() { values.clear(); },
  };
}

function textOf(html) {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
}

const speechProps = {
  onSpeak() {},
  isPlaying: false,
  playingText: null,
  isAutoPlaying: false,
  autoPlayIndex: -1,
  onAutoPlay() {},
  onStopAutoPlay() {},
};

test('독해는 저장된 Day가 바뀌면 새 Day의 첫 지문과 1번 위치를 표시한다', () => {
  setStorage({
    reading_level: JSON.stringify('all'),
    reading_selected_id: JSON.stringify('read-01'),
    reading_day: JSON.stringify(2),
    reading_answers: JSON.stringify({}),
    reading_submitted: JSON.stringify(false),
    reading_quiz_mode: JSON.stringify(true),
    reading_study_mode: JSON.stringify('read'),
    reading_free_mode: JSON.stringify(false),
    kang_reading_done: JSON.stringify([]),
  });
  const html = renderToStaticMarkup(React.createElement(ReadingView, speechProps));
  const text = textOf(html);
  assert.ok(text.includes(readingPassages[20].title));
  assert.equal(text.includes('A Morning Routine'), false);
  assert.equal(text.includes('0/20'), false);
  assert.ok(text.includes('1/20'));
});

test('리스닝은 레벨 변경 후 범위 밖의 이전 세트를 표시하지 않는다', () => {
  const firstHardSong = lyricSongs.find((song) => song.level === 'hard');
  setStorage({
    listening_source: JSON.stringify('songs'),
    listening_level: JSON.stringify('hard'),
    listening_song_id: JSON.stringify(lyricSongs[0].id),
    listening_mode: JSON.stringify('lyrics'),
    listening_status_filter: JSON.stringify('all'),
    listening_free_mode: JSON.stringify(false),
    kang_listening_done: JSON.stringify([]),
  });
  const html = renderToStaticMarkup(React.createElement(ListeningView, speechProps));
  const text = textOf(html);
  assert.ok(text.includes(firstHardSong.title));
  assert.equal(text.includes(lyricSongs[0].title), false);
});

test('단어장은 정제된 수량과 세 가지 학습 모드를 렌더링한다', () => {
  const results = {};
  for (const mode of ['list', 'grid', 'card']) {
    setStorage({
      vocab_level: JSON.stringify('elementary'),
      vocab_day: JSON.stringify(1),
      vocab_filter_status: JSON.stringify('unmemorized'),
      vocab_view_mode: JSON.stringify(mode),
      vocab_status_v2: JSON.stringify({}),
      vocab_hide_mode: JSON.stringify('none'),
      vocab_free_mode: JSON.stringify(false),
    });
    const html = renderToStaticMarkup(React.createElement(VocabView, {
      ...speechProps,
      initialDay: null,
      onToggleSRS() { return true; },
      srsAddedWords: new Set(),
    }));
    const text = textOf(html);
    assert.ok(text.includes('2,491'));
    assert.ok(text.includes('8,490'));
    assert.equal(text.includes('9,189'), false);
    if (mode === 'list') assert.equal((html.match(/<article/g) ?? []).length, 30);
    if (mode === 'grid') {
      assert.ok(text.includes('집중 카드'));
      assert.ok(text.includes('발음기호 미제공'));
      assert.ok(text.includes('외웠어요'));
    }
    if (mode === 'card') assert.ok(text.includes('뜻 보기 버튼이나 Space로 확인'));
    results[mode] = html.length;
  }
  assert.deepEqual(Object.keys(results), ['list', 'grid', 'card']);
});

test('단어장은 기존 Day를 정제 범위로 한 번만 마이그레이션한다', () => {
  const expectedDay = migrateVocabDay(307, 'all');
  const storage = {
    vocab_level: JSON.stringify('all'),
    vocab_day: JSON.stringify(307),
    vocab_filter_status: JSON.stringify('unmemorized'),
    vocab_view_mode: JSON.stringify('list'),
    vocab_status_v2: JSON.stringify({}),
    vocab_hide_mode: JSON.stringify('none'),
    vocab_free_mode: JSON.stringify(true),
  };
  setStorage(storage);
  const migratedHtml = renderToStaticMarkup(React.createElement(VocabView, {
    ...speechProps,
    initialDay: null,
    onToggleSRS() { return true; },
    srsAddedWords: new Set(),
  }));
  assert.ok(textOf(migratedHtml).includes(`Day ${expectedDay} 암기`));
  assert.equal(textOf(migratedHtml).includes('Day 307 암기'), false);
  assert.ok((migratedHtml.match(/<article/g) ?? []).length > 0);

  setStorage({
    ...storage,
    vocab_day: JSON.stringify(expectedDay),
    vocab_day_migration_version: VOCAB_DAY_MIGRATION_VERSION,
  });
  const restoredHtml = renderToStaticMarkup(React.createElement(VocabView, {
    ...speechProps,
    initialDay: null,
    onToggleSRS() { return true; },
    srsAddedWords: new Set(),
  }));
  assert.ok(textOf(restoredHtml).includes(`Day ${expectedDay} 암기`));
});

test('OPIc은 외운 질문 필터와 문항별 녹음을 분리한다', () => {
  const [first, second] = opicQuestions;
  setStorage({
    opic_mode: JSON.stringify('train'),
    opic_week: JSON.stringify('all'),
    opic_level: JSON.stringify('all'),
    opic_memorized_only: JSON.stringify(true),
    opic_status_filter: JSON.stringify('all'),
    opic_free_mode: JSON.stringify(true),
    kang_opic_memorized: JSON.stringify([first.id]),
  });
  const html = renderToStaticMarkup(React.createElement(OpicView, speechProps));
  const text = textOf(html);
  assert.ok(text.includes('외운 질문만 (1개)'));
  assert.ok(text.includes('1개질문'));
  assert.ok(text.includes(first.question));
  assert.equal(text.includes(second.question), false);

  const cardHtml = renderToStaticMarkup(React.createElement(OpicQuestionCard, {
    question: first,
    isExpanded: true,
    onToggleExpand() {},
    isMemorized: true,
    onToggleMemorized() {},
    onSpeak() {},
    isPlaying: false,
    playingText: null,
    isRecording: false,
    elapsedSec: 0,
    recordings: [
      { id: 'rec-first', questionId: first.id, blobUrl: 'blob:first', durationSec: 3, createdAt: 1 },
      { id: 'rec-second', questionId: second.id, blobUrl: 'blob:second', durationSec: 4, createdAt: 2 },
    ],
    onStartRecording() {},
    onStopRecording() {},
    onDeleteRecording() {},
  }));
  assert.ok(cardHtml.includes('blob:first'));
  assert.equal(cardHtml.includes('blob:second'), false);
  assert.ok(textOf(cardHtml).includes('외운 질문으로 표시됨'));

  setStorage({ opic_mode: JSON.stringify('test'), kang_opic_mock_history: JSON.stringify([]) });
  const testHtml = renderToStaticMarkup(React.createElement(OpicView, speechProps));
  assert.ok(textOf(testHtml).includes('실전 모의고사 설정'));
  assert.ok(textOf(testHtml).includes('질문 450개 중에서'));
});

test('단어 툴팁은 구두점을 제거한 정규 단어 ID로 사전과 SRS를 연결한다', () => {
  const sample = vocabData.find((item) => item.word.length >= 2 && /^[a-zA-Z]+$/.test(item.word)) ?? vocabData[1];
  const normalized = sample.word.toLowerCase();
  assert.equal(lookupWord(`"${sample.word}",`)?.word, normalized);
  assert.equal(lookupWord(`'${sample.word}'`)?.word, normalized);
  assert.equal(lookupWord('a'), null);
});

test('빈칸 선택지는 대소문자를 무시해도 중복되지 않고 정답을 포함한다', () => {
  const passage = readingPassages[0];
  const sentence = passage.passage.split(/(?<=[.!?])\s+/)[0];
  const allWords = passage.passage.split(/\s+/).map((word) => word.replace(/[^a-zA-Z']/g, '')).filter((word) => word.length >= 3);
  const originalRandom = Math.random;
  Math.random = () => 0.42;
  try {
    for (let index = 0; index < 100; index += 1) {
      const item = makeClozeItem(sentence, allWords);
      assert.ok(item);
      const normalized = item.options.map((option) => option.toLowerCase());
      assert.equal(new Set(normalized).size, normalized.length);
      assert.ok(normalized.includes(item.answer));
    }
    assert.equal(makeClozeItem(undefined, allWords), null);
  } finally {
    Math.random = originalRandom;
  }
});
