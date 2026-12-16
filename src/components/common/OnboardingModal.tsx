import React, { useState } from 'react';
import { vocabData } from '../../data/vocabData';
import {
  Compass,
  BookOpen,
  GraduationCap,
  Star,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface OnboardingModalProps {
  onClose: () => void;
}

const slides = [
  {
    icon: Compass,
    title: '길라잡이 커리큘럼으로 시작',
    desc: '2주/4주/8주 플랜 중 하나를 고르면 매일 학습할 분량이 정해집니다. Day 카드를 누르면 해당 문법 유닛으로 바로 이동하고, "단어 Day" 버튼으로 그날의 단어장에도 바로 갈 수 있어요.',
  },
  {
    icon: BookOpen,
    title: '예문 학습 + 쉐도잉 낭독',
    desc: '핵심 예문을 눈으로 익히고 스피커 버튼으로 발음을 들어보세요. x1/x2/x3 버튼으로 반복 재생 횟수를 조절할 수 있고, "유닛 전체 연속 낭독"으로 문장들을 끊김 없이 따라 읽어볼 수 있습니다.',
  },
  {
    icon: GraduationCap,
    title: `필수 영단어 ${vocabData.length.toLocaleString()}개`,
    desc: '초등/중등/고등 레벨을 선택하고 Day 단위로 30개씩 암기하세요. 뜻 가림/단어 가림 모드로 직접 회상 테스트를 하거나, 플래시카드 모드에서 Space/방향키로 빠르게 넘기며 외울 수 있습니다.',
  },
  {
    icon: Star,
    title: '북마크와 오답 노트로 복습',
    desc: '중요한 문장은 별표를 눌러 북마크에 저장하고 "모아듣기"로 반복 청취하세요. 퀴즈에서 틀린 문제는 오답 노트에 자동으로 모아져서 해당 유닛으로 바로 돌아가 다시 풀 수 있습니다.',
  },
];

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ onClose }) => {
  const [step, setStep] = useState(0);
  const slide = slides[step];
  const Icon = slide.icon;
  const isLast = step === slides.length - 1;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 sm:p-8 animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="온보딩 닫기"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-200 mb-4">
          <Icon className="w-6 h-6" />
        </div>

        <div className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
          사용법 {step + 1} / {slides.length}
        </div>
        <h3 className="text-xl font-black text-slate-900 mt-1 tracking-tight">{slide.title}</h3>
        <p className="text-sm text-slate-600 leading-relaxed mt-2.5 min-h-[84px]">{slide.desc}</p>

        <div className="flex items-center gap-1.5 mt-4">
          {slides.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${i === step ? 'w-6 bg-indigo-600' : 'w-1.5 bg-slate-200'}`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between mt-5">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="flex items-center gap-1 px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 disabled:opacity-40 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>이전</span>
          </button>

          {isLast ? (
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md shadow-indigo-100 transition-all"
            >
              학습 시작하기
            </button>
          ) : (
            <button
              onClick={() => setStep((s) => Math.min(slides.length - 1, s + 1))}
              className="flex items-center gap-1 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-100 transition-all"
            >
              <span>다음</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
