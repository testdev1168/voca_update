// 독해 학습 모드 공통 Props
import { ReadingPassage } from '../../../types';

export interface ModeProps {
  passage: ReadingPassage;
  onSpeak: (text: string) => void;
  isPlaying: boolean;
  playingText?: string | null;
}
