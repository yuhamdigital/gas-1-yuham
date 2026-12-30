import React from 'react';
import { ArrowDown, ArrowRight, Check, ShieldCheck } from 'lucide-react';
import {
  buildWhatsAppUrl,
  DELIVERY_TIMEFRAME,
  OFFER_PRICING,
  PRIMARY_SERVICE_NAME,
} from '../constants/brand';
import { PORTFOLIO_DEMOS } from '../data/portfolioData';
import { trackAttributionEvent } from '../services/firebase';
import type { AppRoute } from '../types/yuham';
import {
  FaqSection,
  InteractiveCategorySelector,
  MotivationalQuoteBanner,
  RealCasesSection,
  RevealBlock,
} from './shared/SectionEnhancements';
import { SmartPopup } from './shared/SmartPopup';
import { LandingTrustBlock } from './shared/TrustAndTeamSections';

interface LandingSalesPageProps {
  onNavigate: (route: AppRoute) => void;
  onOpenDemoModal: (demoSlug: string) => void;
}

export const LandingSalesPage: React.FC<LandingSalesPageProps> = ({
  onNavigate,
  onOpenDemoModal,
}) => {
  const featuredDemos = PORTFOLIO_DEMOS.filter((d) => d.featuredInLanding);

  const deliverables = [
    'Diseño hecho para tu marca y pensado primero para celular',
    'Copy escrito para convencer a tu cliente real, sin palabras de relleno',
    'Botón directo a WhatsApp con mensaje precargado según el producto',
    'Estructura limpia y optimizada para aparecer en Google',
    '1 ronda completa de ajustes incluida antes de publicar',
  ];

  const painPoints = [
    'Llegan 10 o más visitas al día desde redes o Google que miran rápido y se van sin escribir nada.',
    'Todavía dependes 100% de responder lo mismo 20 veces por chat porque no tienes una página que explique y filtre antes.',
    'Invertiste en anuncios o tiempo creando contenido y todo cae en un perfil desordenado que no convierte.',
  ];

  return (
    <main className="relative pb-20">
      {/* 1. HERO — SIN PRECIO NI BOTONES DE COMPRA (puro hook + visual editorial) */}
      <section className="relative overflow-hidden border-b border-[#C8A45C]/15 py-14 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.12]"
          style={{ backgroundImage: "url('/assets/yuham-v1/bg/bg-hero-mesh.webp')" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,164,92,0.16),transparent_65%)]"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-4">
              Páginas de Alta Conversión
            </p>
            <h1 className="font-display font-extrabold text-[28px] sm:text-5xl leading-[1.1] text-[#F5F0E8] mb-5">
              Tener presencia sin página que{' '}
              <span className="font-serif-accent text-[#DFBD75]">venda</span> te cuesta clientes todos los días.
            </h1>
            <p className="text-base sm:text-lg text-[#C4BEB2] leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0">
              Ya sea que hoy no tengas página web o que tengas una que solo está de adorno: hay una diferencia enorme entre un sitio bonito y un vendedor trabajando por ti las 24 horas.
            </p>
            <a
              href="#la-senal"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#DFBD75] hover:opacity-80 transition"
            >
              <span>Mira por qué ocurre</span>
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-5">
            <div className="surface-card-luxe rounded-[22px] p-3 border border-[#C8A45C]/35 overflow-hidden">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#121212]">
                <img
                  src="/assets/yuham-v1/cases/cat-landing.webp"
                  alt="Landing page diseñada para conversión comercial"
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

      {/* 2. LA SEÑAL */}
      <section
        id="la-senal"
        className="scroll-mt-20 max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-b border-[#C8A45C]/15"
      >
        <RevealBlock>
          <div className="grid md:grid-cols-12 gap-8 md:gap-10 items-start">
            <div className="md:col-span-6 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF7D5C] mb-3">
                  La señal real
                </p>
                <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8] mb-4 leading-tight">
                  “Sí, tengo página o vendo por redes”… pero ¿cuántos clientes te trae en automático?
                </h2>
                <p className="text-[#C4BEB2] leading-relaxed mb-3">
                  Pregúntate con honestidad: ¿cuántos clientes nuevos te llegaron desde tu página o perfil el mes pasado? Si la respuesta es “no sé” o “casi ninguno”, ya sabes lo que está pasando.
                </p>
                <p className="text-[#C4BEB2] leading-relaxed">
                  Una página adorno espera a que alguien adivine qué hacer. Una página de ventas responde dudas, genera confianza inmediata y lleva al cliente directo a tu WhatsApp con el pedido listo.
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden border border-[#C8A45C]/25 bg-[#141414]">
                <img
                  src="/assets/yuham-v1/cases/ads-leak.webp"
                  alt="Auditoría de fugas comerciales en móvil"
                  width={640}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-44 object-cover"
                />
              </div>
            </div>

            <div className="md:col-span-6 space-y-3">
              {painPoints.map((pain, index) => (
                <div
                  key={index}
                  className="surface-card-luxe card-glow-hover border border-[#C8A45C]/25 rounded-[20px] p-5 flex items-start gap-4"
                >
                  <span className="font-mono-num text-sm font-bold text-[#FF7D5C] pt-0.5 shrink-0">
                    0{index + 1}
                  </span>
                  <p className="text-sm sm:text-base text-[#F5F0E8] leading-snug">{pain}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* 3. LA SOLUCIÓN */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-b border-[#C8A45C]/15">
        <RevealBlock>
          <div className="grid md:grid-cols-12 gap-8 md:gap-10 items-center">
            <div className="md:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-3">
                Arquitectura de Conversión
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8] mb-5">
                Una página de ventas que trabaja por ti
              </h2>
              <p className="text-[#C4BEB2] leading-relaxed mb-6">
                No te entregamos una plantilla fría ni texto genérico. Diseñamos la página exacta que resuelve las objeciones de tu cliente antes de escribirte, muestra prueba visual real y lo guía en un clic a cerrar contigo.
              </p>
              <ul className="space-y-3">
                {deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#F5F0E8]">
                    <Check className="w-5 h-5 text-[#DFBD75] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5">
              <div className="surface-card-luxe border border-[#C8A45C]/30 rounded-[20px] p-3 overflow-hidden">
                <img
                  src="/assets/yuham-v1/mockups/landing-antes-despues.webp"
                  alt="Comparativa entre una web tradicional estática y una landing de conversión"
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto rounded-2xl object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <p className="text-xs text-[#C4BEB2] px-2 pt-3 pb-1">
                  Cada bloque tiene un propósito claro: confianza inmediata, respuesta a objeciones y cierre por WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* 4. PRUEBA: DEMOS REALES (Solo botón "Previsualizar →", sin "Abrir completa") */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-b border-[#C8A45C]/15">
        <RevealBlock>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-2">
                Demos reales por sector
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8]">
                Así se ve una página que convierte
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                void trackAttributionEvent('route_nav', 'landing_ver_portafolio', 'demo');
                onNavigate('demo');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#DFBD75] hover:underline cursor-pointer shrink-0"
            >
              Ver casos de uso completos
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {featuredDemos.map((demo) => (
              <article
                key={demo.id}
                className="surface-card-luxe card-glow-hover h-full border border-[#C8A45C]/25 rounded-[20px] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs mb-3">
                    <span className="font-mono-num font-bold text-[#DFBD75] shrink-0">
                      EJEMPLO #{demo.number}
                    </span>
                    <span className="text-[#B8B2A6]">{demo.sector}</span>
                  </div>
                  <div className="aspect-[16/10] rounded-xl bg-[#161616] overflow-hidden mb-4 border border-white/10">
                    <img
                      src={demo.previewImage}
                      alt={demo.business}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#F5F0E8] mb-1">
                    {demo.business}
                  </h3>
                  <p className="text-xs text-[#DFBD75] mb-2">{demo.product}</p>
                  <p className="text-sm text-[#C4BEB2] mb-5">{demo.differentiator}</p>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => {
                      void trackAttributionEvent('cta_click', `landing_preview_${demo.slug}`, 'landing');
                      onOpenDemoModal(demo.slug);
                    }}
                    className="btn-gold-shimmer w-full min-h-[42px] px-4 py-2 rounded-xl bg-[#C8A45C] text-[#0D0D0D] text-xs font-display font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Previsualizar →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </RevealBlock>
      </section>

      {/* Selector interactivo de categorías */}
      <InteractiveCategorySelector
        onNavigate={onNavigate}
        onOpenDemoModal={onOpenDemoModal}
        defaultActiveId="landing"
      />

      {/* Casos reales anonimizados */}
      <RealCasesSection onNavigate={onNavigate} />

      {/* 5. PROCESO (con fondo visual sutil) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-b border-[#C8A45C]/15">
        <RevealBlock>
          <div className="relative overflow-hidden rounded-[22px] border border-[#C8A45C]/25 bg-[#121212] p-5 sm:p-8 mb-8">
            <img
              src="/assets/yuham-v1/cases/section-strategy.webp"
              alt="Mesa de estrategia y diseño editorial"
              width={960}
              height={400}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-15"
            />
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-2">
                Sin esperas eternas
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8]">
                Tu página publicada en {DELIVERY_TIMEFRAME.landingTotalDays} días
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="surface-card-luxe card-glow-hover border border-[#C8A45C]/25 rounded-[20px] p-6">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] mb-2">DÍA 1</p>
              <h3 className="font-display font-bold text-lg text-[#F5F0E8] mb-2">
                Me cuentas tu oferta
              </h3>
              <p className="text-sm text-[#C4BEB2]">
                Revisamos qué vendes, quién te compra y cuáles son las preguntas que más te repiten por chat.
              </p>
            </div>
            <div className="surface-card-luxe card-glow-hover border border-[#C8A45C]/25 rounded-[20px] p-6">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] mb-2">
                DÍAS 2 Y {DELIVERY_TIMEFRAME.landingFirstVersionDays}
              </p>
              <h3 className="font-display font-bold text-lg text-[#F5F0E8] mb-2">
                Construimos tu página
              </h3>
              <p className="text-sm text-[#C4BEB2]">
                Redactamos los textos persuasivos, armamos el diseño móvil a tu marca y ves la primera versión en {DELIVERY_TIMEFRAME.landingFirstVersionDays} días.
              </p>
            </div>
            <div className="surface-card-luxe card-glow-hover border border-[#C8A45C]/25 rounded-[20px] p-6">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] mb-2">
                DÍA {DELIVERY_TIMEFRAME.landingTotalDays}
              </p>
              <h3 className="font-display font-bold text-lg text-[#F5F0E8] mb-2">
                Revisas, ajustamos y publicamos
              </h3>
              <p className="text-sm text-[#C4BEB2]">
                Pulimos detalles contigo y dejamos conectado tu enlace listo para recibir mensajes calificados.
              </p>
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* Frase motivacional */}
      <MotivationalQuoteBanner pageKey="landing" />

      {/* 6. VALOR + PRECIO INVERTIDO + GARANTÍA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-12">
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
                Cuánto vale tenerla frente a seguir sin ella
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8] mb-6">
                Deja de perder clientes todos los meses por no tener una ruta clara
              </h2>

              <div className="grid sm:grid-cols-3 gap-4 mb-8 text-sm">
                <div className="bg-[#1F1F1F]/90 rounded-2xl p-4 border border-white/5">
                  <p className="text-[#DFBD75] font-display font-bold mb-1">Costo de no tenerla</p>
                  <p className="text-[#C4BEB2]">
                    De cada 300 visitas al mes, si solo 5% escribiera serían 15 conversaciones nuevas que hoy se pierden sin decir nada.
                  </p>
                </div>
                <div className="bg-[#1F1F1F]/90 rounded-2xl p-4 border border-white/5">
                  <p className="text-[#DFBD75] font-display font-bold mb-1">Agencia tradicional</p>
                  <p className="text-[#C4BEB2]">
                    Desde $650+ USD, semanas de espera y textos bonitos que no responden objeciones comerciales reales.
                  </p>
                </div>
                <div className="bg-[#1F1F1F]/90 rounded-2xl p-4 border border-white/5">
                  <p className="text-[#DFBD75] font-display font-bold mb-1">Tu tiempo contestando</p>
                  <p className="text-[#C4BEB2]">
                    Horas perdidas explicando precios y alcance por audio a gente que no filtraste antes.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-[#C8A45C]/25">
                <div>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-mono-num text-xl text-[#B8B2A6] line-through">
                      ${OFFER_PRICING.landingRegular}
                    </span>
                    <span className="font-display font-extrabold text-4xl sm:text-5xl text-[#C8A45C] font-mono-num">
                      ${OFFER_PRICING.landingLaunch}
                    </span>
                    <span className="text-sm text-[#C4BEB2]">
                      USD · Entrega en {DELIVERY_TIMEFRAME.landingTotalDays} días
                    </span>
                  </div>
                  <p className="text-xs text-[#FF7D5C] font-semibold mt-1">
                    Tarifa preferencial de lanzamiento (precio regular ${OFFER_PRICING.landingRegular} USD).
                  </p>
                  <div className="flex items-start gap-2 mt-4 text-sm text-[#F5F0E8]">
                    <ShieldCheck className="w-5 h-5 text-[#DFBD75] shrink-0 mt-0.5" />
                    <span>
                      Garantía directa: ves tu primera versión en {DELIVERY_TIMEFRAME.landingFirstVersionDays} días. Si la dirección no encaja con tu oferta, ajustamos o no pagas el saldo final.
                    </span>
                  </div>
                </div>

                <div className="shrink-0">
                  <a
                    href={buildWhatsAppUrl(
                      `Hola, quiero una página de ventas para mi negocio ($${OFFER_PRICING.landingLaunch} tarifa preferencial). ¿Cómo empezamos?`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => void trackAttributionEvent('cta_click', 'landing_quiero_mi_pagina', 'landing')}
                    className="btn-gold-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-base"
                  >
                    Quiero mi página
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <p className="text-xs text-[#C4BEB2] mt-8 pt-6 border-t border-white/10">
                <strong className="text-[#F5F0E8]">P.D.</strong> Cada día sin una página diseñada para convertir son visitas que llegan con interés y se van sin escribirte. Decide hoy si tu negocio merece convertir mejor este mes.
              </p>
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* Enlace opcional al Sistema Completo $397 */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-10">
        <div className="rounded-2xl bg-[#161411] border border-[#C8A45C]/35 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-1">
              ¿Necesitas además estrategia, visuales y anuncios?
            </p>
            <p className="text-sm text-[#F5F0E8] font-display font-bold">
              Conoce {PRIMARY_SERVICE_NAME} por ${OFFER_PRICING.sistema397Launch} USD (valor por separado ${OFFER_PRICING.sistema397Regular}).
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onNavigate('sistema-captacion');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="shrink-0 min-h-[42px] px-5 py-2.5 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2418] border border-[#C8A45C]/50 text-xs font-display font-bold text-[#DFBD75] cursor-pointer transition"
          >
            Ver {PRIMARY_SERVICE_NAME} →
          </button>
        </div>
      </section>

      {/* Bloque de confianza compartido */}
      <LandingTrustBlock onNavigate={onNavigate} />

      {/* Preguntas frecuentes */}
      <FaqSection pageKey="landing" />

      {/* Popup inteligente: checklist gratis por email para $199 (nunca al llegar en móvil) */}
      <SmartPopup variant="landing-199" onNavigate={onNavigate} />
    </main>
  );
};
