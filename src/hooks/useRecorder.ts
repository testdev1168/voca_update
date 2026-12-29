import { useState, useRef, useCallback, useEffect } from 'react';

export interface Recording {
  id: string;
  blobUrl: string;
  durationSec: number;
  createdAt: number;
  questionId?: string;
}

export function useRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const mountedRef = useRef(true);
  const startPendingRef = useRef(false);
  const generationRef = useRef(0);
  const sequenceRef = useRef(0);
  const recordingsRef = useRef<Recording[]>([]);

  useEffect(() => {
    recordingsRef.current = recordings;
  }, [recordings]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      generationRef.current += 1;
      if (timerRef.current) clearInterval(timerRef.current);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
      recordingsRef.current.forEach((recording) => URL.revokeObjectURL(recording.blobUrl));
      recordingsRef.current = [];
    };
  }, []);

  const clearRecordings = useCallback(() => {
    generationRef.current += 1;
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    mediaRecorderRef.current = null;
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    recordingsRef.current.forEach((recording) => URL.revokeObjectURL(recording.blobUrl));
    recordingsRef.current = [];
    setRecordings([]);
    setIsRecording(false);
    setElapsedSec(0);
  }, []);

  const startRecording = useCallback(async (questionId?: string) => {
    if (startPendingRef.current || (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive')) return false;
    if (!navigator.mediaDevices?.getUserMedia) {
      alert('이 브라우저는 마이크 녹음을 지원하지 않습니다.');
      return false;
    }

    startPendingRef.current = true;
    const requestGeneration = generationRef.current;
    let stream: MediaStream | null = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mountedRef.current || requestGeneration !== generationRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return false;
      }

      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      const startedAt = Date.now();
      const generation = requestGeneration;
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
        const url = URL.createObjectURL(blob);
        stream?.getTracks().forEach((track) => track.stop());
        if (!mountedRef.current || generation !== generationRef.current) {
          URL.revokeObjectURL(url);
          return;
        }
        const recording: Recording = {
          id: `rec-${Date.now()}-${sequenceRef.current++}`,
          blobUrl: url,
          durationSec: Math.round((Date.now() - startedAt) / 1000),
          createdAt: Date.now(),
          questionId,
        };
        recordingsRef.current = [recording, ...recordingsRef.current];
        setRecordings(recordingsRef.current);
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setElapsedSec(0);
      timerRef.current = setInterval(() => setElapsedSec((seconds) => seconds + 1), 1000);
      return true;
    } catch {
      stream?.getTracks().forEach((track) => track.stop());
      alert('마이크 접근이 거부되었습니다. 브라우저설정에서 마이크 권한을 허용해 주세요.');
      return false;
    } finally {
      startPendingRef.current = false;
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (startPendingRef.current) generationRef.current += 1;
    const recorder = mediaRecorderRef.current;
    mediaRecorderRef.current = null;
    if (recorder && recorder.state !== 'inactive') recorder.stop();
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsRecording(false);
  }, []);

  const deleteRecording = useCallback((id: string) => {
    const target = recordingsRef.current.find((recording) => recording.id === id);
    if (!target) return;
    URL.revokeObjectURL(target.blobUrl);
    const next = recordingsRef.current.filter((recording) => recording.id !== id);
    recordingsRef.current = next;
    setRecordings(next);
  }, []);

  return { isRecording, elapsedSec, recordings, startRecording, stopRecording, deleteRecording, clearRecordings };
}
