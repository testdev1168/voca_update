import React from 'react';
import { vocabData } from '../../data/vocabData';
import { BookOpen, Volume2, GraduationCap, Compass, Sparkles, Sun, Moon, Play, Search, CalendarClock, Home, BookOpenText } from 'lucide-react';

type View = 'home' | 'study' | 'bookmarks' | 'overview' | 'vocab' | 'curriculum' | 'review' | 'search' | 'opic' | 'listening' | 'reading';

interface HeaderProps {
  currentView: View;
  onViewChange: (view: View) => void;
  dueReviewCount: number;
  completedCount: number;
  totalSentences: number;
  rate: number;
  onRateChange: (rate: number) => void;
  isDark: boolean;
  onToggleDark: () => void;
  onResumeStudy?: () => void;
  resumeLabel?: string | null;
}

// 배속 순환: 0.8 → 1.0 → 1.2 → 0.8
const RATES = [0.8, 1.0, 1.2] as const;

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onViewChange,
  dueReviewCount,
  completedCount,
  totalSentences,
  rate,
  onRateChange,
  isDark,
  onToggleDark,
  onResumeStudy,
  resumeLabel,
}) => {
  const progressPercent = totalSentences > 0
    ? Math.round((completedCount / totalSentences) * 100)
    : 0;

  // 배속 순환 클릭
  const cycleRate = () => {
    const idx = RATES.indexOf(rate as typeof RATES[number]);
    const next = RATES[(idx + 1) % RATES.length];
    onRateChange(next);
  };

  // 공통 컨트롤 버튼 스타일 (높이 통일: h-8)
  const ctrlBtn = "h-8 px-2.5 rounded-xl bg-slate-100/80 border border-slate-200/80 text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 transition-colors flex items-center justify-center gap-1.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400";

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-2xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 h-14 flex items-center justify-between gap-2">
        {/* Brand */}
        <button
          onClick={() => onViewChange('home')}
          className="flex items-center gap-2 cursor-pointer active:scale-98 transition-transform select-none shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-xl"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center text-white shadow-md shadow-indigo-100/60 shrink-0">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="hidden sm:block">
            <div className="flex items-center gap-1.5">
              <h1 className="text-sm font-black text-slate-900 tracking-tight whitespace-nowrap">
                보카그래머
              </h1>
              <span className="hidden lg:inline-flex text-[10px] px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-bold border border-indigo-100/80 whitespace-nowrap">
                문법 & 보카
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium hidden xl:block">
              문법 14챕터 50유닛 · 필수 어휘 {vocabData.length.toLocaleString()}단어
            </p>
          </div>
        </button>

        {/* Desktop Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-0.5 bg-slate-100/90 p-1 rounded-xl text-xs font-medium h-9">
          {(
            [
              { id: 'home' as View, label: '홈', icon: Home },
              { id: 'curriculum' as View, label: '문법', icon: Compass },
              { id: 'study' as View, label: '학습', icon: BookOpenText },
              { id: 'vocab' as View, label: `단어 ${vocabData.length.toLocaleString()}`, icon: GraduationCap },
              { id: 'opic' as View, label: '오픽', icon: Sparkles },
              { id: 'listening' as View, label: '리스닝', icon: BookOpenText },
              { id: 'reading' as View, label: '독해', icon: BookOpen },
              { id: 'review' as View, label: '복습', icon: CalendarClock, badge: dueReviewCount },
              { id: 'search' as View, label: '검색', icon: Search },
            ]
          ).map((tab) => {
            const Icon = tab.icon;
            const active = currentView === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onViewChange(tab.id)}
                className={`h-7 px-2.5 rounded-lg transition-colors flex items-center gap-1 ${
                  active
                    ? 'bg-white text-indigo-700 shadow-xs font-bold'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-white/60'
                } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400`}
              >
                <Icon className={`w-3.5 h-3.5 ${tab.id === 'review' && dueReviewCount > 0 ? 'text-rose-500' : ''}`} />
                <span className="whitespace-nowrap">{tab.label}</span>
                {tab.badge ? (
                  <span className="px-1 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[9px] font-bold">{tab.badge}</span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* 우측 컨트롤 (높이 h-8 통일) */}
        <div className="flex items-center gap-1.5">
          {onResumeStudy && resumeLabel && currentView !== 'study' && (
            <button
              onClick={onResumeStudy}
              className="h-8 px-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold transition-colors shadow-sm flex items-center gap-1 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              title={`${resumeLabel} 이어서 학습하기`}
            >
              <Play className="w-3 h-3 fill-white" />
              <span className="hidden lg:inline">이어서 학습</span>
            </button>
          )}

          {/* 배속: 1개 순환 버튼 */}
          <button
            onClick={cycleRate}
            className={`${ctrlBtn} !px-2 min-w-12`}
            title={`재생 속도 변경 (현재 ${rate.toFixed(1)}x — 클릭 시 순환)`}
            aria-label={`재생 속도 ${rate.toFixed(1)}x, 클릭 시 변경`}
          >
            <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
            <span className="text-[11px] font-extrabold text-slate-700 tabular-nums">{rate.toFixed(1)}x</span>
          </button>

          {/* 다크모드 */}
          <button
            onClick={onToggleDark}
            className={`${ctrlBtn} !px-2`}
            title={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
            aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          {/* 진행률 뱃지 */}
          <div className="h-8 px-2.5 rounded-xl bg-slate-100/70 border border-slate-200/60 flex items-center gap-1 shrink-0">
            <Sparkles className="w-3 h-3 text-emerald-500" />
            <span className="text-[11px] font-extrabold text-slate-700 tabular-nums">{progressPercent}%</span>
          </div>
        </div>
      </div>
    </header>
  );
};
