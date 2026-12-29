// 오늘 복습 예정(SRS)인 북마크 문장/오답 문제를 모아 보여주는 간격 반복 복습 뷰
import React, { useState } from 'react';
import { ExampleSentence, QuizQuestion, SRS_INTERVALS_DAYS, SrsWord } from '../../types';
import { SentenceCard } from '../study/SentenceCard';
import { getSrsWordId } from '../../utils/srs';
import { CalendarClock, CheckCircle2, Flame, ArrowRight, GraduationCap, Download, Upload, AlertTriangle } from 'lucide-react';
import { downloadBackup, pickBackupFile, importBackup } from '../../utils/backup';

export interface DueWrongQuiz {
  quiz: QuizQuestion;
  chapterId: string;
}

interface ReviewViewProps {
  dueSentences: ExampleSentence[];
  dueWrongQuizzes: DueWrongQuiz[];
  dueWords: SrsWord[];
  getStage: (id: string) => number | null;
  onCompleteReview: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onToggleComplete: (id: string) => void;
  isBookmarked: (id: string) => boolean;
  isCompleted: (id: string) => boolean;
  onSpeak: (text: string, customRate?: number, onEndCallback?: () => void) => void;
  isPlaying: boolean;
  playingText?: string | null;
  onClearWrong: (id: string) => void;
  onSelectUnit: (chapterId: string, unitId: string) => void;
  onGoStudy?: () => void;
}

// 단계 라벨: 다음 복습까지 남은 기간 표시
function stageLabel(stage: number | null): string {
  if (stage === null) return '신규';
  const next = SRS_INTERVALS_DAYS[stage + 1];
  if (!next) return '마지막 단계';
  return `${next}일 후 복습 예정`;
}

