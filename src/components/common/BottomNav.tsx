// 모바일 하단 내비게이션: 모든 화면에서 동일한 5개 메뉴로 고정 (일관성 + 필터 리셋 방지)
import React from 'react';
import { Home, Compass, GraduationCap, CalendarClock, Search } from 'lucide-react';

export type View = 'home' | 'study' | 'bookmarks' | 'overview' | 'vocab' | 'curriculum' | 'review' | 'search' | 'opic' | 'listening' | 'reading';

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  view: View;
  badge?: number;
}

interface BottomNavProps {
  currentView: View;
  onNavigate: (view: View) => void;
  bookmarkCount: number;
  dueReviewCount?: number;
}

// 모든 뷰에서 동일한 메뉴 구성 유지 — 탭 전환이 필터/상태를 리셋하지 않음
const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: '홈', icon: Home, view: 'home' },
  { id: 'curriculum', label: '문법', icon: Compass, view: 'curriculum' },
  { id: 'vocab', label: '단어장', icon: GraduationCap, view: 'vocab' },
  { id: 'review', label: '복습', icon: CalendarClock, view: 'review' },
  { id: 'search', label: '검색', icon: Search, view: 'search' },
];

export const BottomNav: React.FC<BottomNavProps> = ({
  currentView,
  onNavigate,
  dueReviewCount = 0,
}) => {
  const navItems: NavItem[] = NAV_ITEMS.map((item) => {
    if (item.id === 'review' && dueReviewCount > 0) return { ...item, badge: dueReviewCount };
    return item;
  });

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-t border-slate-200/90 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] pb-safe">
      <div className="flex items-center justify-around px-2 py-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.view === currentView;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.view)}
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
