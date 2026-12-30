import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Download,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import {
  BRAND_NAME,
  OFFER_PRICING,
  R2_MEDIA_URLS,
  SISTEMA_397_VALUE_STACK,
  WHATSAPP_DISPLAY,
  YUHAM_V1_IMAGES,
} from '../constants/brand';
import { trackAttributionEvent } from '../services/firebase';
import type { AppRoute } from '../types/yuham';
import {
  downloadPresentationPdf,
  generateQrDataUrl,
  getPresentationContent,
  type PresentationMode,
} from '../utils/presentationPdf';

interface PresentationPageProps {
  mode: PresentationMode;
  onNavigate: (route: AppRoute) => void;
  onOpenCookieSettings: () => void;
}

const DIAGNOSTICO_FINDINGS_ACCORDION = [
  {
    id: 'f1',
    label: 'Hallazgo 01 · Visibilidad y mensaje',
    title: 'Tu oferta en las 2 redes que realmente te traen clientes',
    what: 'Evaluamos si en 5 segundos cualquier persona entiende qué vendes, para quién es y cómo contactarte.',
    why: 'Si hoy nadie te encuentra o tu bio confunde, pagas el doble por cada visita y tus competidores se quedan con los mensajes.',
    how: 'Canvas de posicionamiento de 1 página + bio directa con enlace único en tus 2 redes clave. Lo haces tú con Canva o lo armamos nosotros.',
  },
  {
    id: 'f2',
    label: 'Hallazgo 02 · Página y conversión',
    title: 'El punto exacto donde caen tus visitas antes del chat',
    what: 'Revisamos si tienes un lugar claro que responda dudas frecuentes y filtre curiosos antes de llegar a WhatsApp.',
    why: 'Responder lo mismo 20 veces por chat desgasta tu tiempo y enfría a los clientes que querían comprar de inmediato.',
    how: 'Estructura de 5 bloques con botón precargado a WhatsApp (opción simple en Carrd o página lista en días por nuestro equipo).',
  },
  {
    id: 'f3',
    label: 'Hallazgo 03 · Anuncios y medición',
    title: 'Base lista para pautar sin quemar presupuesto',
    what: 'Validamos si cuentas con píxel activo y objetivo real de mensajes en Meta o TikTok antes de invertir dinero.',
    why: 'Usar el botón "Promocionar" o pautar sin página gasta tu presupuesto en curiosos que rara vez compran.',
    how: 'Prueba controlada de $3–5/día × 7 días optimizada por conversaciones reales — con guía paso a paso o gestión hecha por ti.',
  },
];

const PAGINA_199_CASES = [
  { sector: 'Barbería', detail: 'Lista de cortes, tarifas y reserva directa en 1 clic a WhatsApp.' },
  { sector: 'Estética', detail: 'Tratamientos claros, preguntas frecuentes y agenda filtrada.' },
  { sector: 'Tienda', detail: 'Producto estrella, beneficios reales y pedido inmediato por chat.' },
  { sector: 'Servicio local', detail: 'Cobertura por ciudad, garantías y solicitud de cotización rápida.' },
];

