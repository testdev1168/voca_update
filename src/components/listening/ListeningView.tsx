// 리스닝 뷰: 문장/시 한 줄씩 TTS로 듣기, 구간 반복(3회), 전체 연속 재생, 빈칸 채우기(cloze)
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { PageHeader } from '../common/PageHeader';
import { lyricSongs } from '../../data/lyricsData';
import { allPoemSongs as poemSongs } from '../../data/poemData';
import { LyricSong } from '../../types';
import { Music, Volume2, Repeat, Play, Pause, Eye, EyeOff, CheckCircle2, XCircle, Shuffle, ListMusic } from 'lucide-react';
import { StepProgressBar, StepInfo } from '../common/StepProgressBar';
import { WordTooltip } from '../common/WordTooltip';

interface ListeningViewProps {
  onSpeak: (text: string, customRate?: number, onEndCallback?: () => void) => void;
  isPlaying: boolean;
  playingText?: string | null;
  isAutoPlaying: boolean;
  autoPlayIndex: number;
  onAutoPlay: (items: string[]) => void;
  onStopAutoPlay: () => void;
  onAddToSRS?: (word: string, meaning: string) => boolean;
  srsAddedWords?: Set<string>;
}

type Mode = 'lyrics' | 'cloze';
type LevelFilter = 'all' | 'easy' | 'medium' | 'hard';

const DONE_KEY = 'kang_listening_done'; // 완료한 세트 id 저장

// 하단바 프리셋 진입 시 localStorage에 저장된 필터 값을 읽어오는 헬퍼
const loadSaved = <T,>(key: string, fallback: T): T => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
};

