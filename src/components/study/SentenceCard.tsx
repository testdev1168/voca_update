import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { ExampleSentence, WordItem } from '../../types';
import {
  Volume2,
  Star,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Eye,
  EyeOff,
  Split,
  BookOpen,
  X,
  Loader2,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';

interface SentenceCardProps {
  sentence: ExampleSentence;
  index?: number;
  isBookmarked: boolean;
  isCompleted: boolean;
  onToggleBookmark: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onSpeak: (text: string, customRate?: number, onEndCallback?: () => void) => void;
  isPlaying: boolean;
  playingText?: string | null;
  isCurrentPlaying?: boolean;
}

interface WordPopupState {
  status: 'loading' | 'success' | 'error';
  word: string;
  meaning?: string;
  pos?: string;
  example?: string;
  exampleKorean?: string;
}

let wordMap: Map<string, WordItem> | null = null;
let wordMapPromise: Promise<Map<string, WordItem>> | null = null;

const getWordMap = () => {
  if (wordMap) return Promise.resolve(wordMap);
  if (!wordMapPromise) {
    wordMapPromise = (async () => {
      const { vocabData } = await import('../../data/vocabData');
      const map = new Map<string, WordItem>();
      vocabData.forEach((word) => map.set(word.word.toLowerCase(), word));
      wordMap = map;
      return map;
    })().catch((error: unknown) => {
      wordMapPromise = null;
      throw error;
    });
  }
  return wordMapPromise;
};

const normalizeRawWord = (rawWord: string) => {
  const normalized = rawWord.toLowerCase().replace(/[’‘]/g, "'").trim();
  return normalized.replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, '').replace(/-+/g, '-');
};

