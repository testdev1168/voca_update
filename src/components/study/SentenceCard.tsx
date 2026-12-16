import React, { useState, useMemo, useEffect } from 'react';
import { ExampleSentence } from '../../types';
import { vocabData } from '../../data/vocabData';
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
  X
} from 'lucide-react';

interface SentenceCardProps {
  sentence: ExampleSentence;
  isBookmarked: boolean;
  isCompleted: boolean;
  onToggleBookmark: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onSpeak: (text: string, customRate?: number, onEndCallback?: () => void) => void;
  isPlaying: boolean;
  playingText?: string | null;
  isCurrentPlaying?: boolean;
}

// 2,000개 단어 검색 맵 캐싱 (빠른 단어 팝오버 검색)
const wordMap = new Map<string, (typeof vocabData)[0]>();
vocabData.forEach((w) => {
  wordMap.set(w.word.toLowerCase(), w);
});

export const SentenceCard: React.FC<SentenceCardProps> = ({
  sentence,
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
  // 한 번 누를 때 재생할 횟수 (1→2→3회 순환)
  const [repeatTimes, setRepeatTimes] = useState(1);

  // 단어 클릭 시 즉시 사전 팝오버 상태
  const [activeWordPopup, setActiveWordPopup] = useState<{
    word: string;
    meaning?: string;
    pos?: string;
    example?: string;
    exampleKorean?: string;
  } | null>(null);

  // 팝업이 열려 있을 때 Esc 키로 닫기
  useEffect(() => {
    if (!activeWordPopup) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveWordPopup(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeWordPopup]);

  // 현재 재생 중인 문장인지 여부 (하이라이트 표시용)
  const isSpeakingThis = isPlaying && playingText === sentence.sentence;

  const cycleRepeatTimes = () => {
    setRepeatTimes((prev) => (prev >= 3 ? 1 : prev + 1));
  };

  const handleSpeakWithCount = () => {
    setRepeatCount((prev) => prev + 1);
    // repeatTimes 회 연속 재생 (이전 재생이 끝난 뒤 다음 회 재생)
    const play = (left: number) => {
      onSpeak(sentence.sentence, undefined, left > 1 ? () => play(left - 1) : undefined);
    };
    play(repeatTimes);
  };

  // 단어 클릭 핸들러 (특수기호 제거 후 매칭)
  const handleWordClick = (rawWord: string) => {
    const clean = rawWord.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!clean) return;

    // 1. 단어 매칭 시도
    let match = wordMap.get(clean);
    // 2. 단수/원형 추정 매칭 (es, s, ed, ing 등 가벼운 정규화)
    if (!match && clean.endsWith('s')) match = wordMap.get(clean.slice(0, -1));
    if (!match && clean.endsWith('es')) match = wordMap.get(clean.slice(0, -2));
    if (!match && clean.endsWith('ed')) match = wordMap.get(clean.slice(0, -2));
    if (!match && clean.endsWith('ing')) match = wordMap.get(clean.slice(0, -3));

    if (match) {
      setActiveWordPopup({
        word: match.word,
        meaning: match.meaning,
        pos: match.partOfSpeech,
        example: match.exampleSentence,
        exampleKorean: match.exampleKorean
      });
    } else {
      setActiveWordPopup({
        word: clean,
        meaning: '기본 어휘 사전에 등록되지 않은 단어입니다.',
        pos: '단어'
      });
    }
  };

  // 문장 청크 분해 (breakdown 정보가 있을 때 시각적 끊어읽기 하이라이트 생성)
  const renderedSentence = useMemo(() => {
    if (!showStructureHighlight || !sentence.breakdown) {
      // 일반 모드: 단어 단위로 클릭 가능하게 렌더링
      const words = sentence.sentence.split(' ');
      return (
        <span className="leading-relaxed">
          {words.map((w, idx) => (
            <span
              key={idx}
              onClick={() => handleWordClick(w)}
              className="cursor-pointer hover:text-indigo-600 hover:underline hover:underline-offset-4 rounded px-0.5 transition-colors"
              title="클릭하여 단어 사전 확인"
            >
              {w}{' '}
            </span>
          ))}
        </span>
      );
    }

    // 구조 하이라이트 모드 (S, V, O, C, M 구분 및 슬래시 / 끊어읽기)
    const bd = sentence.breakdown;
    const chunks: { label: string; text?: string; color: string; bg: string }[] = [
      { label: 'S (주어)', text: bd.subject, color: 'text-blue-700', bg: 'bg-blue-50/90 border-blue-200' },
      { label: 'V (동사)', text: bd.verb, color: 'text-rose-700', bg: 'bg-rose-50/90 border-rose-200' },
      { label: 'I.O (간목)', text: bd.indirectObject, color: 'text-purple-700', bg: 'bg-purple-50/90 border-purple-200' },
      { label: 'D.O (직목)', text: bd.directObject, color: 'text-pink-700', bg: 'bg-pink-50/90 border-pink-200' },
      { label: 'O (목적어)', text: bd.object, color: 'text-amber-700', bg: 'bg-amber-50/90 border-amber-200' },
      { label: 'C (보어)', text: bd.complement, color: 'text-emerald-700', bg: 'bg-emerald-50/90 border-emerald-200' },
      { label: 'M (수식어)', text: bd.modifier, color: 'text-slate-700', bg: 'bg-slate-100 border-slate-200' },
    ].filter((c) => Boolean(c.text));

    return (
      <div className="flex flex-wrap items-center gap-1.5 leading-relaxed pt-1">
        {chunks.map((chunk, idx) => (
          <React.Fragment key={idx}>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border text-sm sm:text-base font-bold shadow-2xs ${chunk.bg} ${chunk.color}`}
            >
              <span className="text-[10px] font-black uppercase opacity-70 border-r pr-1.5 mr-0.5 border-current/30">
                {chunk.label.split(' ')[0]}
              </span>
              <span>{chunk.text}</span>
            </span>
            {idx < chunks.length - 1 && (
              <span className="text-slate-300 font-black px-0.5 select-none text-base">/</span>
            )}
          </React.Fragment>
        ))}
      </div>
    );
  }, [sentence.sentence, sentence.breakdown, showStructureHighlight]);

  return (
    <div
      className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 relative ${
        isCurrentPlaying
          ? 'ring-2 ring-indigo-500 bg-indigo-50/30 border-indigo-300 shadow-md'
          : isCompleted
          ? 'bg-emerald-50/30 border-emerald-200/80 shadow-2xs'
          : 'bg-white border-slate-200/80 hover:border-indigo-300 shadow-2xs hover:shadow-md'
      }`}
    >
      {/* Top action row */}
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 mb-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => onToggleComplete(sentence.id)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors ${
              isCompleted
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span className="whitespace-nowrap">{isCompleted ? '완료' : '미완료'}</span>
          </button>

          {/* 직독직해(성분 끊어읽기) 스위치 */}
          {sentence.breakdown && (
            <button
              onClick={() => setShowStructureHighlight(!showStructureHighlight)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all ${
                showStructureHighlight
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                  : 'bg-slate-50 text-indigo-700 border-indigo-200 hover:bg-indigo-50'
              }`}
              title="주어(S), 동사(V), 목적어(O) 구조를 색상과 슬래시(/)로 분해합니다"
            >
              <Split className="w-3 h-3" />
              <span className="whitespace-nowrap">{showStructureHighlight ? '끊어읽기' : '직독직해'}</span>
            </button>
          )}

          {repeatCount > 0 && (
            <span className="text-[11px] font-medium text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
              🗣️ {repeatCount}회 낭독
            </span>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setShowKorean(!showKorean)}
            title="한국어 해석 가림판 토글"
            aria-label={showKorean ? '한국어 해석 가리기' : '한국어 해석 보기'}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {showKorean ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4 text-amber-600" />}
          </button>
          <button
            onClick={() => onToggleBookmark(sentence.id)}
            title="북마크 토글"
            aria-label={isBookmarked ? '북마크 해제' : '북마크 추가'}
            className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <Star
              className={`w-4 h-4 ${
                isBookmarked ? 'text-amber-500 fill-amber-500' : 'text-slate-300 hover:text-amber-400'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Main English Sentence */}
      <div className="my-2">
        <div className="flex items-start justify-between gap-3">
          <div className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight leading-snug">
            {renderedSentence}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={cycleRepeatTimes}
              className="px-2 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[11px] font-black text-slate-600 transition-all"
              title={`한 번 누를 때 반복 재생 횟수 (현재 ${repeatTimes}회) - 클릭할 때마다 1→2→3회 순환`}
              aria-label={`반복 재생 ${repeatTimes}회`}
            >
              x{repeatTimes}
            </button>
            <button
              onClick={handleSpeakWithCount}
              aria-label="원어민 발음 듣기"
              className={`p-2.5 rounded-xl transition-all ${
                isCurrentPlaying || isSpeakingThis
                  ? 'bg-indigo-600 text-white animate-pulse shadow-md shadow-indigo-200'
                  : 'bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white shadow-2xs'
              }`}
              title="원어민 발음 듣기 (Web Speech TTS) - 재생 중 다른 문장을 누르면 바로 전환됩니다"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Word Quick Lookup Tip */}
        {!showStructureHighlight && (
          <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-slate-400" />
            문장 속 단어를 클릭하면 뜻과 품사를 즉시 확인할 수 있습니다.
          </p>
        )}

        {/* Korean Translation */}
        <div className="mt-2.5 min-h-6">
          {showKorean ? (
            <div className="text-sm font-semibold text-slate-700 bg-slate-50/80 px-3 py-1.5 rounded-xl border border-slate-100 inline-block">
              {sentence.korean}
            </div>
          ) : (
            <div
              onClick={() => setShowKorean(true)}
              className="text-xs font-semibold text-indigo-600 bg-indigo-50/60 hover:bg-indigo-100/80 px-3 py-1.5 rounded-xl border border-dashed border-indigo-200 cursor-pointer inline-flex items-center gap-1"
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>클릭하여 뜻 확인 (자가 암기 테스트)</span>
            </div>
          )}
        </div>
      </div>

      {/* Structure breakdown tags (when not in full highlight mode) */}
      {!showStructureHighlight && sentence.breakdown && (
        <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
          {sentence.breakdown.subject && (
            <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-100 font-medium">
              누가(S): <strong className="font-semibold">{sentence.breakdown.subject}</strong>
            </span>
          )}
          {sentence.breakdown.verb && (
            <span className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-100 font-medium">
              했다(V): <strong className="font-semibold">{sentence.breakdown.verb}</strong>
            </span>
          )}
          {sentence.breakdown.indirectObject && (
            <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-100 font-medium">
              누구에게(I.O): <strong className="font-semibold">{sentence.breakdown.indirectObject}</strong>
            </span>
          )}
          {sentence.breakdown.directObject && (
            <span className="px-2 py-0.5 rounded-md bg-pink-50 text-pink-700 border border-pink-100 font-medium">
              무엇을(D.O): <strong className="font-semibold">{sentence.breakdown.directObject}</strong>
            </span>
          )}
          {sentence.breakdown.object && (
            <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-100 font-medium">
              대상을(O): <strong className="font-semibold">{sentence.breakdown.object}</strong>
            </span>
          )}
          {sentence.breakdown.complement && (
            <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-100 font-medium">
              주어상태(C): <strong className="font-semibold">{sentence.breakdown.complement}</strong>
            </span>
          )}
          {sentence.breakdown.modifier && (
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 font-medium">
              언제/어디서(M): <strong className="font-semibold">{sentence.breakdown.modifier}</strong>
            </span>
          )}
        </div>
      )}

      {/* Explanation toggle */}
      <div className="mt-3 pt-2.5 border-t border-slate-100">
        <button
          onClick={() => setShowExplanation(!showExplanation)}
          className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
          <span>핵심 영문법 원리 해설</span>
          {showExplanation ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {showExplanation && (
          <div className="mt-2 p-3.5 rounded-xl bg-slate-50 text-xs text-slate-700 leading-relaxed border border-slate-100 animate-fadeIn">
            {sentence.explanation}
          </div>
        )}
      </div>

      {/* Word Quick Lookup Popover Modal (모바일 맞춤형 바텀시트 / 플로팅 카드) */}
      {activeWordPopup && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setActiveWordPopup(null)}
          aria-hidden="true"
        />
      )}
      {activeWordPopup && (
        <div className="fixed inset-x-3 bottom-20 sm:bottom-auto sm:inset-x-auto sm:right-6 sm:top-16 z-50 p-4 bg-slate-900/95 backdrop-blur-md text-white rounded-2xl shadow-2xl border border-slate-700 sm:max-w-sm animate-fadeIn">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-black text-amber-300">{activeWordPopup.word}</span>
                {activeWordPopup.pos && (
                  <span className="text-[10px] px-1.5 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700">
                    {activeWordPopup.pos}
                  </span>
                )}
                <button
                  onClick={() => onSpeak(activeWordPopup.word)}
                  aria-label="단어 발음 듣기"
                  className={`p-1.5 rounded-lg active:scale-95 transition-all ${
                    isPlaying && playingText === activeWordPopup.word
                      ? 'text-white bg-indigo-600'
                      : 'text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700'
                  }`}
                  title="발음 듣기"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-sm font-bold text-slate-100 mt-1">{activeWordPopup.meaning}</p>
              {activeWordPopup.example && (
                <div className="border-t border-slate-800 mt-1.5 pt-1.5">
                  <p className="text-[11px] text-slate-400 italic leading-relaxed">
                    "{activeWordPopup.example}"
                  </p>
                  {activeWordPopup.exampleKorean && (
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                      {activeWordPopup.exampleKorean}
                    </p>
                  )}
                </div>
              )}
            </div>
            <button
              onClick={() => setActiveWordPopup(null)}
              aria-label="단어 뜻 창 닫기"
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 active:scale-95 transition-all shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