export const PresentationPage: React.FC<PresentationPageProps> = ({
  mode,
  onNavigate,
  onOpenCookieSettings,
}) => {
  const content = getPresentationContent(mode);
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    let active = true;
    void generateQrDataUrl(content.qrUrl)
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [content.qrUrl]);

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      void trackAttributionEvent('cta_click', `presentacion_pdf_${mode}`, `presentacion-${mode}`);
      await downloadPresentationPdf(mode);
    } finally {
      setDownloading(false);
    }
  };

  const visualBanner =
    mode === 'diagnostico'
      ? R2_MEDIA_URLS.campaignDiagnostico
      : mode === 'pagina-199'
        ? R2_MEDIA_URLS.campaignPaginas
        : R2_MEDIA_URLS.vslSistema397Poster;

  const visualFallback =
    mode === 'diagnostico'
      ? '/assets/yuham-v1/campaigns/pub_03.webp'
      : mode === 'pagina-199'
        ? '/assets/yuham-v1/campaigns/pub_01.webp'
        : YUHAM_V1_IMAGES.heroSistemaWa;

  return (
    <main className="relative min-h-screen bg-[#0D0D0D] text-[#F5F0E8] pb-16 overflow-x-clip">
      {/* Subtle architectural obsidian backdrop (static, zero flicker) */}
      <img
        src={YUHAM_V1_IMAGES.presentacionPortada}
        alt=""
        aria-hidden="true"
        width={720}
        height={1290}
        loading="eager"
        decoding="async"
        className="pointer-events-none fixed inset-0 w-full h-full object-cover opacity-[0.12]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,164,92,0.16),transparent_65%)]"
      />

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 space-y-10">
        {/* Minimal brand header (no menu / no navbar links) */}
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#C8A45C]/20">
          <img
            src={YUHAM_V1_IMAGES.logoWebp}
            alt={BRAND_NAME}
            width={112}
            height={28}
            className="h-6 w-auto object-contain"
          />
          <button
            type="button"
            onClick={() => void handleDownload()}
            disabled={downloading}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#1A1A1A] hover:bg-[#242424] border border-[#C8A45C]/45 text-[#DFBD75] font-display font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer transition disabled:opacity-60 shrink-0"
          >
            {downloading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
            <span>Descargar presentación</span>
          </button>
        </div>

        {/* 1. PORTADA */}
        <section className="space-y-5 animate-panel-enter">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75]">
            {content.eyebrow}
          </p>
          <h1 className="font-display font-extrabold text-[26px] sm:text-4xl leading-[1.14] text-[#F5F0E8]">
            {content.title}
          </h1>
          <p className="text-sm sm:text-base text-[#C4BEB2] leading-relaxed">
            {content.subtitle}
          </p>
          <div className="rounded-[20px] overflow-hidden border border-[#C8A45C]/35 bg-[#0A0A0A]">
            <img
              src={visualBanner}
              alt={content.title}
              className={`w-full mx-auto ${
                mode === 'sistema-397'
                  ? 'max-h-[300px] object-cover object-center'
                  : 'max-h-[420px] object-contain'
              }`}
              onError={(e) => {
                if (!e.currentTarget.src.endsWith(visualFallback)) {
                  e.currentTarget.src = visualFallback;
                }
              }}
            />
          </div>
        </section>

        {/* MODE: PRESENTACIÓN DIAGNÓSTICO */}
        {mode === 'diagnostico' && (
          <>
            <section className="surface-card-luxe border border-[#C8A45C]/25 rounded-[22px] p-5 sm:p-7 space-y-3">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] uppercase">
                2 · Qué es
              </p>
              <p className="text-sm sm:text-base text-[#F5F0E8] leading-relaxed">
                8 preguntas en 2 minutos → 3 hallazgos adaptados a TU negocio + Plan de Acción en PDF.
              </p>
            </section>

            <section className="space-y-3">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] uppercase">
                3 · Los 3 hallazgos explicados (toca para abrir)
              </p>
              {DIAGNOSTICO_FINDINGS_ACCORDION.map((item, idx) => {
                const open = openIdx === idx;
                return (
                  <div
                    key={item.id}
                    className="surface-card-luxe border border-[#C8A45C]/30 rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIdx(open ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div>
                        <p className="font-mono-num text-[11px] font-bold text-[#DFBD75]">
                          {item.label}
                        </p>
                        <h2 className="font-display font-bold text-sm sm:text-base text-[#F5F0E8]">
                          {item.title}
                        </h2>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#DFBD75] shrink-0 transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="px-5 pb-5 pt-3 border-t border-white/10 space-y-3 text-xs sm:text-sm">
                        <p className="text-[#E8E2D6]">
                          <strong className="text-[#DFBD75]">QUÉ es:</strong> {item.what}
                        </p>
                        <p className="text-[#E8E2D6]">
                          <strong className="text-[#FF7D5C]">POR QUÉ importa:</strong> {item.why}
                        </p>
                        <p className="text-[#E8E2D6]">
                          <strong className="text-[#DFBD75]">CÓMO se arregla:</strong> {item.how}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </section>

            <section className="surface-card-luxe border border-[#C8A45C]/25 rounded-[22px] p-5 sm:p-7 space-y-3">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] uppercase">
                4 · El Plan de Acción incluye
              </p>
              <ul className="space-y-2.5 text-sm text-[#F5F0E8]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
                  <span>Ruta ordenada paso a paso según tu punto real de partida.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
                  <span>Qué NO necesitas pagar todavía para proteger tu inversión.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
                  <span>Herramientas prácticas para arrancar HOY mismo.</span>
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] uppercase">
                5 · Cómo funciona (3 pasos)
              </p>
              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  { n: '01', t: 'Respondes en 2 min', d: 'Completas las 8 preguntas sobre tu negocio.' },
                  { n: '02', t: 'Confirmas tu orden', d: 'Realizas el pago único en Hotmart.' },
                  { n: '03', t: 'Plan + 30 días guiado', d: 'Recibes tu PDF y acceso a Base de Operaciones.' },
                ].map((s) => (
                  <div
                    key={s.n}
                    className="surface-card-luxe border border-[#C8A45C]/25 rounded-2xl p-4"
                  >
                    <p className="font-mono-num text-xs font-bold text-[#DFBD75]">{s.n}</p>
                    <p className="font-display font-bold text-sm text-[#F5F0E8] mt-1">{s.t}</p>
                    <p className="text-xs text-[#C4BEB2] mt-1">{s.d}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* MODE: PRESENTACIÓN PÁGINA $199 */}
        {mode === 'pagina-199' && (
          <>
            <section className="surface-card-luxe border border-[#FF7D5C]/35 rounded-[22px] p-5 sm:p-7 space-y-2">
              <p className="font-mono-num text-xs font-bold text-[#FF7D5C] uppercase">
                2 · El problema
              </p>
              <p className="font-display font-bold text-lg sm:text-xl text-[#F5F0E8] leading-snug">
                Tienes redes y WhatsApp, pero el cliente no encuentra DÓNDE caer. Tu competencia sí.
              </p>
            </section>

            <section className="surface-card-luxe border border-[#C8A45C]/25 rounded-[22px] p-5 sm:p-7 space-y-2">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] uppercase">
                3 · Qué es
              </p>
              <p className="text-sm sm:text-base text-[#F5F0E8] leading-relaxed">
                Una página enfocada en <strong>UN solo objetivo</strong>: que cada persona interesada entienda tu oferta y te escriba directo por WhatsApp.
              </p>
            </section>

            <section className="surface-card-luxe border border-[#C8A45C]/25 rounded-[22px] p-5 sm:p-7 space-y-3">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] uppercase">
                4 · Qué incluye
              </p>
              <ul className="space-y-2.5 text-sm text-[#F5F0E8]">
                {[
                  'Diseño con la identidad de tu marca',
                  'Textos claros que responden dudas y venden',
                  'Botón directo a WhatsApp con mensaje precargado',
                  'Optimizada primero para móvil y carga rápida',
                  'Lista ordenada de servicios y preguntas frecuentes',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] uppercase">
                5 · Casos de uso ilustrativos
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {PAGINA_199_CASES.map((c) => (
                  <div
                    key={c.sector}
                    className="surface-card-luxe border border-[#C8A45C]/25 rounded-2xl p-4"
                  >
                    <p className="font-mono-num text-[11px] text-[#DFBD75] font-bold uppercase">
                      {c.sector} · ilustrativo
                    </p>
                    <p className="text-xs sm:text-sm text-[#E8E2D6] mt-1">{c.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="surface-card-luxe border border-[#C8A45C]/25 rounded-[22px] p-5 sm:p-7 space-y-2">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] uppercase">
                6 · Cómo funciona
              </p>
              <p className="text-sm sm:text-base text-[#F5F0E8]">
                Nos pasas tu información básica, fotos y número de WhatsApp → en días queda publicada y lista para recibir clientes.
              </p>
            </section>
          </>
        )}

        {/* MODE: PRESENTACIÓN SISTEMA $397 */}
        {mode === 'sistema-397' && (
          <>
            <section className="surface-card-luxe border border-[#C8A45C]/25 rounded-[22px] p-5 sm:p-7 space-y-2">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] uppercase">
                2 · Recuento
              </p>
              <p className="font-display font-bold text-lg sm:text-xl text-[#F5F0E8]">
                No es falta de clientes — es falta de sistema.
              </p>
            </section>

            <section className="space-y-3">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] uppercase">
                3 · Las 5 piezas del sistema (toca cada una)
              </p>
              {SISTEMA_397_VALUE_STACK.map((piece, idx) => {
                const open = openIdx === idx;
                return (
                  <div
                    key={piece.label}
                    className="surface-card-luxe border border-[#C8A45C]/30 rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIdx(open ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span className="font-display font-bold text-sm sm:text-base text-[#F5F0E8]">
                        0{idx + 1}. {piece.label}
                      </span>
                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="font-mono-num text-xs font-bold text-[#C4BEB2]">
                          ${piece.value}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#DFBD75] transition-transform ${
                            open ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>
                    {open && (
                      <div className="px-5 pb-4 pt-2 border-t border-white/10 text-xs sm:text-sm text-[#C4BEB2]">
                        {piece.detail}
                      </div>
                    )}
                  </div>
                );
              })}
              <p className="text-right text-xs font-mono-num text-[#B8B2A6]">
                Valor por separado: <span className="line-through">${OFFER_PRICING.sistema397Regular} USD</span>
              </p>
            </section>

            <section className="surface-card-luxe border border-[#C8A45C]/25 rounded-[22px] p-5 sm:p-7 space-y-2">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] uppercase">
                4 · Cómo funciona
              </p>
              <p className="text-sm sm:text-base text-[#F5F0E8]">
                Me escribes → llamada corta → en días tienes el sistema listo captando clientes.
              </p>
            </section>

            <section className="surface-card-luxe border border-[#C8A45C]/25 rounded-[22px] p-5 sm:p-7 space-y-2">
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] uppercase">
                5 · Por qué todo junto
              </p>
              <p className="text-sm text-[#C4BEB2] leading-relaxed">
                Cada pieza alimenta la siguiente: la estrategia ordena el mensaje, la página convierte visitas, el pack visual detiene el scroll y la campaña de 7 días trae prospectos reales a tu WhatsApp.
              </p>
            </section>

            <section className="rounded-2xl bg-[#161411] border border-[#C8A45C]/55 p-5 flex items-center justify-between gap-4 gold-static-highlight">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FF7D5C]">
                  <Clock className="w-4 h-4" />
                  Disponibilidad actual
                </p>
                <p className="font-display font-extrabold text-lg text-[#F5F0E8] mt-1">
                  Quedan 3 cupos este ciclo
                </p>
              </div>
              <span className="font-mono-num font-extrabold text-4xl text-[#C8A45C]">3</span>
            </section>
          </>
        )}

        {/* FINAL SECTION: PRECIO (UNA SOLA VEZ) + QR + DESCARGA PDF + CTA WHATSAPP */}
        <section className="surface-card-luxe border border-[#C8A45C]/55 rounded-[24px] p-6 sm:p-8 space-y-6 text-center">
          <div className="space-y-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75]">
              <ShieldCheck className="w-4 h-4" />
              Inversión clara
            </p>
            <p className="font-display font-extrabold text-xl sm:text-2xl text-[#F5F0E8]">
              {mode === 'diagnostico'
                ? `$${OFFER_PRICING.diagnosticoLaunch} · sin tarjeta recurrente · resultado en horas`
                : mode === 'pagina-199'
                  ? `$${OFFER_PRICING.landingLaunch} una vez`
                  : `HOY $${OFFER_PRICING.sistema397Launch} USD`}
            </p>
          </div>

          {qrDataUrl && (
            <div className="flex flex-col items-center gap-2">
              <div className="p-2.5 rounded-2xl bg-[#F5F0E8] border border-[#C8A45C]/50">
                <img
                  src={qrDataUrl}
                  alt={content.qrLabel}
                  className="w-36 h-36 sm:w-40 sm:h-40 object-contain"
                />
              </div>
              <p className="text-xs text-[#C4BEB2]">{content.qrLabel}</p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={content.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void trackAttributionEvent('cta_click', `presentacion_cta_${mode}`, `presentacion-${mode}`)}
              className="btn-gold-shimmer min-h-[50px] px-6 py-3.5 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm inline-flex items-center justify-center gap-2"
            >
              <span>{content.ctaText}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>

            <button
              type="button"
              onClick={() => void handleDownload()}
              disabled={downloading}
              className="min-h-[50px] px-5 py-3.5 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-[#C8A45C]/45 text-[#F5F0E8] font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition disabled:opacity-60"
            >
              {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4 text-[#DFBD75]" />}
              <span>Descargar presentación</span>
            </button>
          </div>

          <p className="text-[11px] text-[#B8B2A6]">
            WhatsApp oficial: <span className="font-mono-num text-[#F5F0E8]">{WHATSAPP_DISPLAY}</span>
          </p>
        </section>

        {/* Minimal GDPR footer */}
        <footer className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] text-[#B8B2A6]">
          <span>{BRAND_NAME}</span>
          <a
            href="/privacidad"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('privacidad');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hover:text-[#F5F0E8] transition"
          >
            Privacidad
          </a>
          <button
            type="button"
            onClick={onOpenCookieSettings}
            className="hover:text-[#F5F0E8] transition cursor-pointer"
          >
            Cookies
          </button>
        </footer>
      </div>
    </main>
  );
};
