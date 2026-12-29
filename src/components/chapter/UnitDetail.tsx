import React, { useState } from 'react';
import { Unit } from '../../types';
import {
  CheckCircle,
  Lightbulb,
  ListChecks,
  Sparkles,
  Puzzle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface UnitDetailProps {
  unit: Unit;
}

export const UnitDetail: React.FC<UnitDetailProps> = ({ unit }) => {
  const [showMindsetTip, setShowMindsetTip] = useState(false);
  const [showGrammarPoints, setShowGrammarPoints] = useState(false);

  const getIntuitiveTip = (pattern: string) => {
    const p = pattern.toUpperCase();
    if (p.includes('S + V + I.O + D.O') || p.includes('4형식')) {
      return {
        conceptName: '누구에게 무엇을 주는 마법 공식',
        koreanFlow: '한국어: "나는 너에게 선물을 주었다"',
        englishFlow: '원어민 뇌: "나는 주었다 → 누구에게?(너에게) → 무엇을?(선물을)"',
        secretRule: '동사 뒤에 사람이 먼저, 물건이 나중에 옵니다. "사람에게 물건을 던져준다"고 생각하세요.',
        coreQuestion: '누구에게?(I.O) + 무엇을?(D.O)',
      };
    }
    if (p.includes('S + V + O + O.C') || p.includes('5형식') || p.includes('목적격보어')) {
      return {
        conceptName: '목적어의 정체나 상태를 덧칠하는 공식',
        koreanFlow: '한국어: "우리는 그를 반장으로 뽑았다 / 나는 방을 깨끗하게 유지했다"',
        englishFlow: '원어민 뇌: "우리는 뽑았다 그를 → 그래서 걔가 뭔데?(반장) / 나는 유지했다 내 방을 → 어떤 상태로?(깨끗하게)"',
        secretRule: '목적어(O)와 목적격 보어(O.C) 사이에 "is(이다)"를 넣어보세요. He is our captain처럼 말이 되면 5형식이 완성됩니다.',
        coreQuestion: '목적어(O)는 어떤 상태인가?(O.C)',
      };
    }
    if (p.includes('S + V + C') || p.includes('2형식') || p.includes('보어')) {
      return {
        conceptName: '주어와 등호(=)를 만드는 이퀄 공식',
        koreanFlow: '한국어: "그녀는 선생님이다 / 이 사과는 맛있다"',
        englishFlow: '원어민 뇌: "그녀는 (이다/상태다) → 뭐냐면?(선생님) / 사과는 (느껴진다) → 어떤 맛?(맛있는)"',
        secretRule: '보어(C)는 주어와 이퀄(=) 관계이거나 주어의 기분과 상태를 채워주는 보충 설명입니다.',
        coreQuestion: '주어(S) = 보어(C)',
      };
    }
    if (p.includes('S + V + O') || p.includes('3형식')) {
      return {
        conceptName: '동사의 화살이 향하는 대상을 밝히는 공식',
        koreanFlow: '한국어: "나는 어제 피자를 맛있게 먹었다"',
        englishFlow: '원어민 뇌: "나는 먹었다 → 뭘 먹었는데?(피자를!) → [어디서/언제는 맨 뒤로]"',
        secretRule: '목적어(O)는 동사에게 "누구를? 무엇을?"이라고 질문했을 때 답이 되는 말입니다.',
        coreQuestion: '동사했다 → 무엇을/누구를?(O)',
      };
    }
    return {
      conceptName: '주어의 독무대, 핵심 동작만으로 끝!',
      koreanFlow: '한국어: "태양이 아침에 바다 위로 눈부시게 떠오른다"',
      englishFlow: '원어민 뇌: "태양이 뜬다! → [어디서/언제는 나중에 살 붙이기]"',
      secretRule: '주어(누가)와 동사(했다)만으로 결론이 납니다. 뒤에 붙는 전치사구는 배경을 꾸며주는 설명입니다.',
      coreQuestion: '누가(S) + 했다(V)',
    };
  };

  const intuitiveTip = getIntuitiveTip(unit.pattern || unit.title);

  return (
    <article className="surface-card overflow-hidden">
      <header className="border-b border-line p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-lg bg-brand-soft px-2.5 py-1 text-[11px] font-extrabold tracking-[0.12em] text-brand">
            UNIT {String(unit.unitNumber).padStart(2, '0')}
          </span>
          <span className="text-xs font-semibold text-faint">{unit.pattern}</span>
        </div>
        <h2 className="text-balance mt-4 text-2xl font-extrabold leading-tight tracking-[-0.035em] text-ink sm:text-[32px]">{unit.title}</h2>
        <p className="mt-2 text-[15px] font-bold text-brand">{unit.subtitle}</p>
      </header>

      <div className="space-y-5 p-5 sm:p-7">
        <section className="rounded-2xl bg-brand-soft p-5">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand text-canvas"><Lightbulb className="h-4 w-4" /></span>
            <div>
              <h3 className="text-sm font-extrabold text-brand">오늘의 핵심 문법</h3>
              <p className="mt-2 text-sm leading-7 text-ink sm:text-[15px]">{unit.coreConcept}</p>
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-line bg-subtle">
          <button
            onClick={() => setShowMindsetTip(!showMindsetTip)}
            className="flex w-full items-center justify-between gap-3 p-4 text-left sm:px-5"
            aria-expanded={showMindsetTip}
          >
            <span className="flex items-center gap-2.5 text-sm font-extrabold text-ink">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-warning-soft text-warning"><Sparkles className="h-4 w-4" /></span>
              원어민 어순 인사이트
            </span>
            <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-muted">
              {showMindsetTip ? '접기' : '비결 보기'}
              {showMindsetTip ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </span>
          </button>

          {showMindsetTip && (
            <div className="space-y-3 border-t border-line p-4 animate-fadeIn sm:p-5">
              <p className="text-sm font-extrabold text-ink">“{intuitiveTip.conceptName}”</p>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-2xl border border-line bg-surface p-4">
                  <span className="text-[11px] font-extrabold uppercase tracking-wide text-faint">한국어 생각 방식</span>
                  <p className="mt-2 text-sm font-semibold leading-6 text-ink">{intuitiveTip.koreanFlow}</p>
                  <p className="mt-2 text-xs leading-5 text-muted">말 끝까지 들어봐야 핵심 결론인 동사가 나옵니다.</p>
                </div>
                <div className="rounded-2xl bg-[#172033] p-4 text-white">
                  <span className="text-[11px] font-extrabold uppercase tracking-wide text-indigo-300">원어민 생각 방식</span>
                  <p className="mt-2 text-sm font-bold leading-6 text-amber-200">{intuitiveTip.englishFlow}</p>
                  <p className="mt-2 text-xs leading-5 text-slate-400">누가 했는지, 즉 결론을 먼저 던지는 사고방식입니다.</p>
                </div>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-4">
                <div className="flex items-start gap-2.5">
                  <Puzzle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <p className="text-sm leading-6 text-muted"><strong className="text-ink">핵심 비결:</strong> {intuitiveTip.secretRule}</p>
                </div>
                <p className="mt-3 rounded-xl bg-brand-soft px-3 py-2 text-xs font-extrabold text-brand">공식: {intuitiveTip.coreQuestion}</p>
              </div>
            </div>
          )}
        </section>

        <div className="border-t border-line pt-4">
          <button
            onClick={() => setShowGrammarPoints((visible) => !visible)}
            className="flex w-full items-center justify-between gap-3 rounded-xl px-1 py-2 text-left"
            aria-expanded={showGrammarPoints}
          >
            <span className="flex items-center gap-2 text-sm font-extrabold text-ink">
              <ListChecks className="h-4 w-4 text-brand" />문법 포인트·대표 동사
            </span>
            <span className="flex items-center gap-1 text-xs font-bold text-muted">
              {unit.detailedPoints.length}개
              {showGrammarPoints ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </span>
          </button>
        </div>

        {showGrammarPoints && (
          <>
            <section className="space-y-3">
              {unit.detailedPoints.map((point, idx) => (
                <div key={idx} className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
                  <h4 className="flex items-center gap-2 text-[15px] font-extrabold text-ink">
                    <CheckCircle className="h-4 w-4 shrink-0 text-brand" />{point.title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-muted">{point.description}</p>
                  {point.examples && point.examples.length > 0 && (
                    <div className="mt-3 space-y-2 rounded-xl bg-subtle p-3.5">
                      {point.examples.map((example, exampleIdx) => (
                        <div key={exampleIdx} className="flex items-start gap-2 text-sm font-medium leading-6 text-ink">
                          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{example}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </section>

            {unit.keyVerbs && unit.keyVerbs.length > 0 && (
              <section className="border-t border-line pt-5">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-ink"><ListChecks className="h-4 w-4 text-brand" />대표 필수 동사</h3>
                <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                  {unit.keyVerbs.map((keyVerb, idx) => (
                    <div key={idx} className="rounded-2xl border border-line bg-subtle p-3.5 transition-colors hover:border-brand">
                      <div className="text-sm font-extrabold text-ink">{keyVerb.verb}</div>
                      <div className="mt-1 text-xs font-semibold text-muted">{keyVerb.meaning}</div>
                      {keyVerb.note && <div className="mt-2 text-[11px] leading-5 text-faint">ex) {keyVerb.note}</div>}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </article>
  );
};
