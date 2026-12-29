import { useState, useEffect } from 'react';

const BOOKMARK_KEY = 'kang_grammar_bookmarks';
const PROGRESS_KEY = 'kang_grammar_progress';
const QUIZ_KEY = 'kang_grammar_completed_quizzes';
const WRONG_QUIZ_KEY = 'kang_grammar_wrong_quizzes';
const LAST_STUDY_KEY = 'kang_grammar_last_study';

export interface LastStudy {
  chapterId: string;
  unitId: string;
}

export function useStorage() {
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKMARK_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [completedSentences, setCompletedSentences] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [completedQuizzes, setCompletedQuizzes] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(QUIZ_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wrongQuizzes, setWrongQuizzes] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WRONG_QUIZ_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [lastStudy, setLastStudy] = useState<LastStudy | null>(() => {
    try {
      const saved = localStorage.getItem(LAST_STUDY_KEY);
      const parsed = saved ? JSON.parse(saved) : null;
      return parsed && parsed.chapterId && parsed.unitId ? parsed : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bookmarks));
    } catch (e) {
      console.error(e);
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(completedSentences));
    } catch (e) {
      console.error(e);
    }
  }, [completedSentences]);

  useEffect(() => {
    try {
      localStorage.setItem(QUIZ_KEY, JSON.stringify(completedQuizzes));
    } catch (e) {
      console.error(e);
    }
  }, [completedQuizzes]);

  useEffect(() => {
    try {
      localStorage.setItem(WRONG_QUIZ_KEY, JSON.stringify(wrongQuizzes));
    } catch (e) {
      console.error(e);
    }
  }, [wrongQuizzes]);

  useEffect(() => {
    try {
      if (lastStudy) localStorage.setItem(LAST_STUDY_KEY, JSON.stringify(lastStudy));
    } catch (e) {
      console.error(e);
    }
  }, [lastStudy]);

  const toggleBookmark = (id: string) => {
    setBookmarks(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleSentenceComplete = (id: string) => {
    setCompletedSentences(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // 퀴즈는 정답을 맞힌 경우 한 번만 기록 (토글 아님)
  const markQuizComplete = (id: string) => {
    setCompletedQuizzes(prev => (prev.includes(id) ? prev : [...prev, id]));
  };

  // 오답 기록: 틀렸을 때 추가, 정답 맞히면 제거
  const markQuizWrong = (id: string) => {
    setWrongQuizzes(prev => (prev.includes(id) ? prev : [...prev, id]));
  };

  const clearQuizWrong = (id: string) => {
    setWrongQuizzes(prev => prev.filter((item) => item !== id));
  };

  const isBookmarked = (id: string) => bookmarks.includes(id);
  const isCompleted = (id: string) => completedSentences.includes(id);

  return {
    bookmarks,
    completedSentences,
    completedQuizzes,
    wrongQuizzes,
    lastStudy,
    setLastStudy,
    toggleBookmark,
    toggleSentenceComplete,
    markQuizComplete,
    markQuizWrong,
    clearQuizWrong,
    isBookmarked,
    isCompleted
  };
}
