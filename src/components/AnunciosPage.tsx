import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Check,
  Flame,
  Layers,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { buildWhatsAppUrl, OFFER_PRICING } from '../constants/brand';
import { ADS_REAL_EXPERIENCE } from '../data/siteSectionsData';
import { trackAttributionEvent } from '../services/firebase';
import type { AppRoute } from '../types/yuham';
import {
  FaqSection,
  InteractiveCategorySelector,
  MotivationalQuoteBanner,
  RevealBlock,
} from './shared/SectionEnhancements';
import { LandingTrustBlock } from './shared/TrustAndTeamSections';

interface AnunciosPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const AnunciosPage: React.FC<AnunciosPageProps> = ({ onNavigate }) => {
  const leaks = [
    {
      num: '01',
      title: 'Apretar "Promocionar publicación" desde el celular',
      desc: 'El botón rápido optimiza para "me gusta" y curiosos baratos, no para compradores reales ni mensajes con intención de pago.',
    },
    {
      num: '02',
      title: 'Anunciar sin un gancho que detenga en <3 segundos',
      desc: 'Si tu video o imagen se ve como otro catálogo más, el usuario desliza de largo y tu costo por clic se dispara.',
    },
    {
      num: '03',
      title: 'Mandar tráfico pagado a un perfil desordenado',
      desc: 'Sin una página clara o una ruta directa con mensaje precargado, pagas por clics de gente que entra, duda y se va.',
    },
  ];

  const pillars = [
    {
      icon: <Target className="w-5 h-5 text-[#DFBD75]" />,
      title: 'Estructura profesional en Meta Ads & TikTok Ads',
      desc: 'Separamos campañas de descubrimiento, prueba de ángulos creativos y retargeting para que cada dólar tenga propósito.',
    },
    {
      icon: <Flame className="w-5 h-5 text-[#DFBD75]" />,
      title: 'Dirección creativa y guiones orientados a venta',
      desc: 'Te entregamos 3 ganchos y guiones probados al mes para video o pieza gráfica enfocados en resolver objeciones reales.',
    },
    {
      icon: <Layers className="w-5 h-5 text-[#DFBD75]" />,
      title: 'Medición de clics, leads y embudo conectado',
      desc: 'Configuramos eventos de conversión (WhatsApp / página / diagnóstico) para saber qué anuncio trae conversaciones reales.',
    },
    {
      icon: <BarChart3 className="w-5 h-5 text-[#DFBD75]" />,
      title: 'Optimización semanal sin humo ni reportes inflados',
      desc: 'Cortamos a las 48h lo que quema dinero, escalamos los ganadores y recibes un resumen claro en español simple cada semana.',
    },
  ];

  const deliverables = [
    'Auditoría inicial de oferta, cuenta publicitaria y embudo de llegada',
    'Configuración de campañas en Meta Ads (Instagram/Facebook) y/o TikTok Ads',
    'Redacción de copias publicitarias + 3 estructuras de guion creativo mensuales',
    'Instalación y prueba de seguimiento de conversiones (WhatsApp / Landing)',
    'Optimización semanal de presupuesto, segmentación y retargeting',
    'Reporte semanal claro: inversión, clics calificados, costo por mensaje y siguientes pasos',
  ];

