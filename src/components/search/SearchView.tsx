// 전역 검색 뷰: 모든 문법 예문/퀴즈/단어를 한 번에 검색하는 컴포넌트
import React, { useState, useMemo } from 'react';
import { ExampleSentence, QuizQuestion } from '../../types';
import { vocabData } from '../../data/vocabData';
import { Search, BookOpen, HelpCircle, GraduationCap, ArrowRight, X } from 'lucide-react';

interface FlatQuiz {
  quiz: QuizQuestion;
  chapterId: string;
  unitId: string;
  chapterNumber: number;
  unitNumber: number;
}

interface SearchViewProps {
  sentences: (ExampleSentence & { chapterId: string; chapterNumber: number; unitNumber: number })[];
  quizzes: FlatQuiz[];
  onSelectUnit: (chapterId: string, unitId: string) => void;
  onOpenVocab: () => void;
}

type Tab = 'all' | 'sentence' | 'quiz' | 'word';

export const SearchView: React.FC<SearchViewProps> = ({
  sentences,
  quizzes,
  onSelectUnit,
  onOpenVocab,
}) => {
  // 검색어/탭을 localStorage에 저장해 탭 이동 후에도 유지
  const [query, setQuery] = useState(() => {
    try { return localStorage.getItem('search_query') || ''; } catch { return ''; }
  });
  const [tab, setTab] = useState<Tab>(() => {
    try {
      const saved = localStorage.getItem('search_tab');
      return saved === 'sentence' || saved === 'quiz' || saved === 'word' ? saved : 'all';
    } catch { return 'all'; }
  });
  React.useEffect(() => {
    try { localStorage.setItem('search_query', query); } catch { /* ignore */ }
  }, [query]);
  React.useEffect(() => {
    try { localStorage.setItem('search_tab', tab); } catch { /* ignore */ }
  }, [tab]);

  const q = query.trim().toLowerCase();

  const matchedSentences = useMemo(() => {
    if (!q) return [];
    return sentences.filter(
      (s) =>
        s.sentence.toLowerCase().includes(q) ||
        s.korean.toLowerCase().includes(q) ||
        s.explanation.toLowerCase().includes(q)
    );
  }, [q, sentences]);

  const matchedQuizzes = useMemo(() => {
    if (!q) return [];
    return quizzes.filter(
      (f) =>
        f.quiz.question.toLowerCase().includes(q) ||
        (f.quiz.koreanPrompt ?? '').toLowerCase().includes(q) ||
        f.quiz.answer.toLowerCase().includes(q)
    );
  }, [q, quizzes]);

  const matchedWords = useMemo(() => {
    if (!q) return [];
    return vocabData.filter(
      (w) =>
        w.word.toLowerCase().includes(q) ||
        w.meaning.toLowerCase().includes(q) ||
        w.exampleSentence.toLowerCase().includes(q)
    );
  }, [q]);

  const showSentence = tab === 'all' || tab === 'sentence';
  const showQuiz = tab === 'all' || tab === 'quiz';
  const showWord = tab === 'all' || tab === 'word';

  const totalCount = matchedSentences.length + matchedQuizzes.length + matchedWords.length;

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: 'all', label: '전체', count: totalCount },
    { id: 'sentence', label: '예문', count: matchedSentences.length },
    { id: 'quiz', label: '퀴즈', count: matchedQuizzes.length },
    { id: 'word', label: '단어', count: matchedWords.length },
  ];

  return (
    <div className="space-y-6">
      <header className="px-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand">Search everything</p>
        <h2 className="mt-1 text-2xl font-extrabold tracking-[-0.03em] text-ink sm:text-3xl">무엇을 찾고 있나요?</h2>
        <p className="mt-2 text-sm leading-6 text-muted">예문, 퀴즈, 단어를 한 번에 검색하고 바로 학습으로 이동하세요.</p>
      </header>

      <section className="surface-card p-4 sm:p-5">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-faint" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="문장, 뜻, 단어, 문법 키워드 입력 (예: 수동태, abandon)"
            className="h-14 w-full rounded-2xl border border-line bg-subtle pl-12 pr-12 text-sm font-medium text-ink placeholder:text-faint transition-colors focus:border-brand"
            aria-label="전체 학습 콘텐츠 검색"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-xl text-faint hover:bg-surface hover:text-ink" aria-label="검색어 지우기">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="premium-tabs mt-4 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${tab === t.id ? 'bg-surface text-brand shadow-sm' : 'text-muted hover:text-ink'}`}
              aria-pressed={tab === t.id}
            >
              <span>{t.label}</span>
              {q && <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${tab === t.id ? 'bg-brand-soft text-brand' : 'bg-surface text-faint'}`}>{t.count}</span>}
            </button>
          ))}
        </div>
      </section>

      {q && totalCount === 0 && (
        <div className="surface-card p-10 text-center sm:p-12">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-subtle text-faint"><Search className="h-6 w-6" /></span>
          <h3 className="mt-4 text-lg font-extrabold text-ink">“{query}”에 대한 결과가 없습니다</h3>
          <p className="mt-2 text-sm text-muted">다른 키워드나 더 짧은 단어로 검색해 보세요.</p>
        </div>
      )}

      {/* 예문 결과 */}
      {q && showSentence && matchedSentences.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-700 px-1 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-indigo-500" />
            예문 ({matchedSentences.length})
          </h3>
          {matchedSentences.slice(0, 30).map((s) => (
            <button
              key={s.id}
              onClick={() => onSelectUnit(s.chapterId, s.unitId)}
              className="w-full text-left p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-indigo-300 hover:bg-indigo-50/40 transition-all shadow-2xs group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900 leading-snug">{s.sentence}</p>
                  <p className="text-xs text-slate-500 mt-1">{s.korean}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full whitespace-nowrap">
                    CH{String(s.chapterNumber).padStart(2, '0')} U{String(s.unitNumber).padStart(2, '0')}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-indigo-500 transition-colors" />
                </div>
              </div>
            </button>
          ))}
          {matchedSentences.length > 30 && (
            <p className="text-[11px] text-slate-400 text-center">외 {matchedSentences.length - 30}개 더 있음 — '예문' 탭에서 확인</p>
          )}
        </div>
      )}

      {/* 퀴즈 결과 */}
      {q && showQuiz && matchedQuizzes.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-700 px-1 flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-rose-500" />
            퀴즈 ({matchedQuizzes.length})
          </h3>
          {matchedQuizzes.slice(0, 20).map((f) => (
            <button
              key={f.quiz.id}
              onClick={() => onSelectUnit(f.chapterId, f.unitId)}
              className="w-full text-left p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-rose-300 hover:bg-rose-50/40 transition-all shadow-2xs group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900 leading-snug">{f.quiz.question}</p>
                  <p className="text-[11px] text-emerald-600 font-bold mt-1">정답: {f.quiz.answer}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full whitespace-nowrap">
                    CH{String(f.chapterNumber).padStart(2, '0')} U{String(f.unitNumber).padStart(2, '0')}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-rose-500 transition-colors" />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* 단어 결과 */}
      {q && showWord && matchedWords.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-700 px-1 flex items-center gap-1.5">
            <GraduationCap className="w-4 h-4 text-emerald-500" />
            단어 ({matchedWords.length})
          </h3>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {matchedWords.slice(0, 30).map((w) => (
              <button
                key={w.id}
                onClick={onOpenVocab}
                className="text-left p-3.5 rounded-2xl bg-white border border-slate-200/80 hover:border-emerald-300 hover:bg-emerald-50/40 transition-all shadow-2xs group"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-black text-slate-900">{w.word}</span>
                  <span className="text-[10px] text-slate-400 font-semibold shrink-0">{w.partOfSpeech}</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{w.meaning}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 초기 상태 (검색어 없을 때) */}
      {!q && (
        <div className="bg-white rounded-3xl p-10 text-center border border-slate-200/80">
          <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-sm font-bold text-slate-600">전체 문법 예문 · 퀴즈 · 단어 {vocabData.length.toLocaleString()}개를 검색할 수 있습니다</p>
          <p className="text-xs text-slate-400 mt-1">영어 문장, 한글 뜻, 단어, 문법 키워드를 입력해보세요</p>
        </div>
      )}
    </div>
  );
};
