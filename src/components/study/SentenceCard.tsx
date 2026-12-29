import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { ExampleSentence, WordItem } from '../../types';
import {
  Volume2,
  Star,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Eye,
  EyeOff,
  Split,
  BookOpen,
  X,
  Loader2,
  AlertCircle,
  RotateCcw,
  Plus,
  Check,
} from 'lucide-react';

interface SentenceCardProps {
  id?: string;
  sentence: ExampleSentence;
  index?: number;
  total?: number;
  variant?: 'study' | 'review';
  focused?: boolean;
  hideCompletionButton?: boolean;
  onPrevious?: () => void;
  onNext?: () => void;
  footer?: React.ReactNode;
  installBannerVisible?: boolean;
  isBookmarked: boolean;
  isCompleted: boolean;
  isCurrent?: boolean;
  onToggleBookmark: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onSpeak: (text: string, customRate?: number, onEndCallback?: () => void) => void;
  speechRate?: number;
  onAddToSRS?: (word: string, meaning: string) => boolean;
  isPlaying: boolean;
  playingText?: string | null;
  isCurrentPlaying?: boolean;
}

interface WordPopupState {
  status: 'loading' | 'success' | 'error';
  word: string;
  meaning?: string;
  pos?: string;
  pronunciation?: string;
  example?: string;
  exampleKorean?: string;
  canSave?: boolean;
}

let wordMap: Map<string, WordItem> | null = null;
let wordMapPromise: Promise<Map<string, WordItem>> | null = null;

