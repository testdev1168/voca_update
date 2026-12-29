import React from 'react';
import {
  BookOpen,
  GraduationCap,
  Mic,
  Music,
  BookOpenText,
  ArrowRight,
  Play,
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
      barClass: 'bg-brand',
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
      <section className="home-hero p-6 sm:p-8 lg:p-10" aria-labelledby="today-learning-title">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-[11px] font-bold tracking-[0.08em] text-indigo-200">
              <Sparkles className="h-3.5 w-3.5" />오늘의 학습
            </span>
            <h2 id="today-learning-title" className="text-balance mt-5 text-2xl font-extrabold leading-tight tracking-[-0.035em] text-white sm:text-3xl lg:text-[36px]">
              {resumeLabel || '오늘의 영어 학습을 시작해 보세요'}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-[15px]">
              {resumeLabel ? resumeProgressText : '문법 커리큘럼에서 오늘의 분량을 선택하고 가볍게 시작하세요.'}
            </p>
            <button
              onClick={onResumeStudy || (() => onViewChange('curriculum'))}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-extrabold text-[#172033] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-indigo-50 sm:w-auto"
            >
              <Play className="h-4 w-4 fill-current" />
              {resumeLabel ? '이어서 학습하기' : '학습 시작하기'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mx-auto flex flex-col items-center gap-5 rounded-3xl border border-white/10 bg-white/[0.05] p-5 min-[420px]:flex-row sm:gap-6 sm:p-6">
            <div className="relative h-32 w-32 shrink-0 min-[420px]:h-36 min-[420px]:w-36" role="img" aria-label={`오늘 목표 ${boundedTodayPercent}% 달성`}>
              <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
                <circle cx="60" cy="60" r={ringRadius} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="8" />
                <circle
                  cx="60"
                  cy="60"
                  r={ringRadius}
                  fill="none"
                  stroke="#a5b4fc"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringCircumference * (1 - boundedTodayPercent / 100)}
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold tabular-nums tracking-[-0.04em] text-white">{boundedTodayPercent}%</span>
                <span className="mt-1 text-[11px] font-bold text-slate-300">오늘 목표</span>
              </div>
            </div>
            <div className="min-w-0 text-center min-[420px]:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/20 bg-amber-300/10 px-3 py-1.5 text-xs font-extrabold text-amber-200">
                <Flame className="h-4 w-4" />{streak}일 연속
              </span>
              <p className="mt-3 max-w-32 text-xs leading-5 text-slate-300">
                {streak > 0 ? '꾸준한 학습 기록을 이어가고 있어요.' : '오늘 첫 학습으로 기록을 시작해 보세요.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="learning-library-title">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 px-1">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand">Learning library</p>
            <h2 id="learning-library-title" className="mt-1 text-xl font-extrabold tracking-[-0.025em] text-ink sm:text-2xl">학습 모듈</h2>
          </div>
          <button onClick={() => onViewChange('search')} className="secondary-button !px-3 !py-2 text-xs">
            <Search className="h-3.5 w-3.5" />전체 검색<ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {sections.map((section) => {
            const Icon = section.icon;
            const progress = moduleProgress[section.moduleId];
            const percent = progress.total > 0 ? Math.min(100, Math.round((progress.done / progress.total) * 100)) : 0;
            return (
              <button
                key={section.id}
                onClick={() => onViewChange(section.id)}
                className="surface-card group flex min-w-0 flex-col p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-brand"
                aria-label={`${section.title} 학습, ${section.meta}, 진행률 ${percent}%`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <ArrowRight className="h-4 w-4 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
                <h3 className="mt-4 text-base font-extrabold tracking-[-0.02em] text-ink">{section.title}</h3>
                <p className="mt-1.5 truncate text-xs font-semibold tabular-nums text-muted" title={section.meta}>{section.meta}</p>
                <div className="mt-5 flex items-center justify-between text-[11px] font-bold tabular-nums">
                  <span className="text-faint">{progress.done.toLocaleString()} / {progress.total.toLocaleString()}</span>
                  <span className="text-brand">{percent}%</span>
                </div>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-subtle">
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
