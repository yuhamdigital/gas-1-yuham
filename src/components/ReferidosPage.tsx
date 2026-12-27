import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';
import { buildWhatsAppUrl, OFFER_PRICING, R2_MEDIA_URLS } from '../constants/brand';
import { trackAttributionEvent } from '../services/firebase';
import type { AppRoute } from '../types/yuham';

interface ReferidosPageProps {
  onNavigate: (route: AppRoute) => void;
}

const AFFILIATE_STEPS = [
  {
    number: '01',
    title: 'Crea tu cuenta gratis en Hotmart',
    detail: 'Entra a hotmart.com → Afiliados → regístrate con tu correo en pocos minutos, sin costo ni mensualidades.',
  },
  {
    number: '02',
    title: 'Busca los productos YUHAM y solicita promocionarlos',
    detail: 'Ubica nuestros productos dentro del mercado de afiliados de Hotmart y solicita afiliación (aprobación automática).',
  },
  {
    number: '03',
    title: 'Toma TU enlace de afiliado de cada producto',
    detail: 'Hotmart genera tu link único (HotLink) para cada producto para que cada compra quede atribuida a tu cuenta.',
  },
  {
    number: '04',
    title: 'Compártelo y genera comisión automática',
    detail: 'Cada persona que compre usando tu enlace te deja comisión (% según producto), liquidada directamente por Hotmart.',
  },
];

const COMMISSION_ROWS = [
  {
    product: 'Diagnóstico Digital Personalizado',
    price: `$${OFFER_PRICING.diagnosticoLaunch} USD`,
    commission: '20–30% (~$9.4–$14.1 / venta)',
  },
  {
    product: 'Página de Ventas de Alta Conversión',
    price: `$${OFFER_PRICING.landingLaunch} USD`,
    commission: '20–30% (~$39.8–$59.7 / venta)',
  },
  {
    product: 'Sistema Completo de Captación',
    price: `$${OFFER_PRICING.sistema397Launch} USD`,
    commission: '20–30% (~$79–$119 / venta)',
  },
];

const SHARE_ASSETS = [
  {
    id: 'pub_01',
    title: 'Páginas que cierran',
    file: R2_MEDIA_URLS.campaignPaginas,
    fallback: '/assets/campaigns/pub_01_paginas_que_cierran.png',
    downloadName: 'pub_01_paginas_que_cierran.png',
    format: '4:5 Feed / Historia',
    caption: 'Ideal para dueños de negocio que tienen web bonita pero sin mensajes reales.',
  },
  {
    id: 'pub_02',
    title: 'Sistemas que atienden 24/7',
    file: R2_MEDIA_URLS.campaignSistemas,
    fallback: '/assets/campaigns/pub_02_sistemas_que_atienden.png',
    downloadName: 'pub_02_sistemas_que_atienden.png',
    format: '4:5 Feed / Historia',
    caption: 'Gancho para negocios que pierden clientes escribiendo fuera de horario.',
  },
  {
    id: 'pub_03',
    title: 'Diagnóstico $47',
    file: R2_MEDIA_URLS.campaignDiagnostico,
    fallback: '/assets/campaigns/pub_03_diagnostico_47.png',
    downloadName: 'pub_03_diagnostico_47.png',
    format: '4:5 Feed / Historia',
    caption: 'Puerta de entrada de bajo riesgo para quien no sabe por dónde empezar.',
  },
];

const COPY_TEMPLATES = [
  {
    id: 'hook-pagina',
    tag: 'Post scroll-stopping · Páginas',
    title: 'La web más cara del mundo es la bonita que nadie entiende',
    body: `La web más cara del mundo es esa que te costó tiempo o dinero… y hoy no te trae un solo mensaje al mes.

Antes de pagar más anuncios, revisa 3 cosas en 10 segundos:
1. ¿En la primera pantalla se entiende qué vendes y para quién?
2. ¿Tienes 1 solo botón claro hacia WhatsApp?
3. ¿Resuelves la duda del precio y garantía antes de que pregunten?

Si fallan 2 de 3, tu problema no es el tráfico. Es la ruta.

Si quieres ver una estructura hecha para convertir (sin plantillas frías), revisa esto: [TU ENLACE DE AFILIADO]`,
  },
  {
    id: 'hook-noche',
    tag: 'Post de valor · Atención 24/7',
    title: 'Te escribieron a las 9:40 PM. A las 8:00 AM ya le compraron a otro',
    body: `Cuando alguien pregunta precio a las 9:40 PM no está "viendo redes": está decidiendo.

Si respondes "Hola, claro, dime qué necesitas" al día siguiente, ese cliente ya cotizó en dos lugares más.

Tres cambios simples para dejar de enfriar ventas:
• Publica tus horarios y enlace único en tu bio.
• Usa 5 respuestas rápidas en WhatsApp (/precio, /incluye, /pagos, /tiempo, /agenda).
• Filtra con una página antes del chat para que lleguen solo los decididos.

Si prefieres verlo armado de principio a fin, te dejo este recurso aquí: [TU ENLACE DE AFILIADO]`,
  },
  {
    id: 'hook-diagnostico',
    tag: 'Historia / Reel · Diagnóstico $47',
    title: 'Deja de gastar en lo que no te hace falta todavía',
    body: `Veo negocios pagando anuncios sin página…
O pagando un logo nuevo cuando nadie conoce su oferta…
O subiendo 5 reels diarios sin un solo link hacia WhatsApp.

No necesitas hacer 10 cosas mal. Necesitas saber qué va PRIMERO en tu negocio.

Con este diagnóstico personalizado te llevas 3 hallazgos concretos, qué puedes hacer tú con herramientas simples y qué conviene delegar primero: [TU ENLACE DE AFILIADO]`,
  },
  {
    id: 'crm-referidos',
    tag: 'Plantilla WhatsApp / CRM ("referidos")',
    title: 'Mensaje directo para recomendar sin sonar invasivo',
    body: `Hola [Nombre], pensé en ti por lo que comentabas de conseguir más clientes por digital sin perder tiempo en cosas sueltas.

Hay un equipo (YUHAM.DIGITAL) que arma páginas enfocadas en cerrar por WhatsApp y también tiene un diagnóstico rápido para saber exactamente qué te falta antes de gastar en anuncios.

Si te sirve darle un vistazo, te dejo mi enlace directo: [TU ENLACE DE AFILIADO]

Si quieres, luego te cuento qué parte te conviene revisar primero.`,
  },
];

