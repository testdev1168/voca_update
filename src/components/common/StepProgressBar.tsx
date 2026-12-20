// 스텝업 진행 표시 공통 컴포넌트: 단계별 진행률 바 + 다음 단계 안내
import React from 'react';
import { Lock, Unlock, CheckCircle2, ChevronRight, Trophy } from 'lucide-react';

export interface StepInfo {
  id: string;
  label: string;        // 예: 'Step 1', '초등', '1주차'
  title: string;      // 예: '쉬운セット', '중등 단어'
  total: number;       // 전체 개수
  done: number;        // 완료 개수
  unlocked: boolean;   //解放 여부 (이전 단계 80% 이상 완료 시 true)
  isCurrent: boolean;  // 현재 선택된 단계
}

interface StepProgressBarProps {
  steps: StepInfo[];
  onSelectStep: (stepId: string) => void;
  accentColor?: string;
  compact?: boolean;
  freeMode?: boolean;           // true면 80% 잠금 없이 모든 단계解放
  onToggleFreeMode?: () => void; // 자유 모드 토글 핸들러
}

const colorMap: Record<string, { bar: string; text: string; bg: string; border: string; activeBg: string }> = {
  sky:     { bar: 'bg-sky-500',    text: 'text-sky-700',    bg: 'bg-sky-50',    border: 'border-sky-200',    activeBg: 'bg-sky-600 text-white' },
  emerald: { bar: 'bg-emerald-500', text: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200', activeBg: 'bg-emerald-600 text-white' },
  amber:   { bar: 'bg-amber-500',   text: 'text-amber-700',  bg: 'bg-amber-50',   border: 'border-amber-200',   activeBg: 'bg-amber-600 text-white' },
  purple:  { bar: 'bg-purple-500', text: 'text-purple-700', bg: 'bg-purple-50',  border: 'border-purple-200',  activeBg: 'bg-purple-600 text-white' },
  indigo:  { bar: 'bg-indigo-500', text: 'text-indigo-700', bg: 'bg-indigo-50',  border: 'border-indigo-200',  activeBg: 'bg-indigo-600 text-white' },
  rose:    { bar: 'bg-rose-500',   text: 'text-rose-700',   bg: 'bg-rose-50',   border: 'border-rose-200',   activeBg: 'bg-rose-600 text-white' },
};

export const StepProgressBar: React.FC<StepProgressBarProps> = ({
  steps,
  onSelectStep,
  accentColor = 'indigo',
  compact = false,
  freeMode = false,
  onToggleFreeMode,
}) => {
  const c = colorMap[accentColor] ?? colorMap.indigo;
  const allDone = steps.every((s) => s.done >= s.total || s.total === 0);

  // 자유 모드가 켜져 있으면 모든 단계解放
  const effectiveSteps = steps.map((s) => ({ ...s, unlocked: freeMode ? true : s.unlocked }));

  return (
    <div className={`${compact ? 'space-y-2' : 'space-y-3'}`}>
      {/* 헤더 행: 타이틀 + 자유 모드 토글 */}
      {onToggleFreeMode && (
        <div className="flex items-center justify-end">
          <button
            onClick={onToggleFreeMode}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black transition-all border ${
              freeMode
                ? 'bg-amber-100 border-amber-400 text-amber-700'
                : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-600'
            }`}
            title="켜면 80% 완료 조건 없이 모든 단계를 바로 열 수 있습니다"
          >
            <Unlock className={`w-3 h-3 ${freeMode ? 'text-amber-600' : ''}`} />
            자유 학습 모드 {freeMode ? 'ON' : 'OFF'}
          </button>
        </div>
      )}

      {/* 전체 완료 축하 메시지 */}
      {allDone && steps.length > 0 && (
        <div className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl ${c.bg} border ${c.border}`}>
          <Trophy className={`w-5 h-5 ${c.text}`} />
          <span className={`text-sm font-black ${c.text}`}>모든 단계를 완료했습니다! 🎉</span>
        </div>
      )}

      {/* 단계별 바 */}
      <div className="flex flex-col gap-2">
        {effectiveSteps.map((step, idx) => {
          const percent = step.total > 0 ? Math.round((step.done / step.total) * 100) : 0;
          const isComplete = step.total > 0 && step.done >= step.total;
          const nextLocked = !step.unlocked;

          return (
            <button
              key={step.id}
              onClick={() => step.unlocked && onSelectStep(step.id)}
              disabled={!step.unlocked}
              className={`relative flex items-center gap-3 px-3.5 py-2.5 rounded-2xl border-2 transition-all text-left ${
                step.isCurrent
                  ? `${c.activeBg} border-transparent shadow-md`
                  : step.unlocked
                    ? `bg-white ${c.border} hover:shadow-sm cursor-pointer`
                    : 'bg-slate-50 border-slate-200 cursor-not-allowed opacity-70'
              }`}
            >
              {/* 단계 번호/아이콘 */}
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                isComplete ? 'bg-emerald-500 text-white' : step.isCurrent ? 'bg-white/20 text-white' : step.unlocked ? c.bg + ' ' + c.text : 'bg-slate-200 text-slate-400'
              }`}>
                {isComplete ? <CheckCircle2 className="w-4.5 h-4.5 w-5 h-5" /> : nextLocked ? <Lock className="w-4 h-4" /> : <span className="text-sm font-black">{idx + 1}</span>}
              </div>

              {/* 라벨 + 진행률 */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-sm font-black truncate ${step.isCurrent ? 'text-white' : nextLocked ? 'text-slate-400' : 'text-slate-700'}`}>
                    {step.label} · {step.title}
                  </span>
                  <span className={`text-xs font-bold shrink-0 ${step.isCurrent ? 'text-white/80' : nextLocked ? 'text-slate-400' : c.text}`}>
                    {step.done}/{step.total} ({percent}%)
                  </span>
                </div>
                {/* 진행률 바 */}
                <div className={`mt-1.5 w-full rounded-full h-2 overflow-hidden ${step.isCurrent ? 'bg-white/20' : 'bg-slate-100'}`}>
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${isComplete ? 'bg-emerald-500' : step.isCurrent ? 'bg-white' : c.bar}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>

              {/* 다음 단계 화살표 */}
              {step.unlocked && !step.isCurrent && (
                <ChevronRight className={`w-4 h-4 shrink-0 ${step.isCurrent ? 'text-white/60' : 'text-slate-300'}`} />
              )}
              {nextLocked && !freeMode && (
                <span className="text-[10px] font-bold text-slate-400 shrink-0">이전 단계 80% 완료 시解放</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// 다음 미완료 항목 찾기 헬퍼
export function findNextUndone<T extends { id: string }>(items: T[], doneIds: Set<string>): T | null {
  return items.find((item) => !doneIds.has(item.id)) ?? null;
}
