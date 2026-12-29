import { curriculumPlans } from '../data/curriculumData';

export type CurriculumPlanId = '2weeks' | '4weeks' | '8weeks';

export interface CurriculumDay {
  dayNumber: number;
  weekNumber: number;
  title: string;
  focus: string;
  chapterId: string;
  unitId: string;
  unitIds: string[];
  goalSummary: string;
}

export function getCurriculumDays(planId: CurriculumPlanId): CurriculumDay[] {
  const plan = curriculumPlans.find((item) => item.id === planId) ?? curriculumPlans[1];
  return plan.days.map((day) => {
    const range = day.goalSummary.match(/Unit\s+(\d+)(?:~(\d+))?/);
    const fallback = day.unitId.match(/(\d+)$/)?.[1];
    const start = Number(range?.[1] ?? fallback ?? day.dayNumber);
    const end = Math.max(start, Number(range?.[2] ?? start));
    const unitIds = Array.from({ length: end - start + 1 }, (_, index) => `unit-${String(start + index).padStart(2, '0')}`);
    return {
      dayNumber: day.dayNumber,
      weekNumber: Math.ceil(day.dayNumber / 7),
      title: day.title,
      focus: day.focus,
      chapterId: day.chapterId,
      unitId: day.unitId,
      unitIds,
      goalSummary: day.goalSummary,
    };
  });
}

export function getCurriculumDayForUnit(planId: CurriculumPlanId, unitId: string): CurriculumDay | null {
  return getCurriculumDays(planId).find((day) => day.unitIds.includes(unitId)) ?? null;
}
