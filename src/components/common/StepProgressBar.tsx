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
              className={`relative flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-all ${step.isCurrent ? 'border-[var(--brand)] bg-[var(--brand)] text-white shadow-soft dark:text-[#0b1020]' : step.unlocked ? 'border-line bg-surface hover:border-brand hover:shadow-soft' : 'cursor-not-allowed border-line bg-subtle text-muted'}`}
            >
              <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${isComplete ? 'bg-emerald-700 text-white' : step.isCurrent ? 'bg-white/15 text-white dark:bg-[#0b1020]/10 dark:text-[#0b1020]' : step.unlocked ? 'bg-brand-soft text-brand' : 'bg-subtle text-muted'}`}>
                {isComplete ? <CheckCircle2 className="h-5 w-5" /> : nextLocked ? <Lock className="h-4 w-4" /> : <span className="text-sm font-extrabold">{idx + 1}</span>}
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className={`min-w-0 flex-1 truncate text-sm font-extrabold ${step.isCurrent ? 'text-white dark:text-[#0b1020]' : nextLocked ? 'text-muted' : 'text-ink'}`}>{step.label} · {step.title}</span>
                  {nextLocked && !freeMode && (
                    <span className="block w-full text-[10px] font-bold leading-4 text-muted sm:inline sm:w-auto">이전 단계 80% 완료 시 해금</span>
                  )}
                  <span className={`ml-auto shrink-0 text-xs font-bold tabular-nums ${step.isCurrent ? 'text-indigo-100 dark:text-[#0b1020]/70' : 'text-muted'}`}>{step.done}/{step.total} · {percent}%</span>
                </span>
                <span className={`mt-2 block h-1.5 w-full overflow-hidden rounded-full ${step.isCurrent ? 'bg-white/20 dark:bg-[#0b1020]/10' : 'bg-subtle'}`}>
                  <span className={`block h-full rounded-full transition-all duration-500 ${isComplete ? 'bg-emerald-700' : step.isCurrent ? 'bg-white dark:bg-[#0b1020]' : 'bg-brand'}`} style={{ width: `${percent}%` }} />
                </span>
              </span>

              {step.unlocked && !step.isCurrent && <ChevronRight className="mt-2 h-4 w-4 shrink-0 text-faint" />}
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
