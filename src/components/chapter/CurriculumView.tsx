import React, { useState, useEffect } from 'react';
import { curriculumPlans } from '../../data/curriculumData';
import { downloadBackup } from '../../utils/backup';
import { getAppStorageKeys } from '../../utils/storage';
import { PageHeader } from '../common/PageHeader';
import { CurriculumPlanId } from '../../utils/curriculum';
import {
  CheckCircle2,
  Clock,
  ArrowRight,
  Flame,
  Play,
  HelpCircle,
  Download,
  Trash2
} from 'lucide-react';

interface CurriculumViewProps {
  onSelectUnit: (chapterId: string, unitId: string) => void;
  onOpenVocabDay: (dayNumber: number) => void;
  lastStudy?: { chapterId: string; unitId: string; label: string } | null;
  onShowHelp?: () => void;
  activePlanId: CurriculumPlanId;
  onActivePlanChange: (planId: CurriculumPlanId) => void;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({
  onSelectUnit,
  onOpenVocabDay,
  lastStudy = null,
  onShowHelp,
  activePlanId,
  onActivePlanChange,
}) => {
  const selectedPlan = curriculumPlans.find((p) => p.id === activePlanId) || curriculumPlans[1];

  // 로컬 스토리지에 저장된 커리큘럼 완료 날짜들 체크 (플랜 전환 시 해당 플랜 기준으로 다시 로드)
  const [completedDays, setCompletedDays] = useState<number[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`curriculum_${activePlanId}_completed`);
      setCompletedDays(saved ? JSON.parse(saved) : []);
    } catch {
      setCompletedDays([]);
    }
  }, [activePlanId]);

  const toggleDayComplete = (dayNum: number) => {
    setCompletedDays((prev) => {
      const updated = prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum];
      localStorage.setItem(`curriculum_${activePlanId}_completed`, JSON.stringify(updated));
      return updated;
    });
  };

  const completedCount = completedDays.length;
  const progressPercent = Math.round((completedCount / selectedPlan.days.length) * 100);

  // 학습 기록 전체 내보내기 (JSON 파일 다운로드)
  const handleExport = () => {
    downloadBackup();
  };

  // 학습 기록 전체 초기화 (되돌릴 수 없음)
  const handleReset = () => {
    const ok = window.confirm(
      '모든 학습 기록(북마크, 진행률, 오답 노트, 단어 암기, 커리큘럼 완료일, 테마 설정)을 초기화합니다.\n이 작업은 되돌릴 수 없습니다. 계속할까요?'
    );
    if (!ok) return;
    getAppStorageKeys().forEach((key) => localStorage.removeItem(key));
    window.location.reload();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        icon={Flame}
        eyebrow="나만의 학습 로드맵"
        title="목표까지 매일 안내하는 커리큘럼"
        description="얼마나 해야 할지 고민하지 마세요. 선택한 플랜의 오늘 분량만 따라가면 됩니다."
        aside={<span className="text-xs font-semibold tabular-nums text-slate-300">{completedCount} / {selectedPlan.days.length}일 완료 · {progressPercent}%</span>}
      >
        <div className="flex w-full items-center gap-1 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.07] p-1.5 text-xs font-bold sm:w-fit">
          <button onClick={() => onActivePlanChange('2weeks')} className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2.5 transition-all ${activePlanId === '2weeks' ? 'bg-white text-[#172033] shadow-sm' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>2주 완성</button>
          <button onClick={() => onActivePlanChange('4weeks')} className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2.5 transition-all ${activePlanId === '4weeks' ? 'bg-white text-[#172033] shadow-sm' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>4주 완성 · 추천</button>
          <button onClick={() => onActivePlanChange('8weeks')} className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2.5 transition-all ${activePlanId === '8weeks' ? 'bg-white text-[#172033] shadow-sm' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>8주 완성</button>
        </div>
        <div className="mt-5 h-2 w-full overflow-hidden rounded-full border border-white/10 bg-white/10">
          <div className="h-full rounded-full bg-indigo-300 transition-all duration-500" style={{ width: `${progressPercent}%` }} />
        </div>
      </PageHeader>

      {/* 이어서 학습하기 배너 (마지막 학습 유닛이 있을 때만 노출) */}
      {lastStudy && (
        <button
          onClick={() => onSelectUnit(lastStudy.chapterId, lastStudy.unitId)}
          className="w-full flex items-center justify-between gap-3 rounded-2xl bg-brand px-5 py-4 text-[var(--on-brand)] shadow-soft transition-all hover:bg-brand-strong text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="p-2 rounded-xl bg-white/15 shrink-0">
              <Play className="w-4 h-4 fill-current" />
            </span>
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider opacity-80">
                이어서 학습하기
              </div>
              <div className="text-sm font-black truncate">{lastStudy.label}</div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      )}

      {/* Plan Details & Target Notice */}
      <div className="bg-surface rounded-2xl p-4 sm:p-5 border border-line shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-black text-ink">{selectedPlan.title}</h3>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-brand-soft text-brand font-bold border border-brand-line">
              {selectedPlan.badge}
            </span>
          </div>
          <p className="text-xs text-muted mt-1">{selectedPlan.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 text-xs bg-subtle border border-line px-3.5 py-2 rounded-xl text-muted shrink-0">
          <Clock className="w-4 h-4 text-brand" />
          <span>권장 학습량: <strong>{selectedPlan.targetDaily}</strong></span>
        </div>
      </div>

      {/* Daily Schedule Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {selectedPlan.days.map((day) => {
          const isDone = completedDays.includes(day.dayNumber);

          return (
            <article
              key={day.dayNumber}
              className={`p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                isDone
                  ? 'bg-success-soft border-success-line hover:border-success-line'
                  : 'bg-surface border-line hover:border-brand-line hover:shadow-md'
              }`}
            >
              <div>
                {/* Header Row: Day Chip & Completion Check */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <button
                    onClick={() => onSelectUnit(day.chapterId, day.unitId)}
                    className="flex min-w-0 items-center gap-2 rounded-lg text-left"
                    aria-label={`DAY ${day.dayNumber} ${day.title} 학습 시작`}
                  >
                    <span
                      className={`shrink-0 text-xs font-black px-2.5 py-1 rounded-lg ${
                        isDone ? 'bg-success text-canvas' : 'bg-ink text-canvas dark:border dark:border-white/15 dark:bg-white/10 dark:text-ink'
                      }`}
                    >
                      DAY {day.dayNumber < 10 ? `0${day.dayNumber}` : day.dayNumber}
                    </span>
                    <span className="text-xs font-bold text-muted">{day.title}</span>
                  </button>

                  <button
                    onClick={() => toggleDayComplete(day.dayNumber)}
                    className={`shrink-0 p-1.5 rounded-lg transition-colors ${
                      isDone ? 'text-success hover:text-success' : 'text-faint hover:text-muted'
                    }`}
                    title={isDone ? '완료 취소' : '오늘 학습 완료 체크'}
                    aria-label={isDone ? `DAY ${day.dayNumber} 완료 취소` : `DAY ${day.dayNumber} 학습 완료 체크`}
                    aria-pressed={isDone}
                  >
                    <CheckCircle2 className={`w-5 h-5 ${isDone ? 'fill-success-soft' : ''}`} />
                  </button>
                </div>

                {/* Focus description */}
                <p className="text-xs text-muted leading-relaxed font-medium mt-1">
                  {day.focus}
                </p>
              </div>

              {/* Action Buttons Row (모바일에서는 세로 배치) */}
              <div className="mt-4 pt-3 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs">
                <span className="text-[11px] font-semibold text-brand bg-brand-soft px-2 py-0.5 rounded-md self-start">
                  {day.goalSummary}
                </span>

                <div className="flex items-center justify-between sm:justify-end gap-2">
                  <button
                    onClick={() => onOpenVocabDay(day.vocabDay)}
                    className="text-[11px] font-bold text-muted hover:text-brand hover:underline flex items-center gap-1"
                  >
                    <span>단어 Day {day.vocabDay}</span>
                  </button>
                  <button
                    onClick={() => onSelectUnit(day.chapterId, day.unitId)}
                    className="text-brand font-bold flex items-center gap-0.5 whitespace-nowrap"
                  >
                    <span>학습 시작</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <section className="surface-card p-5 sm:p-6" aria-labelledby="curriculum-backup-title">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 id="curriculum-backup-title" className="text-base font-extrabold text-ink">학습 데이터 백업</h3>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">북마크, 복습 일정, 학습 기록과 외운 단어를 JSON 파일로 내보내거나 초기화할 수 있습니다.</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            {onShowHelp && (
              <button onClick={onShowHelp} className="secondary-button !px-3.5 !py-2.5 text-xs">
                <HelpCircle className="h-3.5 w-3.5" />사용법
              </button>
            )}
            <button onClick={handleExport} className="primary-button !px-3.5 !py-2.5 text-xs">
              <Download className="h-3.5 w-3.5" />내보내기
            </button>
            <button onClick={handleReset} className="secondary-button !border-danger-line !px-3.5 !py-2.5 text-xs !text-danger hover:!bg-danger-soft">
              <Trash2 className="h-3.5 w-3.5" />초기화
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
