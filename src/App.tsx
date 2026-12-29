import React, { useState, useMemo, useEffect, useCallback, useRef, Suspense, lazy } from 'react';
import { allChapters } from './data/allChapters';
import { QuizQuestion } from './types';
import { Header } from './components/common/Header';
import { UnitDetail } from './components/chapter/UnitDetail';
import { SentenceCard } from './components/study/SentenceCard';
import { SentenceList } from './components/study/SentenceList';
import { StudyTabs, StudyTab } from './components/study/StudyTabs';
import { StudyMobileHeader } from './components/study/StudyMobileHeader';
import { QuizSection } from './components/quiz/QuizSection';
import { OverviewView } from './components/chapter/OverviewView';
import { BookmarksView } from './components/chapter/BookmarksView';
import { CurriculumView } from './components/chapter/CurriculumView';
import { SidebarTree } from './components/navigation/SidebarTree';
import { BottomNav } from './components/common/BottomNav';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { SkeletonCard } from './components/common/SkeletonCard';
import { OnboardingModal } from './components/common/OnboardingModal';
import { InstallBanner, BeforeInstallPromptEvent } from './components/common/InstallBanner';
import { ReviewView } from './components/review/ReviewView';
import { DictationSection } from './components/study/DictationSection';
import { StudyStatsWidget } from './components/stats/StudyStatsWidget';
import { HomeView } from './components/home/HomeView';
import { useSpeech } from './hooks/useSpeech';
import { useStorage } from './hooks/useStorage';
import { useReview } from './hooks/useReview';
import { useStudyStats } from './hooks/useStudyStats';
import { useSrsWords } from './hooks/useSrsWords';
import { getDueSrsWords, getSrsWordId } from './utils/srs';
import { LEARNING_META } from './utils/learningMeta';
import { CurriculumPlanId, getCurriculumDayForUnit } from './utils/curriculum';
import { BEFORE_INSTALL_PROMPT_EVENT } from './utils/pwa';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

// 무거운 탭 지연 로딩 (초기 번들 경량화): 홈 진입 시 바로 로드되지 않음
const OpicView = lazy(() => import('./components/opic/OpicView').then((m) => ({ default: m.OpicView })));
const ListeningView = lazy(() => import('./components/listening/ListeningView').then((m) => ({ default: m.ListeningView })));
const ReadingView = lazy(() => import('./components/reading/ReadingView').then((m) => ({ default: m.ReadingView })));
const VocabView = lazy(() => import('./components/vocab/VocabView').then((m) => ({ default: m.VocabView })));
const SearchView = lazy(() => import('./components/search/SearchView').then((m) => ({ default: m.SearchView })));

const EMPTY_STORED_MODULE_COUNTS = { vocab: 0, opic: 0, listening: 0, reading: 0 };

