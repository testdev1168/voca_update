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
  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>({
    [selectedChapterId]: true,
  });

  // 모바일 화면에서 목차 시트 열림/닫힘 상태
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleChapter = (chapterId: string) => {
    setOpenChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  // Group by Part
  const parts = Array.from(new Set(bookSyllabus.map((c) => c.part)));

  const currentChapter = bookSyllabus.find((c) => c.id === selectedChapterId);
  const currentUnit = currentChapter?.units.find((u) => u.id === selectedUnitId);

  return (
    <>
      {/* 모바일 상단 목차 퀵 네비게이션 바 (lg 미만에서 항상 표시) */}
      <div className="lg:hidden w-full bg-white rounded-2xl border border-slate-200/90 p-3 shadow-xs mb-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 font-extrabold text-[11px] shrink-0 border border-indigo-100">
              CH 0{currentChapter?.chapterNumber}
            </span>
            <span className="text-xs font-bold text-slate-800 truncate">
              {currentUnit ? `U0${currentUnit.unitNumber}. ${currentUnit.title}` : currentChapter?.title}
            </span>
          </div>

          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-xs active:scale-95 transition-all shrink-0"
          >
            {isMobileOpen ? (
              <>
                <X className="w-3.5 h-3.5" />
                <span>목차 닫기</span>
              </>
            ) : (
              <>
                <Menu className="w-3.5 h-3.5" />
                <span>전체 목차</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 사이드바 본체 (PC에서는 좌측 고정 사이드바, 모바일에서는 펼쳐지는 아코디언 드로어) */}
      <aside
        className={`w-full lg:w-72 shrink-0 bg-white rounded-3xl border border-slate-200/80 p-4 shadow-sm self-start transition-all lg:sticky lg:top-20 ${
          isMobileOpen ? 'block mb-4' : 'hidden lg:block'
        }`}
      >
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                학습 목차 트리
              </h3>
              <p className="text-[11px] text-slate-400 font-medium">Part · Chapter · Unit</p>
            </div>
          </div>

          {/* 모바일 닫기 버튼 */}
          <button
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 max-h-[60vh] lg:max-h-[calc(100vh-14rem)] overflow-y-auto pr-1">
          {parts.map((partName) => {
            const chaptersInPart = bookSyllabus.filter((c) => c.part === partName);

            return (
              <div key={partName} className="space-y-1.5">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider px-2">
                  {partName}
                </div>

                {chaptersInPart.map((chapter) => {
                  const isOpen = !!openChapters[chapter.id];
                  const isCurrentChapter = chapter.id === selectedChapterId;

                  return (
                    <div key={chapter.id} className="rounded-2xl overflow-hidden border border-slate-100">
                      {/* Chapter Header */}
                      <button
                        onClick={() => toggleChapter(chapter.id)}
                        className={`w-full flex items-center justify-between p-2.5 text-left text-xs font-bold transition-colors ${
                          isCurrentChapter
                            ? 'bg-indigo-50/70 text-indigo-900'
                            : 'bg-slate-50/60 text-slate-700 hover:bg-slate-100/70'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          {isOpen ? (
                            <ChevronDown className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          )}
                          <span className="truncate">
                            CH 0{chapter.chapterNumber}. {chapter.title}
                          </span>
                        </div>

                        {!chapter.isReady && (
                          <span className="shrink-0 flex items-center gap-1 text-[10px] font-semibold text-slate-400 bg-slate-200/60 px-1.5 py-0.5 rounded">
                            <Lock className="w-2.5 h-2.5" />
                            <span>준비중</span>
                          </span>
                        )}
                      </button>

                      {/* Units Accordion List */}
                      {isOpen && (
                        <div className="p-1 space-y-0.5 bg-white">
                          {chapter.units.map((unit) => {
                            const isSelected = isCurrentChapter && unit.id === selectedUnitId;
                            const completedCount = completedSentencesCount[unit.id] || 0;

                            return (
                              <button
                                key={unit.id}
                                onClick={() => {
                                  if (chapter.isReady) {
                                    onSelectUnit(chapter.id, unit.id);
                                    setIsMobileOpen(false); // 모바일에서 선택 후 자동 닫기
                                  }
                                }}
                                disabled={!chapter.isReady}
                                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                                  isSelected
                                    ? 'bg-indigo-600 text-white font-bold shadow-xs'
                                    : chapter.isReady
                                    ? 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                    : 'text-slate-400 opacity-60 cursor-not-allowed'
                                }`}
                              >
                                <div className="flex items-center gap-2 truncate">
                                  <span className={isSelected ? 'text-indigo-200' : 'text-slate-400'}>
                                    U{unit.unitNumber < 10 ? `0${unit.unitNumber}` : unit.unitNumber}
                                  </span>
                                  <span className="truncate">{unit.title}</span>
                                </div>

                                {completedCount > 0 && (
                                  <span className="shrink-0 flex items-center gap-0.5 text-[10px]">
                                    <CheckCircle className={`w-3 h-3 ${isSelected ? 'text-white' : 'text-emerald-500'}`} />
                                    <span>{completedCount}</span>
                                  </span>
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
