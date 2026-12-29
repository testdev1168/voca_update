import React from 'react';
import { ArrowLeft, Menu, Moon, Sun, Volume2, X } from 'lucide-react';

const RATES = [0.8, 1.0, 1.2] as const;

interface StudyMobileHeaderProps {
  mode: 'overview' | 'detail';
  weekNumber: number;
  dayNumber: number;
  unitTitle: string;
  sentenceIndex: number;
  sentenceCount: number;
  treeOpen: boolean;
  onBack: () => void;
  onToggleTree: () => void;
  rate: number;
  onRateChange: (rate: number) => void;
  isDark: boolean;
  onToggleDark: () => void;
}

export const StudyMobileHeader: React.FC<StudyMobileHeaderProps> = ({
  mode,
  weekNumber,
  dayNumber,
  unitTitle,
  sentenceIndex,
  sentenceCount,
  treeOpen,
  onBack,
  onToggleTree,
  rate,
  onRateChange,
  isDark,
  onToggleDark,
}) => {
  const detail = mode === 'detail';
  const cycleRate = () => {
    const index = RATES.indexOf(rate as typeof RATES[number]);
    onRateChange(RATES[(index + 1) % RATES.length]);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-[var(--header)] backdrop-blur-xl lg:hidden">
      <div className="flex min-h-16 items-center justify-between gap-2 px-4 py-2">
        <button type="button" onClick={onBack} className="flex min-w-0 items-center gap-2 rounded-xl py-2 text-left" aria-label={detail ? '문장 목록으로 돌아가기' : '커리큘럼으로 돌아가기'}>
          <ArrowLeft className="h-5 w-5 shrink-0 text-ink" />
          <span className="min-w-0 flex-1 truncate text-lg font-extrabold tracking-[-0.03em] text-ink">
            {detail ? `${unitTitle} 문장` : `W${weekNumber} · D${dayNumber}`}
          </span>
          {detail && (
            <span className="shrink-0 rounded-full bg-subtle px-2 py-1 text-[11px] font-bold tabular-nums text-muted">
              {String(sentenceIndex + 1).padStart(2, '0')} / {sentenceCount}
            </span>
          )}
        </button>

        <div className="flex shrink-0 items-center gap-1.5">
          {!detail && (
            <button type="button" onClick={onToggleTree} className="secondary-button !h-10 !px-3 text-xs" aria-expanded={treeOpen}>
              {treeOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              {treeOpen ? '닫기' : '목차'}
            </button>
          )}
          {detail && (
            <button type="button" onClick={cycleRate} className="secondary-button !h-10 !px-2.5 text-[11px] tabular-nums" aria-label={`재생 속도 ${rate.toFixed(1)}x, 클릭 시 변경`}>
              <Volume2 className="h-4 w-4 text-brand" />
              {rate.toFixed(1)}x
            </button>
          )}
          <button type="button" onClick={onToggleDark} className="secondary-button !h-10 !w-10 !p-0" aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}>
            {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>
        </div>
      </div>
    </header>
  );
};
