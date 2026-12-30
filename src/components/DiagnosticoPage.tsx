import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  CreditCard,
  Download,
  FileText,
  LayoutDashboard,
  Printer,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  buildHotmartCheckoutUrl,
  buildWhatsAppUrl,
  DIAG_NAME,
  HOTMART_47_URL,
  OFFER_PRICING,
  PANEL_NAME,
  YUHAM_V1_IMAGES,
} from '../constants/brand';
import { submitPublicDiagnosis, trackAttributionEvent } from '../services/firebase';
import type {
  AppRoute,
  BottleneckAxis,
  DiagnosisAnswers,
  DiagnosisPayload,
} from '../types/yuham';
import {
  AXIS_DATA,
  buildStructuredDiagnosis,
  DIAGNOSIS_QUESTIONS,
  formatDiagnosisSummaryText,
  getToolsForBusinessType,
} from '../utils/diagnosisEngine';
import { SmartPopup } from './shared/SmartPopup';
import { LandingTrustBlock } from './shared/TrustAndTeamSections';

interface DiagnosticoPageProps {
  onOpenPanelWithDiagnosis: (payload: DiagnosisPayload) => void;
  onNavigate?: (route: AppRoute) => void;
}

type QuizPhase = 'intro' | 'quiz' | 'analyzing' | 'result';

const QUICK_CHANNELS = [
  'Instagram',
  'TikTok',
  'Facebook',
  'WhatsApp Business',
  'Página web',
  'Ninguna todavía',
];

