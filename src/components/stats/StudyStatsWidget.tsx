import React, { useState } from 'react';
import { Flame, Target, Clock, CheckCircle2, Pencil } from 'lucide-react';

interface LastDay {
  key: string;
  label: string;
  seconds: number;
}

interface StudyStatsWidgetProps {
  todaySeconds: number;
  todayPercent: number;
  goalAchieved: boolean;
  dailyGoalMinutes: number;
  onChangeGoal: (minutes: number) => void;
  streak: number;
  last7Days: LastDay[];
  totalSeconds: number;
}

function formatDuration(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const h = Math.floor(m / 60);
  if (h > 0) return `${h}시간 ${m % 60}분`;
  if (m > 0) return `${m}분`;
  return `${totalSec}초`;
}

export const StudyStatsWidget: React.FC<StudyStatsWidgetProps> = ({
  todaySeconds,
  todayPercent,
  goalAchieved,
  dailyGoalMinutes,
  onChangeGoal,
  streak,
  last7Days,
  totalSeconds,
}) => {
  const [editing, setEditing] = useState(false);
  const [goalInput, setGoalInput] = useState(String(dailyGoalMinutes));
  const maxSeconds = Math.max(...last7Days.map((d) => d.seconds), 60);

  const saveGoal = () => {
    const n = parseInt(goalInput, 10);
    if (!isNaN(n) && n > 0 && n <= 600) {
      onChangeGoal(n);
      setEditing(false);
    }
  };

  return (
    <section className="space-y-4" aria-labelledby="study-rhythm-title">
      <div className="flex flex-wrap items-end justify-between gap-2 px-1">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand">Your rhythm</p>
          <h2 id="study-rhythm-title" className="mt-1 text-xl font-extrabold tracking-[-0.025em] text-ink sm:text-2xl">학습 리듬</h2>
        </div>
        <p className="text-sm text-muted">총 누적 학습 <strong className="font-extrabold text-ink">{formatDuration(totalSeconds)}</strong></p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="surface-card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-muted">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-soft text-brand"><Clock className="h-4 w-4" /></span>
              오늘 학습
            </div>
            {goalAchieved && (
              <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-extrabold text-emerald-700">
                <CheckCircle2 className="h-3 w-3" />목표 달성
              </span>
            )}
          </div>
          <div className="mt-5 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold tracking-[-0.04em] text-ink">{formatDuration(todaySeconds)}</span>
            <span className="text-xs font-semibold text-faint">/ {dailyGoalMinutes}분</span>
          </div>
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-subtle">
            <div
              className={`h-full rounded-full transition-all duration-500 ${goalAchieved ? 'bg-emerald-500' : 'bg-brand'}`}
              style={{ width: `${Math.min(todayPercent, 100)}%` }}
            />
          </div>
          <div className="mt-3 flex min-h-7 items-center justify-between gap-2">
            <span className="text-xs font-bold text-muted">{todayPercent}% 달성</span>
            {editing ? (
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  min={1}
                  max={600}
                  value={goalInput}
                  onChange={(e) => setGoalInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && saveGoal()}
                  className="w-16 rounded-lg border border-line bg-surface px-2 py-1 text-xs font-bold text-ink"
                  aria-label="하루 목표 학습 시간(분)"
                  autoFocus
                />
                <button onClick={saveGoal} className="rounded-lg px-2 py-1 text-xs font-bold text-brand hover:bg-brand-soft">저장</button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setGoalInput(String(dailyGoalMinutes));
                  setEditing(true);
                }}
                className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-faint hover:bg-subtle hover:text-brand"
              >
                <Pencil className="h-3 w-3" />목표 수정
              </button>
            )}
          </div>
        </div>

        <div className="surface-card p-5 sm:p-6">
          <div className="flex items-center gap-2 text-xs font-bold text-muted">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50 text-amber-600"><Flame className="h-4 w-4" /></span>
            연속 학습
          </div>
          <div className="mt-5 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold tracking-[-0.04em] text-ink">{streak}</span>
            <span className="text-xs font-semibold text-faint">일 연속</span>
          </div>
          <p className="mt-4 min-h-10 text-sm leading-5 text-muted">
            {streak > 0 ? '꾸준함이 실력입니다. 오늘도 가볍게 이어가세요.' : '오늘 첫 학습을 시작하면 연속 기록이 시작됩니다.'}
          </p>
          <div className="mt-3 border-t border-line pt-3 text-xs font-semibold text-faint">하루 10분도 충분한 시작입니다.</div>
        </div>

        <div className="surface-card p-5 sm:p-6">
          <div className="flex items-center gap-2 text-xs font-bold text-muted">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-soft text-brand"><Target className="h-4 w-4" /></span>
            최근 7일
          </div>
          <div className="mt-5 flex h-[74px] items-end justify-between gap-2">
            {last7Days.map((d) => {
              const height = d.seconds > 0 ? Math.max(8, Math.round((d.seconds / maxSeconds) * 100)) : 4;
              const isToday = d.key === last7Days[last7Days.length - 1].key;
              return (
                <div key={d.key} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <div className="flex h-14 w-full items-end overflow-hidden rounded-md bg-subtle" title={`${d.key}: ${formatDuration(d.seconds)}`}>
                    <div className={`w-full rounded-md transition-all ${isToday ? 'bg-brand' : 'bg-slate-300 dark:bg-slate-600'}`} style={{ height: `${height}%` }} />
                  </div>
                  <span className={`text-[10px] font-bold ${isToday ? 'text-brand' : 'text-faint'}`}>{d.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
