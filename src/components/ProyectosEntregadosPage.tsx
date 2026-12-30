import React from 'react';
import { ArrowRight, Briefcase, CheckCircle2, Layers } from 'lucide-react';
import { buildWhatsAppUrl, DELIVERED_PROJECTS, YUHAM_V1_IMAGES } from '../constants/brand';
import { CUSTOM_SYSTEM_SHOWCASES } from '../data/portfolioData';
import { trackAttributionEvent } from '../services/firebase';
import type { AppRoute } from '../types/yuham';
import { RevealBlock } from './shared/SectionEnhancements';
import { ExperienceSectorsBlock, TeamSection } from './shared/TrustAndTeamSections';

interface ProyectosEntregadosPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const ProyectosEntregadosPage: React.FC<ProyectosEntregadosPageProps> = ({
  onNavigate,
}) => {
  return (
    <main className="relative pb-24">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#C8A45C]/15 pt-12 sm:pt-18 pb-14 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,164,92,0.14),transparent_65%)]"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75]">
              <Briefcase className="w-4 h-4 shrink-0" />
              Catálogo Oficial · Proyectos Entregados
            </p>
            <h1 className="font-display font-extrabold text-[28px] sm:text-5xl text-[#F5F0E8] leading-[1.1]">
              Trabajo real{' '}
              <span className="font-serif-accent text-[#DFBD75]">entregado</span> a negocios reales
            </h1>
            <p className="text-base sm:text-lg text-[#C4BEB2] leading-relaxed max-w-2xl">
              Respetamos la confidencialidad de cada cliente: mostramos el rubro, la solución construida y la mejora operativa lograda, sin inventar nombres ni testimonios.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onNavigate('demo');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-gold-shimmer min-h-[46px] px-6 py-3 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                Pedir demo de mi propia página
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={buildWhatsAppUrl('Hola, vi los Proyectos Entregados en yuham.digital y quiero evaluar uno similar para mi negocio.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => void trackAttributionEvent('cta_click', 'proyectos_whatsapp_hero', 'proyectos')}
                className="min-h-[46px] px-5 py-3 rounded-xl bg-[#1A1A1A] hover:bg-[#242424] border border-[#C8A45C]/40 text-[#F5F0E8] font-display font-bold text-sm inline-flex items-center gap-2 transition"
              >
                Consultar por WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="surface-card-luxe rounded-[22px] p-3 border border-[#C8A45C]/35 overflow-hidden">
              <img
                src={YUHAM_V1_IMAGES.casosDeUsoBanner}
                alt="Diferentes tipos de negocio conectados a soluciones digitales"
                width={1200}
                height={670}
                decoding="async"
                className="w-full h-auto rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ENTREGABLES REALES */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18 border-b border-[#C8A45C]/15">
        <RevealBlock>
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-1">
              01 · Entregados en operación
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8]">
              Proyectos por rubro, entrega y resultado
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {DELIVERED_PROJECTS.map((proj) => (
              <article
                key={proj.id}
                className="surface-card-luxe card-glow-hover border border-[#C8A45C]/40 rounded-[22px] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#121212] overflow-hidden border-b border-white/10">
                    <img
                      src={proj.image}
                      alt={`${proj.sector} — ${proj.deliverable}`}
                      width={720}
                      height={450}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 sm:p-6 space-y-2.5">
                    <p className="font-mono-num text-[11px] font-bold uppercase tracking-[0.14em] text-[#DFBD75]">
                      {proj.sector}
                    </p>
                    <h3 className="font-display font-bold text-lg text-[#F5F0E8] leading-snug">
                      {proj.deliverable}
                    </h3>
                    <p className="text-sm text-[#C4BEB2] leading-relaxed">{proj.result}</p>
                  </div>
                </div>
                <div className="px-5 sm:px-6 py-3.5 border-t border-white/10 flex items-center gap-2 text-xs font-semibold text-[#DFBD75]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{proj.tag}</span>
                </div>
              </article>
            ))}
          </div>
        </RevealBlock>
      </section>

      {/* SISTEMAS FUNCIONALES EN VIDEO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18 border-b border-[#C8A45C]/15">
        <RevealBlock>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-2">
            <Layers className="w-4 h-4 shrink-0" />
            02 · Versiones funcionales con datos de ejemplo
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8] mb-8">
            Sistemas reales operando (datos anonimizados)
          </h2>

          <div className="grid lg:grid-cols-3 gap-6 items-stretch">
            {CUSTOM_SYSTEM_SHOWCASES.map((sys) => (
              <article
                key={sys.id}
                className="surface-card-luxe border border-[#C8A45C]/30 rounded-[22px] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono-num">
                    <span className="text-[#DFBD75] font-bold">{sys.tag}</span>
                    <span className="text-[#B8B2A6]">{sys.metricsLabel}</span>
                  </div>
                  <div className="aspect-video rounded-xl overflow-hidden bg-black border border-white/10">
                    <video
                      src={sys.videoUrl}
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-contain bg-black"
                    />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#F5F0E8]">
                    {sys.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#C4BEB2] leading-relaxed">{sys.summary}</p>
                </div>
                <ul className="space-y-1 text-xs text-[#E8E2D6] pt-3 border-t border-white/10">
                  {sys.modules.map((m) => (
                    <li key={m}>• {m}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </RevealBlock>
      </section>

      <TeamSection />
      <ExperienceSectorsBlock />
    </main>
  );
};
