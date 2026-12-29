// 오늘 복습 예정(SRS)인 북마크 문장/오답 문제를 모아 보여주는 간격 반복 복습 뷰
import React, { useState } from 'react';
import { PageHeader } from '../common/PageHeader';
import { ExampleSentence, QuizQuestion, SRS_INTERVALS_DAYS, SrsWord } from '../../types';
import { SentenceCard } from '../study/SentenceCard';
import { getSrsWordId } from '../../utils/srs';
import { CalendarClock, CheckCircle2, ArrowRight, GraduationCap, Download, Upload, AlertTriangle } from 'lucide-react';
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
  onAddToSRS?: (word: string, meaning: string) => boolean;
  isPlaying: boolean;
  playingText?: string | null;
  onClearWrong: (id: string) => void;
  onSelectUnit: (chapterId: string, unitId: string) => void;
  onGoStudy?: () => void;
  bookmarkCount: number;
  onOpenBookmarks: () => void;
  installBannerVisible?: boolean;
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
  onAddToSRS,
  isPlaying,
  playingText = null,
  onClearWrong,
  onSelectUnit,
  onGoStudy,
  bookmarkCount,
  onOpenBookmarks,
  installBannerVisible = false,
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

  const handleSentenceNavigate = (index: number) => {
    const sentence = dueSentences[index];
    if (!sentence) return;
    const card = document.getElementById(`review-sentence-${sentence.id}`);
    if (!card) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    card.focus({ preventScroll: true });
  };

  const handleStartReview = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = reduceMotion ? 'auto' : 'smooth';
    if (dueSentences.length > 0) {
      handleSentenceNavigate(0);
      onSpeak(dueSentences[0].sentence, 1);
      return;
    }
    if (dueWords.length > 0) {
      onSpeak(dueWords[0].word, 1);
      document.getElementById('review-words')?.scrollIntoView({ behavior, block: 'start' });
      return;
    }
    document.getElementById('review-quizzes')?.scrollIntoView({ behavior, block: 'start' });
  };

  return (
    <div className={`space-y-6 sm:pb-0 ${installBannerVisible ? 'pb-40' : 'pb-20'}`}>
      <div className="hidden sm:block">
        <PageHeader
          icon={CalendarClock}
          eyebrow="Spaced repetition review"
          title={`오늘 복습할 항목 ${total}개`}
          description="망각곡선에 따라 1일 → 3일 → 7일 → 14일 → 30일 간격으로 복습 일정을 잡아드립니다. 복습을 완료할 때마다 다음 단계로 이동합니다."
        />
      </div>

      <div className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-subtle p-1 dark:bg-surface" aria-label="복습 범위">
        <button
          type="button"
          className="flex items-center justify-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-2.5 text-xs font-extrabold text-ink shadow-sm dark:bg-subtle"
          aria-pressed={true}
        >
          <CalendarClock className="h-3.5 w-3.5 text-brand" />복습 예정
          <span className="rounded-full bg-brand px-1.5 py-0.5 text-[10px] tabular-nums text-canvas">{total}</span>
        </button>
        <button
          onClick={onOpenBookmarks}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-transparent px-3 py-2.5 text-xs font-bold text-muted transition-colors hover:bg-surface hover:text-ink dark:hover:bg-subtle"
          aria-pressed={false}
        >
          북마크
          <span className="rounded-full bg-surface px-1.5 py-0.5 text-[10px] tabular-nums text-muted dark:bg-subtle">{bookmarkCount}</span>
        </button>
      </div>

      {total === 0 && (
        <div className="surface-card p-10 text-center sm:p-12">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand"><GraduationCap className="h-6 w-6" /></span>
          <h3 className="mt-4 text-lg font-extrabold text-ink">오늘 복습할 항목이 없습니다</h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">북마크, 오답 또는 단어를 저장하면 자동으로 복습 일정이 등록됩니다. 편하게 학습을 이어가세요.</p>
          {onGoStudy && (
            <button onClick={onGoStudy} className="primary-button mt-5">마지막 유닛으로 이동<ArrowRight className="h-4 w-4" /></button>
          )}
        </div>
      )}

      {dueSentences.length > 0 && (
        <div id="review-sentences" className="scroll-mt-28 space-y-3">
          <h3 className="hidden text-sm font-bold text-muted px-1 items-center gap-1.5 sm:flex">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            북마크 문장 복습 ({dueSentences.length})
          </h3>
          {dueSentences.map((s, idx) => (
            <div key={s.id} className="relative">
              <SentenceCard
                id={`review-sentence-${s.id}`}
                sentence={s}
                index={idx + 1}
                total={dueSentences.length}
                variant="review"
                installBannerVisible={installBannerVisible}
                onPrevious={idx > 0 ? () => handleSentenceNavigate(idx - 1) : undefined}
                onNext={idx < dueSentences.length - 1 ? () => handleSentenceNavigate(idx + 1) : undefined}
                footer={
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold text-faint">{stageLabel(getStage(s.id))}</span>
                    <button
                      onClick={() => onCompleteReview(s.id)}
                      className="secondary-button !border-success-line !bg-success-soft !py-2 text-[11px] !text-success"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />복습 완료
                    </button>
                  </div>
                }
                isBookmarked={isBookmarked(s.id)}
                isCompleted={isCompleted(s.id)}
                onToggleBookmark={onToggleBookmark}
                onToggleComplete={onToggleComplete}
                onSpeak={onSpeak}
                onAddToSRS={onAddToSRS}
                isPlaying={isPlaying}
                playingText={playingText}
              />
            </div>
          ))}
        </div>
      )}

      {dueWords.length > 0 && (
        <div id="review-words" className="scroll-mt-28 space-y-3">
          <h3 className="text-sm font-bold text-muted px-1 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-indigo-400" />
            단어 복습 ({dueWords.length})
          </h3>
          {dueWords.map((item) => {
            const id = getSrsWordId(item.word);
            return (
              <div key={id} className="p-4 rounded-2xl bg-surface border border-brand-line shadow-2xs">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-base font-black text-ink break-words">{item.word}</div>
                    <div className="text-xs text-muted mt-1 break-words">{item.meaning}</div>
                  </div>
                  <button
                    onClick={() => onSpeak(item.word)}
                    className="shrink-0 px-2.5 py-1.5 rounded-lg bg-brand-soft text-brand text-[11px] font-bold hover:bg-brand-soft transition-colors"
                  >
                    발음
                  </button>
                </div>
                <div className="flex items-center justify-end gap-2 mt-3">
                  <span className="text-[10px] text-faint font-semibold mr-auto">
                    {stageLabel(getStage(id))}
                  </span>
                  <button
                    onClick={() => onCompleteReview(id)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-success-soft border border-success-line text-success hover:bg-success-soft text-[10px] font-bold transition-colors"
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

      {dueWrongQuizzes.length > 0 && (
        <div id="review-quizzes" className="scroll-mt-28 space-y-3">
          <h3 className="text-sm font-bold text-muted px-1 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-400" />
            오답 문제 복습 ({dueWrongQuizzes.length})
          </h3>
          {dueWrongQuizzes.map(({ quiz, chapterId }, idx) => (
            <div key={quiz.id} className="p-4 sm:p-5 rounded-2xl bg-surface border border-danger-line shadow-2xs">
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-danger-soft text-danger font-bold text-xs flex items-center justify-center mt-0.5">
                  {idx + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm sm:text-base font-bold text-ink leading-snug">
                    {quiz.question}
                  </div>
                  {quiz.koreanPrompt && (
                    <div className="text-xs text-muted mt-1">{quiz.koreanPrompt}</div>
                  )}
                  <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded-lg bg-success-soft text-success border border-success-line font-bold">
                      정답: {quiz.answer}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-muted leading-relaxed bg-subtle border border-line rounded-xl p-3">
                    {quiz.explanation}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
                    <span className="text-[10px] text-faint font-semibold mr-auto">
                      {stageLabel(getStage(quiz.id))}
                    </span>
                    <button
                      onClick={() => onSelectUnit(chapterId, quiz.unitId)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-brand hover:bg-brand-strong text-canvas text-[11px] font-bold transition-colors"
                    >
                      <span>유닛으로 이동</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onCompleteReview(quiz.id)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-success hover:bg-success-strong text-canvas text-[11px] font-bold transition-colors"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      복습 완료
                    </button>
                    <button
                      onClick={() => onClearWrong(quiz.id)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-surface border border-line text-muted hover:text-danger hover:border-danger-line text-[11px] font-bold transition-colors"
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
      {total > 0 && (
        <button
          onClick={handleStartReview}
          className={`primary-button fixed inset-x-4 z-40 mx-auto flex min-h-12 max-w-lg justify-between rounded-2xl px-5 py-3.5 text-sm sm:hidden ${installBannerVisible ? 'bottom-[calc(10.5rem+env(safe-area-inset-bottom))]' : 'bottom-[calc(5.25rem+env(safe-area-inset-bottom))]'}`}
        >
          복습 시작하기<ArrowRight className="h-4 w-4" />
        </button>
      )}

      <section className="surface-card p-5 sm:p-6" aria-labelledby="review-backup-title">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 id="review-backup-title" className="text-base font-extrabold text-ink">학습 데이터 백업</h3>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">북마크, 복습 일정, 학습 기록과 외운 단어를 JSON 파일로 저장하거나 복원할 수 있습니다.</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button onClick={handleExport} className="primary-button !px-3.5 !py-2.5 text-xs"><Download className="h-3.5 w-3.5" />내보내기</button>
            <button onClick={handleImport} className="secondary-button !px-3.5 !py-2.5 text-xs"><Upload className="h-3.5 w-3.5" />불러오기</button>
          </div>
        </div>
        {backupMsg && (
          <div className={`mt-4 flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold ${backupMsg.type === 'success' ? 'border-success-line bg-success-soft text-success' : 'border-danger-line bg-danger-soft text-danger'}`}>
            {backupMsg.type === 'error' && <AlertTriangle className="h-3.5 w-3.5 shrink-0" />}{backupMsg.text}
          </div>
        )}
      </section>
    </div>
  );
};
