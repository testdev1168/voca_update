import { useState, useEffect, useCallback, useRef } from 'react';

export function useSpeech() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentText, setCurrentText] = useState<string | null>(null);
  const [rate, setRate] = useState<number>(1.0);
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);

  // 연속 재생(쉐도잉 오토플레이) 상태
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [autoPlayIndex, setAutoPlayIndex] = useState<number>(-1);
  const autoPlayItemsRef = useRef<string[]>([]);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);
  const autoPlayIndexRef = useRef<number>(-1);
  const isAutoPlayingRef = useRef<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const updateVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      const enVoice =
        voices.find(
          (v) =>
            v.lang.startsWith('en-US') &&
            (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha'))
        ) ||
        voices.find((v) => v.lang.startsWith('en-US')) ||
        voices.find((v) => v.lang.startsWith('en'));
      if (enVoice) {
        setVoice(enVoice);
      }
    };

    updateVoices();
    window.speechSynthesis.onvoiceschanged = updateVoices;

    return () => {
      window.speechSynthesis.cancel();
      if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);
    };
  }, []);

  const stop = useCallback(() => {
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

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = customRate || rate;
      if (voice) {
        utterance.voice = voice;
      }

      utterance.onstart = () => {
        setIsPlaying(true);
        setCurrentText(text);
      };

      utterance.onend = () => {
        setIsPlaying(false);
        setCurrentText(null);
        if (onEndCallback) onEndCallback();
      };

      utterance.onerror = () => {
        setIsPlaying(false);
        setCurrentText(null);
        if (onEndCallback) onEndCallback();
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

      autoPlayIndexRef.current = index;
      setAutoPlayIndex(index);
      const textToPlay = autoPlayItemsRef.current[index];

      speak(textToPlay, rate, () => {
        if (!isAutoPlayingRef.current) return;
        // 문장 낭독 완료 후 따라 읽기(쉐도잉)를 위한 1.8초 무음 버퍼
        autoPlayTimerRef.current = setTimeout(() => {
          if (isAutoPlayingRef.current) {
            playNextAutoItem(index + 1);
          }
        }, 1800);
      });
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
