// 학습 통계 위젯: 오늘 학습 시간/목표 달성률, 연속 학습일(스트릭), 최근 7일 그래프, 목표 시간 설정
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
  return `${m}분`;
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
    <div className="grid sm:grid-cols-3 gap-3">
      {/* 오늘 학습 + 목표 */}
      <div className="rounded-3xl bg-white border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wide">
            <Clock className="w-3.5 h-3.5 text-indigo-500" />
            오늘 학습
          </div>
          {goalAchieved && (
            <span className="flex items-center gap-1 text-[10px] font-black text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              <CheckCircle2 className="w-3 h-3" />
              목표 달성
            </span>
          )}
        </div>
        <div className="mt-2 flex items-baseline gap-1.5">
          <span className="text-2xl font-black text-slate-900">{formatDuration(todaySeconds)}</span>
          <span className="text-xs text-slate-400 font-semibold">/ 목표 {dailyGoalMinutes}분</span>
        </div>
        <div className="mt-2.5 w-full bg-slate-100 rounded-full h-2 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              goalAchieved ? 'bg-emerald-500' : 'bg-gradient-to-r from-indigo-500 to-blue-400'
            }`}
            style={{ width: `${todayPercent}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400">{todayPercent}% 달성</span>
          {editing ? (
            <div className="flex items-center gap-1">
              <input
                type="number"
                min={1}
                max={600}
                value={goalInput}
                onChange={(e) => setGoalInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && saveGoal()}
                className="w-14 px-1.5 py-0.5 rounded-lg border border-indigo-300 text-[11px] font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                autoFocus
              />
              <button
                onClick={saveGoal}
                className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 px-1.5 py-0.5"
              >
                저장
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setGoalInput(String(dailyGoalMinutes));
                setEditing(true);
              }}
              className="flex items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-indigo-600 transition-colors"
            >
              <Pencil className="w-3 h-3" />
              목표 수정
            </button>
          )}
        </div>
      </div>

      {/* 스트릭 */}
      <div className="rounded-3xl bg-white border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wide">
          <Flame className={`w-3.5 h-3.5 ${streak > 0 ? 'text-rose-500' : 'text-slate-300'}`} />
          연속 학습
        </div>
        <div className="mt-2 flex items-baseline gap-1.5">
          <span className={`text-2xl font-black ${streak > 0 ? 'text-rose-500' : 'text-slate-300'}`}>
            {streak}
          </span>
          <span className="text-xs text-slate-400 font-semibold">일 연속</span>
        </div>
        <p className="mt-2 text-[10px] text-slate-400 leading-relaxed">
          {streak > 0
            ? '꾸준함이 실력입니다. 오늘도 1분만 학습해 스트릭을 이어가세요!'
            : '오늘 첫 학습을 시작하면 스트릭이 1일부터 시작됩니다.'}
        </p>
        <div className="mt-2 text-[10px] font-bold text-slate-400">
          총 누적 학습: <span className="text-slate-600">{formatDuration(totalSeconds)}</span>
        </div>
      </div>

      {/* 최근 7일 그래프 */}
      <div className="rounded-3xl bg-white border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wide">
          <Target className="w-3.5 h-3.5 text-blue-500" />
          최근 7일
        </div>
        <div className="mt-3 flex items-end justify-between gap-1.5 h-16">
          {last7Days.map((d) => {
            const height = Math.max(4, Math.round((d.seconds / maxSeconds) * 60));
            const isToday = d.key === last7Days[last7Days.length - 1].key;
            return (
              <div key={d.key} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className={`w-full rounded-t-md transition-all ${isToday ? 'bg-indigo-500' : 'bg-slate-200'}`}
                  style={{ height: `${height}%` }}
                  title={`${d.key}: ${formatDuration(d.seconds)}`}
                />
                <span className={`text-[9px] font-bold ${isToday ? 'text-indigo-600' : 'text-slate-400'}`}>
                  {d.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
