// 한 문장 요약 모드: 지문을 읽고 한 문장으로 요약 작성 → 저장 및 목록 확인
import React, { useState } from 'react';
import { ModeProps } from './types';
import { PenLine, Save, Trash2 } from 'lucide-react';

const SUMMARY_KEY = 'kang_reading_summaries';

interface SummaryEntry {
  passageId: string;
  title: string;
  summary: string;
  savedAt: number;
}

export const SummaryMode: React.FC<ModeProps> = ({ passage }) => {
  const [summaries, setSummaries] = useState<SummaryEntry[]>(() => {
    try {
      const saved = localStorage.getItem(SUMMARY_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  const [text, setText] = useState('');

  const mySummary = summaries.find((s) => s.passageId === passage.id);

  const save = () => {
    if (!text.trim()) return;
    const updated = [...summaries.filter((s) => s.passageId !== passage.id), {
      passageId: passage.id,
      title: passage.title,
      summary: text.trim(),
      savedAt: Date.now(),
    }];
    setSummaries(updated);
    try { localStorage.setItem(SUMMARY_KEY, JSON.stringify(updated)); } catch {}
    setText('');
  };

  const remove = (pid: string) => {
    const updated = summaries.filter((s) => s.passageId !== pid);
    setSummaries(updated);
    try { localStorage.setItem(SUMMARY_KEY, JSON.stringify(updated)); } catch {}
  };

  return (
    <div className="space-y-4">
      <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-4">
        <div className="flex items-center gap-2 text-indigo-700 text-xs font-black uppercase tracking-wide">
          <PenLine className="w-4 h-4" />
          한 문장 요약 모드
        </div>
        <p className="text-xs text-indigo-800/80 mt-1">
          지문의 핵심 내용을 <span className="font-bold">한 문장</span>으로 요약해보세요. 요지 파악 능력이 좋아집니다. (총 {summaries.length}개 저장됨)
        </p>
      </div>

      {/* 지문 (참고용) */}
      <details className="bg-white rounded-3xl border border-slate-200/80 shadow-2xs">
        <summary className="p-4 text-sm font-black text-slate-700 cursor-pointer select-none">
          📖 지문 다시 보기: {passage.title}
        </summary>
        <p className="px-5 pb-5 text-sm leading-relaxed text-slate-800 font-medium whitespace-pre-line">
          {passage.passage}
        </p>
      </details>

      {/* 요약 작성 */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-2xs">
        <label className="text-xs font-black text-slate-500 uppercase tracking-wide">이 지문을 한 문장으로 요약하면?</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="예: This passage is about how ... because ..."
          className="mt-2 w-full h-24 p-3 rounded-2xl border border-slate-200 text-sm leading-relaxed focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 resize-none"
          maxLength={300}
        />
        <div className="flex items-center justify-between mt-2">
          <span className="text-[10px] text-slate-400">{text.length}/300자</span>
          <button
            onClick={save}
            disabled={!text.trim()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-xs font-bold transition-colors"
          >
            <Save className="w-3.5 h-3.5" /> 저장
          </button>
        </div>
        {mySummary && (
          <div className="mt-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200">
            <div className="text-[10px] font-black text-emerald-600 mb-1">내가 저장한 요약</div>
            <p className="text-sm text-emerald-800 font-medium">"{mySummary.summary}"</p>
          </div>
        )}
      </div>

      {/* 저장된 요약 목록 */}
      {summaries.length > 0 && (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
          <h4 className="text-xs font-black text-slate-500 uppercase tracking-wide mb-2">내 요약 목록 ({summaries.length}개)</h4>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {summaries.slice().reverse().map((s) => (
              <div key={s.passageId} className="flex items-start justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="min-w-0">
                  <div className="text-[10px] font-black text-slate-400 truncate">{s.title}</div>
                  <p className="text-xs text-slate-700 font-medium mt-0.5 line-clamp-2">"{s.summary}"</p>
                </div>
                <button
                  onClick={() => remove(s.passageId)}
                  className="shrink-0 p-1.5 rounded-lg text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
