import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Building2,
  CarFront,
  ChevronDown,
  ClipboardCheck,
  Dumbbell,
  GraduationCap,
  HeartPulse,
  HelpCircle,
  Layers,
  PlayCircle,
  Scale,
  Scissors,
  ShieldCheck,
  ShoppingBag,
  Table2,
  Truck,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { buildWhatsAppUrl, PANEL_NAME, TEAM_MEMBERS } from '../constants/brand';
import { CUSTOM_SYSTEM_SHOWCASES } from '../data/portfolioData';
import { CUSTOM_OTHER_VERTICAL, SYSTEM_VERTICALS } from '../data/systemsData';
import { trackAttributionEvent } from '../services/firebase';
import {
  FaqSection,
  MotivationalQuoteBanner,
  RealCasesSection,
  RevealBlock,
} from './shared/SectionEnhancements';

/**
 * REGLA DURA de /sistemas:
 * - CERO precios publicados en toda esta página.
 * - CERO mención de IA/AI en toda esta página.
 */
const ICON_MAP: Record<string, React.ReactNode> = {
  restaurantes: <UtensilsCrossed className="w-5 h-5 text-[#DFBD75]" />,
  tiendas: <ShoppingBag className="w-5 h-5 text-[#DFBD75]" />,
  barberias: <Scissors className="w-5 h-5 text-[#DFBD75]" />,
  clinicas: <HeartPulse className="w-5 h-5 text-[#DFBD75]" />,
  gimnasios: <Dumbbell className="w-5 h-5 text-[#DFBD75]" />,
  inmobiliarias: <Building2 className="w-5 h-5 text-[#DFBD75]" />,
  talleres: <CarFront className="w-5 h-5 text-[#DFBD75]" />,
  colegios: <GraduationCap className="w-5 h-5 text-[#DFBD75]" />,
  delivery: <Truck className="w-5 h-5 text-[#DFBD75]" />,
  profesionales: <Scale className="w-5 h-5 text-[#DFBD75]" />,
};

