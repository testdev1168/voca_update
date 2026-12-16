import React, { useState } from 'react';
import { allChapters } from '../../data/allChapters';
import { BookOpen, Layers, Sparkles, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

interface OverviewViewProps {
  onSelectUnit: (chapterId: string, unitId: string) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({ onSelectUnit }) => {
  const [openChapterId, setOpenChapterId] = useState<string>('chapter-01');

  return (
    <div className="space-y-6">
      {/* Intro Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-blue-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>전체 문법 목차</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black mt-2 tracking-tight">
          14개 챕터 문장의 형식 훑어보기
        </h2>
        <p className="text-sm text-indigo-100/90 mt-2 max-w-2xl leading-relaxed">
          챕터별로 핵심 문법 형식(형식 · 패턴 · 의미 · 대표 동사)을 한눈에 정리했습니다.
          궁금한 챕터를 펼쳐 확인하고 바로 학습을 시작해보세요.
        </p>
      </div>

      {/* Chapter Accordions */}
      <div className="space-y-3">
        {allChapters.map((chapter) => {
          const isOpen = openChapterId === chapter.id;

          return (
            <div
              key={chapter.id}
              className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden"
            >
              {/* Chapter Header */}
              <button
                onClick={() => setOpenChapterId(isOpen ? '' : chapter.id)}
                className={`w-full flex items-center justify-between gap-3 p-5 sm:p-6 text-left transition-colors ${
                  isOpen ? 'bg-indigo-50/60' : 'hover:bg-slate-50'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-lg bg-indigo-100/80 text-indigo-700 font-extrabold text-[11px]">
                      CHAPTER {String(chapter.chapterNumber).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      {chapter.part}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-slate-900 mt-1.5 truncate">
                    {chapter.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{chapter.description}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectUnit(chapter.id, chapter.units[0].id);
                    }}
                    className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors"
                  >
                    <span>학습 시작</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-indigo-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </div>
              </button>

              {/* Chapter Detail */}
              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 border-t border-slate-100 animate-fadeIn">
                  {chapter.quote && (
                    <div className="mt-4 p-3.5 rounded-xl bg-amber-50/80 border border-amber-100 text-xs sm:text-sm italic text-amber-900 flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>{chapter.quote}</span>
                    </div>
                  )}

                  {chapter.overviewTable && chapter.overviewTable.length > 0 && (
                    <div className="mt-4">
                      <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-indigo-600" />
                        <span>핵심 형식 요약표</span>
                      </h4>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-bold text-slate-700">
                              <th className="py-3 px-4 rounded-l-xl">형식</th>
                              <th className="py-3 px-4">문장 성분 형태</th>
                              <th className="py-3 px-4">핵심 해석 및 전달 의미</th>
                              <th className="py-3 px-4 rounded-r-xl">대표 동사</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                            {chapter.overviewTable.map((row, idx) => (
                              <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                                <td className="py-3.5 px-4 font-extrabold text-indigo-700">
                                  {row.form}
                                </td>
                                <td className="py-3.5 px-4 font-mono font-semibold text-slate-800">
                                  {row.pattern}
                                </td>
                                <td className="py-3.5 px-4 text-slate-700 font-medium">
                                  {row.coreMeaning}
                                </td>
                                <td className="py-3.5 px-4 text-slate-500 font-normal">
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
                        className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-600 text-slate-700 hover:text-white font-bold text-xs transition-colors"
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
