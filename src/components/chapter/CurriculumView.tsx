import React, { useEffect, useMemo, useState } from 'react';
import { curriculumPlans } from '../../data/curriculumData';
import { downloadBackup } from '../../utils/backup';
import { getAppStorageKeys } from '../../utils/storage';
import { PageHeader } from '../common/PageHeader';
import { CurriculumPlanId, getCurriculumDays } from '../../utils/curriculum';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Download,
  Flame,
  HelpCircle,
  Trash2,
} from 'lucide-react';

interface CurriculumViewProps {
  onSelectUnit: (chapterId: string, unitId: string) => void;
  onOpenVocabDay: (dayNumber: number) => void;
  lastStudy?: { chapterId: string; unitId: string; label: string } | null;
  onShowHelp?: () => void;
  activePlanId: CurriculumPlanId;
  onActivePlanChange: (planId: CurriculumPlanId) => void;
}

const PLAN_LABELS: Record<CurriculumPlanId, string> = {
  '2weeks': '2주 완성',
  '4weeks': '4주 완성 · 추천',
  '8weeks': '8주 완성',
};

function readCompletedDays(planId: CurriculumPlanId): number[] {
  try {
    const saved = localStorage.getItem(`curriculum_${planId}_completed`);
    const parsed: unknown = saved ? JSON.parse(saved) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((day): day is number => typeof day === 'number' && Number.isInteger(day));
  } catch {
    return [];
  }
}

function getWeekNumber(dayNumber: number): number {
  return Math.ceil(dayNumber / 7);
}

function formatDay(dayNumber: number): string {
  return String(dayNumber).padStart(2, '0');
}

