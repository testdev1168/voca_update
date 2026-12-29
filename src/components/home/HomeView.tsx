import React from 'react';
import {
  BookOpen,
  GraduationCap,
  Mic,
  Music,
  BookOpenText,
  ArrowRight,
  Flame,
  Sparkles,
  Search,
} from 'lucide-react';
import { LEARNING_META } from '../../utils/learningMeta';

type View = 'home' | 'study' | 'bookmarks' | 'overview' | 'vocab' | 'curriculum' | 'review' | 'search' | 'opic' | 'listening' | 'reading';
type ModuleId = 'grammar' | 'vocab' | 'opic' | 'listening' | 'reading';

interface ModuleProgress {
  done: number;
  total: number;
}

interface HomeViewProps {
  onViewChange: (view: View) => void;
  onResumeStudy?: () => void;
  resumeLabel?: string | null;
  resumeProgressText: string;
  todayPercent: number;
  streak: number;
  moduleProgress: Record<ModuleId, ModuleProgress>;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onViewChange,
  onResumeStudy,
  resumeLabel,
  resumeProgressText,
  todayPercent,
  streak,
  moduleProgress,
}) => {
  const sections: Array<{
    id: View;
    moduleId: ModuleId;
    icon: React.ElementType;
    title: string;
    meta: string;
    barClass: string;
  }> = [
    {
      id: 'curriculum',
      moduleId: 'grammar',
      icon: BookOpen,
      title: '문법',
      meta: `${LEARNING_META.grammar.chapters}챕터 · ${LEARNING_META.grammar.units}유닛`,
      barClass: 'bg-brand',
    },
    {
      id: 'vocab',
      moduleId: 'vocab',
      icon: GraduationCap,
      title: '단어장',
      meta: `${LEARNING_META.vocab.total.toLocaleString()}단어 · 3레벨`,
      barClass: 'bg-success',
    },
    {
      id: 'opic',
      moduleId: 'opic',
      icon: Mic,
      title: 'OPIc',
      meta: `${LEARNING_META.opic.total}문항 · ${LEARNING_META.opic.weeks}주`,
      barClass: 'bg-brand',
    },
    {
      id: 'listening',
      moduleId: 'listening',
      icon: Music,
      title: '리스닝',
      meta: `${LEARNING_META.listening.songs}세트 · ${LEARNING_META.listening.poems}편`,
      barClass: 'bg-success',
    },
    {
      id: 'reading',
      moduleId: 'reading',
      icon: BookOpenText,
      title: '리딩',
      meta: `${LEARNING_META.reading.total.toLocaleString()}지문 · ${LEARNING_META.reading.modes}모드`,
      barClass: 'bg-success',
    },
  ];

  const ringRadius = 52;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const boundedTodayPercent = Math.max(0, Math.min(100, todayPercent));

  return (
    <div className="space-y-6 sm:space-y-8">
      <section className="home-hero rounded-[1.25rem] p-5 sm:rounded-[1.75rem] sm:p-8 lg:p-10" aria-labelledby="today-learning-title">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:gap-6 lg:gap-12">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.07] px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] text-indigo-200 sm:px-3 sm:py-1.5 sm:text-[11px]">
              <Sparkles className="h-3.5 w-3.5" />오늘의 학습
            </span>
            <h2 id="today-learning-title" className="text-balance mt-3 text-lg font-extrabold leading-snug tracking-[-0.035em] text-white sm:mt-5 sm:text-3xl sm:leading-tight lg:text-[36px]">
              {resumeLabel || '오늘의 영어 학습을 시작해 보세요'}
            </h2>
            <p className="mt-2 text-xs leading-5 text-slate-300 sm:mt-3 sm:text-[15px] sm:leading-6">
              {resumeLabel ? resumeProgressText : '문법 커리큘럼에서 오늘의 분량을 선택하고 가볍게 시작하세요.'}
            </p>
            <button
              onClick={onResumeStudy || (() => onViewChange('curriculum'))}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-3 py-2.5 text-xs font-extrabold text-[#172033] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-indigo-50 sm:mt-6 sm:w-auto sm:rounded-2xl sm:px-5 sm:py-3.5 sm:text-sm"
            >
              {resumeLabel ? '이어서 학습하기' : '학습 시작하기'}
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          </div>

          <div className="mx-auto flex flex-col items-center gap-3 text-center sm:gap-5">
            <div className="relative h-24 w-24 shrink-0 min-[420px]:h-28 min-[420px]:w-28 sm:h-36 sm:w-36" role="img" aria-label={`오늘 목표 ${boundedTodayPercent}% 달성`}>
              <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
                <defs>
                  <linearGradient id="home-progress-gradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#67e8f9" />
                    <stop offset="100%" stopColor="#818cf8" />
                  </linearGradient>
                </defs>
                <circle cx="60" cy="60" r={ringRadius} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="8" />
                <circle
                  cx="60"
                  cy="60"
                  r={ringRadius}
                  fill="none"
                  stroke="url(#home-progress-gradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringCircumference * (1 - boundedTodayPercent / 100)}
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-extrabold tabular-nums tracking-[-0.04em] text-white min-[420px]:text-2xl sm:text-3xl">{boundedTodayPercent}%</span>
                <span className="mt-1 text-[9px] font-bold text-slate-300 sm:text-[11px]">오늘 목표</span>
              </div>
            </div>
            <div className="min-w-0 text-center">
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-200/20 bg-amber-300/10 px-2.5 py-1 text-[10px] font-extrabold text-amber-200 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs">
                <Flame className="h-3.5 w-3.5 sm:h-4 sm:w-4" />{streak}일 연속
              </span>
              <p className="mt-3 hidden max-w-32 text-xs leading-5 text-slate-300 sm:block">
                {streak > 0 ? '꾸준한 학습 기록을 이어가고 있어요.' : '오늘 첫 학습으로 기록을 시작해 보세요.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="learning-library-title">
        <div className="mb-4 hidden flex-wrap items-end justify-between gap-3 px-1 sm:flex">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand">Learning library</p>
            <h2 id="learning-library-title" className="mt-1 text-xl font-extrabold tracking-[-0.025em] text-ink sm:text-2xl">학습 모듈</h2>
          </div>
          <button onClick={() => onViewChange('search')} className="secondary-button !px-3 !py-2 text-xs">
            <Search className="h-3.5 w-3.5" />전체 검색<ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-5">
          {sections.map((section) => {
            const Icon = section.icon;
            const progress = moduleProgress[section.moduleId];
            const percent = progress.total > 0 ? Math.min(100, Math.round((progress.done / progress.total) * 100)) : 0;
            return (
              <button
                key={section.id}
                onClick={() => onViewChange(section.id)}
                className="surface-card group flex min-w-0 flex-col rounded-2xl p-4 text-left transition-all duration-200 last:col-span-2 hover:-translate-y-0.5 hover:border-brand sm:p-5 lg:last:col-span-1"
                aria-label={`${section.title} 학습, ${section.meta}, 진행률 ${percent}%`}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-brand sm:h-10 sm:w-10">
                  <Icon className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <h3 className="mt-3 text-sm font-extrabold tracking-[-0.02em] text-ink sm:mt-4 sm:text-base">{section.title}</h3>
                <p className="mt-1 truncate text-[11px] font-semibold tabular-nums text-muted sm:text-xs" title={section.meta}>{section.meta}</p>
                <div className="mt-4 flex items-center justify-end text-[11px] font-bold tabular-nums sm:justify-between">
                  <span className="hidden text-faint sm:inline">{progress.done.toLocaleString()} / {progress.total.toLocaleString()}</span>
                  <span className="text-brand">{percent}%</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-subtle">
                  <div className={`h-full rounded-full transition-all duration-500 ${section.barClass}`} style={{ width: `${percent}%` }} />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
