import React, { useState } from 'react';
import {
  ArrowRight,
  Layers,
  Monitor,
  Play,
  PlayCircle,
  Smartphone,
  Sparkles,
  Table2,
  X,
} from 'lucide-react';
import { DELIVERED_PROJECTS } from '../constants/brand';
import {
  CUSTOM_SYSTEM_SHOWCASES,
  PORTFOLIO_DEMOS,
  type CustomSystemCase,
} from '../data/portfolioData';
import { trackAttributionEvent } from '../services/firebase';
import type { AppRoute, PortfolioDemo } from '../types/yuham';
import {
  FaqSection,
  MotivationalQuoteBanner,
  RealCasesSection,
  RevealBlock,
} from './shared/SectionEnhancements';
import {
  AiContentZoaSection,
  ExperienceSectorsBlock,
  TeamSection,
} from './shared/TrustAndTeamSections';

interface DemoPreviewModalProps {
  demo: PortfolioDemo | null;
  onClose: () => void;
}

export const DemoPreviewModal: React.FC<DemoPreviewModalProps> = ({ demo, onClose }) => {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  if (!demo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Vista previa ${demo.business}`}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex flex-col p-3 sm:p-6"
    >
      <div className="max-w-6xl w-full mx-auto bg-[#161616] border border-[#C8A45C]/40 rounded-2xl flex flex-col h-full overflow-hidden">
        <div className="px-4 sm:px-6 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-mono-num text-[#DFBD75]">
              EJEMPLO #{demo.number} · {demo.styleLabel}
            </p>
            <h3 className="font-display font-bold text-sm sm:text-base text-[#F5F0E8] truncate">
              {demo.business}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition ${
                viewport === 'desktop'
                  ? 'bg-[#C8A45C] text-[#0D0D0D]'
                  : 'bg-[#1F1F1F] text-[#B8B2A6] hover:text-[#F5F0E8]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              Escritorio
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition ${
                viewport === 'mobile'
                  ? 'bg-[#C8A45C] text-[#0D0D0D]'
                  : 'bg-[#1F1F1F] text-[#B8B2A6] hover:text-[#F5F0E8]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              Móvil
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar vista previa"
              className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg bg-[#1F1F1F] text-[#B8B2A6] hover:text-[#F5F0E8] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#0D0D0D] flex items-center justify-center p-3 overflow-auto">
          <iframe
            title={demo.business}
            src={`/demo/${demo.file}`}
            className={`h-full bg-white rounded-xl border border-white/10 transition-all duration-300 ${
              viewport === 'mobile' ? 'w-[375px] max-w-full' : 'w-full'
            }`}
          />
        </div>
      </div>
    </div>
  );
};

interface SystemVideoModalProps {
  system: CustomSystemCase | null;
  onClose: () => void;
}

const SystemVideoModal: React.FC<SystemVideoModalProps> = ({ system, onClose }) => {
  const [videoFailed, setVideoFailed] = useState(false);

  if (!system) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Demo en video: ${system.title}`}
      className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
    >
      <div className="max-w-4xl w-full bg-[#161616] border border-[#C8A45C]/50 rounded-2xl overflow-hidden shadow-2xl">
        <div className="px-4 sm:px-6 py-4 border-b border-white/10 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-mono-num text-[#DFBD75]">{system.tag}</p>
            <h3 className="font-display font-bold text-sm sm:text-lg text-[#F5F0E8] truncate">
              {system.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setVideoFailed(false);
              onClose();
            }}
            aria-label="Cerrar video"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg bg-[#1F1F1F] text-[#B8B2A6] hover:text-[#F5F0E8] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          {!videoFailed ? (
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-black border border-white/10">
              <video
                key={system.videoUrl}
                src={system.videoUrl}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="w-full h-full object-contain bg-black"
                onError={() => setVideoFailed(true)}
              />
            </div>
          ) : (
            <div className="bg-[#0D0D0D] border border-white/10 rounded-xl p-5">
              <p className="text-xs font-mono-num text-[#DFBD75] mb-3">
                Vista de tablero interactivo ({system.metricsLabel})
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="text-[#B8B2A6] border-b border-white/10">
                      {system.previewMock.columns.map((c) => (
                        <th key={c} className="py-2 pr-3 font-semibold uppercase">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {system.previewMock.rows.map((row, idx) => (
                      <tr key={idx} className="text-[#F5F0E8]">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="py-2.5 pr-3 font-mono-num text-xs">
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

          <p className="text-xs sm:text-sm text-[#C4BEB2] leading-relaxed">{system.summary}</p>
        </div>
      </div>
    </div>
  );
};

interface DemoPortfolioPageProps {
  onNavigate?: (route: AppRoute) => void;
  onOpenDemoModal: (demoSlug: string) => void;
}

type PortfolioCategoryFilter = 'todos' | 'landing' | 'servicios' | 'sistemas';

const PORTFOLIO_CATEGORY_CARDS: {
  id: Exclude<PortfolioCategoryFilter, 'todos'>;
  title: string;
  subtitle: string;
  countLabel: string;
  defaultImg: string;
  hoverImg: string;
}[] = [
  {
    id: 'landing',
    title: 'Landing de alta conversión',
    subtitle: 'Productos y ofertas directas listas para cerrar en WhatsApp.',
    countLabel: `${PORTFOLIO_DEMOS.filter((d) => d.category === 'productos').length} ejemplos`,
    defaultImg: '/src/assets/images/cat_landing_conversion_1796557027637.jpg',
    hoverImg: '/assets/capturas/demo-12.png',
  },
  {
    id: 'servicios',
    title: 'Servicios',
    subtitle: 'Clínicas, asesorías, hospitalidad, barberías y consultorios.',
    countLabel: `${PORTFOLIO_DEMOS.filter((d) => d.category === 'servicios').length} ejemplos`,
    defaultImg: '/src/assets/images/case_asesoria_admin_1796557026006.jpg',
    hoverImg: '/assets/capturas/demo-04.png',
  },
  {
    id: 'sistemas',
    title: 'Sistemas',
    subtitle: 'Procura B2B, CRM WhatsApp Cloud API y control operativo en video.',
    countLabel: `${CUSTOM_SYSTEM_SHOWCASES.length} demos en video`,
    defaultImg: '/src/assets/images/sys_tiendas_retail_1796502194537.jpg',
    hoverImg: '/src/assets/images/sys_profesionales_b2b_1796502196690.jpg',
  },
];

export const DemoPortfolioPage: React.FC<DemoPortfolioPageProps> = ({
  onNavigate,
  onOpenDemoModal,
}) => {
  const [filter, setFilter] = useState<PortfolioCategoryFilter>('todos');
  const [hoveredCat, setHoveredCat] = useState<string | null>(null);
  const [activeReelIdx, setActiveReelIdx] = useState<number>(0);
  const [reelMode, setReelMode] = useState<'video' | 'table'>('video');
  const [failedVideos, setFailedVideos] = useState<Record<string, boolean>>({});
  const [videoModalSystem, setVideoModalSystem] = useState<CustomSystemCase | null>(null);

  const spotlightDemo =
    PORTFOLIO_DEMOS.find((d) => d.slug === 'niebla-brasa-cabanas') || PORTFOLIO_DEMOS[0];

  const filteredDemos =
    filter === 'todos'
      ? PORTFOLIO_DEMOS
      : filter === 'landing'
        ? PORTFOLIO_DEMOS.filter((d) => d.category === 'productos')
        : filter === 'servicios'
          ? PORTFOLIO_DEMOS.filter((d) => d.category === 'servicios')
          : [];

  const showSystems = filter === 'todos' || filter === 'sistemas';
  const activeSystem = CUSTOM_SYSTEM_SHOWCASES[activeReelIdx] || CUSTOM_SYSTEM_SHOWCASES[0];
  const activeReelFailed = Boolean(failedVideos[activeSystem.id]);

  return (
    <main className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-[#C8A45C]/15">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-2">
            Casos de uso · Proyectos entregados &amp; Demos
          </p>
          <h1 className="font-display font-extrabold text-[28px] sm:text-5xl text-[#F5F0E8] mb-3 leading-[1.12]">
            Casos de uso reales y{' '}
            <span className="font-serif-accent text-[#DFBD75]">demos</span> por sector
          </h1>
          <p className="text-sm sm:text-base text-[#C4BEB2]">
            Separamos con total transparencia los <strong className="text-[#F5F0E8]">Proyectos entregados</strong> de nuestras <strong className="text-[#F5F0E8]">Demos / maquetas</strong> interactivas.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFilter('todos')}
          className={`self-start md:self-auto min-h-[40px] px-4 py-2 rounded-xl text-xs font-display font-bold cursor-pointer transition shrink-0 ${
            filter === 'todos'
              ? 'bg-[#C8A45C] text-[#0D0D0D]'
              : 'bg-[#1F1F1F] border border-[#C8A45C]/30 text-[#DFBD75] hover:bg-[#2A2418]'
          }`}
        >
          Ver todo ({PORTFOLIO_DEMOS.length + CUSTOM_SYSTEM_SHOWCASES.length})
        </button>
      </div>

      {/* 1. PROYECTOS ENTREGADOS (REALES, PRIMERO) */}
      <section aria-label="Proyectos entregados" className="mb-14">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-1">
              01 · Reales (sin nombres de clientes)
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8]">
              Proyectos entregados
            </h2>
          </div>
          <span className="text-xs text-[#B8B2A6]">Formato: rubro · qué se hizo · resultado</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {DELIVERED_PROJECTS.map((proj) => (
            <article
              key={proj.id}
              className="surface-card-luxe card-glow-hover border border-[#C8A45C]/40 rounded-[20px] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-[#121212] overflow-hidden border-b border-white/10">
                  <img
                    src={proj.image}
                    alt={`${proj.sector} — ${proj.deliverable}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <p className="font-mono-num text-[11px] font-bold uppercase tracking-[0.12em] text-[#DFBD75]">
                    {proj.sector}
                  </p>
                  <h3 className="font-display font-bold text-base text-[#F5F0E8] leading-snug">
                    {proj.deliverable}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#C4BEB2] leading-relaxed">{proj.result}</p>
                </div>
              </div>
              <div className="px-5 pb-4 pt-2 border-t border-white/8 text-[11px] font-bold uppercase tracking-[0.12em] text-[#DFBD75]">
                {proj.tag}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Heading for section 2: DEMOS */}
      <div className="mb-5 pt-4 border-t border-[#C8A45C]/15">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B8B2A6] mb-1">
          02 · Etiquetadas como demo / maqueta
        </p>
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8]">
          Demos
        </h2>
      </div>

      {/* Selector Interactivo de 3 Categorías con Hover Visual Swap + Glow */}
      <section aria-label="Selector interactivo de categorías" className="mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PORTFOLIO_CATEGORY_CARDS.map((cat) => {
            const active = filter === cat.id;
            const hovered = hoveredCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(active ? 'todos' : cat.id)}
                onMouseEnter={() => setHoveredCat(cat.id)}
                onMouseLeave={() => setHoveredCat(null)}
                className={`surface-card-luxe card-glow-hover text-left rounded-[20px] p-4 border cursor-pointer flex flex-col justify-between overflow-hidden ${
                  active
                    ? 'border-[#C8A45C] shadow-[0_0_26px_rgba(200,164,92,0.22)]'
                    : 'border-[#C8A45C]/25'
                }`}
              >
                <div>
                  <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-[#121212] border border-white/10 mb-3">
                    <img
                      src={cat.defaultImg}
                      alt={cat.title}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover transition-opacity duration-300 ${
                        hovered ? 'opacity-0' : 'opacity-100'
                      }`}
                    />
                    <img
                      src={cat.hoverImg}
                      alt=""
                      aria-hidden="true"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                        hovered ? 'opacity-100 scale-[1.03]' : 'opacity-0'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                    />
                    <span className="absolute bottom-2.5 left-3 font-mono-num text-xs font-bold text-[#DFBD75]">
                      {cat.countLabel}
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-base sm:text-lg text-[#F5F0E8] mb-1">
                    {cat.title}
                  </h2>
                  <p className="text-xs text-[#C4BEB2] leading-snug">{cat.subtitle}</p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs font-display font-bold">
                  <span className={active ? 'text-[#DFBD75]' : 'text-[#B8B2A6]'}>
                    {active ? 'Mostrando categoría' : 'Filtrar opciones'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#DFBD75]" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive Featured Editorial Stage */}
      {filter === 'todos' && (
        <RevealBlock>
          <section className="mb-12 grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Featured Landing Spotlight (#12 Niebla & Brasa) */}
            <div className="lg:col-span-5 surface-card-luxe card-glow-hover border border-[#C8A45C]/40 rounded-[24px] p-5 sm:p-6 flex flex-col justify-between group">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs mb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono-num font-bold text-[#DFBD75] shrink-0">
                    <Sparkles className="w-3.5 h-3.5" />
                    EJEMPLO DESTACADO #{spotlightDemo.number}
                  </span>
                  <span className="text-[#B8B2A6]">{spotlightDemo.sector}</span>
                </div>
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#121212] border border-white/10 mb-4">
                  <img
                    src={spotlightDemo.previewImage}
                    alt={spotlightDemo.business}
                    fetchPriority="high"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <h2 className="font-display font-extrabold text-xl text-[#F5F0E8] mb-1.5">
                  {spotlightDemo.business}
                </h2>
                <p className="text-xs font-medium text-[#DFBD75] mb-2">{spotlightDemo.product}</p>
                <p className="text-sm text-[#C4BEB2] mb-5">{spotlightDemo.differentiator}</p>
              </div>

              <div className="pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    void trackAttributionEvent('cta_click', `portfolio_spotlight_${spotlightDemo.slug}`, 'demo');
                    onOpenDemoModal(spotlightDemo.slug);
                  }}
                  className="btn-gold-shimmer w-full min-h-[42px] px-4 py-2 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Previsualizar
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Interactive Live System Video Reel Stage */}
            <div className="lg:col-span-7 surface-card-luxe border border-[#C8A45C]/40 rounded-[24px] p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#DFBD75]">
                    <PlayCircle className="w-4 h-4 shrink-0" />
                    Sistemas en Video Real (Anonimizados)
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setReelMode('video')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1 ${
                        reelMode === 'video' && !activeReelFailed
                          ? 'bg-[#C8A45C] text-[#0D0D0D]'
                          : 'bg-[#0D0D0D] text-[#B8B2A6]'
                      }`}
                    >
                      <Play className="w-3 h-3" />
                      Video
                    </button>
                    <button
                      type="button"
                      onClick={() => setReelMode('table')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1 ${
                        reelMode === 'table' || activeReelFailed
                          ? 'bg-[#C8A45C] text-[#0D0D0D]'
                          : 'bg-[#0D0D0D] text-[#B8B2A6]'
                      }`}
                    >
                      <Table2 className="w-3 h-3" />
                      Datos
                    </button>
                  </div>
                </div>

                {/* System Selector Tabs */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {CUSTOM_SYSTEM_SHOWCASES.map((sys, idx) => (
                    <button
                      key={sys.id}
                      type="button"
                      onClick={() => setActiveReelIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-display font-bold cursor-pointer transition ${
                        activeReelIdx === idx
                          ? 'bg-[#2A2418] text-[#DFBD75] border border-[#C8A45C]/60'
                          : 'bg-[#0D0D0D] text-[#B8B2A6] border border-white/10 hover:text-[#F5F0E8]'
                      }`}
                    >
                      {sys.tag}
                    </button>
                  ))}
                </div>

                {reelMode === 'video' && !activeReelFailed ? (
                  <div className="aspect-video w-full rounded-xl overflow-hidden bg-black border border-white/10 mb-4">
                    <video
                      key={activeSystem.videoUrl}
                      src={activeSystem.videoUrl}
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-contain bg-black"
                      onError={() =>
                        setFailedVideos((prev) => ({ ...prev, [activeSystem.id]: true }))
                      }
                    />
                  </div>
                ) : (
                  <div className="bg-[#0D0D0D] border border-white/10 rounded-xl p-4 mb-4">
                    <p className="text-xs font-semibold text-[#F5F0E8] pb-2 mb-2 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                      <span>{activeSystem.previewMock.header}</span>
                      <span className="text-[#DFBD75] font-mono-num">{activeSystem.metricsLabel}</span>
                    </p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="text-[#B8B2A6] border-b border-white/10">
                            {activeSystem.previewMock.columns.map((c) => (
                              <th key={c} className="py-1.5 pr-2 font-semibold uppercase">
                                {c}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {activeSystem.previewMock.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="text-[#F5F0E8]">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="py-2 pr-2 font-mono-num text-xs">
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

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm sm:text-base text-[#F5F0E8]">
                    {activeSystem.title}
                  </p>
                  <p className="text-xs text-[#B8B2A6]">{activeSystem.sector}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    void trackAttributionEvent('cta_click', `portfolio_video_${activeSystem.id}`, 'demo');
                    setVideoModalSystem(activeSystem);
                  }}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2418] border border-[#C8A45C]/45 text-xs font-display font-bold text-[#DFBD75] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <PlayCircle className="w-3.5 h-3.5" />
                  Previsualizar video
                </button>
              </div>
            </div>
          </section>
        </RevealBlock>
      )}

      {/* Landings Grid (Solo botón Previsualizar + animación fade/slide-up + altura uniforme) */}
      {filteredDemos.length > 0 && (
        <section key={`grid-${filter}`} className="animate-panel-enter">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredDemos.map((demo, idx) => (
              <RevealBlock key={demo.id} delayMs={Math.min(idx, 5) * 45} className="h-full">
                <article className="surface-card-luxe card-glow-hover h-full border border-[#C8A45C]/25 rounded-[20px] p-5 flex flex-col justify-between group">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs mb-3">
                      <span className="font-mono-num font-bold text-[#DFBD75] shrink-0">
                        Demo/maqueta #{String(demo.number).padStart(2, '0')}
                      </span>
                      <span className="text-[#B8B2A6] text-right">{demo.styleLabel}</span>
                    </div>

                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#121212] border border-white/10 mb-4">
                      <img
                        src={demo.previewImage}
                        alt={demo.business}
                        loading={idx < 3 ? 'eager' : 'lazy'}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>

                    <h2 className="font-display font-bold text-lg text-[#F5F0E8] mb-1">
                      {demo.business}
                    </h2>
                    <p className="text-xs font-medium text-[#DFBD75] mb-2">{demo.product}</p>
                    <p className="text-sm text-[#C4BEB2] mb-5">{demo.differentiator}</p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => {
                        void trackAttributionEvent('cta_click', `portfolio_modal_${demo.slug}`, 'demo');
                        onOpenDemoModal(demo.slug);
                      }}
                      className="btn-gold-shimmer w-full min-h-[42px] px-4 py-2 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      Previsualizar →
                    </button>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </section>
      )}

      {/* Custom Systems Showcase inside Portfolio */}
      {showSystems && (
        <section
          className={`animate-panel-enter ${
            filteredDemos.length > 0 ? 'mt-16 pt-12 border-t border-[#C8A45C]/20' : ''
          }`}
        >
          <RevealBlock>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-2">
              <Layers className="w-4 h-4 shrink-0" />
              Sistemas a Medida en Operación (Casos Anonimizados en Video)
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8] mb-8">
              Pantallas y demos en video de herramientas construidas para controlar ventas y procesos
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {CUSTOM_SYSTEM_SHOWCASES.map((sys) => (
                <div
                  key={sys.id}
                  className="surface-card-luxe card-glow-hover h-full border border-[#C8A45C]/30 rounded-[22px] p-5 flex flex-col justify-between space-y-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-mono-num mb-3">
                      <span className="text-[#DFBD75] font-bold">{sys.tag}</span>
                      <span className="text-[#B8B2A6]">{sys.metricsLabel}</span>
                    </div>

                    {/* Embedded Compact Video Player with interactive fallback preview */}
                    <div className="rounded-xl overflow-hidden bg-black border border-white/10 mb-4">
                      {!failedVideos[sys.id] ? (
                        <div className="relative aspect-video">
                          <video
                            src={sys.videoUrl}
                            controls
                            playsInline
                            preload="metadata"
                            className="w-full h-full object-contain bg-black"
                            onError={() =>
                              setFailedVideos((prev) => ({ ...prev, [sys.id]: true }))
                            }
                          />
                        </div>
                      ) : (
                        <div className="bg-[#0D0D0D] p-3.5">
                          <p className="text-xs font-semibold text-[#F5F0E8] pb-2 mb-2 border-b border-white/10">
                            {sys.previewMock.header}
                          </p>
                          <div className="space-y-1.5 text-xs font-mono-num">
                            {sys.previewMock.rows.map((row, rIdx) => (
                              <div
                                key={rIdx}
                                className="grid grid-cols-2 gap-2 py-1.5 px-2 rounded bg-[#161616] text-[#F5F0E8]"
                              >
                                <span className="truncate">{row[0]}</span>
                                <span className="truncate text-right text-[#DFBD75]">{row[2]}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <h3 className="font-display font-bold text-lg text-[#F5F0E8] mb-1.5">
                      {sys.title}
                    </h3>
                    <p className="text-xs text-[#DFBD75] mb-2">{sys.sector}</p>
                    <p className="text-sm text-[#C4BEB2] leading-relaxed mb-4">{sys.summary}</p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-white/10">
                    <ul className="space-y-1 text-xs text-[#C4BEB2]">
                      {sys.modules.map((m) => (
                        <li key={m}>• {m}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => {
                        void trackAttributionEvent('cta_click', `portfolio_modal_video_${sys.id}`, 'demo');
                        setVideoModalSystem(sys);
                      }}
                      className="btn-gold-shimmer w-full min-h-[42px] px-4 py-2.5 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-bold text-xs inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <PlayCircle className="w-4 h-4" />
                      Previsualizar en pantalla completa
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </RevealBlock>
        </section>
      )}

      {/* Equipo + 6+ Sectores + Contenido con IA (ZOA) */}
      <TeamSection />
      <ExperienceSectorsBlock />
      <AiContentZoaSection />

      {/* Casos reales anonimizados */}
      <div className="mt-10">
        <RealCasesSection onNavigate={onNavigate} />
      </div>

      {/* Frase motivacional */}
      <MotivationalQuoteBanner pageKey="portfolio" />

      {/* FAQ */}
      <FaqSection pageKey="demo" compact />

      <SystemVideoModal system={videoModalSystem} onClose={() => setVideoModalSystem(null)} />
    </main>
  );
};
