import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  FileText,
  LayoutDashboard,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  DIAG_NAME,
  OFFER_PRICING,
  PANEL_NAME,
} from '../constants/brand';
import { trackAttributionEvent } from '../services/firebase';
import type { BottleneckAxis, DiagnosisAnswers, DiagnosisPayload } from '../types/yuham';
import {
  AXIS_DATA,
  buildStructuredDiagnosis,
  DIAGNOSIS_QUESTIONS,
  getToolsForBusinessType,
} from '../utils/diagnosisEngine';

interface DiagnosticoPageProps {
  onOpenPanelWithDiagnosis: (payload: DiagnosisPayload) => void;
}

type QuizPhase = 'intro' | 'quiz' | 'analyzing' | 'result';

function formatDiagnosisSummaryText(payload: DiagnosisPayload, axisName: string): string {
  return [
    `DIAGNÓSTICO DIGITAL — ${payload.businessName}`,
    `Rubro: ${payload.industry}`,
    `Oferta estrella: ${payload.offer}`,
    `Cuello de botella principal: ${axisName}`,
    '',
    'PLAN SUGERIDO (30 DÍAS):',
    ...payload.plan30Days.map((step, i) => `${i + 1}. ${step}`),
    '',
    'HERRAMIENTAS RECOMENDADAS:',
    ...payload.tools.map((t) => `- ${t}`),
    '',
    `Generado el ${new Date(payload.generatedAt).toLocaleDateString('es-ES')}`,
  ].join('\n');
}

