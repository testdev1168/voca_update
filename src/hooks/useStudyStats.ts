// 학습 통계 훅: 일별 학습 시간 기록, 연속 학습일(스트릭), 일일 목표 관리
import { useState, useEffect, useCallback, useMemo } from 'react';
import { StudyLog } from '../types';

const LOG_KEY = 'kang_grammar_study_log';
const GOAL_KEY = 'kang_grammar_daily_goal_minutes';

// 로컬 기준 'YYYY-MM-DD' 키 생성
export function dateKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function startOfWeek(date: Date): Date {
  const monday = new Date(date);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return monday;
}

export function useStudyStats() {
  const [studyLog, setStudyLog] = useState<StudyLog>(() => {
    try {
      const saved = localStorage.getItem(LOG_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(GOAL_KEY);
      return saved ? Number(JSON.parse(saved)) : 10;
    } catch {
      return 10;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOG_KEY, JSON.stringify(studyLog));
    } catch (e) {
      console.error(e);
    }
  }, [studyLog]);

  useEffect(() => {
    try {
      localStorage.setItem(GOAL_KEY, JSON.stringify(dailyGoalMinutes));
    } catch (e) {
      console.error(e);
    }
  }, [dailyGoalMinutes]);

  // 초 단위 학습 시간 가산
  const addStudySeconds = useCallback((seconds: number) => {
    if (seconds <= 0) return;
    setStudyLog((prev) => {
      const key = dateKey();
      return { ...prev, [key]: (prev[key] ?? 0) + Math.round(seconds) };
    });
  }, []);

  const todayKey = dateKey();
  const todaySeconds = studyLog[todayKey] ?? 0;
  const goalSeconds = dailyGoalMinutes * 60;
  const todayPercent = todaySeconds <= 0 ? 0 : (goalSeconds > 0 ? Math.min(100, Math.round((todaySeconds / goalSeconds) * 100)) : 0);
  const goalAchieved = todaySeconds >= goalSeconds;

  // 연속 학습일 계산: 오늘을 포함해 어제까지 끊기지 않고 학습했는지
  const streak = useMemo(() => {
    let count = 0;
    const cursor = new Date();
    // 오늘 학습 기록이 없으면 오늘을 건너뛰고 어제부터 센다.
    // '오늘을 포함해 연속된 날짜 중 하나라도 기록이 있는 날의 수'로 계산한다.
    while (true) {
      const key = dateKey(cursor);
      if ((studyLog[key] ?? 0) > 0) {
        count++;
        cursor.setDate(cursor.getDate() - 1);
      } else {
    // 오늘 기록이 없는경우는 오늘을 건너뛰고 어제부터 센다 (아직 오늘 기록이 없을 때 스트릭 유지 표시용)
        if (key === todayKey) {
          cursor.setDate(cursor.getDate() - 1);
          continue;
        }
        break;
      }
    }
    return count;
  }, [studyLog, todayKey]);

  // 최근 7일 학습 시간 (그래프용)
  const last7Days = useMemo(() => {
    const result: { key: string; label: string; seconds: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = dateKey(d);
      const dayLabel = ['일', '월', '화', '수', '목', '금', '토'][d.getDay()];
      result.push({ key, label: dayLabel, seconds: studyLog[key] ?? 0 });
    }
    return result;
  }, [studyLog]);

  const weekDays = useMemo(() => {
    const monday = startOfWeek(new Date());
    const labels = ['월', '화', '수', '목', '금', '토', '일'];
    return labels.map((label, index) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      const key = dateKey(date);
      return {
        key,
        label,
        seconds: studyLog[key] ?? 0,
        isToday: key === todayKey,
        isFuture: key > todayKey,
      };
    });
  }, [studyLog, todayKey]);

  const previousWeekSeconds = useMemo(() => {
    const previousMonday = startOfWeek(new Date());
    previousMonday.setDate(previousMonday.getDate() - 7);
    let seconds = 0;
    for (let index = 0; index < 7; index++) {
      const date = new Date(previousMonday);
      date.setDate(previousMonday.getDate() + index);
      seconds += studyLog[dateKey(date)] ?? 0;
    }
    return seconds;
  }, [studyLog]);

  const totalSeconds = useMemo(
    () => Object.values(studyLog).reduce((a, b) => a + b, 0),
    [studyLog]
  );

  return {
    studyLog,
    addStudySeconds,
    todayKey,
    todaySeconds,
    dailyGoalMinutes,
    setDailyGoalMinutes,
    goalSeconds,
    todayPercent,
    goalAchieved,
    streak,
    last7Days,
    weekDays,
    previousWeekSeconds,
    totalSeconds,
  };
}
