import React, { useState } from 'react';
import { Unit } from '../../types';
import {
  CheckCircle,
  Lightbulb,
  ListChecks,
  Sparkles,
  Puzzle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface UnitDetailProps {
  unit: Unit;
  onSelectSentence?: (sentenceId: string) => void;
}

export const UnitDetail: React.FC<UnitDetailProps> = ({ unit }) => {
  const [showMindsetTip, setShowMindsetTip] = useState(true);

  // 패턴별 초보자를 위한 1초 직관 공식 (머리에 즉시 꽂히는 원어민식 뼈대 설명)
  const getIntuitiveTip = (pattern: string) => {
    const p = pattern.toUpperCase();
    if (p.includes('S + V + I.O + D.O') || p.includes('4형식')) {
      return {
        conceptName: '누구에게 무엇을 주는 마법 공식',
        koreanFlow: '한국어: "나는 너에게 선물을 주었다"',
        englishFlow: '원어민 뇌: "나는 주었다 → 누구에게?(너에게) → 무엇을?(선물을)"',
        secretRule: '동사 뒤에 사람이 먼저, 물건이 나중에 옵니다! "사람에게 물건을 던져준다"고 생각하세요.',
        coreQuestion: '누구에게?(I.O) + 무엇을?(D.O)'
      };
    }
    if (p.includes('S + V + O + O.C') || p.includes('5형식') || p.includes('목적격보어')) {
      return {
        conceptName: '목적어의 정체나 상태를 덧칠하는 공식',
        koreanFlow: '한국어: "우리는 그를 반장으로 뽑았다 / 나는 방을 깨끗하게 유지했다"',
        englishFlow: '원어민 뇌: "우리는 뽑았다 그를 → 그래서 걔가 뭔데? (반장) / 나는 유지했다 내 방을 → 어떤 상태로? (깨끗하게)"',
        secretRule: '목적어(O)와 목적격 보어(O.C) 사이에 살짝 "is(이다)"를 넣어보세요! (He is our captain = 말이 되면 5형식 완성)',
        coreQuestion: '목적어(O)는 어떤 상태인가?(O.C)'
      };
    }
    if (p.includes('S + V + C') || p.includes('2형식') || p.includes('보어')) {
      return {
        conceptName: '주어와 등호(=)를 만드는 이퀄 공식',
        koreanFlow: '한국어: "그녀는 선생님이다 / 이 사과는 맛있다"',
        englishFlow: '원어민 뇌: "그녀는 (이다/상태다) → 뭐냐면? (선생님) / 사과는 (느껴진다) → 어떤 맛? (맛있는)"',
        secretRule: '보어(C)는 별게 아닙니다! 주어와 이퀄(=) 관계이거나 주어의 기분/상태를 채워주는 보충제입니다.',
        coreQuestion: '주어(S) = 보어(C)'
      };
    }
    if (p.includes('S + V + O') || p.includes('3형식')) {
      return {
        conceptName: '동사의 화살을 맞는 대상을 밝히는 공식',
        koreanFlow: '한국어: "나는 어제 피자를 맛있게 먹었다"',
        englishFlow: '원어민 뇌: "나는 먹었다 → 뭘 먹었는데? (피자를!) → [어디서/언제는 맨 뒤로]"',
        secretRule: '목적어(O)는 동사한테 "누구를? 무엇을?" 하고 질문했을 때 바로 튀어나오는 말입니다.',
        coreQuestion: '동사했다 → 무엇을/누구를?(O)'
      };
    }
    // 1형식 기본
    return {
      conceptName: '주어의 독무대 (핵심 동작만으로 끝!)',
      koreanFlow: '한국어: "태양이 아침에 바다 위로 눈부시게 떠오른다"',
      englishFlow: '원어민 뇌: "태양이 뜬다! → [어디서/언제는 나중에 살 붙이기]"',
      secretRule: '주어(누가) + 동사(했다)만으로 결론이 납니다. 뒤에 붙는 전치사구(in, at, on)는 모두 배경을 꾸며주는 악세사리일 뿐입니다.',
      coreQuestion: '누가(S) + 했다(V)'
    };
  };

  const intuitiveTip = getIntuitiveTip(unit.pattern || unit.title);

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-sm mb-6 space-y-5">
      {/* Unit Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 font-extrabold text-xs">
              UNIT 0{unit.unitNumber}
            </span>
            <span className="text-xs font-semibold text-slate-500">
              {unit.pattern}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
            {unit.title}
          </h2>
          <p className="text-sm font-semibold text-indigo-600 mt-0.5">
            {unit.subtitle}
          </p>
        </div>
      </div>

      {/* NEW: 초보자를 위한 원어민 어순 깨우침 카드 (Aha-Moment Card) */}
      <div className="rounded-2xl bg-gradient-to-br from-amber-50 via-orange-50/50 to-amber-100/40 border border-amber-200/80 p-4 sm:p-5 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-amber-900 font-black text-xs sm:text-sm">
            <div className="p-1.5 rounded-lg bg-amber-500 text-white shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <span>초보자 탈출 1초 깨우침: "{intuitiveTip.conceptName}"</span>
          </div>
          <button
            onClick={() => setShowMindsetTip(!showMindsetTip)}
            className="text-xs font-bold text-amber-800 hover:text-amber-950 flex items-center gap-1"
          >
            <span className="whitespace-nowrap">{showMindsetTip ? '접기' : '비결 보기'}</span>
            {showMindsetTip ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {showMindsetTip && (
          <div className="mt-3.5 pt-3 border-t border-amber-200/60 space-y-3 text-xs sm:text-sm animate-fadeIn">
            {/* 한국어 vs 원어민 뇌 생각 흐름 대조 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-white/90 border border-amber-200 text-slate-700">
                <span className="text-[11px] font-bold text-slate-400 block mb-1">🇰🇷 한국어 생각 방식</span>
                <p className="font-semibold text-slate-800">{intuitiveTip.koreanFlow}</p>
                <p className="text-[11px] text-slate-500 mt-1">→ 말 끝까지 들어봐야 핵심 결론(동사)이 나옴</p>
              </div>

              <div className="p-3 rounded-xl bg-indigo-900 text-white shadow-xs">
                <span className="text-[11px] font-bold text-indigo-300 block mb-1">🇺🇸 원어민 뇌 생각 방식 (레고 조립)</span>
                <p className="font-bold text-amber-300">{intuitiveTip.englishFlow}</p>
                <p className="text-[11px] text-indigo-200 mt-1">→ 결론(누가 했다)을 0.1초 만에 먼저 던지는 사고방식!</p>
              </div>
            </div>

            {/* 비밀 열쇠 & 질문 공식 */}
            <div className="p-3 rounded-xl bg-white/80 border border-amber-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Puzzle className="w-4 h-4 text-amber-600 shrink-0" />
                <span className="text-slate-800 font-medium">
                  <strong>핵심 비결:</strong> {intuitiveTip.secretRule}
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-amber-200/80 text-amber-900 font-black text-xs shrink-0">
                공식: {intuitiveTip.coreQuestion}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Core Concept Box */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-50/70 to-blue-50/70 border border-indigo-100/90">
        <div className="flex items-start gap-2.5">
          <div className="p-1.5 rounded-lg bg-indigo-600 text-white shrink-0 mt-0.5">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-indigo-950 uppercase tracking-wide">
              핵심 문법 쏙쏙
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed font-medium">
              {unit.coreConcept}
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Grammar Points */}
      <div className="space-y-3">
        {unit.detailedPoints.map((point, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <h5 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-indigo-600" />
              <span>{point.title}</span>
            </h5>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              {point.description}
            </p>
            {point.examples && point.examples.length > 0 && (
              <div className="mt-2.5 pt-2 border-t border-slate-200/60 space-y-1">
                {point.examples.map((ex, exIdx) => (
                  <div key={exIdx} className="text-xs text-slate-700 font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0"></span>
                    <span>{ex}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Key Verbs Tag Cloud */}
      {unit.keyVerbs && unit.keyVerbs.length > 0 && (
        <div className="pt-4 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 mb-2.5">
            <ListChecks className="w-4 h-4 text-indigo-600" />
            <span>이 형식의 주인공! 대표 필수 동사 모음</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {unit.keyVerbs.map((kv, kIdx) => (
              <div
                key={kIdx}
                className="group relative px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 shadow-2xs hover:shadow-sm transition-all"
              >
                <div className="text-xs font-bold text-slate-900 group-hover:text-indigo-600">
                  {kv.verb}
                </div>
                <div className="text-[11px] text-slate-500 font-medium">
                  {kv.meaning}
                </div>
                {kv.note && (
                  <div className="text-[10px] text-indigo-500 font-normal">
                    ex) {kv.note}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
