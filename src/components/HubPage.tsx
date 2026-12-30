import React, { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Clapperboard,
  Cog,
  Compass,
  Handshake,
  LayoutTemplate,
  Mail,
  Megaphone,
  MessageCircle,
  MessageSquare,
  MonitorSmartphone,
  X,
} from 'lucide-react';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  PRIMARY_SERVICE_NAME,
  WHATSAPP_AGENT_MESSAGE,
} from '../constants/brand';
import { trackAttributionEvent } from '../services/firebase';
import type { AppRoute } from '../types/yuham';
import {
  FaqSection,
  InteractiveCategorySelector,
  MotivationalQuoteBanner,
  RealCasesSection,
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

interface HubServiceCard {
  id: string;
  route: AppRoute;
  targetName: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  title: string;
  description: string;
  highlight?: boolean;
  accent?: 'gold' | 'terracota';
}

const HUB_SERVICE_CARDS: HubServiceCard[] = [
  {
    id: 'diagnostico',
    route: 'diagnostico',
    targetName: 'hub_diagnostico',
    icon: Compass,
    badge: 'Gratis · 2 min',
    title: 'No sé por qué no vendo',
    description:
      'Responde 8 preguntas rápidas y descubre qué frena tus ventas hoy con 3 hallazgos concretos y tu ruta prioritaria.',
    highlight: true,
    accent: 'gold',
  },
  {
    id: 'sistema-wa',
    route: 'sistema-captacion',
    targetName: 'hub_sistema_wa',
    icon: MessageCircle,
    badge: 'Todo en uno',
    title: PRIMARY_SERVICE_NAME,
    description:
      'Estrategia, página rápida enfocada en conversión, dominio y hosting, pack visual y campaña inicial lista para recibir mensajes.',
    highlight: true,
    accent: 'gold',
  },
  {
    id: 'paginas',
    route: 'landing',
    targetName: 'hub_paginas',
    icon: LayoutTemplate,
    title: 'Necesito una página que venda',
    description:
      'Convierte visitas en mensajes listos para comprar en WhatsApp, incluso si hoy vendes únicamente por redes.',
  },
  {
    id: 'contenido',
    route: 'contenido',
    targetName: 'hub_contenido',
    icon: Clapperboard,
    title: 'Creación de contenido',
    description:
      'Videos comerciales cortos, imágenes con identidad de marca y rutinas semanales de publicación listas para atraer clientes.',
  },
  {
    id: 'anuncios',
    route: 'anuncios',
    targetName: 'hub_anuncios',
    icon: Megaphone,
    title: 'Quiero anuncios que sí traigan clientes',
    description:
      'Estructura profesional en Meta y TikTok, creativos enfocados en mensajes y seguimiento semanal sin quemar presupuesto.',
    accent: 'terracota',
  },
  {
    id: 'sistemas',
    route: 'sistemas',
    targetName: 'hub_sistemas',
    icon: Cog,
    title: 'Quiero mi propio sistema a medida',
    description:
      'Ordena citas, pedidos, inventarios o clientes con una herramienta exacta para tu operación diaria.',
  },
  {
    id: 'proyectos',
    route: 'proyectos',
    targetName: 'hub_proyectos',
    icon: Briefcase,
    title: 'Proyectos entregados',
    description:
      'Revisa trabajos reales entregados por rubro, qué se construyó y cómo mejoró cada operación.',
  },
  {
    id: 'demo',
    route: 'demo',
    targetName: 'hub_portafolio',
    icon: MonitorSmartphone,
    title: 'Pide una demo de tu propia página',
    description:
      'Explora versiones funcionales por sector y solicita ver cómo luciría la página de tu propio negocio en el celular.',
  },
];

export const HubPage: React.FC<HubPageProps> = ({ onNavigate, onOpenDemoModal }) => {
  const [collabOpen, setCollabOpen] = useState(false);

  const go = (route: AppRoute, targetName: string) => {
    void trackAttributionEvent('cta_click', targetName, route);
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="relative overflow-hidden pb-28 md:pb-14">
      {/* Subtle static atmospheric backdrop (WebP < 8 KB, zero infinite animation) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-cover bg-center opacity-[0.11]"
        style={{ backgroundImage: "url('/assets/yuham-v1/bg/bg-hero-mesh.webp')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-gradient-to-b from-[#0D0D0D]/40 via-[#0D0D0D]/80 to-[#0D0D0D]"
      />

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
        {/* 1. Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-20 h-20 rounded-full p-0.5 bg-gradient-to-tr from-[#C8A45C] via-[#F5F0E8]/60 to-[#C8A45C] mb-4 shadow-[0_0_24px_rgba(200,164,92,0.22)]">
            <img
              src="/assets/yuham-v1/avatars/perfil-growth.webp"
              alt="Estrategia y Crecimiento Digital"
              width={80}
              height={80}
              decoding="async"
              className="w-full h-full rounded-full object-cover bg-[#161616]"
              onError={(e) => {
                if (!e.currentTarget.src.endsWith('/assets/yuham-v1/avatars/avatar-3d.webp')) {
                  e.currentTarget.src = '/assets/yuham-v1/avatars/avatar-3d.webp';
                }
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
            Elige lo que necesitas hoy en un solo toque o explora los casos de uso por tipo de negocio.
          </p>
        </div>

        {/* 2. Servicios principales (sin precios en el Hub, 1 ícono único y grande por servicio) */}
        <div className="space-y-3.5">
          {HUB_SERVICE_CARDS.map((card) => {
            const Icon = card.icon;
            const iconColor = card.accent === 'terracota' ? 'text-[#E85D3A]' : 'text-[#DFBD75]';
            const borderClass = card.highlight
              ? 'border-[#C8A45C]/55'
              : 'border-[#C8A45C]/25';

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => go(card.route, card.targetName)}
                className={`surface-card-luxe card-glow-hover w-full text-left border ${borderClass} rounded-[20px] p-4 sm:p-5 active:scale-[0.99] cursor-pointer group`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#0D0D0D] border border-[#C8A45C]/35 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className={`w-6 h-6 ${iconColor}`} />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    {card.badge && (
                      <span className="inline-block text-[11px] font-display font-bold uppercase tracking-[0.12em] text-[#0D0D0D] bg-[#C8A45C] px-2.5 py-0.5 rounded-md mb-1">
                        {card.badge}
                      </span>
                    )}
                    <h2 className="font-display font-bold text-base sm:text-lg text-[#F5F0E8] leading-snug">
                      {card.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#C4BEB2] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#DFBD75] shrink-0 mt-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}

          {/* Canal directo + Colaboraciones */}
          <div className="grid sm:grid-cols-2 gap-3.5 pt-1">
            <a
              href={buildWhatsAppUrl(WHATSAPP_AGENT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void trackAttributionEvent('cta_click', 'hub_agente_whatsapp', 'hub')}
              className="surface-card-luxe card-glow-hover block w-full text-left border border-[#C8A45C]/45 rounded-[20px] p-5 group"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/40 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-[#DFBD75]" />
                </div>
                <ArrowRight className="w-4 h-4 text-[#DFBD75] group-hover:translate-x-1 transition-transform" />
              </div>
              <h2 className="font-display font-bold text-base text-[#F5F0E8] mb-1">
                Agente de WhatsApp
              </h2>
              <p className="text-xs text-[#C4BEB2]">
                Orientación directa para tu negocio en un clic con mensaje precargado.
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
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/30 flex items-center justify-center">
                  <Handshake className="w-5 h-5 text-[#DFBD75]" />
                </div>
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

        {/* Desktop Direct WhatsApp CTA */}
        <div className="hidden md:block mt-7">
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

      {/* B3: Casos de uso MOVIDOS MÁS ARRIBA (categorías seleccionables + casos concretos) */}
      <div className="mt-8">
        <InteractiveCategorySelector
          onNavigate={onNavigate}
          onOpenDemoModal={onOpenDemoModal}
          eyebrow="Casos de uso · Elige tu tipo de negocio"
          heading="Selecciona tu categoría y mira exactamente qué hacemos para ti"
        />
        <RealCasesSection onNavigate={onNavigate} />
      </div>

      {/* Equipo (copy growth marketing sin países) + 6+ sectores + Creación de contenido */}
      <TeamSection />
      <ExperienceSectorsBlock />
      <AiContentZoaSection hidePrices />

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

      {/* Sticky Mobile Footer CTA */}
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
