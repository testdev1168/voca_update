import React, { useState } from 'react';
import { PageHeader } from '../common/PageHeader';
import { allChapters } from '../../data/allChapters';
import { BookOpen, Layers, Sparkles, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

interface OverviewViewProps {
  onSelectUnit: (chapterId: string, unitId: string) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({ onSelectUnit }) => {
  const [openChapterId, setOpenChapterId] = useState<string>('chapter-01');

  return (
    <div className="space-y-6">
      <PageHeader
        icon={Layers}
        eyebrow="Grammar overview"
        title="14개 챕터, 문장 형식을 한눈에"
        description="챕터별 핵심 문법 형식과 패턴, 의미, 대표 동사를 정리했습니다. 궁금한 챕터를 펼쳐 확인하고 바로 학습을 시작해보세요."
      />

      {/* Chapter Accordions */}
      <div className="space-y-3">
        {allChapters.map((chapter) => {
          const isOpen = openChapterId === chapter.id;

          return (
            <div
              key={chapter.id}
              className="bg-surface rounded-3xl border border-line shadow-sm overflow-hidden"
            >
              {/* Chapter Header */}
              <div className={`flex items-center gap-3 p-5 sm:p-6 transition-colors ${isOpen ? 'bg-brand-soft' : 'hover:bg-subtle'}`}>
                <button
                  onClick={() => setOpenChapterId(isOpen ? '' : chapter.id)}
                  className="flex min-w-0 flex-1 items-center justify-between gap-3 text-left"
                  aria-expanded={isOpen}
                  aria-controls={`chapter-detail-${chapter.id}`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-lg bg-brand-soft text-brand font-extrabold text-[11px]">
                        CHAPTER {String(chapter.chapterNumber).padStart(2, '0')}
                      </span>
                      <span className="text-[10px] font-bold text-faint uppercase tracking-wider">
                        {chapter.part}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-ink mt-1.5 truncate">
                      {chapter.title}
                    </h3>
                    <p className="text-xs text-muted mt-0.5 line-clamp-2">{chapter.description}</p>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 shrink-0 text-brand" />
                  ) : (
                    <ChevronDown className="w-5 h-5 shrink-0 text-faint" />
                  )}
                </button>
                <button
                  onClick={() => onSelectUnit(chapter.id, chapter.units[0].id)}
                  className="hidden sm:inline-flex shrink-0 items-center gap-1 px-3 py-1.5 rounded-lg bg-brand hover:bg-brand-strong text-canvas font-bold text-xs transition-colors"
                >
                  <span>학습 시작</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Chapter Detail */}
              {isOpen && (
                <div id={`chapter-detail-${chapter.id}`} className="px-5 sm:px-6 pb-6 border-t border-line animate-fadeIn">
                  {chapter.quote && (
                    <div className="mt-4 p-3.5 rounded-xl bg-warning-soft border border-warning-line text-xs sm:text-sm italic text-warning flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                      <span>{chapter.quote}</span>
                    </div>
                  )}

                  {chapter.overviewTable && chapter.overviewTable.length > 0 && (
                    <div className="mt-4">
                      <h4 className="text-sm font-bold text-ink mb-3 flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-brand" />
                        <span>핵심 형식 요약표</span>
                      </h4>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-line bg-subtle text-xs font-bold text-muted">
                              <th className="py-3 px-4 rounded-l-xl">형식</th>
                              <th className="py-3 px-4">문장 성분 형태</th>
                              <th className="py-3 px-4">핵심 해석 및 전달 의미</th>
                              <th className="py-3 px-4 rounded-r-xl">대표 동사</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-line text-xs sm:text-sm">
                            {chapter.overviewTable.map((row, idx) => (
                              <tr key={idx} className="hover:bg-subtle transition-colors">
                                <td className="py-3.5 px-4 font-extrabold text-brand">
                                  {row.form}
                                </td>
                                <td className="py-3.5 px-4 font-mono font-semibold text-ink">
                                  {row.pattern}
                                </td>
                                <td className="py-3.5 px-4 text-muted font-medium">
                                  {row.coreMeaning}
                                </td>
                                <td className="py-3.5 px-4 text-muted font-normal">
                                  {row.keyVerbs}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Unit quick links */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {chapter.units.map((u) => (
                      <button
                        key={u.id}
                        onClick={() => onSelectUnit(chapter.id, u.id)}
                        className="px-3 py-1.5 rounded-lg bg-subtle hover:bg-brand-strong text-muted hover:text-canvas font-bold text-xs transition-colors"
                      >
                        U{String(u.unitNumber).padStart(2, '0')} {u.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
