// 오픽(OPIc) IM/IH 대비 스피킹 뷰: 8주 로드맵 + 질문 목록 + 녹음 연습 + 실전 모의고사
import React, { useState, useMemo, useEffect } from 'react';
import { PageHeader } from '../common/PageHeader';
import { opicQuestions, opicWeeks } from '../../data/opicData';
import { OpicQuestionCard } from './OpicQuestionCard';
import { OpicTestPanel } from './OpicTestPanel';
import { useRecorder } from '../../hooks/useRecorder';
import { Mic, CalendarRange, Filter, CheckCircle2, Trophy, ListChecks } from 'lucide-react';
import { StepProgressBar, StepInfo } from '../common/StepProgressBar';

interface OpicViewProps {
  onSpeak: (text: string) => void;
  isPlaying: boolean;
  playingText?: string | null;
}

const MEMORIZED_KEY = 'kang_opic_memorized';

// 하단바 프리셋에서 진입할 때 localStorage에 저장해 둔 필터 값을 읽어오는 헬퍼
const loadSaved = <T,>(key: string, fallback: T): T => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
};

export const OpicView: React.FC<OpicViewProps> = ({ onSpeak, isPlaying, playingText = null }) => {
  // 필터 상태를 localStorage에 저장해 하단바 프리셋 진입 시에도 유지
  const [mode, setMode] = useState<'train' | 'test'>(() => loadSaved('opic_mode', 'train'));
  const [selectedWeek, setSelectedWeek] = useState<number | 'all'>(() => loadSaved('opic_week', 1));
  const [levelFilter, setLevelFilter] = useState<'all' | 'IM' | 'IH'>(() => loadSaved('opic_level', 'all'));
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showMemorizedOnly, setShowMemorizedOnly] = useState<boolean>(() => loadSaved('opic_memorized_only', false));

  useEffect(() => { try { localStorage.setItem('opic_mode', JSON.stringify(mode)); } catch {} }, [mode]);
  useEffect(() => { try { localStorage.setItem('opic_week', JSON.stringify(selectedWeek)); } catch {} }, [selectedWeek]);
  useEffect(() => { try { localStorage.setItem('opic_level', JSON.stringify(levelFilter)); } catch {} }, [levelFilter]);
  useEffect(() => { try { localStorage.setItem('opic_memorized_only', JSON.stringify(showMemorizedOnly)); } catch {} }, [showMemorizedOnly]);

  const { isRecording, elapsedSec, recordings, startRecording, stopRecording, deleteRecording } = useRecorder();

  const [memorizedIds, setMemorizedIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(MEMORIZED_KEY);
      return new Set<string>(saved ? JSON.parse(saved) : []);
    } catch {
      return new Set<string>();
    }
  });

  useEffect(() => {
    try { localStorage.setItem(MEMORIZED_KEY, JSON.stringify([...memorizedIds])); } catch {}
  }, [memorizedIds]);

  const toggleMemorized = (id: string) => {
    setMemorizedIds((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filtered = useMemo(() => {
    return opicQuestions.filter((q) => {
      if (selectedWeek !== 'all' && q.week !== selectedWeek) return false;
      if (levelFilter !== 'all' && q.level !== levelFilter) return false;
      if (showMemorizedOnly && !memorizedIds.has(q.id)) return false;
      return true;
    });
  }, [selectedWeek, levelFilter, showMemorizedOnly, memorizedIds]);

  const memorizedCount = memorizedIds.size;

  // 스텝업: 주차별 8단계 진행률 (외운 질문 기준)
  const stepInfos: StepInfo[] = opicWeeks.map((w, idx) => {
    const done = w.questions.filter((q) => memorizedIds.has(q.id)).length;
    const prevWeek = idx > 0 ? opicWeeks[idx - 1] : null;
    const prevTotal = prevWeek ? prevWeek.questions.length : 0;
    const prevDone = prevWeek ? prevWeek.questions.filter((q) => memorizedIds.has(q.id)).length : 0;
    const prevPercent = prevTotal > 0 ? prevDone / prevTotal : 1;
    const unlocked = idx === 0 || prevPercent >= 0.8;
    return {
      id: String(w.week),
      label: `${w.week}주차`,
      title: `${w.questions.length}문항`,
      total: w.questions.length,
      done,
      unlocked,
      isCurrent: selectedWeek === w.week,
    };
  });
  const handleSelectStep = (stepId: string) => {
    if (stepId === 'all') setSelectedWeek('all');
    else setSelectedWeek(Number(stepId));
  };

  // 자유 학습 모드: ON이면 80% 잠금 없이 모든 주차 해금
  const [freeMode, setFreeMode] = useState<boolean>(() => loadSaved('opic_free_mode', false));
  useEffect(() => { try { localStorage.setItem('opic_free_mode', JSON.stringify(freeMode)); } catch {} }, [freeMode]);

  // 상태 필터 + 검색
  const [statusFilter, setStatusFilter] = useState<'all' | 'undone' | 'done'>(() => loadSaved('opic_status_filter', 'all'));
  const [searchQuery, setSearchQuery] = useState('');
  useEffect(() => { try { localStorage.setItem('opic_status_filter', JSON.stringify(statusFilter)); } catch {} }, [statusFilter]);

  // 필터링된 질문 목록 (주차/레벨/외운것 + 상태/검색)
  const filteredWithStatus = useMemo(() => {
    let list = filtered;
    if (statusFilter === 'done') list = list.filter((q) => memorizedIds.has(q.id));
    else if (statusFilter === 'undone') list = list.filter((q) => !memorizedIds.has(q.id));
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((item) =>
        item.question.toLowerCase().includes(q) ||
        item.korean.includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keyPhrases.some((p) => p.toLowerCase().includes(q))
      );
    }
    return list;
  }, [filtered, statusFilter, searchQuery, memorizedIds]);

  return (
    <div className="space-y-6">
      <PageHeader
        icon={Mic}
        eyebrow="OPIc speaking training"
        title="실전 답변을 만드는 오픽 스피킹"
        description={`질문 ${opicQuestions.length}개를 8주 로드맵으로 학습합니다. 모범답안으로 표현을 익히고 마이크 녹음으로 나만의 답변을 완성해보세요.`}
      />

      {/* 모드 탭: 훈련 / 실전 모의고사 */}
      <div className="flex items-center gap-1 bg-subtle p-1 rounded-2xl text-xs font-bold w-full sm:w-fit">
        <button
          onClick={() => setMode('train')}
          className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl transition-all ${
            mode === 'train' ? 'bg-surface text-brand shadow-xs' : 'text-muted hover:text-ink'
          }`}
        >
          <ListChecks className="w-3.5 h-3.5" />
          질문 훈련 ({opicQuestions.length}문항)
        </button>
        <button
          onClick={() => setMode('test')}
          className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl transition-all ${
            mode === 'test' ? 'bg-surface text-warning shadow-xs' : 'text-muted hover:text-ink'
          }`}
        >
          <Trophy className="w-3.5 h-3.5" />
          실전 모의고사
        </button>
      </div>

      {mode === 'test' ? (
        <OpicTestPanel />
      ) : (
        <>
      {/* 8주 로드맵 */}
      <div className="bg-surface rounded-3xl border border-line p-4 sm:p-5 shadow-2xs">
        <div className="flex items-center gap-2 text-xs font-bold text-muted uppercase tracking-wide mb-3">
          <CalendarRange className="w-4 h-4 text-brand" />
          8주 로드맵 (주차별 스텝업, 외운 기준 80% 시 다음 주차 해금)
        </div>
        <StepProgressBar
          steps={stepInfos}
          onSelectStep={handleSelectStep}
          compact
          freeMode={freeMode}
          onToggleFreeMode={() => setFreeMode((v) => !v)}
        />
      </div>

      {/* 필터 */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1 bg-subtle p-1 rounded-xl text-xs font-bold">
          {(['all', 'IM', 'IH'] as const).map((lv) => (
            <button
              key={lv}
              onClick={() => setLevelFilter(lv)}
              className={`px-3 py-1.5 rounded-lg transition-all ${levelFilter === lv ? 'bg-surface text-brand shadow-xs' : 'text-muted hover:text-ink'}`}
            >
              {lv === 'all' ? '전체 레벨' : lv}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowMemorizedOnly((v) => !v)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border ${
            showMemorizedOnly ? 'bg-success-soft border-success-line text-success' : 'bg-surface border-line text-muted hover:text-ink'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          외운 질문만 ({memorizedCount}개)
        </button>
        {/* 상태 필터 */}
        <div className="flex items-center gap-1 bg-subtle p-1 rounded-xl text-xs font-bold">
          {(['all', 'undone', 'done'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-2.5 py-1.5 rounded-lg transition-all ${statusFilter === st ? 'bg-surface text-brand shadow-sm' : 'text-muted hover:text-ink'}`}
            >
              {st === 'all' ? '전체' : st === 'undone' ? '미완료' : '완료'}
            </button>
          ))}
        </div>
        {/* 검색창 */}
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="질문·뜻·카테고리 검색..."
          className="px-3 py-2 rounded-xl text-xs font-bold bg-subtle border border-transparent focus:border-brand-line focus:bg-surface focus:outline-none w-40 sm:w-52"
        />
        <span className="text-xs text-faint font-semibold ml-auto flex items-center gap-1">
          <Filter className="w-3.5 h-3.5" />
          {filteredWithStatus.length}개질문
        </span>
      </div>

      {/*질문 목록 */}
      <div className="space-y-3">
        {filteredWithStatus.map((q) => (
          <OpicQuestionCard
            key={q.id}
            question={q}
            isExpanded={expandedId === q.id}
            onToggleExpand={() => setExpandedId(expandedId === q.id ? null : q.id)}
            isMemorized={memorizedIds.has(q.id)}
            onToggleMemorized={() => toggleMemorized(q.id)}
            onSpeak={onSpeak}
            isPlaying={isPlaying}
            playingText={playingText}
            isRecording={isRecording}
            elapsedSec={elapsedSec}
            recordings={recordings}
            onStartRecording={() => startRecording(q.id)}
            onStopRecording={stopRecording}
            onDeleteRecording={deleteRecording}
          />
        ))}
        {filteredWithStatus.length === 0 && (
          <div className="bg-surface rounded-3xl p-10 text-center border border-line">
            <p className="text-sm font-bold text-muted">해당 조건의 질문이 없습니다</p>
          </div>
        )}
      </div>
        </>
      )}
    </div>
  );
};
