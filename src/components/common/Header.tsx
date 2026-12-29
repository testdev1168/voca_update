import React from 'react';
import {
  BookOpen,
  Volume2,
  Compass,
  Sun,
  Moon,
  Play,
  Search,
  CalendarClock,
  Home,
  GraduationCap,
  Music,
  BookOpenText,
  Mic,
} from 'lucide-react';

type View = 'home' | 'study' | 'bookmarks' | 'overview' | 'vocab' | 'curriculum' | 'review' | 'search' | 'opic' | 'listening' | 'reading';

interface HeaderProps {
  currentView: View;
  onViewChange: (view: View) => void;
  dueReviewCount: number;
  rate: number;
  onRateChange: (rate: number) => void;
  isDark: boolean;
  onToggleDark: () => void;
  onResumeStudy?: () => void;
  resumeLabel?: string | null;
}

const RATES = [0.8, 1.0, 1.2] as const;

const NAV_ITEMS: { id: View; label: string; icon: React.ElementType }[] = [
  { id: 'home', label: '홈', icon: Home },
  { id: 'curriculum', label: '문법', icon: Compass },
  { id: 'vocab', label: '단어', icon: GraduationCap },
  { id: 'listening', label: '리스닝', icon: Music },
  { id: 'reading', label: '독해', icon: BookOpenText },
  { id: 'opic', label: '오픽', icon: Mic },
];

const MOBILE_VIEW_LABELS: Partial<Record<View, string>> = {
  study: '학습',
  bookmarks: '북마크',
  overview: '문법',
  vocab: '단어장',
  curriculum: '문법',
  review: '복습',
  search: '검색',
  opic: 'OPIc',
  listening: '리스닝',
  reading: '리딩',
};

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onViewChange,
  dueReviewCount,
  rate,
  onRateChange,
  isDark,
  onToggleDark,
  onResumeStudy,
  resumeLabel,
}) => {
  const cycleRate = () => {
    const idx = RATES.indexOf(rate as typeof RATES[number]);
    onRateChange(RATES[(idx + 1) % RATES.length]);
  };
  const mobileTitle = currentView === 'home' ? '보카그래머' : MOBILE_VIEW_LABELS[currentView] ?? '보카그래머';

  return (
    <header className={`sticky top-0 z-40 border-b border-line bg-[var(--header)] backdrop-blur-xl ${currentView === 'study' ? 'hidden lg:block' : ''}`}>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6 lg:h-[72px] lg:px-8">
        <button
          onClick={() => onViewChange('home')}
          className="flex shrink-0 items-center gap-2 rounded-xl text-left sm:gap-2.5"
          aria-label="보카그래머 홈으로 이동"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-[14px] bg-brand-soft text-brand shadow-soft dark:border dark:border-white/10 sm:h-10 sm:w-10">
            <BookOpen className="h-5 w-5" />
          </span>
          <span className="block">
            <span className="flex items-center gap-1.5">
              <span className="block text-[14px] font-extrabold tracking-[-0.02em] text-ink sm:hidden">{mobileTitle}</span>
              <span className="hidden text-[15px] font-extrabold tracking-[-0.02em] text-ink sm:block">보카그래머</span>
              {currentView === 'home' && <span className="hidden rounded-md bg-brand-soft px-1.5 py-0.5 text-[8px] font-extrabold tracking-[0.08em] text-brand min-[420px]:inline-flex sm:hidden">SEO STUDY</span>}
            </span>
            <span className="mt-0.5 hidden text-[9px] font-bold uppercase tracking-[0.16em] text-faint sm:block">Daily English Studio</span>
          </span>
        </button>

        <nav className="premium-tabs hidden lg:flex" aria-label="주요 학습 메뉴">
          {NAV_ITEMS.map((tab) => {
            const Icon = tab.icon;
            const active = currentView === tab.id || (
              tab.id === 'curriculum' && (currentView === 'study' || currentView === 'overview')
            );
            return (
              <button
                key={tab.id}
                onClick={() => onViewChange(tab.id)}
                className={`flex h-9 items-center whitespace-nowrap gap-1.5 rounded-xl px-3 text-[13px] transition-colors ${active ? 'bg-surface font-extrabold text-brand shadow-sm' : 'font-semibold text-muted hover:bg-surface hover:text-ink'}`}
                aria-current={active ? 'page' : undefined}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-1.5">
          {onResumeStudy && resumeLabel && currentView !== 'study' && (
            <button
              onClick={onResumeStudy}
              className="primary-button whitespace-nowrap mr-1 hidden !px-4 !py-2.5 text-xs xl:inline-flex"
              title={`${resumeLabel} 이어서 학습하기`}
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              이어서 학습
            </button>
          )}

          <button
            onClick={() => onViewChange('search')}
            className="secondary-button whitespace-nowrap !h-10 !w-10 !p-0"
            title="전체 검색"
            aria-label="전체 검색"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          <button
            onClick={() => onViewChange('review')}
            className={`secondary-button relative hidden whitespace-nowrap !h-10 !w-10 !p-0 sm:inline-flex xl:!w-auto ${(currentView === 'review' || currentView === 'bookmarks') ? '!border-brand !bg-brand-soft !text-brand' : ''}`}
            title="오늘의 복습"
            aria-label={`오늘의 복습${dueReviewCount > 0 ? `, ${dueReviewCount}개 대기` : ''}`}
          >
            <CalendarClock className="h-[18px] w-[18px]" />
            <span className="hidden pr-3 text-xs xl:inline">복습</span>
            {dueReviewCount > 0 && (
              <span className="absolute -right-1 -top-1 min-w-[18px] rounded-full bg-danger px-1 py-0.5 text-[9px] font-extrabold leading-none text-canvas">
                {dueReviewCount > 99 ? '99+' : dueReviewCount}
              </span>
            )}
          </button>

          <button
            onClick={cycleRate}
            className="secondary-button whitespace-nowrap !h-10 !px-2 min-[420px]:!px-2.5"
            title={`재생 속도 변경, 현재 ${rate.toFixed(1)}x`}
            aria-label={`재생 속도 ${rate.toFixed(1)}x, 클릭 시 변경`}
          >
            <Volume2 className="hidden h-4 w-4 text-brand min-[420px]:block" />
            <span className="inline whitespace-nowrap text-[10px] font-extrabold tabular-nums sm:text-[11px]">{rate.toFixed(1)}x</span>
          </button>

          <button
            onClick={onToggleDark}
            className="secondary-button whitespace-nowrap !h-10 !w-10 !p-0"
            title={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
            aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
          >
            {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>
        </div>
      </div>
    </header>
  );
};
