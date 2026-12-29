import React from 'react';

export type StudyTab = 'concept' | 'sentences' | 'quiz';

interface StudyTabsProps {
  activeTab: StudyTab;
  sentenceCount: number;
  onChange: (tab: StudyTab) => void;
}

const TABS: Array<{ id: StudyTab; label: string }> = [
  { id: 'concept', label: '개념' },
  { id: 'sentences', label: '문장' },
  { id: 'quiz', label: '퀴즈' },
];

export const StudyTabs: React.FC<StudyTabsProps> = ({ activeTab, sentenceCount, onChange }) => {
  return (
    <div className="grid grid-cols-3 gap-1 rounded-2xl border border-line bg-subtle p-1" aria-label="문법 학습 영역">
      {TABS.map((tab) => {
        const active = activeTab === tab.id;
        const label = tab.id === 'sentences' ? `${tab.label} ${sentenceCount}` : tab.label;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`min-h-11 rounded-xl px-3 text-sm font-bold transition-colors ${active ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:bg-surface/60 hover:text-ink'}`}
            aria-pressed={active}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
};
