import React from 'react';
import { Download, X, Share } from 'lucide-react';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

interface InstallBannerProps {
  deferredPrompt: BeforeInstallPromptEvent | null;
  isIOS: boolean;
  onInstall: () => void;
  onDismiss: () => void;
}

export const InstallBanner: React.FC<InstallBannerProps> = ({
  deferredPrompt,
  isIOS,
  onInstall,
  onDismiss,
}) => {
  return (
    <div className="fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] lg:bottom-6 left-0 right-0 z-40 px-3.5 sm:px-6 pointer-events-none">
      <div className="mx-auto w-full max-w-[1440px] pointer-events-auto flex items-center justify-between gap-3 bg-slate-900/95 backdrop-blur-md text-white rounded-2xl px-4 py-3 shadow-2xl border border-slate-700">
        <div className="flex items-center gap-3 min-w-0">
          <span className="p-2 rounded-xl bg-indigo-500/20 text-indigo-300 shrink-0">
            {isIOS ? <Share className="w-4 h-4" /> : <Download className="w-4 h-4" />}
          </span>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-black">홈 화면에 설치해서 앱처럼 사용</div>
            <div className="text-[11px] text-slate-400 truncate">
              {isIOS
                ? "Safari 하단 공유 버튼 → '홈 화면에 추가'를 누르면 설치됩니다"
                : '한 번 설치하면 오프라인에서도 바로 실행할 수 있어요'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {deferredPrompt && (
            <button
              onClick={onInstall}
              className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors"
            >
              설치하기
            </button>
          )}
          <button
            onClick={onDismiss}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="설치 배너 닫기"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
