import React, { useState } from 'react';
import { bookSyllabus } from '../../data/chaptersData';
import { ChevronDown, ChevronRight, BookOpen, CheckCircle, Lock, Menu, X } from 'lucide-react';

interface SidebarTreeProps {
  selectedChapterId: string;
  selectedUnitId: string;
  onSelectUnit: (chapterId: string, unitId: string) => void;
  completedSentencesCount: Record<string, number>;
}

export const SidebarTree: React.FC<SidebarTreeProps> = ({
  selectedChapterId,
  selectedUnitId,
  onSelectUnit,
  completedSentencesCount,
}) => {
  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>({ [selectedChapterId]: true });
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const parts = Array.from(new Set(bookSyllabus.map((chapter) => chapter.part)));
  const currentChapter = bookSyllabus.find((chapter) => chapter.id === selectedChapterId);
  const currentUnit = currentChapter?.units.find((unit) => unit.id === selectedUnitId);

  const toggleChapter = (chapterId: string) => {
    setOpenChapters((prev) => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  return (
    <>
      <div className="surface-card mb-4 w-full p-3 lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="shrink-0 rounded-lg bg-brand-soft px-2 py-1 text-[11px] font-extrabold text-brand">CH {String(currentChapter?.chapterNumber ?? 0).padStart(2, '0')}</span>
            <span className="truncate text-xs font-bold text-ink">{currentUnit ? `U${String(currentUnit.unitNumber).padStart(2, '0')}. ${currentUnit.title}` : currentChapter?.title}</span>
          </div>
          <button onClick={() => setIsMobileOpen(!isMobileOpen)} className="secondary-button shrink-0 !px-3 !py-2 text-xs" aria-expanded={isMobileOpen}>
            {isMobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>{isMobileOpen ? '닫기' : '전체 목차'}</span>
          </button>
        </div>
      </div>

      <aside className={`surface-card w-full shrink-0 self-start p-4 transition-all lg:sticky lg:top-24 lg:block lg:w-72 ${isMobileOpen ? 'mb-4 block' : 'hidden'}`}>
        <div className="mb-3 flex items-center justify-between border-b border-line pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-brand"><BookOpen className="h-4 w-4" /></span>
            <div>
              <h3 className="text-sm font-extrabold text-ink">학습 목차</h3>
              <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-faint">Part · Chapter · Unit</p>
            </div>
          </div>
          <button onClick={() => setIsMobileOpen(false)} className="flex h-8 w-8 items-center justify-center rounded-lg text-faint hover:bg-subtle hover:text-ink lg:hidden" aria-label="목차 닫기">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] space-y-4 overflow-y-auto pr-1 lg:max-h-[calc(100vh-14rem)]">
          {parts.map((partName) => {
            const chaptersInPart = bookSyllabus.filter((chapter) => chapter.part === partName);
            return (
              <div key={partName} className="space-y-2">
                <div className="px-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-faint">{partName}</div>
                {chaptersInPart.map((chapter) => {
                  const isOpen = Boolean(openChapters[chapter.id]);
                  const isCurrentChapter = chapter.id === selectedChapterId;
                  return (
                    <div key={chapter.id} className="overflow-hidden rounded-2xl border border-line">
                      <button
                        onClick={() => toggleChapter(chapter.id)}
                        className={`flex w-full items-center justify-between gap-2 p-3 text-left text-xs font-bold transition-colors ${isCurrentChapter ? 'bg-brand-soft text-brand' : 'bg-surface text-muted hover:bg-subtle hover:text-ink'}`}
                        aria-expanded={isOpen}
                      >
                        <span className="flex min-w-0 items-center gap-1.5">
                          {isOpen ? <ChevronDown className="h-3.5 w-3.5 shrink-0" /> : <ChevronRight className="h-3.5 w-3.5 shrink-0" />}
                          <span className="truncate">CH {String(chapter.chapterNumber).padStart(2, '0')}. {chapter.title}</span>
                        </span>
                        {!chapter.isReady && (
                          <span className="flex shrink-0 items-center gap-1 rounded-md bg-subtle px-1.5 py-1 text-[10px] font-semibold text-faint"><Lock className="h-2.5 w-2.5" />준비중</span>
                        )}
                      </button>

                      {isOpen && (
                        <div className="space-y-1 bg-surface p-1.5">
                          {chapter.units.map((unit) => {
                            const isSelected = isCurrentChapter && unit.id === selectedUnitId;
                            const completedCount = completedSentencesCount[unit.id] || 0;
                            return (
                              <button
                                key={unit.id}
                                onClick={() => {
                                  if (chapter.isReady) {
                                    onSelectUnit(chapter.id, unit.id);
                                    setIsMobileOpen(false);
                                  }
                                }}
                                disabled={!chapter.isReady}
                                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition-colors ${isSelected ? 'bg-brand font-bold text-white dark:text-[#0b1020]' : chapter.isReady ? 'text-muted hover:bg-subtle hover:text-ink' : 'cursor-not-allowed text-faint opacity-60'}`}
                              >
                                <span className="flex min-w-0 items-center gap-2">
                                  <span className={isSelected ? 'text-white/70 dark:text-[#0b1020]/70' : 'text-faint'}>U{String(unit.unitNumber).padStart(2, '0')}</span>
                                  <span className="truncate">{unit.title}</span>
                                </span>
                                {completedCount > 0 && (
                                  <span className="flex shrink-0 items-center gap-1 text-[10px]"><CheckCircle className={`h-3 w-3 ${isSelected ? '' : 'text-emerald-500'}`} />{completedCount}</span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </aside>
    </>
  );
};
