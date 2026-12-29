import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { exportBackup, importBackup } from '../src/utils/backup.ts';
import { getAppStorageKeys, isAppStorageKey } from '../src/utils/storage.ts';

class MemoryStorage {
  constructor() {
    this.values = new Map();
  }

  get length() {
    return this.values.size;
  }

  key(index) {
    return [...this.values.keys()][index] ?? null;
  }

  getItem(key) {
    return this.values.has(key) ? this.values.get(key) : null;
  }

  setItem(key, value) {
    this.values.set(String(key), String(value));
  }

  removeItem(key) {
    this.values.delete(key);
  }

  clear() {
    this.values.clear();
  }
}

beforeEach(() => {
  globalThis.localStorage = new MemoryStorage();
});

test('앱 저장 키만 백업 및 초기화 대상으로 선택한다', () => {
  const keys = [
    'kang_view',
    'curriculum_4weeks_completed',
    'reading_answers',
    'listening_mode',
    'opic_week',
    'vocab_status_v2',
    'vocab_day_migration_version',
    'search_query',
    'memorized_words',
  ];
  keys.forEach((key) => localStorage.setItem(key, 'value'));
  localStorage.setItem('unrelated_key', 'keep');

  assert.deepEqual(new Set(getAppStorageKeys()), new Set(keys));
  assert.equal(isAppStorageKey('unrelated_key'), false);
});

test('버전 2 백업은 raw 문자열과 JSON 문자열을 그대로 왕복한다', () => {
  const values = {
    kang_view: 'reading',
    kang_theme: 'dark',
    kang_grammar_progress: '["sentence-1"]',
    vocab_status_v2: '{"elem-1":"known"}',
    curriculum_4weeks_completed: '[1,2]',
    reading_answers: '{"r1":0}',
    listening_mode: '"cloze"',
    opic_week: '2',
    search_query: 'hello',
    memorized_words: '["elem-1"]',
  };
  Object.entries(values).forEach(([key, value]) => localStorage.setItem(key, value));
  localStorage.setItem('unrelated_key', 'keep');

  const backup = JSON.parse(exportBackup());
  assert.equal(backup.version, 2);
  assert.deepEqual(backup.data, values);
  assert.equal(backup.data.unrelated_key, undefined);

  localStorage.clear();
  const result = importBackup(JSON.stringify(backup));
  assert.deepEqual(result, { success: true, count: Object.keys(values).length });
  Object.entries(values).forEach(([key, value]) => {
    assert.equal(localStorage.getItem(key), value);
  });
  assert.equal(localStorage.getItem('unrelated_key'), null);
});

test('기존 버전 1 백업의 raw 키와 JSON 값을 복원한다', () => {
  const legacy = {
    app: 'voca-grammer',
    version: 1,
    data: {
      kang_view: 'reading',
      kang_theme: 'dark',
      kang_chapter: 'chapter-02',
      kang_unit: 'unit-03',
      kang_onboarded: 1,
      kang_grammar_progress: ['sentence-1'],
      kang_speech_rate: 1.2,
    },
  };

  const result = importBackup(JSON.stringify(legacy));
  assert.deepEqual(result, { success: true, count: 7 });
  assert.equal(localStorage.getItem('kang_view'), 'reading');
  assert.equal(localStorage.getItem('kang_theme'), 'dark');
  assert.equal(localStorage.getItem('kang_chapter'), 'chapter-02');
  assert.equal(localStorage.getItem('kang_unit'), 'unit-03');
  assert.equal(localStorage.getItem('kang_onboarded'), '1');
  assert.equal(localStorage.getItem('kang_grammar_progress'), '["sentence-1"]');
  assert.equal(localStorage.getItem('kang_speech_rate'), '1.2');
});

test('잘못된 버전 2 데이터는 저장소를 변경하지 않고 거부한다', () => {
  localStorage.setItem('kang_view', 'home');
  const backup = {
    app: 'voca-grammer',
    version: 2,
    data: { kang_view: ['reading'] },
  };

  const result = importBackup(JSON.stringify(backup));
  assert.equal(result.success, false);
  assert.equal(localStorage.getItem('kang_view'), 'home');
});