export const DiagnosticoPage: React.FC<DiagnosticoPageProps> = ({
  onOpenPanelWithDiagnosis,
  onNavigate,
}) => {
  const [phase, setPhase] = useState<QuizPhase>('intro');
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [answers, setAnswers] = useState<DiagnosisAnswers>({
    rubro: 'servicios',
    ciudad: '',
    anos: '1_a_3',
    redes: '',
    vendeWhatsApp: 'si_principal',
    presupuestoMensual: '100_a_300',
    dolorHoy: 'no_vende',
    objetivo6Meses: '',
    estrella: '',
    whatsapp: '',
    email: '',
    negocio: '',
  });
  const [resultPayload, setResultPayload] = useState<DiagnosisPayload | null>(null);
  const [diagnosisId, setDiagnosisId] = useState<string>('');
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [openFindingIdx, setOpenFindingIdx] = useState<number | null>(0);

  const currentQuestion = DIAGNOSIS_QUESTIONS[stepIndex];
  const progressPct = Math.round(((stepIndex + 1) / DIAGNOSIS_QUESTIONS.length) * 100);

  const goToNext = () => {
    if (stepIndex < DIAGNOSIS_QUESTIONS.length - 1) {
      setStepIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectChoice = (field: keyof DiagnosisAnswers, value: string) => {
    setAnswers((prev) => ({ ...prev, [field]: value }));
    goToNext();
  };

  const toggleChannelChip = (channel: string) => {
    setSelectedChannels((prev) => {
      const next = prev.includes(channel)
        ? prev.filter((item) => item !== channel)
        : channel === 'Ninguna todavía'
          ? ['Ninguna todavía']
          : [...prev.filter((item) => item !== 'Ninguna todavía'), channel];
      setAnswers((a) => ({ ...a, redes: next.join(', ') }));
      return next;
    });
  };

  const handleFinishQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    setPhase('analyzing');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const built = buildStructuredDiagnosis(answers);
    const createdId = built.diagnosisId || `diag_${Date.now().toString(36)}`;
    built.diagnosisId = createdId;
    setDiagnosisId(createdId);

    void trackAttributionEvent(
      'cta_click',
      `diagnostico_completado_${built.bottleneck}`,
      'diagnostico',
    );
    void submitPublicDiagnosis(built);

    setTimeout(() => {
      setResultPayload(built);
      setPhase('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1100);
  };

  const activeAxisKey: BottleneckAxis = resultPayload?.bottleneck || 'conversion';
  const activeAxis = AXIS_DATA[activeAxisKey];
  const recommendedTools = getToolsForBusinessType(answers.rubro);

  const hotmart47Url = buildHotmartCheckoutUrl(HOTMART_47_URL, {
    checkoutReferer: diagnosisId || resultPayload?.diagnosisId || undefined,
    utmSource: 'diagnostico_form',
    utmCampaign: 'diagnostico47',
  });

  const handleDownloadReadable = () => {
    if (!resultPayload) return;
    const text = formatDiagnosisSummaryText(resultPayload);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `diagnostico-${resultPayload.diagnosisId || resultPayload.bottleneck}.txt`;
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
    a.download = `diagnostico-${resultPayload.diagnosisId || resultPayload.bottleneck}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrintPdf = () => {
    void trackAttributionEvent('cta_click', 'diagnostico_print_pdf', 'diagnostico');
    window.print();
  };

  const handleCopySummary = async () => {
    if (!resultPayload) return;
    try {
      await navigator.clipboard.writeText(formatDiagnosisSummaryText(resultPayload));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  };

  const startQuiz = () => {
    void trackAttributionEvent('cta_click', 'diagnostico_inicio', 'diagnostico');
    setStepIndex(0);
    setPhase('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="relative min-h-[calc(100vh-140px)] py-10 sm:py-16 overflow-hidden">
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute inset-x-0 top-0 h-[460px] bg-[radial-gradient(ellipse_at_top,rgba(200,164,92,0.14),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(#C8A45C 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
        {/* FASE 0: PANTALLA DE CONTEXTO */}
        {phase === 'intro' && (
          <section className="max-w-3xl mx-auto space-y-8">
            <div className="bg-[#161616]/95 border border-[#C8A45C]/35 rounded-[24px] p-7 sm:p-12 text-center shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)]">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8A45C] mb-3">
                {DIAG_NAME} · 8 Preguntas Concretas
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#F5F0E8] leading-[1.12] mb-5">
                ¿Qué le falta a <span className="font-serif-accent text-[#C8A45C]">TU</span> negocio en lo digital?
              </h1>
              <p className="text-base sm:text-lg text-[#B8B2A6] max-w-xl mx-auto mb-8">
                8 preguntas, 2 minutos, 3 hallazgos adaptados + PDF.
              </p>

              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto py-5 mb-8 border-y border-[#C8A45C]/20 text-center">
                <div>
                  <p className="font-mono-num text-xl font-bold text-[#C8A45C]">8</p>
                  <p className="text-xs text-[#B8B2A6]">preguntas</p>
                </div>
                <div>
                  <p className="font-mono-num text-xl font-bold text-[#F5F0E8]">3</p>
                  <p className="text-xs text-[#B8B2A6]">hallazgos reales</p>
                </div>
                <div>
                  <p className="font-mono-num text-xl font-bold text-[#F5F0E8]">PDF</p>
                  <p className="text-xs text-[#B8B2A6]">informe imprimible</p>
                </div>
              </div>

              <button
                type="button"
                onClick={startQuiz}
                className="btn-gold-shimmer inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-base cursor-pointer"
              >
                Empezar diagnóstico ahora
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Vista previa de qué recibe el usuario (permite scroll para activar trigger 60%) */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="surface-card-luxe border border-[#C8A45C]/25 rounded-[20px] p-5">
                <p className="font-mono-num text-xs font-bold text-[#DFBD75] mb-2">01 · HALLAZGOS</p>
                <h2 className="font-display font-bold text-base text-[#F5F0E8] mb-1.5">
                  3 puntos críticos reales
                </h2>
                <p className="text-xs text-[#B8B2A6] leading-relaxed">
                  Basados en tu rubro, ciudad, redes actuales, presupuesto y dolor principal — sin consejos genéricos.
                </p>
              </div>
              <div className="surface-card-luxe border border-[#C8A45C]/25 rounded-[20px] p-5">
                <p className="font-mono-num text-xs font-bold text-[#DFBD75] mb-2">02 · DIY VS DELEGAR</p>
                <h2 className="font-display font-bold text-base text-[#F5F0E8] mb-1.5">
                  Herramientas simples + opción hecha por ti
                </h2>
                <p className="text-xs text-[#B8B2A6] leading-relaxed">
                  Cada hallazgo te muestra cómo resolverlo por tu cuenta (Canva, Carrd, CapCut) o cuánto cuesta que lo montemos nosotros.
                </p>
              </div>
              <div className="surface-card-luxe border border-[#C8A45C]/25 rounded-[20px] p-5">
                <p className="font-mono-num text-xs font-bold text-[#DFBD75] mb-2">03 · PRIORIDAD</p>
                <h2 className="font-display font-bold text-base text-[#F5F0E8] mb-1.5">
                  1 ruta clara: qué va primero
                </h2>
                <p className="text-xs text-[#B8B2A6] leading-relaxed">
                  Al terminar recibes tu <strong className="text-[#F5F0E8]">Plan de Acción</strong> completo (${OFFER_PRICING.diagnosticoLaunch} USD) dentro de <strong className="text-[#F5F0E8]">{PANEL_NAME}</strong> y descarga directa en PDF.
                </p>
              </div>
            </div>

            {/* B9: Comparativa clara Diagnóstico Básico (Gratis) vs Plan Completo ($47) */}
            <section aria-label="Comparativa Diagnóstico Básico vs Plan Completo" className="grid md:grid-cols-2 gap-5 items-stretch">
              <div className="surface-card-luxe border border-white/15 rounded-[22px] p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <p className="font-mono-num text-xs font-bold uppercase tracking-[0.16em] text-[#B8B2A6]">
                    Opción 1 · Gratis hoy
                  </p>
                  <h2 className="font-display font-extrabold text-xl text-[#F5F0E8]">
                    Diagnóstico Básico
                  </h2>
                  <p className="font-mono-num text-2xl font-extrabold text-[#F5F0E8]">
                    $0 <span className="text-xs font-normal text-[#B8B2A6]">USD</span>
                  </p>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-[#C4BEB2] pt-2 border-t border-white/10">
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
                      <span>Cuestionario guiado de 8 preguntas en 2 minutos.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
                      <span>3 hallazgos principales detectados para tu negocio.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
                      <span>1 ruta sugerida para saber qué priorizar primero.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
                      <span>Resumen rápido descargable en pantalla o texto.</span>
                    </li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={startQuiz}
                  className="w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/20 text-[#F5F0E8] font-display font-bold text-xs sm:text-sm cursor-pointer transition"
                >
                  Empezar gratis ahora
                </button>
              </div>

              <div className="surface-card-luxe border border-[#C8A45C]/65 rounded-[22px] p-6 flex flex-col justify-between gap-5 gold-static-highlight">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono-num text-xs font-bold uppercase tracking-[0.16em] text-[#DFBD75]">
                        Opción 2 · Pago único
                      </p>
                      <h2 className="font-display font-extrabold text-xl text-[#F5F0E8]">
                        Plan Completo + {PANEL_NAME}
                      </h2>
                    </div>
                    <img
                      src={YUHAM_V1_IMAGES.producto47Medalla}
                      alt="Plan Completo Diagnóstico Digital"
                      width={56}
                      height={56}
                      loading="lazy"
                      className="w-14 h-14 rounded-xl object-cover border border-[#C8A45C]/40 shrink-0"
                    />
                  </div>
                  <p className="font-mono-num text-2xl font-extrabold text-[#C8A45C]">
                    ${OFFER_PRICING.diagnosticoLaunch}{' '}
                    <span className="text-xs font-normal text-[#B8B2A6]">USD · sin mensualidad</span>
                  </p>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-[#E8E2D6] pt-2 border-t border-[#C8A45C]/25">
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
                      <span>Todo lo incluido en el Diagnóstico Básico.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
                      <span><strong>Plan de Acción en PDF</strong> paso a paso y qué NO gastar todavía.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
                      <span><strong>Acceso a {PANEL_NAME}</strong>: constructores, academia y 30 días guiados.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
                      <span>Garantía de claridad 100% si no te da una ruta ejecutable.</span>
                    </li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={startQuiz}
                  className="btn-gold-shimmer w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-xs sm:text-sm cursor-pointer"
                >
                  Hacer diagnóstico y activar plan →
                </button>
              </div>
            </section>
          </section>
        )}

        {/* FASE 1: QUIZ 8 PREGUNTAS */}
        {phase === 'quiz' && currentQuestion && (
          <section className="max-w-3xl mx-auto bg-[#161616]/95 border border-[#C8A45C]/30 rounded-[24px] p-6 sm:p-10">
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

            {/* Preguntas de selección */}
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

            {/* Pregunta 2: Ciudad (texto corto) */}
            {currentQuestion.type === 'text' && currentQuestion.id === 'ciudad' && (
              <div className="space-y-5">
                <input
                  id="diag-ciudad"
                  type="text"
                  value={answers.ciudad || ''}
                  onChange={(e) => setAnswers((p) => ({ ...p, ciudad: e.target.value }))}
                  placeholder={currentQuestion.placeholder}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/30 text-[#F5F0E8] placeholder:text-[#B8B2A6]/60 focus:border-[#C8A45C] focus:outline-none text-sm"
                />
                <button
                  type="button"
                  onClick={goToNext}
                  className="btn-gold-shimmer w-full min-h-[48px] py-3.5 px-4 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm sm:text-base cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  Continuar
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Pregunta 4: Web y redes (chips + detalle libre) */}
            {currentQuestion.type === 'channels' && (
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  {QUICK_CHANNELS.map((ch) => {
                    const active = selectedChannels.includes(ch);
                    return (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => toggleChannelChip(ch)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-display font-bold border transition cursor-pointer ${
                          active
                            ? 'bg-[#C8A45C] text-[#0D0D0D] border-[#C8A45C]'
                            : 'bg-[#1F1F1F] text-[#F5F0E8] border-white/15 hover:border-[#C8A45C]/50'
                        }`}
                      >
                        {ch}
                      </button>
                    );
                  })}
                </div>
                <input
                  id="diag-redes"
                  type="text"
                  value={answers.redes || ''}
                  onChange={(e) => setAnswers((p) => ({ ...p, redes: e.target.value }))}
                  placeholder={currentQuestion.placeholder}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/30 text-[#F5F0E8] placeholder:text-[#B8B2A6]/60 focus:border-[#C8A45C] focus:outline-none text-sm"
                />
                <button
                  type="button"
                  onClick={goToNext}
                  className="btn-gold-shimmer w-full min-h-[48px] py-3.5 px-4 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm sm:text-base cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  Continuar
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Pregunta 8: Objetivo 6 meses + oferta estrella + datos opcionales */}
            {currentQuestion.type === 'final' && (
              <form onSubmit={handleFinishQuiz} className="space-y-4">
                <div>
                  <label
                    htmlFor="diag-objetivo"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#B8B2A6] mb-1.5"
                  >
                    Objetivo a 6 meses *
                  </label>
                  <textarea
                    id="diag-objetivo"
                    required
                    rows={2}
                    value={answers.objetivo6Meses || ''}
                    onChange={(e) => setAnswers((p) => ({ ...p, objetivo6Meses: e.target.value }))}
                    placeholder={currentQuestion.placeholder}
                    className="w-full px-4 py-3 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/30 text-[#F5F0E8] placeholder:text-[#B8B2A6]/60 focus:border-[#C8A45C] focus:outline-none text-sm resize-none"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="diag-negocio"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#B8B2A6] mb-1.5"
                    >
                      Nombre de tu negocio (opcional)
                    </label>
                    <input
                      id="diag-negocio"
                      type="text"
                      value={answers.negocio || ''}
                      onChange={(e) => setAnswers((p) => ({ ...p, negocio: e.target.value }))}
                      placeholder="Ej: Clínica Dental Norte"
                      className="w-full px-4 py-3 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/30 text-[#F5F0E8] placeholder:text-[#B8B2A6]/60 focus:border-[#C8A45C] focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="diag-estrella"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#B8B2A6] mb-1.5"
                    >
                      Tu producto o servicio principal *
                    </label>
                    <input
                      id="diag-estrella"
                      type="text"
                      required
                      value={answers.estrella || ''}
                      onChange={(e) => setAnswers((p) => ({ ...p, estrella: e.target.value }))}
                      placeholder="Ej: Diseño de sonrisa / Calzado cuero"
                      className="w-full px-4 py-3 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/30 text-[#F5F0E8] placeholder:text-[#B8B2A6]/60 focus:border-[#C8A45C] focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="diag-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#B8B2A6] mb-1.5"
                    >
                      Correo electrónico (opcional)
                    </label>
                    <input
                      id="diag-email"
                      type="email"
                      value={answers.email || ''}
                      onChange={(e) => setAnswers((p) => ({ ...p, email: e.target.value }))}
                      placeholder="tu@correo.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/30 text-[#F5F0E8] placeholder:text-[#B8B2A6]/60 focus:border-[#C8A45C] focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="diag-whatsapp"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#B8B2A6] mb-1.5"
                    >
                      WhatsApp (opcional)
                    </label>
                    <input
                      id="diag-whatsapp"
                      type="tel"
                      value={answers.whatsapp || ''}
                      onChange={(e) => setAnswers((p) => ({ ...p, whatsapp: e.target.value }))}
                      placeholder="+57 300 000 0000"
                      className="w-full px-4 py-3 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/30 text-[#F5F0E8] placeholder:text-[#B8B2A6]/60 focus:border-[#C8A45C] focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-gold-shimmer w-full min-h-[50px] py-3.5 px-4 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm sm:text-base cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>Generar mi diagnóstico y ruta</span>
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
              <span>Sin tarjeta · Resultado al instante</span>
            </div>
          </section>
        )}

        {/* FASE 2: PANTALLA "Listo. Tu diagnóstico se está preparando" */}
        {phase === 'analyzing' && (
          <section className="max-w-2xl mx-auto bg-[#161616] border border-[#C8A45C]/35 rounded-[24px] p-10 sm:p-14 text-center space-y-4">
            <div className="w-16 h-16 rounded-full border-2 border-[#C8A45C] border-t-transparent animate-spin mx-auto" />
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8]">
              Listo. Tu diagnóstico se está preparando
            </h2>
            <p className="text-sm text-[#B8B2A6]">
              Cruzando tus 8 respuestas para armar tus 3 hallazgos adaptados y tu Plan de Acción.
            </p>
          </section>
        )}

        {/* FASE 3: ENTREGA DE ALTO VALOR + PDF + HANDOFF HOTMART $47 */}
        {phase === 'result' && resultPayload && (
          <div className="space-y-8 print-report-root">
            {/* Cabecera del informe con ID y acciones de descarga/PDF */}
            <section className="bg-[#161616]/95 border border-[#C8A45C]/40 rounded-[24px] p-6 sm:p-9 print-card">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8A45C]">
                    Diagnóstico Digital · Eje Crítico: {activeAxis.name}
                  </span>
                </div>

                <div className="no-print flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrintPdf}
                    className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#0D0D0D] bg-[#C8A45C] hover:brightness-105 px-3.5 py-2 rounded-lg transition cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Imprimir / Guardar PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopySummary()}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F0E8] bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/15 px-3 py-2 rounded-lg transition cursor-pointer"
                  >
                    {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#C8A45C]" />}
                    {copiedSummary ? 'Copiado' : 'Copiar'}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadReadable}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F0E8] bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-[#C8A45C]/30 px-3 py-2 rounded-lg transition cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#C8A45C]" />
                    .TXT
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadJson}
                    title="Formato técnico JSON"
                    className="inline-flex items-center gap-1.5 text-xs text-[#B8B2A6] hover:text-[#F5F0E8] bg-[#161616] border border-white/10 px-2.5 py-2 rounded-lg transition cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    .JSON
                  </button>
                </div>
              </div>

              <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8] leading-tight mb-3">
                {activeAxis.headline}
              </h1>
              <p className="text-sm sm:text-base text-[#C4BEB2] leading-relaxed mb-4">
                {resultPayload.businessName} · {resultPayload.industry}
                {resultPayload.city ? ` · ${resultPayload.city}` : ''} · Oferta principal:{' '}
                <strong className="text-[#F5F0E8]">{resultPayload.offer}</strong>
              </p>
              <p className="text-sm text-[#FF7D5C] mb-6">{activeAxis.costOfInaction}</p>

              {/* 3 HALLAZGOS DESPLEGABLES: QUÉ es · POR QUÉ importa · CÓMO se arregla */}
              <div className="space-y-3">
                <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#F5F0E8]">
                  Tus 3 hallazgos adaptados (toca cada tarjeta para abrir)
                </h2>

                {(resultPayload.findings || []).map((item, idx) => {
                  const isOpen = openFindingIdx === idx;
                  return (
                    <article
                      key={item.id}
                      className="rounded-2xl bg-[#121212] border border-[#C8A45C]/30 overflow-hidden print-card"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFindingIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <span className="font-mono-num text-[11px] font-bold uppercase tracking-[0.14em] text-[#DFBD75] block mb-1">
                            Hallazgo 0{idx + 1} · Pilar {item.pillarNumber}: {item.pillarTitle}
                          </span>
                          <h3 className="font-display font-bold text-base sm:text-lg text-[#F5F0E8] leading-snug">
                            {item.title}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`no-print w-5 h-5 text-[#DFBD75] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 pt-3 border-t border-white/10 space-y-4">
                          <div className="space-y-2.5 text-sm">
                            <p className="text-[#E8E2D6] leading-relaxed">
                              <strong className="text-[#DFBD75]">QUÉ es:</strong> {item.finding}
                            </p>
                            <p className="text-[#E8E2D6] leading-relaxed">
                              <strong className="text-[#FF7D5C]">POR QUÉ importa:</strong>{' '}
                              {item.whyItMatters || activeAxis.costOfInaction}
                            </p>
                            <p className="text-[#E8E2D6] leading-relaxed">
                              <strong className="text-[#DFBD75]">CÓMO se arregla:</strong>{' '}
                              {item.recommendation}
                            </p>
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="rounded-xl bg-[#171717] border border-white/10 p-4 space-y-2">
                              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F5F0E8]">
                                <Wrench className="w-3.5 h-3.5 text-[#DFBD75]" />
                                Pasos + herramienta simple
                              </p>
                              <p className="text-xs text-[#C4BEB2] leading-relaxed">{item.diySteps}</p>
                              <ul className="space-y-1 pt-1">
                                {item.aiTools.map((tool) => (
                                  <li key={tool} className="text-xs text-[#F5F0E8] flex items-start gap-2">
                                    <Check className="w-3.5 h-3.5 text-[#DFBD75] shrink-0 mt-0.5" />
                                    <span>{tool}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="rounded-xl bg-[#1B1710] border border-[#C8A45C]/40 p-4 flex flex-col justify-between gap-3">
                              <div className="space-y-1.5">
                                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#DFBD75]">
                                  <Sparkles className="w-3.5 h-3.5" />
                                  Lo hacemos por ti
                                </p>
                                <p className="text-sm font-display font-bold text-[#F5F0E8]">
                                  {item.yuhamServiceLabel}
                                </p>
                                <p className="font-mono-num text-sm font-bold text-[#C8A45C]">
                                  {item.yuhamPriceLabel}
                                </p>
                              </div>
                              {onNavigate && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onNavigate(item.yuhamRoute);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                  }}
                                  className="no-print text-left text-xs font-display font-bold text-[#DFBD75] hover:underline cursor-pointer inline-flex items-center gap-1"
                                >
                                  Ver detalles de esta opción
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              {/* RUTA SUGERIDA: QUÉ VA PRIMERO */}
              {resultPayload.suggestedRoute && (
                <div className="mt-7 rounded-2xl bg-[#1C170F] border border-[#C8A45C]/60 p-5 sm:p-6 space-y-3 print-card">
                  <p className="font-mono-num text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFBD75]">
                    {resultPayload.suggestedRoute.priorityLabel}
                  </p>
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#F5F0E8]">
                    {resultPayload.suggestedRoute.title}
                  </h3>
                  <p className="text-sm text-[#C4BEB2] leading-relaxed">
                    {resultPayload.suggestedRoute.reason}
                  </p>
                  <p className="text-xs text-[#F5F0E8]">
                    <strong>Primer paso:</strong> {resultPayload.suggestedRoute.firstStep}
                  </p>
                  <div className="no-print pt-2 flex flex-wrap items-center gap-3">
                    {onNavigate && (
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate(resultPayload.suggestedRoute!.targetRoute);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="btn-gold-shimmer min-h-[44px] px-5 py-2.5 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
                      >
                        {resultPayload.suggestedRoute.ctaLabel}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        void trackAttributionEvent('cta_click', 'diagnostico_abrir_panel', 'diagnostico');
                        onOpenPanelWithDiagnosis(resultPayload);
                      }}
                      className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#1F1F1F] border border-[#C8A45C]/40 text-xs font-display font-bold text-[#F5F0E8] inline-flex items-center gap-2 cursor-pointer"
                    >
                      <LayoutDashboard className="w-4 h-4 text-[#C8A45C]" />
                      Cargar en {PANEL_NAME}
                    </button>
                  </div>
                </div>
              )}

              {/* Cierre inteligente */}
              <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-display font-bold text-[#F5F0E8]">
                    Esto lo puedes hacer tú — o nosotros lo montamos por ti.
                  </p>
                  <p className="text-xs text-[#B8B2A6]">
                    Herramientas sugeridas: {recommendedTools.join(' · ')}
                  </p>
                </div>
                <p className="text-xs text-[#B8B2A6]">
                  Plan de Acción listo para abrir dentro de {PANEL_NAME}
                </p>
              </div>
            </section>

            {/* BLOQUE DE PAGO DIRECTO HOTMART $47 (el ID viaja interno en ?checkout_referer=) */}
            <section className="no-print bg-[#1F1F1F] border border-[#C8A45C] rounded-[24px] p-6 sm:p-10 shadow-[0_0_50px_rgba(200,164,92,0.14)]">
              <div className="grid md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-7">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8A45C] mb-2">
                    {DIAG_NAME} + Plan de Acción + {PANEL_NAME}
                  </p>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8] mb-3">
                    Listo. Tu diagnóstico se está preparando
                  </h2>
                  <p className="text-sm text-[#B8B2A6] mb-5 leading-relaxed">
                    Tus respuestas ya quedaron registradas automáticamente para entregarte tu <strong className="text-[#F5F0E8]">Plan de Acción</strong> en PDF y activar tus 30 días guiados dentro de <strong className="text-[#F5F0E8]">{PANEL_NAME}</strong>.
                  </p>

                  <div className="flex flex-wrap items-baseline gap-3 mb-3">
                    <span className="font-mono-num text-lg text-[#B8B2A6] line-through">
                      ${OFFER_PRICING.diagnosticoRegular}
                    </span>
                    <span className="font-mono-num font-extrabold text-4xl text-[#C8A45C]">
                      ${OFFER_PRICING.diagnosticoLaunch}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#E85D3A]">
                      USD · Pago único en Hotmart
                    </span>
                  </div>

                  <p className="flex items-start gap-2 text-xs text-[#B8B2A6] mb-6">
                    <ShieldCheck className="w-4 h-4 text-[#C8A45C] shrink-0 mt-0.5" />
                    <span>
                      Sin tarjeta recurrente. Garantía de claridad: si tu entrega no te da una ruta concreta y ejecutable para tu negocio, te devolvemos el 100%.
                    </span>
                  </p>

                  <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                    <a
                      href={hotmart47Url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        void trackAttributionEvent('cta_click', 'diagnostico_hotmart_47', 'diagnostico')
                      }
                      className="btn-gold-shimmer min-h-[48px] px-6 py-3.5 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm inline-flex items-center justify-center gap-2"
                    >
                      <CreditCard className="w-4 h-4" />
                      Pagar ${OFFER_PRICING.diagnosticoLaunch} en Hotmart
                    </a>

                    <a
                      href={buildWhatsAppUrl(
                        `Hola, completé mi ${DIAG_NAME} (${resultPayload.businessName}, eje: ${activeAxis.name}). Quiero avanzar con mi Plan de Acción de $${OFFER_PRICING.diagnosticoLaunch}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        void trackAttributionEvent('cta_click', 'diagnostico_comprar_47', 'diagnostico')
                      }
                      className="min-h-[48px] px-5 py-3.5 rounded-xl bg-[#161616] hover:bg-[#242424] border border-[#C8A45C]/45 text-[#F5F0E8] font-display font-bold text-sm inline-flex items-center justify-center gap-2 transition"
                    >
                      Consultar por WhatsApp
                      <ArrowRight className="w-4 h-4 text-[#DFBD75]" />
                    </a>
                  </div>
                </div>

                <div className="md:col-span-5 space-y-3">
                  <div className="bg-[#161616] border border-[#C8A45C]/30 rounded-2xl p-5 space-y-3">
                    <p className="text-xs font-mono-num text-[#DFBD75]">
                      PLAN DE ACCIÓN EN {PANEL_NAME.toUpperCase()}
                    </p>
                    <img
                      src={YUHAM_V1_IMAGES.producto47Medalla}
                      alt={`Plan Completo ${DIAG_NAME}`}
                      width={320}
                      height={320}
                      loading="lazy"
                      className="w-full max-w-[240px] mx-auto aspect-square object-cover rounded-xl border border-[#C8A45C]/35"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setPhase('intro');
                        setStepIndex(0);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full py-2.5 text-xs font-semibold text-[#B8B2A6] hover:text-[#F5F0E8] cursor-pointer"
                    >
                      Volver a hacer el cuestionario
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>

      {/* Bloque de confianza compartido */}
      <LandingTrustBlock onNavigate={onNavigate} />

      {/* Popup a 60% de scroll en la vista inicial (nunca sobre el resultado) */}
      <SmartPopup
        variant="diagnostico-47"
        disabled={phase !== 'intro'}
        onJumpToForm={startQuiz}
      />
    </main>
  );
};
