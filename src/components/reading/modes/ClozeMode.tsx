// 빈칸 추론 모드: 지문의 문장에서 단어를 빈칸으로 만들고 4지선다로 맞히기 (문맥 추론력 훈련)
import React, { useState, useMemo, useEffect } from 'react';
import { ModeProps } from './types';
import { Shuffle, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';

interface ClozeItem {
  sentenceIdx: number;
  display: string;      // 빈칸 처리된 문장
  answer: string;       // 정답 단어
  options: string[];     // 4지선다
  hint: string;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[target]] = [copy[target], copy[index]];
  }
  return copy;
}

export function makeClozeItem(sentence: string | undefined, allWords: string[]): ClozeItem | null {
  if (!sentence) return null;
  const words = sentence.split(' ');
  const candidates = words
    .map((w, i) => ({ w: w.replace(/[^a-zA-Z']/g, ''), i }))
    .filter(({ w }) => w.length >= 4);
  if (candidates.length === 0) return null;
  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  const masked = words.map((w, i) => (i === pick.i ? '_____' : w)).join(' ');

  // 오답 선택지: 같은 지문의 다른 단어들에서 무작위 3개
  const seen = new Set([pick.w.toLowerCase()]);
  const others = allWords.filter((word) => {
    const key = word.toLowerCase();
    if (word.length < 4 || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const shuffled = shuffle(others).slice(0, 3);
  const options = shuffle([pick.w, ...shuffled]);

  return {
    sentenceIdx: 0,
    display: masked,
    answer: pick.w.toLowerCase(),
    options,
    hint: `${pick.w[0]}...${pick.w[pick.w.length - 1]} (${pick.w.length}글자)`,
  };
}

export const ClozeMode: React.FC<ModeProps> = ({ passage }) => {
  const allWords = useMemo(() => passage.passage.split(/\s+/).map((w) => w.replace(/[^a-zA-Z']/g, '')).filter((w) => w.length >= 3), [passage.passage]);
  const sentences = useMemo(() => passage.passage.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 10), [passage.passage]);

  const [item, setItem] = useState<ClozeItem | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const newItem = () => {
    const s = sentences[Math.floor(Math.random() * sentences.length)];
    const c = makeClozeItem(s, allWords);
    if (c) {
      c.sentenceIdx = sentences.indexOf(s);
      setItem(c);
      setSelected(null);
      setChecked(false);
    }
  };

  useEffect(() => { newItem(); }, [passage.id]);

  const check = () => {
    if (!selected || !item) return;
    setChecked(true);
    setTotalCount((t) => t + 1);
    if (selected.toLowerCase().replace(/[^a-z']/g, '') === item.answer) {
      setCorrectCount((c) => c + 1);
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-brand-soft border border-brand-line rounded-2xl p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-brand text-xs font-black uppercase tracking-wide">
            <Shuffle className="w-4 h-4" />
            빈칸 추론 모드
          </div>
          <span className="text-xs font-bold text-brand">정답 {correctCount}/{totalCount}</span>
        </div>
        <p className="text-xs text-brand mt-1">
          문맥을 보고 빈칸에 들어갈 알맞은 단어를 고르세요. 추론력을 키웁니다.
        </p>
      </div>

      {item && (
        <div className="bg-surface rounded-3xl border border-line p-5 sm:p-6 shadow-2xs">
          <p className="text-[11px] font-bold text-faint mb-2">문장 {item.sentenceIdx + 1}</p>
          <p className="text-base sm:text-lg font-medium text-ink leading-relaxed">
            {item.display.split('_____').map((part, i, arr) => (
              <React.Fragment key={i}>
                {part}
                {i < arr.length - 1 && (
                  <span className={`inline-block min-w-20 text-center font-black border-b-2 mx-1 ${
                    checked
                      ? selected?.toLowerCase().replace(/[^a-z']/g, '') === item.answer
                        ? 'text-success border-success-line'
                        : 'text-danger border-danger-line'
                      : 'text-brand border-brand-line'
                  }`}>
                    {checked ? item.answer : '_____'}
                  </span>
                )}
              </React.Fragment>
            ))}
          </p>
          <p className="text-xs text-faint mt-2">힌트: {item.hint}</p>

          {/* 선택지 */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            {item.options.map((opt) => {
              const isAnswer = checked && opt.toLowerCase() === item.answer;
              const isSelectedWrong = checked && selected === opt && opt.toLowerCase() !== item.answer;
              return (
                <button
                  key={opt}
                  onClick={() => !checked && setSelected(opt)}
                  disabled={checked}
                  className={`px-3.5 py-2.5 rounded-xl border text-sm font-bold transition-all ${
                    isAnswer ? 'bg-success-soft border-success-line text-success'
                      : isSelectedWrong ? 'bg-danger-soft border-danger-line text-danger'
                      : selected === opt ? 'bg-brand-soft border-brand-line text-brand'
                      : 'bg-surface border-line text-muted hover:border-brand-line'
                  }`}
                >
                  {opt}
                  {isAnswer && <CheckCircle2 className="inline w-4 h-4 ml-1 text-success" />}
                  {isSelectedWrong && <XCircle className="inline w-4 h-4 ml-1 text-danger" />}
                </button>
              );
            })}
          </div>

          {/* 버튼 */}
          <div className="flex gap-2 mt-4">
            {!checked ? (
              <button
                onClick={check}
                disabled={!selected}
                className="px-5 py-2.5 rounded-xl bg-brand hover:bg-brand-strong disabled:opacity-40 text-canvas text-sm font-bold transition-colors"
              >
                확인
              </button>
            ) : (
              <button
                onClick={newItem}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-brand hover:bg-brand-strong text-canvas text-sm font-bold transition-colors"
              >
                <RotateCcw className="w-4 h-4" /> 다음 문제
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
