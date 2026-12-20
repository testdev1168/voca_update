// 모바일 하단 내비게이션: 현재 뷰에 따라 메뉴 구성을 다르게 표시 (컨텍스트별 바로가기)
import React from 'react';
import {
  Home, Compass, GraduationCap, Star, CalendarClock,
  Music, BookOpenText, Search, Layers, ListChecks,
  Brain, FileText, Eye, PenLine, Trophy,
  CheckCircle2 as CheckCircle2Icon
} from 'lucide-react';

type View = 'home' | 'study' | 'bookmarks' | 'overview' | 'vocab' | 'curriculum' | 'review' | 'search' | 'opic' | 'listening' | 'reading';

// 하단바 메뉴 클릭 시 전달되는 프리셋: localStorage에 저장할 필터 값들
export interface NavPreset {
  view: View;
  storage?: Record<string, unknown>;
}

interface NavItem {
  id: string;           // 메뉴 고유 id
  label: string;
  icon: React.ElementType;
  preset: NavPreset;   // 클릭 시 적용할 뷰 + localStorage 프리셋
  isActive?: boolean;   // 현재 뷰에서 활성 상태인지
  badge?: number;
}

interface BottomNavProps {
  currentView: View;
  onNavigate: (preset: NavPreset) => void;
  bookmarkCount: number;
  dueReviewCount?: number;
}

// 뷰별 하단바 메뉴 정의
const NAV_CONFIG: Record<View, NavItem[]> = {
  // 홈: 기본 5개 (기존과 동일)
  home: [
    { id: 'home', label: '홈', icon: Home, preset: { view: 'home' }, isActive: true },
    { id: 'curriculum', label: '문법', icon: Compass, preset: { view: 'curriculum' } },
    { id: 'vocab', label: '단어장', icon: GraduationCap, preset: { view: 'vocab' } },
    { id: 'review', label: '복습', icon: CalendarClock, preset: { view: 'review' }, badge: 0 },
    { id: 'bookmarks', label: '북마크', icon: Star, preset: { view: 'bookmarks' }, badge: 0 },
  ],
  // 문법 학습 뷰: 문법 관련 메뉴
  curriculum: [
    { id: 'home', label: '홈', icon: Home, preset: { view: 'home' } },
    { id: 'curriculum', label: '커리큘럼', icon: Compass, preset: { view: 'curriculum' }, isActive: true },
    { id: 'study', label: '유닛학습', icon: Layers, preset: { view: 'study' } },
    { id: 'search', label: '검색', icon: Search, preset: { view: 'search' } },
    { id: 'review', label: '복습', icon: CalendarClock, preset: { view: 'review' }, badge: 0 },
  ],
  study: [
    { id: 'home', label: '홈', icon: Home, preset: { view: 'home' } },
    { id: 'curriculum', label: '커리큘럼', icon: Compass, preset: { view: 'curriculum' } },
    { id: 'study', label: '유닛학습', icon: Layers, preset: { view: 'study' }, isActive: true },
    { id: 'search', label: '검색', icon: Search, preset: { view: 'search' } },
    { id: 'review', label: '복습', icon: CalendarClock, preset: { view: 'review' }, badge: 0 },
  ],
  overview: [
    { id: 'home', label: '홈', icon: Home, preset: { view: 'home' } },
    { id: 'curriculum', label: '커리큘럼', icon: Compass, preset: { view: 'curriculum' } },
    { id: 'study', label: '유닛학습', icon: Layers, preset: { view: 'study' } },
    { id: 'search', label: '검색', icon: Search, preset: { view: 'search' } },
    { id: 'review', label: '복습', icon: CalendarClock, preset: { view: 'review' }, badge: 0 },
  ],
  // 단어장 뷰: 단어 학습 관련 메뉴만
  vocab: [
    { id: 'home', label: '홈', icon: Home, preset: { view: 'home' } },
    { id: 'all', label: '전체', icon: Layers, preset: { view: 'vocab', storage: { vocab_day: 0, vocab_filter_status: 'unmemorized' } }, isActive: true },
    { id: 'day', label: 'Day학습', icon: CalendarClock, preset: { view: 'vocab', storage: { vocab_day: 1 } } },
    { id: 'memorized', label: '외운단어', icon: CheckCircle2Icon, preset: { view: 'vocab', storage: { vocab_filter_status: 'memorized' } } },
    { id: 'search', label: '검색', icon: Search, preset: { view: 'search' } },
  ],
  // 오픽 뷰: 오픽 관련 메뉴
  opic: [
    { id: 'home', label: '홈', icon: Home, preset: { view: 'home' } },
    { id: 'all', label: '전체', icon: ListChecks, preset: { view: 'opic', storage: { opic_week: 'all', opic_level: 'all', opic_memorized_only: false } }, isActive: true },
    { id: 'week', label: '주차별', icon: CalendarClock, preset: { view: 'opic', storage: { opic_week: 1, opic_level: 'all', opic_memorized_only: false } } },
    { id: 'memorized', label: '외운것', icon: CheckCircle2Icon, preset: { view: 'opic', storage: { opic_memorized_only: true } } },
    { id: 'test', label: '모의고사', icon: Trophy, preset: { view: 'opic', storage: { opic_mode: 'test' } } },
  ],
  // 리스닝 뷰: 리스닝 관련 메뉴
  listening: [
    { id: 'home', label: '홈', icon: Home, preset: { view: 'home' } },
    { id: 'all', label: '전체', icon: Music, preset: { view: 'listening', storage: { listening_level: 'all', listening_mode: 'lyrics' } }, isActive: true },
    { id: 'lyrics', label: '가사', icon: Eye, preset: { view: 'listening', storage: { listening_mode: 'lyrics' } } },
    { id: 'cloze', label: '빈칸', icon: PenLine, preset: { view: 'listening', storage: { listening_mode: 'cloze' } } },
    { id: 'search', label: '검색', icon: Search, preset: { view: 'search' } },
  ],
  // 독해 뷰: 독해関連 메뉴
  reading: [
    { id: 'home', label: '홈', icon: Home, preset: { view: 'home' } },
    { id: 'all', label: '전체', icon: BookOpenText, preset: { view: 'reading', storage: { reading_level: 'all' } }, isActive: true },
    { id: 'easy', label: '쉬움', icon: FileText, preset: { view: 'reading', storage: { reading_level: 'easy' } } },
    { id: 'medium', label: '보통', icon: FileText, preset: { view: 'reading', storage: { reading_level: 'medium' } } },
    { id: 'hard', label: '어려움', icon: FileText, preset: { view: 'reading', storage: { reading_level: 'hard' } } },
  ],
  // 복습 뷰
  review: [
    { id: 'home', label: '홈', icon: Home, preset: { view: 'home' } },
    { id: 'review', label: '오늘복습', icon: Brain, preset: { view: 'review' }, isActive: true },
    { id: 'bookmarks', label: '북마크', icon: Star, preset: { view: 'bookmarks' }, badge: 0 },
    { id: 'search', label: '검색', icon: Search, preset: { view: 'search' } },
    { id: 'vocab', label: '단어장', icon: GraduationCap, preset: { view: 'vocab' } },
  ],
  // 북마크 뷰
  bookmarks: [
    { id: 'home', label: '홈', icon: Home, preset: { view: 'home' } },
    { id: 'bookmarks', label: '북마크', icon: Star, preset: { view: 'bookmarks' }, isActive: true, badge: 0 },
    { id: 'review', label: '복습', icon: CalendarClock, preset: { view: 'review' }, badge: 0 },
    { id: 'search', label: '검색', icon: Search, preset: { view: 'search' } },
    { id: 'vocab', label: '단어장', icon: GraduationCap, preset: { view: 'vocab' } },
  ],
  // 검색 뷰
  search: [
    { id: 'home', label: '홈', icon: Home, preset: { view: 'home' } },
    { id: 'search', label: '검색', icon: Search, preset: { view: 'search' }, isActive: true },
    { id: 'vocab', label: '단어장', icon: GraduationCap, preset: { view: 'vocab' } },
    { id: 'review', label: '복습', icon: CalendarClock, preset: { view: 'review' }, badge: 0 },
    { id: 'bookmarks', label: '북마크', icon: Star, preset: { view: 'bookmarks' }, badge: 0 },
  ],
};

