// 단어 클릭 시 툴팁(팝오버)으로 뜻을 보여주고 [+ SRS 복습에 추가] 버튼 제공
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Plus, Check, X } from 'lucide-react';
import { vocabData } from '../../data/vocabCanonicalData';

// 단어장 사전
const dict = new Map<string, { meaning: string; pos: string }>();
for (const w of vocabData) {
  dict.set(w.word.toLowerCase(), { meaning: w.meaning, pos: w.partOfSpeech });
}

export function lookupWord(raw: string): { word: string; meaning: string; pos: string } | null {
  const w = raw.replace(/[^a-zA-Z']/g, '').replace(/^'+|'+$/g, '').toLowerCase();
  if (!w || w.length < 2) return null;
  const found = dict.get(w);
  return found ? { word: w, meaning: found.meaning, pos: found.pos } : null;
}

interface WordTooltipProps {
  text: string;
  onAddToSRS?: (word: string, meaning: string) => boolean; // SRS 추가, 성공 시 true
  srsAddedWords?: Set<string>; // 이미 추가된 단어 표시용
  className?: string;
}

export const WordTooltip = React.memo<WordTooltipProps>(({ text, onAddToSRS, srsAddedWords, className = '' }) => {
  const [selected, setSelected] = useState<{ word: string; meaning: string; pos: string } | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const containerRef = useRef<HTMLSpanElement>(null);

  const tokens = useMemo(() => text.split(/(\s+)/).map((token) => ({ token, found: lookupWord(token) })), [text]);

  const handleClick = (e: React.MouseEvent, raw: string) => {
    const found = lookupWord(raw);
    if (found) {
      setSelected(found);
      const rect = (e.target as HTMLElement).getBoundingClientRect();
      const containerRect = containerRef.current?.getBoundingClientRect();
      setPos({
        x: rect.left - (containerRect?.left ?? 0) + rect.width / 2,
        y: rect.bottom - (containerRect?.top ?? 0) + 8,
      });
    }
  };

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setSelected(null);
      }
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const isAdded = selected ? srsAddedWords?.has(selected.word.toLowerCase()) : false;

  return (
    <span ref={containerRef} className={`relative ${className}`}>
      {tokens.map(({ token, found }, index) => {
        if (!found || /^\s+$/.test(token)) return <span key={index}>{token}</span>;
        return (
          <button
            type="button"
            key={index}
            onClick={(event) => { event.stopPropagation(); handleClick(event, token); }}
            className={`hover:bg-indigo-100 hover:text-indigo-800 rounded px-0.5 cursor-pointer transition-colors ${selected?.word === found.word ? 'bg-indigo-200 text-indigo-900 font-bold' : ''}`}
          >
            {token}
          </button>
        );
      })}
      {/* 툴팁 팝오버 */}
      {selected && (
        <span
          className="absolute z-50 transform -translate-x-1/2 bg-slate-900 text-white rounded-xl px-3 py-2 shadow-xl whitespace-nowrap"
          style={{ left: pos.x, top: pos.y }}
        >
          <span className="block text-xs font-black">{selected.word}</span>
          <span className="block text-[11px] text-slate-300">{selected.meaning} ({selected.pos})</span>
          {onAddToSRS && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const ok = onAddToSRS(selected.word.toLowerCase(), selected.meaning);
                if (ok) setSelected(null);
              }}
              className={`mt-1.5 flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-black w-full justify-center transition-colors ${
                isAdded ? 'bg-success text-canvas' : 'bg-brand hover:bg-brand-strong text-canvas'
              }`}
            >
              {isAdded ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
              {isAdded ? 'SRS 추가됨' : '+ SRS 복습에 추가'}
            </button>
          )}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setSelected(null); }}
            className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-slate-600 hover:bg-slate-500 rounded-full flex items-center justify-center"
          >
            <X className="w-2.5 h-2.5 text-white" />
          </button>
        </span>
      )}
    </span>
  );
});
