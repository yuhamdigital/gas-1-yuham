import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  CreditCard,
  MessageSquare,
  Pause,
  Play,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  buildHotmartCheckoutUrl,
  buildWhatsAppUrl,
  HOTMART_397_URL,
  OFFER_PRICING,
  PRIMARY_SERVICE_NAME,
  R2_MEDIA_URLS,
  SISTEMA_397_VALUE_STACK,
  WHATSAPP_DISPLAY,
  YUHAM_V1_IMAGES,
} from '../constants/brand';
import { trackAttributionEvent } from '../services/firebase';
import type { AppRoute } from '../types/yuham';
import { SmartPopup } from './shared/SmartPopup';
import { LandingTrustBlock } from './shared/TrustAndTeamSections';

interface Sistema397PageProps {
  onNavigate: (route: AppRoute) => void;
}

const STEPS_3 = [
  {
    number: '01',
    title: 'Escribes por WhatsApp',
    detail: 'Tocas el botón dorado, nos cuentas tu rubro y qué vendes. Te respondemos en directo con el alcance exacto para tu caso.',
  },
  {
    number: '02',
    title: 'Llamada corta de detalles',
    detail: 'Definimos tu oferta principal, los materiales base que tienes y la meta de tu primera campaña en menos de 20 minutos.',
  },
  {
    number: '03',
    title: 'Sistema listo en días',
    detail: 'Entregamos estrategia, página de ventas, dominio + hosting, pack visual y tu campaña de 7 días corriendo hacia tu WhatsApp.',
  },
];

const FAQS_397 = [
  {
    q: '¿Cuánto tarda en quedar listo todo el sistema?',
    a: 'Una vez confirmas tu cupo y completamos la llamada corta de detalles, recibes la primera versión de tu página y pack visual en pocos días hábiles. La campaña de 7 días se activa apenas apruebas las piezas.',
  },
  {
    q: '¿Qué necesito para empezar?',
    a: 'Solo tu producto o servicio principal, tu logo si ya tienes uno (si no, te ayudamos con una versión limpia), fotos o videos reales de lo que haces y tu número de WhatsApp Business.',
  },
  {
    q: '¿Cómo puedo pagar el sistema?',
    a: 'Aceptamos tarjeta de crédito o débito, PayPal, USDT, Airtm, Zinli y en Colombia transferencia por Bancolombia o Nequi. El pago directo en línea también se procesa por Hotmart cuando esté habilitado el enlace.',
  },
  {
    q: '¿Y si no me sirve el diagnóstico solo?',
    a: 'El diagnóstico te dice qué falta y en qué orden. Este sistema de $397 es para quien prefiere no hacerlo por su cuenta y quiere que nosotros dejemos toda la máquina armada y funcionando en días.',
  },
];

const VSL_VIDEO_PRIMARY = R2_MEDIA_URLS.vslSistema397;
const VSL_VIDEO_FALLBACK = R2_MEDIA_URLS.vslSistema397LocalFallback;
const VSL_POSTER_SRC = YUHAM_V1_IMAGES.heroSistemaWa;

