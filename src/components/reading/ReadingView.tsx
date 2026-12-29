// 독해 뷰: 짧은 영어 지문 읽기 + 3문항질문 풀이 + 완료 체크
import React, { useState, useMemo, useEffect } from 'react';
import { readingPassages } from '../../data/readingData';
import { ReadingPassage } from '../../types';
import { BookOpenText, Eye, CheckCircle2, XCircle, Languages, ArrowRight, List, LayoutGrid, ChevronLeft, ChevronRight, ScanSearch, BookMarked, Timer, Shuffle, PenLine, FileText } from 'lucide-react';
import { StepProgressBar, StepInfo, findNextUndone } from '../common/StepProgressBar';
import { WordTooltip } from '../common/WordTooltip';
import { countAnsweredQuestions } from '../../utils/reading';
import { ParseMode } from './modes/ParseMode';
import { VocabMode } from './modes/VocabMode';
import { SpeedMode } from './modes/SpeedMode';
import { ClozeMode } from './modes/ClozeMode';
import { SummaryMode } from './modes/SummaryMode';

type StudyMode = 'read' | 'parse' | 'vocab' | 'speed' | 'cloze' | 'summary';

interface ReadingViewProps {
  onSpeak: (text: string) => void;
  isPlaying: boolean;
  playingText?: string | null;
  onAddToSRS?: (word: string, meaning: string) => boolean;
}

type LevelFilter = 'all' | 'easy' | 'medium' | 'hard';

const DONE_KEY = 'kang_reading_done';

// 하단바 프리셋 진입 시 localStorage에 저장된 필터 값을 읽어오는 헬퍼
const loadSaved = <T,>(key: string, fallback: T): T => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
};

