import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countAnsweredQuestions } from '../src/utils/reading.ts';
import { getDueSrsWords, getSrsWordId } from '../src/utils/srs.ts';
import { BEFORE_INSTALL_PROMPT_EVENT } from '../src/utils/pwa.ts';

test('독해 답안 수는 현재 지문 문항만 계산한다', () => {
  const questions = [{ id: 'q1' }, { id: 'q2' }, { id: 'q3' }];
  const answers = { q1: 0, q2: null, q3: undefined, other: 2 };

  assert.equal(countAnsweredQuestions(questions, answers), 1);
  assert.equal(countAnsweredQuestions(questions, { ...answers, q2: 1, q3: 2 }), 3);
});

test('SRS 단어는 기존 단어 ID 기준으로 due 항목만 선택한다', () => {
  const words = [
    { word: 'apple', meaning: '사과', addedAt: 1 },
    { word: 'banana', meaning: '바나나', addedAt: 2 },
  ];
  const dueIds = new Set([getSrsWordId('apple')]);

  assert.equal(getSrsWordId('apple'), 'word-apple');
  assert.deepEqual(getDueSrsWords(words, dueIds), [words[0]]);
  assert.deepEqual(getDueSrsWords(words, new Set()), []);
});

test('PWA 설치 이벤트는 표준 이벤트명을 사용한다', () => {
  assert.equal(BEFORE_INSTALL_PROMPT_EVENT, 'beforeinstallprompt');
});
