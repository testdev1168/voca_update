import React, { useState, useEffect } from 'react';
import { curriculumPlans } from '../../data/curriculumData';
import { downloadBackup } from '../../utils/backup';
import { getAppStorageKeys } from '../../utils/storage';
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
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({
  onSelectUnit,
  onOpenVocabDay,
  lastStudy = null,
  onShowHelp,
}) => {
  const [activePlanId, setActivePlanId] = useState<'2weeks' | '4weeks' | '8weeks'>('4weeks');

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
      {/* Visual Banner */}
      <div className="premium-hero p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-200">
                <Flame className="h-3.5 w-3.5" />나만의 학습 로드맵
              </span>
              <span className="text-xs font-semibold text-slate-400">{completedCount} / {selectedPlan.days.length}일 완료 · {progressPercent}%</span>
            </div>
            <h2 className="text-balance mt-4 text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-3xl">목표까지 매일 안내하는 커리큘럼</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300 sm:text-[15px]">얼마나 해야 할지 고민하지 마세요. 선택한 플랜의 오늘 분량만 따라가면 됩니다.</p>
          </div>
        </div>

        <div className="mt-6 flex w-full items-center gap-1 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.07] p-1.5 text-xs font-bold sm:w-fit">
          <button onClick={() => setActivePlanId('2weeks')} className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2.5 transition-all ${activePlanId === '2weeks' ? 'bg-white text-[#172033] shadow-sm' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>2주 완성</button>
          <button onClick={() => setActivePlanId('4weeks')} className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2.5 transition-all ${activePlanId === '4weeks' ? 'bg-white text-[#172033] shadow-sm' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>4주 완성 · 추천</button>
          <button onClick={() => setActivePlanId('8weeks')} className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2.5 transition-all ${activePlanId === '8weeks' ? 'bg-white text-[#172033] shadow-sm' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>8주 완성</button>
        </div>

        <div className="mt-5 h-2 w-full overflow-hidden rounded-full border border-white/10 bg-white/10">
          <div className="h-full rounded-full bg-indigo-300 transition-all duration-500" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      {/* 이어서 학습하기 배너 (마지막 학습 유닛이 있을 때만 노출) */}
      {lastStudy && (
        <button
          onClick={() => onSelectUnit(lastStudy.chapterId, lastStudy.unitId)}
          className="w-full flex items-center justify-between gap-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl px-5 py-4 shadow-md shadow-indigo-200 transition-all text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="p-2 rounded-xl bg-white/15 shrink-0">
              <Play className="w-4 h-4 fill-white" />
            </span>
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-indigo-200 uppercase tracking-wider">
                이어서 학습하기
              </div>
              <div className="text-sm font-black truncate">{lastStudy.label}</div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      )}

      {/* Plan Details & Target Notice */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-black text-slate-900">{selectedPlan.title}</h3>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-bold border border-indigo-100">
              {selectedPlan.badge}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">{selectedPlan.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 text-xs bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-xl text-slate-700 shrink-0">
          <Clock className="w-4 h-4 text-indigo-600" />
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
                  ? 'bg-emerald-50/30 border-emerald-200 hover:border-emerald-300'
                  : 'bg-white border-slate-200/90 hover:border-indigo-400 hover:shadow-md'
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
                        isDone ? 'bg-emerald-700 text-white' : 'bg-slate-900 text-white dark:border dark:border-white/15 dark:bg-white/10 dark:text-slate-100'
                      }`}
                    >
                      DAY {day.dayNumber < 10 ? `0${day.dayNumber}` : day.dayNumber}
                    </span>
                    <span className="text-xs font-bold text-slate-700">{day.title}</span>
                  </button>

                  <button
                    onClick={() => toggleDayComplete(day.dayNumber)}
                    className={`shrink-0 p-1.5 rounded-lg transition-colors ${
                      isDone ? 'text-emerald-600 hover:text-emerald-700' : 'text-slate-300 hover:text-slate-500'
                    }`}
                    title={isDone ? '완료 취소' : '오늘 학습 완료 체크'}
                    aria-label={isDone ? `DAY ${day.dayNumber} 완료 취소` : `DAY ${day.dayNumber} 학습 완료 체크`}
                    aria-pressed={isDone}
                  >
                    <CheckCircle2 className={`w-5 h-5 ${isDone ? 'fill-emerald-100' : ''}`} />
                  </button>
                </div>

                {/* Focus description */}
                <p className="text-xs text-slate-600 leading-relaxed font-medium mt-1">
                  {day.focus}
                </p>
              </div>

              {/* Action Buttons Row (모바일에서는 세로 배치) */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs">
                <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md self-start">
                  {day.goalSummary}
                </span>

                <div className="flex items-center justify-between sm:justify-end gap-2">
                  <button
                    onClick={() => onOpenVocabDay(day.vocabDay)}
                    className="text-[11px] font-bold text-slate-500 hover:text-indigo-600 hover:underline flex items-center gap-1"
                  >
                    <span>단어 Day {day.vocabDay}</span>
                  </button>
                  <button
                    onClick={() => onSelectUnit(day.chapterId, day.unitId)}
                    className="text-indigo-600 font-bold flex items-center gap-0.5 whitespace-nowrap"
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

      {/* 학습 기록 관리 & 도움말 */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-black text-slate-900">학습 기록 관리</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            북마크, 진행률, 오답 노트, 단어 암기 기록을 파일로 내보내거나 초기화할 수 있습니다.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {onShowHelp && (
            <button
              onClick={onShowHelp}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>사용법 보기</span>
            </button>
          )}
          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 text-xs font-bold transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>기록 내보내기</span>
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-600 text-xs font-bold transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>기록 초기화</span>
          </button>
        </div>
      </div>
    </div>
  );
};
