import React, { useEffect, useRef, useState } from 'react';
import {
  Compass,
  BookOpen,
  GraduationCap,
  Star,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

interface OnboardingModalProps {
  onClose: () => void;
}

const slides = [
  {
    icon: Compass,
    title: '나에게 맞는 길부터 시작하세요',
    desc: '2주·4주·8주 플랜 중 하나를 고르면 매일 학습할 분량이 정해집니다. Day 카드를 누르면 해당 문법 유닛과 단어장으로 바로 이동할 수 있어요.',
  },
  {
    icon: BookOpen,
    title: '보고, 듣고, 따라 말하세요',
    desc: '핵심 예문의 발음을 듣고 반복 재생과 쉐도잉으로 입에 익혀보세요. 문장을 구성하는 단어를 누르면 뜻과 품사도 바로 확인할 수 있습니다.',
  },
  {
    icon: GraduationCap,
    title: '레벨별 필수 영단어',
    desc: '초등·중등·고등 레벨을 선택하고 Day 단위로 학습하세요. 뜻 가리기와 플래시카드 모드로 직접 회상하며 오래 기억에 남길 수 있습니다.',
  },
  {
    icon: Star,
    title: '복습이 학습을 완성합니다',
    desc: '중요한 문장은 북마크에 저장하고, 틀린 문제는 오답 노트에서 다시 풀어보세요. SRS 복습 일정이 다음에 볼 시점까지 자동으로 관리해줍니다.',
  },
];

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ onClose }) => {
  const [step, setStep] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const slide = slides[step];
  const Icon = slide.icon;
  const isLast = step === slides.length - 1;

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';

    const getFocusableElements = () => Array.from(
      dialog.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'),
    ).filter((element) => element.getClientRects().length > 0);

    const focusableElements = getFocusableElements();
    (focusableElements[0] ?? dialog).focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;

      const elements = getFocusableElements();
      if (elements.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = elements[0];
      const last = elements[elements.length - 1];
      const activeElement = document.activeElement;
      if (!dialog.contains(activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-[#0b1020]/70 backdrop-blur-md" onClick={onClose} />
      <div ref={dialogRef} tabIndex={-1} className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[28px] border border-line bg-surface text-ink shadow-2xl animate-fadeIn" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
        <div className="relative overflow-hidden bg-[#172033] px-6 py-6 text-white sm:px-8">
          <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full border border-white/10" />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-indigo-200"><Sparkles className="h-5 w-5" /></span>
              <div>
                <p className="text-sm font-extrabold">보카그래머 시작 가이드</p>
                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Welcome to your English studio</p>
              </div>
            </div>
            <button onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 hover:bg-white/10 hover:text-white" aria-label="온보딩 닫기">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand">Step {String(step + 1).padStart(2, '0')}</span>
            <span className="text-[11px] font-bold tabular-nums text-faint">{step + 1} / {slides.length}</span>
          </div>
          <div className="mt-3 flex items-center gap-1.5">
            {slides.map((_, i) => (
              <span key={i} className={`h-1 rounded-full transition-all ${i === step ? 'flex-[2] bg-brand' : 'flex-1 bg-subtle'}`} />
            ))}
          </div>

          <span className="mt-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand"><Icon className="h-5 w-5" /></span>
          <h3 id="onboarding-title" className="text-balance mt-4 text-2xl font-extrabold tracking-[-0.03em] text-ink">{slide.title}</h3>
          <p className="mt-3 min-h-[96px] text-sm leading-6 text-muted sm:text-[15px] sm:leading-7">{slide.desc}</p>

          <div className="mt-7 flex items-center justify-between gap-3 border-t border-line pt-5">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="secondary-button disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />이전
            </button>
            {isLast ? (
              <button onClick={onClose} className="primary-button">학습 시작하기<ChevronRight className="h-4 w-4" /></button>
            ) : (
              <button onClick={() => setStep((s) => Math.min(slides.length - 1, s + 1))} className="primary-button">다음<ChevronRight className="h-4 w-4" /></button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
