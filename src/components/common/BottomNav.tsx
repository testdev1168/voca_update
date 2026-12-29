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
  dueReviewCount?: number;
}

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
  const navItems = NAV_ITEMS.map((item) => (
    item.id === 'review' && dueReviewCount > 0 ? { ...item, badge: dueReviewCount } : item
  ));

  return (
    <nav className="safe-bottom fixed inset-x-0 bottom-0 z-50 border-t border-line bg-[var(--header)] shadow-[0_-12px_32px_-24px_rgba(23,32,51,0.35)] backdrop-blur-xl lg:hidden" aria-label="모바일 주요 메뉴">
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-2 pt-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.view === currentView || (
            item.view === 'review' && currentView === 'bookmarks'
          ) || (
            item.view === 'curriculum' && (currentView === 'study' || currentView === 'overview')
          );

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.view)}
              className="relative flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 whitespace-nowrap rounded-2xl px-1 py-1.5"
              aria-current={isActive ? 'page' : undefined}
            >
              <span className={`relative flex h-8 w-12 items-center justify-center rounded-full transition-colors ${isActive ? 'bg-brand-soft text-brand' : 'text-faint'}`}>
                <Icon className={`h-5 w-5 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.8]'}`} />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -right-0.5 -top-1 min-w-[18px] rounded-full bg-danger px-1 py-0.5 text-[9px] font-extrabold leading-none text-canvas shadow-sm">
                    {item.badge > 99 ? '99+' : item.badge}
                  </span>
                )}
              </span>
              <span className={`text-[11px] tracking-tight ${isActive ? 'font-extrabold text-brand' : 'font-semibold text-muted'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
