import React from 'react';
import { Compass, BookOpen, GraduationCap, Star, Search, CalendarClock } from 'lucide-react';

type View = 'study' | 'bookmarks' | 'overview' | 'vocab' | 'curriculum' | 'review' | 'search' | 'opic' | 'listening' | 'reading';

interface BottomNavProps {
  currentView: View;
  onViewChange: (view: View) => void;
  bookmarkCount: number;
  dueReviewCount?: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentView,
  onViewChange,
  bookmarkCount,
  dueReviewCount = 0,
}) => {
  const navItems = [
    {
      id: 'curriculum' as const,
      label: '길라잡이',
      icon: Compass,
    },
    {
      id: 'study' as const,
      label: '문법 학습',
      icon: BookOpen,
    },
    {
      id: 'vocab' as const,
      label: '단어장',
      icon: GraduationCap,
    },
    {
      id: 'search' as const,
      label: '검색',
      icon: Search,
    },
    {
      id: 'review' as const,
      label: '복습',
      icon: CalendarClock,
      badge: dueReviewCount > 0 ? dueReviewCount : undefined,
    },
    {
      id: 'bookmarks' as const,
      label: '북마크',
      icon: Star,
      badge: bookmarkCount > 0 ? bookmarkCount : undefined,
    },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-t border-slate-200/90 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] pb-safe">
      <div className="flex items-center justify-around px-2 py-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex-1 flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all relative select-none ${
                isActive
                  ? 'text-indigo-600 font-bold'
                  : 'text-slate-400 hover:text-slate-600 font-medium'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110 stroke-[2.5]' : 'stroke-2'}`} />
                {item.badge !== undefined && (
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
