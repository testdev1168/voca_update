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
          <div className="flex items-center justify-between text-xs font-bold text-muted">
            <span>문장 {currentIndex + 1} / {sentences.length}</span>
            <span className="text-brand">채점 {checkedCount}회</span>
          </div>

          {/* 듣기 버튼 */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onSpeak(sentence.sentence)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all shadow-sm ${
                isPlaying && playingText === sentence.sentence
                  ? 'bg-danger text-canvas animate-pulse'
                  : 'bg-brand hover:bg-brand-strong text-canvas'
              }`}
            >
              <Volume2 className="w-4 h-4" />
              {isPlaying && playingText === sentence.sentence ? '재생 중...' : '문장 듣기'}
            </button>
            <button
              onClick={() => onSpeak(sentence.sentence)}
              className="px-3 py-2.5 rounded-2xl bg-subtle hover:bg-line text-muted text-xs font-bold transition-colors"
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
            className={`w-full p-3.5 rounded-2xl border text-sm font-medium text-ink placeholder:text-faint focus:outline-none focus:ring-2 transition-all resize-none ${
              status === 'correct'
                ? 'border-success-line bg-success-soft focus:ring-emerald-300'
                : status === 'wrong'
                  ? 'border-danger-line bg-danger-soft focus:ring-rose-300'
                  : 'border-line bg-subtle focus:ring-brand focus:border-brand-line'
            }`}
          />

          {/* 채점 결과 */}
          {status === 'correct' && (
            <div className="flex items-center gap-2 text-success text-xs font-bold bg-success-soft border border-success-line rounded-xl px-3 py-2">
              <CheckCircle2 className="w-4 h-4" />
              정답입니다! ({sentence.korean})
            </div>
          )}
          {status === 'wrong' && (
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-danger text-xs font-bold bg-danger-soft border border-danger-line rounded-xl px-3 py-2">
                <XCircle className="w-4 h-4" />
                정답과 다릅니다. 다시 들어보세요.
              </div>
              <div className="text-xs text-muted bg-subtle border border-line rounded-xl px-3 py-2">
                정답: <span className="font-bold text-ink">{sentence.sentence}</span>
                <span className="text-faint"> · {sentence.korean}</span>
              </div>
            </div>
          )}

          {/* 이동/채점 버튼 */}
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={handlePrev}
              className="px-3 py-2 rounded-xl bg-surface border border-line text-muted hover:bg-subtle text-xs font-bold transition-colors"
            >
              이전 문장
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCheck}
                disabled={!input.trim()}
                className="px-4 py-2 rounded-xl bg-brand hover:bg-brand-strong disabled:opacity-40 disabled:cursor-not-allowed text-canvas text-xs font-bold transition-colors"
              >
                채점하기
              </button>
              <button
                onClick={handleNext}
                className="px-4 py-2 rounded-xl bg-ink hover:bg-brand-strong text-canvas text-xs font-bold transition-colors"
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
