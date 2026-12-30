import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Facebook,
  HelpCircle,
  Instagram,
  Play,
  Share2,
  Sparkles,
  Youtube,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  SOCIAL_NETWORKS,
  YUHAM_V1_IMAGES,
  type SocialNetworkLink,
} from '../../constants/brand';
import {
  INTERACTIVE_CATEGORIES,
  MOTIVATIONAL_QUOTES,
  PAGE_FAQS,
  REAL_ANONYMIZED_CASES,
  type FaqEntry,
} from '../../data/siteSectionsData';
import { trackAttributionEvent } from '../../services/firebase';
import type { AppRoute } from '../../types/yuham';
import { emitPixelConversionEvent } from '../../utils/analyticsTracker';

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  className = '',
  delayMs = 0,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    );

    observer.observe(node);
    const fallbackTimer = window.setTimeout(() => setVisible(true), 1200);
    return () => {
      window.clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-block ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

interface InteractiveCategorySelectorProps {
  onNavigate: (route: AppRoute) => void;
  onOpenDemoModal?: (slug: string) => void;
  defaultActiveId?: 'landing' | 'servicios' | 'sistemas';
  heading?: string;
  eyebrow?: string;
}

export const InteractiveCategorySelector: React.FC<InteractiveCategorySelectorProps> = ({
  onNavigate,
  onOpenDemoModal,
  defaultActiveId = 'landing',
  eyebrow = 'Explora por solución',
  heading = 'Elige tu categoría para ver opciones reales',
}) => {
  const [activeId, setActiveId] = useState<'landing' | 'servicios' | 'sistemas'>(defaultActiveId);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeCategory =
    INTERACTIVE_CATEGORIES.find((c) => c.id === activeId) || INTERACTIVE_CATEGORIES[0];

  const handleOptionAction = (opt: (typeof activeCategory.options)[number]) => {
    if (opt.demoSlug && onOpenDemoModal) {
      void trackAttributionEvent('cta_click', `cat_${activeCategory.id}_${opt.demoSlug}`, 'category');
      onOpenDemoModal(opt.demoSlug);
      return;
    }
    if (opt.whatsappMessage) {
      void trackAttributionEvent('cta_click', `cat_${activeCategory.id}_whatsapp`, 'category');
      window.open(buildWhatsAppUrl(opt.whatsappMessage), '_blank', 'noopener,noreferrer');
      return;
    }
    if (opt.route) {
      void trackAttributionEvent('route_nav', `cat_${activeCategory.id}_${opt.route}`, opt.route);
      onNavigate(opt.route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-b border-[#C8A45C]/15">
      <div className="max-w-2xl mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-2">
          {eyebrow}
        </p>
        <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8]">
          {heading}
        </h2>
      </div>

      {/* 3 interactive category cards (clean 3-column grid on desktop, crisp stacked rows on 375px) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {INTERACTIVE_CATEGORIES.map((cat) => {
          const isActive = activeId === cat.id;
          const isHovered = hoveredId === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              aria-expanded={isActive}
              onClick={() => {
                setActiveId(cat.id);
                emitPixelConversionEvent('ViewContent', {
                  contentName: `category_${cat.id}`,
                  contentCategory: 'categories',
                });
              }}
              onMouseEnter={() => setHoveredId(cat.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`surface-card-luxe card-glow-hover text-left rounded-[20px] p-4 sm:p-5 border cursor-pointer flex flex-col justify-between overflow-hidden ${
                isActive
                  ? 'border-[#C8A45C] shadow-[0_0_28px_rgba(200,164,92,0.22)]'
                  : 'border-[#C8A45C]/25'
              }`}
            >
              <div>
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-[#121212] border border-white/10 mb-3.5">
                  <img
                    src={cat.defaultImage}
                    alt={cat.title}
                    width={720}
                    height={405}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    decoding="async"
                    className={`w-full h-full object-cover transition-opacity duration-300 ${
                      isHovered ? 'opacity-0' : 'opacity-100'
                    }`}
                  />
                  <img
                    src={cat.hoverImage}
                    alt=""
                    aria-hidden="true"
                    width={720}
                    height={405}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    decoding="async"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                      isHovered ? 'opacity-100 scale-[1.03]' : 'opacity-0'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                  />
                  <span className="absolute bottom-2.5 left-3 text-xs font-mono-num font-bold text-[#DFBD75]">
                    {cat.eyebrow}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-[#F5F0E8] mb-1">
                  {cat.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#C4BEB2] leading-snug">
                  {cat.summary}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-display font-bold">
                <span className={isActive ? 'text-[#DFBD75]' : 'text-[#B8B2A6]'}>
                  {isActive ? 'Opciones activas abajo' : 'Ver opciones'}
                </span>
                <ArrowRight
                  className={`w-4 h-4 transition-transform ${
                    isActive ? 'rotate-90 text-[#DFBD75]' : 'text-[#B8B2A6]'
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Animated selected category option tray */}
      <div
        key={activeCategory.id}
        className="animate-panel-enter surface-card-luxe border border-[#C8A45C]/40 rounded-[22px] p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="min-w-0">
            <p className="text-xs font-mono-num font-bold text-[#DFBD75]">
              {activeCategory.eyebrow}
            </p>
            <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#F5F0E8]">
              Opciones recomendadas en {activeCategory.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              onNavigate(activeCategory.targetRoute);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="btn-gold-shimmer min-h-[40px] px-4 py-2 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            Ir a {activeCategory.title}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {activeCategory.options.map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => handleOptionAction(opt)}
              className="w-full text-left bg-[#121212] hover:bg-[#1E1B14] border border-white/10 hover:border-[#C8A45C]/65 rounded-xl p-4 transition-all cursor-pointer group flex flex-col justify-between gap-2"
            >
              <div>
                <p className="font-display font-bold text-sm text-[#F5F0E8] group-hover:text-[#DFBD75] transition-colors mb-1">
                  {opt.label}
                </p>
                <p className="text-xs text-[#B8B2A6] leading-snug">{opt.detail}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#DFBD75] mt-1">
                Explorar
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

interface RealCasesSectionProps {
  onNavigate?: (route: AppRoute) => void;
}

export const RealCasesSection: React.FC<RealCasesSectionProps> = ({ onNavigate }) => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-b border-[#C8A45C]/15">
      <RevealBlock>
        <div className="grid lg:grid-cols-12 gap-6 items-center mb-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-2">
              Casos reales · Proyectos anónimos
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8] mb-3">
              Resultados concretos por sector, sin nombres ni testimonios inventados
            </h2>
            <p className="text-sm sm:text-base text-[#C4BEB2]">
              Respetamos la confidencialidad de cada cliente. Mostramos únicamente el rubro, lo que se construyó y cómo mejoró su operación comercial.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-[20px] overflow-hidden border border-[#C8A45C]/30 bg-[#121212]">
              <img
                src={YUHAM_V1_IMAGES.casosDeUsoBanner}
                alt="Cuatro tipos de negocios conectados a un sistema central"
                width={1200}
                height={670}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {REAL_ANONYMIZED_CASES.map((item) => (
            <article
              key={item.id}
              className={`surface-card-luxe card-glow-hover h-full rounded-[20px] p-5 border flex flex-col justify-between ${
                item.isPending
                  ? 'border-dashed border-[#C8A45C]/45'
                  : 'border-[#C8A45C]/25'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-3">
                  <span className="font-mono-num font-bold text-[#DFBD75]">{item.number}</span>
                  <span className="text-[#B8B2A6]">{item.sector}</span>
                </div>

                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#121212] border border-white/10 mb-4">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width={720}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${item.isPending ? 'opacity-70' : ''}`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"
                  />
                </div>

                <h3 className="font-display font-bold text-base sm:text-lg text-[#F5F0E8] leading-snug mb-2.5">
                  {item.statement}
                </h3>
                <p className="text-xs sm:text-sm text-[#C4BEB2] leading-relaxed">
                  {item.impactDetail}
                </p>
              </div>

              <div className="pt-4 mt-5 border-t border-white/10">
                {item.isPending ? (
                  <a
                    href={buildWhatsAppUrl(
                      'Hola, quiero consultar ejemplos reales de mi sector y cotizar mi proyecto.',
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      void trackAttributionEvent('cta_click', 'cases_whatsapp_consult', 'casos')
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#DFBD75] hover:underline"
                  >
                    Consultar referencias por WhatsApp
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigate) {
                        onNavigate('demo');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else {
                        window.open(
                          buildWhatsAppUrl(
                            `Hola, me interesa una solución similar al caso de ${item.sector}.`,
                          ),
                          '_blank',
                          'noopener,noreferrer',
                        );
                      }
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#DFBD75] hover:underline cursor-pointer"
                  >
                    Ver arquitectura similar en portafolio
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </RevealBlock>
    </section>
  );
};

interface MotivationalQuoteBannerProps {
  pageKey: keyof typeof MOTIVATIONAL_QUOTES;
}

export const MotivationalQuoteBanner: React.FC<MotivationalQuoteBannerProps> = ({ pageKey }) => {
  const data = MOTIVATIONAL_QUOTES[pageKey];
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <RevealBlock>
        <div className="relative overflow-hidden rounded-[24px] border border-[#C8A45C]/30 bg-[#141311] p-6 sm:p-10 text-center">
          <img
            src="/assets/yuham-v1/cases/section-strategy.webp"
            alt=""
            aria-hidden="true"
            width={720}
            height={480}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.14]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/75 via-[#0D0D0D]/60 to-[#0D0D0D]/90"
          />
          <div className="relative max-w-3xl mx-auto">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-3">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              {data.kicker}
            </p>
            <blockquote className="font-serif-accent text-xl sm:text-3xl text-[#F5F0E8] leading-snug">
              “{data.quote}”
            </blockquote>
          </div>
        </div>
      </RevealBlock>
    </section>
  );
};

interface FaqSectionProps {
  pageKey: keyof typeof PAGE_FAQS;
  compact?: boolean;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ pageKey, compact = false }) => {
  const entries: FaqEntry[] = PAGE_FAQS[pageKey] || [];
  const [openIdx, setOpenIdx] = useState<number>(0);

  if (entries.length === 0) return null;

  return (
    <section
      className={
        compact
          ? 'mt-12 pt-10 border-t border-[#C8A45C]/15'
          : 'max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-[#C8A45C]/15'
      }
    >
      <RevealBlock>
        <div className="mb-7">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-2">
            <HelpCircle className="w-3.5 h-3.5 shrink-0" />
            Preguntas frecuentes
          </p>
          <h2 className="font-display font-extrabold text-xl sm:text-3xl text-[#F5F0E8]">
            Dudas claras antes de tomar una decisión
          </h2>
        </div>

        <div className="space-y-3">
          {entries.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.question}
                className={`surface-card-luxe rounded-2xl border transition-colors ${
                  isOpen ? 'border-[#C8A45C]/60' : 'border-white/10 hover:border-[#C8A45C]/35'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full min-h-[52px] px-4 sm:px-5 py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer"
                >
                  <span className="font-display font-bold text-sm sm:text-base text-[#F5F0E8]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#DFBD75] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 text-xs sm:text-sm text-[#C4BEB2] leading-relaxed border-t border-white/10 pt-3 animate-panel-enter">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </RevealBlock>
    </section>
  );
};

interface SocialFollowStripProps {
  compact?: boolean;
}

function renderSocialIcon(id: SocialNetworkLink['id']) {
  if (id === 'instagram') return <Instagram className="w-4 h-4 shrink-0" />;
  if (id === 'youtube') return <Youtube className="w-4 h-4 shrink-0" />;
  if (id === 'facebook') return <Facebook className="w-4 h-4 shrink-0" />;
  if (id === 'substack') return <BookOpen className="w-4 h-4 shrink-0" />;
  return <Play className="w-4 h-4 shrink-0" />;
}

export const SocialFollowStrip: React.FC<SocialFollowStripProps> = ({ compact = false }) => {
  const [pendingNotice, setPendingNotice] = useState<string | null>(null);

  return (
    <div className={compact ? '' : 'max-w-4xl mx-auto px-4 sm:px-6 py-8'}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#C8A45C]/25 bg-[#151412]/90 px-4 sm:px-6 py-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <Share2 className="w-4 h-4 text-[#DFBD75] shrink-0" />
          <p className="text-xs sm:text-sm font-display font-bold text-[#F5F0E8]">
            Síguenos en redes para ver casos, consejos y demos nuevos
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {SOCIAL_NETWORKS.map((net) =>
            net.url ? (
              <a
                key={net.id}
                href={net.url}
                target="_blank"
                rel="noopener noreferrer"
                title={`${net.label} (${net.handle})`}
                onClick={() => void trackAttributionEvent('cta_click', `social_${net.id}`, 'social')}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2418] border border-[#C8A45C]/35 text-xs font-display font-bold text-[#F5F0E8] hover:text-[#DFBD75] inline-flex items-center gap-1.5 transition"
              >
                {renderSocialIcon(net.id)}
                <span>{net.label}</span>
              </a>
            ) : (
              <button
                key={net.id}
                type="button"
                onClick={() => {
                  void trackAttributionEvent('cta_click', `social_pending_${net.id}`, 'social');
                  setPendingNotice(net.label);
                }}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2418] border border-white/15 hover:border-[#C8A45C]/50 text-xs font-display font-bold text-[#F5F0E8] hover:text-[#DFBD75] inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                {renderSocialIcon(net.id)}
                <span>{net.label}</span>
              </button>
            ),
          )}
        </div>
      </div>

      {pendingNotice && (
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#C8A45C]/40 bg-[#1B1812] px-4 py-2.5 text-xs text-[#F5F0E8] animate-panel-enter">
          <span>
            Enlace directo a <strong className="text-[#DFBD75]">{pendingNotice}</strong> en actualización oficial — pídenos nuestro contenido reciente por WhatsApp.
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl(`Hola, quiero el enlace directo al perfil oficial de ${pendingNotice} de yuham.digital.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display font-bold text-[#DFBD75] hover:underline"
            >
              Pedir enlace →
            </a>
            <button
              type="button"
              onClick={() => setPendingNotice(null)}
              className="text-[#B8B2A6] hover:text-[#F5F0E8] cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