export const ReferidosPage: React.FC<ReferidosPageProps> = ({ onNavigate }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      void trackAttributionEvent('cta_click', `referidos_copy_${id}`, 'referidos');
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <main className="relative pb-24">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#C8A45C]/15 pt-12 sm:pt-18 pb-14 sm:pb-18">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,164,92,0.16),transparent_65%)]"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#DFBD75] mb-3">
            Programa de Afiliados · Hotmart
          </p>
          <h1 className="font-display font-extrabold text-[28px] sm:text-5xl text-[#F5F0E8] leading-[1.1] mb-4">
            Gana con YUHAM.DIGITAL recomendando
          </h1>
          <p className="text-base sm:text-lg text-[#C4BEB2] max-w-2xl mx-auto mb-8">
            Si tienes comunidad, clientes o amigos emprendedores, comparte herramientas reales de captación y cobra comisión automática a través de Hotmart.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://hotmart.com/es/afiliados"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void trackAttributionEvent('cta_click', 'referidos_hotmart_registro', 'referidos')}
              className="btn-gold-shimmer min-h-[48px] px-6 py-3.5 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm inline-flex items-center gap-2"
            >
              Crear cuenta gratis en Hotmart
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="#materiales"
              className="min-h-[48px] px-5 py-3.5 rounded-xl bg-[#1A1A1A] hover:bg-[#242424] border border-[#C8A45C]/40 text-[#F5F0E8] font-display font-bold text-sm inline-flex items-center gap-2 transition"
            >
              Ver materiales para compartir
              <ArrowRight className="w-4 h-4 text-[#DFBD75]" />
            </a>
          </div>
        </div>
      </section>

      {/* 4 PASOS */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-18 border-b border-[#C8A45C]/15">
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-2">
            Cómo empezar hoy
          </p>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8]">
            En 4 pasos ya tienes tu enlace activo
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {AFFILIATE_STEPS.map((step) => (
            <div
              key={step.number}
              className="surface-card-luxe card-glow-hover border border-[#C8A45C]/25 rounded-[20px] p-5"
            >
              <p className="font-mono-num text-xs font-bold text-[#DFBD75] mb-2">
                PASO {step.number}
              </p>
              <h3 className="font-display font-bold text-base text-[#F5F0E8] mb-2">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#C4BEB2] leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TABLA DE COMISIONES (20–30% según producto) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-16 border-b border-[#C8A45C]/15">
        <div className="text-center mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-2">
            Esquema de comisiones
          </p>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8]">
            Comisión según producto
          </h2>
          <p className="text-sm text-[#C4BEB2] mt-2">
            Comisiones automáticas entre <strong className="text-[#DFBD75]">20% y 30% según producto</strong>, liquidadas directamente por Hotmart.
          </p>
        </div>

        <div className="surface-card-luxe border border-[#C8A45C]/30 rounded-[22px] overflow-hidden">
          <div className="grid grid-cols-12 gap-2 px-4 sm:px-5 py-3.5 bg-[#121212] border-b border-white/10 text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8B2A6]">
            <span className="col-span-5">Producto</span>
            <span className="col-span-2 text-right">Precio</span>
            <span className="col-span-5 text-right">Comisión (20–30%)</span>
          </div>
          {COMMISSION_ROWS.map((row) => (
            <div
              key={row.product}
              className="grid grid-cols-12 gap-2 px-4 sm:px-5 py-4 border-b last:border-b-0 border-white/10 items-center text-xs sm:text-sm"
            >
              <span className="col-span-5 font-display font-bold text-[#F5F0E8]">{row.product}</span>
              <span className="col-span-2 text-right font-mono-num text-[#C4BEB2]">{row.price}</span>
              <span className="col-span-5 text-right font-mono-num font-bold text-[#DFBD75]">
                {row.commission}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* MATERIALES PARA COMPARTIR: 3 IMÁGENES OFICIALES DE CAMPAÑA */}
      <section
        id="materiales"
        className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18 border-b border-[#C8A45C]/15"
      >
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-2">
            Materiales oficiales listos
          </p>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8]">
            3 imágenes listas para publicar
          </h2>
          <p className="text-sm text-[#C4BEB2] mt-2">
            Descárgalas y acompáñalas con las plantillas de valor de abajo colocando tu enlace de afiliado.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SHARE_ASSETS.map((asset) => (
            <article
              key={asset.id}
              className="surface-card-luxe card-glow-hover border border-[#C8A45C]/25 rounded-[22px] overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/5] bg-[#121212] overflow-hidden">
                <img
                  src={asset.file}
                  alt={asset.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    if (!e.currentTarget.src.endsWith(asset.fallback)) {
                      e.currentTarget.src = asset.fallback;
                    }
                  }}
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-[11px] font-mono-num font-bold text-[#DFBD75] uppercase mb-1">
                    {asset.format}
                  </p>
                  <h3 className="font-display font-bold text-base text-[#F5F0E8] mb-1">
                    {asset.title}
                  </h3>
                  <p className="text-xs text-[#C4BEB2]">{asset.caption}</p>
                </div>
                <a
                  href={asset.file}
                  download={asset.downloadName}
                  onClick={() => void trackAttributionEvent('cta_click', `referidos_dl_${asset.id}`, 'referidos')}
                  className="w-full min-h-[42px] px-4 py-2.5 rounded-xl bg-[#C8A45C] hover:brightness-105 text-[#0D0D0D] font-display font-extrabold text-xs inline-flex items-center justify-center gap-2 transition"
                >
                  <Download className="w-4 h-4" />
                  Descargar imagen
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PLANTILLAS DE COPY QUE DETIENEN EL SCROLL + PLANTILLA CRM "referidos" */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-18 border-b border-[#C8A45C]/15">
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFBD75] mb-2">
            Copy de valor · 1 clic para copiar
          </p>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F5F0E8]">
            Plantillas pensadas para frenar el scroll y aportar valor real
          </h2>
          <p className="text-sm text-[#C4BEB2] mt-2">
            Reemplaza <span className="font-mono-num text-[#DFBD75]">[TU ENLACE DE AFILIADO]</span> por tu link único de Hotmart antes de publicar.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {COPY_TEMPLATES.map((tpl) => {
            const copied = copiedId === tpl.id;
            return (
              <article
                key={tpl.id}
                className="surface-card-luxe border border-[#C8A45C]/25 rounded-[20px] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <p className="text-[11px] font-mono-num font-bold uppercase text-[#DFBD75]">
                    {tpl.tag}
                  </p>
                  <h3 className="font-display font-bold text-base text-[#F5F0E8]">
                    {tpl.title}
                  </h3>
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-[13px] text-[#C4BEB2] leading-relaxed bg-[#111111] border border-white/10 rounded-xl p-4">
                    {tpl.body}
                  </pre>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopy(tpl.id, tpl.body)}
                  className="min-h-[42px] px-4 py-2.5 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2418] border border-[#C8A45C]/45 text-[#F5F0E8] font-display font-bold text-xs inline-flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      Copiado al portapapeles
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#DFBD75]" />
                      Copiar plantilla
                    </>
                  )}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* REGLAS DEL PROGRAMA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-14">
        <div className="rounded-[22px] bg-[#161311] border border-[#FF7D5C]/35 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FF7D5C]">
            <ShieldAlert className="w-4 h-4" />
            Reglas claras del programa
          </div>
          <ul className="space-y-2.5 text-sm text-[#C4BEB2]">
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
              <span><strong className="text-[#F5F0E8]">Prohibido spam:</strong> no enviar enlaces masivos no solicitados en grupos ni mensajes privados sin contexto.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
              <span><strong className="text-[#F5F0E8]">Honestidad ante todo:</strong> no prometer resultados garantizados ni servicios que YUHAM.DIGITAL no ofrece oficialmente.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
              <span><strong className="text-[#F5F0E8]">Pagos automáticos por Hotmart:</strong> el seguimiento de ventas, ventana de garantía y liquidación de comisiones se gestiona directo en tu panel de Hotmart.</span>
            </li>
          </ul>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                onNavigate('sistema-captacion');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs font-display font-bold text-[#DFBD75] hover:underline cursor-pointer"
            >
              Ver oferta principal: Sistema Completo $397 →
            </button>
            <a
              href={buildWhatsAppUrl('Hola, quiero unirme al programa de referidos de YUHAM.DIGITAL y resolver una duda.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void trackAttributionEvent('cta_click', 'referidos_whatsapp_dudas', 'referidos')}
              className="text-xs font-display font-bold text-[#F5F0E8] hover:text-[#DFBD75] transition"
            >
              ¿Dudas? Escríbenos por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};