// 빈칸 채우기용: 문장에서 3글자 이상 단어 하나를 가린다
function makeCloze(text: string): { display: string; answer: string; hint: string } | null {
  const words = text.split(' ');
  const candidates = words
    .map((w, i) => ({ w: w.replace(/[^a-zA-Z']/g, ''), i }))
    .filter(({ w }) => w.length >= 4);
  if (candidates.length === 0) return null;
  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  const masked = words.map((w, i) => (i === pick.i ? '_____' : w)).join(' ');
  const hint = `${pick.w[0]}...${pick.w[pick.w.length - 1]} (${pick.w.length}글자)`;
  return { display: masked, answer: pick.w.toLowerCase(), hint };
}

export const ListeningView: React.FC<ListeningViewProps> = ({
  onSpeak,
  isPlaying,
  playingText = null,
  isAutoPlaying,
  autoPlayIndex,
  onAutoPlay,
  onStopAutoPlay,
  onAddToSRS,
  srsAddedWords,
}) => {
  // 필터/모드 상태를 localStorage에 저장해 하단바 프리셋 진입 시에도 유지
  const [source, setSource] = useState<'songs' | 'poems'>(() => loadSaved('listening_source', 'songs'));
  const [levelFilter, setLevelFilter] = useState<LevelFilter>(() => loadSaved('listening_level', 'all'));
  const [selectedSongId, setSelectedSongId] = useState<string>(() => loadSaved('listening_song_id', lyricSongs[0].id));
  const [mode, setMode] = useState<Mode>(() => loadSaved('listening_mode', 'lyrics'));
  const [hiddenLines, setHiddenLines] = useState<Record<number, boolean>>({});
  const [cloze, setCloze] = useState<{ lineIndex: number; display: string; answer: string; hint: string } | null>(null);
  const [clozeInput, setClozeInput] = useState('');
  const [clozeResult, setClozeResult] = useState<'correct' | 'wrong' | null>(null);

  useEffect(() => { try { localStorage.setItem('listening_source', JSON.stringify(source)); } catch {} }, [source]);
  useEffect(() => { try { localStorage.setItem('listening_level', JSON.stringify(levelFilter)); } catch {} }, [levelFilter]);
  useEffect(() => { try { localStorage.setItem('listening_mode', JSON.stringify(mode)); } catch {} }, [mode]);
  useEffect(() => { try { localStorage.setItem('listening_song_id', JSON.stringify(selectedSongId)); } catch {} }, [selectedSongId]);

  // 완료한 세트 관리 (스텝업 진행률 계산용)
  const [doneIds, setDoneIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(DONE_KEY);
      return new Set<string>(saved ? JSON.parse(saved) : []);
    } catch {
      return new Set<string>();
    }
  });
  useEffect(() => {
    try { localStorage.setItem(DONE_KEY, JSON.stringify([...doneIds])); } catch {}
  }, [doneIds]);

  const toggleDone = (id: string) => {
    setDoneIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // 스텝업: 레벨별 3단계構成 (학습 문장 기준)
  const stepLevels: Array<{ id: LevelFilter; label: string; title: string }> = [
    { id: 'easy', label: 'Step 1', title: '쉬운 세트' },
    { id: 'medium', label: 'Step 2', title: '보통 세트' },
    { id: 'hard', label: 'Step 3', title: '어려운 세트' },
  ];
  const stepInfos: StepInfo[] = stepLevels.map((sl, idx) => {
    const items = lyricSongs.filter((s) => s.level === sl.id);
    const done = items.filter((s) => doneIds.has(s.id)).length;
    // 이전 단계가 80% 이상 완료되어야 해금
    const prevStep = idx > 0 ? stepLevels[idx - 1] : null;
    const prevItems = prevStep ? lyricSongs.filter((s) => s.level === prevStep.id) : [];
    const prevDone = prevStep ? prevItems.filter((s) => doneIds.has(s.id)).length : 0;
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
    // 해당 레벨의 첫 번째 미완료 세트로 이동
    const items = lyricSongs.filter((s) => s.level === stepId);
    const next = items.find((s) => !doneIds.has(s.id)) ?? items[0];
    if (next) selectSong(next.id);
  };

  // 자유 학습 모드: ON이면 80% 잠금 없이 모든 단계 해금
  const [freeMode, setFreeMode] = useState<boolean>(() => loadSaved('listening_free_mode', false));
  useEffect(() => { try { localStorage.setItem('listening_free_mode', JSON.stringify(freeMode)); } catch {} }, [freeMode]);

  // 상태 필터 + 검색
  const [statusFilter, setStatusFilter] = useState<'all' | 'undone' | 'done'>(() => loadSaved('listening_status_filter', 'all'));
  const [searchQuery, setSearchQuery] = useState('');
  useEffect(() => { try { localStorage.setItem('listening_status_filter', JSON.stringify(statusFilter)); } catch {} }, [statusFilter]);

  // 자료 종류: 학습용 노래 문장 vs 퍼블릭 도메인 시·연설
  const baseList = source === 'songs' ? lyricSongs : poemSongs;

  const songs = useMemo(
    () => (levelFilter === 'all' ? baseList : baseList.filter((s) => s.level === levelFilter)),
    [levelFilter, baseList]
  );

  // 필터링된 곡 목록 (상태 필터 + 검색)
  const filteredSongs = useMemo(() => {
    let list = songs;
    if (statusFilter === 'done') list = list.filter((s) => doneIds.has(s.id));
    else if (statusFilter === 'undone') list = list.filter((s) => !doneIds.has(s.id));
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((s) => s.title.toLowerCase().includes(q) || s.lines.some((l) => l.text.toLowerCase().includes(q) || l.korean.includes(q)));
    }
    return list;
  }, [songs, statusFilter, searchQuery, doneIds]);

  const song: LyricSong = songs.find((s) => s.id === selectedSongId) ?? songs[0] ?? baseList[0];

  // 자료 종류 전환
  const switchSource = (next: 'songs' | 'poems') => {
    if (next === source) return;
    onStopAutoPlay();
    setSource(next);
    setSelectedSongId((next === 'songs' ? lyricSongs : poemSongs)[0].id);
    setHiddenLines({});
    setCloze(null);
    setClozeResult(null);
    setClozeInput('');
    setCurrentLineIdx(0);
    setLoopLine(false);
    setRepeatLineIndex(null);
  };

  // 곡 선택
  const selectSong = (id: string) => {
    onStopAutoPlay();
    setSelectedSongId(id);
    setHiddenLines({});
    setCloze(null);
    setClozeResult(null);
    setClozeInput('');
    setCurrentLineIdx(0);
    setLoopLine(false);
    setRepeatLineIndex(null);
  };

  // 전체 연속 재생 (쉐도잉 모드)
  const handleToggleAll = () => {
    if (isAutoPlaying) {
      onStopAutoPlay();
    } else {
      setRepeatLineIndex(null);
      setLoopLine(false);
      onAutoPlay(song.lines.map((l) => l.text));
    }
  };

  // 한 줄 3회 반복
  const handleRepeatLine = (text: string, index: number) => {
    setRepeatLineIndex(index);
    setCurrentLineIdx(index);
    setLoopLine(false);
    onAutoPlay([text, text, text]);
  };

  // 가사 가림 토글
  const toggleHideLine = (idx: number) => {
    setHiddenLines((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  // 빈칸 문제 출제
  const newCloze = () => {
    const idx = Math.floor(Math.random() * song.lines.length);
    const c = makeCloze(song.lines[idx].text);
    if (c) {
      setCloze({ lineIndex: idx, ...c });
      setClozeInput('');
      setClozeResult(null);
    }
  };

  useEffect(() => {
    if (mode === 'cloze' && !cloze) newCloze();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, song.id]);

  const checkCloze = () => {
    if (!cloze || !clozeInput.trim()) return;
    const ok = clozeInput.trim().toLowerCase().replace(/[^a-z']/g, '') === cloze.answer;
    setClozeResult(ok ? 'correct' : 'wrong');
  };

  // 현재 문장 인덱스 추적 (단축키용)
  const [currentLineIdx, setCurrentLineIdx] = useState(0);
  const [repeatLineIndex, setRepeatLineIndex] = useState<number | null>(null);
  // 무한 반복 토글
  const [loopLine, setLoopLine] = useState(false);

  useEffect(() => {
    if (songs.length === 0 || songs.some((item) => item.id === selectedSongId)) return;
    onStopAutoPlay();
    setSelectedSongId(songs[0].id);
    setHiddenLines({});
    setCloze(null);
    setClozeResult(null);
    setClozeInput('');
    setCurrentLineIdx(0);
    setLoopLine(false);
    setRepeatLineIndex(null);
  }, [songs, selectedSongId, onStopAutoPlay]);

  const loopLineRef = useRef(false);
  const playLineRef = useRef<(index: number) => void>(() => {});

  useEffect(() => {
    loopLineRef.current = loopLine;
  }, [loopLine]);

  playLineRef.current = (index: number) => {
    const line = song.lines[index];
    if (!line) return;
    setCurrentLineIdx(index);
    const play = () => {
      const current = song.lines[index];
      if (!current) return;
      if (!loopLineRef.current) {
        onSpeak(current.text);
        return;
      }
      onSpeak(current.text, undefined, () => {
        if (loopLineRef.current) playLineRef.current(index);
      });
    };
    play();
  };

  // 키보드 단축키: Space(재생/정지), R(현재 문장 다시), ←/→(이전/다음 문장)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target;
      if (target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(target.tagName))) return;
      const line = song.lines[currentLineIdx];
      if (!line) return;
      switch (e.key) {
        case ' ':
          e.preventDefault();
          if (isPlaying && playingText === line.text) onStopAutoPlay();
          else playLineRef.current(currentLineIdx);
          break;
        case 'r': case 'R':
          playLineRef.current(currentLineIdx);
          break;
        case 'ArrowLeft': {
          e.preventDefault();
          const next = Math.max(0, currentLineIdx - 1);
          setCurrentLineIdx(next);
          if (loopLineRef.current) playLineRef.current(next);
          break;
        }
        case 'ArrowRight': {
          e.preventDefault();
          const next = Math.min(song.lines.length - 1, currentLineIdx + 1);
          setCurrentLineIdx(next);
          if (loopLineRef.current) playLineRef.current(next);
          break;
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [song.lines, currentLineIdx, isPlaying, playingText, onStopAutoPlay]);

  const toggleLoopLine = () => {
    const next = !loopLine;
    loopLineRef.current = next;
    setLoopLine(next);
    if (next) playLineRef.current(currentLineIdx);
    else onStopAutoPlay();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        icon={Music}
        eyebrow="Listening lab"
        title="듣고 따라 말하는 리스닝 훈련"
        description="학습용 문장과 시, 연설 원문으로 문장 리듬과 강세를 익혀보세요. 한 줄씩 듣고 따라 말하며 귀와 입을 함께 훈련합니다."
      />

      {/* 자료 종류 탭: 학습 문장 / 시·연설 */}
      <div className="flex items-center gap-1 bg-subtle p-1 rounded-2xl text-xs font-bold w-full sm:w-fit">
        <button
          onClick={() => switchSource('songs')}
          className={`flex-1 sm:flex-none px-4 py-2 rounded-xl transition-all ${
            source === 'songs' ? 'bg-surface text-brand shadow-xs' : 'text-muted hover:text-ink'
          }`}
        >
          학습 문장 {lyricSongs.length}세트
        </button>
        <button
          onClick={() => switchSource('poems')}
          className={`flex-1 sm:flex-none px-4 py-2 rounded-xl transition-all ${
            source === 'poems' ? 'bg-surface text-brand shadow-xs' : 'text-muted hover:text-ink'
          }`}
        >
          시 · 연설 원문 {poemSongs.length}편
        </button>
      </div>

      {/* 스텝업 진행률 (학습 문장일 때만 표시) */}
      {source === 'songs' && (
        <div className="bg-surface rounded-3xl border border-line p-4 sm:p-5 shadow-2xs">
          <div className="text-xs font-bold text-muted uppercase tracking-wide mb-3">
            단계별 진행 (완료 80% 시 다음 단계 해금)
          </div>
          <StepProgressBar
            steps={stepInfos}
            onSelectStep={handleSelectStep}
            freeMode={freeMode}
            onToggleFreeMode={() => setFreeMode((v) => !v)}
          />
        </div>
      )}

      {/* 곡 선택 */}
      <div className="bg-surface rounded-3xl border border-line p-4 sm:p-5 shadow-2xs">
        <div className="flex items-center gap-2 text-xs font-bold text-muted uppercase tracking-wide mb-3">
          <ListMusic className="w-4 h-4 text-brand" />
          {source === 'songs' ? '학습용 문장 세트 선택' : '시 · 연설 작품 선택'}
        </div>
        <div className="flex flex-wrap items-center gap-2 mb-3">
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
            placeholder="제목·문장·뜻 검색..."
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-subtle border border-transparent focus:border-brand-line focus:bg-surface focus:outline-none w-40 sm:w-52"
          />
          {(['all', 'easy', 'medium', 'hard'] as const).map((lv) => (
            <button
              key={lv}
              onClick={() => setLevelFilter(lv)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${levelFilter === lv ? 'bg-brand text-canvas' : 'bg-subtle text-muted hover:bg-line'}`}
            >
              {lv === 'all' ? '전체' : lv === 'easy' ? '쉬움' : lv === 'medium' ? '보통' : '어려움'}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
          {filteredSongs.map((s) => (
            <div
              key={s.id}
              className={`relative text-left p-3 rounded-2xl border transition-all h-20 flex flex-col justify-between ${
                song.id === s.id
                  ? 'bg-brand-soft border-brand-line shadow-sm'
                  : 'bg-surface border-line hover:border-brand-line hover:bg-brand-soft'
              }`}
            >
              <button onClick={() => selectSong(s.id)} className="w-full text-left">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-black text-ink">{s.title}</span>
                  <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-full ${s.level === 'easy' ? 'bg-success-soft text-success' : s.level === 'medium' ? 'bg-warning-soft text-warning' : 'bg-danger-soft text-danger'}`}>
                    {s.level === 'easy' ? '쉬움' : s.level === 'medium' ? '보통' : '어려움'}
                  </span>
                </div>
                <p className="text-[10px] text-faint mt-0.5">{s.lines.length}라인 · {s.artist}</p>
              </button>
              {/* 완료 체크 버튼 (학습 문장일 때만) */}
              {source === 'songs' && (
                <button
                  onClick={(e) => { e.stopPropagation(); toggleDone(s.id); }}
                  className={`absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                    doneIds.has(s.id) ? 'bg-success text-canvas' : 'bg-subtle text-faint hover:bg-success-soft hover:text-success'
                  }`}
                  title={doneIds.has(s.id) ? '완료 취소' : '완료 표시'}
                >
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 모드 전환 + 전체 재생 */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 bg-subtle p-1 rounded-xl text-xs font-bold">
          <button
            onClick={() => setMode('lyrics')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${mode === 'lyrics' ? 'bg-surface text-brand shadow-xs' : 'text-muted hover:text-ink'}`}
          >
            <Eye className="w-3.5 h-3.5" />
            가사 보기
          </button>
          <button
            onClick={() => setMode('cloze')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${mode === 'cloze' ? 'bg-surface text-brand shadow-xs' : 'text-muted hover:text-ink'}`}
          >
            <Shuffle className="w-3.5 h-3.5" />
            빈칸 맞히기
          </button>
        </div>
        <button
          onClick={handleToggleAll}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${
            isAutoPlaying
              ? 'bg-danger text-canvas animate-pulse'
              : 'bg-brand hover:bg-brand-strong text-canvas'
          }`}
        >
          {isAutoPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5" />
              전체 정지 ({autoPlayIndex + 1}/{repeatLineIndex === null ? song.lines.length : 3})
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-white" />
              전체 연속 재생 (쉐도잉)
            </>
          )}
        </button>
        {/* 무한 반복 토글 */}
        <button
          onClick={toggleLoopLine}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
            loopLine ? 'bg-warning border-warning text-canvas' : 'bg-surface border-line text-muted hover:text-ink'
          }`}
          title="현재 문장을 무한 반복 재생"
        >
          <Repeat className="w-3.5 h-3.5" />
          무한반복 {loopLine ? 'ON' : ''}
        </button>
      </div>

      {/* 단축키 가이드 */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-1 text-[10px] text-faint">
        <span><kbd className="px-1 py-0.5 bg-subtle border border-line rounded font-mono">Space</kbd> 재생/정지</span>
        <span><kbd className="px-1 py-0.5 bg-subtle border border-line rounded font-mono">R</kbd> 현재 문장 다시</span>
        <span><kbd className="px-1 py-0.5 bg-subtle border border-line rounded font-mono">←</kbd><kbd className="px-1 py-0.5 bg-subtle border border-line rounded font-mono ml-0.5">→</kbd> 이전/다음 문장</span>
      </div>

      {/* 가사 모드 */}
      {mode === 'lyrics' && (
        <div className="space-y-2">
          <p className="text-xs text-muted px-1">{song.note}</p>
          {song.lines.map((line, idx) => {
            const hidden = !!hiddenLines[idx];
            const isCurrent = isAutoPlaying && (repeatLineIndex === null ? autoPlayIndex === idx : repeatLineIndex === idx);
            return (
              <div
                key={idx}
                className={`flex items-center gap-2 p-3 rounded-2xl border transition-all ${
                  isCurrent ? 'bg-brand-soft border-brand-line' : 'bg-surface border-line'
                }`}
              >
                <span className="text-[10px] font-black text-faint w-5 text-right shrink-0">{idx + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-bold leading-snug ${hidden ? 'text-transparent bg-line rounded select-none' : 'text-ink'}`}>
                    {hidden ? line.text : <WordTooltip text={line.text} onAddToSRS={onAddToSRS} srsAddedWords={srsAddedWords} />}
                  </p>
                  <p className="text-[11px] text-muted mt-0.5">{hidden ? '' : line.korean}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => handleRepeatLine(line.text, idx)}
                    className="p-2 rounded-xl bg-warning-soft border border-warning-line text-warning hover:bg-warning-soft transition-colors"
                    title="이 줄 3번 반복 재생"
                  >
                    <Repeat className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => playLineRef.current(idx)}
                    className={`p-2 rounded-xl border transition-colors ${
                      isPlaying && playingText === line.text
                        ? 'bg-danger border-danger text-canvas'
                        : 'bg-brand-soft border-brand-line text-brand hover:bg-brand-soft'
                    }`}
                    title="이 줄 듣기"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => toggleHideLine(idx)}
                    className="p-2 rounded-xl bg-subtle border border-line text-faint hover:text-muted transition-colors"
                    title={hidden ? '뜻/원문 보기' : '원문 가리기 (테스트)'}
                  >
                    {hidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 빈칸 맞히기 모드 */}
      {mode === 'cloze' && cloze && (
        <div className="bg-surface rounded-3xl border border-line p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-muted uppercase tracking-wide">
              빈칸 맞히기 — 가사 {cloze.lineIndex + 1}번째 줄
            </p>
            <button
              onClick={() => onSpeak(song.lines[cloze.lineIndex].text)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand hover:bg-brand-strong text-canvas text-xs font-bold transition-colors"
            >
              <Volume2 className="w-3.5 h-3.5" />
              문장 듣기
            </button>
          </div>
          <p className="text-base sm:text-lg font-bold text-ink leading-relaxed bg-subtle border border-line rounded-2xl p-4">
            {cloze.display}
          </p>
          <p className="text-xs text-muted">힌트: {cloze.hint} · 한글 뜻: {song.lines[cloze.lineIndex].korean}</p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={clozeInput}
              onChange={(e) => {
                setClozeInput(e.target.value);
                setClozeResult(null);
              }}
              onKeyDown={(e) => e.key === 'Enter' && checkCloze()}
              placeholder="빈칸에 들어갈 영어 단어 입력"
              className="flex-1 px-3.5 py-2.5 rounded-2xl border border-line bg-surface text-sm font-bold text-ink placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-brand"
              autoFocus
            />
            <button
              onClick={checkCloze}
              className="px-4 py-2.5 rounded-2xl bg-brand hover:bg-brand-strong text-canvas text-xs font-bold transition-colors"
            >
              확인
            </button>
            <button
              onClick={newCloze}
              className="px-4 py-2.5 rounded-2xl bg-surface border border-line text-muted hover:bg-subtle text-xs font-bold transition-colors"
            >
              다음 문제
            </button>
          </div>
          {clozeResult === 'correct' && (
            <div className="flex items-center gap-2 text-success text-xs font-bold bg-success-soft border border-success-line rounded-xl px-3 py-2">
              <CheckCircle2 className="w-4 h-4" />
              정답! "{cloze.answer}"
            </div>
          )}
          {clozeResult === 'wrong' && (
            <div className="flex items-center gap-2 text-danger text-xs font-bold bg-danger-soft border border-danger-line rounded-xl px-3 py-2">
              <XCircle className="w-4 h-4" />
              아쉽네요. 정답은 "{cloze.answer}" — 원문: {song.lines[cloze.lineIndex].text}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
