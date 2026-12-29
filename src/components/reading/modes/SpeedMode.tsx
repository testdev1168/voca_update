// 속독 훈련 모드: 타이머를 걸고 지문을 제한 시간 내에 읽는 훈련
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ModeProps } from './types';
import { Timer, Play, Square, RotateCcw, Trophy } from 'lucide-react';

const RECORD_KEY = 'kang_reading_speed_records';

export const SpeedMode: React.FC<ModeProps> = ({ passage }) => {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0); // ms
  const [finished, setFinished] = useState(false);
  const [records, setRecords] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(RECORD_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startRef = useRef<number>(0);

  const wordCount = useMemo(() => passage.passage.split(/\s+/).length, [passage.passage]);
  // 목표 시간: 분당 200단어 기준 (200wpm)
  const targetSec = Math.ceil((wordCount / 200) * 60);
  const bestRecord = records[passage.id];

  const start = () => {
    setRunning(true);
    setFinished(false);
    setElapsed(0);
    startRef.current = Date.now();
    timerRef.current = setInterval(() => {
      setElapsed(Date.now() - startRef.current);
    }, 100);
  };

  const stop = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setRunning(false);
    setFinished(true);
    const finalElapsed = Date.now() - startRef.current;
    setElapsed(finalElapsed);
    // 기록 저장 (더 빠를 때만)
    if (!bestRecord || finalElapsed < bestRecord) {
      const updated = { ...records, [passage.id]: finalElapsed };
      setRecords(updated);
      try { localStorage.setItem(RECORD_KEY, JSON.stringify(updated)); } catch {}
    }
  };

  const reset = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setRunning(false);
    setFinished(false);
    setElapsed(0);
  };

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  const sec = (elapsed / 1000);
  const fmt = (ms: number) => {
    const s = ms / 1000;
    return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}.${String(Math.floor((s % 1) * 10))}`;
  };
  const wpm = sec > 0 ? Math.round(wordCount / (sec / 60)) : 0;
  const isUnderTarget = finished && sec <= targetSec;

  return (
    <div className="space-y-4">
      <div className="bg-danger-soft border border-danger-line rounded-2xl p-4">
        <div className="flex items-center gap-2 text-danger text-xs font-black uppercase tracking-wide">
          <Timer className="w-4 h-4" />
          속독 훈련 모드
        </div>
        <p className="text-xs text-danger mt-1">
          {wordCount}단어 · 목표 시간 <span className="font-black">{Math.floor(targetSec / 60)}분 {targetSec % 60}초</span> (200wpm 기준)
          {bestRecord && <span> · 내 최고 기록 <span className="font-black">{fmt(bestRecord)}</span></span>}
        </p>
      </div>

      {/* 타이머 컨트롤 */}
      <div className="bg-surface rounded-3xl border border-line p-5 shadow-2xs flex flex-wrap items-center gap-3">
        <div className={`text-4xl font-black tabular-nums tracking-tight ${running ? 'text-danger animate-pulse' : 'text-ink'}`}>
          {fmt(elapsed)}
        </div>
        <div className="text-xs font-bold text-faint">
          {wordCount}단어 · {wpm} wpm
        </div>
        <div className="flex gap-2 ml-auto">
          {!running && !finished && (
            <button onClick={start} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-danger hover:bg-danger-strong text-canvas text-sm font-bold transition-colors">
              <Play className="w-4 h-4" /> 시작
            </button>
          )}
          {running && (
            <button onClick={stop} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-success hover:bg-success-strong text-canvas text-sm font-bold transition-colors">
              <Square className="w-4 h-4" /> 다 읽음!
            </button>
          )}
          {(finished || running) && (
            <button onClick={reset} className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-subtle hover:bg-line text-muted text-sm font-bold transition-colors">
              <RotateCcw className="w-4 h-4" /> 다시
            </button>
          )}
        </div>
      </div>

      {/* 결과 */}
      {finished && (
        <div className={`rounded-2xl p-4 border text-sm font-bold ${isUnderTarget ? 'bg-success-soft border-success-line text-success' : 'bg-warning-soft border-warning-line text-warning'}`}>
          {isUnderTarget ? (
            <span className="flex items-center gap-2"><Trophy className="w-5 h-5" /> 목표 시간 내 완독! ({fmt(elapsed)} / 목표 {Math.floor(targetSec / 60)}:{String(targetSec % 60).padStart(2, '0')})</span>
          ) : (
            <span>목표보다 느립니다. ({fmt(elapsed)} / 목표 {Math.floor(targetSec / 60)}:{String(targetSec % 60).padStart(2, '0')}) — 다시 도전해보세요!</span>
          )}
          <span className="block text-xs font-medium mt-1 opacity-80">{wordCount}단어 · {wpm} wpm · 내 최고: {bestRecord ? fmt(bestRecord) : '-'}</span>
        </div>
      )}

      {/* 지문 (읽기용) */}
      <div className="bg-surface rounded-3xl border border-line p-5 sm:p-6 shadow-2xs">
        <h3 className="text-base font-black text-ink mb-3">{passage.title}</h3>
        <p className={`text-sm sm:text-[15px] leading-relaxed text-ink font-medium ${running ? '' : 'select-none'}`}>
          {passage.passage}
        </p>
      </div>
    </div>
  );
};
