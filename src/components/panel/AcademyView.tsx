import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUp,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  RotateCcw,
  Search,
  XCircle,
} from 'lucide-react';
import { ACADEMY_LESSONS } from '../../data/academyCurriculum';
import type {
  AcademyLesson,
  DifficultyLevel,
  LessonProgressRecord,
} from '../../types/yuham';
import {
  computeAcademyStats,
  filterLessons,
  gradeLessonQuiz,
  type QuizGradeResult,
} from '../../utils/academyLogic';

interface AcademyViewProps {
  progressMap: Record<string, LessonProgressRecord>;
  onSaveProgress: (record: LessonProgressRecord) => Promise<void> | void;
}

const DIFF_LABELS: Record<DifficultyLevel, { label: string; color: string }> = {
  principiante: { label: 'Principiante', color: 'text-emerald-400 border-emerald-400/35' },
  intermedio: { label: 'Intermedio', color: 'text-[#C8A45C] border-[#C8A45C]/45' },
  avanzado: { label: 'Avanzado', color: 'text-[#E85D3A] border-[#E85D3A]/45' },
};

export const AcademyView: React.FC<AcademyViewProps> = ({
  progressMap,
  onSaveProgress,
}) => {
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyLevel | 'todos'>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(ACADEMY_LESSONS[0].id);
  const [copiedScript, setCopiedScript] = useState(false);

  // Interactive Quiz State per lesson
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizResult, setQuizResult] = useState<QuizGradeResult | null>(null);

  const listRef = useRef<HTMLElement | null>(null);
  const readerRef = useRef<HTMLElement | null>(null);

  const stats = useMemo(() => computeAcademyStats(ACADEMY_LESSONS, progressMap), [progressMap]);

  const filteredLessons = useMemo(
    () => filterLessons(ACADEMY_LESSONS, difficultyFilter, searchQuery),
    [difficultyFilter, searchQuery],
  );

  const activeLesson: AcademyLesson = useMemo(() => {
    const found = filteredLessons.find((l) => l.id === selectedLessonId);
    return found || filteredLessons[0] || ACADEMY_LESSONS[0];
  }, [filteredLessons, selectedLessonId]);

  const currentProgress: LessonProgressRecord = progressMap[activeLesson.id] || {
    lessonId: activeLesson.id,
    difficulty: activeLesson.difficulty,
    completed: false,
    quizScore: 0,
    quizTotal: activeLesson.quiz.length,
    quizPassed: false,
    checkedTasks: [],
  };

  useEffect(() => {
    setQuizAnswers({});
    setQuizResult(null);
    setCopiedScript(false);
  }, [activeLesson.id]);

  const handleToggleChecklist = async (taskIndex: number) => {
    const exists = currentProgress.checkedTasks.includes(taskIndex);
    const updatedTasks = exists
      ? currentProgress.checkedTasks.filter((i) => i !== taskIndex)
      : [...currentProgress.checkedTasks, taskIndex].sort((a, b) => a - b);

    await onSaveProgress({
      ...currentProgress,
      checkedTasks: updatedTasks,
    });
  };

  const handleCopyScript = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 1800);
    } catch {
      setCopiedScript(false);
    }
  };

  const handleSubmitQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = gradeLessonQuiz(activeLesson.quiz, quizAnswers);
    setQuizResult(result);

    await onSaveProgress({
      ...currentProgress,
      difficulty: activeLesson.difficulty,
      completed: result.passed ? true : currentProgress.completed,
      quizScore: Math.max(currentProgress.quizScore, result.score),
      quizTotal: result.total,
      quizPassed: currentProgress.quizPassed || result.passed,
    });
  };

  const handleRetryQuiz = () => {
    setQuizAnswers({});
    setQuizResult(null);
  };

  const allQuestionsAnswered = activeLesson.quiz.every(
    (q) => typeof quizAnswers[q.id] === 'number',
  );

  return (
    <div className="space-y-6">
      {/* KPI Progress Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#1F1F1F] border border-[#C8A45C]/25 rounded-2xl p-4">
          <p className="text-[11px] uppercase tracking-wider text-[#B8B2A6]">Progreso total</p>
          <p className="font-mono-num font-extrabold text-2xl text-[#C8A45C] mt-1">
            {stats.completedLessons}/{stats.totalLessons}
          </p>
          <p className="text-xs text-[#B8B2A6] mt-0.5">{stats.overallPercent}% completado</p>
        </div>
        <div className="bg-[#1F1F1F] border border-emerald-500/25 rounded-2xl p-4">
          <p className="text-[11px] uppercase tracking-wider text-[#B8B2A6]">Principiante</p>
          <p className="font-mono-num font-extrabold text-2xl text-emerald-400 mt-1">
            {stats.byDifficulty.principiante.quizzesPassed}/{stats.byDifficulty.principiante.total}
          </p>
          <p className="text-xs text-[#B8B2A6] mt-0.5">quizzes aprobados</p>
        </div>
        <div className="bg-[#1F1F1F] border border-[#C8A45C]/25 rounded-2xl p-4">
          <p className="text-[11px] uppercase tracking-wider text-[#B8B2A6]">Intermedio</p>
          <p className="font-mono-num font-extrabold text-2xl text-[#C8A45C] mt-1">
            {stats.byDifficulty.intermedio.quizzesPassed}/{stats.byDifficulty.intermedio.total}
          </p>
          <p className="text-xs text-[#B8B2A6] mt-0.5">quizzes aprobados</p>
        </div>
        <div className="bg-[#1F1F1F] border border-[#E85D3A]/25 rounded-2xl p-4">
          <p className="text-[11px] uppercase tracking-wider text-[#B8B2A6]">Avanzado</p>
          <p className="font-mono-num font-extrabold text-2xl text-[#E85D3A] mt-1">
            {stats.byDifficulty.avanzado.quizzesPassed}/{stats.byDifficulty.avanzado.total}
          </p>
          <p className="text-xs text-[#B8B2A6] mt-0.5">quizzes aprobados</p>
        </div>
      </div>

      {/* Filters & Search Bar */}
      <div className="bg-[#161616] border border-[#C8A45C]/25 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {(['todos', 'principiante', 'intermedio', 'avanzado'] as const).map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setDifficultyFilter(level)}
              className={`px-3.5 py-2 rounded-xl text-xs font-display font-bold capitalize transition cursor-pointer ${
                difficultyFilter === level
                  ? 'bg-[#C8A45C] text-[#0D0D0D]'
                  : 'bg-[#1F1F1F] text-[#B8B2A6] hover:text-[#F5F0E8]'
              }`}
            >
              {level === 'todos' ? `Todos (${ACADEMY_LESSONS.length})` : level}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#B8B2A6] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar tema, WhatsApp, TikTok..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/25 text-xs text-[#F5F0E8] placeholder:text-[#B8B2A6]/50 focus:border-[#C8A45C] focus:outline-none"
          />
        </div>
      </div>

      {/* Two-Column Curriculum List + Active Lesson Reader & Quiz */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left List */}
        <aside ref={listRef} className="lg:col-span-4 space-y-2.5 max-h-[760px] overflow-y-auto pr-1">
          {filteredLessons.length === 0 ? (
            <div className="bg-[#1F1F1F] border border-white/10 rounded-2xl p-6 text-center text-sm text-[#B8B2A6]">
              No hay lecciones con ese filtro. Prueba cambiar el nivel o búsqueda.
            </div>
          ) : (
            filteredLessons.map((lesson) => {
              const isSelected = lesson.id === activeLesson.id;
              const prog = progressMap[lesson.id];
              const diffStyle = DIFF_LABELS[lesson.difficulty];
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => {
                    setSelectedLessonId(lesson.id);
                    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                      setTimeout(() => {
                        readerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 40);
                    }
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer ${
                    isSelected
                      ? 'bg-[#262118] border-[#C8A45C]'
                      : 'bg-[#1F1F1F] border-white/10 hover:border-[#C8A45C]/45'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className={`text-[10px] font-bold uppercase tracking-wider border px-2 py-0.5 rounded ${diffStyle.color}`}>
                      {diffStyle.label}
                    </span>
                    <div className="flex items-center gap-1.5 text-[11px] font-mono-num text-[#B8B2A6]">
                      <span>{lesson.durationMin} min</span>
                      {prog?.quizPassed && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      )}
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-sm text-[#F5F0E8] leading-snug mb-1">
                    {lesson.title}
                  </h3>
                  <p className="text-xs text-[#B8B2A6] line-clamp-2">{lesson.courseTitle}</p>
                </button>
              );
            })
          )}
        </aside>

        {/* Right Reader + Interactive Quiz */}
        <article
          ref={readerRef}
          className="lg:col-span-8 bg-[#161616] border border-[#C8A45C]/30 rounded-[24px] p-6 sm:p-8 space-y-8 scroll-mt-24"
        >
          {/* Mobile Back to List Bar */}
          <div className="lg:hidden flex items-center justify-between pb-3 border-b border-white/10">
            <button
              type="button"
              onClick={() => listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#C8A45C] cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              Volver al temario ({filteredLessons.length} lecciones)
            </button>
          </div>

          {/* Lesson Header */}
          <header className="pb-6 border-b border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-3">
              <span className="font-bold uppercase tracking-[0.16em] text-[#C8A45C]">
                Curso {activeLesson.courseNumber} · {activeLesson.courseTitle}
              </span>
              <span className="font-mono-num text-[#B8B2A6]">
                Nivel {DIFF_LABELS[activeLesson.difficulty].label} · {activeLesson.durationMin} min
              </span>
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8] mb-3">
              {activeLesson.title}
            </h2>
            <p className="text-sm sm:text-base text-[#B8B2A6] mb-3">{activeLesson.summary}</p>
            <p className="text-xs text-[#C8A45C]">
              Objetivo práctico: <span className="text-[#F5F0E8]">{activeLesson.objective}</span>
            </p>
          </header>

          {/* Content Sections */}
          <div className="space-y-5">
            {activeLesson.sections.map((sec, idx) => (
              <section key={idx} className="bg-[#1F1F1F] rounded-2xl p-5 border border-white/5">
                <h3 className="font-display font-bold text-base text-[#F5F0E8] mb-2">
                  {sec.heading}
                </h3>
                <p className="text-sm text-[#B8B2A6] leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>

          {/* Step by step */}
          <section>
            <h3 className="font-display font-bold text-base text-[#F5F0E8] mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#C8A45C]" />
              Paso a paso ejecutable
            </h3>
            <ol className="space-y-2.5">
              {activeLesson.stepByStep.map((step, i) => (
                <li
                  key={i}
                  className="bg-[#1F1F1F] border border-white/5 rounded-xl px-4 py-3 text-sm text-[#F5F0E8] flex items-start gap-3"
                >
                  <span className="font-mono-num font-bold text-xs text-[#C8A45C] pt-0.5">
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Script / Template */}
          {activeLesson.templateScript && (
            <section className="bg-[#0D0D0D] border border-[#C8A45C]/35 rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#C8A45C]">
                  {activeLesson.templateScript.label}
                </p>
                <button
                  type="button"
                  onClick={() => handleCopyScript(activeLesson.templateScript!.content)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#F5F0E8] hover:text-[#C8A45C] bg-[#1F1F1F] px-3 py-1.5 rounded-lg transition cursor-pointer"
                >
                  {copiedScript ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copiar plantilla
                    </>
                  )}
                </button>
              </div>
              <pre className="text-xs sm:text-sm text-[#F5F0E8] whitespace-pre-wrap font-mono-num leading-relaxed">
                {activeLesson.templateScript.content}
              </pre>
            </section>
          )}

          {/* Action Checklist */}
          <section className="bg-[#1F1F1F] border border-[#C8A45C]/25 rounded-2xl p-5">
            <h3 className="font-display font-bold text-base text-[#F5F0E8] mb-3">
              Checklist de aplicación en tu negocio
            </h3>
            <div className="space-y-2.5 mb-4">
              {activeLesson.checklist.map((task, idx) => {
                const checked = currentProgress.checkedTasks.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleToggleChecklist(idx)}
                    className="w-full text-left flex items-start gap-3 p-3 rounded-xl bg-[#161616] hover:bg-[#242424] transition cursor-pointer"
                  >
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                        checked
                          ? 'bg-[#C8A45C] border-[#C8A45C] text-[#0D0D0D]'
                          : 'border-[#B8B2A6]/40'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                    <span
                      className={`text-sm ${
                        checked ? 'line-through text-[#B8B2A6]' : 'text-[#F5F0E8]'
                      }`}
                    >
                      {task}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#C8A45C]">
              Acción de esta semana:{' '}
              <span className="text-[#F5F0E8]">{activeLesson.weeklyAction}</span>
            </p>
          </section>

          {/* INTERACTIVE QUIZ SECTION */}
          <section
            id="lesson-quiz-section"
            className="bg-[#0D0D0D] border border-[#C8A45C]/50 rounded-[20px] p-6 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8A45C] mb-1">
                  Cuestionario de dominio del tema
                </p>
                <h3 className="font-display font-extrabold text-xl text-[#F5F0E8]">
                  Comprueba lo que aprendiste antes de avanzar
                </h3>
              </div>
              {currentProgress.quizPassed && (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-400/30 px-3 py-1.5 rounded-lg">
                  <Award className="w-4 h-4" />
                  Aprobado ({currentProgress.quizScore}/{currentProgress.quizTotal})
                </span>
              )}
            </div>

            <form onSubmit={handleSubmitQuiz} className="space-y-6">
              {activeLesson.quiz.map((q, qIdx) => {
                const chosen = quizAnswers[q.id];
                const gradedItem = quizResult?.perQuestion.find((p) => p.questionId === q.id);

                return (
                  <div key={q.id} className="space-y-2.5">
                    <p className="font-display font-bold text-sm sm:text-base text-[#F5F0E8]">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="space-y-2">
                      {q.options.map((optionText, optIdx) => {
                        const isPicked = chosen === optIdx;
                        const showFeedback = Boolean(quizResult);
                        const isRightOption = optIdx === q.correctIndex;

                        let borderClass = 'border-white/10 bg-[#161616] hover:border-[#C8A45C]/45';
                        if (isPicked && !showFeedback) {
                          borderClass = 'border-[#C8A45C] bg-[#262118]';
                        } else if (showFeedback && isRightOption) {
                          borderClass = 'border-emerald-500 bg-emerald-500/10';
                        } else if (showFeedback && isPicked && !isRightOption) {
                          borderClass = 'border-[#E85D3A] bg-[#E85D3A]/10';
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={Boolean(quizResult)}
                            onClick={() =>
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                            }
                            className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm text-[#F5F0E8] transition flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${borderClass}`}
                          >
                            <span>{optionText}</span>
                            {showFeedback && isRightOption && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            )}
                            {showFeedback && isPicked && !isRightOption && (
                              <XCircle className="w-4 h-4 text-[#E85D3A] shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {gradedItem && (
                      <p
                        className={`text-xs px-3 py-2 rounded-lg ${
                          gradedItem.isCorrect
                            ? 'text-emerald-300 bg-emerald-500/10'
                            : 'text-[#F5F0E8] bg-[#E85D3A]/15'
                        }`}
                      >
                        <strong>{gradedItem.isCorrect ? 'Correcto:' : 'Repaso clave:'}</strong>{' '}
                        {gradedItem.explanation}
                      </p>
                    )}
                  </div>
                );
              })}

              {!quizResult ? (
                <button
                  type="submit"
                  disabled={!allQuestionsAnswered}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm hover:brightness-105 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  {allQuestionsAnswered
                    ? 'Evaluar cuestionario'
                    : 'Responde todas las preguntas para evaluar'}
                </button>
              ) : (
                <div className="bg-[#161616] border border-[#C8A45C]/40 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-display font-extrabold text-lg text-[#F5F0E8]">
                      Resultado: {quizResult.score} de {quizResult.total} ({quizResult.percentage}%)
                    </p>
                    <p className="text-xs text-[#B8B2A6]">
                      {quizResult.passed
                        ? '¡Lección dominada y guardada en tu progreso!'
                        : 'Repasa las explicaciones y vuelve a intentarlo (mínimo 65% para aprobar).'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleRetryQuiz}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-[#C8A45C]/40 text-xs font-display font-bold text-[#F5F0E8] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Intentar de nuevo
                  </button>
                </div>
              )}
            </form>
          </section>
        </article>
      </div>
    </div>
  );
};
