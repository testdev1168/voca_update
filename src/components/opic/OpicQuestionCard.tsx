// 오픽 질문 카드:질문 + 모범답안(기본/심화) + 핵심표현 + 녹음 + 외운 체크
import React, { useState } from 'react';
import { OpicQuestion } from '../../types';
import { Recording } from '../../hooks/useRecorder';
import { Mic, Square, Trash2, Volume2, CheckCircle2, Lightbulb, BadgeCheck } from 'lucide-react';

interface OpicQuestionCardProps {
  question: OpicQuestion;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onSpeak: (text: string) => void;
  isPlaying: boolean;
  playingText?: string | null;
  isRecording: boolean;
  elapsedSec: number;
  recordings: Recording[];
  onStartRecording: () => void;
  onStopRecording: () => void;
  onDeleteRecording: (id: string) => void;
}

const MEMORIZED_KEY = 'kang_opic_memorized';

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const OpicQuestionCard: React.FC<OpicQuestionCardProps> = ({
  question,
  isExpanded,
  onToggleExpand,
  onSpeak,
  isPlaying,
  playingText = null,
  isRecording,
  elapsedSec,
  recordings,
  onStartRecording,
  onStopRecording,
  onDeleteRecording,
}) => {
  const [memorized, setMemorized] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(MEMORIZED_KEY);
      const arr: string[] = saved ? JSON.parse(saved) : [];
      return arr.includes(question.id);
    } catch {
      return false;
    }
  });

  const toggleMemorized = () => {
    setMemorized((prev) => {
      const next = !prev;
      try {
        const saved = localStorage.getItem(MEMORIZED_KEY);
        const arr: string[] = saved ? JSON.parse(saved) : [];
        const updated = next ? [...arr, question.id] : arr.filter((id) => id !== question.id);
        localStorage.setItem(MEMORIZED_KEY, JSON.stringify(updated));
      } catch { /* ignore */ }
      return next;
    });
  };

  return (
    <div className={`rounded-3xl border bg-surface shadow-2xs overflow-hidden transition-colors ${isExpanded ? 'border-brand-line' : 'border-line'}`}>
      {/* 카드 헤더 (클릭 시 펼침) */}
      <button onClick={onToggleExpand} className="w-full text-left p-4 sm:p-5 hover:bg-subtle transition-colors">
        <div className="flex items-start gap-3">
          <span className={`flex-shrink-0 mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-black ${question.level === 'IH' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
            {question.level}
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-sm sm:text-base font-bold text-ink leading-snug">{question.question}</p>
            <p className="text-xs text-muted mt-0.5">{question.korean}</p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[10px] font-bold text-faint bg-subtle px-2 py-0.5 rounded-full">{question.category}</span>
            {memorized && <CheckCircle2 className="w-4 h-4 text-success" />}
          </div>
        </div>
      </button>

      {isExpanded && (
        <div className="px-4 sm:px-5 pb-5 space-y-4 border-t border-line">
          {/* 핵심 표현 */}
          <div>
            <p className="text-[11px] font-bold text-muted uppercase tracking-wide mb-1.5">핵심 표현 (외워두기)</p>
            <div className="flex flex-wrap gap-1.5">
              {question.keyPhrases.map((p) => (
                <button
                  key={p}
                  onClick={() => onSpeak(p)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-soft border border-brand-line text-brand text-[11px] font-bold hover:bg-brand-soft transition-colors"
                  title="클릭하면 발음 재생"
                >
                  <Volume2 className="w-3 h-3" />
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* 모범답안 */}
          <div className="space-y-2.5">
            <p className="text-[11px] font-bold text-muted uppercase tracking-wide">모범답안 (클릭 시 질문/답안 듣기)</p>
            {question.sampleAnswers.map((ans) => (
              <div
                key={ans.level}
                className={`rounded-2xl border p-3.5 ${ans.level === 'advanced' ? 'bg-purple-50/60 border-purple-200' : 'bg-subtle border-line'}`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${ans.level === 'advanced' ? 'bg-purple-200 text-purple-800' : 'bg-blue-200 text-blue-800'}`}>
                    {ans.level === 'advanced' ? 'IH 심화 답변' : 'IM 기본 답변'}
                  </span>
                  <button
                    onClick={() => onSpeak(ans.text)}
                    className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold transition-colors ${isPlaying && playingText === ans.text ? 'bg-danger text-canvas' : 'bg-surface border border-line text-muted hover:text-brand'}`}
                  >
                    <Volume2 className="w-3 h-3" />
                    답안 듣기
                  </button>
                </div>
                <p className="text-xs sm:text-sm text-ink leading-relaxed font-medium">{ans.text}</p>
                <p className="text-[11px] text-muted mt-1.5">{ans.korean}</p>
              </div>
            ))}
          </div>

          {/* 팁 */}
          <div className="flex items-start gap-2 rounded-2xl bg-warning-soft border border-warning-line p-3">
            <Lightbulb className="w-4 h-4 text-warning shrink-0 mt-0.5" />
            <p className="text-xs text-warning leading-relaxed">{question.tip}</p>
          </div>

          {/* 녹음 */}
          <div className="rounded-2xl bg-subtle border border-line p-3.5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <p className="text-[11px] font-bold text-muted uppercase tracking-wide">내 답변 녹음 (마이크)</p>
              <button
                onClick={isRecording ? onStopRecording : onStartRecording}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  isRecording
                    ? 'bg-danger text-canvas animate-pulse'
                    : 'bg-brand hover:bg-brand-strong text-canvas'
                }`}
              >
                {isRecording ? <Square className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                {isRecording ? `녹음 중지 (${formatTime(elapsedSec)})` : '녹음 시작'}
              </button>
            </div>
            {recordings.length > 0 && (
              <div className="mt-3 space-y-1.5">
                {recordings.slice(0, 5).map((rec) => (
                  <div key={rec.id} className="flex items-center gap-2 bg-surface border border-line rounded-xl px-3 py-2">
                    <audio src={rec.blobUrl} controls className="flex-1 h-8" />
                    <span className="text-[10px] font-bold text-faint whitespace-nowrap">{formatTime(rec.durationSec)}</span>
                    <button
                      onClick={() => onDeleteRecording(rec.id)}
                      className="p-1.5 rounded-lg text-faint hover:text-danger hover:bg-danger-soft transition-colors"
                      title="삭제"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 외운 체크 */}
          <button
            onClick={toggleMemorized}
            className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              memorized
                ? 'bg-success-soft text-success border border-success-line'
                : 'bg-surface border border-line text-muted hover:border-success-line hover:text-success'
            }`}
          >
            {memorized ? <CheckCircle2 className="w-4 h-4" /> : <BadgeCheck className="w-4 h-4" />}
            {memorized ? '외운 질문으로 표시됨 (클릭 시 해제)' : '이 질문 답변 외웠음 표시'}
          </button>
        </div>
      )}
    </div>
  );
};