const getWordMap = () => {
  if (wordMap) return Promise.resolve(wordMap);
  if (!wordMapPromise) {
    wordMapPromise = (async () => {
      const { vocabData } = await import('../../data/vocabCanonicalData');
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

export function SentenceCard({
  id,
  sentence,
  index,
  total,
  variant = 'study',
  focused = false,
  hideCompletionButton = false,
  onPrevious,
  onNext,
  footer,
  installBannerVisible = false,
  isBookmarked,
  isCompleted,
  isCurrent = false,
  onToggleBookmark,
  onToggleComplete,
  onSpeak,
  speechRate = 1,
  onAddToSRS,
  isPlaying,
  playingText = null,
  isCurrentPlaying = false,
}: SentenceCardProps) {
  const isReview = variant === 'review';
  const popupPositionClass = isReview || focused
    ? installBannerVisible
      ? 'bottom-[calc(15rem+env(safe-area-inset-bottom))] max-h-[calc(100vh-17rem)]'
      : 'bottom-[calc(10rem+env(safe-area-inset-bottom))] max-h-[calc(100vh-12rem)]'
    : 'bottom-[calc(5.5rem+env(safe-area-inset-bottom))] max-h-[calc(100vh-8rem)]';
  const [showKorean, setShowKorean] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showStructureHighlight, setShowStructureHighlight] = useState(false);
  const [repeatCount, setRepeatCount] = useState(0);
  const [repeatTimes, setRepeatTimes] = useState(1);
  const [activeWordPopup, setActiveWordPopup] = useState<WordPopupState | null>(null);
  const [activeWordText, setActiveWordText] = useState<string | null>(null);
  const [savedWord, setSavedWord] = useState<string | null>(null);
  const wordRequestRef = useRef(0);
  const wordTriggerRef = useRef<HTMLButtonElement | null>(null);
  const wordPopupRef = useRef<HTMLDivElement>(null);

  const closeWordPopup = useCallback(() => {
    wordRequestRef.current += 1;
    setActiveWordPopup(null);
    setActiveWordText(null);
    requestAnimationFrame(() => wordTriggerRef.current?.focus({ preventScroll: true }));
  }, []);

  useEffect(() => () => {
    wordRequestRef.current += 1;
  }, []);

  useEffect(() => {
    if (!activeWordPopup) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeWordPopup();
        return;
      }
      if (event.key !== 'Tab') return;
      const popup = wordPopupRef.current;
      if (!popup) return;
      const focusable = Array.from(
        popup.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      ).filter((element) => element.getClientRects().length > 0);
      if (focusable.length === 0) {
        event.preventDefault();
        popup.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement;
      if (!popup.contains(activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeWordPopup, closeWordPopup]);

  const isSpeakingThis = isPlaying && playingText === sentence.sentence;

  const handleSpeakWithCount = () => {
    setRepeatCount((previous) => previous + 1);
    const play = (left: number) => {
      onSpeak(sentence.sentence, speechRate, left > 1 ? () => play(left - 1) : undefined);
    };
    play(repeatTimes);
  };

  const handleWordClick = async (rawWord: string) => {
    const clean = normalizeRawWord(rawWord);
    if (!clean) return;

    const requestId = ++wordRequestRef.current;
    setActiveWordText(clean);
    setSavedWord(null);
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
          pronunciation: match.pronunciation,
          example: match.exampleSentence,
          exampleKorean: match.exampleKorean,
          canSave: true,
        });
      } else {
        setActiveWordPopup({
          status: 'success',
          word: clean,
          meaning: '기본 어휘 사전에 등록되지 않은 단어입니다.',
          pos: '단어',
          canSave: false,
        });
      }
    } catch {
      if (requestId !== wordRequestRef.current) return;
      setActiveWordPopup({ status: 'error', word: clean });
    }
  };

  const handleSaveWord = () => {
    if (!onAddToSRS || !activeWordPopup || activeWordPopup.status !== 'success' || !activeWordPopup.canSave || !activeWordPopup.meaning) return;
    if (onAddToSRS(activeWordPopup.word, activeWordPopup.meaning)) {
      setSavedWord(activeWordPopup.word);
    }
  };

  const renderedSentence = useMemo(() => {
    const renderWord = (word: string, className = '') => {
      const clean = normalizeRawWord(word);
      const isActive = activeWordText === clean;
      return (
        <button
          type="button"
          onClick={(event) => {
            wordTriggerRef.current = event.currentTarget;
            handleWordClick(word);
          }}
          className={`max-w-full break-words ${focused ? 'rounded-md px-0.5 py-0' : 'rounded-lg px-1 py-0.5'} text-left transition-colors ${isActive ? 'bg-brand-soft text-brand' : 'hover:bg-brand-soft hover:text-brand'} ${focused && isActive ? 'underline decoration-dotted underline-offset-4' : ''} ${className}`}
          title="단어 뜻과 품사 확인"
          aria-label={`${clean} 단어 뜻 보기`}
        >
          {word}
        </button>
      );
    };

    if (!showStructureHighlight || !sentence.breakdown) {
      return (
        <span className="leading-[1.65]">
          {sentence.sentence.split(' ').map((word, idx) => (
            <React.Fragment key={idx}>{renderWord(word)}{' '}</React.Fragment>
          ))}
        </span>
      );
    }

    const breakdown = sentence.breakdown;
    const chunks = [
      { label: 'S', text: breakdown.subject, className: 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300' },
      { label: 'V', text: breakdown.verb, className: 'border-danger-line bg-danger-soft text-danger' },
      { label: 'I.O', text: breakdown.indirectObject, className: 'border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-800 dark:bg-purple-950 dark:text-purple-300' },
      { label: 'D.O', text: breakdown.directObject, className: 'border-pink-200 bg-pink-50 text-pink-700 dark:border-pink-800 dark:bg-pink-950 dark:text-pink-300' },
      { label: 'O', text: breakdown.object, className: 'border-warning-line bg-warning-soft text-warning' },
      { label: 'C', text: breakdown.complement, className: 'border-success-line bg-success-soft text-success' },
      { label: 'M', text: breakdown.modifier, className: 'border-line bg-subtle text-muted' },
    ].filter((chunk) => Boolean(chunk.text));

    return (
      <span className="flex flex-wrap items-center gap-2 leading-relaxed">
        {chunks.map((chunk, idx) => (
          <React.Fragment key={idx}>
            <span className={`inline-flex flex-wrap items-center gap-1 rounded-xl border px-3 py-1.5 text-base font-bold sm:text-lg ${chunk.className}`}>
              <span className="border-r border-current/20 pr-2 text-[10px] font-extrabold uppercase opacity-70">{chunk.label}</span>
              <span className="inline-flex flex-wrap items-center">
                {chunk.text?.split(' ').map((word, wordIdx) => (
                  <React.Fragment key={wordIdx}>{renderWord(word, 'hover:underline hover:decoration-2 hover:underline-offset-4')}{' '}</React.Fragment>
                ))}
              </span>
            </span>
            {idx < chunks.length - 1 && <span className="font-bold text-faint">/</span>}
          </React.Fragment>
        ))}
      </span>
    );
  }, [sentence.sentence, sentence.breakdown, showStructureHighlight, activeWordText, focused]);

  const listenControls = (
      <div className={isReview ? 'mt-4 flex flex-wrap items-center gap-2' : focused ? 'mt-5 flex flex-row items-center gap-2' : 'mt-5 flex flex-col gap-2 min-[420px]:flex-row'}>
        <button
          onClick={handleSpeakWithCount}
          aria-label={`원어민 발음 ${speechRate.toFixed(1)}배속으로 듣기`}
          className={isReview
            ? `secondary-button !h-11 !flex-none !justify-start !px-4 text-xs ${isCurrentPlaying || isSpeakingThis ? 'animate-pulse' : ''}`
            : `flex h-12 flex-1 items-center justify-between rounded-2xl bg-brand px-4 text-sm font-extrabold text-canvas shadow-soft transition-colors hover:bg-brand-strong ${isCurrentPlaying || isSpeakingThis ? 'animate-pulse' : ''}`}
        >
          <span className="flex items-center gap-2">
            <Volume2 className={isReview ? 'h-4 w-4' : 'h-5 w-5'} />
            {isCurrentPlaying || isSpeakingThis ? '재생 중...' : '원어민 듣기'}
          </span>
          <span className={isReview ? 'ml-1 rounded-md bg-subtle px-1.5 py-0.5 text-[10px] font-extrabold tabular-nums text-muted' : 'rounded-lg bg-white/15 px-2 py-1 text-[11px] font-extrabold tabular-nums'}>{speechRate.toFixed(1)}x</span>
        </button>
        <button
          onClick={() => setRepeatTimes((previous) => (previous >= 3 ? 1 : previous + 1))}
          className={`secondary-button tabular-nums ${isReview ? '!h-11 !px-3 text-[11px]' : '!h-12 !px-4 text-xs'}`}
          title={`반복 재생 횟수 변경, 현재 ${repeatTimes}회`}
          aria-label={`반복 재생 ${repeatTimes}회, 클릭 시 변경`}
        >
          ×{repeatTimes}
        </button>
      </div>

  );

  const secondaryControls = (
      <div className={isReview ? 'mt-4 flex flex-wrap items-center gap-1' : focused ? `mt-5 grid ${sentence.breakdown ? 'grid-cols-2' : 'grid-cols-1'} gap-2 border-t border-line pt-4` : 'mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4'}>
        {sentence.breakdown && (
          <button
            onClick={() => setShowStructureHighlight(!showStructureHighlight)}
            className={`secondary-button ${isReview ? '!border-transparent !bg-transparent !px-2.5 !py-2 text-[11px]' : focused ? 'w-full !rounded-full !py-3 text-sm' : '!py-2 text-xs'} ${showStructureHighlight ? '!border-brand !bg-brand-soft !text-brand' : ''}`}
            aria-pressed={showStructureHighlight}
            title="주어, 동사, 목적어 구조를 색상과 슬래시로 분해합니다"
          >
            <Split className="h-3.5 w-3.5" />직독직해
          </button>
        )}
        <button
          onClick={() => setShowExplanation(!showExplanation)}
          className={`secondary-button ${isReview ? '!border-transparent !bg-transparent !px-2.5 !py-2 text-[11px]' : focused ? 'w-full !rounded-full !py-3 text-sm' : '!py-2 text-xs'}`}
          aria-expanded={showExplanation}
        >
          <Sparkles className="h-3.5 w-3.5 text-brand" />문법 해설
          {showExplanation ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
        {!focused && (
          <button
            onClick={() => onToggleBookmark(sentence.id)}
            className={`secondary-button ${isReview ? '!border-transparent !bg-transparent !px-2.5 !py-2 text-[11px]' : '!py-2 text-xs'} ${isBookmarked ? '!border-warning-line !bg-warning-soft !text-warning' : ''}`}
            aria-pressed={isBookmarked}
          >
            <Star className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
            {isBookmarked ? '북마크됨' : '북마크'}
          </button>
        )}
      </div>

  );

  const interpretationPanel = (
      <div className="mt-4">
        {showKorean ? (
          <div className="rounded-2xl bg-subtle px-4 py-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-faint">해석</span>
              <button onClick={() => setShowKorean(false)} className="flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold text-faint hover:bg-surface hover:text-ink">
                <EyeOff className="h-3.5 w-3.5" />해석 가리기
              </button>
            </div>
            <p className="mt-2 text-[15px] font-semibold leading-6 text-muted">{sentence.korean}</p>
          </div>
        ) : (
          <button
            onClick={() => setShowKorean(true)}
            className="relative block w-full overflow-hidden rounded-2xl border border-line bg-subtle px-4 py-4 text-left"
            aria-label="한국어 해석 보기"
          >
            <span className="block select-none text-sm font-semibold leading-6 text-muted opacity-60 blur-sm" aria-hidden="true">{sentence.korean}</span>
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2 text-xs font-extrabold text-brand shadow-soft">
                <Eye className="h-4 w-4" />해석 보기
              </span>
            </span>
          </button>
        )}
      </div>

  );

  return (
    <article
      id={id}
      tabIndex={-1}
      className={`surface-card relative scroll-mt-28 transition-all duration-200 ${isReview ? 'rounded-2xl p-4 sm:p-6' : focused ? 'rounded-2xl p-5 sm:p-6' : 'p-5 sm:p-6'} ${isCurrent || isCurrentPlaying ? 'border-brand ring-2 ring-brand' : isCompleted ? 'border-success-line' : 'hover:border-line'}`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {isReview ? (
            <span className="rounded-lg bg-brand-soft px-2.5 py-1 text-[10px] font-extrabold text-brand">문장 복습</span>
          ) : focused ? (
            <span className="rounded-lg bg-brand-soft px-2.5 py-1 text-[11px] font-extrabold text-brand">문장 {String(index ?? 1).padStart(2, '0')}</span>
          ) : (
            <>
              <span className="flex h-8 min-w-8 items-center justify-center rounded-lg bg-subtle px-2 text-[11px] font-extrabold tabular-nums text-faint">
                {index !== undefined ? String(index).padStart(2, '0') : <BookOpen className="h-3.5 w-3.5" />}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-faint">Sentence practice</span>
            </>
          )}
          {repeatCount > 0 && !focused && (
            <span className="flex items-center gap-1 rounded-lg bg-brand-soft px-2.5 py-1.5 text-[11px] font-bold tabular-nums text-brand">
              <Volume2 className="h-3 w-3" />{repeatCount}회 낭독
            </span>
          )}
        </div>
        {isReview ? (
          <div className="flex shrink-0 items-center gap-1">
            <span className="mr-1 text-[11px] font-bold tabular-nums text-faint">
              {String(index ?? 1).padStart(2, '0')} / {String(total ?? index ?? 1).padStart(2, '0')}
            </span>
            <button onClick={onPrevious} disabled={!onPrevious} className="flex h-7 w-7 items-center justify-center rounded-lg text-faint transition-colors hover:bg-subtle hover:text-ink disabled:cursor-not-allowed disabled:opacity-30" aria-label="이전 복습 문장">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button onClick={onNext} disabled={!onNext} className="flex h-7 w-7 items-center justify-center rounded-lg text-faint transition-colors hover:bg-subtle hover:text-ink disabled:cursor-not-allowed disabled:opacity-30" aria-label="다음 복습 문장">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        ) : focused ? (
          <button
            type="button"
            onClick={() => onToggleBookmark(sentence.id)}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border ${isBookmarked ? 'border-warning-line bg-warning-soft text-warning' : 'border-line bg-surface text-faint hover:text-brand'}`}
            aria-label={isBookmarked ? '북마크 해제' : '문장 북마크'}
            aria-pressed={isBookmarked}
          >
            <Star className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        ) : isCompleted && (
          <span className="flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-1 text-[10px] font-extrabold text-success">
            <CheckCircle2 className="h-3 w-3" />완료
          </span>
        )}
      </div>

      <div className={`${isReview ? 'mt-4 text-[21px] leading-[1.55]' : focused ? 'mt-6 text-[28px] leading-[1.5]' : 'mt-5 text-[22px] leading-[1.6]'} font-bold tracking-[-0.025em] text-ink ${focused ? 'sm:text-[32px]' : 'sm:text-[26px]'}`}>
        {renderedSentence}
      </div>

      {!isReview && !showStructureHighlight && (
        <p className="mt-3 flex items-center gap-1.5 text-xs leading-5 text-faint">
          <BookOpen className="h-3.5 w-3.5 shrink-0" />문장 속 단어를 누르면 뜻과 품사를 확인할 수 있습니다.
        </p>
      )}

      {isReview ? (
        <>
          {listenControls}
          {secondaryControls}
          {interpretationPanel}
        </>
      ) : (
        <>
          {interpretationPanel}
          {listenControls}
          {secondaryControls}
        </>
      )}

      {showExplanation && (
        <div className="mt-3 rounded-2xl bg-subtle p-4 text-sm leading-6 text-muted animate-fadeIn">{sentence.explanation}</div>
      )}

      {hideCompletionButton ? null : isReview && footer ? (
        <div className="mt-4 border-t border-line pt-4">{footer}</div>
      ) : (
        <button
          onClick={() => onToggleComplete(sentence.id)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-success px-4 py-3 text-sm font-extrabold text-canvas transition-colors hover:bg-success-strong"
          aria-pressed={isCompleted}
          aria-label={isCompleted ? '학습 완료 취소' : '학습 완료로 표시'}
        >
          <CheckCircle2 className="h-4 w-4" />
          {isCompleted ? '학습 완료' : '완료 표시'}
        </button>
      )}

      {activeWordPopup && createPortal(
        <>
          <div className="fixed inset-0 z-[70] bg-[#0b1020]/30 backdrop-blur-[2px]" onClick={closeWordPopup} aria-hidden="true" />
          <div
            ref={wordPopupRef}
            tabIndex={-1}
            className={`fixed inset-x-3 z-[71] overflow-y-auto rounded-2xl border border-line bg-surface p-5 text-ink shadow-2xl animate-fadeIn sm:inset-x-auto sm:bottom-auto sm:right-6 sm:top-24 sm:max-h-[calc(100vh-8rem)] sm:w-full sm:max-w-sm sm:rounded-3xl ${popupPositionClass}`}
            role="dialog"
            aria-modal="true"
            aria-label="단어 사전"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="break-words text-2xl font-extrabold tracking-[-0.03em] text-ink">{activeWordPopup.word}</span>
                  <button onClick={closeWordPopup} aria-label="단어 뜻 창 닫기" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-faint hover:bg-subtle hover:text-ink" autoFocus>
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                {activeWordPopup.status === 'success' && (
                  <p className="mt-1 font-mono text-sm font-semibold text-brand">{activeWordPopup.pronunciation ?? '발음기호 미제공'}</p>
                )}
              </div>
              <button
                onClick={() => onSpeak(activeWordPopup.word, speechRate)}
                disabled={activeWordPopup.status !== 'success'}
                aria-label="단어 원어민 발음 듣기"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-subtle text-muted transition-colors hover:bg-brand-soft hover:text-brand disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>

            {activeWordPopup.status === 'loading' && (
              <div className="mt-4 flex items-center gap-2 rounded-2xl bg-subtle px-4 py-3 text-sm font-semibold text-muted" role="status">
                <Loader2 className="h-4 w-4 animate-spin text-brand" />사전을 불러오는 중...
              </div>
            )}

            {activeWordPopup.status === 'error' && (
              <div className="mt-4 rounded-2xl border border-danger-line bg-danger-soft p-4 text-danger" role="alert">
                <p className="flex items-center gap-2 text-sm font-bold"><AlertCircle className="h-4 w-4 shrink-0" />사전을 불러오지 못했습니다.</p>
                <button onClick={() => handleWordClick(activeWordPopup.word)} className="secondary-button mt-3 !py-2 text-xs">
                  <RotateCcw className="h-3.5 w-3.5" />다시 시도
                </button>
              </div>
            )}

            {activeWordPopup.status === 'success' && (
              <div className="mt-4">
                <p className="text-sm leading-6">
                  {activeWordPopup.pos && <span className="mr-1.5 font-semibold text-faint">{activeWordPopup.pos}</span>}
                  <span className="font-bold text-ink">{activeWordPopup.meaning}</span>
                </p>
                {activeWordPopup.example && (
                  <div className="mt-3 border-t border-line pt-3">
                    <p className="text-xs italic leading-5 text-muted">“{activeWordPopup.example}”</p>
                    {activeWordPopup.exampleKorean && <p className="mt-1 text-xs leading-5 text-faint">{activeWordPopup.exampleKorean}</p>}
                  </div>
                )}
                <button
                  onClick={handleSaveWord}
                  disabled={!onAddToSRS || !activeWordPopup.canSave || savedWord === activeWordPopup.word}
                  className="secondary-button mt-4 w-full !border-brand !py-2.5 text-xs !text-brand hover:!bg-brand-soft disabled:cursor-not-allowed disabled:opacity-50"
                  title={!activeWordPopup.canSave ? '사전에 등록된 단어만 저장할 수 있습니다' : '단어장과 복습 일정에 저장'}
                >
                  {savedWord === activeWordPopup.word ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  {savedWord === activeWordPopup.word ? '단어장에 저장됨' : '단어장에 저장'}
                </button>
              </div>
            )}
          </div>
        </>,
        document.body,
      )}
    </article>
  );
}
