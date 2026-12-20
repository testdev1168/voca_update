import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { vocabData } from '../../data/vocabData';
import { VocabLevel } from '../../types';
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
  Sparkles,
  GraduationCap,
  Calendar,
  ChevronDown,
  ChevronUp,
  Headphones,
  Pause
} from 'lucide-react';

interface VocabViewProps {
  onSpeak: (text: string) => void;
  isPlaying: boolean;
  playingText?: string | null;
  initialDay?: number | null;
  isAutoPlaying?: boolean;
  autoPlayIndex?: number;
  onAutoPlay?: (items: string[]) => void;
  onStopAutoPlay?: () => void;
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

  // Day 분할 학습 (0이면 전체) — localStorage에 저장해 전역 유지
  const [selectedDay, setSelectedDay] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('vocab_day');
      return saved ? Number(JSON.parse(saved)) : 1;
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
  const [vocabStatus, setVocabStatus] = useState<Record<string, 'unknown' | 'vague' | 'known'>>(() => {
    try {
      const saved = localStorage.getItem('vocab_status_v2');
      if (saved) return JSON.parse(saved);
      // 구버전 memorized_words 마이그레이션
      const old = localStorage.getItem('memorized_words');
      if (old) {
        const ids: string[] = JSON.parse(old);
        const migrated: Record<string, 'known'> = {};
        ids.forEach((id) => { migrated[id] = 'known'; });
        return migrated;
      }
      return {};
    } catch { return {}; }
  });
  useEffect(() => {
    try { localStorage.setItem('vocab_status_v2', JSON.stringify(vocabStatus)); } catch {}
  }, [vocabStatus]);

