import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { vocabData } from '../../data/vocabCanonicalData';
import { VocabLevel } from '../../types';
import { migrateVocabIds, migrateVocabStatus, VocabStatus } from '../../utils/vocabMigration';
import { migrateVocabDay, VOCAB_DAY_MIGRATION_VERSION } from '../../utils/vocabDayMigration';
import { StepProgressBar, StepInfo } from '../common/StepProgressBar';
import {
  Volume2,
  CheckCircle2,
  Eye,
  EyeOff,
  Layers,
  List,
  LayoutGrid,
  Search,
  GraduationCap,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Headphones,
  Pause,
  Star
} from 'lucide-react';

const formatCount = (value: number) => value.toLocaleString();

interface VocabViewProps {
  onSpeak: (text: string) => void;
  isPlaying: boolean;
  playingText?: string | null;
  initialDay?: number | null;
  isAutoPlaying?: boolean;
  autoPlayIndex?: number;
  onAutoPlay?: (items: string[]) => void;
  onStopAutoPlay?: () => void;
  onToggleSRS: (word: string, meaning: string) => boolean;
  srsAddedWords: Set<string>;
}

export const VocabView: React.FC<VocabViewProps> = ({
  onSpeak,
  isPlaying,
  playingText = null,
  initialDay = null,
  isAutoPlaying = false,
  autoPlayIndex = -1,
  onAutoPlay,
  onStopAutoPlay,
  onToggleSRS,
  srsAddedWords,
}) => {
  // UI 상태들을 localStorage에 저장해 앱 전역에서 유지 (다른 뷰 갔다 와도 설정 유지)
  const loadSaved = <T,>(key: string, fallback: T): T => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? (JSON.parse(saved) as T) : fallback;
    } catch {
      return fallback;
    }
  };

  const [selectedLevel, setSelectedLevel] = useState<VocabLevel | 'all'>(() => loadSaved('vocab_level', 'middle'));
  const [viewMode, setViewMode] = useState<'list' | 'grid' | 'card'>(() => loadSaved('vocab_view_mode', 'list'));
  const [filterStatus, setFilterStatus] = useState<'unmemorized' | 'memorized'>(() => loadSaved('vocab_filter_status', 'unmemorized'));
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  // Day 분할 학습 (0이면 전체) — localStorage에 저장해 전역 유지
  const [selectedDay, setSelectedDay] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('vocab_day');
      const alreadyMigrated = localStorage.getItem('vocab_day_migration_version') === VOCAB_DAY_MIGRATION_VERSION;
      return saved ? migrateVocabDay(Number(JSON.parse(saved)), selectedLevel, alreadyMigrated) : 1;
    } catch {
      return 1;
    }
  });
  const dayPageSize = 30; // 하루 30개씩 분할

  // 가림판 모드: 'none' | 'meaning' (뜻 가리기) | 'word' (단어 가리기)
  const [hideMode, setHideMode] = useState<'none' | 'meaning' | 'word'>(() => loadSaved('vocab_hide_mode', 'none'));

  // 상태 변경 시 localStorage에 저장
  useEffect(() => { try { localStorage.setItem('vocab_level', JSON.stringify(selectedLevel)); } catch {} }, [selectedLevel]);
  useEffect(() => { try { localStorage.setItem('vocab_view_mode', JSON.stringify(viewMode)); } catch {} }, [viewMode]);
  useEffect(() => { try { localStorage.setItem('vocab_filter_status', JSON.stringify(filterStatus)); } catch {} }, [filterStatus]);
  useEffect(() => { try { localStorage.setItem('vocab_hide_mode', JSON.stringify(hideMode)); } catch {} }, [hideMode]);
  useEffect(() => {
    try {
      localStorage.setItem('vocab_day', JSON.stringify(selectedDay));
      localStorage.setItem('vocab_day_migration_version', VOCAB_DAY_MIGRATION_VERSION);
    } catch {}
  }, [selectedDay]);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  // 예문 펼침 상태 (ID별)
  const [expandedSentenceIds, setExpandedSentenceIds] = useState<Record<string, boolean>>({});
  const [expandAllSentences, setExpandAllSentences] = useState(false);

  // 플래시카드 상태
  const [cardIndex, setCardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // 일반 페이지네이션 (전체 보기일 때 사용)
  const [page, setPage] = useState(1);
  const pageSize = 30;

  // 3단계 암기 상태: 'unknown'(모름) | 'vague'(애매함) | 'known'(외움) — SRS 연동
  const [vocabStatus, setVocabStatus] = useState<Record<string, VocabStatus>>(() => {
    try {
      const saved = localStorage.getItem('vocab_status_v2');
      if (saved) return migrateVocabStatus(JSON.parse(saved));
      const old = localStorage.getItem('memorized_words');
      if (old) {
        return Object.fromEntries(migrateVocabIds(JSON.parse(old)).map((id) => [id, 'known' as const]));
      }
      return {};
    } catch { return {}; }
  });
  useEffect(() => {
    try { localStorage.setItem('vocab_status_v2', JSON.stringify(vocabStatus)); } catch {}
  }, [vocabStatus]);

  // 하위호환: memorizedIds (외움=known)
  const memorizedIds = useMemo(() => new Set(Object.keys(vocabStatus).filter((id) => vocabStatus[id] === 'known')), [vocabStatus]);

  const setStatus = useCallback((id: string, status: 'unknown' | 'vague' | 'known') => {
    setVocabStatus((prev) => ({ ...prev, [id]: status }));
  }, []);

  const toggleMemorized = useCallback((id: string) => {
    setVocabStatus((prev) => {
      const cur = prev[id];
      const next = cur === 'known' ? { ...prev, [id]: 'unknown' as const } : { ...prev, [id]: 'known' as const };
      return next;
    });
  }, []);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSentence = (id: string) => {
    setExpandedSentenceIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // 현재 필터(레벨/Day/검색)에 해당하는 단어들을 연속 낭독
  const handleToggleAutoPlay = () => {
    if (isAutoPlaying) {
      onStopAutoPlay?.();
    } else {
      onAutoPlay?.(finalFilteredWords.map((w) => w.word));
    }
  };

  // 1. 레벨 필터링된 단어군
  const levelFilteredWords = useMemo(() => {
    if (selectedLevel === 'all') return vocabData;
    return vocabData.filter((w) => w.level === selectedLevel);
  }, [selectedLevel]);

  // Day 계산: 선택된 레벨의 단어들을 기반으로 총 Day 수 산출
  const totalDays = useMemo(() => {
    return Math.ceil(levelFilteredWords.length / dayPageSize) || 1;
  }, [levelFilteredWords.length]);

  useEffect(() => {
    setSelectedDay((currentDay) => currentDay === 0 ? 0 : Math.min(Math.max(1, currentDay), totalDays));
  }, [totalDays]);

  // Day 범위 또는 전체 범위 필터링
  const dayFilteredWords = useMemo(() => {
    if (selectedDay === 0) return levelFilteredWords; // 0은 전체 보기
    const start = (selectedDay - 1) * dayPageSize;
    return levelFilteredWords.slice(start, start + dayPageSize);
  }, [levelFilteredWords, selectedDay]);

  // 2. 검색 & 암기상태 필터링
  // 검색어가 있으면 Day/레벨 무관하게 전체 단어에서 검색
  const finalFilteredWords = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const baseWords = q ? vocabData : dayFilteredWords;
    return baseWords.filter((w) => {
      const matchQuery = !q || w.word.toLowerCase().includes(q) || w.meaning.includes(q);
      const isMem = memorizedIds.has(w.id);
      if (!matchQuery) return false;
      if (filterStatus === 'memorized') return isMem;
      return !isMem;
    });
  }, [dayFilteredWords, searchQuery, filterStatus, memorizedIds]);

  // 전체 보기(selectedDay === 0) 또는 검색 중일 때 페이지네이션 적용
  const isSearching = searchQuery.trim().length > 0;
  const totalPages = Math.ceil(finalFilteredWords.length / pageSize) || 1;
  const pagedWords = useMemo(() => {
    if (selectedDay !== 0 && !isSearching) return finalFilteredWords;
    const start = (page - 1) * pageSize;
    return finalFilteredWords.slice(start, start + pageSize);
  }, [finalFilteredWords, page, selectedDay, isSearching]);

  // 커리큘럼 등에서 특정 Day로 진입할 때 해당 Day로 이동 (레벨별 총 Day 수로 클램프)
  useEffect(() => {
    if (initialDay == null) return;
    const maxDay = Math.max(1, Math.ceil(levelFilteredWords.length / dayPageSize));
    setSelectedDay(Math.min(initialDay, maxDay));
    setPage(1);
    setCardIndex(0);
    setIsCardFlipped(false);
  }, [initialDay, levelFilteredWords.length]);

  // 검색/필터로 목록이 줄어들었는데 카드 인덱스가 범위를 벗어나면 처음으로 되돌림
  useEffect(() => {
    if (finalFilteredWords.length > 0 && cardIndex >= finalFilteredWords.length) {
      setCardIndex(0);
      setIsCardFlipped(false);
    }
  }, [finalFilteredWords.length, cardIndex]);

  const currentCardWord = finalFilteredWords[cardIndex] || finalFilteredWords[0];

  // 키보드 단축키: Space(뜻/예문 토글), 1(모름)·2(애매함)·3(외움), R(발음), ←/→(이전/다음)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target;
      if (target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(target.tagName))) return;
      const cur = viewMode === 'list' ? finalFilteredWords[0] : currentCardWord;
      if (!cur) return;
      switch (e.key) {
        case ' ':
          if (viewMode === 'list') {
            e.preventDefault();
            toggleReveal(cur.id);
          }
          break;
        case '1': setStatus(cur.id, 'unknown'); break;
        case '2': setStatus(cur.id, 'vague'); break;
        case '3': setStatus(cur.id, 'known'); break;
        case 'r': case 'R': onSpeak(cur.word); break;
        case 'ArrowLeft':
          if (viewMode === 'grid') {
            e.preventDefault();
            setCardIndex((i) => Math.max(0, i - 1));
          }
          break;
        case 'ArrowRight':
          if (viewMode === 'grid') {
            e.preventDefault();
            setCardIndex((i) => Math.min(finalFilteredWords.length - 1, i + 1));
          }
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, currentCardWord, finalFilteredWords, toggleReveal, setStatus, onSpeak]);
  const levelMemorizedCount = useMemo(() => levelFilteredWords.filter((w) => memorizedIds.has(w.id)).length, [levelFilteredWords, memorizedIds]);
  const progressPercent = levelFilteredWords.length > 0 ? Math.round((levelMemorizedCount / levelFilteredWords.length) * 100) : 0;

  // 현재 Day의 외운 개수
  const dayMemorizedCount = useMemo(() => dayFilteredWords.filter((w) => memorizedIds.has(w.id)).length, [dayFilteredWords, memorizedIds]);
  const dayProgressPercent = dayFilteredWords.length > 0 ? Math.round((dayMemorizedCount / dayFilteredWords.length) * 100) : 0;

  const elemCount = useMemo(() => vocabData.filter((w) => w.level === 'elementary').length, []);
  const midCount = useMemo(() => vocabData.filter((w) => w.level === 'middle').length, []);
  const highCount = useMemo(() => vocabData.filter((w) => w.level === 'high').length, []);
  const levelOptions: Array<{ id: VocabLevel | 'all'; label: string; count: number }> = [
    { id: 'elementary', label: '초등', count: elemCount },
    { id: 'middle', label: '중등', count: midCount },
    { id: 'high', label: '고등', count: highCount },
    { id: 'all', label: '전체', count: vocabData.length },
  ];
  const levelLabels: Record<VocabLevel, string> = { elementary: '초등', middle: '중등', high: '고등' };
  const listProgressPercent = selectedDay === 0 || isSearching ? progressPercent : dayProgressPercent;
  const currentCardNumber = finalFilteredWords.length > 0 ? Math.min(cardIndex + 1, finalFilteredWords.length) : 0;
  const cardProgressPercent = finalFilteredWords.length > 0 ? Math.round((currentCardNumber / finalFilteredWords.length) * 100) : 0;
  const isSrsSaved = (word: string) => srsAddedWords.has(word.toLowerCase());
  const changeViewMode = (mode: 'list' | 'grid' | 'card') => {
    setViewMode(mode);
    setCardIndex(0);
    setIsCardFlipped(false);
  };
  const changeDay = (day: number) => {
    setSelectedDay(day);
    setPage(1);
    setCardIndex(0);
    setIsCardFlipped(false);
  };

  // 스텝업: 레벨별 3단계 (초등→중등→고등), 외운 단어 기준 진행률
  const levelSteps = useMemo<Array<{ id: VocabLevel; label: string; title: string }>>(() => [
    { id: 'elementary', label: 'Step 1', title: '초등 필수' },
    { id: 'middle', label: 'Step 2', title: '중등 핵심' },
    { id: 'high', label: 'Step 3', title: '고등 심화' },
  ], []);
  const stepInfos = useMemo<StepInfo[]>(() => levelSteps.map((ls, idx) => {
    const items = vocabData.filter((w) => w.level === ls.id);
    const done = items.filter((w) => memorizedIds.has(w.id)).length;
    const prevStep = idx > 0 ? levelSteps[idx - 1] : null;
    const prevItems = prevStep ? vocabData.filter((w) => w.level === prevStep.id) : [];
    const prevDone = prevStep ? prevItems.filter((w) => memorizedIds.has(w.id)).length : 0;
    const prevPercent = prevItems.length > 0 ? prevDone / prevItems.length : 1;
    const unlocked = idx === 0 || prevPercent >= 0.8;
    return {
      id: ls.id,
      label: ls.label,
      title: ls.title,
      total: items.length,
      done,
      unlocked,
      isCurrent: selectedLevel === ls.id,
    };
  }), [levelSteps, memorizedIds, selectedLevel]);
  const handleSelectStep = (stepId: string) => {
    setSelectedLevel(stepId as VocabLevel);
    setSelectedDay(1);
    setPage(1);
    setCardIndex(0);
  };

  // 자유 학습 모드: ON이면 80% 잠금 없이 모든 레벨해금
  const [freeMode, setFreeMode] = useState<boolean>(() => loadSaved('vocab_free_mode', false));
  useEffect(() => { try { localStorage.setItem('vocab_free_mode', JSON.stringify(freeMode)); } catch {} }, [freeMode]);

  // 플래시카드 단축키 지원 (Space: 뒤집기, ArrowLeft: 이전, ArrowRight: 다음, M: 외움 토글, S: 발음)
  useEffect(() => {
    if (viewMode !== 'card' || !currentCardWord) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target;
      if (target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(target.tagName))) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsCardFlipped((prev) => !prev);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        setIsCardFlipped(false);
        setCardIndex((i) => (i + 1) % finalFilteredWords.length);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        setIsCardFlipped(false);
        setCardIndex((i) => (i - 1 + finalFilteredWords.length) % finalFilteredWords.length);
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleMemorized(currentCardWord.id);
      } else if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        onSpeak(currentCardWord.word);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, currentCardWord, finalFilteredWords.length, toggleMemorized, onSpeak]);

  const currentCardIsMemorized = currentCardWord ? memorizedIds.has(currentCardWord.id) : false;
  const currentCardIsSaved = currentCardWord ? isSrsSaved(currentCardWord.word) : false;
  const currentCardIsRevealed = currentCardWord ? Boolean(revealedIds[currentCardWord.id]) : false;
  const currentCardShouldBlurMeaning = Boolean(currentCardWord && hideMode === 'meaning' && !currentCardIsRevealed);
  const currentCardShouldBlurWord = Boolean(currentCardWord && hideMode === 'word' && !currentCardIsRevealed);

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="hidden items-end justify-between gap-4 px-1 sm:flex">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand">Vocabulary</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-[-0.03em] text-ink">단어장</h1>
          <p className="mt-1 text-sm text-muted">하루 30단어 루틴과 집중 카드로 회상 횟수를 늘려보세요.</p>
        </div>
        <span className="shrink-0 text-xs font-bold tabular-nums text-muted">
          암기 {formatCount(levelMemorizedCount)} / {formatCount(levelFilteredWords.length)}
        </span>
      </div>

      <section className="surface-card p-3 sm:p-4" aria-label="단어 레벨 선택">
        <div className="grid grid-cols-4 gap-1 rounded-2xl bg-subtle p-1.5">
          {levelOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => { setSelectedLevel(option.id); changeDay(1); }}
              className={`min-w-0 rounded-xl px-1 py-2.5 text-center transition-all ${
                selectedLevel === option.id
                  ? 'bg-surface text-brand shadow-sm'
                  : 'text-muted hover:bg-surface/60 hover:text-ink'
              }`}
              aria-pressed={selectedLevel === option.id}
            >
              <span className="block text-xs font-extrabold sm:text-sm">{option.label}</span>
              <span className="mt-0.5 block text-[10px] font-semibold tabular-nums opacity-80">{formatCount(option.count)}</span>
            </button>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-subtle">
            <div className="h-full rounded-full bg-brand transition-all duration-300" style={{ width: `${progressPercent}%` }} />
          </div>
          <span className="shrink-0 text-[11px] font-bold tabular-nums text-muted">{progressPercent}%</span>
        </div>
      </section>

      <details className="surface-card group overflow-hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 text-xs font-bold text-muted [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2"><GraduationCap className="h-4 w-4 text-brand" />단계별 진행·해금 설정</span>
          <ChevronDown className="h-4 w-4 shrink-0" />
        </summary>
        <div className="border-t border-line p-4">
          <StepProgressBar
            steps={stepInfos}
            onSelectStep={handleSelectStep}
            freeMode={freeMode}
            onToggleFreeMode={() => setFreeMode((value) => !value)}
          />
        </div>
      </details>

      <section className="surface-card space-y-3 p-3 sm:p-4" aria-label="학습 Day 및 단어 검색">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-[150px] flex-1">
            <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand" />
            <select
              value={selectedDay}
              onChange={(event) => changeDay(Number(event.target.value))}
              className="h-11 w-full appearance-none rounded-xl border border-line bg-surface pl-9 pr-8 text-xs font-extrabold text-ink focus:border-brand focus:outline-none"
              aria-label="학습 Day 선택"
            >
              {Array.from({ length: totalDays }, (_, index) => index + 1).map((day) => (
                <option key={day} value={day}>
                  Day {day} ({formatCount((day - 1) * dayPageSize + 1)}~{formatCount(Math.min(day * dayPageSize, levelFilteredWords.length))})
                </option>
              ))}
              <option value={0}>전체 ({formatCount(levelFilteredWords.length)}단어)</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          </div>
          <button
            type="button"
            onClick={() => changeDay(Math.max(1, selectedDay - 1))}
            disabled={selectedDay <= 1}
            className="secondary-button !h-11 !w-11 shrink-0 !rounded-xl !p-0 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="이전 Day"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => changeDay(Math.min(totalDays, selectedDay + 1))}
            disabled={selectedDay === 0 || selectedDay >= totalDays}
            className="secondary-button !h-11 !w-11 shrink-0 !rounded-xl !p-0 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="다음 Day"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setSearchOpen((value) => !value)}
            className={`secondary-button !h-11 !w-11 shrink-0 !rounded-xl !p-0 ml-auto min-[380px]:ml-0 ${searchOpen || isSearching ? '!border-brand !bg-brand-soft !text-brand' : ''}`}
            aria-label="단어 검색"
            aria-expanded={searchOpen || isSearching}
          >
            <Search className="h-5 w-5" />
          </button>
        </div>

        {(searchOpen || isSearching) && (
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
            <input
              type="text"
              placeholder={`전체 ${formatCount(vocabData.length)}단어에서 검색`}
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setPage(1);
                setCardIndex(0);
              }}
              className="h-11 w-full rounded-xl border border-line bg-subtle pl-10 pr-16 text-sm font-medium text-ink focus:border-brand focus:bg-surface focus:outline-none"
              aria-label="단어 또는 뜻 검색"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => { setSearchQuery(''); setSearchOpen(false); setPage(1); setCardIndex(0); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-faint hover:text-ink"
              >
                지우기
              </button>
            )}
          </div>
        )}
        {isSearching && (
          <p className="text-[11px] font-bold text-brand">검색 결과 {formatCount(finalFilteredWords.length)}개 / 전체 {formatCount(vocabData.length)}개</p>
        )}
      </section>

      <div className="grid grid-cols-3 gap-1 rounded-2xl bg-subtle p-1.5" aria-label="단어 학습 보기">
        {([
          { id: 'list', label: '리스트', icon: List },
          { id: 'grid', label: '카드', icon: LayoutGrid },
          { id: 'card', label: '플래시', icon: Layers },
        ] as const).map((tab) => {
          const Icon = tab.icon;
          const active = viewMode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => changeViewMode(tab.id)}
              className={`flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-extrabold transition-all ${
                active ? 'bg-surface text-brand shadow-sm' : 'text-muted hover:text-ink'
              }`}
              aria-pressed={active}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-2 px-1">
        <div className="flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-subtle">
            <div
              className="h-full rounded-full bg-brand transition-all duration-300"
              style={{ width: `${viewMode === 'list' ? listProgressPercent : cardProgressPercent}%` }}
            />
          </div>
          {viewMode === 'list' ? (
            <button
              type="button"
              onClick={() => setHideMode(hideMode === 'meaning' ? 'none' : 'meaning')}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-bold ${
                hideMode === 'meaning' ? 'bg-warning-soft text-warning' : 'text-muted hover:bg-subtle hover:text-ink'
              }`}
              aria-pressed={hideMode === 'meaning'}
            >
              {hideMode === 'meaning' ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              {hideMode === 'meaning' ? '뜻 보기' : '뜻 가리기'}
            </button>
          ) : (
            <span className="shrink-0 text-[11px] font-bold tabular-nums text-muted">
              {currentCardNumber} / {formatCount(finalFilteredWords.length)}
            </span>
          )}
        </div>
        <div className="flex items-center justify-between gap-3 text-[11px] font-semibold text-faint">
          <span>{viewMode === 'list' ? `단어 ${formatCount(pagedWords.length)}개` : viewMode === 'grid' ? '집중 카드' : '플래시카드'}</span>
          <span>
            {viewMode === 'list' && selectedDay !== 0
              ? `Day ${selectedDay} 암기 ${formatCount(dayMemorizedCount)}/${formatCount(dayFilteredWords.length)}`
              : filterStatus === 'memorized' ? '외운 단어 보기' : '미암기 단어 보기'}
          </span>
        </div>
      </div>

      <details className="surface-card group overflow-hidden text-xs">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-3.5 font-bold text-muted [&::-webkit-details-marker]:hidden">
          <span>학습 옵션 · {filterStatus === 'memorized' ? '외움' : '미암기'}</span>
          <ChevronDown className="h-4 w-4 shrink-0" />
        </summary>
        <div className="flex flex-wrap items-center gap-2 border-t border-line p-3 sm:p-4">
          <div className="flex items-center gap-1 rounded-xl bg-subtle p-1 font-bold">
            <button
              type="button"
              onClick={() => { setFilterStatus('unmemorized'); setPage(1); setCardIndex(0); }}
              className={`rounded-lg px-3 py-1.5 ${filterStatus === 'unmemorized' ? 'bg-surface text-warning shadow-sm' : 'text-muted'}`}
              aria-pressed={filterStatus === 'unmemorized'}
            >
              미암기 ({formatCount(dayFilteredWords.length - dayMemorizedCount)})
            </button>
            <button
              type="button"
              onClick={() => { setFilterStatus('memorized'); setPage(1); setCardIndex(0); }}
              className={`rounded-lg px-3 py-1.5 ${filterStatus === 'memorized' ? 'bg-surface text-success shadow-sm' : 'text-muted'}`}
              aria-pressed={filterStatus === 'memorized'}
            >
              외움 ({formatCount(dayMemorizedCount)})
            </button>
          </div>
          <div className="flex items-center gap-1 rounded-xl bg-subtle p-1 font-bold">
            <button
              type="button"
              onClick={() => setHideMode('none')}
              className={`rounded-lg px-2.5 py-1.5 ${hideMode === 'none' ? 'bg-surface text-ink shadow-sm' : 'text-muted'}`}
              aria-pressed={hideMode === 'none'}
            >
              기본
            </button>
            <button
              type="button"
              onClick={() => setHideMode('meaning')}
              className={`rounded-lg px-2.5 py-1.5 ${hideMode === 'meaning' ? 'bg-surface text-warning shadow-sm' : 'text-muted'}`}
              aria-pressed={hideMode === 'meaning'}
            >
              뜻 가림
            </button>
            <button
              type="button"
              onClick={() => setHideMode('word')}
              className={`rounded-lg px-2.5 py-1.5 ${hideMode === 'word' ? 'bg-surface text-brand shadow-sm' : 'text-muted'}`}
              aria-pressed={hideMode === 'word'}
            >
              단어 가림
            </button>
          </div>
          {finalFilteredWords.length > 0 && (
            <button
              type="button"
              onClick={handleToggleAutoPlay}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 font-bold ${
                isAutoPlaying ? 'border-danger bg-danger-soft text-danger' : 'border-brand-line bg-brand-soft text-brand'
              }`}
            >
              {isAutoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Headphones className="h-3.5 w-3.5" />}
              {isAutoPlaying ? `정지 (${autoPlayIndex + 1}/${formatCount(finalFilteredWords.length)})` : '전체 낭독'}
            </button>
          )}
          {viewMode === 'list' && (
            <button
              type="button"
              onClick={() => setExpandAllSentences((value) => !value)}
              className="rounded-xl border border-line bg-surface px-3 py-2 font-bold text-muted hover:bg-subtle"
              aria-pressed={expandAllSentences}
            >
              {expandAllSentences ? '예문 접기' : '예문 펼침'}
            </button>
          )}
        </div>
      </details>

      {viewMode === 'list' && (
        <div className="space-y-3">
          {pagedWords.length === 0 ? (
            <div className="surface-card rounded-2xl p-10 text-center text-sm font-semibold text-faint">
              검색 조건에 맞는 단어가 없습니다.
            </div>
          ) : (
            <>
              {pagedWords.map((item) => {
                const isMem = memorizedIds.has(item.id);
                const isRevealed = revealedIds[item.id];
                const isSentenceOpen = expandAllSentences || expandedSentenceIds[item.id];
                const shouldBlurMeaning = hideMode === 'meaning' && !isRevealed;
                const shouldBlurWord = hideMode === 'word' && !isRevealed;
                const globalIndex = finalFilteredWords.findIndex((word) => word.id === item.id);
                const isAutoCurrent = isAutoPlaying && autoPlayIndex === globalIndex;
                const isSaved = isSrsSaved(item.word);

                return (
                  <article
                    key={item.id}
                    className={`surface-card rounded-2xl p-4 transition-all ${
                      isAutoCurrent
                        ? 'border-brand ring-2 ring-brand'
                        : isMem
                          ? 'border-success-line bg-success-soft'
                          : 'hover:border-brand-line'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          {shouldBlurWord ? (
                            <button
                              type="button"
                              onClick={() => toggleReveal(item.id)}
                              className="min-w-0 truncate cursor-pointer text-left text-xl font-extrabold tracking-[-0.03em] text-ink blur-sm select-none"
                              title="클릭하여 영단어 확인"
                            >
                              {item.word}
                            </button>
                          ) : (
                            <div className={`min-w-0 truncate text-xl font-extrabold tracking-[-0.03em] ${isMem ? 'text-muted' : 'text-ink'}`}>
                              {item.word}
                            </div>
                          )}
                          <span className="shrink-0 rounded-full bg-subtle px-2 py-0.5 text-[10px] font-bold text-muted">
                            {item.partOfSpeech}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleSentence(item.id)}
                            className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-faint hover:bg-subtle hover:text-ink sm:ml-0"
                            aria-label={isSentenceOpen ? `${item.word} 예문 접기` : `${item.word} 예문 보기`}
                            aria-expanded={isSentenceOpen}
                          >
                            {isSentenceOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                          </button>
                        </div>
                        {shouldBlurMeaning ? (
                          <button
                            type="button"
                            onClick={() => toggleReveal(item.id)}
                            className="mt-1 cursor-pointer text-left text-sm font-semibold leading-relaxed text-ink blur-sm select-none"
                            title="클릭하여 뜻 확인"
                          >
                            {item.meaning}
                          </button>
                        ) : (
                          <div className={`mt-1 text-sm font-semibold leading-relaxed ${isMem ? 'text-success' : 'text-muted'}`}>
                            {item.meaning}
                          </div>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
                        <button
                          type="button"
                          onClick={() => onSpeak(item.word)}
                          className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors sm:h-10 sm:w-10 ${
                            isPlaying && playingText === item.word
                              ? 'bg-brand text-canvas'
                              : 'bg-subtle text-muted hover:bg-brand-soft hover:text-brand'
                          }`}
                          aria-label={`${item.word} 발음 듣기`}
                        >
                          <Volume2 className="h-[18px] w-[18px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSRS(item.word, item.meaning)}
                          className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors sm:h-10 sm:w-10 ${
                            isSaved ? 'bg-brand-soft text-brand' : 'bg-subtle text-faint hover:bg-brand-soft hover:text-brand'
                          }`}
                          aria-label={isSaved ? `${item.word} 복습 단어장에서 제거` : `${item.word} 복습 단어장에 저장`}
                          aria-pressed={isSaved}
                        >
                          <Star className={`h-[18px] w-[18px] ${isSaved ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleMemorized(item.id)}
                          className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors sm:h-10 sm:w-10 ${
                            isMem ? 'bg-success-soft text-success' : 'bg-subtle text-faint hover:bg-success-soft hover:text-success'
                          }`}
                          aria-label={isMem ? `${item.word} 외움 취소` : `${item.word} 외웠어요`}
                          aria-pressed={isMem}
                        >
                          <CheckCircle2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>

                    {isSentenceOpen && (
                      <div className="mt-3 animate-fadeIn rounded-xl bg-subtle p-3 text-xs sm:text-sm">
                        <p className="font-semibold leading-relaxed text-ink">{item.exampleSentence}</p>
                        <p className="mt-1 leading-relaxed text-muted">{item.exampleKorean}</p>
                      </div>
                    )}
                  </article>
                );
              })}

              {(selectedDay === 0 || isSearching) && (
                <div className="flex items-center justify-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setPage((value) => Math.max(1, value - 1))}
                    disabled={page === 1}
                    className="secondary-button disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    이전
                  </button>
                  <span className="px-3 text-xs font-bold tabular-nums text-muted">{page} / {totalPages}</span>
                  <button
                    type="button"
                    onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
                    disabled={page === totalPages}
                    className="secondary-button disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    다음
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {viewMode === 'grid' && (
        currentCardWord ? (
          <div className="mx-auto max-w-xl space-y-4">
            <article className="surface-card rounded-[1.75rem] p-5 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-subtle px-3 py-1.5 text-[11px] font-bold text-muted">
                  {levelLabels[currentCardWord.level]} · {currentCardWord.partOfSpeech}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleSRS(currentCardWord.word, currentCardWord.meaning)}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
                    currentCardIsSaved ? 'bg-brand-soft text-brand' : 'bg-subtle text-faint hover:bg-brand-soft hover:text-brand'
                  }`}
                  aria-label={currentCardIsSaved ? `${currentCardWord.word} 복습 단어장에서 제거` : `${currentCardWord.word} 복습 단어장에 저장`}
                  aria-pressed={currentCardIsSaved}
                >
                  <Star className={`h-5 w-5 ${currentCardIsSaved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="py-7 text-center sm:py-9">
                {currentCardShouldBlurWord ? (
                  <button
                    type="button"
                    onClick={() => toggleReveal(currentCardWord.id)}
                    className="break-words cursor-pointer text-4xl font-black tracking-[-0.04em] text-ink blur-sm select-none sm:text-5xl"
                    title="클릭하여 영단어 확인"
                  >
                    {currentCardWord.word}
                  </button>
                ) : (
                  <div className="break-words text-4xl font-black tracking-[-0.04em] text-ink sm:text-5xl">
                    {currentCardWord.word}
                  </div>
                )}
                <p className="mt-2 font-mono text-sm font-medium text-faint">
                  {currentCardWord.pronunciation || '발음기호 미제공'}
                </p>
                <button
                  type="button"
                  onClick={() => onSpeak(currentCardWord.word)}
                  className={`mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-extrabold transition-colors ${
                    isPlaying && playingText === currentCardWord.word
                      ? 'bg-brand text-canvas'
                      : 'bg-brand-soft text-brand hover:bg-brand-line'
                  }`}
                  aria-label={`${currentCardWord.word} 발음 듣기`}
                >
                  <Volume2 className="h-4 w-4" />
                  발음 듣기
                </button>
              </div>

              <div className="border-t border-line pt-5 text-center">
                {currentCardShouldBlurMeaning ? (
                  <button
                    type="button"
                    onClick={() => toggleReveal(currentCardWord.id)}
                    className="cursor-pointer text-xl font-extrabold tracking-[-0.02em] text-ink blur-sm select-none"
                    title="클릭하여 뜻 확인"
                  >
                    {currentCardWord.meaning}
                  </button>
                ) : (
                  <div className="text-xl font-extrabold tracking-[-0.02em] text-ink">
                    {currentCardWord.meaning}
                  </div>
                )}
                <div className="mt-4 rounded-2xl bg-subtle p-4 text-left">
                  <p className="text-sm font-bold leading-relaxed text-ink">{currentCardWord.exampleSentence}</p>
                  <p className={`mt-1 text-xs leading-relaxed text-muted ${currentCardShouldBlurMeaning ? 'blur-sm select-none' : ''}`}>
                    {currentCardWord.exampleKorean}
                  </p>
                </div>
              </div>
            </article>

            <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setCardIndex((index) => Math.max(0, index - 1))}
                disabled={currentCardNumber <= 1}
                className="secondary-button min-h-12 !px-4 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="이전 단어"
              >
                이전
              </button>
              <button
                type="button"
                onClick={() => toggleMemorized(currentCardWord.id)}
                className={`min-h-12 rounded-2xl px-3 text-sm font-extrabold text-white shadow-sm transition-colors ${
                  currentCardIsMemorized ? 'bg-emerald-800 hover:bg-emerald-900' : 'bg-emerald-700 hover:bg-emerald-800'
                }`}
                aria-pressed={currentCardIsMemorized}
              >
                {currentCardIsMemorized ? '외움 취소' : '외웠어요'}
              </button>
              <button
                type="button"
                onClick={() => setCardIndex((index) => Math.min(finalFilteredWords.length - 1, index + 1))}
                disabled={currentCardNumber >= finalFilteredWords.length}
                className="secondary-button min-h-12 !px-4 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="다음 단어"
              >
                다음
              </button>
            </div>
            <p className="text-center text-[11px] font-medium text-faint">← → 이동 · R 발음 · 3 외움</p>
          </div>
        ) : (
          <div className="surface-card rounded-2xl p-10 text-center text-sm font-semibold text-faint">
            검색 조건에 맞는 단어가 없습니다.
          </div>
        )
      )}

      {viewMode === 'card' && (
        currentCardWord ? (
          <div className="mx-auto max-w-xl space-y-4">
            <div
              className={`flex min-h-[320px] flex-col rounded-[1.75rem] border p-5 text-center transition-all sm:p-7 ${
                currentCardIsMemorized
                  ? 'border-success-line bg-success-soft'
                  : 'border-line bg-surface shadow-soft hover:border-brand-line'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-left">
                <span className="rounded-full bg-subtle px-3 py-1.5 text-[11px] font-bold text-muted">
                  {levelLabels[currentCardWord.level]} · {currentCardWord.partOfSpeech}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={(event) => { event.stopPropagation(); onToggleSRS(currentCardWord.word, currentCardWord.meaning); }}
                    className={`flex h-9 w-9 items-center justify-center rounded-full ${
                      currentCardIsSaved ? 'bg-brand-soft text-brand' : 'bg-subtle text-faint hover:text-brand'
                    }`}
                    aria-label={currentCardIsSaved ? `${currentCardWord.word} 복습 단어장에서 제거` : `${currentCardWord.word} 복습 단어장에 저장`}
                    aria-pressed={currentCardIsSaved}
                  >
                    <Star className={`h-4 w-4 ${currentCardIsSaved ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={(event) => { event.stopPropagation(); toggleMemorized(currentCardWord.id); }}
                    className={`flex h-9 items-center gap-1 rounded-full px-3 text-[11px] font-bold ${
                      currentCardIsMemorized ? 'bg-success text-canvas' : 'bg-subtle text-muted'
                    }`}
                    aria-pressed={currentCardIsMemorized}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {currentCardIsMemorized ? '외움' : '외우기'}
                  </button>
                </div>
              </div>

              <div className="flex flex-1 flex-col items-center justify-center py-7">
                <h3 className="break-words text-4xl font-black tracking-[-0.04em] text-ink sm:text-5xl">{currentCardWord.word}</h3>
                <p className="mt-2 font-mono text-xs text-faint">{currentCardWord.pronunciation || '발음기호 미제공'}</p>
                {isCardFlipped ? (
                  <div className="mt-5 animate-fadeIn">
                    <p className="text-2xl font-extrabold text-brand">{currentCardWord.meaning}</p>
                    <div className="mt-4 rounded-2xl bg-subtle p-4 text-left text-xs">
                      <p className="font-bold leading-relaxed text-ink">{currentCardWord.exampleSentence}</p>
                      <p className="mt-1 leading-relaxed text-muted">{currentCardWord.exampleKorean}</p>
                    </div>
                  </div>
                ) : (
                  <p className="mt-5 text-xs font-semibold text-faint">뜻 보기 버튼이나 Space로 확인</p>
                )}
              </div>

              <div className="flex justify-center" onClick={(event) => event.stopPropagation()}>
                <button
                  type="button"
                  onClick={() => onSpeak(currentCardWord.word)}
                  className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-extrabold transition-colors ${
                    isPlaying && playingText === currentCardWord.word
                      ? 'bg-brand text-canvas'
                      : 'bg-brand-soft text-brand hover:bg-brand-line'
                  }`}
                  aria-label={`${currentCardWord.word} 발음 듣기`}
                >
                  <Volume2 className="h-4 w-4" />
                  발음 듣기
                </button>
              </div>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsCardFlipped(false);
                  setCardIndex((index) => (index - 1 + finalFilteredWords.length) % finalFilteredWords.length);
                }}
                className="secondary-button min-h-12"
              >
                이전
              </button>
              <button
                type="button"
                onClick={() => setIsCardFlipped((value) => !value)}
                className="secondary-button min-h-12 !w-12 !px-0"
                aria-label={isCardFlipped ? '뜻 가리기' : '뜻 보기'}
              >
                {isCardFlipped ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsCardFlipped(false);
                  setCardIndex((index) => (index + 1) % finalFilteredWords.length);
                }}
                className="primary-button min-h-12"
              >
                다음
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] font-medium text-faint">
              <span>Space 뜻 토글</span>
              <span>1 모름 · 2 애매함 · 3 외움</span>
              <span>R 발음</span>
              <span>← → 이동</span>
            </div>
          </div>
        ) : (
          <div className="surface-card rounded-2xl p-10 text-center text-sm font-semibold text-faint">
            검색 조건에 맞는 단어가 없습니다.
          </div>
        )
      )}
    </div>
  );
};
