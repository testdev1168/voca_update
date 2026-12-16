// SRS 간격 반복 복습 훅: 북마크/오답 항목에 복습 예정일을 부여하고 단계를 관리한다
import { useState, useEffect, useCallback } from 'react';
import { ReviewSchedule, SRS_INTERVALS_DAYS } from '../types';

const REVIEW_KEY = 'kang_grammar_review_schedule';

const DAY_MS = 24 * 60 * 60 * 1000;

export function useReview() {
  const [schedule, setSchedule] = useState<ReviewSchedule>(() => {
    try {
      const saved = localStorage.getItem(REVIEW_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(REVIEW_KEY, JSON.stringify(schedule));
    } catch (e) {
      console.error(e);
    }
  }, [schedule]);

  // 항목을 복습 목록에 등록 (처음엔 1일 후 복습)
  const registerReview = useCallback((id: string) => {
    setSchedule((prev) => {
      if (prev[id]) return prev;
      return { ...prev, [id]: { nextAt: Date.now() + SRS_INTERVALS_DAYS[0] * DAY_MS, stage: 0 } };
    });
  }, []);

  // 복습 완료 처리: 다음 단계로 이동, 마지막 단계 이후면 목록에서 제거
  const completeReview = useCallback((id: string) => {
    setSchedule((prev) => {
      const item = prev[id];
      if (!item) return prev;
      const nextStage = item.stage + 1;
      if (nextStage >= SRS_INTERVALS_DAYS.length) {
        const { [id]: _removed, ...rest } = prev;
        return rest;
      }
      return {
        ...prev,
        [id]: { nextAt: Date.now() + SRS_INTERVALS_DAYS[nextStage] * DAY_MS, stage: nextStage },
      };
    });
  }, []);

  // 복습 등록 해제 (북마크 해제/오답 제거 시 함께 호출)
  const removeReview = useCallback((id: string) => {
    setSchedule((prev) => {
      if (!prev[id]) return prev;
      const { [id]: _removed, ...rest } = prev;
      return rest;
    });
  }, []);

  const getReviewInfo = useCallback(
    (id: string) => schedule[id] ?? null,
    [schedule]
  );

  // 오늘(현재 시각 기준) 복습 예정인 항목 id 목록
  const dueReviewIds = useCallback(() => {
    const now = Date.now();
    return Object.entries(schedule)
      .filter(([, item]) => item.nextAt <= now)
      .map(([id]) => id);
  }, [schedule]);

  const dueCount = dueReviewIds().length;

  return {
    schedule,
    registerReview,
    completeReview,
    removeReview,
    getReviewInfo,
    dueReviewIds,
    dueCount,
  };
}
