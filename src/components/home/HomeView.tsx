// 메인 대시보드: 6개 학습 영역을 큰 카드로 구분하여 진입하는 홈 화면
import React from 'react';
import {
  BookOpen, GraduationCap, Mic, Music, BookOpenText,
  CalendarClock, ArrowRight, Play, Flame, Sparkles
} from 'lucide-react';
import { vocabData } from '../../data/vocabData';
import { opicQuestions } from '../../data/opicData';
import { lyricSongs } from '../../data/lyricsData';
import { readingPassages } from '../../data/readingData';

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
  subtitle: string;
  count: string;
  gradient: string;
  iconBg: string;
  iconColor: string;
  hoverBorder: string;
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
      subtitle: '2주/4주/8주 길라잡이 커리큘럼 + 14챕터 50유닛',
      count: '50유닛',
      gradient: 'from-indigo-500 to-blue-500',
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
      hoverBorder: 'hover:border-indigo-400',
    },
    {
      id: 'vocab',
      icon: GraduationCap,
      title: '단어장',
      subtitle: '초·중·고 필수 영단어 플래시카드',
      count: `${vocabData.length.toLocaleString()}개`,
      gradient: 'from-amber-500 to-orange-500',
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
      hoverBorder: 'hover:border-amber-400',
    },
    {
      id: 'opic',
      icon: Mic,
      title: '오픽 스피킹',
      subtitle: 'IM/IH 빈출 질문 + 모범답안 + 마이크 녹음',
      count: `${opicQuestions.length}문항`,
      gradient: 'from-purple-500 to-violet-500',
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600',
      hoverBorder: 'hover:border-purple-400',
    },
    {
      id: 'listening',
      icon: Music,
      title: '리스닝',
      subtitle: 'TTS 가사 낭독 + 빈칸 맞히기 + 쉐도잉',
      count: `${lyricSongs.length}세트`,
      gradient: 'from-sky-500 to-cyan-500',
      iconBg: 'bg-sky-50',
      iconColor: 'text-sky-600',
      hoverBorder: 'hover:border-sky-400',
    },
    {
      id: 'reading',
      icon: BookOpenText,
      title: '독해',
      subtitle: '영어 지문 읽기 + 3문항客관식 문제 풀이',
      count: `${readingPassages.length}편`,
      gradient: 'from-emerald-500 to-teal-500',
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      hoverBorder: 'hover:border-emerald-400',
    },
    {
      id: 'review',
      icon: CalendarClock,
      title: '복습 & 관리',
      subtitle: 'SRS 간격반복 복습, 북마크, 전역 검색',
      count: dueReviewCount > 0 ? `복습 ${dueReviewCount}개 대기` : `북마크 ${bookmarkCount}개`,
      gradient: 'from-rose-500 to-pink-500',
      iconBg: 'bg-rose-50',
      iconColor: 'text-rose-600',
      hoverBorder: 'hover:border-rose-400',
    },
  ];

  return (
    <div className="space-y-6">
      {/* 상단 환영 배너 */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-900 rounded-3xl p-4 sm:p-5 text-white shadow-xl">
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            {streak > 0 ? `${streak}일 연속 학습 중!` : '오늘도 영어 한 걸음!'}
          </span>
          {dueReviewCount > 0 && (
            <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold flex items-center gap-1">
              <CalendarClock className="w-3.5 h-3.5" />
              오늘 복습할 항목 {dueReviewCount}개
            </span>
          )}
        </div>
        <h2 className="text-2xl sm:text-3xl font-black mt-3 tracking-tight">
          오늘 뭐부터 공부할까?
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl leading-relaxed">
          아래 영역 중 하나를選んで 집중하세요. 매일 조금씩, 꾸준히!
        </p>

        {/* 이어서 학습하기 */}
        {onResumeStudy && resumeLabel && (
          <button
            onClick={onResumeStudy}
            className="mt-4 flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl px-4 py-2.5 text-sm font-bold transition-all"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>이어서 학습하기: {resumeLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 6개 섹션 카드 그리드 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <button
              key={section.id}
              onClick={() => onViewChange(section.id)}
              className={`group text-left bg-white rounded-2xl p-5 border-2 border-slate-100 ${section.hoverBorder} hover:shadow-lg transition-all duration-200 flex flex-col gap-3`}
            >
              <div className="flex items-start justify-between">
                <div className={`w-12 h-12 rounded-2xl ${section.iconBg} flex items-center justify-center shrink-0`}>
                  <Icon className={`w-6 h-6 ${section.iconColor}`} />
                </div>
                <span className={`text-xs font-black px-2.5 py-1 rounded-full bg-gradient-to-r ${section.gradient} text-white`}>
                  {section.count}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 group-hover:text-indigo-700 transition-colors flex items-center gap-1.5">
                  {section.title}
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all" />
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  {section.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* 빠른 접근: 복습/북마크/검색 바로가기 */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onViewChange('review')}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold hover:bg-rose-100 transition-colors"
        >
          <CalendarClock className="w-3.5 h-3.5" />
          SRS 복습 {dueReviewCount > 0 && `(${dueReviewCount})`}
        </button>
        <button
          onClick={() => onViewChange('bookmarks')}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold hover:bg-amber-100 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5" />
          북마크 {bookmarkCount > 0 && `(${bookmarkCount})`}
        </button>
        <button
          onClick={() => onViewChange('search')}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-200 transition-colors"
        >
          🔍 전역 검색
        </button>
      </div>
    </div>
  );
};