const CurriculumViewContent: React.FC<CurriculumViewProps> = ({
  onSelectUnit,
  onOpenVocabDay,
  lastStudy = null,
  onShowHelp,
  activePlanId,
  onActivePlanChange,
}) => {
  const selectedPlan = curriculumPlans.find((plan) => plan.id === activePlanId) || curriculumPlans[1];
  const [completedDays, setCompletedDays] = useState<number[]>(() => readCompletedDays(activePlanId));
  const [expandedDayNumber, setExpandedDayNumber] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [dataOpen, setDataOpen] = useState(false);
  const completedSet = useMemo(() => new Set(completedDays), [completedDays]);
  const planDays = useMemo(() => getCurriculumDays(activePlanId), [activePlanId]);
  const completedCount = selectedPlan.days.filter((day) => completedSet.has(day.dayNumber)).length;
  const progressPercent = Math.round((completedCount / selectedPlan.days.length) * 100);
  const allCompleted = completedCount === selectedPlan.days.length;
  const lastStudyDayNumber = lastStudy
    ? planDays.find((day) => day.unitIds.includes(lastStudy.unitId))?.dayNumber
    : undefined;
  const lastStudyDay = selectedPlan.days.find((day) => day.dayNumber === lastStudyDayNumber);
  const nextDay = selectedPlan.days.find((day) => !completedSet.has(day.dayNumber));
  const heroDay = lastStudyDay ?? nextDay ?? selectedPlan.days[selectedPlan.days.length - 1];
  const resumeStudy = lastStudyDay && lastStudy ? lastStudy : null;
  const heroWeek = getWeekNumber(heroDay.dayNumber);
  const [openWeek, setOpenWeek] = useState<number | null>(heroWeek);

  useEffect(() => {
    setOpenWeek(heroWeek);
  }, [heroWeek]);

  const weeks = useMemo(() => {
    const weekCount = Math.ceil(selectedPlan.days.length / 7);
    return Array.from({ length: weekCount }, (_, index) => {
      const weekNumber = index + 1;
      const days = selectedPlan.days.filter((day) => getWeekNumber(day.dayNumber) === weekNumber);
      return {
        weekNumber,
        days,
        completed: days.filter((day) => completedSet.has(day.dayNumber)).length,
      };
    });
  }, [selectedPlan, completedSet]);

  const toggleDayComplete = (dayNumber: number) => {
    setCompletedDays((previous) => {
      const updated = previous.includes(dayNumber)
        ? previous.filter((day) => day !== dayNumber)
        : [...previous, dayNumber];
      try {
        localStorage.setItem(`curriculum_${activePlanId}_completed`, JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const changePlan = (planId: CurriculumPlanId) => {
    if (planId !== activePlanId) onActivePlanChange(planId);
  };

  const toggleWeek = (weekNumber: number) => {
    if (showAll) {
      setShowAll(false);
      setOpenWeek(weekNumber);
      return;
    }
    setOpenWeek((current) => current === weekNumber ? null : weekNumber);
  };

  const handleExport = () => {
    downloadBackup();
  };

  const handleReset = () => {
    const ok = window.confirm(
      '모든 학습 기록(북마크, 진행률, 오답 노트, 단어 암기, 커리큘럼 완료일, 테마 설정)을 초기화합니다.\n이 작업은 되돌릴 수 없습니다. 계속할까요?'
    );
    if (!ok) return;
    getAppStorageKeys().forEach((key) => localStorage.removeItem(key));
    window.location.reload();
  };

  const heroDone = completedSet.has(heroDay.dayNumber);
  const heroLabel = resumeStudy ? '이어서 학습하기' : allCompleted ? '전체 일정 완료 · 복습하기' : '다음 학습';

  return (
    <div className="space-y-5">
      <PageHeader
        icon={Flame}
        eyebrow="나만의 학습 로드맵"
        title="다음 학습부터 가볍게 이어가기"
        description="전체 일정은 접어 두고 다음 학습과 현재 주차만 먼저 확인하세요."
        aside={<span className="text-xs font-semibold tabular-nums text-slate-300">{completedCount} / {selectedPlan.days.length}일 완료 · {progressPercent}%</span>}
      >
        <div className="flex w-full items-center gap-1 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.07] p-1.5 text-xs font-bold sm:w-fit">
          {(Object.keys(PLAN_LABELS) as CurriculumPlanId[]).map((planId) => (
            <button
              key={planId}
              type="button"
              onClick={() => changePlan(planId)}
              aria-pressed={activePlanId === planId}
              className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2.5 transition-all ${activePlanId === planId ? 'bg-white text-[#172033] shadow-sm' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}
            >
              {PLAN_LABELS[planId]}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-300">
          <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-white">{selectedPlan.badge}</span>
          <span>{selectedPlan.title}</span>
          <span className="text-slate-400">권장 학습량 · {selectedPlan.targetDaily}</span>
        </div>
        <div
          className="mt-4 h-2 w-full overflow-hidden rounded-full border border-white/10 bg-white/10"
          role="progressbar"
          aria-label="전체 커리큘럼 진행률"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercent}
        >
          <div className="h-full rounded-full bg-indigo-300 transition-all duration-500" style={{ width: `${progressPercent}%` }} />
        </div>
      </PageHeader>

      <section className="rounded-2xl border border-brand-line bg-brand-soft p-4 shadow-sm sm:p-5" aria-labelledby="curriculum-next-title">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold">
              <span className="rounded-lg bg-brand px-2.5 py-1 text-[var(--on-brand)]">{heroLabel}</span>
              <span className="tabular-nums text-brand">DAY {formatDay(heroDay.dayNumber)}</span>
            </div>
            <h2 id="curriculum-next-title" className="mt-2 text-lg font-black tracking-[-0.02em] text-ink sm:text-xl">{heroDay.title}</h2>
            <p className="mt-1 text-xs font-medium leading-relaxed text-muted">{heroDay.focus}</p>
          </div>
          <CheckCircle2 className={`h-6 w-6 shrink-0 ${heroDone ? 'text-success' : 'text-brand'}`} />
        </div>
        <p className="mt-3 text-[11px] font-bold text-brand">{heroDay.goalSummary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onSelectUnit(resumeStudy?.chapterId ?? heroDay.chapterId, resumeStudy?.unitId ?? heroDay.unitId)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-xs font-bold text-[var(--on-brand)] transition-colors hover:bg-brand-strong sm:flex-none"
          >
            {resumeStudy ? '이어서 학습' : '학습 시작'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenVocabDay(heroDay.vocabDay)}
            className="secondary-button !px-4 !py-2.5 text-xs"
          >
            단어 Day {heroDay.vocabDay}
          </button>
          <button
            type="button"
            onClick={() => toggleDayComplete(heroDay.dayNumber)}
            aria-pressed={heroDone}
            className="secondary-button !px-4 !py-2.5 text-xs"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {heroDone ? '완료 취소' : '학습 완료 체크'}
          </button>
        </div>
      </section>

      <section aria-labelledby="curriculum-weeks-title">
        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="curriculum-weeks-title" className="text-base font-black text-ink">주차별 학습 일정</h2>
            <p className="mt-1 text-xs text-muted">{showAll ? '전체 일정을 간단한 행으로 보고 있어요.' : '다음 학습 주차를 중심으로 보고 있어요.'}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowAll((current) => !current)}
            aria-pressed={showAll}
            className="secondary-button shrink-0 !px-3.5 !py-2 text-xs"
          >
            {showAll ? '간단히 보기' : `전체 ${selectedPlan.days.length}일 보기`}
          </button>
        </div>

        <div className="space-y-2.5">
          {weeks.map(({ weekNumber, days, completed }) => {
            const firstDay = days[0];
            const lastDay = days[days.length - 1];
            const isOpen = showAll || openWeek === weekNumber;
            const contentId = `curriculum-${activePlanId}-week-${weekNumber}`;
            return (
              <section
                key={weekNumber}
                aria-label={`Week ${weekNumber} · Day ${firstDay.dayNumber}–${lastDay.dayNumber}`}
                className="overflow-hidden rounded-2xl border border-line bg-surface"
              >
                <button
                  type="button"
                  onClick={() => toggleWeek(weekNumber)}
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  className={`flex w-full items-center gap-2.5 px-3.5 py-3 text-left transition-colors ${isOpen ? 'bg-brand-soft' : 'hover:bg-subtle'}`}
                >
                  {isOpen ? <ChevronDown className="h-4 w-4 shrink-0 text-brand" /> : <ChevronRight className="h-4 w-4 shrink-0 text-faint" />}
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-extrabold text-ink">Week {weekNumber}</span>
                    <span className="mt-0.5 block text-[10px] font-semibold tabular-nums text-faint">Day {firstDay.dayNumber}–{lastDay.dayNumber}</span>
                  </span>
                  <span className="shrink-0 rounded-lg bg-subtle px-2 py-1 text-[10px] font-bold tabular-nums text-muted">{completed}/{days.length} 완료</span>
                </button>

                {isOpen && (
                  <div id={contentId} className="space-y-2 border-t border-line bg-subtle p-2.5">
                    {days.map((day) => {
                      const isDone = completedSet.has(day.dayNumber);
                      const isExpanded = expandedDayNumber === day.dayNumber;
                      const isHero = heroDay.dayNumber === day.dayNumber;
                      const detailId = `curriculum-${activePlanId}-day-${day.dayNumber}-detail`;
                      return (
                        <article
                          key={day.dayNumber}
                          aria-current={isHero ? 'step' : undefined}
                          className={`rounded-xl border transition-colors ${isDone ? 'border-success-line bg-success-soft' : isHero ? 'border-brand-line bg-brand-soft' : 'border-line bg-surface'}`}
                        >
                          <div className="flex items-center gap-1 p-1.5 sm:px-2">
                            <button
                              type="button"
                              onClick={() => setExpandedDayNumber((current) => current === day.dayNumber ? null : day.dayNumber)}
                              aria-expanded={isExpanded}
                              aria-controls={detailId}
                              aria-label={`DAY ${day.dayNumber} ${day.title} 상세 ${isExpanded ? '접기' : '보기'}`}
                              className="flex min-w-0 flex-1 items-center gap-2 rounded-lg px-1.5 py-1.5 text-left"
                            >
                              <span className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-black tabular-nums ${isDone ? 'bg-success text-canvas' : 'bg-ink text-canvas dark:bg-white/10 dark:text-ink'}`}>
                                DAY {formatDay(day.dayNumber)}
                              </span>
                              <span className="min-w-0 flex-1 truncate text-xs font-bold text-ink">{day.title}</span>
                              {isExpanded ? <ChevronDown className="h-3.5 w-3.5 shrink-0 text-faint" /> : <ChevronRight className="h-3.5 w-3.5 shrink-0 text-faint" />}
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleDayComplete(day.dayNumber)}
                              className={`shrink-0 rounded-lg p-2 transition-colors ${isDone ? 'text-success' : 'text-faint hover:bg-subtle hover:text-muted'}`}
                              title={isDone ? '완료 취소' : '학습 완료 체크'}
                              aria-label={isDone ? `DAY ${day.dayNumber} 완료 취소` : `DAY ${day.dayNumber} 학습 완료 체크`}
                              aria-pressed={isDone}
                            >
                              <CheckCircle2 className={`h-4 w-4 ${isDone ? 'fill-success-soft' : ''}`} />
                            </button>
                          </div>

                          {isExpanded && (
                            <div id={detailId} className="border-t border-line px-3.5 pb-3.5 pt-3">
                              <p className="text-xs font-medium leading-relaxed text-muted">{day.focus}</p>
                              <p className="mt-2 text-[11px] font-bold text-brand">{day.goalSummary}</p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                <button
                                  type="button"
                                  onClick={() => onSelectUnit(day.chapterId, day.unitId)}
                                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-brand px-3 py-2 text-[11px] font-bold text-[var(--on-brand)] sm:flex-none"
                                >
                                  학습 시작
                                  <ArrowRight className="h-3 w-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onOpenVocabDay(day.vocabDay)}
                                  className="secondary-button flex-1 !px-3 !py-2 text-[11px] sm:flex-none"
                                >
                                  단어 Day {day.vocabDay}
                                </button>
                              </div>
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </section>

      <section className="surface-card overflow-hidden" aria-labelledby="curriculum-data-title">
        <button
          type="button"
          onClick={() => setDataOpen((current) => !current)}
          aria-expanded={dataOpen}
          aria-controls="curriculum-data-management"
          className="flex w-full items-center justify-between gap-3 p-4 text-left sm:px-5"
        >
          <span>
            <span id="curriculum-data-title" className="block text-sm font-extrabold text-ink">데이터 관리</span>
            <span className="mt-0.5 block text-[11px] text-muted">학습 데이터 백업과 초기화</span>
          </span>
          <ChevronDown className={`h-4 w-4 shrink-0 text-faint transition-transform ${dataOpen ? 'rotate-180' : ''}`} />
        </button>
        {dataOpen && (
          <div id="curriculum-data-management" className="border-t border-line p-4 sm:p-5">
            <p className="max-w-2xl text-sm leading-6 text-muted">북마크, 복습 일정, 학습 기록과 외운 단어를 JSON 파일로 내보내거나 초기화할 수 있습니다.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {onShowHelp && (
                <button type="button" onClick={onShowHelp} className="secondary-button !px-3.5 !py-2.5 text-xs">
                  <HelpCircle className="h-3.5 w-3.5" />사용법
                </button>
              )}
              <button type="button" onClick={handleExport} className="primary-button !px-3.5 !py-2.5 text-xs">
                <Download className="h-3.5 w-3.5" />내보내기
              </button>
              <button type="button" onClick={handleReset} className="secondary-button !border-danger-line !px-3.5 !py-2.5 text-xs !text-danger hover:!bg-danger-soft">
                <Trash2 className="h-3.5 w-3.5" />초기화
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export const CurriculumView: React.FC<CurriculumViewProps> = (props) => (
  <CurriculumViewContent key={props.activePlanId} {...props} />
);