export const ReadingView: React.FC<ReadingViewProps> = ({ onSpeak, isPlaying, playingText = null, onAddToSRS }) => {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>(() => loadSaved('reading_level', 'all'));
  useEffect(() => { try { localStorage.setItem('reading_level', JSON.stringify(levelFilter)); } catch {} }, [levelFilter]);
  const [selectedId, setSelectedId] = useState<string>(() => loadSaved('reading_selected_id', readingPassages[0].id));
  useEffect(() => { try { localStorage.setItem('reading_selected_id', JSON.stringify(selectedId)); } catch {} }, [selectedId]);
  const [showKorean, setShowKorean] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number | null>>(() => loadSaved('reading_answers', {}));
  const [submitted, setSubmitted] = useState<boolean>(() => loadSaved('reading_submitted', false));
  useEffect(() => { try { localStorage.setItem('reading_answers', JSON.stringify(answers)); } catch {} }, [answers]);
  useEffect(() => { try { localStorage.setItem('reading_submitted', JSON.stringify(submitted)); } catch {} }, [submitted]);

  // 퀴즈 모드: 한 번에 한 편씩 문제 푸는 형식 (기본 ON)
  const [quizMode, setQuizMode] = useState<boolean>(() => loadSaved('reading_quiz_mode', true));
  useEffect(() => { try { localStorage.setItem('reading_quiz_mode', JSON.stringify(quizMode)); } catch {} }, [quizMode]);

  // 학습 모드: 정독/구문분석/어휘/속독/빈칸/요약
  const [studyMode, setStudyMode] = useState<StudyMode>(() => loadSaved('reading_study_mode', 'read'));
  useEffect(() => { try { localStorage.setItem('reading_study_mode', JSON.stringify(studyMode)); } catch {} }, [studyMode]);

  // Day 분할: 하루 20편씩
  const DAY_SIZE = 20;
  const [selectedDay, setSelectedDay] = useState<number>(() => loadSaved('reading_day', 1));
  useEffect(() => { try { localStorage.setItem('reading_day', JSON.stringify(selectedDay)); } catch {} }, [selectedDay]);

  const passages = useMemo(
    () => (levelFilter === 'all' ? readingPassages : readingPassages.filter((p) => p.level === levelFilter)),
    [levelFilter]
  );

  // Day 필터링 (0이면 전체)
  const totalDays = Math.ceil(passages.length / DAY_SIZE) || 1;
  const dayFiltered = useMemo(() => {
    if (selectedDay === 0) return passages;
    const start = (selectedDay - 1) * DAY_SIZE;
    return passages.slice(start, start + DAY_SIZE);
  }, [passages, selectedDay]);

  const passage: ReadingPassage = passages.find((p) => p.id === selectedId) ?? dayFiltered[0] ?? readingPassages[0];

  const [doneIds, setDoneIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(DONE_KEY);
      return new Set<string>(saved ? JSON.parse(saved) : []);
    } catch {
      return new Set<string>();
    }
  });

  const selectPassage = (id: string) => {
    setSelectedId(id);
    // 답안은 문항 id 기준이라 유지, 제출/한글보기만 초기화
    setSubmitted(false);
    setShowKorean(false);
  };

  const allCorrect = passage.questions.every((q) => answers[q.id] === q.answerIndex);

  const submit = () => {
    setSubmitted(true);
    if (allCorrect) {
      const updated = new Set(doneIds).add(passage.id);
      setDoneIds(updated);
      try {
        localStorage.setItem(DONE_KEY, JSON.stringify([...updated]));
      } catch { /* ignore */ }
    }
  };

  const answeredCount = countAnsweredQuestions(passage.questions, answers);

  // 현재 Day 내 지문 순서
  const currentDayIndex = dayFiltered.findIndex((p) => p.id === passage.id);
  const prevPassage = currentDayIndex > 0 ? dayFiltered[currentDayIndex - 1] : null;
  const nextPassage = currentDayIndex >= 0 && currentDayIndex < dayFiltered.length - 1 ? dayFiltered[currentDayIndex + 1] : null;
  // 다음 미완료 지문 (Day 범위 내, 없으면 전체에서)
  const nextUndoneInDay = findNextUndone(dayFiltered, doneIds);
  const nextUndoneAll = nextUndoneInDay ?? findNextUndone(passages, doneIds);

  const goNext = () => {
    if (nextUndoneAll && nextUndoneAll.id !== passage.id) {
      selectPassage(nextUndoneAll.id);
    } else if (nextPassage) {
      selectPassage(nextPassage.id);
    }
  };

  // 스텝업: 레벨별 3단계構成
  const stepLevels: Array<{ id: LevelFilter; label: string; title: string }> = [
    { id: 'easy', label: 'Step 1', title: '쉬운 지문' },
    { id: 'medium', label: 'Step 2', title: '보통 지문' },
    { id: 'hard', label: 'Step 3', title: '어려운 지문' },
  ];
  const stepInfos: StepInfo[] = stepLevels.map((sl, idx) => {
    const items = readingPassages.filter((p) => p.level === sl.id);
    const done = items.filter((p) => doneIds.has(p.id)).length;
    const prevStep = idx > 0 ? stepLevels[idx - 1] : null;
    const prevItems = prevStep ? readingPassages.filter((p) => p.level === prevStep.id) : [];
    const prevDone = prevStep ? prevItems.filter((p) => doneIds.has(p.id)).length : 0;
    const prevPercent = prevItems.length > 0 ? prevDone / prevItems.length : 1;
    const unlocked = idx === 0 || prevPercent >= 0.8;
    return {
      id: sl.id,
      label: sl.label,
      title: sl.title,
      total: items.length,
      done,
      unlocked,
      isCurrent: levelFilter === sl.id || (levelFilter === 'all' && idx === 0),
    };
  });
  const handleSelectStep = (stepId: string) => {
    setLevelFilter(stepId as LevelFilter);
    const items = readingPassages.filter((p) => p.level === stepId);
    const next = findNextUndone(items, doneIds) ?? items[0];
    if (next) selectPassage(next.id);
  };

  // 자유 학습 모드: ON이면 80% 잠금 없이 모든 단계解放
  const [freeMode, setFreeMode] = useState<boolean>(() => loadSaved('reading_free_mode', false));
  useEffect(() => { try { localStorage.setItem('reading_free_mode', JSON.stringify(freeMode)); } catch {} }, [freeMode]);
  // 다음 미완료 지문 바로가기
  const nextUndone = findNextUndone(
    levelFilter === 'all' ? readingPassages : readingPassages.filter((p) => p.level === levelFilter),
    doneIds
  );

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="bg-emerald-500/10 border border-emerald-200/80 rounded-3xl p-4 text-emerald-900">
        <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-wide">
          <BookOpenText className="w-4 h-4" />
          <span>Reading Comprehension</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black mt-2">영어 독해 훈련</h2>
        <p className="text-xs sm:text-sm text-emerald-800/80 mt-1">
          지문 {readingPassages.length}편 · 하루 {DAY_SIZE}편씩 퀴즈 모드로 푸는 것을 추천합니다. 완료 {doneIds.size}편 ({Math.round((doneIds.size / readingPassages.length) * 100)}%)
        </p>
        {/* 모드 토글 + Day 선택 */}
        <div className="flex flex-wrap items-center gap-2 mt-3">
          <button
            onClick={() => setQuizMode((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              quizMode ? 'bg-emerald-600 text-white' : 'bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-50'
            }`}
          >
            {quizMode ? <LayoutGrid className="w-3.5 h-3.5" /> : <List className="w-3.5 h-3.5" />}
            {quizMode ? '퀴즈 모드' : '목록 보기'}
          </button>
          <span className="text-[11px] text-emerald-700/70 font-bold">Day:</span>
          <select
            value={selectedDay}
            onChange={(e) => setSelectedDay(Number(e.target.value))}
            className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white border border-emerald-200 text-emerald-700"
          >
            <option value={0}>전체 ({passages.length}편)</option>
            {Array.from({ length: totalDays }, (_, i) => i + 1).map((d) => (
              <option key={d} value={d}>Day {d} ({Math.min(DAY_SIZE, passages.length - (d - 1) * DAY_SIZE)}편)</option>
            ))}
          </select>
          <span className="text-[11px] font-bold text-emerald-600">
            현재: Day {selectedDay === 0 ? '전체' : selectedDay} · {currentDayIndex + 1}/{dayFiltered.length}
          </span>
        </div>
      </div>

      {/* 스텝업 진행률 */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">
            단계별 진행 (완료 80% 시 다음 단계解放)
          </div>
          {nextUndone && (
            <button
              onClick={() => selectPassage(nextUndone.id)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold hover:bg-emerald-700 transition-colors"
            >
              다음 미완료 지문 <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
        <StepProgressBar
          steps={stepInfos}
          onSelectStep={handleSelectStep}
          accentColor="emerald"
          freeMode={freeMode}
          onToggleFreeMode={() => setFreeMode((v) => !v)}
        />
      </div>

      {/* 학습 모드 탭 */}
      <div className="flex items-center gap-1 bg-slate-100/90 p-1 rounded-2xl text-xs font-bold overflow-x-auto">
        {([
          { id: 'read', label: '정독·문제', icon: FileText },
          { id: 'parse', label: '구문분석', icon: ScanSearch },
          { id: 'vocab', label: '핵심어휘', icon: BookMarked },
          { id: 'speed', label: '속독훈련', icon: Timer },
          { id: 'cloze', label: '빈칸추론', icon: Shuffle },
          { id: 'summary', label: '한문장요약', icon: PenLine },
        ] as const).map((m) => {
          const Icon = m.icon;
          return (
            <button
              key={m.id}
              onClick={() => setStudyMode(m.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl whitespace-nowrap transition-all ${
                studyMode === m.id ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {m.label}
            </button>
          );
        })}
      </div>

      {/* 지문 선택 (목록 보기 모드일 때만 표시) */}
      {!quizMode && (
      <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {(['all', 'easy', 'medium', 'hard'] as const).map((lv) => (
            <button
              key={lv}
              onClick={() => setLevelFilter(lv)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${levelFilter === lv ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              {lv === 'all' ? '전체' : lv === 'easy' ? '쉬움' : lv === 'medium' ? '보통' : '어려움'}
            </button>
          ))}
          <span className="text-[11px] font-bold text-emerald-600 ml-auto">
            완료 {doneIds.size}/{readingPassages.length}편
          </span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-96 overflow-y-auto">
          {dayFiltered.map((p) => (
            <button
              key={p.id}
              onClick={() => selectPassage(p.id)}
              className={`text-left p-3 rounded-2xl border transition-all ${
                passage.id === p.id
                  ? 'bg-emerald-50 border-emerald-300 shadow-sm'
                  : 'bg-white border-slate-200 hover:border-emerald-200 hover:bg-emerald-50/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-black text-slate-900">{p.title}</span>
                {doneIds.has(p.id) && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
              </div>
              <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-full mt-1 inline-block ${p.level === 'easy' ? 'bg-emerald-100 text-emerald-700' : p.level === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'}`}>
                {p.level}
              </span>
            </button>
          ))}
        </div>
      </div>
      )}

      {/* 모드별 콘텐츠 */}
      {studyMode === 'parse' && <ParseMode passage={passage} onSpeak={onSpeak} isPlaying={isPlaying} playingText={playingText} />}
      {studyMode === 'vocab' && <VocabMode passage={passage} onSpeak={onSpeak} isPlaying={isPlaying} playingText={playingText} />}
      {studyMode === 'speed' && <SpeedMode passage={passage} onSpeak={onSpeak} isPlaying={isPlaying} playingText={playingText} />}
      {studyMode === 'cloze' && <ClozeMode passage={passage} onSpeak={onSpeak} isPlaying={isPlaying} playingText={playingText} />}
      {studyMode === 'summary' && <SummaryMode passage={passage} onSpeak={onSpeak} isPlaying={isPlaying} playingText={playingText} />}

      {/* 정독 모드: 지문 본문 +質問 */}
      {studyMode === 'read' && (
      <>
      {/* PC 2단 레이아웃 (lg 이상): 좌측 지문 sticky / 우측質問 */}
      <div className="lg:grid lg:grid-cols-2 lg:gap-6 lg:items-start space-y-6 lg:space-y-0">
      {/* 지문 본문 (좌측, PC에서 sticky) */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs lg:sticky lg:top-24">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
          <h3 className="text-base sm:text-lg font-black text-slate-900">{passage.title}</h3>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onSpeak(passage.passage)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                isPlaying && playingText === passage.passage
                  ? 'bg-rose-500 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              지문 전체 듣기
            </button>
            <button
              onClick={() => setShowKorean((v) => !v)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                showKorean ? 'bg-emerald-50 border-emerald-300 text-emerald-700' : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'
              }`}
            >
              <Languages className="w-3.5 h-3.5" />
              {showKorean ? '한글 요약 숨기기' : '한글 요약 보기'}
            </button>
          </div>
        </div>
        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-800 whitespace-pre-line font-medium">
          <WordTooltip text={passage.passage} onAddToSRS={onAddToSRS} />
        </p>
        {showKorean && (
          <p className="mt-3 text-xs text-slate-500 bg-slate-50 border border-slate-100 rounded-2xl p-3 leading-relaxed">
            {passage.koreanSummary}
          </p>
        )}
      </div>

      {/*질문 (우측) */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-700 px-1">문항 ({passage.questions.length}개)</h3>
        {passage.questions.map((q, qi) => {
          const selected = answers[q.id];
          const isCorrect = submitted && selected === q.answerIndex;
          const isWrong = submitted && selected !== undefined && selected !== null && selected !== q.answerIndex;
          return (
            <div key={q.id} className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
              <p className="text-sm font-bold text-slate-900 leading-snug">
                <span className="text-indigo-500 mr-1.5">Q{qi + 1}.</span>
                {q.question}
              </p>
              <div className="mt-3 grid sm:grid-cols-2 gap-2">
                {q.options.map((opt, oi) => {
                  const isSelected = selected === oi;
                  const isAnswer = submitted && oi === q.answerIndex;
                  return (
                    <button
                      key={oi}
                      onClick={() => {
                        if (submitted) return;
                        setAnswers((prev) => ({ ...prev, [q.id]: oi }));
                      }}
                      className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                        isAnswer
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-700'
                          : isSelected && isWrong
                            ? 'bg-rose-50 border-rose-400 text-rose-700'
                            : isSelected
                              ? 'bg-indigo-50 border-indigo-400 text-indigo-700'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-200 hover:bg-indigo-50/40'
                      }`}
                    >
                      <span className="mr-1.5 text-slate-400">{String.fromCharCode(65 + oi)}.</span>
                      {opt}
                      {isAnswer && <CheckCircle2 className="inline w-3.5 h-3.5 ml-1.5 text-emerald-500" />}
                      {isSelected && isWrong && <XCircle className="inline w-3.5 h-3.5 ml-1.5 text-rose-500" />}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className={`mt-3 text-xs leading-relaxed rounded-xl p-3 border ${isCorrect ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-slate-50 border-slate-100 text-slate-600'}`}>
                  {q.explanation}
                </p>
              )}
            </div>
          );
        })}

        {!submitted ? (
          <button
            onClick={submit}
            disabled={answeredCount < passage.questions.length}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-bold transition-colors"
          >
            채점하기 ({answeredCount}/{passage.questions.length}개 응답)
          </button>
        ) : (
          <div className={`rounded-2xl p-4 text-sm font-bold border ${allCorrect ? 'bg-emerald-50 border-emerald-300 text-emerald-700' : 'bg-amber-50 border-amber-300 text-amber-700'}`}>
            {allCorrect
              ? '모든 문항 정답! 완료 표시되었습니다.'
              : `${passage.questions.filter((q) => answers[q.id] === q.answerIndex).length}/${passage.questions.length}개 정답 — 해설을확인하고 다시 풀어보세요.`}
            <div className="flex flex-wrap gap-2 mt-2">
              <button
                onClick={() => {
                  setAnswers({});
                  setSubmitted(false);
                }}
                className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors"
              >
                다시 풀기
              </button>
              <button
                onClick={goNext}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black transition-all ${
                  allCorrect
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-100 animate-pulse'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
              >
                {allCorrect ? '다음 문제로 이동' : '다음 지문으로'} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
      </div>{/* lg 2단 레이아웃 닫기 */}

      {/* 이전/다음 지문 이동 (퀴즈 모드 하단) */}
      {quizMode && (
        <div className="flex items-center justify-between gap-3">
          {prevPassage ? (
            <button
              onClick={() => selectPassage(prevPassage.id)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> 이전 지문
            </button>
          ) : <span />}
          <span className="text-xs font-bold text-slate-400">
            {currentDayIndex + 1} / {dayFiltered.length}
          </span>
          {nextPassage ? (
            <button
              onClick={() => selectPassage(nextPassage.id)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-all"
            >
              다음 지문 <ChevronRight className="w-3.5 h-3.5" />
            </button>
          ) : selectedDay !== 0 && selectedDay < totalDays ? (
            <button
              onClick={() => {
                setSelectedDay(selectedDay + 1);
                const nextDayStart = selectedDay * DAY_SIZE;
                const first = passages[nextDayStart];
                if (first) selectPassage(first.id);
                window.scrollTo(0, 0);
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-all"
            >
              Day {selectedDay + 1}로 이동 <ChevronRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <span className="text-xs font-bold text-emerald-600 px-2">모든 지문을 다 보셨네요!</span>
          )}
        </div>
      )}
      </>
      )}
    </div>
  );
};
