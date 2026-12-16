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
      {/* Header */}
      <div className="bg-amber-500/10 border border-amber-200/80 rounded-3xl p-6 text-amber-900">
        <div className="flex items-center gap-2 text-amber-700 font-bold text-xs uppercase tracking-wide">
          <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
          <span>My Review Note</span>
        </div>

        {/* 복습 탭 전환 */}
        <div className="mt-3 flex items-center gap-1.5 bg-white/70 p-1 rounded-2xl border border-amber-200/70 text-xs font-bold w-full sm:w-auto sm:inline-flex">
          <button
            onClick={() => setTab('bookmarks')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl transition-all whitespace-nowrap ${
              tab === 'bookmarks'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-amber-800/70 hover:text-amber-900'
            }`}
          >
            <Star className="w-3.5 h-3.5" />
            <span>북마크 문장</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${tab === 'bookmarks' ? 'bg-white/25 text-white' : 'bg-amber-100 text-amber-800'}`}>
              {bookmarkedSentences.length}
            </span>
          </button>
          <button
            onClick={() => setTab('wrongs')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl transition-all whitespace-nowrap ${
              tab === 'wrongs'
                ? 'bg-rose-500 text-white shadow-sm'
                : 'text-rose-800/70 hover:text-rose-900'
            }`}
          >
            <XCircle className="w-3.5 h-3.5" />
            <span>오답 노트</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${tab === 'wrongs' ? 'bg-white/25 text-white' : 'bg-rose-100 text-rose-700'}`}>
              {wrongQuizItems.length}
            </span>
          </button>
        </div>

        {tab === 'bookmarks' && (
          <>
            <div className="flex flex-wrap items-start justify-between gap-3 mt-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-black">
                  북마크 복습함 (총 {bookmarkedSentences.length}문장)
                </h2>
                <p className="text-xs sm:text-sm text-amber-800/80 mt-1">
                  어려웠거나 반복해서 낭독하고 싶은 문장들을 모아두었습니다. 10회 이상 직접 소리 내어 말해보세요!
                </p>
              </div>

              {bookmarkedSentences.length > 0 && (
                <button
                  onClick={onToggleAutoPlay}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${
                    isAutoPlaying
                      ? 'bg-rose-600 text-white animate-pulse shadow-rose-200'
                      : 'bg-white border border-amber-300 text-amber-800 hover:bg-amber-50'
                  }`}
                  title="북마크된 문장만 모아서 원어민 발음으로 연속 재생합니다 (1.8초 쉐도잉 간격)"
                >
                  {isAutoPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span className="whitespace-nowrap">모아듣기 정지 ({autoPlayIndex + 1}/{bookmarkedSentences.length})</span>
                    </>
                  ) : (
                    <>
                      <Headphones className="w-3.5 h-3.5" />
                      <span className="whitespace-nowrap">북마크 전체 연속 낭독 (모아듣기)</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </>
        )}

        {tab === 'wrongs' && (
          <>
            <h2 className="text-xl sm:text-2xl font-black mt-3">
              오답 노트 (총 {wrongQuizItems.length}문제)
            </h2>
            <p className="text-xs sm:text-sm text-amber-800/80 mt-1">
              퀴즈에서 틀린 문제만 모았습니다. 정답과 해설을 확인하고 해당 유닛으로 돌아가 다시 도전해보세요.
            </p>
          </>
        )}
      </div>

      {/* 북마크 탭 */}
      {tab === 'bookmarks' && (
        bookmarkedSentences.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-xs">
            <BookmarkX className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-700">북마크된 문장이 없습니다</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              학습 중 문장 우측 상단의 별(⭐) 버튼을 눌러 중요한 문장을 북마크함에 추가해보세요.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {bookmarkedSentences.map((s, idx) => (
              <SentenceCard
                key={s.id}
                sentence={s}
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
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-xs">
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
