// 오픽(OPIc) IM/IH 대비 스피킹 뷰: 8주 로드맵 + 질문 목록 + 녹음 연습 + 실전 모의고사
import React, { useState, useMemo } from 'react';
import { opicQuestions, opicWeeks } from '../../data/opicData';
import { OpicQuestionCard } from './OpicQuestionCard';
import { OpicTestPanel } from './OpicTestPanel';
import { useRecorder } from '../../hooks/useRecorder';
import { Mic, CalendarRange, Filter, CheckCircle2, Trophy, ListChecks } from 'lucide-react';

interface OpicViewProps {
  onSpeak: (text: string) => void;
  isPlaying: boolean;
  playingText?: string | null;
}

const MEMORIZED_KEY = 'kang_opic_memorized';

export const OpicView: React.FC<OpicViewProps> = ({ onSpeak, isPlaying, playingText = null }) => {
  const [mode, setMode] = useState<'train' | 'test'>('train');
  const [selectedWeek, setSelectedWeek] = useState<number | 'all'>(1);
  const [levelFilter, setLevelFilter] = useState<'all' | 'IM' | 'IH'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showMemorizedOnly, setShowMemorizedOnly] = useState(false);

  const { isRecording, elapsedSec, recordings, startRecording, stopRecording, deleteRecording } = useRecorder();

  const memorizedIds = useMemo(() => {
    try {
      const saved = localStorage.getItem(MEMORIZED_KEY);
      return new Set<string>(saved ? JSON.parse(saved) : []);
    } catch {
      return new Set<string>();
    }
  }, [expandedId]); // expanded 토글 시재계산되도록

  const filtered = useMemo(() => {
    return opicQuestions.filter((q) => {
      if (selectedWeek !== 'all' && q.week !== selectedWeek) return false;
      if (levelFilter !== 'all' && q.level !== levelFilter) return false;
      if (showMemorizedOnly && !memorizedIds.has(q.id)) return false;
      return true;
    });
  }, [selectedWeek, levelFilter, showMemorizedOnly, memorizedIds]);

  const memorizedCount = memorizedIds.size;

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="bg-purple-500/10 border border-purple-200/80 rounded-3xl p-6 text-purple-900">
        <div className="flex items-center gap-2 text-purple-600 font-bold text-xs uppercase tracking-wide">
          <Mic className="w-4 h-4" />
          <span>OPIc Speaking Training</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black mt-2">오픽 IM/IH 스피킹 훈련</h2>
        <p className="text-xs sm:text-sm text-purple-800/80 mt-1">
         질문 {opicQuestions.length}개를 8주에 걸쳐 공략합니다. 모범답안을 외우고, 마이크로 녹음해서 비교해 보세요.
          답변을 외웠으면 체크해서 진척 확인하세요.
        </p>
      </div>

      {/* 모드 탭: 훈련 / 실전 모의고사 */}
      <div className="flex items-center gap-1 bg-slate-100/90 p-1 rounded-2xl text-xs font-bold w-full sm:w-fit">
        <button
          onClick={() => setMode('train')}
          className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl transition-all ${
            mode === 'train' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <ListChecks className="w-3.5 h-3.5" />
          질문 훈련 ({opicQuestions.length}문항)
        </button>
        <button
          onClick={() => setMode('test')}
          className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl transition-all ${
            mode === 'test' ? 'bg-white text-amber-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'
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
      <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">
          <CalendarRange className="w-4 h-4 text-indigo-500" />
          8주 로드맵 (주차별질문)
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-9 gap-1.5">
          <button
            onClick={() => setSelectedWeek('all')}
            className={`px-2 py-2 rounded-xl text-xs font-bold transition-all ${selectedWeek === 'all' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            전체
          </button>
          {opicWeeks.map((w) => {
            const done = w.questions.filter((q) => memorizedIds.has(q.id)).length;
            return (
              <button
                key={w.week}
                onClick={() => setSelectedWeek(w.week)}
                className={`px-2 py-2 rounded-xl text-xs font-bold transition-all relative ${selectedWeek === w.week ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                {w.week}주차
                <span className={`block text-[9px] font-black mt-0.5 ${selectedWeek === w.week ? 'text-indigo-200' : 'text-slate-400'}`}>
                  {done}/{w.questions.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 필터 */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl text-xs font-bold">
          {(['all', 'IM', 'IH'] as const).map((lv) => (
            <button
              key={lv}
              onClick={() => setLevelFilter(lv)}
              className={`px-3 py-1.5 rounded-lg transition-all ${levelFilter === lv ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
            >
              {lv === 'all' ? '전체 레벨' : lv}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowMemorizedOnly((v) => !v)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border ${
            showMemorizedOnly ? 'bg-emerald-50 border-emerald-300 text-emerald-700' : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          외운 질문만 ({memorizedCount}개)
        </button>
        <span className="text-xs text-slate-400 font-semibold ml-auto flex items-center gap-1">
          <Filter className="w-3.5 h-3.5" />
          {filtered.length}개질문
        </span>
      </div>

      {/*질문 목록 */}
      <div className="space-y-3">
        {filtered.map((q) => (
          <OpicQuestionCard
            key={q.id}
            question={q}
            isExpanded={expandedId === q.id}
            onToggleExpand={() => setExpandedId(expandedId === q.id ? null : q.id)}
            onSpeak={onSpeak}
            isPlaying={isPlaying}
            playingText={playingText}
            isRecording={isRecording}
            elapsedSec={elapsedSec}
            recordings={recordings}
            onStartRecording={() => startRecording()}
            onStopRecording={stopRecording}
            onDeleteRecording={deleteRecording}
          />
        ))}
        {filtered.length === 0 && (
          <div className="bg-white rounded-3xl p-10 text-center border border-slate-200/80">
            <p className="text-sm font-bold text-slate-600">해당 조건의 질문이 없습니다</p>
          </div>
        )}
      </div>
        </>
      )}
    </div>
  );
};
