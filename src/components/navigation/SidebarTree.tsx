import React, { useEffect, useMemo, useState } from 'react';
import { bookSyllabus } from '../../data/chaptersData';
import { ChevronDown, ChevronRight, BookOpen, CheckCircle, Lock, Menu, X } from 'lucide-react';
import { CurriculumPlanId, getCurriculumDays } from '../../utils/curriculum';

interface SidebarTreeProps {
  selectedUnitId: string;
  onSelectUnit: (chapterId: string, unitId: string) => void;
  completedSentencesCount: Record<string, number>;
  planId: CurriculumPlanId;
  isMobileOpen?: boolean;
  onMobileOpenChange?: (open: boolean) => void;
  showMobileSummary?: boolean;
}

const PLAN_LABELS: Record<CurriculumPlanId, string> = {
  '2weeks': '2주 완성',
  '4weeks': '4주 완성',
  '8weeks': '8주 완성',
};

export const SidebarTree: React.FC<SidebarTreeProps> = ({
  selectedUnitId,
  onSelectUnit,
  completedSentencesCount,
  planId,
  isMobileOpen: controlledMobileOpen,
  onMobileOpenChange,
  showMobileSummary = true,
}) => {
  const units = useMemo(() => bookSyllabus.flatMap((chapter) => chapter.units.map((unit) => ({
    ...unit,
    chapterId: chapter.id,
    isReady: chapter.isReady,
  }))), []);
  const unitById = useMemo(() => new Map(units.map((unit) => [unit.id, unit])), [units]);
  const days = useMemo(() => getCurriculumDays(planId), [planId]);
  const weeks = useMemo(() => Array.from(new Set(days.map((day) => day.weekNumber))), [days]);
  const currentUnit = unitById.get(selectedUnitId) ?? units[0];
  const selectedDay = days.find((day) => day.unitIds.includes(currentUnit.id)) ?? null;
  const selectedWeekNumber = selectedDay?.weekNumber ?? 1;
  const [openWeeks, setOpenWeeks] = useState<Record<number, boolean>>({ [selectedWeekNumber]: true });
  const [internalMobileOpen, setInternalMobileOpen] = useState(false);
  const isMobileOpen = controlledMobileOpen ?? internalMobileOpen;
  const setIsMobileOpen = (open: boolean) => {
    if (controlledMobileOpen === undefined) setInternalMobileOpen(open);
    onMobileOpenChange?.(open);
  };

  useEffect(() => {
    setOpenWeeks((previous) => ({ ...previous, [selectedWeekNumber]: true }));
  }, [selectedWeekNumber]);

  const selectUnit = (unit: typeof units[number]) => {
    if (!unit.isReady) return;
    onSelectUnit(unit.chapterId, unit.id);
    setIsMobileOpen(false);
  };

  return (
    <>
      {showMobileSummary && (
        <div className="surface-card mb-4 w-full p-3 lg:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2">
              <span className="shrink-0 rounded-lg bg-brand-soft px-2 py-1 text-[10px] font-extrabold tabular-nums text-brand">
                W{selectedDay?.weekNumber ?? 1} · D{selectedDay?.dayNumber ?? 1}
              </span>
              <span className="truncate text-xs font-bold text-ink">{currentUnit.title}</span>
            </div>
            <button onClick={() => setIsMobileOpen(!isMobileOpen)} className="secondary-button shrink-0 !px-3 !py-2 text-xs" aria-expanded={isMobileOpen}>
              {isMobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span>{isMobileOpen ? '닫기' : '전체 목차'}</span>
            </button>
          </div>
        </div>
      )}

      <aside className={`surface-card w-full shrink-0 self-start p-3 transition-all lg:sticky lg:top-24 lg:block lg:w-64 ${isMobileOpen ? 'mb-4 block' : 'hidden'}`} aria-label="주차별 학습 목차">
        <div className="mb-3 flex items-center justify-between border-b border-line px-1 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-brand"><BookOpen className="h-4 w-4" /></span>
            <div>
              <h3 className="text-sm font-extrabold text-ink">학습 로드맵</h3>
              <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-faint">{PLAN_LABELS[planId]} · Week / Day</p>
            </div>
          </div>
          <button onClick={() => setIsMobileOpen(false)} className="flex h-8 w-8 items-center justify-center rounded-lg text-faint hover:bg-subtle hover:text-ink lg:hidden" aria-label="목차 닫기">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] space-y-2 overflow-y-auto pr-1 lg:max-h-[calc(100vh-13rem)]">
          {weeks.map((weekNumber) => {
            const weekDays = days.filter((day) => day.weekNumber === weekNumber);
            const isOpen = Boolean(openWeeks[weekNumber]);
            const isCurrentWeek = selectedDay?.weekNumber === weekNumber;
            const firstDay = weekDays[0];
            const lastDay = weekDays[weekDays.length - 1];
            return (
              <section key={weekNumber} className="overflow-hidden rounded-2xl border border-line bg-surface">
                <button
                  onClick={() => setOpenWeeks((previous) => ({ ...previous, [weekNumber]: !previous[weekNumber] }))}
                  className={`flex w-full items-center gap-2 px-3 py-2.5 text-left transition-colors ${isCurrentWeek ? 'bg-brand-soft text-brand' : 'text-muted hover:bg-subtle hover:text-ink'}`}
                  aria-expanded={isOpen}
                >
                  {isOpen ? <ChevronDown className="h-3.5 w-3.5 shrink-0" /> : <ChevronRight className="h-3.5 w-3.5 shrink-0" />}
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-extrabold">Week {weekNumber}</span>
                    <span className="mt-0.5 block text-[10px] font-semibold tabular-nums text-faint">Day {firstDay.dayNumber}–{lastDay.dayNumber}</span>
                  </span>
                  <span className="text-[10px] font-bold tabular-nums text-faint">{weekDays.length}일</span>
                </button>

                {isOpen && (
                  <div className="space-y-2 border-t border-line bg-subtle p-2">
                    {weekDays.map((day) => {
                      const dayUnit = unitById.get(day.unitId);
                      const dayUnits = day.unitIds.flatMap((id) => {
                        const unit = unitById.get(id);
                        return unit ? [unit] : [];
                      });
                      const isCurrentDay = selectedDay?.dayNumber === day.dayNumber;
                      return (
                        <div key={day.dayNumber} className={`rounded-xl border ${isCurrentDay ? 'border-brand bg-brand-soft' : 'border-line bg-surface'}`}>
                          <button
                            onClick={() => dayUnit && selectUnit(dayUnit)}
                            disabled={!dayUnit?.isReady}
                            className="flex w-full items-center gap-2 px-2.5 py-2 text-left disabled:cursor-not-allowed"
                            aria-label={`Day ${day.dayNumber} ${day.title}`}
                          >
                            <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-extrabold tabular-nums ${isCurrentDay ? 'bg-brand text-canvas' : 'bg-subtle text-muted'}`}>Day {day.dayNumber}</span>
                            <span className="min-w-0 flex-1 truncate text-[11px] font-bold text-ink">{day.title}</span>
                            {!dayUnit?.isReady && <Lock className="h-3 w-3 shrink-0 text-faint" />}
                          </button>
                          <div className="flex flex-wrap gap-1 px-2 pb-2">
                            {dayUnits.map((unit) => {
                              const isSelected = unit.id === currentUnit.id;
                              const completedCount = completedSentencesCount[unit.id] || 0;
                              return (
                                <button
                                  key={unit.id}
                                  onClick={() => selectUnit(unit)}
                                  disabled={!unit.isReady}
                                  className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold tabular-nums transition-colors ${isSelected ? 'bg-brand text-canvas' : unit.isReady ? 'bg-subtle text-muted hover:bg-brand-soft hover:text-brand' : 'cursor-not-allowed text-faint opacity-50'}`}
                                  title={unit.title}
                                  aria-label={`Day ${day.dayNumber} ${unit.title}`}
                                  aria-current={isSelected ? 'step' : undefined}
                                >
                                  U{String(unit.unitNumber).padStart(2, '0')}
                                  {completedCount > 0 && (
                                    <span className="inline-flex items-center gap-0.5"><CheckCircle className="h-2.5 w-2.5" />{completedCount}</span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </aside>
    </>
  );
};
