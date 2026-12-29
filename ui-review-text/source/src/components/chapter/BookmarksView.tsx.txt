import React, { useState } from 'react';
import { ExampleSentence, QuizQuestion } from '../../types';
import { SentenceCard } from '../study/SentenceCard';
import { Star, BookmarkX, Headphones, Pause, XCircle, ArrowRight, Trash2, BookOpenCheck } from 'lucide-react';

export interface WrongQuizItem {
  quiz: QuizQuestion;
  chapterId: string;
}

interface BookmarksViewProps {
  bookmarkedSentences: ExampleSentence[];
  onToggleBookmark: (id: string) => void;
  onToggleComplete: (id: string) => void;
  isBookmarked: (id: string) => boolean;
  isCompleted: (id: string) => boolean;
  onSpeak: (text: string, customRate?: number, onEndCallback?: () => void) => void;
  isPlaying: boolean;
  playingText?: string | null;
  isAutoPlaying: boolean;
  autoPlayIndex: number;
  onToggleAutoPlay: () => void;
  wrongQuizItems: WrongQuizItem[];
  onClearWrong: (id: string) => void;
  onSelectUnit: (chapterId: string, unitId: string) => void;
}

export const BookmarksView: React.FC<BookmarksViewProps> = ({
  bookmarkedSentences,
  onToggleBookmark,
  onToggleComplete,
  isBookmarked,
  isCompleted,
  onSpeak,
  isPlaying,
  playingText = null,
  isAutoPlaying,
  autoPlayIndex,
  onToggleAutoPlay,
  wrongQuizItems,
  onClearWrong,
  onSelectUnit,
}) => {
  const [tab, setTab] = useState<'bookmarks' | 'wrongs'>('bookmarks');

  return (
    <div className="space-y-6">
      <div className="premium-hero p-5 text-white sm:p-7">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-200">
          <Star className="h-4 w-4 fill-current" />My review note
        </div>

        <div className="mt-5 flex w-full items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.07] p-1 text-xs font-bold sm:w-fit">
          <button
            onClick={() => setTab('bookmarks')}
            className={`flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 transition-all sm:flex-initial ${tab === 'bookmarks' ? 'bg-white text-[#172033] shadow-sm' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}
          >
            <Star className="h-3.5 w-3.5" />북마크 문장
            <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${tab === 'bookmarks' ? 'bg-slate-200 text-slate-700' : 'bg-white/10 text-slate-300'}`}>{bookmarkedSentences.length}</span>
          </button>
          <button
            onClick={() => setTab('wrongs')}
            className={`flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 transition-all sm:flex-initial ${tab === 'wrongs' ? 'bg-white text-[#172033] shadow-sm' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}
          >
            <XCircle className="h-3.5 w-3.5" />오답 노트
            <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${tab === 'wrongs' ? 'bg-slate-200 text-slate-700' : 'bg-white/10 text-slate-300'}`}>{wrongQuizItems.length}</span>
          </button>
        </div>

        {tab === 'bookmarks' ? (
          <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-[-0.03em] text-white">북마크 복습함 <span className="text-base text-indigo-200">{bookmarkedSentences.length}문장</span></h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">다시 듣고 싶은 문장을 모았습니다. 소리 내어 반복하며 오래 기억해보세요.</p>
            </div>
            {bookmarkedSentences.length > 0 && (
              <button
                onClick={onToggleAutoPlay}
                className={`flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${isAutoPlaying ? 'bg-white text-[#172033]' : 'border border-white/15 bg-white/[0.07] text-white hover:bg-white/15'}`}
                title="북마크된 문장을 원어민 발음으로 연속 재생합니다"
              >
                {isAutoPlaying ? <Pause className="h-4 w-4" /> : <Headphones className="h-4 w-4" />}
                {isAutoPlaying ? `모아듣기 정지 (${autoPlayIndex + 1}/${bookmarkedSentences.length})` : '전체 모아듣기'}
              </button>
            )}
          </div>
        ) : (
          <div className="mt-5">
            <h2 className="text-2xl font-extrabold tracking-[-0.03em] text-white">오답 노트 <span className="text-base text-indigo-200">{wrongQuizItems.length}문제</span></h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">틀린 문제의 정답과 해설을 확인하고 해당 유닛에서 다시 도전해보세요.</p>
          </div>
        )}
      </div>

      {/* 북마크 탭 */}
      {tab === 'bookmarks' && (
        bookmarkedSentences.length === 0 ? (
          <div className="surface-card p-10 text-center sm:p-12">
            <BookmarkX className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-700">북마크된 문장이 없습니다</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              학습 중 문장의 별 버튼을 눌러 중요한 문장을 북마크함에 추가해보세요.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {bookmarkedSentences.map((s, idx) => (
              <SentenceCard
                key={s.id}
                sentence={s}
                index={idx + 1}
                isBookmarked={isBookmarked(s.id)}
                isCompleted={isCompleted(s.id)}
                onToggleBookmark={onToggleBookmark}
                onToggleComplete={onToggleComplete}
                onSpeak={onSpeak}
                isPlaying={isPlaying}
                playingText={playingText}
                isCurrentPlaying={isAutoPlaying && autoPlayIndex === idx}
              />
            ))}
          </div>
        )
      )}

      {/* 오답 노트 탭 */}
      {tab === 'wrongs' && (
        wrongQuizItems.length === 0 ? (
          <div className="surface-card p-10 text-center sm:p-12">
            <BookOpenCheck className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-700">틀린 문제가 없습니다</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              퀴즈에서 오답을 내면 이곳에 자동으로 모입니다. 유닛 학습의 Self Check Quiz를 풀어보세요.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {wrongQuizItems.map(({ quiz, chapterId }, idx) => (
              <div
                key={quiz.id}
                className="p-4 sm:p-5 rounded-2xl bg-white border border-rose-200/70 shadow-2xs"
              >
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-rose-100 text-rose-600 font-bold text-xs flex items-center justify-center mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                      {quiz.question}
                    </div>
                    {quiz.koreanPrompt && (
                      <div className="text-xs text-slate-500 mt-1">{quiz.koreanPrompt}</div>
                    )}

                    <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100 font-bold">
                        정답: {quiz.answer}
                      </span>
                      <span className="px-2 py-1 rounded-lg bg-slate-100 text-slate-500 font-semibold">
                        {quiz.type}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-slate-600 leading-relaxed bg-slate-50 border border-slate-100 rounded-xl p-3">
                      {quiz.explanation}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
                      <button
                        onClick={() => onSelectUnit(chapterId, quiz.unitId)}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold transition-colors"
                      >
                        <span>해당 유닛으로 이동</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onClearWrong(quiz.id)}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-200 text-[11px] font-bold transition-colors"
                        title="오답 노트에서 제거 (해당 유닛에서 정답을 맞히면 자동으로 제거됩니다)"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>제거</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
};
