import React, { useState } from 'react';
import { ArrowRight, Check, Film, Play, ShieldCheck, Sparkles } from 'lucide-react';
import {
  buildWhatsAppUrl,
  DELIVERED_PROJECTS,
  EXPERIENCE_SECTORS_6,
  TEAM_MEMBERS,
  TEAM_ORIGIN_LINE,
  ZOA_PLANS,
  ZOA_VIDEOS,
} from '../../constants/brand';
import { trackAttributionEvent } from '../../services/firebase';
import type { AppRoute } from '../../types/yuham';
import { RevealBlock } from './SectionEnhancements';

export const TeamSection: React.FC = () => {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-[#C8A45C]/15">
      <RevealBlock>
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-2">
            Quiénes están detrás
          </p>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8] mb-3">
            Equipo directo, sin intermediarios
          </h2>
          <p className="text-sm sm:text-base text-[#C4BEB2] leading-relaxed">
            {TEAM_ORIGIN_LINE}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 items-stretch">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="surface-card-luxe card-glow-hover border border-[#C8A45C]/30 rounded-[22px] p-5 sm:p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden border border-[#C8A45C]/45 bg-[#121212] shrink-0">
                    <img
                      src={member.avatar}
                      alt={`${member.name} — ${member.role}`}
                      width={80}
                      height={80}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        if (e.currentTarget.src !== member.avatarFallback) {
                          e.currentTarget.src = member.avatarFallback;
                        }
                      }}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-extrabold text-xl text-[#F5F0E8]">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#DFBD75] leading-snug mt-0.5">
                      {member.role}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#C4BEB2] leading-relaxed">{member.bio}</p>

                <ul className="space-y-2 pt-2 border-t border-white/10">
                  {member.highlights.map((line) => (
                    <li
                      key={line}
                      className="text-xs sm:text-sm text-[#F5F0E8] flex items-start gap-2.5"
                    >
                      <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </RevealBlock>
    </section>
  );
};

export const ExperienceSectorsBlock: React.FC = () => {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 border-t border-[#C8A45C]/15">
      <RevealBlock>
        <div className="surface-card-luxe border border-[#C8A45C]/25 rounded-[22px] p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-2">
            Trayectoria transversal
          </p>
          <h2 className="font-display font-extrabold text-xl sm:text-3xl text-[#F5F0E8] mb-5">
            6+ sectores de experiencia real aplicada a tu negocio
          </h2>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
            {EXPERIENCE_SECTORS_6.map((sector, idx) => (
              <div
                key={sector}
                className="flex items-start gap-3 py-2 border-b border-white/8 text-sm text-[#E8E2D6]"
              >
                <span className="font-mono-num text-xs font-bold text-[#DFBD75] pt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <span>{sector}</span>
              </div>
            ))}
          </div>
        </div>
      </RevealBlock>
    </section>
  );
};

interface AiContentZoaSectionProps {
  hidePrices?: boolean;
}

export const AiContentZoaSection: React.FC<AiContentZoaSectionProps> = ({
  hidePrices = false,
}) => {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  return (
    <section
      id="contenido-ia"
      className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-[#C8A45C]/15"
    >
      <RevealBlock>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-2">
              <Film className="w-3.5 h-3.5" />
              Creación de contenido · Videos, imágenes y rutinas
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8] mb-2">
              Videos comerciales de alto impacto listos en 24–48h
            </h2>
            <p className="text-sm sm:text-base text-[#C4BEB2]">
              Toca cualquier pieza para reproducirla al instante (sin carga pesada ni reproducción automática).
            </p>
          </div>
          <a
            href={buildWhatsAppUrl('Hola, quiero cotizar un video de Contenido con IA (ZOA) para mi negocio.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => void trackAttributionEvent('cta_click', 'zoa_whatsapp_cta', 'contenido-ia')}
            className="btn-gold-shimmer self-start md:self-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shrink-0"
          >
            Pedir mi video
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 6 public R2 videos — play on tap only, preload="metadata", lazy */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {ZOA_VIDEOS.map((vid) => {
            const isPlaying = activeVideoId === vid.id;
            return (
              <article
                key={vid.id}
                className="surface-card-luxe card-glow-hover border border-[#C8A45C]/25 rounded-[20px] overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[9/12] sm:aspect-[4/5] bg-[#0B0B0B]">
                  {isPlaying ? (
                    <video
                      src={vid.url}
                      controls
                      autoPlay
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-contain bg-black"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveVideoId(vid.id);
                        void trackAttributionEvent('cta_click', `zoa_play_${vid.id}`, 'contenido-ia');
                      }}
                      className="group relative w-full h-full flex flex-col items-center justify-center p-5 text-center cursor-pointer bg-[radial-gradient(circle_at_center,rgba(200,164,92,0.18),rgba(11,11,11,0.96)_72%)]"
                      aria-label={`Reproducir ${vid.title}`}
                    >
                      <video
                        src={vid.url}
                        muted
                        playsInline
                        preload="none"
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:opacity-75 transition-opacity pointer-events-none"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25 pointer-events-none"
                      />
                      <span className="relative z-10 w-14 h-14 rounded-full bg-[#C8A45C] text-[#0D0D0D] flex items-center justify-center shadow-[0_0_28px_rgba(200,164,92,0.45)] group-hover:scale-105 transition-transform">
                        <Play className="w-6 h-6 ml-0.5" />
                      </span>
                      <span className="relative z-10 mt-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFBD75]">
                        Tocar para reproducir
                      </span>
                    </button>
                  )}
                </div>

                <div className="p-4 space-y-1">
                  <p className="font-mono-num text-[11px] font-bold uppercase text-[#DFBD75]">
                    {vid.category}
                  </p>
                  <h3 className="font-display font-bold text-base text-[#F5F0E8]">{vid.title}</h3>
                  <p className="text-xs text-[#C4BEB2]">{vid.accent}</p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Planes de Contenido con IA (entrega 24–48h) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {ZOA_PLANS.map((plan) => (
            <div
              key={plan.id}
              className="surface-card-luxe border border-[#C8A45C]/30 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-2"
            >
              <div>
                <p className="font-mono-num text-[11px] font-bold uppercase tracking-[0.14em] text-[#DFBD75]">
                  {plan.name}
                </p>
                {!hidePrices && (
                  <p className="font-mono-num font-extrabold text-xl sm:text-2xl text-[#F5F0E8] mt-1">
                    {plan.price}
                  </p>
                )}
                <p className="text-xs text-[#C4BEB2] mt-1.5 leading-snug">{plan.detail}</p>
              </div>
              <p className="text-[11px] font-semibold text-[#DFBD75] pt-2 border-t border-white/10">
                Entrega 24–48h
              </p>
            </div>
          ))}
        </div>
      </RevealBlock>
    </section>
  );
};

interface LandingTrustBlockProps {
  onNavigate?: (route: AppRoute) => void;
}

export const LandingTrustBlock: React.FC<LandingTrustBlockProps> = ({ onNavigate }) => {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 border-t border-[#C8A45C]/15">
      <RevealBlock>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-1.5">
              <ShieldCheck className="w-4 h-4" />
              Respaldo real · Sin testimonios inventados
            </p>
            <h2 className="font-display font-extrabold text-xl sm:text-3xl text-[#F5F0E8]">
              Casos de uso reales y equipo detrás de cada entrega
            </h2>
          </div>
          {onNavigate && (
            <button
              type="button"
              onClick={() => {
                onNavigate('demo');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs font-display font-bold text-[#DFBD75] hover:underline cursor-pointer shrink-0 inline-flex items-center gap-1"
            >
              Ver todos los casos de uso
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-5">
          {DELIVERED_PROJECTS.map((item) => (
            <article
              key={item.id}
              className="surface-card-luxe border border-[#C8A45C]/25 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-2.5"
            >
              <div>
                <p className="font-mono-num text-[11px] font-bold uppercase tracking-[0.12em] text-[#DFBD75] mb-1">
                  {item.sector}
                </p>
                <p className="font-display font-bold text-sm text-[#F5F0E8] mb-1.5 leading-snug">
                  {item.deliverable}
                </p>
                <p className="text-xs text-[#C4BEB2] leading-relaxed">{item.result}</p>
              </div>
              <p className="text-[11px] font-semibold text-[#B8B2A6] pt-2 border-t border-white/8">
                {item.tag}
              </p>
            </article>
          ))}
        </div>

        <div className="rounded-2xl bg-[#161411] border border-[#C8A45C]/35 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
          <p className="font-display font-bold text-[#F5F0E8]">
            Ingeniero con 12+ años + marketer con 6+ sectores
          </p>
          <p className="inline-flex items-center gap-1.5 font-mono-num font-bold text-[#DFBD75]">
            <Sparkles className="w-4 h-4 shrink-0" />
            +15 herramientas IA integradas
          </p>
        </div>
      </RevealBlock>
    </section>
  );
};