export const SistemasPage: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>('restaurantes');
  const [selectedVertical, setSelectedVertical] = useState<string>('Restaurantes y comida');
  const [goalText, setGoalText] = useState<string>('');
  const [activeShowcaseIdx, setActiveShowcaseIdx] = useState<number>(0);
  const [previewMode, setPreviewMode] = useState<'video' | 'table'>('video');
  const [videoErrors, setVideoErrors] = useState<Record<string, boolean>>({});

  const handleSelectOther = () => {
    setSelectedVertical(CUSTOM_OTHER_VERTICAL.name);
    const el = document.getElementById('auditoria-form');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const detail = goalText.trim() || 'Ordenar la operación de mi negocio';
    const message = `Hola, quiero un sistema para mi negocio (${selectedVertical}) — ${detail}`;
    void trackAttributionEvent('cta_click', 'sistemas_auditoria_whatsapp', 'sistemas');
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  const currentShowcase = CUSTOM_SYSTEM_SHOWCASES[activeShowcaseIdx] || CUSTOM_SYSTEM_SHOWCASES[0];
  const currentVideoFailed = Boolean(videoErrors[currentShowcase.id]);

  return (
    <main className="relative pb-28 md:pb-16">
      {/* 1. HERO (sin precios, con visual editorial y sin mención de IA) */}
      <section className="relative overflow-hidden border-b border-[#C8A45C]/15 py-14 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/assets/yuham-v1/bg/bg-hero-mesh.webp')" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/55 via-[#0D0D0D]/80 to-[#0D0D0D]"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-4">
              Sistemas a medida · Arquitectura Operativa
            </p>
            <h1 className="font-display font-extrabold text-[28px] sm:text-5xl leading-[1.1] text-[#F5F0E8] mb-5">
              Entendemos cómo funciona tu negocio y construimos la{' '}
              <span className="font-serif-accent text-[#DFBD75]">herramienta</span> exacta que le faltaba.
            </h1>
            <p className="text-base sm:text-lg text-[#C4BEB2] max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              No vendemos software genérico que te obliga a cambiar tu forma de trabajar. Te escuchamos, auditamos tu operación y construimos a tu medida.
            </p>
            <a
              href="#giros-negocio"
              className="btn-gold-shimmer inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-base"
            >
              Cuéntame tu negocio
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-5">
            <div className="surface-card-luxe rounded-[22px] p-3 border border-[#C8A45C]/35 overflow-hidden">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#121212]">
                <img
                  src="/assets/yuham-v1/mockups/dashboard-mockup.webp"
                  alt="Tablero operativo de sistema a medida"
                  width={640}
                  height={480}
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GALERÍA DE 10 NEGOCIOS + CARD 11 */}
      <section
        id="giros-negocio"
        className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-b border-[#C8A45C]/15"
      >
        <RevealBlock>
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-2">
              Toca tu rubro para ver un ejemplo real
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8]">
              10 negocios reales, 10 herramientas pensadas para su día a día
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
            {SYSTEM_VERTICALS.map((vert) => {
              const isOpen = expandedId === vert.id;
              return (
                <div
                  key={vert.id}
                  className={`surface-card-luxe card-glow-hover border rounded-[20px] transition-all duration-300 ${
                    isOpen
                      ? 'border-[#C8A45C] shadow-[0_0_24px_rgba(200,164,92,0.16)]'
                      : 'border-[#C8A45C]/25'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      setExpandedId(isOpen ? '' : vert.id);
                      setSelectedVertical(vert.name);
                    }}
                    className="w-full min-h-[60px] p-5 flex items-center justify-between gap-3 text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="transition-transform duration-200 group-hover:scale-110 shrink-0">
                        {ICON_MAP[vert.id] || <ClipboardCheck className="w-5 h-5 text-[#DFBD75]" />}
                      </span>
                      <div className="min-w-0">
                        <span className="font-mono-num text-xs text-[#DFBD75] block">
                          Ejemplo {vert.number}
                        </span>
                        <h3 className="font-display font-bold text-base text-[#F5F0E8] leading-snug">
                          {vert.name}
                        </h3>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#B8B2A6] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#DFBD75]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-white/10 space-y-3.5 text-sm animate-panel-enter">
                      {vert.mockupImage && (
                        <div className="rounded-xl overflow-hidden border border-[#C8A45C]/25 bg-[#0D0D0D]">
                          <img
                            src={vert.mockupImage}
                            alt={`Vista previa sistema ${vert.name}`}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full h-40 sm:h-44 object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        </div>
                      )}
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#FF7D5C] mb-1">
                          El problema
                        </p>
                        <p className="text-[#C4BEB2] leading-snug">{vert.problem}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#DFBD75] mb-1">
                          El sistema
                        </p>
                        <p className="text-[#F5F0E8] leading-snug">{vert.system}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#B8B2A6] mb-1">
                          Lo que ganas
                        </p>
                        <ul className="space-y-1.5 text-xs text-[#C4BEB2]">
                          {vert.benefits.map((b, i) => (
                            <li key={i}>• {b}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Card 11: Mi negocio no está aquí */}
            <button
              type="button"
              onClick={handleSelectOther}
              className="bg-[#161616]/90 border border-dashed border-[#C8A45C]/55 hover:border-[#DFBD75] rounded-[20px] p-5 text-left transition cursor-pointer group"
            >
              <div className="flex items-center gap-3.5 mb-2">
                <HelpCircle className="w-5 h-5 text-[#DFBD75] group-hover:scale-110 transition-transform shrink-0" />
                <div>
                  <span className="font-mono-num text-xs text-[#DFBD75] block">11</span>
                  <h3 className="font-display font-bold text-base text-[#F5F0E8]">
                    {CUSTOM_OTHER_VERTICAL.name}
                  </h3>
                </div>
              </div>
              <p className="text-sm text-[#C4BEB2] mb-3">{CUSTOM_OTHER_VERTICAL.tagline}</p>
              <span className="text-xs font-display font-bold text-[#DFBD75]">
                Contar mi caso abajo →
              </span>
            </button>
          </div>
        </RevealBlock>
      </section>

      {/* 2.5 SISTEMAS VISUALES REALES EN PRODUCCIÓN (VIDEOS EN VIVO + DATOS DE MUESTRA) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-b border-[#C8A45C]/15">
        <RevealBlock>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-2 flex items-center gap-2">
                <Layers className="w-4 h-4 shrink-0" />
                Sistemas reales en operación (demos en video)
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8]">
                Mira cómo operan nuestros tableros reales por dentro
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CUSTOM_SYSTEM_SHOWCASES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveShowcaseIdx(idx)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-display font-bold cursor-pointer transition ${
                    activeShowcaseIdx === idx
                      ? 'bg-[#C8A45C] text-[#0D0D0D]'
                      : 'bg-[#1F1F1F] text-[#B8B2A6] hover:text-[#F5F0E8]'
                  }`}
                >
                  {item.tag}
                </button>
              ))}
            </div>
          </div>

          <div className="surface-card-luxe border border-[#C8A45C]/40 rounded-[24px] p-5 sm:p-8 grid lg:grid-cols-12 gap-7 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <span className="font-mono-num text-xs font-bold text-[#DFBD75]">
                  {currentShowcase.sector}
                </span>
                <span className="font-mono-num text-xs text-[#B8B2A6]">
                  {currentShowcase.metricsLabel}
                </span>
              </div>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#F5F0E8]">
                {currentShowcase.title}
              </h3>
              <p className="text-sm text-[#C4BEB2] leading-relaxed">
                {currentShowcase.summary}
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-[#F5F0E8]">
                {currentShowcase.modules.map((mod) => (
                  <li key={mod} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45C] shrink-0" />
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>

              {/* Switch between Live MP4 Video Demo and Sample Data Board */}
              <div className="pt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewMode('video')}
                  className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-display font-bold cursor-pointer transition ${
                    previewMode === 'video' && !currentVideoFailed
                      ? 'bg-[#C8A45C] text-[#0D0D0D]'
                      : 'bg-[#0D0D0D] text-[#B8B2A6] border border-white/10 hover:text-[#F5F0E8]'
                  }`}
                >
                  <PlayCircle className="w-4 h-4" />
                  Video demo en vivo
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('table')}
                  className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-display font-bold cursor-pointer transition ${
                    previewMode === 'table' || currentVideoFailed
                      ? 'bg-[#C8A45C] text-[#0D0D0D]'
                      : 'bg-[#0D0D0D] text-[#B8B2A6] border border-white/10 hover:text-[#F5F0E8]'
                  }`}
                >
                  <Table2 className="w-4 h-4" />
                  Vista de tablero
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#0D0D0D] border border-white/15 rounded-2xl p-3 sm:p-4 overflow-hidden">
              {previewMode === 'video' && !currentVideoFailed ? (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs px-1">
                    <span className="font-display font-bold text-[#F5F0E8]">
                      {currentShowcase.previewMock.header}
                    </span>
                    <span className="font-mono-num text-xs text-[#DFBD75] shrink-0">
                      {currentShowcase.videoDuration}
                    </span>
                  </div>
                  <div className="aspect-video w-full rounded-xl overflow-hidden bg-black border border-white/10">
                    <video
                      key={currentShowcase.videoUrl}
                      src={currentShowcase.videoUrl}
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-contain bg-black"
                      onError={() =>
                        setVideoErrors((prev) => ({ ...prev, [currentShowcase.id]: true }))
                      }
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs pb-3 mb-4 border-b border-white/10">
                    <span className="font-display font-bold text-[#F5F0E8]">
                      {currentShowcase.previewMock.header}
                    </span>
                    <span className="font-mono-num text-xs text-[#DFBD75]">
                      {currentShowcase.metricsLabel}
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="text-[#B8B2A6] border-b border-white/10">
                          {currentShowcase.previewMock.columns.map((col) => (
                            <th
                              key={col}
                              className="py-2 pr-3 font-semibold uppercase tracking-wider text-xs"
                            >
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {currentShowcase.previewMock.rows.map((row, idx) => (
                          <tr key={idx} className="text-[#F5F0E8]">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="py-3 pr-3 font-mono-num text-xs">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* Casos reales anonimizados */}
      <RealCasesSection />

      {/* 3. CÓMO TRABAJAMOS + EL PLUS */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-b border-[#C8A45C]/15">
        <RevealBlock>
          <div className="grid md:grid-cols-12 gap-8 items-center mb-10">
            <div className="md:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-2">
                Proceso transparente
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8]">
                Alcance claro antes de construir una sola pantalla
              </h2>
            </div>
            <div className="md:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#C8A45C]/25 bg-[#121212]">
                <img
                  src="/assets/yuham-v1/cases/case-repuestos.webp"
                  alt="Levantamiento operativo técnico de procesos reales"
                  width={640}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-36 object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5 mb-10">
            <div className="surface-card-luxe card-glow-hover border border-[#C8A45C]/25 rounded-[20px] p-6">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] mb-2">PASO 01</p>
              <h3 className="font-display font-bold text-lg text-[#F5F0E8] mb-2">
                Te escuchamos
              </h3>
              <p className="text-sm text-[#C4BEB2]">
                Entendemos qué frena hoy tu operación diaria en una charla directa de 15 minutos, sin costo.
              </p>
            </div>
            <div className="surface-card-luxe card-glow-hover border border-[#C8A45C]/25 rounded-[20px] p-6">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] mb-2">PASO 02</p>
              <h3 className="font-display font-bold text-lg text-[#F5F0E8] mb-2">
                Auditamos y proponemos
              </h3>
              <p className="text-sm text-[#C4BEB2]">
                Tecnología y procesos auditados por especialistas: alcance claro, inversión clara y fechas definidas sin letra pequeña.
              </p>
            </div>
            <div className="surface-card-luxe card-glow-hover border border-[#C8A45C]/25 rounded-[20px] p-6">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] mb-2">PASO 03</p>
              <h3 className="font-display font-bold text-lg text-[#F5F0E8] mb-2">
                Entregamos funcionando
              </h3>
              <p className="text-sm text-[#C4BEB2]">
                Construimos tu herramienta lista para usar desde el celular o escritorio, con guía práctica y acompañamiento.
              </p>
            </div>
          </div>

          {/* El plus para clientes */}
          <div className="bg-[#161616]/95 border border-[#C8A45C]/45 rounded-[20px] p-6 sm:p-8 flex items-start gap-4">
            <ShieldCheck className="w-6 h-6 text-[#DFBD75] shrink-0 mt-1" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-1">
                El plus incluido para clientes de sistemas
              </p>
              <p className="text-base sm:text-lg text-[#F5F0E8] leading-relaxed mb-2">
                Quienes construyen su sistema con nosotros reciben{' '}
                <strong className="text-[#DFBD75]">
                  acceso incluido a {PANEL_NAME} y sus futuras actualizaciones
                </strong>
                , sin volver a empezar desde cero.
              </p>
              <p className="text-xs text-[#C4BEB2]">
                {PANEL_NAME} es tu centro privado de formación práctica, generador rápido de páginas de campaña y seguimiento operativo de equipo.
              </p>
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* Frase motivacional */}
      <MotivationalQuoteBanner pageKey="sistemas" />

      {/* 4. EQUIPO DETRÁS */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-b border-[#C8A45C]/15">
        <RevealBlock>
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-2 flex items-center gap-2">
              <Users className="w-4 h-4 shrink-0" />
              Quiénes están detrás
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8]">
              Estrategia comercial e ingeniería trabajando juntas en tu proyecto
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="surface-card-luxe card-glow-hover border border-[#C8A45C]/25 rounded-[24px] p-6 sm:p-7 flex flex-col sm:flex-row gap-5 items-start"
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-2xl object-cover bg-[#0D0D0D] border border-[#C8A45C]/40 shrink-0"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#DFBD75] mb-1">
                    {member.role}
                  </p>
                  <h3 className="font-display font-extrabold text-xl text-[#F5F0E8] mb-2">
                    {member.name}
                  </h3>
                  <p className="text-sm text-[#C4BEB2] leading-relaxed mb-3">
                    {member.bio}
                  </p>
                  <ul className="space-y-1 text-xs text-[#F5F0E8]">
                    {member.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </RevealBlock>
      </section>

      {/* 5. FORMULARIO → WHATSAPP */}
      <section
        id="auditoria-form"
        className="scroll-mt-20 relative max-w-3xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 pb-12"
      >
        <div className="relative overflow-hidden bg-[#161616] border border-[#C8A45C]/45 rounded-[24px] p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-15"
            style={{ backgroundImage: "url('/assets/yuham-v1/bg/bg-pricing-gold.webp')" }}
          />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-2">
              Siguiente paso · Bajo cotización personalizada
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8] mb-2">
              ¿Cuál es tu negocio y qué te gustaría resolver?
            </h2>
            <p className="text-sm text-[#C4BEB2] mb-6">
              Cada operación es distinta: evaluamos tu flujo y cotizamos sobre alcance real. Respondemos el mismo día hábil.
            </p>

            <form onSubmit={handleSubmitWhatsApp} className="space-y-4">
              <div>
                <label
                  htmlFor="sys-giro"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#B8B2A6] mb-2"
                >
                  Tipo de negocio
                </label>
                <select
                  id="sys-giro"
                  value={selectedVertical}
                  onChange={(e) => setSelectedVertical(e.target.value)}
                  className="w-full px-3.5 sm:px-4 py-3.5 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/35 text-[#F5F0E8] focus:border-[#C8A45C] focus:outline-none text-sm"
                >
                  {SYSTEM_VERTICALS.map((v) => (
                    <option key={v.id} value={v.name}>
                      {v.number} · {v.name}
                    </option>
                  ))}
                  <option value={CUSTOM_OTHER_VERTICAL.name}>
                    11 · {CUSTOM_OTHER_VERTICAL.name}
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="sys-objetivo"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#B8B2A6] mb-2"
                >
                  ¿Qué proceso te quita más tiempo o ventas hoy?
                </label>
                <textarea
                  id="sys-objetivo"
                  rows={3}
                  value={goalText}
                  onChange={(e) => setGoalText(e.target.value)}
                  placeholder="Ej: Pierdo pedidos o citas en WhatsApp y quiero ordenarlos"
                  className="w-full px-3.5 sm:px-4 py-3.5 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/35 text-[#F5F0E8] placeholder:text-[#B8B2A6]/60 focus:border-[#C8A45C] focus:outline-none text-sm"
                />
              </div>

              <button
                type="submit"
                className="btn-gold-shimmer w-full min-h-[48px] py-3.5 px-5 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                Quiero que me auditen
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection pageKey="sistemas" />

      {/* Sticky mobile CTA (compact <=15% total viewport height) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 px-4 py-2.5 bg-[#0D0D0D]/95 backdrop-blur-md border-t border-[#C8A45C]/25">
        <a
          href="#auditoria-form"
          className="btn-gold-shimmer w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-bold text-sm"
        >
          Solicitar auditoría gratis →
        </a>
      </div>
    </main>
  );
};
