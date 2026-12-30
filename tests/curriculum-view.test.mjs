import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const originalLocalStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
let server;
let CurriculumView;
let curriculumPlans;

before(async () => {
  server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' });
  ({ CurriculumView } = await server.ssrLoadModule('/src/components/chapter/CurriculumView.tsx'));
  ({ curriculumPlans } = await server.ssrLoadModule('/src/data/curriculumData.ts'));
});

after(async () => {
  await server.close();
  if (originalLocalStorage) Object.defineProperty(globalThis, 'localStorage', originalLocalStorage);
  else delete globalThis.localStorage;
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

function renderView({ planId = '8weeks', completed = [], lastStudy = null } = {}) {
  setStorage({ [`curriculum_${planId}_completed`]: JSON.stringify(completed) });
  return renderToStaticMarkup(React.createElement(CurriculumView, {
    onSelectUnit() {},
    onOpenVocabDay() {},
    onShowHelp() {},
    onActivePlanChange() {},
    activePlanId: planId,
    lastStudy,
  }));
}

test('8주 로드맵은 다음 미완료 Day와 현재 주차만 기본으로 렌더링한다', () => {
  const plan = curriculumPlans.find((item) => item.id === '8weeks');
  const html = renderView({ completed: [1, 2, 3, 4, 5, 6, 7, 8] });
  const text = textOf(html);
  const nextDay = plan.days[8];
  const laterDay = plan.days[14];

  assert.ok(text.includes('다음 학습'));
  assert.ok(text.includes('DAY 09'));
  assert.ok(text.includes(nextDay.title));
  assert.ok(text.includes('8 / 56일 완료'));
  assert.ok(text.includes('Week 2'));
  assert.ok(text.includes('Day 8–14'));
  assert.equal(text.includes(laterDay.title), false);
  assert.equal((html.match(/<article/g) ?? []).length, 7);
  assert.ok(text.includes('전체 56일 보기'));
  assert.ok(text.includes('데이터 관리'));
  assert.equal(text.includes('JSON 파일로 내보내거나'), false);
});

test('마지막 학습 유닛이 있으면 해당 Day를 이어서 학습 카드로 우선한다', () => {
  const plan = curriculumPlans.find((item) => item.id === '8weeks');
  const html = renderView({
    completed: [1, 2, 3, 4, 5, 6, 7, 8],
    lastStudy: { chapterId: 'chapter-01', unitId: 'unit-03', label: '3형식 문장' },
  });
  const text = textOf(html);

  assert.ok(text.includes('이어서 학습하기'));
  assert.ok(text.includes('DAY 03'));
  assert.ok(text.includes(plan.days[2].title));
  assert.ok(text.includes('Day 1–7'));
  assert.equal(text.includes('DAY 09'), false);
  assert.equal((html.match(/<article/g) ?? []).length, 7);
});

test('모든 Day를 완료해도 마지막 주차의 복습 카드와 7개 행을 렌더링한다', () => {
  const plan = curriculumPlans.find((item) => item.id === '8weeks');
  const html = renderView({ completed: plan.days.map((day) => day.dayNumber) });
  const text = textOf(html);

  assert.ok(text.includes('전체 일정 완료 · 복습하기'));
  assert.ok(text.includes('DAY 56'));
  assert.ok(text.includes('56 / 56일 완료'));
  assert.ok(text.includes('100%'));
  assert.ok(text.includes('Day 50–56'));
  assert.equal((html.match(/<article/g) ?? []).length, 7);
});