  return (
    <main className="relative pb-24">
      {/* 1. HERO — CERO PRECIO ARRIBA */}
      <section className="relative overflow-hidden border-b border-[#C8A45C]/15 py-14 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.12]"
          style={{ backgroundImage: "url('/assets/yuham-v1/bg/bg-hero-mesh.webp')" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(232,93,58,0.16),transparent_65%)]"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-4">
              Gestión de Anuncios · Meta Ads & TikTok Ads
            </p>
            <h1 className="font-display font-extrabold text-[28px] sm:text-5xl leading-[1.08] text-[#F5F0E8] mb-5">
              Deja de regalarle presupuesto al botón de{' '}
              <span className="font-serif-accent text-[#DFBD75]">Promocionar</span>.
            </h1>
            <p className="text-base sm:text-lg text-[#C4BEB2] leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0">
              Hacer pauta no es subir un post y cruzar los dedos. Es combinar oferta clara, creativos que detienen el scroll, lectura diaria de métricas y una llegada pensada para cerrar clientes.
            </p>
            <a
              href="#por-que-falla"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#DFBD75] hover:opacity-80 transition"
            >
              <span>Mira por qué tus anuncios no despegan</span>
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-5">
            <div className="surface-card-luxe rounded-[22px] p-3 border border-[#C8A45C]/35 overflow-hidden">
              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#121212]">
                <img
                  src="/assets/yuham-v1/cases/ads-creative.webp"
                  alt="Producción de creativos y métricas de campañas"
                  width={640}
                  height={400}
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

      {/* 2. POR QUÉ SE PIERDE DINERO */}
      <section
        id="por-que-falla"
        className="scroll-mt-20 max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-b border-[#C8A45C]/15"
      >
        <RevealBlock>
          <div className="grid lg:grid-cols-12 gap-8 items-center mb-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF7D5C] mb-2">
                La realidad detrás del gasto publicitario
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8]">
                Si ya probaste anunciar y sentiste que quemaste plata, casi siempre fue por una de estas 3 razones
              </h2>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#C8A45C]/25 bg-[#121212]">
                <img
                  src="/assets/yuham-v1/cases/ads-leak.webp"
                  alt="Diagnóstico de presupuesto publicitario y dirección comercial"
                  width={640}
                  height={320}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-40 object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {leaks.map((item) => (
              <div
                key={item.num}
                className="surface-card-luxe card-glow-hover border border-[#C8A45C]/25 rounded-[20px] p-6"
              >
                <span className="font-mono-num text-xs font-bold text-[#FF7D5C] block mb-2">
                  {item.num}
                </span>
                <h3 className="font-display font-bold text-lg text-[#F5F0E8] mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#C4BEB2] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </RevealBlock>
      </section>

      {/* 3. QUÉ HACEMOS NOSOTROS + EXPERIENCIA REAL EN NICHOS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-b border-[#C8A45C]/15">
        <RevealBlock>
          <div className="grid lg:grid-cols-12 gap-8 items-center mb-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-2">
                Estrategia + Ejecución continua
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8] mb-4">
                Lo que convierte una campaña en conversaciones reales
              </h2>
              <p className="text-sm sm:text-base text-[#C4BEB2] leading-relaxed">
                Cada peso invertido necesita un puente directo entre el anuncio que llama la atención y el chat donde se cierra el pedido.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="surface-card-luxe rounded-2xl p-2.5 border border-[#C8A45C]/30 overflow-hidden">
                <img
                  src="/assets/yuham-v1/mockups/whatsapp-mockup.webp"
                  alt="Conversación calificada en WhatsApp proveniente de campaña"
                  width={640}
                  height={352}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-44 object-cover rounded-xl"
                />
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 mb-16">
            {pillars.map((p, idx) => (
              <div
                key={idx}
                className="surface-card-luxe card-glow-hover border border-[#C8A45C]/25 rounded-[20px] p-6 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-[#1F1F1F] border border-[#C8A45C]/30 flex items-center justify-center shrink-0">
                  {p.icon}
                </div>
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#F5F0E8] mb-1.5">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#C4BEB2] leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Experiencia real operando campañas por nicho (Req #6) */}
          <div className="pt-8 border-t border-[#C8A45C]/15">
            <div className="max-w-3xl mb-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-2">
                Experiencia comprobada en cancha real
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8] mb-2">
                Nichos donde ya hemos operado pauta, contenido y optimización real
              </h2>
              <p className="text-sm sm:text-base text-[#C4BEB2]">
                No hablamos desde la teoría: hemos manejado presupuestos, prueba creativa y embudos por mensaje en giros con dinámicas completamente distintas.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {ADS_REAL_EXPERIENCE.map((exp) => (
                <article
                  key={exp.id}
                  className="surface-card-luxe card-glow-hover border border-[#C8A45C]/30 rounded-[20px] p-5 sm:p-6 flex flex-col justify-between space-y-3"
                >
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#F5F0E8] mb-1">
                      {exp.niche}
                    </h3>
                    <p className="text-xs font-medium text-[#DFBD75] mb-3">{exp.scope}</p>
                    <p className="text-sm text-[#C4BEB2] leading-relaxed mb-3">{exp.execution}</p>
                  </div>
                  <p className="text-xs text-[#F5F0E8] pt-3 border-t border-white/10">
                    <strong className="text-[#DFBD75]">Enfoque clave:</strong> {exp.outcome}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* Frase motivacional */}
      <MotivationalQuoteBanner pageKey="anuncios" />

      {/* Selector de categorías interactivo */}
      <InteractiveCategorySelector onNavigate={onNavigate} defaultActiveId="servicios" />

      {/* 4. VALUE STACK + INVERSIÓN */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 pb-12">
        <RevealBlock>
          <div className="relative overflow-hidden bg-[#161616] border border-[#C8A45C]/45 rounded-[24px] p-6 sm:p-10 shadow-[0_0_50px_rgba(200,164,92,0.08)]">
            <img
              src="/assets/yuham-v1/bg/bg-pricing-gold.webp"
              alt=""
              aria-hidden="true"
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.08]"
            />
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-2">
                Gestión mensual de campañas · Sin contratos atados
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8] mb-6">
                Deja tus anuncios en manos especializadas y enfócate en atender y cerrar
              </h2>

              <ul className="space-y-3 mb-8">
                {deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#F5F0E8]">
                    <Check className="w-5 h-5 text-[#DFBD75] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-[#C8A45C]/25">
                <div>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-mono-num text-lg text-[#B8B2A6] line-through">
                      ${OFFER_PRICING.adsMonthlyRegular}
                    </span>
                    <span className="font-display font-extrabold text-4xl sm:text-5xl text-[#C8A45C] font-mono-num">
                      ${OFFER_PRICING.adsMonthlyLaunch}
                    </span>
                    <span className="text-sm text-[#C4BEB2]">USD / mes · Gestión completa</span>
                  </div>
                  <p className="text-xs text-[#C4BEB2] mt-1">
                    *El presupuesto publicitario se paga directo a tu cuenta de Meta o TikTok (tú conservas el 100% del control).
                  </p>
                  <div className="flex items-start gap-2 mt-4 text-sm text-[#F5F0E8]">
                    <ShieldCheck className="w-5 h-5 text-[#DFBD75] shrink-0 mt-0.5" />
                    <span>
                      Si todavía no tienes una página que convierta, puedes{' '}
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate('landing');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="text-[#DFBD75] font-semibold underline cursor-pointer"
                      >
                        revisar nuestro servicio de Páginas de Ventas
                      </button>{' '}
                      antes de escalar tráfico pagado.
                    </span>
                  </div>
                </div>

                <div className="shrink-0">
                  <a
                    href={buildWhatsAppUrl(
                      'Hola, quiero activar la gestión de anuncios en Meta/TikTok ($299/mes) para mi negocio. ¿Cómo evaluamos mi oferta?',
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => void trackAttributionEvent('cta_click', 'anuncios_whatsapp_cta', 'anuncios')}
                    className="btn-gold-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-base"
                  >
                    Activar mis anuncios
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* Bloque de confianza compartido */}
      <LandingTrustBlock onNavigate={onNavigate} />

      {/* Preguntas frecuentes */}
      <FaqSection pageKey="anuncios" />
    </main>
  );
};