export const Sistema397Page: React.FC<Sistema397PageProps> = ({ onNavigate }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [videoSrc, setVideoSrc] = useState<string>(VSL_VIDEO_PRIMARY);
  const [videoError, setVideoError] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [hotmartPendingNotice, setHotmartPendingNotice] = useState(false);

  // URL limpia sin etiquetas visibles [utm_source=...]; la atribución viaja en JS (trackAttributionEvent)
  const whatsappUrl = buildWhatsAppUrl('Quiero el Sistema de $397');

  const hotmartCheckoutUrl = buildHotmartCheckoutUrl(HOTMART_397_URL, {
    utmSource: 'hotmart',
    utmCampaign: 'sistema397',
  });

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    const playAttempt = el.play();
    if (playAttempt && typeof playAttempt.then === 'function') {
      playAttempt
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, []);

  const toggleSound = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !isMuted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      el.currentTime = el.ended ? 0 : el.currentTime;
      void el.play().then(() => setIsPlaying(true)).catch(() => undefined);
    }
    void trackAttributionEvent('cta_click', nextMuted ? 'sistema_397_vsl_mute' : 'sistema_397_vsl_unmute', 'sistema-captacion');
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play().then(() => setIsPlaying(true)).catch(() => undefined);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const handleHotmartClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    void trackAttributionEvent('cta_click', 'sistema_397_hotmart_checkout', 'sistema-captacion');
    if (!hotmartCheckoutUrl) {
      e.preventDefault();
      setHotmartPendingNotice(true);
    }
  };

  return (
    <main className="relative pb-24">
      {/* 1. HERO + VSL 16:9 */}
      <section className="relative overflow-hidden border-b border-[#C8A45C]/15 pt-10 sm:pt-16 pb-14 sm:pb-20">
        <img
          src={YUHAM_V1_IMAGES.heroSistemaWa}
          alt=""
          aria-hidden="true"
          width={1200}
          height={670}
          decoding="async"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.14]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,164,92,0.16),transparent_65%)]"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#DFBD75] mb-3">
            {PRIMARY_SERVICE_NAME} · Cupos limitados
          </p>
          <h1 className="font-display font-extrabold text-[28px] sm:text-5xl text-[#F5F0E8] leading-[1.1] mb-4">
            Tu negocio con un sistema que capta clientes por sí solo
          </h1>
          <p className="text-base sm:text-lg text-[#C4BEB2] max-w-2xl mx-auto mb-8">
            Estrategia, página de ventas, visuales y campaña inicial funcionando juntos para llevarte mensajes calificados a WhatsApp.
          </p>

          {/* Video VSL 16:9 con autoplay silencioso + botón de sonido */}
          <div className="relative mx-auto max-w-3xl rounded-[22px] overflow-hidden border border-[#C8A45C]/45 bg-[#111111] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
            <div className="relative aspect-video bg-[#0D0D0D]">
              {!videoError ? (
                <video
                  ref={videoRef}
                  src={videoSrc}
                  poster={VSL_POSTER_SRC}
                  muted={isMuted}
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => {
                    setIsPlaying(false);
                    setVideoEnded(true);
                  }}
                  onTimeUpdate={(e) => {
                    const v = e.currentTarget;
                    if (v.duration > 0 && v.currentTime / v.duration >= 0.85) {
                      setVideoEnded(true);
                    }
                  }}
                  onError={() => {
                    if (videoSrc === VSL_VIDEO_PRIMARY) {
                      setVideoSrc(VSL_VIDEO_FALLBACK);
                    } else {
                      setVideoError(true);
                    }
                  }}
                  onClick={togglePlay}
                  className="w-full h-full object-cover cursor-pointer"
                />
              ) : (
                <img
                  src={VSL_POSTER_SRC}
                  alt={PRIMARY_SERVICE_NAME}
                  width={1200}
                  height={670}
                  className="w-full h-full object-cover"
                />
              )}

              {/* Controles discretos: sonido prominente + play/pause */}
              {!videoError && (
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pausar video' : 'Reproducir video'}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl bg-black/75 hover:bg-black/90 border border-white/20 text-[#F5F0E8] text-xs font-display font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
                  >
                    {isPlaying ? <Pause className="w-4 h-4 text-[#DFBD75]" /> : <Play className="w-4 h-4 text-[#DFBD75]" />}
                    <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={toggleSound}
                    aria-label={isMuted ? 'Activar sonido del video' : 'Silenciar video'}
                    className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-display font-extrabold inline-flex items-center gap-2 cursor-pointer transition ${
                      isMuted
                        ? 'bg-[#C8A45C] text-[#0D0D0D] shadow-[0_0_24px_rgba(200,164,92,0.5)]'
                        : 'bg-black/75 border border-[#C8A45C]/60 text-[#DFBD75]'
                    }`}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    <span>{isMuted ? 'Activar sonido' : 'Sonido activo'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Botones debajo del video (diseño probado de VSL) */}
          <div className="mt-8 max-w-md mx-auto space-y-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void trackAttributionEvent('cta_click', 'sistema_397_whatsapp_hero', 'sistema-captacion')}
              className="btn-gold-shimmer w-full min-h-[54px] px-6 py-4 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-base inline-flex items-center justify-center gap-2"
            >
              <span>Quiero mi sistema → WhatsApp</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>

            <p className="text-xs text-[#B8B2A6] pt-1">o paga directo aquí</p>

            {hotmartCheckoutUrl ? (
              <a
                href={hotmartCheckoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleHotmartClick}
                className="w-full min-h-[46px] px-5 py-3 rounded-xl bg-[#1A1A1A] hover:bg-[#242424] border border-[#C8A45C]/45 text-[#F5F0E8] font-display font-bold text-sm inline-flex items-center justify-center gap-2 transition"
              >
                <CreditCard className="w-4 h-4 text-[#DFBD75]" />
                <span>Pagar en Hotmart — ${OFFER_PRICING.sistema397Launch} USD</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={handleHotmartClick}
                className="w-full min-h-[46px] px-5 py-3 rounded-xl bg-[#1A1A1A] hover:bg-[#242424] border border-[#C8A45C]/45 text-[#F5F0E8] font-display font-bold text-sm inline-flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <CreditCard className="w-4 h-4 text-[#DFBD75]" />
                <span>Pagar directo en Hotmart — ${OFFER_PRICING.sistema397Launch} USD</span>
              </button>
            )}

            {hotmartPendingNotice && !hotmartCheckoutUrl && (
              <div className="rounded-xl bg-[#1A1610] border border-[#C8A45C]/40 px-4 py-3 text-xs text-[#F5F0E8] text-left">
                El enlace de pago automático en Hotmart está pendiente de activación. Escríbenos ahora por WhatsApp y te enviamos las opciones de pago directo (tarjeta, PayPal, USDT, Airtm, Zinli o Bancolombia/Nequi).
              </div>
            )}

            <p className="text-[11px] text-[#B8B2A6]">
              Acceso directo al equipo · Respuesta el mismo día hábil
            </p>
          </div>
        </div>
      </section>

      {/* 2. CHECKLIST "QUÉ INCLUYE" CON VALORES APILADOS REALES */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-b border-[#C8A45C]/15">
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-2">
            Qué incluye tu sistema
          </p>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8]">
            Todo lo que necesitas para captar clientes, en una sola entrega
          </h2>
          <p className="text-sm sm:text-base text-[#C4BEB2] mt-3 max-w-xl mx-auto">
            Si contratas cada pieza por separado pagas casi tres veces más y pierdes semanas coordinando.
          </p>
        </div>

        <div className="surface-card-luxe border border-[#C8A45C]/35 rounded-[24px] p-5 sm:p-8">
          <ul className="divide-y divide-white/10">
            {SISTEMA_397_VALUE_STACK.map((item) => (
              <li
                key={item.label}
                className="py-4 flex items-start justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#DFBD75] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-bold text-sm sm:text-base text-[#F5F0E8]">
                      {item.label}
                    </p>
                    <p className="text-xs sm:text-sm text-[#B8B2A6]">{item.detail}</p>
                  </div>
                </div>
                <span className="font-mono-num text-sm sm:text-base font-bold text-[#C4BEB2] shrink-0">
                  ${item.value}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-6 border-t border-[#C8A45C]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#B8B2A6]">
                Total por separado
              </p>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="font-mono-num text-xl sm:text-2xl text-[#B8B2A6] line-through">
                  ${OFFER_PRICING.sistema397Regular} USD
                </span>
                <span className="font-mono-num font-extrabold text-4xl sm:text-5xl text-[#C8A45C]">
                  ${OFFER_PRICING.sistema397Launch}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#FF7D5C]">
                  HOY · USD
                </span>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void trackAttributionEvent('cta_click', 'sistema_397_whatsapp_stack', 'sistema-captacion')}
              className="btn-gold-shimmer min-h-[50px] px-6 py-3.5 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2 shrink-0"
            >
              Reservar mi sistema
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. CÓMO FUNCIONA (3 PASOS) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-b border-[#C8A45C]/15">
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-2">
            Proceso simple
          </p>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8]">
            Cómo funciona en 3 pasos
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {STEPS_3.map((step) => (
            <div
              key={step.number}
              className="surface-card-luxe card-glow-hover border border-[#C8A45C]/25 rounded-[20px] p-6"
            >
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] mb-2">
                PASO {step.number}
              </p>
              <h3 className="font-display font-bold text-lg text-[#F5F0E8] mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-[#C4BEB2] leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => void trackAttributionEvent('cta_click', 'sistema_397_whatsapp_steps', 'sistema-captacion')}
            className="btn-gold-shimmer inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm"
          >
            <MessageSquare className="w-4 h-4" />
            Empezar por WhatsApp (Paso 1)
          </a>
        </div>
      </section>

      {/* 4. PRUEBA SOCIAL HONESTA (sin testimonios inventados → 3 cupos restantes) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-16 border-b border-[#C8A45C]/15">
        <div className="rounded-[24px] bg-[#161411] border border-[#C8A45C]/45 p-6 sm:p-9 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FF7D5C]">
              <Clock className="w-4 h-4 shrink-0" />
              Capacidad mensual controlada
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8]">
              Trabajamos pocos negocios a la vez para entregar en días
            </h2>
            <p className="text-sm text-[#C4BEB2] max-w-xl">
              No inventamos testimonios ni nombres falsos: puedes revisar nuestros casos de uso reales antes de decidir.
            </p>
          </div>
          <div className="shrink-0 rounded-2xl bg-[#0D0D0D] border border-[#C8A45C]/70 px-7 py-5 text-center gold-static-highlight">
            <p className="font-mono-num font-extrabold text-5xl text-[#C8A45C] leading-none">
              3
            </p>
            <p className="text-xs font-display font-bold uppercase tracking-[0.14em] text-[#F5F0E8] mt-2">
              quedan 3 cupos
            </p>
          </div>
        </div>
      </section>

      {/* BLOQUE DE CONFIANZA COMPARTIDO */}
      <LandingTrustBlock onNavigate={onNavigate} />

      {/* 5. FAQ (4 preguntas exactas) */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="text-center mb-9">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-2">
            Dudas frecuentes
          </p>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8]">
            Antes de escribirnos
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS_397.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="surface-card-luxe border border-[#C8A45C]/25 rounded-2xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-display font-bold text-sm sm:text-base text-[#F5F0E8]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#DFBD75] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-[#C4BEB2] leading-relaxed border-t border-white/5 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. CTA FINAL + CONTACTO +57 */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="surface-card-luxe border border-[#C8A45C]/50 rounded-[24px] p-7 sm:p-10 text-center space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75]">
            <ShieldCheck className="w-4 h-4" />
            Atención directa con el equipo
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8]">
            Deja de perder clientes por no tener un sistema armado
          </h2>
          <p className="text-sm sm:text-base text-[#C4BEB2] max-w-xl mx-auto">
            Estrategia + página de ventas + dominio y hosting + pack visual + campaña de 7 días. Todo por{' '}
            <strong className="text-[#C8A45C] font-mono-num">${OFFER_PRICING.sistema397Launch} USD</strong> (valor por separado ${OFFER_PRICING.sistema397Regular} USD).
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void trackAttributionEvent('cta_click', 'sistema_397_whatsapp_final', 'sistema-captacion')}
              className="btn-gold-shimmer min-h-[52px] px-7 py-3.5 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2"
            >
              Quiero mi sistema → WhatsApp
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => {
                onNavigate('demo');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[52px] px-6 py-3.5 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/15 text-[#F5F0E8] font-display font-bold text-sm cursor-pointer transition"
            >
              Ver casos de uso reales
            </button>
          </div>

          <p className="text-xs text-[#B8B2A6] pt-3 border-t border-white/10">
            WhatsApp oficial directo: <strong className="text-[#F5F0E8] font-mono-num">{WHATSAPP_DISPLAY}</strong>
          </p>
        </div>
      </section>

      {/* POPUP inteligente: exit-intent desktop / post-video / fallback scroll (nunca al llegar en móvil) */}
      <SmartPopup
        variant="sistema-397"
        videoEnded={videoEnded}
        onNavigate={onNavigate}
      />
    </main>
  );
};
