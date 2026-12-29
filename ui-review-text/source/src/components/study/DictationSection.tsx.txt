// 받아쓰기(딕테이션) 섹션: 예문을 TTS로 들려주고 직접 입력해서 받아쓰기 연습
import React, { useState } from 'react';
import { ExampleSentence } from '../../types';
import { PenLine, Volume2, CheckCircle2, XCircle, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';

interface DictationSectionProps {
  sentences: ExampleSentence[];
  onSpeak: (text: string) => void;
  isPlaying: boolean;
  playingText?: string | null;
}

// 정답 비교용 정규화: 소문자화 + 구두점/연속 공백 제거
function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

type Status = 'idle' | 'correct' | 'wrong';

export const DictationSection: React.FC<DictationSectionProps> = ({
  sentences,
  onSpeak,
  isPlaying,
  playingText = null,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [checkedCount, setCheckedCount] = useState(0);

  const sentence = sentences[currentIndex];

  if (sentences.length === 0) return null;

  const handleCheck = () => {
    if (!sentence || !input.trim()) return;
    if (normalize(input) === normalize(sentence.sentence)) {
      setStatus('correct');
    } else {
      setStatus('wrong');
    }
    setCheckedCount((c) => c + 1);
  };

  const handleNext = () => {
    setStatus('idle');
    setInput('');
    setCurrentIndex((i) => (i + 1) % sentences.length);
  };

  const handlePrev = () => {
    setStatus('idle');
    setInput('');
    setCurrentIndex((i) => (i - 1 + sentences.length) % sentences.length);
  };

  return (
    <div className="surface-card overflow-hidden">
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="flex w-full items-center justify-between bg-subtle px-5 py-4 transition-colors hover:bg-brand-soft"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-surface text-brand"><PenLine className="h-4 w-4" /></span>
          <h3 className="text-sm font-extrabold text-ink sm:text-base">받아쓰기 훈련</h3>
          <span className="rounded-lg bg-surface px-2 py-1 text-[10px] font-bold text-brand">TTS</span>
        </div>
        {isOpen ? <ChevronUp className="h-4 w-4 text-faint" /> : <ChevronDown className="h-4 w-4 text-faint" />}
      </button>

      {isOpen && sentence && (
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>문장 {currentIndex + 1} / {sentences.length}</span>
            <span className="text-indigo-600">채점 {checkedCount}회</span>
          </div>

          {/* 듣기 버튼 */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onSpeak(sentence.sentence)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all shadow-sm ${
                isPlaying && playingText === sentence.sentence
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              <Volume2 className="w-4 h-4" />
              {isPlaying && playingText === sentence.sentence ? '재생 중...' : '문장 듣기'}
            </button>
            <button
              onClick={() => onSpeak(sentence.sentence)}
              className="px-3 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-colors"
              title="다시 듣기"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* 입력창 */}
          <textarea
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setStatus('idle');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleCheck();
              }
            }}
            placeholder="들은 문장을 그대로 입력해보세요 (Enter: 채점)"
            rows={2}
            className={`w-full p-3.5 rounded-2xl border text-sm font-medium text-slate-800 placeholder:text-slate-300 focus:outline-none focus:ring-2 transition-all resize-none ${
              status === 'correct'
                ? 'border-emerald-400 bg-emerald-50/50 focus:ring-emerald-300'
                : status === 'wrong'
                  ? 'border-rose-400 bg-rose-50/50 focus:ring-rose-300'
                  : 'border-slate-200 bg-slate-50 focus:ring-indigo-300 focus:border-indigo-400'
            }`}
          />

          {/* 채점 결과 */}
          {status === 'correct' && (
            <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
              <CheckCircle2 className="w-4 h-4" />
              정답입니다! ({sentence.korean})
            </div>
          )}
          {status === 'wrong' && (
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-rose-600 text-xs font-bold bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                <XCircle className="w-4 h-4" />
                정답과 다릅니다. 다시 들어보세요.
              </div>
              <div className="text-xs text-slate-600 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2">
                정답: <span className="font-bold text-slate-900">{sentence.sentence}</span>
                <span className="text-slate-400"> · {sentence.korean}</span>
              </div>
            </div>
          )}

          {/* 이동/채점 버튼 */}
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={handlePrev}
              className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:bg-slate-50 text-xs font-bold transition-colors"
            >
              이전 문장
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCheck}
                disabled={!input.trim()}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold transition-colors"
              >
                채점하기
              </button>
              <button
                onClick={handleNext}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold transition-colors"
              >
                다음 문장
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
