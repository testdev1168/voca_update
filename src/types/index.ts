export interface ExampleSentence {
  id: string;
  unitId: string;
  sentence: string;
  korean: string;
  explanation: string;
  breakdown?: {
    subject?: string;
    verb?: string;
    object?: string;
    indirectObject?: string;
    directObject?: string;
    complement?: string;
    modifier?: string;
  };
  tips?: string;
}

export interface QuizQuestion {
  id: string;
  unitId: string;
  type: 'fill-in' | 'multiple-choice' | 'order' | 'identify';
  question: string;
  koreanPrompt?: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface Unit {
  id: string;
  unitNumber: number;
  title: string;
  pattern: string; // e.g. "S + V"
  subtitle: string;
  coreConcept: string;
  detailedPoints: {
    title: string;
    description: string;
    examples?: string[];
  }[];
  keyVerbs: {
    verb: string;
    meaning: string;
    note?: string;
  }[];
  sentences: ExampleSentence[];
  quizzes: QuizQuestion[];
}

export interface Chapter {
  id: string;
  chapterNumber: number;
  title: string;
  part: string;
  description: string;
  quote?: string;
  overviewTable?: {
    form: string;
    pattern: string;
    coreMeaning: string;
    keyVerbs: string;
  }[];
  units: Unit[];
}

export interface BookmarkItem {
  sentenceId: string;
  chapterId: string;
  unitId: string;
  addedAt: number;
}

export interface StudyProgress {
  completedSentences: string[];
  completedQuizzes: string[];
  playbackRate: number; // 0.8, 1.0, 1.2
}

// SRS 간격 반복 복습: 단계별 복습 간격(일 단위) — 에빙하우스 망각곡선 기반
export const SRS_INTERVALS_DAYS = [1, 3, 7, 14, 30] as const;

export interface ReviewScheduleItem {
  nextAt: number; // 다음 복습 예정 시각 (timestamp, ms)
  stage: number; // SRS_INTERVALS_DAYS 배열의 인덱스 (범위를 벗어나면 복습 완료)
}

export type ReviewSchedule = Record<string, ReviewScheduleItem>;

export interface SrsWord {
  word: string;
  meaning: string;
  addedAt: number;
}

// 일일 학습 기록: 'YYYY-MM-DD' → 해당 날짜 학습 시간(초)
export type StudyLog = Record<string, number>;

// 오픽(OPIc) 스피킹 질문 데이터
export type OpicLevel = 'IM' | 'IH';

export interface OpicSampleAnswer {
  level: 'basic' | 'advanced'; // basic: IM 수준, advanced: IH 수준
  text: string;
  korean: string;
}

export interface OpicQuestion {
  id: string;
  level: OpicLevel;
  category: string; // 예: 자기소개, 취미, 가족...
  week: number; // 8주 로드맵의 주차 (1~8)
  question: string;
  korean: string;
  keyPhrases: string[]; // 외워두면 좋은 핵심 표현
  sampleAnswers: OpicSampleAnswer[];
  tip: string;
}

// 팝송 리스닝 가사 데이터
export interface LyricLine {
  text: string; // 영어 가사 한 줄
  korean: string; // 한글 해석
}

export interface LyricSong {
  id: string;
  title: string;
  artist: string;
  level: 'easy' | 'medium' | 'hard';
  note: string; // 학습 팁
  lines: LyricLine[];
}

// 독해 지문 데이터
export interface ReadingQuestion {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface ReadingPassage {
  id: string;
  level: 'easy' | 'medium' | 'hard';
  title: string;
  passage: string;
  koreanSummary: string;
  questions: ReadingQuestion[];
}

export type VocabLevel = 'elementary' | 'middle' | 'high';

export interface WordItem {
  id: string;
  word: string;
  meaning: string;
  level: VocabLevel;
  partOfSpeech: string;
  pronunciation?: string;
  exampleSentence: string;
  exampleKorean: string;
}
