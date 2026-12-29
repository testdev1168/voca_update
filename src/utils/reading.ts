import type { ReadingQuestion } from '../types';

export function countAnsweredQuestions(
  questions: ReadingQuestion[],
  answers: Readonly<Record<string, number | null | undefined>>
): number {
  return questions.filter((question) => {
    const answer = answers[question.id];
    return answer !== null && answer !== undefined;
  }).length;
}