export const App: React.FC = () => {
  // 새로고침해도 마지막 화면 유지: 현재 탭을 localStorage에 저장
  type View = 'home' | 'study' | 'bookmarks' | 'overview' | 'vocab' | 'curriculum' | 'review' | 'search' | 'opic' | 'listening' | 'reading';
  const [currentView, setCurrentView] = useState<View>(() => {
    try {
      const saved = localStorage.getItem('kang_view');
      if (saved && ['home', 'study', 'bookmarks', 'overview', 'vocab', 'curriculum', 'review', 'search', 'opic', 'listening', 'reading'].includes(saved)) {
        return saved as View;
      }
    } catch { /* ignore */ }
    return 'home';
  });
  useEffect(() => {
    try { localStorage.setItem('kang_view', currentView); } catch { /* ignore */ }
  }, [currentView]);

  // 커리큘럼에서 '단어 Day N' 클릭 시 단어장 해당 Day로 바로 진입하기 위한 상태
  const [vocabDay, setVocabDay] = useState<number | null>(null);
  const [curriculumPlanId, setCurriculumPlanId] = useState<CurriculumPlanId>('4weeks');
  const [activeSentenceId, setActiveSentenceId] = useState<string | null>(null);
  const [studyTab, setStudyTab] = useState<StudyTab>('concept');
  const [sentenceDetailOpen, setSentenceDetailOpen] = useState(false);
  const [studyTreeOpen, setStudyTreeOpen] = useState(false);
  const previousStudyUnitRef = useRef<string | null>(null);
  const mainRef = useRef<HTMLElement>(null);
  const shouldFocusMainRef = useRef(false);

  const { speak, stop, isPlaying, currentText, rate, setRate, isAutoPlaying, autoPlayIndex, startAutoPlay } = useSpeech();
  const {
    schedule: reviewSchedule,
    registerReview,
    completeReview,
    removeReview,
    getReviewInfo,
    dueReviewIds,
    dueCount: dueReviewCount,
  } = useReview();
  const { words: srsWords, addWord: addSrsWord, removeWord: removeSrsWord } = useSrsWords();
  const {
    addStudySeconds,
    todayPercent,
    dailyGoalMinutes,
    setDailyGoalMinutes,
    streak,
    weekDays,
    previousWeekSeconds,
    totalSeconds,
  } = useStudyStats();
  const {
    bookmarks,
    completedSentences,
    wrongQuizzes,
    lastStudy,
    setLastStudy,
    toggleBookmark,
    toggleSentenceComplete,
    markQuizComplete,
    markQuizWrong,
    clearQuizWrong,
    isBookmarked,
    isCompleted,
  } = useStorage();

  // 마지막으로 학습하던 유닛에서 이어서 시작 (localStorage에 저장해 새로고침 후에도 유지)
  const [selectedChapterId, setSelectedChapterId] = useState<string>(() => {
    try {
      return localStorage.getItem('kang_chapter') || lastStudy?.chapterId || 'chapter-01';
    } catch {
      return lastStudy?.chapterId ?? 'chapter-01';
    }
  });
  const [selectedUnitId, setSelectedUnitId] = useState<string>(() => {
    try {
      return localStorage.getItem('kang_unit') || lastStudy?.unitId || 'unit-01';
    } catch {
      return lastStudy?.unitId ?? 'unit-01';
    }
  });

  useEffect(() => {
    if (!shouldFocusMainRef.current) return;
    shouldFocusMainRef.current = false;
    mainRef.current?.focus({ preventScroll: true });
  }, [currentView, selectedChapterId, selectedUnitId, vocabDay]);

  useEffect(() => {
    try { localStorage.setItem('kang_chapter', selectedChapterId); } catch { /* ignore */ }
  }, [selectedChapterId]);
  useEffect(() => {
    try { localStorage.setItem('kang_unit', selectedUnitId); } catch { /* ignore */ }
  }, [selectedUnitId]);

  // 학습 뷰에 머무는 동안 현재 위치를 '마지막 학습 위치'로 기록
  useEffect(() => {
    if (currentView === 'study') {
      setLastStudy({ chapterId: selectedChapterId, unitId: selectedUnitId });
    }
  }, [currentView, selectedChapterId, selectedUnitId, setLastStudy]);

  // 학습 시간 기록: study/review/vocab 뷰에 머무는 동안 10초마다 10초씩 가산
  useEffect(() => {
    if (currentView !== 'study' && currentView !== 'review' && currentView !== 'vocab') return;
    const timer = setInterval(() => addStudySeconds(10), 10000);
    return () => clearInterval(timer);
  }, [currentView, addStudySeconds]);

  // 북마크 토글 시 SRS 복습 일정 연동 (추가: 1일 후 복습 등록, 해제: 일정 제거)
  const handleToggleBookmark = (id: string) => {
    if (isBookmarked(id)) {
      removeReview(id);
    } else {
      registerReview(id);
    }
    toggleBookmark(id);
  };

  // 오답 등록 시 SRS 복습 일정 등록, 오답 제거 시 일정 제거
  const handleMarkQuizWrong = (id: string) => {
    markQuizWrong(id);
    registerReview(id);
  };
  const handleClearQuizWrong = (id: string) => {
    clearQuizWrong(id);
    removeReview(id);
  };

  const handleAddToSRS = useCallback((word: string, meaning: string) => {
    addSrsWord(word, meaning);
    registerReview(getSrsWordId(word));
    return true;
  }, [addSrsWord, registerReview]);

  // 다크 모드 (저장된 테마 우선, 없으면 OS 설정 따름)
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('kang_theme');
      if (saved) return saved === 'dark';
    } catch {
      /* ignore */
    }
    return typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('kang_theme', isDark ? 'dark' : 'light');
    } catch {
      /* ignore */
    }
  }, [isDark]);

  // 첫 방문 온보딩 모달
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    try {
      return !localStorage.getItem('kang_onboarded');
    } catch {
      return false;
    }
  });
  const closeOnboarding = useCallback(() => {
    try {
      localStorage.setItem('kang_onboarded', '1');
    } catch {
      /* ignore */
    }
    setShowOnboarding(false);
  }, []);

  // PWA 설치 유도 배너
  const isIOS = /iP(hone|ad|od)/.test(window.navigator.userAgent);
  const [deferredPrompt, setDeferredPpt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia?.('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    let dismissed = false;
    try {
      dismissed = !!localStorage.getItem('kang_install_dismissed');
    } catch {
      /* ignore */
    }
    if (isStandalone || dismissed) return;

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPpt(e as BeforeInstallPromptEvent);
      setShowInstallBanner(true);
    };
    window.addEventListener(BEFORE_INSTALL_PROMPT_EVENT, handler);
    // beforeinstallprompt를 지원하지 않는 환경(iOS Safari 등)에서는 안내 배너만 노출
    if (isIOS) setShowInstallBanner(true);
    return () => window.removeEventListener(BEFORE_INSTALL_PROMPT_EVENT, handler);
  }, [isIOS]);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    setDeferredPpt(null);
    setShowInstallBanner(false);
  };

  const dismissInstallBanner = () => {
    try {
      localStorage.setItem('kang_install_dismissed', '1');
    } catch {
      /* ignore */
    }
    setShowInstallBanner(false);
  };

  const currentChapter = useMemo(() => {
    return allChapters.find((c) => c.id === selectedChapterId) || allChapters[0];
  }, [selectedChapterId]);

  const changeView = (view: View, day: number | null = null) => {
    stop();
    shouldFocusMainRef.current = true;
    setVocabDay(day);
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  // 다른 유닛/챕터로 이동할 때 화면을 맨 위로 올리는 공통 핸들러
  const goToUnit = (chapId: string, unitId: string) => {
    stop();
    shouldFocusMainRef.current = true;
    setVocabDay(null);
    setSelectedChapterId(chapId);
    setSelectedUnitId(unitId);
    setStudyTab('concept');
    setSentenceDetailOpen(false);
    setStudyTreeOpen(false);
    setCurrentView('study');
    window.scrollTo(0, 0);
  };

  // Current Unit
  const currentUnit = useMemo(() => {
    return currentChapter.units.find((u) => u.id === selectedUnitId) || currentChapter.units[0];
  }, [currentChapter, selectedUnitId]);

  const currentStudyDay = useMemo(
    () => getCurriculumDayForUnit(curriculumPlanId, currentUnit.id),
    [curriculumPlanId, currentUnit],
  );

  // All sentences across all 14 chapters
  const allSentences = useMemo(() => {
    return allChapters.flatMap((c) => c.units.flatMap((u) => u.sentences));
  }, [allChapters]);

  const grammarDoneCount = useMemo(
    () => allSentences.filter((sentence) => completedSentences.includes(sentence.id)).length,
    [allSentences, completedSentences],
  );
  const [storedModuleCounts, setStoredModuleCounts] = useState(EMPTY_STORED_MODULE_COUNTS);
  useEffect(() => {
    let active = true;
    import('./utils/storedModuleCounts')
      .then(({ getStoredModuleCounts }) => {
        if (active) setStoredModuleCounts(getStoredModuleCounts());
      })
      .catch(() => {
        if (active) setStoredModuleCounts(EMPTY_STORED_MODULE_COUNTS);
      });
    return () => { active = false; };
  }, [currentView]);

  // 챕터-유닛을 일렬로 펼친 목록 (이전/다음 유닛 이동용)
  const flatUnits = useMemo(() => {
    return allChapters.flatMap((c) =>
      c.units.map((u) => ({ chapterId: c.id, chapterNumber: c.chapterNumber, unit: u }))
    );
  }, []);

  const currentFlatIndex = useMemo(() => {
    return flatUnits.findIndex((f) => f.chapterId === selectedChapterId && f.unit.id === selectedUnitId);
  }, [flatUnits, selectedChapterId, selectedUnitId]);

  const prevUnit = currentFlatIndex > 0 ? flatUnits[currentFlatIndex - 1] : null;
  const nextUnit = currentFlatIndex >= 0 && currentFlatIndex < flatUnits.length - 1 ? flatUnits[currentFlatIndex + 1] : null;

  // 커리큘럼 '이어서 학습하기' 배너에 표시할 라벨
  const lastStudyLabel = useMemo(() => {
    if (!lastStudy) return null;
    const ch = allChapters.find((c) => c.id === lastStudy.chapterId);
    const un = ch?.units.find((u) => u.id === lastStudy.unitId);
    if (!ch || !un) return null;
    return {
      chapterId: ch.id,
      unitId: un.id,
      label: `CH ${String(ch.chapterNumber).padStart(2, '0')} · U${String(un.unitNumber).padStart(2, '0')} ${un.title}`,
    };
  }, [lastStudy]);

  const resumeStudyLabel = useMemo(() => {
    if (!lastStudy) return null;
    const day = getCurriculumDayForUnit(curriculumPlanId, lastStudy.unitId);
    return day ? `Day ${String(day.dayNumber).padStart(2, '0')} · ${day.title}` : lastStudyLabel?.label ?? null;
  }, [lastStudy, curriculumPlanId, lastStudyLabel]);

  // 현재 유닛의 예문 완료 수/진행률
  const unitCompletedCount = currentUnit.sentences.filter((s) => completedSentences.includes(s.id)).length;
  const unitProgressPercent = currentUnit.sentences.length > 0
    ? Math.round((unitCompletedCount / currentUnit.sentences.length) * 100)
    : 0;

  useEffect(() => {
    if (previousStudyUnitRef.current === currentUnit.id) return;
    previousStudyUnitRef.current = currentUnit.id;
    const nextSentence = currentUnit.sentences.find((sentence) => !completedSentences.includes(sentence.id)) ?? currentUnit.sentences[0];
    setActiveSentenceId(nextSentence?.id ?? null);
  }, [currentUnit, completedSentences]);

  const activeSentenceIndex = Math.max(0, currentUnit.sentences.findIndex((sentence) => sentence.id === activeSentenceId));
  const activeSentence = currentUnit.sentences[activeSentenceIndex] ?? currentUnit.sentences[0];

  const openSentenceDetail = (sentenceId: string) => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setActiveSentenceId(sentenceId);
    setStudyTab('sentences');
    setSentenceDetailOpen(true);
    setStudyTreeOpen(false);
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const closeSentenceDetail = () => {
    const sentenceId = activeSentenceId;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setSentenceDetailOpen(false);
    requestAnimationFrame(() => {
      const row = sentenceId ? document.getElementById(`sentence-row-${sentenceId}`) : null;
      row?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      row?.focus({ preventScroll: true });
    });
  };

  const handleStudyTabChange = (tab: StudyTab) => {
    setStudyTab(tab);
    setSentenceDetailOpen(false);
    setStudyTreeOpen(false);
  };

  const handleCompleteAndNext = (sentenceId: string) => {
    if (!completedSentences.includes(sentenceId)) toggleSentenceComplete(sentenceId);
    const index = currentUnit.sentences.findIndex((sentence) => sentence.id === sentenceId);
    const nextSentence = currentUnit.sentences[index + 1];
    if (nextSentence) {
      openSentenceDetail(nextSentence.id);
    } else {
      closeSentenceDetail();
    }
  };

  useEffect(() => {
    if (!sentenceDetailOpen || studyTab !== 'sentences' || !activeSentenceId) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(`sentence-${activeSentenceId}`)?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [activeSentenceId, sentenceDetailOpen, studyTab]);

  // 북마크 복습 모아듣기 핸들러
  const handleToggleAutoPlayBookmarks = () => {
    if (isAutoPlaying) {
      stop();
    } else {
      startAutoPlay(bookmarkedSentenceObjects.map((s) => s.sentence));
    }
  };

  // 오답 노트: 틀린 퀴즈 객체 + 해당 챕터 정보
  const wrongQuizItems = useMemo(() => {
    const items: { quiz: QuizQuestion; chapterId: string }[] = [];
    wrongQuizzes.forEach((qid) => {
      for (const f of flatUnits) {
        const q = f.unit.quizzes.find((qq) => qq.id === qid);
        if (q) {
          items.push({ quiz: q, chapterId: f.chapterId });
          break;
        }
      }
    });
    return items;
  }, [wrongQuizzes, flatUnits]);

  // Bookmarked sentence objects
  const bookmarkedSentenceObjects = useMemo(() => {
    return allSentences.filter((s) => bookmarks.includes(s.id));
  }, [allSentences, bookmarks]);

  // SRS 오늘 복습 예정인 항목 (문장 + 오답 퀴즈)
  const dueIds = useMemo(() => new Set(dueReviewIds()), [dueReviewIds, reviewSchedule]);
  const dueSentences = useMemo(() => {
    return allSentences.filter((s) => dueIds.has(s.id));
  }, [allSentences, dueIds]);
  const dueWrongQuizzes = useMemo(() => {
    return wrongQuizItems.filter((w) => dueIds.has(w.quiz.id));
  }, [wrongQuizItems, dueIds]);
  const dueSrsWords = useMemo(() => getDueSrsWords(srsWords, dueIds), [srsWords, dueIds]);
  const srsAddedWords = useMemo(() => new Set(srsWords.map((item) => item.word.toLowerCase())), [srsWords]);
  const handleToggleSRS = useCallback((word: string, meaning: string) => {
    const normalized = word.toLowerCase();
    if (srsAddedWords.has(normalized)) {
      removeSrsWord(normalized);
      removeReview(getSrsWordId(normalized));
      return false;
    }
    addSrsWord(normalized, meaning);
    registerReview(getSrsWordId(normalized));
    return true;
  }, [srsAddedWords, removeSrsWord, removeReview, addSrsWord, registerReview]);

  // 전역 검색용 데이터 (문장/퀴즈에 챕터·유닛 정보 부착)
  const searchableSentences = useMemo(() => {
    return allChapters.flatMap((c) =>
      c.units.flatMap((u) =>
        u.sentences.map((s) => ({
          ...s,
          chapterId: c.id,
          chapterNumber: c.chapterNumber,
          unitNumber: u.unitNumber,
        }))
      )
    );
  }, []);
  const searchableQuizzes = useMemo(() => {
    return flatUnits.flatMap((f) =>
      f.unit.quizzes.map((q) => ({
        quiz: q,
        chapterId: f.chapterId,
        unitId: f.unit.id,
        chapterNumber: f.chapterNumber,
        unitNumber: f.unit.unitNumber,
      }))
    );
  }, [flatUnits]);

  // Completed sentence count per unit
  const completedSentencesCount = useMemo(() => {
    const map: Record<string, number> = {};
    allChapters.forEach((c) => {
      c.units.forEach((u) => {
        map[u.id] = u.sentences.filter((s) => completedSentences.includes(s.id)).length;
      });
    });
    return map;
  }, [allChapters, completedSentences]);

  // 유닛 전체 예문 연속 낭독(쉐도잉 플레이어) 핸들러
  const handleToggleAutoPlayUnit = () => {
    if (isAutoPlaying) {
      stop();
    } else {
      const sentenceTexts = currentUnit.sentences.map((s) => s.sentence);
      startAutoPlay(sentenceTexts);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas pb-24 font-sans text-ink lg:pb-10">
      <Header
        currentView={currentView}
        onViewChange={(v) => changeView(v)}
        dueReviewCount={dueReviewCount}
        rate={rate}
        onRateChange={setRate}
        isDark={isDark}
        onToggleDark={() => setIsDark((v) => !v)}
        onResumeStudy={lastStudyLabel ? () => goToUnit(lastStudyLabel.chapterId, lastStudyLabel.unitId) : undefined}
        resumeLabel={resumeStudyLabel}
      />

      {currentView === 'study' && (
        <StudyMobileHeader
          mode={studyTab === 'sentences' && sentenceDetailOpen ? 'detail' : 'overview'}
          weekNumber={currentStudyDay?.weekNumber ?? 1}
          dayNumber={currentStudyDay?.dayNumber ?? 1}
          unitTitle={currentUnit.title}
          sentenceIndex={activeSentenceIndex}
          sentenceCount={currentUnit.sentences.length}
          treeOpen={studyTreeOpen}
          onBack={studyTab === 'sentences' && sentenceDetailOpen ? closeSentenceDetail : () => changeView('curriculum')}
          onToggleTree={() => setStudyTreeOpen((open) => !open)}
          rate={rate}
          onRateChange={setRate}
          isDark={isDark}
          onToggleDark={() => setIsDark((value) => !value)}
        />
      )}

      <main ref={mainRef} tabIndex={-1} className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <ErrorBoundary key={currentView}>
          <div className="animate-page-in">
        {currentView === 'home' && (
          <div className="space-y-6 sm:space-y-8">
            <HomeView
              onViewChange={(v) => changeView(v)}
              onResumeStudy={lastStudyLabel ? () => goToUnit(lastStudyLabel.chapterId, lastStudyLabel.unitId) : undefined}
              resumeLabel={resumeStudyLabel}
              resumeProgressText={`예문 ${unitCompletedCount}/${currentUnit.sentences.length} 완료 · 진행률 ${unitProgressPercent}%`}
              todayPercent={todayPercent}
              streak={streak}
              moduleProgress={{
                grammar: { done: grammarDoneCount, total: allSentences.length },
                vocab: { done: storedModuleCounts.vocab, total: LEARNING_META.vocab.total },
                opic: { done: storedModuleCounts.opic, total: LEARNING_META.opic.total },
                listening: { done: storedModuleCounts.listening, total: LEARNING_META.listening.songs },
                reading: { done: storedModuleCounts.reading, total: LEARNING_META.reading.total },
              }}
            />
            <StudyStatsWidget
              dailyGoalMinutes={dailyGoalMinutes}
              onChangeGoal={setDailyGoalMinutes}
              weekDays={weekDays}
              previousWeekSeconds={previousWeekSeconds}
              totalSeconds={totalSeconds}
              dueReviewCount={dueReviewCount}
              bookmarkCount={bookmarks.length}
              onOpenReview={() => changeView('review')}
              onOpenBookmarks={() => changeView('bookmarks')}
            />
          </div>
        )}

        {/* VIEW 0-1: 문법 길라잡이 커리큘럼 (홈에서 진입) */}
        {currentView === 'curriculum' && (
          <CurriculumView
            onSelectUnit={goToUnit}
            lastStudy={lastStudyLabel}
            onShowHelp={() => setShowOnboarding(true)}
            onOpenVocabDay={(dayNumber) => changeView('vocab', dayNumber)}
            activePlanId={curriculumPlanId}
            onActivePlanChange={setCurriculumPlanId}
          />
        )}

        {/* VIEW 1: Unit Study with Sidebar Tree */}
        {currentView === 'study' && (
          <div className="mx-auto flex w-full max-w-[1320px] flex-col items-start justify-center gap-6 lg:flex-row">
            <SidebarTree
              selectedUnitId={selectedUnitId}
              onSelectUnit={goToUnit}
              completedSentencesCount={completedSentencesCount}
              planId={curriculumPlanId}
              isMobileOpen={studyTreeOpen}
              onMobileOpenChange={setStudyTreeOpen}
              showMobileSummary={false}
            />

            <div className="w-full min-w-0 flex-1 space-y-5 lg:max-w-[900px]">
              <StudyTabs
                activeTab={studyTab}
                sentenceCount={currentUnit.sentences.length}
                onChange={handleStudyTabChange}
              />

              {studyTab === 'concept' && (
                <UnitDetail
                  unit={currentUnit}
                  onStartSentences={() => handleStudyTabChange('sentences')}
                />
              )}

              {studyTab === 'sentences' && !sentenceDetailOpen && (
                <>
                  <SentenceList
                    sentences={currentUnit.sentences}
                    completedIds={completedSentences}
                    activeSentenceId={activeSentenceId}
                    onSelectSentence={openSentenceDetail}
                    onToggleAutoPlay={handleToggleAutoPlayUnit}
                    isAutoPlaying={isAutoPlaying}
                    autoPlayIndex={autoPlayIndex}
                    isPlaying={isPlaying}
                    playingText={currentText}
                  />
                  <DictationSection
                    sentences={currentUnit.sentences}
                    onSpeak={speak}
                    isPlaying={isPlaying}
                    playingText={currentText}
                  />
                </>
              )}

              {studyTab === 'sentences' && sentenceDetailOpen && activeSentence && (
                <div className="space-y-4">
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-3 text-xs font-bold">
                      <span className="tabular-nums text-ink">문장 {activeSentenceIndex + 1} / {currentUnit.sentences.length}</span>
                      <span className="tabular-nums text-faint">전체 {unitProgressPercent}% 완료</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-subtle">
                      <div
                        className="h-full rounded-full bg-brand transition-all duration-500"
                        style={{ width: `${((activeSentenceIndex + 1) / currentUnit.sentences.length) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="hidden flex-wrap gap-2 sm:flex" aria-label="문장 단계">
                    {currentUnit.sentences.map((sentence, index) => {
                      const completed = completedSentences.includes(sentence.id);
                      const active = sentence.id === activeSentence.id;
                      return (
                        <button
                          key={sentence.id}
                          type="button"
                          onClick={() => openSentenceDetail(sentence.id)}
                          className={`min-w-11 rounded-xl border px-3 py-2 text-xs font-extrabold tabular-nums transition-colors ${active ? 'border-brand bg-brand text-canvas' : completed ? 'border-success-line bg-success-soft text-success' : 'border-line bg-surface text-muted hover:border-brand'}`}
                          aria-pressed={active}
                          aria-label={`문장 ${index + 1}${completed ? ', 완료됨' : ''}`}
                        >
                          {completed ? '✓ ' : ''}{String(index + 1).padStart(2, '0')}
                        </button>
                      );
                    })}
                  </div>

                  <SentenceCard
                    key={activeSentence.id}
                    id={`sentence-${activeSentence.id}`}
                    sentence={activeSentence}
                    index={activeSentenceIndex + 1}
                    total={currentUnit.sentences.length}
                    focused
                    hideCompletionButton
                    installBannerVisible={showInstallBanner}
                    isBookmarked={isBookmarked(activeSentence.id)}
                    isCompleted={isCompleted(activeSentence.id)}
                    onToggleBookmark={handleToggleBookmark}
                    onToggleComplete={toggleSentenceComplete}
                    onSpeak={speak}
                    speechRate={rate}
                    onAddToSRS={handleAddToSRS}
                    isPlaying={isPlaying}
                    playingText={currentText}
                    isCurrentPlaying={isAutoPlaying && autoPlayIndex === activeSentenceIndex}
                  />

                  <div className={`sticky z-30 -mx-1 flex items-stretch gap-3 rounded-2xl border border-line bg-canvas p-2 backdrop-blur sm:mx-0 lg:static lg:border-0 lg:bg-transparent lg:p-0 ${showInstallBanner ? 'bottom-[calc(10.5rem+env(safe-area-inset-bottom))]' : 'bottom-[calc(5.25rem+env(safe-area-inset-bottom))]'}`}>
                    <button
                      type="button"
                      onClick={() => activeSentenceIndex > 0 && openSentenceDetail(currentUnit.sentences[activeSentenceIndex - 1].id)}
                      disabled={activeSentenceIndex === 0}
                      className="secondary-button !w-14 !rounded-2xl !px-0 disabled:cursor-not-allowed disabled:opacity-40"
                      aria-label="이전 문장"
                    >
                      <ArrowLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCompleteAndNext(activeSentence.id)}
                      className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-success px-4 py-3 text-sm font-extrabold text-canvas transition-colors hover:bg-success-strong"
                    >
                      <CheckCircle2 className="h-5 w-5" />
                      {completedSentences.includes(activeSentence.id) ? '다음 문장' : '완료 후 다음'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {studyTab === 'quiz' && (
                <QuizSection
                  key={currentUnit.id}
                  quizzes={currentUnit.quizzes}
                  onCompleteQuiz={markQuizComplete}
                  onMarkWrong={handleMarkQuizWrong}
                  onClearWrong={handleClearQuizWrong}
                />
              )}

              {!(studyTab === 'sentences' && sentenceDetailOpen) && (
                <div className="flex items-stretch justify-between gap-3 pt-2">
                  {prevUnit ? (
                    <button onClick={() => goToUnit(prevUnit.chapterId, prevUnit.unit.id)} className="secondary-button min-w-0 flex-1 justify-start !px-4 !py-3 text-left">
                      <ArrowLeft className="h-4 w-4 shrink-0" />
                      <span className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase tracking-wide text-faint">Previous unit</span>
                        <span className="mt-0.5 block truncate text-xs">CH {String(prevUnit.chapterNumber).padStart(2, '0')} · U{String(prevUnit.unit.unitNumber).padStart(2, '0')} {prevUnit.unit.title}</span>
                      </span>
                    </button>
                  ) : <span className="flex-1" />}
                  {nextUnit ? (
                    <button onClick={() => goToUnit(nextUnit.chapterId, nextUnit.unit.id)} className="primary-button min-w-0 flex-1 justify-between !px-4 !py-3 text-left">
                      <span className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase tracking-wide opacity-70">Next unit</span>
                        <span className="mt-0.5 block truncate text-xs">CH {String(nextUnit.chapterNumber).padStart(2, '0')} · U{String(nextUnit.unit.unitNumber).padStart(2, '0')} {nextUnit.unit.title}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </button>
                  ) : <span className="flex flex-1 items-center justify-end text-sm font-bold text-muted">마지막 유닛입니다. 수고하셨어요.</span>}
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIEW 2: Chapter Overview */}
        {currentView === 'overview' && (
          <OverviewView onSelectUnit={goToUnit} />
        )}

        {/* VIEW 3: Vocab Flashcard Study */}
        {currentView === 'vocab' && (
          <Suspense fallback={<SkeletonCard />}>
            <VocabView
              onSpeak={speak}
              isPlaying={isPlaying}
              playingText={currentText}
              initialDay={vocabDay}
              isAutoPlaying={isAutoPlaying}
              autoPlayIndex={autoPlayIndex}
              onAutoPlay={startAutoPlay}
              onStopAutoPlay={stop}
              onToggleSRS={handleToggleSRS}
              srsAddedWords={srsAddedWords}
            />
          </Suspense>
        )}

        {/* VIEW 4: Bookmarks */}
        {currentView === 'bookmarks' && (
          <BookmarksView
            bookmarkedSentences={bookmarkedSentenceObjects}
            onToggleBookmark={handleToggleBookmark}
            onToggleComplete={toggleSentenceComplete}
            isBookmarked={isBookmarked}
            isCompleted={isCompleted}
            onSpeak={speak}
            onAddToSRS={handleAddToSRS}
            isPlaying={isPlaying}
            playingText={currentText}
            isAutoPlaying={isAutoPlaying}
            autoPlayIndex={autoPlayIndex}
            onToggleAutoPlay={handleToggleAutoPlayBookmarks}
            wrongQuizItems={wrongQuizItems}
            onClearWrong={handleClearQuizWrong}
            onSelectUnit={goToUnit}
          />
        )}

        {/* VIEW 5: SRS 간격 반복 복습 */}
        {currentView === 'review' && (
          <ReviewView
            dueSentences={dueSentences}
            dueWrongQuizzes={dueWrongQuizzes}
            dueWords={dueSrsWords}
            getStage={(id) => getReviewInfo(id)?.stage ?? null}
            onCompleteReview={completeReview}
            onToggleBookmark={handleToggleBookmark}
            onToggleComplete={toggleSentenceComplete}
            isBookmarked={isBookmarked}
            isCompleted={isCompleted}
            onSpeak={speak}
            onAddToSRS={handleAddToSRS}
            isPlaying={isPlaying}
            playingText={currentText}
            onClearWrong={handleClearQuizWrong}
            onSelectUnit={goToUnit}
            onGoStudy={lastStudyLabel ? () => goToUnit(lastStudyLabel.chapterId, lastStudyLabel.unitId) : undefined}
            bookmarkCount={bookmarks.length}
            onOpenBookmarks={() => changeView('bookmarks')}
            installBannerVisible={showInstallBanner}
          />
        )}

        {/* VIEW 6: 전역 검색 */}
        {currentView === 'search' && (
          <Suspense fallback={<SkeletonCard />}>
            <SearchView
              sentences={searchableSentences}
              quizzes={searchableQuizzes}
              onSelectUnit={goToUnit}
              onOpenVocab={() => changeView('vocab')}
            />
          </Suspense>
        )}

        {/* VIEW 7: 오픽 스피킹 (지연 로딩) */}
        {currentView === 'opic' && (
          <Suspense fallback={<SkeletonCard />}>
            <OpicView
              onSpeak={speak}
              isPlaying={isPlaying}
              playingText={currentText}
            />
          </Suspense>
        )}

        {/* VIEW 8: 리스닝 (지연 로딩) */}
        {currentView === 'listening' && (
          <Suspense fallback={<SkeletonCard />}>
            <ListeningView
              onSpeak={speak}
              isPlaying={isPlaying}
              playingText={currentText}
              isAutoPlaying={isAutoPlaying}
              autoPlayIndex={autoPlayIndex}
              onAutoPlay={startAutoPlay}
              onStopAutoPlay={stop}
              onAddToSRS={handleAddToSRS}
              srsAddedWords={srsAddedWords}
            />
          </Suspense>
        )}

        {/* VIEW 9: 독해 (지연 로딩) */}
        {currentView === 'reading' && (
          <Suspense fallback={<SkeletonCard />}>
            <ReadingView
              onSpeak={speak}
              isPlaying={isPlaying}
              playingText={currentText}
              onAddToSRS={handleAddToSRS}
              srsAddedWords={srsAddedWords}
            />
          </Suspense>
        )}
          </div>
        </ErrorBoundary>
      </main>

      {/* 모바일 하단 내비게이션 바: 모든 뷰에서 동일한 메뉴 (탭 전환 시 필터 유지) */}
      <BottomNav
        currentView={currentView}
        onNavigate={(view) => changeView(view)}
        dueReviewCount={dueReviewCount}
      />

      {/* 첫 방문 온보딩 모달 */}
      {showOnboarding && <OnboardingModal onClose={closeOnboarding} />}

      {/* PWA 설치 유도 배너 */}
      {showInstallBanner && (
        <InstallBanner
          deferredPrompt={deferredPrompt}
          isIOS={isIOS}
          onInstall={handleInstall}
          onDismiss={dismissInstallBanner}
        />
      )}
    </div>
  );
};
export default App;
