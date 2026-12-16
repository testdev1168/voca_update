// 리스닝 뷰: 문장/시 한 줄씩 TTS로 듣기, 구간 반복(3회), 전체 연속 재생, 빈칸 채우기(cloze)
import React, { useState, useMemo, useEffect } from 'react';
import { lyricSongs } from '../../data/lyricsData';
import { allPoemSongs as poemSongs } from '../../data/poemData';
import { LyricSong } from '../../types';
import { Music, Volume2, Repeat, Play, Pause, Eye, EyeOff, CheckCircle2, XCircle, Shuffle, ListMusic } from 'lucide-react';

interface ListeningViewProps {
  onSpeak: (text: string, customRate?: number, onEndCallback?: () => void) => void;
  isPlaying: boolean;
  playingText?: string | null;
  isAutoPlaying: boolean;
  autoPlayIndex: number;
  onAutoPlay: (items: string[]) => void;
  onStopAutoPlay: () => void;
}

type Mode = 'lyrics' | 'cloze';
type LevelFilter = 'all' | 'easy' | 'medium' | 'hard';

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
}) => {
  const [source, setSource] = useState<'songs' | 'poems'>('songs');
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [selectedSongId, setSelectedSongId] = useState<string>(lyricSongs[0].id);
  const [mode, setMode] = useState<Mode>('lyrics');
  const [hiddenLines, setHiddenLines] = useState<Record<number, boolean>>({});
  const [cloze, setCloze] = useState<{ lineIndex: number; display: string; answer: string; hint: string } | null>(null);
  const [clozeInput, setClozeInput] = useState('');
  const [clozeResult, setClozeResult] = useState<'correct' | 'wrong' | null>(null);

  // 자료 종류: 학습용 노래 문장 vs 퍼블릭 도메인 시·연설
  const baseList = source === 'songs' ? lyricSongs : poemSongs;

  const songs = useMemo(
    () => (levelFilter === 'all' ? baseList : baseList.filter((s) => s.level === levelFilter)),
    [levelFilter, baseList]
  );
  const song: LyricSong = songs.find((s) => s.id === selectedSongId) ?? baseList[0];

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
  };

  // 곡 선택
  const selectSong = (id: string) => {
    onStopAutoPlay();
    setSelectedSongId(id);
    setHiddenLines({});
    setCloze(null);
    setClozeResult(null);
    setClozeInput('');
  };

  // 전체 연속 재생 (쉐도잉 모드)
  const handleToggleAll = () => {
    if (isAutoPlaying) {
      onStopAutoPlay();
    } else {
      onAutoPlay(song.lines.map((l) => l.text));
    }
  };

  // 한 줄 3회 반복
  const handleRepeatLine = (text: string) => {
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

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="bg-sky-500/10 border border-sky-200/80 rounded-3xl p-6 text-sky-900">
        <div className="flex items-center gap-2 text-sky-600 font-bold text-xs uppercase tracking-wide">
          <Music className="w-4 h-4" />
          <span>Listening Lab</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black mt-2">리스닝 훈련 (문장 · 시 · 연설로 듣기)</h2>
        <p className="text-xs sm:text-sm text-sky-800/80 mt-1">
          실제 팝송 가사는 저작권 문제로 앱에 직접 넣지 않습니다. 대신 유튜브/스포티파이로 노래를 들으면서
          학습용 문장을 한 줄씩 따라 말하고, 시·연설 원문으로 문장 리듬과 강세를 익혀 보세요.
        </p>
      </div>

      {/* 자료 종류 탭: 학습 문장 / 시·연설 */}
      <div className="flex items-center gap-1 bg-slate-100/90 p-1 rounded-2xl text-xs font-bold w-full sm:w-fit">
        <button
          onClick={() => switchSource('songs')}
          className={`flex-1 sm:flex-none px-4 py-2 rounded-xl transition-all ${
            source === 'songs' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          학습 문장 {lyricSongs.length}세트
        </button>
        <button
          onClick={() => switchSource('poems')}
          className={`flex-1 sm:flex-none px-4 py-2 rounded-xl transition-all ${
            source === 'poems' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          시 · 연설 원문 {poemSongs.length}편
        </button>
      </div>

      {/* 곡 선택 */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">
          <ListMusic className="w-4 h-4 text-sky-500" />
          {source === 'songs' ? '학습용 문장 세트 선택' : '시 · 연설 작품 선택'}
        </div>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {(['all', 'easy', 'medium', 'hard'] as const).map((lv) => (
            <button
              key={lv}
              onClick={() => setLevelFilter(lv)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${levelFilter === lv ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              {lv === 'all' ? '전체' : lv === 'easy' ? '쉬움' : lv === 'medium' ? '보통' : '어려움'}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {songs.map((s) => (
            <button
              key={s.id}
              onClick={() => selectSong(s.id)}
              className={`text-left p-3 rounded-2xl border transition-all ${
                song.id === s.id
                  ? 'bg-sky-50 border-sky-300 shadow-sm'
                  : 'bg-white border-slate-200 hover:border-sky-200 hover:bg-sky-50/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-black text-slate-900">{s.title}</span>
                <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-full ${s.level === 'easy' ? 'bg-emerald-100 text-emerald-700' : s.level === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'}`}>
                  {s.level}
                </span>
              </div>
              <p className="text-[10px] text-slate-400 mt-0.5">{s.lines.length}라인 · {s.artist}</p>
            </button>
          ))}
        </div>
      </div>

      {/* 모드 전환 + 전체 재생 */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 bg-slate-100/90 p-1 rounded-xl text-xs font-bold">
          <button
            onClick={() => setMode('lyrics')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${mode === 'lyrics' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <Eye className="w-3.5 h-3.5" />
            가사 보기
          </button>
          <button
            onClick={() => setMode('cloze')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${mode === 'cloze' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <Shuffle className="w-3.5 h-3.5" />
            빈칸 맞히기
          </button>
        </div>
        <button
          onClick={handleToggleAll}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${
            isAutoPlaying
              ? 'bg-rose-600 text-white animate-pulse'
              : 'bg-sky-600 hover:bg-sky-700 text-white'
          }`}
        >
          {isAutoPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5" />
              전체 정지 ({autoPlayIndex + 1}/{song.lines.length})
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-white" />
              전체 연속 재생 (쉐도잉)
            </>
          )}
        </button>
      </div>

      {/* 가사 모드 */}
      {mode === 'lyrics' && (
        <div className="space-y-2">
          <p className="text-xs text-slate-500 px-1">{song.note}</p>
          {song.lines.map((line, idx) => {
            const hidden = !!hiddenLines[idx];
            const isCurrent = isAutoPlaying && autoPlayIndex === idx;
            return (
              <div
                key={idx}
                className={`flex items-center gap-2 p-3 rounded-2xl border transition-all ${
                  isCurrent ? 'bg-sky-50 border-sky-300' : 'bg-white border-slate-200/80'
                }`}
              >
                <span className="text-[10px] font-black text-slate-300 w-5 text-right shrink-0">{idx + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-bold leading-snug ${hidden ? 'text-transparent bg-slate-200 rounded select-none' : 'text-slate-900'}`}>
                    {line.text}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{hidden ? '' : line.korean}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => handleRepeatLine(line.text)}
                    className="p-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 hover:bg-amber-100 transition-colors"
                    title="이 줄 3번 반복 재생"
                  >
                    <Repeat className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onSpeak(line.text)}
                    className={`p-2 rounded-xl border transition-colors ${
                      isPlaying && playingText === line.text
                        ? 'bg-rose-500 border-rose-500 text-white'
                        : 'bg-sky-50 border-sky-200 text-sky-600 hover:bg-sky-100'
                    }`}
                    title="이 줄 듣기"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => toggleHideLine(idx)}
                    className="p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-400 hover:text-slate-600 transition-colors"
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
        <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
              빈칸 맞히기 — 가사 {cloze.lineIndex + 1}번째 줄
            </p>
            <button
              onClick={() => onSpeak(song.lines[cloze.lineIndex].text)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors"
            >
              <Volume2 className="w-3.5 h-3.5" />
              문장 듣기
            </button>
          </div>
          <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed bg-slate-50 border border-slate-200 rounded-2xl p-4">
            {cloze.display}
          </p>
          <p className="text-xs text-slate-500">힌트: {cloze.hint} · 한글 뜻: {song.lines[cloze.lineIndex].korean}</p>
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
              className="flex-1 px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-white text-sm font-bold text-slate-800 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-300"
              autoFocus
            />
            <button
              onClick={checkCloze}
              className="px-4 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors"
            >
              확인
            </button>
            <button
              onClick={newCloze}
              className="px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-bold transition-colors"
            >
              다음 문제
            </button>
          </div>
          {clozeResult === 'correct' && (
            <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
              <CheckCircle2 className="w-4 h-4" />
              정답! "{cloze.answer}"
            </div>
          )}
          {clozeResult === 'wrong' && (
            <div className="flex items-center gap-2 text-rose-600 text-xs font-bold bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
              <XCircle className="w-4 h-4" />
              아쉽네요. 정답은 "{cloze.answer}" — 원문: {song.lines[cloze.lineIndex].text}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
