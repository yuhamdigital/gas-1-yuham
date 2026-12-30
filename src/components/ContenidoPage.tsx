import React from 'react';
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clapperboard,
  Image as ImageIcon,
  Video,
} from 'lucide-react';
import { buildWhatsAppUrl, YUHAM_V1_IMAGES } from '../constants/brand';
import { trackAttributionEvent } from '../services/firebase';
import type { AppRoute } from '../types/yuham';
import { RevealBlock } from './shared/SectionEnhancements';
import { AiContentZoaSection, LandingTrustBlock } from './shared/TrustAndTeamSections';

interface ContenidoPageProps {
  onNavigate: (route: AppRoute) => void;
}

const CONTENT_PILLARS = [
  {
    id: 'videos',
    icon: Video,
    title: 'Videos comerciales cortos',
    summary: 'Piezas verticales listas para TikTok, Reels y anuncios que detienen el scroll en los primeros 3 segundos.',
    bullets: [
      'Ganchos directos pensados para tu producto o servicio real',
      'Formales (Cinema Pro), estilo creador (UGC) y anuncios de alto impacto',
      'Entrega en 24–48h listos para subir o pautar',
    ],
  },
  {
    id: 'imagenes',
    icon: ImageIcon,
    title: 'Imágenes de marca y anuncio',
    summary: 'Diseño visual coherente en estilo editorial para diferenciar tu oferta de las plantillas repetidas.',
    bullets: [
      'Piezas cuadradas y verticales adaptadas a feed e historias',
      'Titulares legibles primero en móvil y una sola idea por pieza',
      'Lista de formatos listos para campañas en Meta y TikTok',
    ],
  },
  {
    id: 'rutinas',
    icon: CalendarDays,
    title: 'Rutinas de publicación',
    summary: 'Calendario realista para que tu negocio se vea activo cada semana sin pasar horas improvisando.',
    bullets: [
      'Equilibrio práctico: 70% valor, 20% prueba real, 10% oferta directa',
      'Guiones breves y descripciones listas para copiar y publicar',
      'Enfoque constante en llevar visitas hacia tu WhatsApp o página',
    ],
  },
];

export const ContenidoPage: React.FC<ContenidoPageProps> = ({ onNavigate }) => {
  return (
    <main className="relative pb-24">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#C8A45C]/15 pt-12 sm:pt-18 pb-14 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,164,92,0.14),transparent_65%)]"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75]">
              <Clapperboard className="w-4 h-4 shrink-0" />
              Creación de Contenido · Catálogo Principal
            </p>
            <h1 className="font-display font-extrabold text-[28px] sm:text-5xl text-[#F5F0E8] leading-[1.1]">
              Videos, imágenes y rutinas que sí hacen que te{' '}
              <span className="font-serif-accent text-[#DFBD75]">escriban</span>
            </h1>
            <p className="text-base sm:text-lg text-[#C4BEB2] leading-relaxed max-w-2xl">
              De nada sirve tener una gran página si tus perfiles están vacíos o publicas sin dirección. Creamos tus piezas visuales, tus anuncios cortos y tu ritmo semanal para atraer clientes constantes.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={buildWhatsAppUrl('Hola, quiero cotizar el servicio de Creación de Contenido (videos, imágenes y rutinas) para mi negocio.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => void trackAttributionEvent('cta_click', 'contenido_whatsapp_hero', 'contenido')}
                className="btn-gold-shimmer min-h-[48px] px-6 py-3.5 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm inline-flex items-center justify-center gap-2"
              >
                Cotizar mi pack de contenido
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  onNavigate('sistema-captacion');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[48px] px-5 py-3.5 rounded-xl bg-[#1A1A1A] hover:bg-[#242424] border border-[#C8A45C]/40 text-[#F5F0E8] font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition"
              >
                Ver Página + Clientes por WhatsApp
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="surface-card-luxe rounded-[22px] p-3 border border-[#C8A45C]/35 overflow-hidden">
              <img
                src={YUHAM_V1_IMAGES.heroSistemaWa}
                alt="Creación de contenido visual para captar clientes por WhatsApp"
                width={1200}
                height={670}
                decoding="async"
                className="w-full h-auto rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3 PILARES */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18 border-b border-[#C8A45C]/15">
        <RevealBlock>
          <div className="max-w-2xl mb-9">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-2">
              Qué incluye nuestro servicio
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8]">
              Todo lo visual y editorial bajo un mismo criterio comercial
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5 items-stretch">
            {CONTENT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.id}
                  className="surface-card-luxe card-glow-hover border border-[#C8A45C]/30 rounded-[22px] p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/40 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#DFBD75]" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#F5F0E8]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#C4BEB2] leading-relaxed">{pillar.summary}</p>
                  </div>
                  <ul className="space-y-2 pt-3 border-t border-white/10 text-xs sm:text-sm text-[#E8E2D6]">
                    {pillar.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </RevealBlock>
      </section>

      {/* MUESTRAS DE VIDEO Y PLANES (ZOA) */}
      <AiContentZoaSection />

      {/* BLOQUE DE CONFIANZA */}
      <LandingTrustBlock onNavigate={onNavigate} />
    </main>
  );
};
