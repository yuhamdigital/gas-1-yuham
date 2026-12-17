import type {
  AcademyLesson,
  DifficultyLevel,
  LessonProgressRecord,
  LessonQuizQuestion,
} from '../types/yuham';

export interface QuizGradeResult {
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  perQuestion: {
    questionId: string;
    selectedIndex: number | undefined;
    correctIndex: number;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export const PASSING_THRESHOLD = 0.65;

export function gradeLessonQuiz(
  questions: LessonQuizQuestion[],
  selectedAnswers: Record<string, number>,
): QuizGradeResult {
  const total = questions.length;
  if (total === 0) {
    return { score: 0, total: 0, percentage: 100, passed: true, perQuestion: [] };
  }

  let score = 0;
  const perQuestion = questions.map((q) => {
    const selectedIndex = selectedAnswers[q.id];
    const isCorrect = selectedIndex === q.correctIndex;
    if (isCorrect) score += 1;
    return {
      questionId: q.id,
      selectedIndex,
      correctIndex: q.correctIndex,
      isCorrect,
      explanation: q.explanation,
    };
  });

  const percentage = Math.round((score / total) * 100);
  const passed = score / total >= PASSING_THRESHOLD;

  return {
    score,
    total,
    percentage,
    passed,
    perQuestion,
  };
}

export function filterLessons(
  lessons: AcademyLesson[],
  difficulty: DifficultyLevel | 'todos',
  searchQuery: string,
): AcademyLesson[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return lessons.filter((lesson) => {
    const matchesDiff = difficulty === 'todos' || lesson.difficulty === difficulty;
    if (!matchesDiff) return false;
    if (!normalizedQuery) return true;
    return (
      lesson.title.toLowerCase().includes(normalizedQuery) ||
      lesson.summary.toLowerCase().includes(normalizedQuery) ||
      lesson.courseTitle.toLowerCase().includes(normalizedQuery)
    );
  });
}

export interface AcademyStats {
  totalLessons: number;
  completedLessons: number;
  quizzesPassed: number;
  overallPercent: number;
  byDifficulty: Record<
    DifficultyLevel,
    {
      total: number;
      completed: number;
      quizzesPassed: number;
    }
  >;
}

export function computeAcademyStats(
  lessons: AcademyLesson[],
  progressMap: Record<string, LessonProgressRecord>,
): AcademyStats {
  const byDifficulty: AcademyStats['byDifficulty'] = {
    principiante: { total: 0, completed: 0, quizzesPassed: 0 },
    intermedio: { total: 0, completed: 0, quizzesPassed: 0 },
    avanzado: { total: 0, completed: 0, quizzesPassed: 0 },
  };

  let completedLessons = 0;
  let quizzesPassed = 0;

  for (const lesson of lessons) {
    byDifficulty[lesson.difficulty].total += 1;
    const prog = progressMap[lesson.id];
    if (prog?.completed) {
      completedLessons += 1;
      byDifficulty[lesson.difficulty].completed += 1;
    }
    if (prog?.quizPassed) {
      quizzesPassed += 1;
      byDifficulty[lesson.difficulty].quizzesPassed += 1;
    }
  }

  const totalLessons = lessons.length;
  const overallPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return {
    totalLessons,
    completedLessons,
    quizzesPassed,
    overallPercent,
    byDifficulty,
  };
}