const getLookupCandidates = (word: string) => {
  const candidates = [word, word.replace(/['-]/g, '')].filter(Boolean);
  const add = (candidate: string) => {
    if (candidate.length > 1 && !candidates.includes(candidate)) candidates.push(candidate);
  };

  if (word.endsWith('ies') || word.endsWith('ied')) add(word.slice(0, -3) + 'y');
  if (/([b-df-hj-np-tv-z])\1ed$/.test(word)) add(word.slice(0, -3));
  if (/([b-df-hj-np-tv-z])\1ing$/.test(word)) add(word.slice(0, -4));
  if (word.endsWith('ing')) {
    add(word.slice(0, -3));
    add(word.slice(0, -3) + 'e');
  }
  if (word.endsWith('ed')) {
    add(word.slice(0, -2));
    add(word.slice(0, -1));
  }
  if (word.endsWith('es')) {
    add(word.slice(0, -2));
    add(word.slice(0, -1));
  }
  if (word.endsWith('s') && !word.endsWith('ss')) add(word.slice(0, -1));

  return candidates;
};

const findWordMatch = (map: Map<string, WordItem>, word: string) => {
  for (const candidate of getLookupCandidates(word)) {
    const match = map.get(candidate);
    if (match) return match;
  }
  return null;
};

export const SentenceCard: React.FC<SentenceCardProps> = ({
  sentence,
  index,
  isBookmarked,
  isCompleted,
  onToggleBookmark,
  onToggleComplete,
  onSpeak,
  isPlaying,
  playingText = null,
  isCurrentPlaying = false,
}) => {
  const [showKorean, setShowKorean] = useState(true);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showStructureHighlight, setShowStructureHighlight] = useState(false);
  const [repeatCount, setRepeatCount] = useState(0);
  const [repeatTimes, setRepeatTimes] = useState(1);
  const [activeWordPopup, setActiveWordPopup] = useState<WordPopupState | null>(null);
  const wordRequestRef = useRef(0);
  const wordTriggerRef = useRef<HTMLButtonElement | null>(null);

  const closeWordPopup = useCallback(() => {
    wordRequestRef.current += 1;
    setActiveWordPopup(null);
    requestAnimationFrame(() => wordTriggerRef.current?.focus({ preventScroll: true }));
  }, []);

  useEffect(() => () => {
    wordRequestRef.current += 1;
  }, []);

  useEffect(() => {
    if (!activeWordPopup) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeWordPopup();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeWordPopup, closeWordPopup]);

  const isSpeakingThis = isPlaying && playingText === sentence.sentence;

  const handleSpeakWithCount = () => {
    setRepeatCount((prev) => prev + 1);
    const play = (left: number) => {
      onSpeak(sentence.sentence, undefined, left > 1 ? () => play(left - 1) : undefined);
    };
    play(repeatTimes);
  };

  const handleWordClick = async (rawWord: string) => {
    const clean = normalizeRawWord(rawWord);
    if (!clean) return;

    const requestId = ++wordRequestRef.current;
    setActiveWordPopup({ status: 'loading', word: clean });

    try {
      const map = await getWordMap();
      if (requestId !== wordRequestRef.current) return;
      const match = findWordMatch(map, clean);
      if (match) {
        setActiveWordPopup({
          status: 'success',
          word: match.word,
          meaning: match.meaning,
          pos: match.partOfSpeech,
          example: match.exampleSentence,
          exampleKorean: match.exampleKorean,
        });
      } else {
        setActiveWordPopup({
          status: 'success',
          word: clean,
          meaning: '기본 어휘 사전에 등록되지 않은 단어입니다.',
          pos: '단어',
        });
      }
    } catch {
      if (requestId !== wordRequestRef.current) return;
      setActiveWordPopup({ status: 'error', word: clean });
    }
  };

  const renderedSentence = useMemo(() => {
    if (!showStructureHighlight || !sentence.breakdown) {
      return (
        <span className="leading-[1.6]">
          {sentence.sentence.split(' ').map((word, idx) => (
            <button
              type="button"
              key={idx}
              onClick={(event) => {
                wordTriggerRef.current = event.currentTarget;
                handleWordClick(word);
              }}
              className="rounded px-0.5 text-left transition-colors hover:bg-brand-soft hover:text-brand"
              title="단어 뜻과 품사 확인"
            >
              {word}{' '}
            </button>
          ))}
        </span>
      );
    }

    const breakdown = sentence.breakdown;
    const chunks = [
      { label: 'S', text: breakdown.subject, className: 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300' },
      { label: 'V', text: breakdown.verb, className: 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-300' },
      { label: 'I.O', text: breakdown.indirectObject, className: 'border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-800 dark:bg-purple-950 dark:text-purple-300' },
      { label: 'D.O', text: breakdown.directObject, className: 'border-pink-200 bg-pink-50 text-pink-700 dark:border-pink-800 dark:bg-pink-950 dark:text-pink-300' },
      { label: 'O', text: breakdown.object, className: 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300' },
      { label: 'C', text: breakdown.complement, className: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' },
      { label: 'M', text: breakdown.modifier, className: 'border-line bg-subtle text-muted' },
    ].filter((chunk) => Boolean(chunk.text));

    return (
      <span className="flex flex-wrap items-center gap-2 leading-relaxed">
        {chunks.map((chunk, idx) => (
          <React.Fragment key={idx}>
            <span className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-base font-bold sm:text-lg ${chunk.className}`}>
              <span className="border-r border-current/20 pr-2 text-[10px] font-extrabold uppercase opacity-70">{chunk.label}</span>
              <span>{chunk.text}</span>
            </span>
            {idx < chunks.length - 1 && <span className="font-bold text-faint">/</span>}
          </React.Fragment>
        ))}
      </span>
    );
  }, [sentence.sentence, sentence.breakdown, showStructureHighlight]);

  return (
    <article className={`surface-card relative p-5 transition-all duration-200 sm:p-6 ${isCurrentPlaying ? 'border-brand ring-2 ring-brand' : isCompleted ? 'border-emerald-200 dark:border-emerald-800' : 'hover:border-slate-300 dark:hover:border-slate-600'}`}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex h-8 min-w-8 items-center justify-center rounded-lg bg-subtle px-2 text-[11px] font-extrabold tabular-nums text-faint">
            {index !== undefined ? String(index).padStart(2, '0') : <BookOpen className="h-3.5 w-3.5" />}
          </span>
          <button
            onClick={() => onToggleComplete(sentence.id)}
            className={`flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-bold transition-colors ${isCompleted ? 'bg-emerald-700 text-white hover:bg-emerald-800' : 'bg-subtle text-muted hover:text-ink'}`}
            aria-pressed={isCompleted}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isCompleted ? '학습 완료' : '완료 표시'}
          </button>
          {repeatCount > 0 && (
            <span className="flex items-center gap-1 rounded-lg bg-brand-soft px-2.5 py-1.5 text-[11px] font-bold text-brand">
              <Volume2 className="h-3 w-3" />{repeatCount}회 낭독
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            onClick={() => setShowKorean(!showKorean)}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-faint hover:bg-subtle hover:text-ink"
            title={showKorean ? '한국어 해석 가리기' : '한국어 해석 보기'}
            aria-label={showKorean ? '한국어 해석 가리기' : '한국어 해석 보기'}
            aria-pressed={showKorean}
          >
            {showKorean ? <Eye className="h-[18px] w-[18px]" /> : <EyeOff className="h-[18px] w-[18px] text-amber-500" />}
          </button>
          <button
            onClick={() => onToggleBookmark(sentence.id)}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-faint hover:bg-subtle hover:text-amber-500"
            title={isBookmarked ? '북마크 해제' : '북마크 추가'}
            aria-label={isBookmarked ? '북마크 해제' : '북마크 추가'}
            aria-pressed={isBookmarked}
          >
            <Star className={`h-[18px] w-[18px] ${isBookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
          </button>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-4">
        <div className="min-w-0 flex-1 text-[20px] font-bold leading-[1.55] tracking-[-0.025em] text-ink sm:text-[22px]">
          {renderedSentence}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={() => setRepeatTimes((prev) => (prev >= 3 ? 1 : prev + 1))}
            className="secondary-button !h-11 !px-2.5 text-xs tabular-nums"
            title={`반복 재생 횟수 변경, 현재 ${repeatTimes}회`}
            aria-label={`반복 재생 ${repeatTimes}회, 클릭 시 변경`}
          >
            ×{repeatTimes}
          </button>
          <button
            onClick={handleSpeakWithCount}
            aria-label="문장 발음 듣기"
            className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all ${isCurrentPlaying || isSpeakingThis ? 'animate-pulse bg-brand text-white shadow-lg dark:text-[#0b1020]' : 'bg-brand-soft text-brand hover:bg-brand hover:text-white dark:hover:text-[#0b1020]'}`}
            title="문장 발음 듣기"
          >
            <Volume2 className="h-5 w-5" />
          </button>
        </div>
      </div>

      {!showStructureHighlight && (
        <p className="mt-3 flex items-center gap-1.5 text-xs leading-5 text-faint">
          <BookOpen className="h-3.5 w-3.5 shrink-0" />문장 속 단어를 누르면 뜻과 품사를 확인할 수 있습니다.
        </p>
      )}

      <div className="mt-4">
        {showKorean ? (
          <p className="rounded-2xl bg-subtle px-4 py-3 text-[15px] font-semibold leading-6 text-muted">{sentence.korean}</p>
        ) : (
          <button
            onClick={() => setShowKorean(true)}
            className="inline-flex items-center gap-2 rounded-2xl border border-dashed border-brand bg-brand-soft px-4 py-3 text-xs font-bold text-brand"
          >
            <EyeOff className="h-4 w-4" />뜻을 가렸습니다. 눌러서 확인하기
          </button>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
        {sentence.breakdown && (
          <button
            onClick={() => setShowStructureHighlight(!showStructureHighlight)}
            className={`secondary-button !py-2 text-xs ${showStructureHighlight ? '!border-brand !bg-brand-soft !text-brand' : ''}`}
            aria-pressed={showStructureHighlight}
            title="주어, 동사, 목적어 구조를 색상과 슬래시로 분해합니다"
          >
            <Split className="h-3.5 w-3.5" />직독직해
          </button>
        )}
        <button
          onClick={() => setShowExplanation(!showExplanation)}
          className="secondary-button !py-2 text-xs"
          aria-expanded={showExplanation}
        >
          <Sparkles className="h-3.5 w-3.5 text-brand" />문법 해설
          {showExplanation ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
      </div>

      {showExplanation && (
        <div className="mt-3 rounded-2xl bg-subtle p-4 text-sm leading-6 text-muted animate-fadeIn">{sentence.explanation}</div>
      )}

      {activeWordPopup && createPortal(
        <>
          <div className="fixed inset-0 z-[70] bg-[#0b1020]/30 backdrop-blur-[2px]" onClick={closeWordPopup} aria-hidden="true" />
          <div className="fixed inset-x-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[71] rounded-3xl border border-line bg-surface p-5 text-ink shadow-2xl animate-fadeIn sm:inset-x-auto sm:bottom-auto sm:right-6 sm:top-24 sm:w-full sm:max-w-sm" role="dialog" aria-modal="true" aria-label="단어 사전">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <span className="text-xl font-extrabold tracking-[-0.02em] text-ink">{activeWordPopup.word}</span>
                {activeWordPopup.pos && <span className="rounded-lg bg-subtle px-2 py-1 text-[10px] font-bold text-muted">{activeWordPopup.pos}</span>}
                <button
                  onClick={() => onSpeak(activeWordPopup.word)}
                  disabled={activeWordPopup.status !== 'success'}
                  aria-label="단어 발음 듣기"
                  className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-soft text-brand hover:bg-brand hover:text-white disabled:cursor-not-allowed disabled:opacity-50 dark:hover:text-[#0b1020]"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              <button onClick={closeWordPopup} aria-label="단어 뜻 창 닫기" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-faint hover:bg-subtle hover:text-ink" autoFocus>
                <X className="h-4 w-4" />
              </button>
            </div>

            {activeWordPopup.status === 'loading' && (
              <div className="mt-4 flex items-center gap-2 rounded-2xl bg-subtle px-4 py-3 text-sm font-semibold text-muted" role="status">
                <Loader2 className="h-4 w-4 animate-spin text-brand" />사전을 불러오는 중...
              </div>
            )}

            {activeWordPopup.status === 'error' && (
              <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-800 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-200" role="alert">
                <p className="flex items-center gap-2 text-sm font-bold"><AlertCircle className="h-4 w-4 shrink-0" />사전을 불러오지 못했습니다.</p>
                <button onClick={() => handleWordClick(activeWordPopup.word)} className="secondary-button mt-3 !py-2 text-xs">
                  <RotateCcw className="h-3.5 w-3.5" />다시 시도
                </button>
              </div>
            )}

            {activeWordPopup.status === 'success' && (
              <div className="mt-2">
                <p className="text-sm font-bold leading-6 text-ink">{activeWordPopup.meaning}</p>
                {activeWordPopup.example && (
                  <div className="mt-3 border-t border-line pt-3">
                    <p className="text-xs italic leading-5 text-muted">“{activeWordPopup.example}”</p>
                    {activeWordPopup.exampleKorean && <p className="mt-1 text-xs leading-5 text-faint">{activeWordPopup.exampleKorean}</p>}
                  </div>
                )}
              </div>
            )}
          </div>
        </>,
        document.body,
      )}
    </article>
  );
};
