import React from 'react';
import { Check, CheckCircle2, ChevronRight, Headphones, Pause, Play, Volume2 } from 'lucide-react';
import { ExampleSentence } from '../../types';

interface SentenceListProps {
  sentences: ExampleSentence[];
  completedIds: string[];
  activeSentenceId: string | null;
  onSelectSentence: (sentenceId: string) => void;
  onToggleAutoPlay: () => void;
  isAutoPlaying: boolean;
  autoPlayIndex: number;
  isPlaying: boolean;
  playingText?: string | null;
}

export const SentenceList: React.FC<SentenceListProps> = ({
  sentences,
  completedIds,
  activeSentenceId,
  onSelectSentence,
  onToggleAutoPlay,
  isAutoPlaying,
  autoPlayIndex,
  isPlaying,
  playingText = null,
}) => {
  const completedCount = sentences.filter((sentence) => completedIds.includes(sentence.id)).length;
  const percent = sentences.length > 0 ? Math.round((completedCount / sentences.length) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="surface-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-extrabold tabular-nums text-ink">완료 {completedCount} / {sentences.length}</span>
              <span className="text-xs font-bold tabular-nums text-faint">{percent}%</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-subtle">
              <div className="h-full rounded-full bg-brand transition-all duration-500" style={{ width: `${percent}%` }} />
            </div>
          </div>
          <button
            type="button"
            onClick={onToggleAutoPlay}
            className={`secondary-button shrink-0 !px-3.5 !py-2.5 text-xs ${isAutoPlaying ? '!border-danger-line !bg-danger-soft !text-danger' : ''}`}
            title="유닛의 모든 예문을 연속 재생합니다"
          >
            {isAutoPlaying ? <Pause className="h-4 w-4" /> : <Headphones className="h-4 w-4 text-brand" />}
            {isAutoPlaying ? `정지 ${autoPlayIndex + 1}/${sentences.length}` : '전체 쉐도잉'}
          </button>
        </div>
      </div>

      <div className="surface-card overflow-hidden rounded-2xl">
        {sentences.map((sentence, index) => {
          const completed = completedIds.includes(sentence.id);
          const active = activeSentenceId === sentence.id;
          const speaking = isPlaying && playingText === sentence.sentence;
          const autoPlaying = isAutoPlaying && autoPlayIndex === index;
          return (
            <button
              id={`sentence-row-${sentence.id}`}
              key={sentence.id}
              type="button"
              onClick={() => onSelectSentence(sentence.id)}
              className={`flex w-full items-center gap-3 border-b border-line p-4 text-left transition-colors last:border-b-0 sm:px-5 ${completed ? 'bg-success-soft' : active ? 'bg-brand-soft' : 'bg-surface hover:bg-subtle'}`}
              aria-label={`문장 ${index + 1} ${sentence.sentence} 상세 학습${completed ? ', 완료됨' : ''}`}
            >
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ${completed ? 'bg-success text-canvas' : active ? 'bg-brand text-canvas' : 'bg-subtle text-muted'}`}>
                {completed ? <Check className="h-4 w-4" /> : String(index + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block break-words text-[15px] font-extrabold leading-6 text-ink">{sentence.sentence}</span>
                <span className="mt-0.5 block break-words text-xs leading-5 text-muted">{sentence.korean}</span>
              </span>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center ${completed ? 'text-success' : active ? 'text-brand' : 'text-faint'}`}>
                {speaking || autoPlaying ? <Volume2 className="h-4 w-4 animate-pulse" /> : completed ? <CheckCircle2 className="h-5 w-5" /> : active ? <Play className="h-4 w-4 fill-current" /> : <ChevronRight className="h-4 w-4" />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
