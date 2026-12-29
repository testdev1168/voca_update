// 오픽 실전 모의고사: 문항 수/제한시간 설정 → 랜덤 출제 → 녹음 → 결과 비교
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { opicQuestions } from '../../data/opicData';
import { OpicQuestion } from '../../types';
import { useRecorder } from '../../hooks/useRecorder';
import { Mic, Square, Clock, Trophy, RotateCcw, ChevronDown, ChevronUp, Play, AlertCircle } from 'lucide-react';

const HISTORY_KEY = 'kang_opic_mock_history';

type Phase = 'setup' | 'running' | 'done';
type CountOption = 10 | 15;
type TimeOption = 60 | 90 | 120;

interface AnswerLog {
  qid: string;
  usedSec: number;
  recorded: boolean;
}

interface HistoryItem {
  date: string;
  count: number;
  recorded: number;
}

const shuffle = <T,>(arr: T[]): T[] => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const readHistory = (): HistoryItem[] => {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? (JSON.parse(raw) as HistoryItem[]) : [];
  } catch {
    return [];
  }
};

export const OpicTestPanel: React.FC = () => {
  const [phase, setPhase] = useState<Phase>('setup');
  const [count, setCount] = useState<CountOption>(15);
  const [timeLimit, setTimeLimit] = useState<TimeOption>(90);
  const [level, setLevel] = useState<'all' | 'IM' | 'IH'>('all');

  const [questions, setQuestions] = useState<OpicQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [remaining, setRemaining] = useState(90);
  const [answers, setAnswers] = useState<AnswerLog[]>([]);
  const [openAnswer, setOpenAnswer] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>(() => readHistory());

  const { isRecording, elapsedSec, recordings, startRecording, stopRecording, clearRecordings } = useRecorder();
  const recordingRef = useRef(false);
  const advanceRef = useRef<(logCurrent: boolean) => void>(() => {});
  const historySavedRef = useRef(false);
  const recordedQuestionIdsRef = useRef<Set<string>>(new Set());
  const elapsedByQuestionRef = useRef<Record<string, number>>({});
  recordingRef.current = isRecording;

  const pool = useMemo(
    () => (level === 'all' ? opicQuestions : opicQuestions.filter((q) => q.level === level)),
    [level]
  );

  const current = questions[index];

  const advance = (logCurrent: boolean) => {
    const wasRecording = recordingRef.current;
    if (logCurrent && current) {
      if (wasRecording) elapsedByQuestionRef.current[current.id] = elapsedSec;
      setAnswers((previous) => [...previous, {
        qid: current.id,
        usedSec: elapsedByQuestionRef.current[current.id] ?? 0,
        recorded: recordedQuestionIdsRef.current.has(current.id) || wasRecording,
      }]);
    }
    stopRecording();
    if (index + 1 >= questions.length) {
      setPhase('done');
      return;
    }
    setIndex((value) => value + 1);
    setRemaining(timeLimit);
    setOpenAnswer(false);
  };
  advanceRef.current = advance;

  useEffect(() => {
    if (phase !== 'running') return;
    const timer = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase, index]);

  useEffect(() => {
    if (phase === 'running' && remaining === 0) {
      advanceRef.current(true);
    }
    // advance는 매 렌더 새로 만들어지므로 ref로 호출한다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, phase]);

  useEffect(() => {
    if (phase !== 'done' || historySavedRef.current) return;
    historySavedRef.current = true;
    const item: HistoryItem = {
      date: new Date().toLocaleString('ko-KR'),
      count: questions.length,
      recorded: answers.filter((answer) => answer.recorded).length,
    };
    const next = [item, ...readHistory()].slice(0, 5);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    } catch {}
    setHistory(next);
  }, [phase, answers, questions.length]);

  const startCurrentRecording = async () => {
    const questionId = current?.id;
    if (!questionId) return;
    const started = await startRecording(questionId);
    if (started) recordedQuestionIdsRef.current.add(questionId);
  };

  const stopCurrentRecording = () => {
    if (current && recordingRef.current) {
      elapsedByQuestionRef.current[current.id] = elapsedSec;
    }
    stopRecording();
  };

  const startTest = () => {
    clearRecordings();
    recordedQuestionIdsRef.current.clear();
    elapsedByQuestionRef.current = {};
    historySavedRef.current = false;
    const picked = shuffle(pool).slice(0, Math.min(count, pool.length));
    setQuestions(picked);
    setIndex(0);
    setAnswers([]);
    setRemaining(timeLimit);
    setOpenAnswer(false);
    setPhase('running');
  };

  const finishQuestion = () => advance(true);

  const restart = () => {
    clearRecordings();
    recordedQuestionIdsRef.current.clear();
    elapsedByQuestionRef.current = {};
    historySavedRef.current = false;
    setPhase('setup');
    setQuestions([]);
    setAnswers([]);
    setIndex(0);
  };

  // ===== 설정 화면 =====
  if (phase === 'setup') {
    return (
      <div className="space-y-4">
        <div className="bg-surface rounded-3xl border border-line p-5 sm:p-6 shadow-2xs">
          <div className="flex items-center gap-2 text-xs font-bold text-muted uppercase tracking-wide">
            <Trophy className="w-4 h-4 text-warning" />
            실전 모의고사 설정
          </div>
          <h3 className="text-lg font-black text-ink mt-2">실제 오픽처럼 랜덤 15문항</h3>
          <p className="text-xs text-muted mt-1 leading-relaxed">
            질문 {pool.length}개 중에서 무작위로 뽑아 제한시간 안에 답합니다. 답변은 녹음 버튼으로 저장하고,
            끝나면 문항별로 내 답변과 모범답안을 나란히 비교할 수 있습니다.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mt-5">
            <div>
              <p className="text-xs font-bold text-muted mb-2">문항 수</p>
              <div className="flex gap-2">
                {([10, 15] as CountOption[]).map((c) => (
                  <button
                    key={c}
                    onClick={() => setCount(c)}
                    className={`flex-1 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                      count === c
                        ? 'bg-brand text-canvas border-brand'
                        : 'bg-surface text-muted border-line hover:border-brand-line'
                    }`}
                  >
                    {c}문항
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-muted mb-2">문항당 제한시간</p>
              <div className="flex gap-2">
                {([60, 90, 120] as TimeOption[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTimeLimit(t)}
                    className={`flex-1 px-2 py-2 rounded-xl text-xs font-bold border transition-all ${
                      timeLimit === t
                        ? 'bg-brand text-canvas border-brand'
                        : 'bg-surface text-muted border-line hover:border-brand-line'
                    }`}
                  >
                    {t}초
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-muted mb-2">레벨</p>
              <div className="flex gap-2">
                {(['all', 'IM', 'IH'] as const).map((lv) => (
                  <button
                    key={lv}
                    onClick={() => setLevel(lv)}
                    className={`flex-1 px-2 py-2 rounded-xl text-xs font-bold border transition-all ${
                      level === lv
                        ? 'bg-brand text-canvas border-brand'
                        : 'bg-surface text-muted border-line hover:border-brand-line'
                    }`}
                  >
                    {lv === 'all' ? '전체' : lv}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={startTest}
            className="mt-5 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-brand hover:bg-brand-strong text-canvas text-sm font-black transition-colors"
          >
            <Mic className="w-4 h-4" />
            모의고사 시작 ({Math.min(count, pool.length)}문항 · {timeLimit}초)
          </button>
        </div>

        {history.length > 0 && (
          <div className="bg-surface rounded-3xl border border-line p-5 shadow-2xs">
            <p className="text-xs font-bold text-muted uppercase tracking-wide mb-2">최근 응시 기록</p>
            <ul className="space-y-1.5">
              {history.map((h, i) => (
                <li key={i} className="flex items-center justify-between text-xs text-muted">
                  <span className="font-semibold">{h.date}</span>
                  <span className="text-faint">
                    {h.count}문항 · 녹음 {h.recorded}개
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  // ===== 응시 화면 =====
  if (phase === 'running' && current) {
    const progress = Math.round((index / questions.length) * 100);
    const urgent = remaining <= 10;
    return (
      <div className="space-y-4">
        <div className="bg-surface rounded-3xl border border-line p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-brand">
              질문 {index + 1} / {questions.length}
            </span>
            <span
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black ${
                urgent ? 'bg-danger-soft text-danger animate-pulse' : 'bg-subtle text-muted'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              남은 시간 {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')}
            </span>
          </div>
          <div className="h-1.5 bg-subtle rounded-full mt-3 overflow-hidden">
            <div className="h-full bg-brand transition-all" style={{ width: `${progress}%` }} />
          </div>

          <div className="mt-5 p-4 rounded-2xl bg-brand-soft border border-brand-line">
            <p className="text-[11px] font-bold text-brand uppercase tracking-wide">
              {current.level} · {current.category}
            </p>
            <p className="text-base sm:text-lg font-black text-ink mt-1.5 leading-snug">
              {current.question}
            </p>
            <p className="text-xs text-muted mt-1">{current.korean}</p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {!isRecording ? (
              <button
                onClick={() => void startCurrentRecording()}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-danger hover:bg-danger-strong text-canvas text-xs font-bold transition-colors"
              >
                <Mic className="w-4 h-4" />
                녹음 시작
              </button>
            ) : (
              <button
                type="button"
                onClick={stopCurrentRecording}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-danger-soft text-danger text-xs font-black border border-danger-line"
                title="녹음 중지"
              >
                <span className="w-2 h-2 rounded-full bg-danger animate-pulse" />
                녹음 중 {elapsedSec}초 · 중지
              </button>
            )}
            <button
              onClick={finishQuestion}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ink hover:bg-brand-strong text-canvas text-xs font-bold transition-colors"
            >
              <Square className="w-3.5 h-3.5" />
              답변 완료 · 다음 질문
            </button>
            <button
              onClick={() => setOpenAnswer((v) => !v)}
              className="ml-auto flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold text-muted hover:text-ink"
            >
              {openAnswer ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              모범답안 미리보기
            </button>
          </div>

          {openAnswer && (
            <div className="mt-3 p-4 rounded-2xl bg-subtle border border-line space-y-2">
              {current.keyPhrases.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {current.keyPhrases.map((k) => (
                    <span key={k} className="px-2 py-0.5 rounded-full bg-surface border border-line text-[10px] font-bold text-muted">
                      {k}
                    </span>
                  ))}
                </div>
              )}
              {current.sampleAnswers.map((s) => (
                <div key={s.level}>
                  <p className="text-[10px] font-black text-brand uppercase">{s.level}</p>
                  <p className="text-xs text-muted leading-relaxed">{s.text}</p>
                  <p className="text-[11px] text-faint">{s.korean}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ===== 결과 화면 =====
  const recordedCount = answers.filter((answer) => answer.recorded).length;
  const avgSec = answers.length
    ? Math.round(answers.reduce((sum, a) => sum + a.usedSec, 0) / answers.length)
    : 0;

  return (
    <div className="space-y-4">
      <div className="bg-success-soft border border-success-line rounded-3xl p-5 sm:p-6 text-success">
        <div className="flex items-center gap-2 text-success font-bold text-xs uppercase tracking-wide">
          <Trophy className="w-4 h-4" />
          응시 완료
        </div>
        <h3 className="text-lg font-black mt-2">
          {questions.length}문항 완료 · 녹음 {recordedCount}개 · 평균 {avgSec}초
        </h3>
        <p className="text-xs text-success mt-1">
          아래에서 문항별 내 녹음과 모범답안을 비교하며 복기해 보세요.
        </p>
        <button
          onClick={restart}
          className="mt-4 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-success hover:bg-success-strong text-canvas text-xs font-bold transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          다시 도전하기
        </button>
      </div>

      {recordedCount < answers.length && (
        <p className="flex items-start gap-1.5 text-xs text-warning bg-warning-soft border border-warning-line rounded-xl px-3 py-2">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          녹음하지 않고 넘긴 문항이 {answers.length - recordedCount}개 있습니다. 마이크 권한을 허용하면 모든 답변이 저장됩니다.
        </p>
      )}

      <div className="space-y-3">
        {answers.map((log, i) => {
          const q = questions.find((x) => x.id === log.qid);
          const rec = recordings.find((recording) => recording.questionId === log.qid);
          if (!q) return null;
          return (
            <div key={log.qid} className="bg-surface rounded-2xl border border-line p-4 shadow-2xs">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[10px] font-black text-brand">
                    Q{i + 1} · {q.level} · {log.usedSec}초 답변
                  </p>
                  <p className="text-sm font-bold text-ink mt-0.5">{q.question}</p>
                </div>
                {rec && (
                  <audio controls src={rec.blobUrl} className="h-8 max-w-[170px]" preload="none">
                    <track kind="captions" />
                  </audio>
                )}
              </div>
              <div className="mt-2.5 space-y-1.5">
                {q.sampleAnswers.map((s) => (
                  <div key={s.level} className="rounded-xl bg-subtle px-3 py-2">
                    <p className="text-[10px] font-black text-faint uppercase">{s.level} 모범답안</p>
                    <p className="text-xs text-muted leading-relaxed">{s.text}</p>
                  </div>
                ))}
                <p className="text-[11px] text-muted">
                  <span className="font-bold text-muted">팁:</span> {q.tip}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={restart}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-ink hover:bg-brand-strong text-canvas text-sm font-black transition-colors"
      >
        <Play className="w-4 h-4" />
        새 모의고사 시작
      </button>
    </div>
  );
};
