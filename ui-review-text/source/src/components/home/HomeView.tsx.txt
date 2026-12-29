import React from 'react';
import {
  BookOpen,
  GraduationCap,
  Mic,
  Music,
  BookOpenText,
  CalendarClock,
  ArrowRight,
  Play,
  Flame,
  Sparkles,
  Bookmark,
  Search,
} from 'lucide-react';

type View = 'home' | 'study' | 'bookmarks' | 'overview' | 'vocab' | 'curriculum' | 'review' | 'search' | 'opic' | 'listening' | 'reading';

interface HomeViewProps {
  onViewChange: (view: View) => void;
  onResumeStudy?: () => void;
  resumeLabel?: string | null;
  dueReviewCount: number;
  bookmarkCount: number;
  streak: number;
}

interface SectionCard {
  id: View;
  icon: React.ElementType;
  title: string;
  description: string;
  meta: string;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onViewChange,
  onResumeStudy,
  resumeLabel,
  dueReviewCount,
  bookmarkCount,
  streak,
}) => {
  const sections: SectionCard[] = [
    {
      id: 'curriculum',
      icon: BookOpen,
      title: '문법 학습',
      description: '문장의 뼈대를 이해하고 예문으로 익히는 단계별 문법 코스',
      meta: '14챕터 · 50유닛',
    },
    {
      id: 'vocab',
      icon: GraduationCap,
      title: '단어장',
      description: '레벨과 학습일에 맞춰 플래시카드로 회상하며 암기하기',
      meta: '초등 · 중등 · 고등',
    },
    {
      id: 'listening',
      icon: Music,
      title: '리스닝',
      description: '문장과 시, 연설을 들으며 리듬과 강세를 따라 말하기',
      meta: '듣기 · 쉐도잉 · 딕테이션',
    },
    {
      id: 'reading',
      icon: BookOpenText,
      title: '독해',
      description: '정독부터 구문분석과 속독까지 한 지문으로 깊게 훈련하기',
      meta: '5가지 학습 모드',
    },
    {
      id: 'opic',
      icon: Mic,
      title: '오픽 스피킹',
      description: '빈출 질문에 답을 구성하고 녹음하며 실전 답변 만들기',
      meta: 'IM · IH · 모의고사',
    },
    {
      id: 'review',
      icon: CalendarClock,
      title: '복습 & 관리',
      description: '망각곡선에 맞춰 오늘 다시 볼 문장과 오답만 모아보기',
      meta: dueReviewCount > 0 ? `복습 ${dueReviewCount}개 대기` : `북마크 ${bookmarkCount}개`,
    },
  ];

  return (
    <div className="space-y-8 sm:space-y-10">
      <section className="premium-hero p-6 sm:p-8 lg:p-10">
        <div className="grid items-end gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-200">
              <Sparkles className="h-4 w-4" />
              Your daily English studio
            </div>
            <h2 className="text-balance mt-5 text-[32px] font-extrabold leading-[1.18] tracking-[-0.045em] text-white sm:text-4xl lg:text-[44px]">
              매일의 영어가<br className="hidden sm:block" /> 실력이 되는 곳
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
              문법부터 실전 스피킹까지, 오늘 필요한 학습 하나를 골라 집중하세요.<br className="hidden sm:block" />
              화려한 기능보다 꾸준히 이어지는 학습 동선을 담았습니다.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-xs font-bold text-amber-200">
                <Flame className="h-3.5 w-3.5" />
                {streak > 0 ? `${streak}일 연속 학습` : '오늘의 첫 학습'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-xs font-bold text-slate-200">
                <CalendarClock className="h-3.5 w-3.5" />
                {dueReviewCount > 0 ? `오늘 복습 ${dueReviewCount}개` : '복습 일정 정리됨'}
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-sm sm:p-6">
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-indigo-200">Continue learning</div>
            <p className="mt-3 min-h-12 text-base font-bold leading-6 text-white">
              {resumeLabel || '새로운 학습을 시작해 보세요'}
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              {resumeLabel ? '마지막으로 학습한 위치에서 바로 이어갑니다.' : '문법 커리큘럼에서 오늘의 분량을 골라보세요.'}
            </p>
            <button
              onClick={onResumeStudy || (() => onViewChange('curriculum'))}
              className="mt-5 flex w-full items-center justify-between rounded-2xl bg-white px-4 py-3.5 text-sm font-extrabold text-[#172033] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-indigo-50"
            >
              <span className="flex items-center gap-2">
                <Play className="h-4 w-4 fill-current" />
                {resumeLabel ? '이어서 학습하기' : '학습 시작하기'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <section aria-labelledby="learning-library-title">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2 px-1">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand">Learning library</p>
            <h2 id="learning-library-title" className="mt-1 text-xl font-extrabold tracking-[-0.025em] text-ink sm:text-2xl">학습 라이브러리</h2>
          </div>
          <p className="text-sm text-muted">오늘은 한 가지에 집중해 보세요.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => onViewChange(section.id)}
                className="surface-card group flex flex-col p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-brand hover:shadow-lift sm:p-6"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand transition-transform group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex items-center gap-2 text-[11px] font-bold tabular-nums text-faint">
                    {String(index + 1).padStart(2, '0')}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:text-brand" />
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-extrabold tracking-[-0.02em] text-ink">{section.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted">{section.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs">
                  <span className="font-semibold text-faint">{section.meta}</span>
                  <span className="font-extrabold text-brand">학습하기</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="surface-card grid gap-1 p-2 sm:grid-cols-3" aria-label="빠른 학습 도구">
        <button onClick={() => onViewChange('review')} className="flex items-center gap-3 rounded-2xl px-4 py-3.5 text-left text-sm font-bold text-muted transition-colors hover:bg-subtle hover:text-ink">
          <CalendarClock className="h-4 w-4 text-brand" />
          <span className="flex-1">SRS 복습</span>
          {dueReviewCount > 0 && <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[11px] text-brand">{dueReviewCount}</span>}
        </button>
        <button onClick={() => onViewChange('bookmarks')} className="flex items-center gap-3 rounded-2xl px-4 py-3.5 text-left text-sm font-bold text-muted transition-colors hover:bg-subtle hover:text-ink">
          <Bookmark className="h-4 w-4 text-brand" />
          <span className="flex-1">북마크</span>
          <span className="text-[11px] tabular-nums text-faint">{bookmarkCount}</span>
        </button>
        <button onClick={() => onViewChange('search')} className="flex items-center gap-3 rounded-2xl px-4 py-3.5 text-left text-sm font-bold text-muted transition-colors hover:bg-subtle hover:text-ink">
          <Search className="h-4 w-4 text-brand" />
          <span className="flex-1">전체 검색</span>
          <ArrowRight className="h-4 w-4 text-faint" />
        </button>
      </section>
    </div>
  );
};