export const DiagnosticoPage: React.FC<DiagnosticoPageProps> = ({
  onOpenPanelWithDiagnosis,
}) => {
  const [phase, setPhase] = useState<QuizPhase>('intro');
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<DiagnosisAnswers>({
    tipo: 'servicios',
    dolor: 'conversion',
    presencia: 'redes',
    contenido: 'aveces',
    anuncios: 'nunca',
    estrella: '',
    whatsapp: '',
    email: '',
    negocio: '',
  });
  const [resultPayload, setResultPayload] = useState<DiagnosisPayload | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const currentQuestion = DIAGNOSIS_QUESTIONS[stepIndex];
  const progressPct = Math.round(((stepIndex + 1) / DIAGNOSIS_QUESTIONS.length) * 100);

  const handleSelectChoice = (field: keyof DiagnosisAnswers, value: string) => {
    setAnswers((prev) => ({ ...prev, [field]: value }));
    if (stepIndex < DIAGNOSIS_QUESTIONS.length - 1) {
      setStepIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleFinishQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    setPhase('analyzing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const built = buildStructuredDiagnosis(answers);
    void trackAttributionEvent('cta_click', `diagnostico_completado_${built.bottleneck}`, 'diagnostico');
    setTimeout(() => {
      setResultPayload(built);
      setPhase('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1000);
  };

  const activeAxisKey: BottleneckAxis = resultPayload?.bottleneck || answers.dolor || 'conversion';
  const activeAxis = AXIS_DATA[activeAxisKey];
  const recommendedTools = getToolsForBusinessType(answers.tipo);

  const handleDownloadReadable = () => {
    if (!resultPayload) return;
    const text = formatDiagnosisSummaryText(resultPayload, activeAxis.name);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resumen-diagnostico-${resultPayload.bottleneck}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadJson = () => {
    if (!resultPayload) return;
    const blob = new Blob([JSON.stringify(resultPayload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `diagnostico-${resultPayload.bottleneck}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopySummary = async () => {
    if (!resultPayload) return;
    try {
      await navigator.clipboard.writeText(
        formatDiagnosisSummaryText(resultPayload, activeAxis.name),
      );
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <main className="relative min-h-[calc(100vh-140px)] py-10 sm:py-16 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[460px] bg-[radial-gradient(ellipse_at_top,rgba(200,164,92,0.14),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'radial-gradient(#C8A45C 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
        {/* FASE 0: PANTALLA DE CONTEXTO */}
        {phase === 'intro' && (
          <section className="bg-[#161616]/95 border border-[#C8A45C]/35 rounded-[24px] p-7 sm:p-12 text-center shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)]">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8A45C] mb-3">
              {DIAG_NAME} · Evaluación Gratuita
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#F5F0E8] leading-[1.12] mb-5">
              Descubre exactamente qué frena las ventas de{' '}
              <span className="font-serif-accent text-[#C8A45C]">tu</span> negocio
            </h1>
            <p className="text-base sm:text-lg text-[#B8B2A6] max-w-xl mx-auto mb-8">
              6 preguntas. 2 minutos. Al terminar ves tu punto crítico real y tus primeras 3 acciones concretas para ejecutar esta semana. Sin tarjeta ni llamadas obligatorias.
            </p>

            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto py-5 mb-8 border-y border-[#C8A45C]/20 text-center">
              <div>
                <p className="font-mono-num text-xl font-bold text-[#C8A45C]">6</p>
                <p className="text-xs text-[#B8B2A6]">preguntas</p>
              </div>
              <div>
                <p className="font-mono-num text-xl font-bold text-[#F5F0E8]">2 min</p>
                <p className="text-xs text-[#B8B2A6]">duración</p>
              </div>
              <div>
                <p className="font-mono-num text-xl font-bold text-[#F5F0E8]">$0</p>
                <p className="text-xs text-[#B8B2A6]">mini-plan hoy</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                void trackAttributionEvent('cta_click', 'diagnostico_inicio', 'diagnostico');
                setStepIndex(0);
                setPhase('quiz');
              }}
              className="btn-gold-shimmer inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-base cursor-pointer"
            >
              Empezar diagnóstico gratis
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>
        )}

        {/* FASE 1: QUIZ 6 PASOS */}
        {phase === 'quiz' && currentQuestion && (
          <section className="bg-[#161616]/95 border border-[#C8A45C]/30 rounded-[24px] p-6 sm:p-10">
            <div className="mb-8">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
                <span className="font-mono-num font-bold text-[#C8A45C]">
                  {currentQuestion.label} · {currentQuestion.topic}
                </span>
                <span className="font-mono-num text-[#B8B2A6]">{progressPct}%</span>
              </div>
              <div className="h-2 w-full bg-[#1F1F1F] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#C8A45C] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8] mb-2">
              {currentQuestion.title}
            </h2>
            <p className="text-sm text-[#B8B2A6] mb-7">{currentQuestion.subtitle}</p>

            {currentQuestion.type === 'choice' && currentQuestion.options && (
              <div className="space-y-3">
                {currentQuestion.options.map((opt) => {
                  const selected =
                    answers[currentQuestion.id as keyof DiagnosisAnswers] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() =>
                        handleSelectChoice(currentQuestion.id as keyof DiagnosisAnswers, opt.value)
                      }
                      className={`w-full text-left p-5 rounded-[18px] border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        selected
                          ? 'bg-[#262118] border-[#C8A45C] text-[#F5F0E8]'
                          : 'bg-[#1F1F1F] border-[#C8A45C]/20 hover:border-[#C8A45C]/60 text-[#F5F0E8]'
                      }`}
                    >
                      <div>
                        <p className="font-display font-bold text-base mb-0.5">{opt.title}</p>
                        <p className="text-xs sm:text-sm text-[#B8B2A6]">{opt.subtitle}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#C8A45C] shrink-0" />
                    </button>
                  );
                })}
              </div>
            )}

            {currentQuestion.type === 'text' && (
              <form onSubmit={handleFinishQuiz} className="space-y-5">
                <div>
                  <label
                    htmlFor="diag-negocio"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#B8B2A6] mb-2"
                  >
                    Nombre de tu negocio (opcional)
                  </label>
                  <input
                    id="diag-negocio"
                    type="text"
                    value={answers.negocio || ''}
                    onChange={(e) => setAnswers((p) => ({ ...p, negocio: e.target.value }))}
                    placeholder="Ej: Barbería El Corte Fino"
                    className="w-full px-3.5 sm:px-4 py-3.5 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/30 text-[#F5F0E8] placeholder:text-[#B8B2A6]/60 focus:border-[#C8A45C] focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="diag-estrella"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#B8B2A6] mb-2"
                  >
                    Tu producto o servicio estrella *
                  </label>
                  <input
                    id="diag-estrella"
                    type="text"
                    required
                    value={answers.estrella || ''}
                    onChange={(e) => setAnswers((p) => ({ ...p, estrella: e.target.value }))}
                    placeholder={currentQuestion.placeholder}
                    className="w-full px-3.5 sm:px-4 py-3.5 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/30 text-[#F5F0E8] placeholder:text-[#B8B2A6]/60 focus:border-[#C8A45C] focus:outline-none text-sm"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="diag-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#B8B2A6] mb-2"
                    >
                      Correo electrónico (opcional)
                    </label>
                    <input
                      id="diag-email"
                      type="email"
                      value={answers.email || ''}
                      onChange={(e) => setAnswers((p) => ({ ...p, email: e.target.value }))}
                      placeholder="Ej: tu@correo.com"
                      className="w-full px-3.5 sm:px-4 py-3.5 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/30 text-[#F5F0E8] placeholder:text-[#B8B2A6]/60 focus:border-[#C8A45C] focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="diag-whatsapp"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#B8B2A6] mb-2"
                    >
                      WhatsApp (opcional)
                    </label>
                    <input
                      id="diag-whatsapp"
                      type="tel"
                      value={answers.whatsapp || ''}
                      onChange={(e) => setAnswers((p) => ({ ...p, whatsapp: e.target.value }))}
                      placeholder="Ej: +57 300 000 0000"
                      className="w-full px-3.5 sm:px-4 py-3.5 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/30 text-[#F5F0E8] placeholder:text-[#B8B2A6]/60 focus:border-[#C8A45C] focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-gold-shimmer w-full min-h-[48px] py-3.5 px-4 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm sm:text-base text-center cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>Ver mi diagnóstico</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </form>
            )}

            <div className="mt-6 flex items-center justify-between text-xs text-[#B8B2A6]">
              {stepIndex > 0 ? (
                <button
                  type="button"
                  onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                  className="inline-flex items-center gap-1.5 hover:text-[#F5F0E8] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Pregunta anterior
                </button>
              ) : (
                <span />
              )}
              <span>Sin tarjeta · Respuesta inmediata</span>
            </div>
          </section>
        )}

        {/* FASE 2: PREPARANDO INFORME */}
        {phase === 'analyzing' && (
          <section className="bg-[#161616] border border-[#C8A45C]/35 rounded-[24px] p-12 text-center">
            <div className="w-16 h-16 rounded-full border-2 border-[#C8A45C] border-t-transparent animate-spin mx-auto mb-6" />
            <h2 className="font-display font-extrabold text-2xl text-[#F5F0E8] mb-2">
              Preparando tu informe…
            </h2>
            <p className="text-sm text-[#B8B2A6]">
              Cruzando tu cuello de botella con las acciones de mayor impacto esta semana.
            </p>
          </section>
        )}

        {/* FASE 3: ENTREGA REAL GRATIS + OFERTA $47 */}
        {phase === 'result' && resultPayload && (
          <div className="space-y-8">
            <section className="bg-[#161616]/95 border border-[#C8A45C]/35 rounded-[24px] p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8A45C]">
                  Tu Eje Crítico: {activeAxis.name}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F0E8] bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/15 px-3 py-1.5 rounded-lg transition cursor-pointer"
                  >
                    {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#C8A45C]" />}
                    {copiedSummary ? 'Copiado' : 'Copiar resumen'}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadReadable}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F0E8] bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-[#C8A45C]/30 px-3 py-1.5 rounded-lg transition cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#C8A45C]" />
                    Descargar resumen (.txt)
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadJson}
                    title="Formato técnico compatible para importar luego"
                    className="inline-flex items-center gap-1.5 text-xs text-[#B8B2A6] hover:text-[#F5F0E8] bg-[#161616] border border-white/10 px-2.5 py-1.5 rounded-lg transition cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    .JSON
                  </button>
                </div>
              </div>

              <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8] leading-tight mb-3">
                {activeAxis.headline}
              </h1>
              <p className="text-[#B8B2A6] leading-relaxed mb-3">
                {activeAxis.diagnosisSummary}
              </p>
              <p className="text-sm text-[#E85D3A] mb-7">
                {activeAxis.costOfInaction}
              </p>

              <h2 className="font-display font-bold text-lg text-[#F5F0E8] mb-3">
                Tus 3 primeras acciones concretas (para ejecutar esta semana)
              </h2>
              <div className="divide-y divide-white/10 border-t border-white/10 mb-7">
                {activeAxis.topThreeActions.map((act, idx) => (
                  <div key={idx} className="py-4 sm:py-5">
                    <p className="font-mono-num text-xs font-bold text-[#C8A45C] mb-1">
                      {act.order}
                    </p>
                    <h3 className="font-display font-bold text-base text-[#F5F0E8] mb-1">
                      {act.title}
                    </h3>
                    <p className="text-sm text-[#B8B2A6]">{act.how}</p>
                  </div>
                ))}
              </div>

              <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B8B2A6] mb-1">
                    Herramientas sugeridas para {resultPayload.industry}
                  </p>
                  <p className="text-xs text-[#F5F0E8]">
                    {recommendedTools.join(' · ')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    void trackAttributionEvent('cta_click', 'diagnostico_abrir_panel', 'diagnostico');
                    onOpenPanelWithDiagnosis(resultPayload);
                  }}
                  className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1F1F1F] border border-[#C8A45C]/50 text-xs font-display font-bold text-[#C8A45C] hover:bg-[#262118] transition cursor-pointer"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Cargar plan en {PANEL_NAME}
                </button>
              </div>
            </section>

            {/* Oferta $47 Diagnóstico Digital + Explicación clara de Base de Operaciones */}
            <section className="bg-[#1F1F1F] border border-[#C8A45C] rounded-[24px] p-6 sm:p-10 shadow-[0_0_50px_rgba(200,164,92,0.14)]">
              <div className="grid md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-7">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8A45C] mb-2">
                    {DIAG_NAME} · Versión Completa + Acceso a {PANEL_NAME}
                  </p>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8] mb-3">
                    Tu plan COMPLETO de 30 días, listo para ejecutar paso a paso
                  </h2>
                  <p className="text-sm text-[#B8B2A6] mb-5 leading-relaxed">
                    Recibes tu estrategia completa por WhatsApp y activamos tu cuenta privada en <strong className="text-[#F5F0E8]">{PANEL_NAME}</strong>: tu centro de control todo-en-uno para armar tu web sin saber programar, seguir tu rutina diaria y estudiar guías prácticas.
                  </p>

                  <ul className="space-y-2.5 text-sm text-[#F5F0E8] mb-6">
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#C8A45C] shrink-0 mt-1" />
                      <span>Las 30 acciones en orden exacto con guía "cómo hacerlo" y checklist</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#C8A45C] shrink-0 mt-1" />
                      <span>Constructor Web Pro pre-cargado con tu diagnóstico para publicar gratis</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#C8A45C] shrink-0 mt-1" />
                      <span>Academia completa (27 lecciones por nivel con cuestionarios interactivos)</span>
                    </li>
                  </ul>

                  <div className="flex flex-wrap items-baseline gap-3 mb-2">
                    <span className="font-mono-num text-lg text-[#B8B2A6] line-through">
                      ${OFFER_PRICING.diagnosticoRegular}
                    </span>
                    <span className="font-mono-num font-extrabold text-4xl text-[#C8A45C]">
                      ${OFFER_PRICING.diagnosticoLaunch}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#E85D3A]">
                      Precio de lanzamiento · primeros 10 negocios
                    </span>
                  </div>

                  <p className="flex items-start gap-2 text-xs text-[#B8B2A6] mb-6">
                    <ShieldCheck className="w-4 h-4 text-[#C8A45C] shrink-0 mt-0.5" />
                    <span>
                      Garantía de claridad: si tras revisar tu entrega completa sientes que no tienes una ruta concreta y ejecutable para tu negocio, te devolvemos el 100% de tu pago.
                    </span>
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        `Hola, acabo de hacer el diagnóstico en YUHAM. Mi eje es ${activeAxis.name} (${resultPayload.offer}). Quiero el ${DIAG_NAME} completo de $${OFFER_PRICING.diagnosticoLaunch}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => void trackAttributionEvent('cta_click', 'diagnostico_comprar_47', 'diagnostico')}
                      className="btn-gold-shimmer inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm sm:text-base"
                    >
                      Quiero mi plan completo
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setPhase('intro');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-4 py-3.5 rounded-xl bg-[#161616] text-[#B8B2A6] hover:text-[#F5F0E8] text-xs font-semibold transition cursor-pointer"
                    >
                      Solo quería el mini-plan
                    </button>
                  </div>
                </div>

                {/* Concreteness Visual Card explaining Base de Operaciones clearly */}
                <div className="md:col-span-5 space-y-3">
                  <div className="bg-[#161616] border border-[#C8A45C]/30 rounded-2xl p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-num text-[#DFBD75]">
                      <span>QUÉ INCLUYE TU ACCESO</span>
                      <span>TODO EN UNO</span>
                    </div>
                    <img
                      src="/assets/mockups/dashboard-mockup.png"
                      alt={`Vista previa de ${PANEL_NAME}`}
                      className="w-full h-36 object-cover rounded-xl border border-white/10"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-[#1F1F1F] rounded-lg p-2.5 border border-white/5">
                        <p className="font-bold text-[#F5F0E8]">1. Hoja 30 Días</p>
                        <p className="text-[#B8B2A6]">Fases y rutina diaria</p>
                      </div>
                      <div className="bg-[#1F1F1F] rounded-lg p-2.5 border border-white/5">
                        <p className="font-bold text-[#F5F0E8]">2. Constructor</p>
                        <p className="text-[#B8B2A6]">Publica gratis en web</p>
                      </div>
                      <div className="bg-[#1F1F1F] rounded-lg p-2.5 border border-white/5">
                        <p className="font-bold text-[#F5F0E8]">3. Academia</p>
                        <p className="text-[#B8B2A6]">27 lecciones + quizzes</p>
                      </div>
                      <div className="bg-[#1F1F1F] rounded-lg p-2.5 border border-white/5">
                        <p className="font-bold text-[#F5F0E8]">4. Tour Guiado</p>
                        <p className="text-[#B8B2A6]">Cero curva técnica</p>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      void trackAttributionEvent('cta_click', 'diagnostico_probar_panel', 'diagnostico');
                      onOpenPanelWithDiagnosis(resultPayload);
                    }}
                    className="w-full py-3 px-4 rounded-xl border border-[#C8A45C]/45 bg-[#161616] hover:bg-[#252525] text-xs font-display font-bold text-[#F5F0E8] flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#C8A45C]" />
                    Abrir demo interactiva de {PANEL_NAME}
                    <Sparkles className="w-3.5 h-3.5 text-[#C8A45C]" />
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </main>
  );
};
