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
    <div className={`rounded-3xl border bg-white shadow-2xs overflow-hidden transition-colors ${isExpanded ? 'border-indigo-300' : 'border-slate-200/80'}`}>
      {/* 카드 헤더 (클릭 시 펼침) */}
      <button onClick={onToggleExpand} className="w-full text-left p-4 sm:p-5 hover:bg-slate-50/60 transition-colors">
        <div className="flex items-start gap-3">
          <span className={`flex-shrink-0 mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-black ${question.level === 'IH' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
            {question.level}
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">{question.question}</p>
            <p className="text-xs text-slate-500 mt-0.5">{question.korean}</p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{question.category}</span>
            {memorized && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
          </div>
        </div>
      </button>

      {isExpanded && (
        <div className="px-4 sm:px-5 pb-5 space-y-4 border-t border-slate-100">
          {/* 핵심 표현 */}
          <div>
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1.5">핵심 표현 (외워두기)</p>
            <div className="flex flex-wrap gap-1.5">
              {question.keyPhrases.map((p) => (
                <button
                  key={p}
                  onClick={() => onSpeak(p)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-700 text-[11px] font-bold hover:bg-indigo-100 transition-colors"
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
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">모범답안 (클릭 시 질문/답안 듣기)</p>
            {question.sampleAnswers.map((ans) => (
              <div
                key={ans.level}
                className={`rounded-2xl border p-3.5 ${ans.level === 'advanced' ? 'bg-purple-50/60 border-purple-200' : 'bg-slate-50 border-slate-200'}`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${ans.level === 'advanced' ? 'bg-purple-200 text-purple-800' : 'bg-blue-200 text-blue-800'}`}>
                    {ans.level === 'advanced' ? 'IH 심화 답변' : 'IM 기본 답변'}
                  </span>
                  <button
                    onClick={() => onSpeak(ans.text)}
                    className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold transition-colors ${isPlaying && playingText === ans.text ? 'bg-rose-500 text-white' : 'bg-white border border-slate-200 text-slate-500 hover:text-indigo-600'}`}
                  >
                    <Volume2 className="w-3 h-3" />
                    답안 듣기
                  </button>
                </div>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">{ans.text}</p>
                <p className="text-[11px] text-slate-500 mt-1.5">{ans.korean}</p>
              </div>
            ))}
          </div>

          {/* 팁 */}
          <div className="flex items-start gap-2 rounded-2xl bg-amber-50 border border-amber-200 p-3">
            <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800 leading-relaxed">{question.tip}</p>
          </div>

          {/* 녹음 */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">내 답변 녹음 (마이크)</p>
              <button
                onClick={isRecording ? onStopRecording : onStartRecording}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  isRecording
                    ? 'bg-rose-600 text-white animate-pulse'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
              >
                {isRecording ? <Square className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                {isRecording ? `녹음 중지 (${formatTime(elapsedSec)})` : '녹음 시작'}
              </button>
            </div>
            {recordings.length > 0 && (
              <div className="mt-3 space-y-1.5">
                {recordings.slice(0, 5).map((rec) => (
                  <div key={rec.id} className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2">
                    <audio src={rec.blobUrl} controls className="flex-1 h-8" />
                    <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">{formatTime(rec.durationSec)}</span>
                    <button
                      onClick={() => onDeleteRecording(rec.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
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
                ? 'bg-emerald-100 text-emerald-700 border border-emerald-300'
                : 'bg-white border border-slate-200 text-slate-500 hover:border-emerald-300 hover:text-emerald-600'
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
