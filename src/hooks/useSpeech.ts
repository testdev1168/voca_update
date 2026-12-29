import { useState, useEffect, useCallback, useRef } from 'react';

export function useSpeech() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentText, setCurrentText] = useState<string | null>(null);
  const [rate, setRate] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('kang_speech_rate');
      return saved ? Number(JSON.parse(saved)) : 1.0;
    } catch { return 1.0; }
  });
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);

  // 전역 배속 변경 시 localStorage 저장 + 모든 재생에即시 반영되도록 rate를 의존성에 포함
  useEffect(() => {
    try { localStorage.setItem('kang_speech_rate', JSON.stringify(rate)); } catch {}
  }, [rate]);

  // 연속 재생(쉐도잉 오토플레이) 상태
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [autoPlayIndex, setAutoPlayIndex] = useState<number>(-1);
  const autoPlayItemsRef = useRef<string[]>([]);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);
  const autoPlayIndexRef = useRef<number>(-1);
  const isAutoPlayingRef = useRef<boolean>(false);
  const speechRequestRef = useRef(0);
  const autoSpeakRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const updateVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length === 0) return;

      // 고품질 음성 우선순위: Neural/Premium/Natural > Google US > Microsoft > Samantha > en-US 기본 > en 전체
      const score = (v: SpeechSynthesisVoice): number => {
        const n = v.name.toLowerCase();
        const lang = v.lang.toLowerCase();
        if (!lang.startsWith('en')) return -1;
        let s = 0;
        if (lang === 'en-us') s += 10;
        if (n.includes('neural') || n.includes('premium') || n.includes('hd') || n.includes('enhanced')) s += 50;
        if (n.includes('natural')) s += 40;
        if (n.includes('google')) s += 35;
        if (n.includes('samantha') || n.includes('alex') || n.includes('daniel')) s += 30;
        if (n.includes('microsoft') || n.includes('aria') || n.includes('jenny') || n.includes('guy')) s += 25;
        if (v.localService) s += 5; // 로컬 서비스(오프라인) 가산점
        return s;
      };
      const sorted = [...voices].sort((a, b) => score(b) - score(a));
      const best = sorted[0];
      if (best && score(best) >= 0) {
        setVoice(best);
      }
    };

    updateVoices();
    window.speechSynthesis.onvoiceschanged = updateVoices;

    return () => {
      speechRequestRef.current += 1;
      autoSpeakRef.current = false;
      isAutoPlayingRef.current = false;
      window.speechSynthesis.onvoiceschanged = null;
      window.speechSynthesis.cancel();
      if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);
    };
  }, []);

  const stop = useCallback(() => {
    speechRequestRef.current += 1;
    autoSpeakRef.current = false;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (autoPlayTimerRef.current) {
      clearTimeout(autoPlayTimerRef.current);
      autoPlayTimerRef.current = null;
    }
    setIsPlaying(false);
    setCurrentText(null);
    setIsAutoPlaying(false);
    setAutoPlayIndex(-1);
    isAutoPlayingRef.current = false;
    autoPlayIndexRef.current = -1;
  }, []);

  const speak = useCallback(
    (text: string, customRate?: number, onEndCallback?: () => void) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        alert('이 브라우저는 음성 합성(TTS) 기능을 지원하지 않습니다.');
        return;
      }

      const requestId = ++speechRequestRef.current;
      if (!autoSpeakRef.current) {
        isAutoPlayingRef.current = false;
        autoPlayIndexRef.current = -1;
        setIsAutoPlaying(false);
        setAutoPlayIndex(-1);
        if (autoPlayTimerRef.current) {
          clearTimeout(autoPlayTimerRef.current);
          autoPlayTimerRef.current = null;
        }
      }

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = customRate ?? rate;
      if (voice) {
        utterance.voice = voice;
      }

      utterance.onstart = () => {
        if (requestId !== speechRequestRef.current) return;
        setIsPlaying(true);
        setCurrentText(text);
      };

      utterance.onend = () => {
        if (requestId !== speechRequestRef.current) return;
        setIsPlaying(false);
        setCurrentText(null);
        onEndCallback?.();
      };

      utterance.onerror = () => {
        if (requestId !== speechRequestRef.current) return;
        isAutoPlayingRef.current = false;
        autoPlayIndexRef.current = -1;
        setIsPlaying(false);
        setCurrentText(null);
        setIsAutoPlaying(false);
        setAutoPlayIndex(-1);
        if (autoPlayTimerRef.current) {
          clearTimeout(autoPlayTimerRef.current);
          autoPlayTimerRef.current = null;
        }
      };

      window.speechSynthesis.speak(utterance);
    },
    [rate, voice]
  );

  // 연속 재생 루프 처리
  const playNextAutoItem = useCallback(
    (index: number) => {
      if (!isAutoPlayingRef.current || index >= autoPlayItemsRef.current.length) {
        stop();
        return;
      }

      if (autoPlayTimerRef.current) {
        clearTimeout(autoPlayTimerRef.current);
        autoPlayTimerRef.current = null;
      }
      autoPlayIndexRef.current = index;
      setAutoPlayIndex(index);
      const textToPlay = autoPlayItemsRef.current[index];

      autoSpeakRef.current = true;
      try {
        speak(textToPlay, rate, () => {
          if (!isAutoPlayingRef.current) return;
          // 문장 낭독 완료 후 따라 읽기(쉐도잉)를 위한 1.8초 무음 버퍼
          autoPlayTimerRef.current = setTimeout(() => {
            if (isAutoPlayingRef.current) {
              playNextAutoItem(index + 1);
            }
          }, 1800);
        });
      } finally {
        autoSpeakRef.current = false;
      }
    },
    [speak, rate, stop]
  );

  const startAutoPlay = useCallback(
    (items: string[]) => {
      if (!items || items.length === 0) return;
      stop();
      autoPlayItemsRef.current = items;
      isAutoPlayingRef.current = true;
      setIsAutoPlaying(true);
      playNextAutoItem(0);
    },
    [stop, playNextAutoItem]
  );

  return {
    speak,
    stop,
    isPlaying,
    currentText,
    rate,
    setRate,
    isAutoPlaying,
    autoPlayIndex,
    startAutoPlay
  };
}