export const ReviewView: React.FC<ReviewViewProps> = ({
  dueSentences,
  dueWrongQuizzes,
  dueWords,
  getStage,
  onCompleteReview,
  onToggleBookmark,
  onToggleComplete,
  isBookmarked,
  isCompleted,
  onSpeak,
  isPlaying,
  playingText = null,
  onClearWrong,
  onSelectUnit,
  onGoStudy,
}) => {
  const total = dueSentences.length + dueWrongQuizzes.length + dueWords.length;

  // 백업/복원 상태
  const [backupMsg, setBackupMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleExport = () => {
    downloadBackup();
    setBackupMsg({ type: 'success', text: '학습 기록을 JSON 파일로 내보냈습니다.' });
    setTimeout(() => setBackupMsg(null), 4000);
  };

  const handleImport = () => {
    pickBackupFile(
      (text) => {
        const result = importBackup(text);
        if (result.success) {
          setBackupMsg({ type: 'success', text: `복원 완료! ${result.count}개 항목을 불러왔습니다. 페이지를 새로고침하세요.` });
          setTimeout(() => window.location.reload(), 2000);
        } else {
          setBackupMsg({ type: 'error', text: result.error ?? '복원 실패' });
        }
      },
      (msg) => setBackupMsg({ type: 'error', text: msg })
    );
  };

  return (
    <div className="space-y-6">
      {/* 백업/복원 섹션 */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
        <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">학습 데이터 백업</div>
        <p className="text-xs text-slate-500 mb-3 leading-relaxed">
          북마크, 복습 일정, 학습 기록, 외운 단어 등 모든 데이터를 JSON 파일로 저장하거나 복원할 수 있습니다.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors"
          >
            <Download className="w-3.5 h-3.5" /> 학습 기록 내보내기 (.json)
          </button>
          <button
            onClick={handleImport}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
          >
            <Upload className="w-3.5 h-3.5" /> 기록 불러오기 (.json)
          </button>
        </div>
        {backupMsg && (
          <div className={`mt-3 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold ${
            backupMsg.type === 'success' ? 'bg-emerald-50 border border-emerald-200 text-emerald-700' : 'bg-rose-50 border border-rose-200 text-rose-700'
          }`}>
            {backupMsg.type === 'error' && <AlertTriangle className="w-3.5 h-3.5 shrink-0" />}
            {backupMsg.text}
          </div>
        )}
      </div>

      <div className="bg-rose-500/10 border border-rose-200/80 rounded-3xl p-4 text-rose-900">
        <div className="flex items-center gap-2 text-rose-600 font-bold text-xs uppercase tracking-wide">
          <CalendarClock className="w-4 h-4" />
          <span>Spaced Repetition Review</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black mt-2 flex items-center gap-2">
          <Flame className="w-5 h-5 text-rose-500" />
          오늘 복습할 항목 ({total}개)
        </h2>
        <p className="text-xs sm:text-sm text-rose-800/80 mt-1">
          망각곡선에 따라 1일 → 3일 → 7일 → 14일 → 30일 간격으로 복습 일정이 잡힙니다.
          복습을 완료할 때마다 다음 단계로 넘어가고, 마지막 단계까지 완료하면 복습이 완료됩니다.
        </p>
      </div>

      {total === 0 && (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-xs">
          <GraduationCap className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-700">오늘 복습할 항목이 없습니다</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            북마크(⭐), 오답 또는 단어를 저장하면 자동으로 복습 일정이 등록됩니다. 학습을 진행해 보세요!
          </p>
          {onGoStudy && (
            <button
              onClick={onGoStudy}
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors"
            >
              마지막 유닛으로 이동 <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {dueWords.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-700 px-1 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-indigo-400" />
            단어 복습 ({dueWords.length})
          </h3>
          {dueWords.map((item) => {
            const id = getSrsWordId(item.word);
            return (
              <div key={id} className="p-4 rounded-2xl bg-white border border-indigo-200/70 shadow-2xs">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-base font-black text-slate-900 break-words">{item.word}</div>
                    <div className="text-xs text-slate-500 mt-1 break-words">{item.meaning}</div>
                  </div>
                  <button
                    onClick={() => onSpeak(item.word)}
                    className="shrink-0 px-2.5 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 text-[11px] font-bold hover:bg-indigo-100 transition-colors"
                  >
                    발음
                  </button>
                </div>
                <div className="flex items-center justify-end gap-2 mt-3">
                  <span className="text-[10px] text-slate-400 font-semibold mr-auto">
                    {stageLabel(getStage(id))}
                  </span>
                  <button
                    onClick={() => onCompleteReview(id)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 text-[10px] font-bold transition-colors"
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    복습 완료
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {dueSentences.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-700 px-1 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            북마크 문장 복습 ({dueSentences.length})
          </h3>
          {dueSentences.map((s) => (
            <div key={s.id} className="relative">
              <SentenceCard
                sentence={s}
                isBookmarked={isBookmarked(s.id)}
                isCompleted={isCompleted(s.id)}
                onToggleBookmark={onToggleBookmark}
                onToggleComplete={onToggleComplete}
                onSpeak={onSpeak}
                isPlaying={isPlaying}
                playingText={playingText}
              />
              <div className="flex items-center justify-end gap-2 px-1 -mt-1">
                <span className="text-[10px] text-slate-400 font-semibold">
                  {stageLabel(getStage(s.id))}
                </span>
                <button
                  onClick={() => onCompleteReview(s.id)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 text-[10px] font-bold transition-colors"
                >
                  <CheckCircle2 className="w-3 h-3" />
                  복습 완료
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {dueWrongQuizzes.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-700 px-1 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-400" />
            오답 문제 복습 ({dueWrongQuizzes.length})
          </h3>
          {dueWrongQuizzes.map(({ quiz, chapterId }, idx) => (
            <div key={quiz.id} className="p-4 sm:p-5 rounded-2xl bg-white border border-rose-200/70 shadow-2xs">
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
                  </div>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed bg-slate-50 border border-slate-100 rounded-xl p-3">
                    {quiz.explanation}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
                    <span className="text-[10px] text-slate-400 font-semibold mr-auto">
                      {stageLabel(getStage(quiz.id))}
                    </span>
                    <button
                      onClick={() => onSelectUnit(chapterId, quiz.unitId)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold transition-colors"
                    >
                      <span>유닛으로 이동</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onCompleteReview(quiz.id)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition-colors"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      복습 완료
                    </button>
                    <button
                      onClick={() => onClearWrong(quiz.id)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-200 text-[11px] font-bold transition-colors"
                    >
                      오답 제거
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
