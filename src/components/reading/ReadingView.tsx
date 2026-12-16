// 독해 뷰: 짧은 영어 지문 읽기 + 3문항질문 풀이 + 완료 체크
import React, { useState, useMemo } from 'react';
import { readingPassages } from '../../data/readingData';
import { ReadingPassage } from '../../types';
import { BookOpenText, Eye, CheckCircle2, XCircle, Languages } from 'lucide-react';

interface ReadingViewProps {
  onSpeak: (text: string) => void;
  isPlaying: boolean;
  playingText?: string | null;
}

type LevelFilter = 'all' | 'easy' | 'medium' | 'hard';

const DONE_KEY = 'kang_reading_done';

export const ReadingView: React.FC<ReadingViewProps> = ({ onSpeak, isPlaying, playingText = null }) => {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(readingPassages[0].id);
  const [showKorean, setShowKorean] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [submitted, setSubmitted] = useState(false);

  const passages = useMemo(
    () => (levelFilter === 'all' ? readingPassages : readingPassages.filter((p) => p.level === levelFilter)),
    [levelFilter]
  );
  const passage: ReadingPassage = passages.find((p) => p.id === selectedId) ?? readingPassages[0];

  const [doneIds, setDoneIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(DONE_KEY);
      return new Set<string>(saved ? JSON.parse(saved) : []);
    } catch {
      return new Set<string>();
    }
  });

  const selectPassage = (id: string) => {
    setSelectedId(id);
    setAnswers({});
    setSubmitted(false);
    setShowKorean(false);
  };

  const allCorrect = passage.questions.every((q) => answers[q.id] === q.answerIndex);

  const submit = () => {
    setSubmitted(true);
    if (allCorrect) {
      const updated = new Set(doneIds).add(passage.id);
      setDoneIds(updated);
      try {
        localStorage.setItem(DONE_KEY, JSON.stringify([...updated]));
      } catch { /* ignore */ }
    }
  };

  const answeredCount = Object.values(answers).filter((a) => a !== null && a !== undefined).length;

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="bg-emerald-500/10 border border-emerald-200/80 rounded-3xl p-6 text-emerald-900">
        <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-wide">
          <BookOpenText className="w-4 h-4" />
          <span>Reading Comprehension</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black mt-2">영어 독해 훈련</h2>
        <p className="text-xs sm:text-sm text-emerald-800/80 mt-1">
          짧은 지문 {readingPassages.length}편을 읽고 3문항씩 풀어보세요. 전체 문제 정답 시 완료 표시가 됩니다.
        </p>
      </div>

      {/* 지문 선택 */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {(['all', 'easy', 'medium', 'hard'] as const).map((lv) => (
            <button
              key={lv}
              onClick={() => setLevelFilter(lv)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${levelFilter === lv ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              {lv === 'all' ? '전체' : lv === 'easy' ? '쉬움' : lv === 'medium' ? '보통' : '어려움'}
            </button>
          ))}
          <span className="text-[11px] font-bold text-emerald-600 ml-auto">
            완료 {doneIds.size}/{readingPassages.length}편
          </span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {passages.map((p) => (
            <button
              key={p.id}
              onClick={() => selectPassage(p.id)}
              className={`text-left p-3 rounded-2xl border transition-all ${
                passage.id === p.id
                  ? 'bg-emerald-50 border-emerald-300 shadow-sm'
                  : 'bg-white border-slate-200 hover:border-emerald-200 hover:bg-emerald-50/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-black text-slate-900">{p.title}</span>
                {doneIds.has(p.id) && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
              </div>
              <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-full mt-1 inline-block ${p.level === 'easy' ? 'bg-emerald-100 text-emerald-700' : p.level === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'}`}>
                {p.level}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 지문 본문 */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
          <h3 className="text-base sm:text-lg font-black text-slate-900">{passage.title}</h3>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onSpeak(passage.passage)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                isPlaying && playingText === passage.passage
                  ? 'bg-rose-500 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              지문 전체 듣기
            </button>
            <button
              onClick={() => setShowKorean((v) => !v)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                showKorean ? 'bg-emerald-50 border-emerald-300 text-emerald-700' : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'
              }`}
            >
              <Languages className="w-3.5 h-3.5" />
              {showKorean ? '한글 요약 숨기기' : '한글 요약 보기'}
            </button>
          </div>
        </div>
        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-800 whitespace-pre-line font-medium">
          {passage.passage}
        </p>
        {showKorean && (
          <p className="mt-3 text-xs text-slate-500 bg-slate-50 border border-slate-100 rounded-2xl p-3 leading-relaxed">
            {passage.koreanSummary}
          </p>
        )}
      </div>

      {/*질문 */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-700 px-1">문항 ({passage.questions.length}개)</h3>
        {passage.questions.map((q, qi) => {
          const selected = answers[q.id];
          const isCorrect = submitted && selected === q.answerIndex;
          const isWrong = submitted && selected !== undefined && selected !== null && selected !== q.answerIndex;
          return (
            <div key={q.id} className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
              <p className="text-sm font-bold text-slate-900 leading-snug">
                <span className="text-indigo-500 mr-1.5">Q{qi + 1}.</span>
                {q.question}
              </p>
              <div className="mt-3 grid sm:grid-cols-2 gap-2">
                {q.options.map((opt, oi) => {
                  const isSelected = selected === oi;
                  const isAnswer = submitted && oi === q.answerIndex;
                  return (
                    <button
                      key={oi}
                      onClick={() => {
                        if (submitted) return;
                        setAnswers((prev) => ({ ...prev, [q.id]: oi }));
                      }}
                      className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                        isAnswer
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-700'
                          : isSelected && isWrong
                            ? 'bg-rose-50 border-rose-400 text-rose-700'
                            : isSelected
                              ? 'bg-indigo-50 border-indigo-400 text-indigo-700'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-200 hover:bg-indigo-50/40'
                      }`}
                    >
                      <span className="mr-1.5 text-slate-400">{String.fromCharCode(65 + oi)}.</span>
                      {opt}
                      {isAnswer && <CheckCircle2 className="inline w-3.5 h-3.5 ml-1.5 text-emerald-500" />}
                      {isSelected && isWrong && <XCircle className="inline w-3.5 h-3.5 ml-1.5 text-rose-500" />}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className={`mt-3 text-xs leading-relaxed rounded-xl p-3 border ${isCorrect ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-slate-50 border-slate-100 text-slate-600'}`}>
                  {q.explanation}
                </p>
              )}
            </div>
          );
        })}

        {!submitted ? (
          <button
            onClick={submit}
            disabled={answeredCount < passage.questions.length}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-bold transition-colors"
          >
            채점하기 ({answeredCount}/{passage.questions.length} answered)
          </button>
        ) : (
          <div className={`rounded-2xl p-4 text-sm font-bold border ${allCorrect ? 'bg-emerald-50 border-emerald-300 text-emerald-700' : 'bg-amber-50 border-amber-300 text-amber-700'}`}>
            {allCorrect
              ? '모든 문항 정답! 완료 표시되었습니다.'
              : `${passage.questions.filter((q) => answers[q.id] === q.answerIndex).length}/${passage.questions.length}개 정답 — 해설을확인하고 다시 풀어보세요.`}
            <button
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
              className="ml-3 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              다시 풀기
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
