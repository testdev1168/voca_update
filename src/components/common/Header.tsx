import React from 'react';
import { vocabData } from '../../data/vocabData';
import { BookOpen, Star, Volume2, GraduationCap, Compass, Sparkles, Sun, Moon, Play, Search, CalendarClock, Mic, Music, BookOpenText } from 'lucide-react';

type View = 'study' | 'bookmarks' | 'overview' | 'vocab' | 'curriculum' | 'review' | 'search' | 'opic' | 'listening' | 'reading';

interface HeaderProps {
  currentView: View;
  onViewChange: (view: View) => void;
  bookmarkCount: number;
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

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onViewChange,
  bookmarkCount,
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

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-2xs">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand */}
        <div 
          className="flex items-center space-x-2.5 cursor-pointer active:scale-98 transition-transform select-none" 
          onClick={() => onViewChange('curriculum')}
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center text-white shadow-md shadow-indigo-100 shrink-0">
            <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-sm sm:text-base font-black text-slate-900 tracking-tight whitespace-nowrap">
                보카그래머
              </h1>
              <span className="hidden sm:inline-flex text-[10px] px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-bold border border-indigo-100/80 whitespace-nowrap">
                문법 & 보카
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-slate-400 font-medium hidden sm:block">
              문법 14챕터 50유닛 · 필수 어휘 {vocabData.length.toLocaleString()}단어
            </p>
          </div>
        </div>

        {/* Desktop Navigation Tabs (sm 이상에서만 표시) */}
        <div className="hidden md:flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl text-xs font-medium">
          <button
            onClick={() => onViewChange('curriculum')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              currentView === 'curriculum'
                ? 'bg-indigo-600 text-white shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>2주/4주 길라잡이</span>
          </button>
          <button
            onClick={() => onViewChange('study')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              currentView === 'study'
                ? 'bg-white text-indigo-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Unit별 학습
          </button>
          <button
            onClick={() => onViewChange('overview')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              currentView === 'overview'
                ? 'bg-white text-indigo-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            형식 훑어보기
          </button>
          <button
            onClick={() => onViewChange('vocab')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              currentView === 'vocab'
                ? 'bg-white text-indigo-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>필수 영단어 ({vocabData.length.toLocaleString()})</span>
          </button>
          <button
            onClick={() => onViewChange('bookmarks')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              currentView === 'bookmarks'
                ? 'bg-white text-amber-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${bookmarkCount > 0 ? 'text-amber-500 fill-amber-500' : ''}`} />
            <span>북마크</span>
            {bookmarkCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                {bookmarkCount}
              </span>
            )}
          </button>
          <button
            onClick={() => onViewChange('review')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              currentView === 'review'
                ? 'bg-white text-rose-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <CalendarClock className={`w-3.5 h-3.5 ${dueReviewCount > 0 ? 'text-rose-500' : ''}`} />
            <span>복습</span>
            {dueReviewCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold">
                {dueReviewCount}
              </span>
            )}
          </button>
          <button
            onClick={() => onViewChange('search')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              currentView === 'search'
                ? 'bg-white text-indigo-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>검색</span>
          </button>
          <button
            onClick={() => onViewChange('opic')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              currentView === 'opic'
                ? 'bg-white text-purple-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
            <span>오픽</span>
          </button>
          <button
            onClick={() => onViewChange('listening')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              currentView === 'listening'
                ? 'bg-white text-sky-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Music className="w-3.5 h-3.5" />
            <span>리스닝</span>
          </button>
          <button
            onClick={() => onViewChange('reading')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              currentView === 'reading'
                ? 'bg-white text-emerald-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpenText className="w-3.5 h-3.5" />
            <span>독해</span>
          </button>
        </div>

        {/* TTS Speed & Progress Control (모바일에서는 다크모드+진행률만, 속도는 숨김) */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          {onResumeStudy && resumeLabel && currentView !== 'study' && (
            <button
              onClick={onResumeStudy}
              className="flex items-center gap-1 px-2 sm:px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] sm:text-xs font-bold transition-colors shadow-sm shrink-0"
              title={`${resumeLabel} 이어서 학습하기`}
            >
              <Play className="w-3 h-3 fill-white" />
              <span className="hidden sm:inline">이어서 학습</span>
            </button>
          )}
          <button
            onClick={onToggleDark}
            className="p-1.5 sm:p-2 rounded-xl bg-slate-100/80 border border-slate-200/80 text-slate-500 hover:text-slate-800 transition-colors shrink-0"
            title={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
            aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          <div className="hidden sm:flex items-center gap-1 text-xs text-slate-600 bg-slate-100/80 border border-slate-200/80 px-2 py-1 rounded-xl">
            <Volume2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <div className="flex items-center">
              {[0.8, 1.0, 1.2].map((speed) => (
                <button
                  key={speed}
                  onClick={() => onRateChange(speed)}
                  className={`px-1.5 py-0.5 rounded-md text-[11px] font-bold transition-all ${
                    rate === speed
                      ? 'bg-indigo-600 text-white shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {speed.toFixed(1)}x
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1 bg-slate-100/70 border border-slate-200/60 px-2 py-1 rounded-xl shrink-0">
            <Sparkles className="w-3 h-3 text-emerald-500" />
            <span className="text-[11px] font-extrabold text-slate-700">
              {progressPercent}%
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
