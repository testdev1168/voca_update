import React, { useState } from 'react';
import { QuizQuestion } from '../../types';
import { CheckCircle2, XCircle, HelpCircle, ArrowRight, RotateCcw } from 'lucide-react';

interface QuizCardProps {
  quizzes: QuizQuestion[];
  onCompleteQuiz?: (quizId: string) => void;
  onMarkWrong?: (quizId: string) => void;
  onClearWrong?: (quizId: string) => void;
}

export const QuizSection: React.FC<QuizCardProps> = ({ quizzes, onCompleteQuiz, onMarkWrong, onClearWrong }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState<Record<string, boolean>>({});

  const handleSelect = (quizId: string, option: string) => {
    setSelectedAnswers(prev => ({ ...prev, [quizId]: option }));
  };

  const handleCheck = (quiz: QuizQuestion) => {
    setShowResults(prev => ({ ...prev, [quiz.id]: true }));
    if (selectedAnswers[quiz.id] === quiz.answer) {
      if (onCompleteQuiz) onCompleteQuiz(quiz.id);
      if (onClearWrong) onClearWrong(quiz.id);
    } else if (onMarkWrong) {
      onMarkWrong(quiz.id);
    }
  };

  // 제출 후 선택/결과를 초기화하여 다시 풀 수 있게 함
  const handleRetry = (quizId: string) => {
    setSelectedAnswers(prev => {
      const next = { ...prev };
      delete next[quizId];
      return next;
    });
    setShowResults(prev => {
      const next = { ...prev };
      delete next[quizId];
      return next;
    });
  };

  if (!quizzes || quizzes.length === 0) return null;

  const submittedCount = Object.keys(showResults).length;
  const correctCount = quizzes.filter((q) => showResults[q.id] && selectedAnswers[q.id] === q.answer).length;

  return (
    <div className="mt-8 bg-slate-900 text-white rounded-3xl p-5 sm:p-7 shadow-xl border border-slate-800">
      <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800">
        <div>
          <span className="text-[11px] font-bold tracking-wider uppercase text-indigo-400 bg-indigo-950/60 px-2.5 py-1 rounded-full border border-indigo-800/40">
            Self Check Quiz
          </span>
          <h3 className="text-lg sm:text-xl font-bold mt-2 text-white">
            진짜 이해했는지 확인하기 🎯
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            강성태 영문법 단원별 핵심 확인 문제를 풀며 개념을 확고히 다져보세요.
          </p>
        </div>
        {submittedCount > 0 && (
          <div className="shrink-0 text-right">
            <span
              className={`inline-block px-3 py-1.5 rounded-full text-xs font-black border whitespace-nowrap ${
                correctCount === quizzes.length
                  ? 'bg-emerald-950/60 text-emerald-300 border-emerald-700/50'
                  : 'bg-indigo-950/60 text-indigo-300 border-indigo-800/40'
              }`}
            >
              정답 {correctCount} / {quizzes.length}
            </span>
            {submittedCount < quizzes.length && (
              <div className="text-[10px] text-slate-500 mt-1 font-semibold">
                {submittedCount}/{quizzes.length}개 풀이 완료
              </div>
            )}
          </div>
        )}
      </div>

      <div className="space-y-6">
        {quizzes.map((quiz, idx) => {
          const selected = selectedAnswers[quiz.id];
          const isSubmitted = showResults[quiz.id];
          const isCorrect = selected === quiz.answer;

          return (
            <div key={quiz.id} className="bg-slate-800/60 rounded-2xl p-4 sm:p-5 border border-slate-700/60">
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-600/30 text-indigo-300 font-bold text-xs flex items-center justify-center border border-indigo-500/40 mt-0.5">
                  {idx + 1}
                </span>
                <div className="flex-1">
                  <div className="text-sm sm:text-base font-semibold text-slate-100 leading-snug">
                    {quiz.question}
                  </div>

                  {quiz.koreanPrompt && (
                    <div className="text-xs text-slate-400 mt-1">
                      {quiz.koreanPrompt}
                    </div>
                  )}

                  {/* Options */}
                  {quiz.options && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
                      {quiz.options.map((option) => {
                        const isOptionSelected = selected === option;
                        let btnStyle = "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700";

                        if (isSubmitted) {
                          if (option === quiz.answer) {
                            btnStyle = "bg-emerald-950/80 text-emerald-300 border-emerald-500 font-bold";
                          } else if (isOptionSelected && !isCorrect) {
                            btnStyle = "bg-rose-950/80 text-rose-300 border-rose-500";
                          }
                        } else if (isOptionSelected) {
                          btnStyle = "bg-indigo-600 text-white border-indigo-500 font-bold";
                        }

                        return (
                          <button
                            key={option}
                            onClick={() => !isSubmitted && handleSelect(quiz.id, option)}
                            disabled={isSubmitted}
                            className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all ${btnStyle}`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Submit / Check button */}
                  {!isSubmitted && (
                    <div className="mt-4 flex justify-end">
                      <button
                        onClick={() => handleCheck(quiz)}
                        disabled={!selected}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                          selected
                            ? 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-md shadow-indigo-900/50'
                            : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        <span>정답 확인하기</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Result & Explanation */}
                  {isSubmitted && (
                    <div className={`mt-4 p-4 rounded-xl border ${
                      isCorrect 
                        ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200' 
                        : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                    }`}>
                      <div className="flex items-center gap-2 font-bold text-sm">
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            <span>정답입니다! 🎉</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 text-rose-400" />
                            <span>아쉽네요! 정답: {quiz.answer}</span>
                          </>
                        )}
                      </div>
                      <div className="mt-2 text-xs leading-relaxed text-slate-300 flex items-start gap-1.5">
                        <HelpCircle className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span>{quiz.explanation}</span>
                      </div>
                      <div className="mt-3 flex justify-end">
                        <button
                          onClick={() => handleRetry(quiz.id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-700/80 hover:bg-slate-600 text-slate-200 text-[11px] font-bold transition-colors"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>다시 풀기</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
