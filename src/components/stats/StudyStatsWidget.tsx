import React, { useState } from 'react';
import { ArrowRight, Bookmark, CalendarClock, CheckCircle2, Pencil, Target, X } from 'lucide-react';

interface WeekDay {
  key: string;
  label: string;
  seconds: number;
  isToday?: boolean;
  isFuture?: boolean;
}

interface StudyStatsWidgetProps {
  dailyGoalMinutes: number;
  onChangeGoal: (minutes: number) => void;
  weekDays: WeekDay[];
  previousWeekSeconds: number;
  totalSeconds: number;
  dueReviewCount: number;
  bookmarkCount: number;
  onOpenReview: () => void;
  onOpenBookmarks: () => void;
}

function formatDuration(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const h = Math.floor(m / 60);
  if (h > 0) return `${h}시간 ${m % 60}분`;
  if (m > 0) return `${m}분`;
  return `${totalSec}초`;
}

export const StudyStatsWidget: React.FC<StudyStatsWidgetProps> = ({
  dailyGoalMinutes,
  onChangeGoal,
  weekDays,
  previousWeekSeconds,
  totalSeconds,
  dueReviewCount,
  bookmarkCount,
  onOpenReview,
  onOpenBookmarks,
}) => {
  const [editing, setEditing] = useState(false);
  const [goalInput, setGoalInput] = useState(String(dailyGoalMinutes));
  const weekSeconds = weekDays.reduce((sum, day) => sum + day.seconds, 0);
  const weekMinutes = Math.floor(weekSeconds / 60);
  const weeklyGoalMinutes = dailyGoalMinutes * 7;
  const maxSeconds = Math.max(...weekDays.map((day) => day.seconds), 60);
  const changePercent = previousWeekSeconds > 0
    ? Math.round(((weekSeconds - previousWeekSeconds) / previousWeekSeconds) * 100)
    : null;

  const cancelGoalEdit = () => {
    setGoalInput(String(dailyGoalMinutes));
    setEditing(false);
  };

  const saveGoal = () => {
    const nextGoal = Number.parseInt(goalInput, 10);
    if (Number.isFinite(nextGoal) && nextGoal > 0 && nextGoal <= 600) {
      onChangeGoal(nextGoal);
      setEditing(false);
    }
  };

  return (
    <section className="grid gap-4 lg:grid-cols-2" aria-label="학습 통계와 스마트 복습">
      <div className="surface-card p-5 sm:p-6" aria-labelledby="weekly-stats-title">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand">
              <Target className="h-3.5 w-3.5" />This week
            </p>
            <h2 id="weekly-stats-title" className="mt-1.5 text-lg font-extrabold tracking-[-0.025em] text-ink">이번 주 학습 통계</h2>
          </div>
          {editing ? (
            <div className="flex items-center gap-1">
              <input
                type="number"
                min={1}
                max={600}
                value={goalInput}
                onChange={(event) => setGoalInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') saveGoal();
                  if (event.key === 'Escape') cancelGoalEdit();
                }}
                className="w-20 rounded-xl border border-line bg-surface px-2.5 py-2 text-xs font-bold tabular-nums text-ink"
                aria-label="하루 목표 학습 시간(분)"
                autoFocus
              />
              <button onClick={saveGoal} className="rounded-xl px-2.5 py-2 text-xs font-bold text-brand hover:bg-brand-soft">저장</button>
              <button onClick={cancelGoalEdit} className="flex h-8 w-8 items-center justify-center rounded-xl text-faint hover:bg-subtle hover:text-ink" aria-label="목표 수정 취소">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setGoalInput(String(dailyGoalMinutes));
                setEditing(true);
              }}
              className="secondary-button !px-3 !py-2 text-xs"
            >
              <Pencil className="h-3.5 w-3.5" />목표 수정
            </button>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-baseline gap-2">
          <span className="text-4xl font-extrabold tabular-nums tracking-[-0.045em] text-ink">{weekMinutes}</span>
          <span className="text-xl font-bold tabular-nums text-faint">/ {weeklyGoalMinutes}</span>
          <span className="text-xs font-bold text-muted">분 · 주간 목표</span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
          <span className={`inline-flex items-center gap-1 font-bold ${changePercent !== null && changePercent < 0 ? 'text-danger' : 'text-success'}`}>
            {changePercent !== null && changePercent >= 0 && <CheckCircle2 className="h-3.5 w-3.5" />}
            {changePercent === null ? '지난주 비교 기록 없음' : `지난주 대비 ${changePercent > 0 ? '+' : ''}${changePercent}%`}
          </span>
          <span className="text-faint">하루 목표 {dailyGoalMinutes}분</span>
        </div>

        <div className="mt-6 flex h-28 items-end justify-between gap-2" aria-label="월요일부터 일요일까지 학습 시간">
          {weekDays.map((day) => {
            const height = day.seconds > 0 ? Math.max(8, Math.round((day.seconds / maxSeconds) * 100)) : 4;
            return (
              <div key={day.key} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="flex h-20 w-full items-end overflow-hidden rounded-xl bg-subtle p-1" title={`${day.key}: ${formatDuration(day.seconds)}`}>
                  <div
                    className={`w-full rounded-lg transition-all ${day.isToday ? 'bg-brand' : 'bg-faint opacity-40'} ${day.isFuture ? 'opacity-20' : ''}`}
                    style={{ height: `${height}%` }}
                  />
                </div>
                <span className={`text-[10px] font-bold ${day.isToday ? 'text-brand' : 'text-faint'}`}>{day.label}</span>
              </div>
            );
          })}
        </div>
        <p className="mt-4 border-t border-line pt-3 text-xs font-semibold text-faint">총 누적 학습 <strong className="font-extrabold tabular-nums text-ink">{formatDuration(totalSeconds)}</strong></p>
      </div>

      <div className="surface-card flex flex-col p-5 sm:p-6" aria-labelledby="smart-review-title">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand">
              <CalendarClock className="h-3.5 w-3.5" />Smart review
            </p>
            <h2 id="smart-review-title" className="mt-1.5 text-lg font-extrabold tracking-[-0.025em] text-ink">스마트 복습</h2>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <CalendarClock className="h-5 w-5" strokeWidth={1.7} />
          </span>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted">망각곡선에 따라 오늘 다시 볼 문장, 오답, 단어만 모았습니다.</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-warning-line bg-warning-soft p-4">
            <span className="text-[11px] font-bold text-warning">복습 예정</span>
            <p className="mt-2 text-2xl font-extrabold tabular-nums text-warning">{dueReviewCount}<span className="ml-1 text-xs font-bold">개</span></p>
          </div>
          <button onClick={onOpenBookmarks} className="rounded-2xl border border-line bg-brand-soft p-4 text-left transition-colors hover:border-brand">
            <span className="flex items-center gap-1 text-[11px] font-bold text-brand"><Bookmark className="h-3 w-3" />북마크</span>
            <p className="mt-2 text-2xl font-extrabold tabular-nums text-ink">{bookmarkCount}<span className="ml-1 text-xs font-bold text-muted">개</span></p>
          </button>
        </div>
        <button onClick={onOpenReview} className="primary-button mt-6 w-full justify-between">
          지금 복습하기<ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
