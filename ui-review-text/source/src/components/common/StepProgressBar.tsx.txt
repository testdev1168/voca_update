import React from 'react';
import { Lock, Unlock, CheckCircle2, ChevronRight, Trophy } from 'lucide-react';

export interface StepInfo {
  id: string;
  label: string;
  title: string;
  total: number;
  done: number;
  unlocked: boolean;
  isCurrent: boolean;
}

interface StepProgressBarProps {
  steps: StepInfo[];
  onSelectStep: (stepId: string) => void;
  accentColor?: string;
  compact?: boolean;
  freeMode?: boolean;
  onToggleFreeMode?: () => void;
}

export const StepProgressBar: React.FC<StepProgressBarProps> = ({
  steps,
  onSelectStep,
  compact = false,
  freeMode = false,
  onToggleFreeMode,
}) => {
  const allDone = steps.every((step) => step.done >= step.total || step.total === 0);
  const effectiveSteps = steps.map((step) => ({ ...step, unlocked: freeMode ? true : step.unlocked }));

  return (
    <div className={compact ? 'space-y-2' : 'space-y-3'}>
      {onToggleFreeMode && (
        <div className="flex items-center justify-end">
          <button
            onClick={onToggleFreeMode}
            className={`secondary-button !px-3 !py-1.5 text-[11px] ${freeMode ? '!border-brand !bg-brand-soft !text-brand' : ''}`}
            title="켜면 80% 완료 조건 없이 모든 단계를 바로 열 수 있습니다"
            aria-pressed={freeMode}
          >
            <Unlock className="h-3.5 w-3.5" />
            자유 학습 모드 {freeMode ? 'ON' : 'OFF'}
          </button>
        </div>
      )}

      {allDone && steps.length > 0 && (
        <div className="flex items-center gap-2 rounded-2xl border border-brand bg-brand-soft px-4 py-3 text-brand">
          <Trophy className="h-5 w-5" />
          <span className="text-sm font-extrabold">모든 단계를 완료했습니다.</span>
        </div>
      )}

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
              className={`relative flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all ${step.isCurrent ? 'border-[#5146e5] bg-[#5146e5] text-white shadow-soft' : step.unlocked ? 'border-line bg-surface hover:border-brand hover:shadow-soft' : 'cursor-not-allowed border-line bg-subtle opacity-65'}`}
            >
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${isComplete ? 'bg-emerald-500 text-white' : step.isCurrent ? 'bg-white/15 text-white' : step.unlocked ? 'bg-brand-soft text-brand' : 'bg-subtle text-faint'}`}>
                {isComplete ? <CheckCircle2 className="h-5 w-5" /> : nextLocked ? <Lock className="h-4 w-4" /> : <span className="text-sm font-extrabold">{idx + 1}</span>}
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className={`truncate text-sm font-extrabold ${step.isCurrent ? 'text-white' : nextLocked ? 'text-faint' : 'text-ink'}`}>{step.label} · {step.title}</span>
                  <span className={`shrink-0 text-xs font-bold tabular-nums ${step.isCurrent ? 'text-indigo-100' : nextLocked ? 'text-faint' : 'text-muted'}`}>{step.done}/{step.total} · {percent}%</span>
                </span>
                <span className={`mt-2 block h-1.5 w-full overflow-hidden rounded-full ${step.isCurrent ? 'bg-white/20' : 'bg-subtle'}`}>
                  <span className={`block h-full rounded-full transition-all duration-500 ${isComplete ? 'bg-emerald-500' : step.isCurrent ? 'bg-white' : 'bg-brand'}`} style={{ width: `${percent}%` }} />
                </span>
              </span>

              {step.unlocked && !step.isCurrent && <ChevronRight className="h-4 w-4 shrink-0 text-faint" />}
              {nextLocked && !freeMode && <span className="hidden shrink-0 text-[10px] font-bold text-faint sm:inline">이전 단계 80% 완료 시 해금</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export function findNextUndone<T extends { id: string }>(items: T[], doneIds: Set<string>): T | null {
  return items.find((item) => !doneIds.has(item.id)) ?? null;
}
