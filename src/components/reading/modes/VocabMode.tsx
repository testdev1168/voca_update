// 핵심 어휘 모드: 지문 내 단어를 클릭하면 뜻을 보여주고, 내 단어장에 저장 가능
import React, { useState, useMemo } from 'react';
import { ModeProps } from './types';
import { BookMarked, Plus, Check, Volume2 } from 'lucide-react';
import { vocabData } from '../../../data/vocabData';

const SAVED_KEY = 'kang_reading_vocab';

// 기존 단어장에서 뜻 찾기 (대소문자 무시)
const dict = new Map<string, { meaning: string; pos: string }>();
for (const w of vocabData) {
  dict.set(w.word.toLowerCase(), { meaning: w.meaning, pos: w.partOfSpeech });
}

export const VocabMode: React.FC<ModeProps> = ({ passage, onSpeak, isPlaying, playingText }) => {
  const [savedWords, setSavedWords] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(SAVED_KEY);
      return new Set(saved ? JSON.parse(saved) : []);
    } catch { return new Set(); }
  });
  const [selectedWord, setSelectedWord] = useState<string | null>(null);

  const toggleSave = (word: string) => {
    setSavedWords((prev) => {
      const next = new Set(prev);
      if (next.has(word)) next.delete(word);
      else next.add(word);
      try { localStorage.setItem(SAVED_KEY, JSON.stringify([...next])); } catch {}
      return next;
    });
  };

  // 지문을 단어 단위로 분리 (구두점 유지)
  const tokens = useMemo(() => {
    return passage.passage.split(/(\s+)/).filter((t) => t.trim().length > 0);
  }, [passage.passage]);

  const cleanWord = (w: string) => w.replace(/[^a-zA-Z']/g, '').toLowerCase();
  const selectedInfo = selectedWord ? dict.get(cleanWord(selectedWord)) : null;

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
        <div className="flex items-center gap-2 text-amber-700 text-xs font-black uppercase tracking-wide">
          <BookMarked className="w-4 h-4" />
          핵심 어휘 모드
        </div>
        <p className="text-xs text-amber-800/80 mt-1">
          지문의 <span className="font-bold">단어를 클릭</span>하면 뜻이 나옵니다. 저장한 어휘: <span className="font-black">{savedWords.size}개</span>
        </p>
      </div>

      {/* 지문 (단어 클릭 가능) */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-black text-slate-900">{passage.title}</h3>
          <button
            onClick={() => onSpeak(passage.passage)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold ${isPlaying && playingText === passage.passage ? 'bg-rose-500 text-white' : 'bg-indigo-100 text-indigo-700'}`}
          >
            <Volume2 className="w-3 h-3" /> 전체 듣기
          </button>
        </div>
        <p className="text-sm sm:text-[15px] leading-loose font-medium">
          {tokens.map((t, i) => {
            const cw = cleanWord(t);
            if (!cw || cw.length < 2) return <span key={i}>{t}</span>;
            const info = dict.get(cw);
            const isSaved = savedWords.has(cw);
            const isSelected = selectedWord === t;
            return (
              <button
                key={i}
                onClick={() => setSelectedWord(isSelected ? null : t)}
                className={`inline rounded px-0.5 transition-colors ${
                  isSelected ? 'bg-amber-200 text-amber-900 font-bold' : info ? 'hover:bg-amber-100 cursor-pointer' : 'cursor-default'
                } ${isSaved ? 'underline decoration-emerald-400 decoration-2' : ''}`}
                title={info ? `${info.meaning} (${info.pos})` : undefined}
              >
                {t}
              </button>
            );
          })}
        </p>
      </div>

      {/* 선택된 단어 정보 패널 */}
      {selectedWord && (
        <div className="bg-white rounded-3xl border border-amber-300 p-4 sm:p-5 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-lg font-black text-slate-900">{selectedWord}</span>
              {selectedInfo ? (
                <span className="ml-2 text-sm text-slate-600">— {selectedInfo.meaning} <span className="text-xs text-slate-400">({selectedInfo.pos})</span></span>
              ) : (
                <span className="ml-2 text-sm text-slate-400">— 단어장에 없는 단어 (고유명사/파생어일 수 있음)</span>
              )}
            </div>
            {selectedInfo && (
              <button
                onClick={() => toggleSave(cleanWord(selectedWord))}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  savedWords.has(cleanWord(selectedWord)) ? 'bg-emerald-500 text-white' : 'bg-amber-500 hover:bg-amber-600 text-white'
                }`}
              >
                {savedWords.has(cleanWord(selectedWord)) ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                {savedWords.has(cleanWord(selectedWord)) ? '저장됨' : '내 어휘에 저장'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* 저장된 어휘 목록 */}
      {savedWords.size > 0 && (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
          <h4 className="text-xs font-black text-slate-500 uppercase tracking-wide mb-2">저장한 어휘 ({savedWords.size}개)</h4>
          <div className="flex flex-wrap gap-1.5">
            {[...savedWords].map((w) => (
              <span key={w} className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                {w} {dict.get(w) ? `· ${dict.get(w)!.meaning}` : ''}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