  // 하위호환: memorizedIds (외움=known)
  const memorizedIds = useMemo(() => Object.keys(vocabStatus).filter((id) => vocabStatus[id] === 'known'), [vocabStatus]);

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
      const isMem = memorizedIds.includes(w.id);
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
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const cur = viewMode === 'card' ? currentCardWord : finalFilteredWords[0];
      if (!cur) return;
      switch (e.key) {
        case ' ':
          e.preventDefault();
          if (viewMode === 'card') setIsCardFlipped((v) => !v);
          else toggleReveal(cur.id);
          break;
        case '1': setStatus(cur.id, 'unknown'); break;
        case '2': setStatus(cur.id, 'vague'); break;
        case '3': setStatus(cur.id, 'known'); break;
        case 'r': case 'R': onSpeak(cur.word); break;
        case 'ArrowLeft':
          e.preventDefault();
          if (viewMode === 'card') { setCardIndex((i) => Math.max(0, i - 1)); setIsCardFlipped(false); }
          break;
        case 'ArrowRight':
          e.preventDefault();
          if (viewMode === 'card') { setCardIndex((i) => Math.min(finalFilteredWords.length - 1, i + 1)); setIsCardFlipped(false); }
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, currentCardWord, finalFilteredWords, toggleReveal, setStatus, onSpeak]);
  const levelMemorizedCount = levelFilteredWords.filter((w) => memorizedIds.includes(w.id)).length;
  const progressPercent = levelFilteredWords.length > 0 ? Math.round((levelMemorizedCount / levelFilteredWords.length) * 100) : 0;

  // 현재 Day의 외운 개수
  const dayMemorizedCount = dayFilteredWords.filter((w) => memorizedIds.includes(w.id)).length;
  const dayProgressPercent = dayFilteredWords.length > 0 ? Math.round((dayMemorizedCount / dayFilteredWords.length) * 100) : 0;

  const elemCount = useMemo(() => vocabData.filter((w) => w.level === 'elementary').length, []);
  const midCount = useMemo(() => vocabData.filter((w) => w.level === 'middle').length, []);
  const highCount = useMemo(() => vocabData.filter((w) => w.level === 'high').length, []);

  // 스텝업: 레벨별 3단계 (초등→중등→고등), 외운 단어 기준 진행률
  const levelSteps: Array<{ id: VocabLevel; label: string; title: string }> = [
    { id: 'elementary', label: 'Step 1', title: '초등 필수' },
    { id: 'middle', label: 'Step 2', title: '중등 핵심' },
    { id: 'high', label: 'Step 3', title: '고등 심화' },
  ];
  const stepInfos: StepInfo[] = levelSteps.map((ls, idx) => {
    const items = vocabData.filter((w) => w.level === ls.id);
    const done = items.filter((w) => memorizedIds.includes(w.id)).length;
    const prevStep = idx > 0 ? levelSteps[idx - 1] : null;
    const prevItems = prevStep ? vocabData.filter((w) => w.level === prevStep.id) : [];
    const prevDone = prevStep ? prevItems.filter((w) => memorizedIds.includes(w.id)).length : 0;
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
  });
  const handleSelectStep = (stepId: string) => {
    setSelectedLevel(stepId as VocabLevel);
    setSelectedDay(1);
    setPage(1);
    setCardIndex(0);
  };

  // 자유 학습 모드: ON이면 80% 잠금 없이 모든 레벨解放
  const [freeMode, setFreeMode] = useState<boolean>(() => loadSaved('vocab_free_mode', false));
  useEffect(() => { try { localStorage.setItem('vocab_free_mode', JSON.stringify(freeMode)); } catch {} }, [freeMode]);

  // 플래시카드 단축키 지원 (Space: 뒤집기, ArrowLeft: 이전, ArrowRight: 다음, M: 외움 토글, S: 발음)
  useEffect(() => {
    if (viewMode !== 'card' || !currentCardWord) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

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

  return (
    <div className="space-y-6">
      {/* Visual Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-900 rounded-3xl p-3.5 sm:p-5 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                {selectedLevel === 'all'
                  ? '전체 어휘 ' + vocabData.length.toLocaleString()
                  : selectedLevel === 'elementary'
                  ? '초등 필수 ' + vocabData.filter(w=>w.level==='elementary').length
                  : selectedLevel === 'middle'
                  ? '중등 핵심 ' + vocabData.filter(w=>w.level==='middle').length.toLocaleString()
                  : '고등 심화 ' + vocabData.filter(w=>w.level==='high').length.toLocaleString()}
              </span>
              <span className="text-[11px] sm:text-xs text-slate-400">
                암기: {levelMemorizedCount}/{levelFilteredWords.length} ({progressPercent}%)
              </span>
            </div>
            <h2 className="text-xl sm:text-3xl font-black mt-2 tracking-tight">
              필수 영단어 스마트 보카장
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl leading-relaxed">
              하루 30단어 루틴(Day 1~40)과 빠른 1열 스캔 리스트로 시선의 피로 없이 초고속 암기하세요.
            </p>
          </div>

        </div>

        {/* Level Tabs Switcher (모바일에서 가로 스크롤 가능하도록 터치 최적화) */}
        <div className="mt-4 pt-3.5 border-t border-slate-800/80 flex flex-wrap items-center gap-2 pb-1">
          <span className="text-[11px] font-semibold text-slate-400 mr-1 flex items-center gap-1 shrink-0">
            <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
            과정:
          </span>
          <button
            onClick={() => {
              setSelectedLevel('elementary');
              setSelectedDay(1);
              setPage(1);
              setCardIndex(0);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
              selectedLevel === 'elementary'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🌱 초등 필수 ({elemCount})
          </button>
          <button
            onClick={() => {
              setSelectedLevel('middle');
              setSelectedDay(1);
              setPage(1);
              setCardIndex(0);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
              selectedLevel === 'middle'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🌿 중등 핵심 ({midCount})
          </button>
          <button
            onClick={() => {
              setSelectedLevel('high');
              setSelectedDay(1);
              setPage(1);
              setCardIndex(0);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
              selectedLevel === 'high'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🎓 고등 심화 ({highCount})
          </button>
          <button
            onClick={() => {
              setSelectedLevel('all');
              setSelectedDay(1);
              setPage(1);
              setCardIndex(0);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
              selectedLevel === 'all'
                ? 'bg-indigo-500 text-white shadow-sm'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
            }`}
          >
            전체 통합 ({vocabData.length})
          </button>
        </div>

        {/* Overall Progress Bar */}
        <div className="mt-4 w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
          <div
            className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* 스텝업 진행률 (레벨별 3단계) */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
        <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">
          단계별 진행 (외운 기준 80% 시 다음 단계解放)
        </div>
        <StepProgressBar
          steps={stepInfos}
          onSelectStep={handleSelectStep}
          accentColor="amber"
          freeMode={freeMode}
          onToggleFreeMode={() => setFreeMode((v) => !v)}
        />
      </div>

      {/* DAY SELECTOR & DAILY GOAL BAR */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-600" />
            <span className="text-xs font-bold text-slate-700 whitespace-nowrap">학습 단위(Day):</span>
            <select
              value={selectedDay}
              onChange={(e) => {
                setSelectedDay(Number(e.target.value));
                setPage(1);
                setCardIndex(0);
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-300 text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500"
            >
              {Array.from({ length: totalDays }, (_, i) => i + 1).map((d) => (
                <option key={d} value={d}>
                  Day {d} (단어 {(d - 1) * dayPageSize + 1} ~ {Math.min(d * dayPageSize, levelFilteredWords.length)})
                </option>
              ))}
              <option value={0}>전체 한꺼번에 보기 ({levelFilteredWords.length}단어)</option>
            </select>
          </div>

          {selectedDay !== 0 && (
            <div className="flex items-center gap-3 text-xs">
              <span className="text-slate-500">
                오늘의 Day {selectedDay} 목표: <strong className="text-emerald-600">{dayMemorizedCount}</strong> / {dayFilteredWords.length}개 암기
              </span>
              <div className="w-24 bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${dayProgressPercent}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Quick Day Chips (First 10 or current window) */}
        {selectedDay !== 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs scrollbar-thin">
            <span className="text-[11px] font-semibold text-slate-400 shrink-0">빠른 이동:</span>
            {Array.from({ length: totalDays }, (_, i) => i + 1).map((d) => {
              const isCurrent = selectedDay === d;
              return (
                <button
                  key={d}
                  onClick={() => {
                    setSelectedDay(d);
                    setCardIndex(0);
                  }}
                  className={`px-2.5 py-1 rounded-lg font-bold shrink-0 transition-all ${
                    isCurrent
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  D{d}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* FILTER & STUDY CONTROLS TOOLBAR (검색창을 독립된 윗줄로 분리) */}
      <div className="bg-white rounded-2xl p-3 sm:p-4 border border-slate-200 shadow-sm space-y-2.5 text-xs">
        {/* 1줄: 검색창 전체 너비 */}
        <div className="relative w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder={`전체 ${vocabData.length.toLocaleString()}단어에서 검색 (단어 또는 뜻)...`}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
              setCardIndex(0);
            }}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => { setSearchQuery(''); setPage(1); setCardIndex(0); }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
            >
              지우기
            </button>
          )}
        </div>
        {isSearching && (
          <div className="text-[11px] font-bold text-indigo-600 px-1">
            검색 결과: {finalFilteredWords.length}개 / 전체 {vocabData.length}개
          </div>
        )}

        {/* 2줄: 필터/뷰모드/가림/액션 */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {/* Memorization Status Filter (미암기/외움) */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold">
              <button
                onClick={() => setFilterStatus('unmemorized')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  filterStatus === 'unmemorized' ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                미암기 ({dayFilteredWords.length - dayMemorizedCount})
              </button>
              <button
                onClick={() => setFilterStatus('memorized')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  filterStatus === 'memorized' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                외움 ({dayMemorizedCount})
              </button>
            </div>

            {/* View Mode Switcher */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold">
              <button
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg transition-all ${
                  viewMode === 'list' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
                title="한눈에 훑어보는 1열 암기 리스트"
              >
                <List className="w-3.5 h-3.5" />
                <span>리스트</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg transition-all ${
                  viewMode === 'grid' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
                title="예문 중심 카드 그리드"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>카드</span>
              </button>
              <button
                onClick={() => {
                  setViewMode('card');
                  setIsCardFlipped(false);
                }}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg transition-all ${
                  viewMode === 'card' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
                title="플래시카드 암기 테스트"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>플래시</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Smart Blind Masking Toggle */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold">
              <button
                onClick={() => setHideMode('none')}
                className={`px-2 py-1 rounded-lg transition-all ${
                  hideMode === 'none' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
                }`}
                title="모두 표시"
              >
                기본
              </button>
              <button
                onClick={() => setHideMode('meaning')}
                className={`flex items-center gap-1 px-2 py-1 rounded-lg transition-all ${
                  hideMode === 'meaning' ? 'bg-amber-500 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="한글 뜻을 블러 처리하여 능동적으로 회상합니다"
              >
                <EyeOff className="w-3 h-3" />
                <span>뜻 가림</span>
              </button>
              <button
                onClick={() => setHideMode('word')}
                className={`flex items-center gap-1 px-2 py-1 rounded-lg transition-all ${
                  hideMode === 'word' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="영단어를 블러 처리하여 뜻을 보고 스펠링을 회상합니다"
              >
                <EyeOff className="w-3 h-3" />
                <span>단어 가림</span>
              </button>
            </div>

            {/* Day/필터 전체 단어 연속 낭독 */}
            {finalFilteredWords.length > 0 && (
              <button
                onClick={handleToggleAutoPlay}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  isAutoPlaying
                    ? 'bg-rose-600 text-white border-rose-600 animate-pulse shadow-sm'
                    : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
                }`}
                title="현재 보이는 단어 목록을 원어민 발음으로 연속 재생합니다 (1.8초 간격)"
              >
                {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Headphones className="w-3.5 h-3.5" />}
                <span>
                  {isAutoPlaying ? `정지 (${autoPlayIndex + 1}/${finalFilteredWords.length})` : '전체 낭독'}
                </span>
              </button>
            )}

            {/* Expand/Collapse All Sentences (in List Mode) */}
            {viewMode === 'list' && (
              <button
                onClick={() => setExpandAllSentences(!expandAllSentences)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  expandAllSentences
                    ? 'bg-slate-800 text-white border-slate-800'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {expandAllSentences ? '예문 접기' : '예문 펼침'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* MODE 1: STREAMLINED VERTICAL MEMORIZATION LIST (OPTION A) */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          {pagedWords.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-400 text-sm font-semibold">
              검색 조건에 맞는 단어가 없습니다.
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100 overflow-hidden">
              {pagedWords.map((item, index) => {
                const isMem = memorizedIds.includes(item.id);
                const isRevealed = revealedIds[item.id];
                const isSentenceOpen = expandAllSentences || expandedSentenceIds[item.id];

                const shouldBlurMeaning = hideMode === 'meaning' && !isRevealed;
                const shouldBlurWord = hideMode === 'word' && !isRevealed;

                // 연속 낭독 중 현재 재생 중인 단어인지 (전체 목록 기준 인덱스)
                const globalIndex = (selectedDay !== 0 ? (selectedDay - 1) * dayPageSize : (page - 1) * pageSize) + index;
                const isAutoCurrent = isAutoPlaying && autoPlayIndex === globalIndex;

                return (
                  <div
                    key={item.id}
                    className={`transition-colors duration-150 ${
                      isAutoCurrent
                        ? 'ring-2 ring-inset ring-indigo-500 bg-indigo-50/40'
                        : isMem
                          ? 'bg-emerald-50/20'
                          : 'hover:bg-slate-50/80'
                    }`}
                  >
                    {/* Main Row: 1-Line on sm+, 2-Line (word / meaning) on mobile */}
                    <div className="p-3.5 sm:p-4 flex items-center justify-between gap-2.5 sm:gap-4">
                      {/* Left: Checkbox + Number + English Word (+ meaning 2nd line on mobile) */}
                      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                        <button
                          onClick={() => toggleMemorized(item.id)}
                          className={`p-1 rounded-lg transition-colors shrink-0 ${
                            isMem ? 'text-emerald-600' : 'text-slate-300 hover:text-slate-500'
                          }`}
                          title={isMem ? '외운 단어 (클릭 시 미암기 변경)' : '미암기 (클릭 시 외움 표시)'}
                          aria-label={isMem ? '외운 단어 표시 해제' : '외운 단어로 표시'}
                        >
                          <CheckCircle2 className={`w-5 h-5 ${isMem ? 'fill-emerald-100' : ''}`} />
                        </button>

                        <span className="text-xs font-semibold text-slate-300 w-6 shrink-0 text-right">
                          {(selectedDay > 0 ? (selectedDay - 1) * dayPageSize : 0) + index + 1}
                        </span>

                        <div className="flex flex-col min-w-0 flex-1">
                          <div className="flex items-center gap-2 min-w-0">
                            <button
                              onClick={() => onSpeak(item.word)}
                              aria-label={`${item.word} 발음 듣기`}
                              className={`p-1 rounded-lg transition-colors shrink-0 ${
                                isPlaying && playingText === item.word
                                  ? 'text-white bg-indigo-600'
                                  : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'
                              }`}
                              title="발음 듣기"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>

                            <div
                              onClick={() => hideMode === 'word' && toggleReveal(item.id)}
                              className={`text-lg sm:text-xl font-black tracking-tight select-text transition-all truncate ${
                                isMem ? 'text-slate-600' : 'text-slate-900'
                              } ${
                                shouldBlurWord
                                  ? 'blur-sm select-none cursor-pointer bg-slate-100 px-2 rounded text-transparent hover:blur-none hover:text-slate-900'
                                  : ''
                              }`}
                              title={shouldBlurWord ? '클릭하여 영단어 확인' : item.word}
                            >
                              {item.word}
                            </div>

                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 shrink-0">
                              {item.partOfSpeech}
                            </span>
                          </div>

                          {/* Korean Meaning: 2nd line on mobile so it never overlaps the word */}
                          <div
                            onClick={() => hideMode === 'meaning' && toggleReveal(item.id)}
                            className={`sm:hidden mt-0.5 text-xs font-bold leading-snug transition-all ${
                              isMem ? 'text-emerald-700' : 'text-indigo-700'
                            } ${
                              shouldBlurMeaning
                                ? 'blur-sm select-none cursor-pointer bg-slate-100 px-2 py-0.5 rounded text-transparent hover:blur-none hover:text-indigo-700'
                                : ''
                            }`}
                            title={shouldBlurMeaning ? '클릭하여 뜻 확인' : ''}
                          >
                            {item.meaning}
                          </div>
                        </div>
                      </div>

                      {/* Right: Korean Meaning (sm+) + Sentence Accordion Toggle */}
                      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <div
                          onClick={() => hideMode === 'meaning' && toggleReveal(item.id)}
                          className={`hidden sm:block text-sm sm:text-base font-bold text-right transition-all ${
                            isMem ? 'text-emerald-700' : 'text-indigo-700'
                          } ${
                            shouldBlurMeaning
                              ? 'blur-sm select-none cursor-pointer bg-slate-100 px-2 py-0.5 rounded text-transparent hover:blur-none hover:text-indigo-700'
                              : ''
                          }`}
                          title={shouldBlurMeaning ? '클릭하여 뜻 확인' : ''}
                        >
                          {item.meaning}
                        </div>

                        <button
                          onClick={() => toggleSentence(item.id)}
                          className={`p-1.5 rounded-lg border transition-all text-xs font-semibold flex items-center gap-1 ${
                            isSentenceOpen
                              ? 'bg-slate-100 border-slate-300 text-slate-700'
                              : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700 hover:border-slate-300'
                          }`}
                          title="예문 보기/접기"
                          aria-label={isSentenceOpen ? '예문 접기' : '예문 보기'}
                        >
                          <span className="hidden sm:inline text-[11px]">예문</span>
                          {isSentenceOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>

                    {/* Accordion Example Sentence */}
                    {isSentenceOpen && (
                      <div className="px-4 py-3 bg-slate-50/80 border-t border-slate-100 text-xs sm:text-sm pl-12 sm:pl-16 space-y-1 animate-fadeIn">
                        <div className="flex items-start gap-2 text-slate-800 font-semibold leading-relaxed">
                          <span className="text-indigo-500 font-bold shrink-0">EX</span>
                          <p>{item.exampleSentence}</p>
                        </div>
                        <p className="text-slate-500 text-xs pl-6">{item.exampleKorean}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Full-view Pagination if Day is 0 or searching */}
          {(selectedDay === 0 || isSearching) && (
            <div className="flex items-center justify-center gap-2 pt-3">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-600 disabled:opacity-40 hover:bg-slate-50"
              >
                이전 페이지
              </button>
              <span className="text-xs font-bold text-slate-700 px-3">
                {page} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-600 disabled:opacity-40 hover:bg-slate-50"
              >
                다음 페이지
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: COMPACT CARD GRID */}
      {viewMode === 'grid' && (
        <div className="space-y-6">
          {pagedWords.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-400 text-sm font-semibold">
              검색 조건에 맞는 단어가 없습니다.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {pagedWords.map((item) => {
                const isMem = memorizedIds.includes(item.id);
                const isRevealed = revealedIds[item.id];
                const shouldBlurMeaning = hideMode === 'meaning' && !isRevealed;
                const shouldBlurWord = hideMode === 'word' && !isRevealed;

                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                      isMem
                        ? 'bg-emerald-50/30 border-emerald-200/80 hover:border-emerald-300'
                        : 'bg-white border-slate-200/80 hover:border-indigo-300 hover:shadow-md'
                    }`}
                  >
                    <div>
                      {/* Top Action Row */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-500">
                          {item.partOfSpeech}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => onSpeak(item.word)}
                            aria-label={`${item.word} 발음 듣기`}
                            className={`p-1.5 rounded-lg transition-colors ${
                              isPlaying && playingText === item.word
                                ? 'text-white bg-indigo-600'
                                : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'
                            }`}
                            title="발음 듣기"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => toggleMemorized(item.id)}
                            className={`p-1.5 rounded-lg transition-colors ${
                              isMem ? 'text-emerald-600' : 'text-slate-300 hover:text-slate-500'
                            }`}
                            title={isMem ? '외운 단어' : '외우기'}
                          >
                            <CheckCircle2 className={`w-4 h-4 ${isMem ? 'fill-emerald-100' : ''}`} />
                          </button>
                        </div>
                      </div>

                      {/* English Word */}
                      <div
                        onClick={() => hideMode === 'word' && toggleReveal(item.id)}
                        className={`text-xl font-black text-slate-900 tracking-tight break-words ${
                          shouldBlurWord
                            ? 'blur-sm select-none cursor-pointer bg-slate-100 px-2 rounded text-transparent hover:blur-none hover:text-slate-900'
                            : ''
                        }`}
                        title={item.word}
                      >
                        {item.word}
                      </div>

                      {/* Korean Meaning */}
                      <div
                        onClick={() => hideMode === 'meaning' && toggleReveal(item.id)}
                        className={`mt-2 text-sm font-bold text-indigo-700 transition-all ${
                          shouldBlurMeaning
                            ? 'blur-sm select-none cursor-pointer bg-slate-100 px-2 py-0.5 rounded text-transparent hover:blur-none hover:text-indigo-700'
                            : ''
                        }`}
                        title={shouldBlurMeaning ? '클릭하여 뜻 확인' : ''}
                      >
                        {item.meaning}
                      </div>

                      {/* Example Sentence */}
                      <div className="mt-3 pt-2.5 border-t border-slate-100 text-xs">
                        <p className="font-semibold text-slate-700 leading-snug">{item.exampleSentence}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{item.exampleKorean}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* MODE 3: FLASHCARD TEST WITH KEYBOARD SHORTCUTS */}
      {viewMode === 'card' && currentCardWord && (
        <div className="max-w-xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 px-2 font-medium">
            <span>
              카드 {cardIndex + 1} / {finalFilteredWords.length}
            </span>
            <span className="text-emerald-600 font-bold">
              외운 단어: {dayMemorizedCount} / {dayFilteredWords.length}
            </span>
          </div>

          <div
            onClick={() => setIsCardFlipped(!isCardFlipped)}
            className={`min-h-[280px] p-8 rounded-3xl border text-center flex flex-col justify-between cursor-pointer transition-all duration-300 shadow-md ${
              memorizedIds.includes(currentCardWord.id)
                ? 'bg-emerald-50/50 border-emerald-200'
                : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-lg'
            }`}
          >
            <div className="flex justify-between items-center text-xs">
              <span className="px-2.5 py-1 rounded-full bg-slate-100 font-semibold text-slate-600">
                {currentCardWord.partOfSpeech}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMemorized(currentCardWord.id);
                }}
                className={`flex items-center gap-1 px-3 py-1 rounded-full font-bold transition-colors ${
                  memorizedIds.includes(currentCardWord.id)
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{memorizedIds.includes(currentCardWord.id) ? '외움' : '외우기 [M]'}</span>
              </button>
            </div>

            <div className="my-6">
              <h3 className="text-4xl font-black text-slate-900 tracking-tight break-words">
                {currentCardWord.word}
              </h3>

              {isCardFlipped ? (
                <div className="mt-4 animate-fadeIn">
                  <p className="text-2xl font-bold text-indigo-600">{currentCardWord.meaning}</p>
                  <div className="mt-3 text-xs text-slate-600">
                    <p className="font-semibold text-slate-800">{currentCardWord.exampleSentence}</p>
                    <p className="text-slate-400 mt-0.5">{currentCardWord.exampleKorean}</p>
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-xs font-semibold text-slate-400">
                  클릭하거나 [Space]를 눌러 뜻 확인
                </p>
              )}
            </div>

            <div className="flex justify-center" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => onSpeak(currentCardWord.word)}
                aria-label={`${currentCardWord.word} 발음 듣기`}
                className={`p-3 rounded-2xl transition-colors ${
                  isPlaying && playingText === currentCardWord.word
                    ? 'bg-indigo-600 text-white'
                    : 'bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white'
                }`}
                title="발음 듣기 [S]"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              onClick={() => {
                setIsCardFlipped(false);
                setCardIndex((i) => (i - 1 + finalFilteredWords.length) % finalFilteredWords.length);
              }}
              className="flex-1 py-3 rounded-2xl bg-white border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50"
            >
              ← 이전 [←]
            </button>
            <button
              onClick={() => setIsCardFlipped(!isCardFlipped)}
              className="px-5 py-3 rounded-2xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200"
            >
              {isCardFlipped ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
            <button
              onClick={() => {
                setIsCardFlipped(false);
                setCardIndex((i) => (i + 1) % finalFilteredWords.length);
              }}
              className="flex-1 py-3 rounded-2xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 shadow-md shadow-indigo-100"
            >
              다음 [→]
            </button>
          </div>

          {/* Keyboard shortcut tips */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-slate-400 pt-2">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded font-mono text-[10px]">Space</kbd> 뜻/예문 토글
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded font-mono text-[10px]">1</kbd> 모름
              <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded font-mono text-[10px]">2</kbd> 애매함
              <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded font-mono text-[10px]">3</kbd> 외움
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded font-mono text-[10px]">R</kbd> 발음 듣기
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded font-mono text-[10px]">← / →</kbd> 이전/다음
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
