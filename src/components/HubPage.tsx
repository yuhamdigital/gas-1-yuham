import React, { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Compass,
  FolderKanban,
  Handshake,
  LayoutTemplate,
  Mail,
  Megaphone,
  MessageSquare,
  Wrench,
  X,
} from 'lucide-react';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  DELIVERY_TIMEFRAME,
  OFFER_PRICING,
  WHATSAPP_AGENT_MESSAGE,
} from '../constants/brand';
import { trackAttributionEvent } from '../services/firebase';
import type { AppRoute } from '../types/yuham';
import {
  FaqSection,
  InteractiveCategorySelector,
  MotivationalQuoteBanner,
  RealCasesSection,
  RevealBlock,
} from './shared/SectionEnhancements';
import {
  AiContentZoaSection,
  ExperienceSectorsBlock,
  TeamSection,
} from './shared/TrustAndTeamSections';

interface HubPageProps {
  onNavigate: (route: AppRoute) => void;
  onOpenDemoModal: (slug: string) => void;
}

export const HubPage: React.FC<HubPageProps> = ({ onNavigate, onOpenDemoModal }) => {
  const [collabOpen, setCollabOpen] = useState(false);

  const go = (route: AppRoute, targetName: string) => {
    void trackAttributionEvent('cta_click', targetName, route);
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="relative overflow-hidden pb-28 md:pb-14">
      {/* Subtle Atmospheric Mesh + Architectural Texture Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-cover bg-center opacity-[0.12]"
        style={{ backgroundImage: "url('/assets/backgrounds/bg-hero-mesh.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-gradient-to-b from-[#0D0D0D]/40 via-[#0D0D0D]/80 to-[#0D0D0D]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #C8A45C 1px, transparent 1px), linear-gradient(to bottom, #C8A45C 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 pt-8 sm:pt-14">
        {/* 1. Header */}
        <div className="flex flex-col items-center text-center mb-8 transition-opacity duration-300">
          <div className="w-20 h-20 rounded-full p-0.5 bg-gradient-to-tr from-[#C8A45C] via-[#F5F0E8]/60 to-[#C8A45C] mb-4 shadow-[0_0_28px_rgba(200,164,92,0.28)]">
            <img
              src="/assets/avatars/perfil-growth.jpg"
              alt="Estrategia y Crecimiento Digital"
              className="w-full h-full rounded-full object-cover bg-[#161616]"
              onError={(e) => {
                e.currentTarget.src = '/assets/avatars/avatar-3d.jpg';
              }}
            />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-2">
            Más clientes, menos lío
          </p>
          <h1 className="font-display font-extrabold text-[26px] sm:text-4xl leading-[1.15] text-[#F5F0E8] mb-3">
            ¿Qué le está frenando las ventas a{' '}
            <span className="font-serif-accent text-[#DFBD75]">tu</span> negocio?
          </h1>
          <p className="text-sm sm:text-base text-[#C4BEB2]">
            Elige tu ruta ideal o explora nuestro trabajo real antes de escribirnos.
          </p>
        </div>

        {/* 2. Rutas principales (Link in Bio) */}
        <div className="space-y-3.5">
          {/* Card 1: Diagnóstico */}
          <button
            type="button"
            onClick={() => go('diagnostico', 'hub_diagnostico')}
            className="surface-card-luxe card-glow-hover w-full text-left border border-[#C8A45C]/55 rounded-[20px] p-5 sm:p-6 active:scale-[0.99] cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Compass className="w-5 h-5 text-[#DFBD75] shrink-0" />
                  <span className="text-xs font-display font-bold uppercase tracking-[0.12em] text-[#0D0D0D] bg-[#C8A45C] px-2.5 py-0.5 rounded-md">
                    Gratis · 2 min
                  </span>
                </div>
                <h2 className="font-display font-bold text-lg sm:text-xl text-[#F5F0E8]">
                  No sé por qué no vendo
                </h2>
                <p className="text-sm text-[#C4BEB2]">
                  Descúbrelo en 8 preguntas rápidas y recibe 3 hallazgos concretos, ruta prioritaria e informe PDF.
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#DFBD75] shrink-0 mt-1 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </button>

          {/* Card 1B: Sistema Completo de Captación $397 */}
          <button
            type="button"
            onClick={() => go('sistema-captacion', 'hub_sistema_397')}
            className="surface-card-luxe card-glow-hover w-full text-left border border-[#C8A45C]/45 rounded-[20px] p-5 sm:p-6 active:scale-[0.99] cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-1">
                  <span className="text-xs font-mono-num font-bold text-[#DFBD75]">
                    ${OFFER_PRICING.sistema397Launch} USD · Valor por separado ${OFFER_PRICING.sistema397Regular}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#FF7D5C]">
                    quedan 3 cupos
                  </span>
                </div>
                <h2 className="font-display font-bold text-lg sm:text-xl text-[#F5F0E8]">
                  Sistema Completo de Captación (todo listo)
                </h2>
                <p className="text-sm text-[#C4BEB2]">
                  Estrategia + página de ventas + dominio y hosting + pack visual + campaña de anuncios de 7 días.
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#DFBD75] shrink-0 mt-1 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </button>

          {/* Card 2: Páginas de ventas */}
          <button
            type="button"
            onClick={() => go('landing', 'hub_paginas')}
            className="surface-card-luxe card-glow-hover w-full text-left border border-[#C8A45C]/25 rounded-[20px] p-5 sm:p-6 active:scale-[0.99] cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-1">
                  <LayoutTemplate className="w-5 h-5 text-[#DFBD75] shrink-0" />
                  <span className="text-xs font-mono-num font-bold text-[#DFBD75]">
                    Desde ${OFFER_PRICING.landingLaunch} · Lista en {DELIVERY_TIMEFRAME.landingTotalDays} días
                  </span>
                </div>
                <h2 className="font-display font-bold text-lg sm:text-xl text-[#F5F0E8]">
                  Necesito una página que venda
                </h2>
                <p className="text-sm text-[#C4BEB2]">
                  Convierte visitas en mensajes listos para comprar en WhatsApp, incluso si hoy vendes sin web.
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#B8B2A6] group-hover:text-[#DFBD75] shrink-0 mt-1 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </button>

          {/* Card 3: Gestión de Anuncios Meta / TikTok $299 */}
          <button
            type="button"
            onClick={() => go('anuncios', 'hub_anuncios')}
            className="surface-card-luxe card-glow-hover w-full text-left border border-[#C8A45C]/25 rounded-[20px] p-5 sm:p-6 active:scale-[0.99] cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-1">
                  <Megaphone className="w-5 h-5 text-[#E85D3A] shrink-0" />
                  <span className="text-xs font-mono-num font-bold text-[#FF7D5C]">
                    Meta Ads & TikTok · ${OFFER_PRICING.adsMonthlyLaunch}/mes
                  </span>
                </div>
                <h2 className="font-display font-bold text-lg sm:text-xl text-[#F5F0E8]">
                  Quiero anuncios que sí traigan clientes
                </h2>
                <p className="text-sm text-[#C4BEB2]">
                  Deja de quemar presupuesto promocionando posts: estructura, creativos y métricas semanales.
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#B8B2A6] group-hover:text-[#DFBD75] shrink-0 mt-1 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </button>

          {/* Card 4: Sistemas a medida */}
          <button
            type="button"
            onClick={() => go('sistemas', 'hub_sistemas')}
            className="surface-card-luxe card-glow-hover w-full text-left border border-[#C8A45C]/25 rounded-[20px] p-5 sm:p-6 active:scale-[0.99] cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5 min-w-0">
                <Wrench className="w-5 h-5 text-[#DFBD75] mb-1" />
                <h2 className="font-display font-bold text-lg sm:text-xl text-[#F5F0E8]">
                  Quiero mi propio sistema a medida
                </h2>
                <p className="text-sm text-[#C4BEB2]">
                  La herramienta exacta que ordena tus citas, pedidos, inventarios o clientes sin software genérico.
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#B8B2A6] group-hover:text-[#DFBD75] shrink-0 mt-1 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </button>

          {/* Card 5: Portafolio directo */}
          <button
            type="button"
            onClick={() => go('demo', 'hub_portafolio')}
            className="surface-card-luxe card-glow-hover w-full text-left border border-white/15 rounded-[20px] p-5 active:scale-[0.99] cursor-pointer group"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <FolderKanban className="w-5 h-5 text-[#DFBD75] shrink-0" />
                <div className="min-w-0">
                  <h2 className="font-display font-bold text-base sm:text-lg text-[#F5F0E8]">
                    Ver Casos de uso (entregados, demos y sistemas)
                  </h2>
                  <p className="text-xs sm:text-sm text-[#C4BEB2]">
                    Previsualiza proyectos reales, demos por sector y software a medida en móvil y escritorio.
                  </p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#DFBD75] shrink-0 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </button>

          {/* Card 6: Agente de WhatsApp (mensaje precargado exacto solicitado) + Card 7: Colaboraciones */}
          <div className="grid sm:grid-cols-2 gap-3.5">
            <a
              href={buildWhatsAppUrl(WHATSAPP_AGENT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void trackAttributionEvent('cta_click', 'hub_agente_whatsapp', 'hub')}
              className="surface-card-luxe card-glow-hover block w-full text-left border border-[#C8A45C]/45 rounded-[20px] p-5 group"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono-num font-bold text-[#DFBD75]">
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  Canal directo
                </span>
                <ArrowRight className="w-4 h-4 text-[#DFBD75] group-hover:translate-x-1 transition-transform" />
              </div>
              <h2 className="font-display font-bold text-base text-[#F5F0E8] mb-1">
                Agente de WhatsApp
              </h2>
              <p className="text-xs text-[#C4BEB2]">
                Atención y orientación inmediata para tu negocio con mensaje precargado listo.
              </p>
            </a>

            <button
              type="button"
              onClick={() => {
                void trackAttributionEvent('cta_click', 'hub_colaboraciones', 'hub');
                setCollabOpen(true);
              }}
              className="surface-card-luxe card-glow-hover w-full text-left border border-[#C8A45C]/25 rounded-[20px] p-5 cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <Handshake className="w-5 h-5 text-[#DFBD75]" />
                <ArrowRight className="w-4 h-4 text-[#B8B2A6] group-hover:text-[#DFBD75] group-hover:translate-x-1 transition-transform" />
              </div>
              <h2 className="font-display font-bold text-base text-[#F5F0E8] mb-1">
                Colaboraciones y alianzas
              </h2>
              <p className="text-xs text-[#C4BEB2]">
                ¿Tienes comunidad, audiencia o clientes afines? Conversemos.
              </p>
            </button>
          </div>
        </div>

        {/* 3. Métricas breves */}
        <RevealBlock>
          <section className="mt-10 pt-8 border-t border-[#C8A45C]/15 text-center">
            <p className="text-xs uppercase tracking-[0.16em] text-[#B8B2A6] mb-5">
              Método claro, ejecutado en orden
            </p>
            <div className="grid grid-cols-3 gap-3 sm:gap-6">
              <div>
                <p className="font-mono-num text-2xl sm:text-3xl font-bold text-[#DFBD75]">+10</p>
                <p className="text-xs text-[#B8B2A6] mt-1">países y sectores</p>
              </div>
              <div>
                <p className="font-mono-num text-2xl sm:text-3xl font-bold text-[#F5F0E8]">30 días</p>
                <p className="text-xs text-[#B8B2A6] mt-1">tu plan de ruta</p>
              </div>
              <div>
                <p className="font-mono-num text-2xl sm:text-3xl font-bold text-[#F5F0E8]">2 min</p>
                <p className="text-xs text-[#B8B2A6] mt-1">tu diagnóstico</p>
              </div>
            </div>
          </section>
        </RevealBlock>

        {/* Desktop Direct WhatsApp CTA */}
        <div className="hidden md:block mt-8">
          <a
            href={buildWhatsAppUrl(WHATSAPP_AGENT_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => void trackAttributionEvent('cta_click', 'hub_primary_whatsapp_desktop', 'hub')}
            className="btn-gold-shimmer w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-bold text-base"
          >
            Hablar con el Agente de WhatsApp
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Selector interactivo de 3 categorías */}
      <InteractiveCategorySelector
        onNavigate={onNavigate}
        onOpenDemoModal={onOpenDemoModal}
        eyebrow="Explora por necesidad"
        heading="Selecciona una categoría para ver exactamente qué hacemos"
      />

      {/* Casos reales anonimizados */}
      <RealCasesSection onNavigate={onNavigate} />

      {/* Equipo + 6+ sectores + Nuevo servicio: Contenido con IA (ZOA) */}
      <TeamSection />
      <ExperienceSectorsBlock />
      <AiContentZoaSection />

      {/* Frase motivacional */}
      <MotivationalQuoteBanner pageKey="hub" />

      {/* Preguntas frecuentes */}
      <FaqSection pageKey="hub" />

      {/* Modal de Colaboraciones */}
      {collabOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Propuesta de colaboración"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="max-w-lg w-full bg-[#161616] border border-[#C8A45C]/45 rounded-[24px] p-6 sm:p-8 relative">
            <button
              type="button"
              onClick={() => setCollabOpen(false)}
              aria-label="Cerrar ventana"
              className="absolute top-4 right-4 p-2 rounded-lg bg-[#1F1F1F] text-[#B8B2A6] hover:text-[#F5F0E8] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#C8A45C] mb-2">
              <Briefcase className="w-4 h-4" />
              Alianzas & Creadores
            </div>
            <h2 className="font-display font-extrabold text-2xl text-[#F5F0E8] mb-3">
              ¿Te gustaría colaborar o referir negocios?
            </h2>
            <p className="text-sm text-[#B8B2A6] leading-relaxed mb-5">
              Buscamos creadores de contenido, dueños de comunidades locales, diseñadores o consultores que quieran construir proyectos en conjunto o recomendar nuestras páginas, campañas y sistemas.
            </p>

            <div className="bg-[#1F1F1F] rounded-2xl p-4 border border-white/10 text-xs text-[#B8B2A6] space-y-2 mb-6">
              <p className="text-[#F5F0E8] font-semibold">Opciones abiertas hoy:</p>
              <p>• Co-producción de contenido educativo o casos de estudio.</p>
              <p>• Alianzas con comunidades de emprendedores y comercios.</p>
              <p>• Esquema de comisión o intercambio de servicios según proyecto.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsAppUrl(
                  'Hola, quiero proponer una colaboración o alianza con YUHAM.DIGITAL. Mi cuenta/comunidad es: ',
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => void trackAttributionEvent('cta_click', 'collab_whatsapp', 'hub')}
                className="btn-gold-shimmer flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-xs sm:text-sm"
              >
                Proponer por WhatsApp
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={buildMailtoUrl(
                  'Propuesta de Colaboración — YUHAM.DIGITAL',
                  'Hola equipo, me gustaría conversar sobre una posible colaboración:\n\nNombre / Comunidad:\nIdea o enlace:',
                )}
                onClick={() => void trackAttributionEvent('cta_click', 'collab_email', 'hub')}
                className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#1F1F1F] border border-[#C8A45C]/35 text-[#F5F0E8] font-display font-bold text-xs sm:text-sm hover:bg-[#252525]"
              >
                <Mail className="w-4 h-4 text-[#C8A45C]" />
                Enviar correo
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Mobile Footer CTA (compact <15% viewport height with top bar) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 px-4 py-2.5 bg-[#0D0D0D]/95 backdrop-blur-md border-t border-[#C8A45C]/25">
        <a
          href={buildWhatsAppUrl(WHATSAPP_AGENT_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => void trackAttributionEvent('cta_click', 'hub_primary_whatsapp_mobile', 'hub')}
          className="btn-gold-shimmer w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-bold text-sm"
        >
          Agente de WhatsApp →
        </a>
      </div>
    </main>
  );
};
