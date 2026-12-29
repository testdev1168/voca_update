// 구문 분석 모드: 지문의 문장을 S/V/O 등構成요소로 색상 하이라이트해서 구조 파악训 Marit
// 실제 파싱은struktor이 어려우므로, 문장 내 키워드(주어候補, 동사, 전치사구 등)를 하이라이트하는 방식
import React, { useMemo } from 'react';
import { ModeProps } from './types';
import { ScanSearch, Volume2 } from 'lucide-react';

// 간단한 휴리스틱: 대문자로 시작하는 명사구=주어후보, ing/ed/to부정사=동사후보, 전치사구separate
const PREPS = ['in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'about', 'into', 'over', 'after', 'before', 'between'];

interface Token {
  word: string;
  type: 'subject' | 'verb' | 'object' | 'prep' | 'other';
}

function analyzeSentence(sentence: string): Token[] {
  const words = sentence.replace(/[^\w\s']/g, ' ').split(/\s+/).filter(Boolean);
  const tokens: Token[] = [];
  let foundVerb = false;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const lower = w.toLowerCase();
    if (!foundVerb && (w.endsWith('ed') || w.endsWith('ing') || ['is', 'are', 'was', 'were', 'has', 'have', 'had', 'do', 'does', 'did', 'can', 'could', 'will', 'would', 'may', 'might', 'must', 'shall', 'should'].includes(lower) || (i > 0 && w[0] === w[0].toUpperCase() === false && w.length > 3 && !PREPS.includes(lower)))) {
      // 첫 동사후보 (과거형/ing/조동사/일반동사 추정)
      if (!PREPS.includes(lower)) {
        tokens.push({ word: w, type: 'verb' });
        foundVerb = true;
        continue;
      }
    }
    if (i === 0 && w[0] === w[0].toUpperCase()) {
      tokens.push({ word: w, type: 'subject' });
      continue;
    }
    if (PREPS.includes(lower)) {
      tokens.push({ word: w, type: 'prep' });
      continue;
    }
    tokens.push({ word: w, type: 'other' });
  }
  // 첫 토큰이 subject가 아니면 other로
  if (tokens.length > 0 && tokens[0].type !== 'subject' && tokens[0].type !== 'verb') {
    tokens[0] = { word: tokens[0].word, type: 'subject' };
  }
  return tokens;
}

const typeStyle: Record<string, string> = {
  subject: 'bg-blue-100 text-blue-800 border-b-2 border-blue-400',
  verb: 'bg-rose-100 text-rose-800 border-b-2 border-rose-400 font-black',
  object: 'bg-amber-100 text-amber-800 border-b-2 border-amber-400',
  prep: 'bg-purple-100 text-purple-700 border-b-2 border-purple-300',
  other: 'text-slate-700',
};

const typeLabel: Record<string, string> = {
  subject: '주어',
  verb: '동사',
  object: '목적어/보어',
  prep: '전치사구',
  other: '기타',
};

export const ParseMode: React.FC<ModeProps> = ({ passage, onSpeak, isPlaying, playingText }) => {
  const sentences = useMemo(() => passage.passage.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0), [passage.passage]);
  const analyzed = useMemo(() => sentences.map((s) => ({ sentence: s, tokens: analyzeSentence(s) })), [sentences]);

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
        <div className="flex items-center gap-2 text-blue-700 text-xs font-black uppercase tracking-wide">
          <ScanSearch className="w-4 h-4" />
          구문 분석 모드
        </div>
        <p className="text-xs text-blue-800/80 mt-1">
          문장별로 <span className="font-bold text-blue-600">주어</span>·<span className="font-bold text-rose-600">동사</span>·<span className="font-bold text-purple-600">전치사구</span>를 색상으로 표시합니다. 긴 문장의 뼈대를 파악하세요.
        </p>
        {/* 범례 */}
        <div className="flex flex-wrap gap-2 mt-2">
          {Object.entries(typeLabel).map(([k, label]) => (
            <span key={k} className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${typeStyle[k]}`}>{label}</span>
          ))}
        </div>
      </div>

      {analyzed.map((a, idx) => (
        <div key={idx} className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black text-slate-400">문장 {idx + 1}</span>
            <button
              onClick={() => onSpeak(a.sentence)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                isPlaying && playingText === a.sentence ? 'bg-rose-500 text-white' : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
              }`}
            >
              <Volume2 className="w-3 h-3" /> 듣기
            </button>
          </div>
          <p className="text-sm sm:text-[15px] leading-loose">
            {a.tokens.map((t, ti) => (
              <span key={ti} className={`px-0.5 rounded ${typeStyle[t.type]}`} title={typeLabel[t.type]}>
                {t.word}{' '}
              </span>
            ))}
          </p>
        </div>
      ))}
    </div>
  );
};