export const BottomNav: React.FC<BottomNavProps> = ({
  currentView,
  onNavigate,
  bookmarkCount,
  dueReviewCount = 0,
}) => {
  // 현재 뷰에 맞는 메뉴セット 선택 (없으면 홈 기본값)
  const items = NAV_CONFIG[currentView] ?? NAV_CONFIG.home;

  // 뱃지 값 주입 (복습/북마크 카운트)
  const navItems: NavItem[] = items.map((item) => {
    if (item.id === 'review' && dueReviewCount > 0) return { ...item, badge: dueReviewCount };
    if (item.id === 'bookmarks' && bookmarkCount > 0) return { ...item, badge: bookmarkCount };
    return item;
  });

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-t border-slate-200/90 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] pb-safe">
      <div className="flex items-center justify-around px-2 py-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          // 홈 뷰에서는 현재 뷰와 id가 같으면 활성, 그 외 뷰에서는 preset.view가 현재 뷰와 같고 isActive면 활성
          const isActive = currentView === 'home'
            ? item.preset.view === 'home'
            : (item.isActive === true && item.preset.view === currentView);

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.preset)}
              className={`flex-1 flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all relative select-none ${
                isActive
                  ? 'text-indigo-600 font-bold'
                  : 'text-slate-400 hover:text-slate-600 font-medium'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110 stroke-[2.5]' : 'stroke-2'}`} />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-1 -right-2 px-1.5 py-0.2 rounded-full bg-amber-500 text-white text-[9px] font-black shadow-xs">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] mt-0.5 tracking-tight ${isActive ? 'text-indigo-600 font-black' : 'text-slate-500'}`}>
                {item.label}
              </span>
              {isActive && (
                <span className="absolute bottom-0 w-6 h-0.5 bg-indigo-600 rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
