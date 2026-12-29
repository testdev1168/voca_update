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
      <div className="bg-brand-soft border border-brand-line rounded-2xl p-4">
        <div className="flex items-center gap-2 text-brand text-xs font-black uppercase tracking-wide">
          <PenLine className="w-4 h-4" />
          한 문장 요약 모드
        </div>
        <p className="text-xs text-brand mt-1">
          지문의 핵심 내용을 <span className="font-bold">한 문장</span>으로 요약해보세요. 요지 파악 능력이 좋아집니다. (총 {summaries.length}개 저장됨)
        </p>
      </div>

      {/* 지문 (참고용) */}
      <details className="bg-surface rounded-3xl border border-line shadow-2xs">
        <summary className="p-4 text-sm font-black text-muted cursor-pointer select-none">
          지문 다시 보기: {passage.title}
        </summary>
        <p className="px-5 pb-5 text-sm leading-relaxed text-ink font-medium whitespace-pre-line">
          {passage.passage}
        </p>
      </details>

      {/* 요약 작성 */}
      <div className="bg-surface rounded-3xl border border-line p-5 shadow-2xs">
        <label className="text-xs font-black text-muted uppercase tracking-wide">이 지문을 한 문장으로 요약하면?</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="예: This passage is about how ... because ..."
          className="mt-2 w-full h-24 p-3 rounded-2xl border border-line text-sm leading-relaxed focus:outline-none focus:border-brand-line focus:ring-2 focus:ring-brand resize-none"
          maxLength={300}
        />
        <div className="flex items-center justify-between mt-2">
          <span className="text-[10px] text-faint">{text.length}/300자</span>
          <button
            onClick={save}
            disabled={!text.trim()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand hover:bg-brand-strong disabled:opacity-40 text-canvas text-xs font-bold transition-colors"
          >
            <Save className="w-3.5 h-3.5" /> 저장
          </button>
        </div>
        {mySummary && (
          <div className="mt-3 p-3 rounded-xl bg-success-soft border border-success-line">
            <div className="text-[10px] font-black text-success mb-1">내가 저장한 요약</div>
            <p className="text-sm text-success font-medium">"{mySummary.summary}"</p>
          </div>
        )}
      </div>

      {/* 저장된 요약 목록 */}
      {summaries.length > 0 && (
        <div className="bg-surface rounded-3xl border border-line p-4 sm:p-5 shadow-2xs">
          <h4 className="text-xs font-black text-muted uppercase tracking-wide mb-2">내 요약 목록 ({summaries.length}개)</h4>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {summaries.slice().reverse().map((s) => (
              <div key={s.passageId} className="flex items-start justify-between gap-2 p-3 rounded-xl bg-subtle border border-line">
                <div className="min-w-0">
                  <div className="text-[10px] font-black text-faint truncate">{s.title}</div>
                  <p className="text-xs text-muted font-medium mt-0.5 line-clamp-2">"{s.summary}"</p>
                </div>
                <button
                  onClick={() => remove(s.passageId)}
                  className="shrink-0 p-1.5 rounded-lg text-faint hover:text-danger hover:bg-danger-soft transition-colors"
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
