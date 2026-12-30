import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, CreditCard, Sparkles, X } from 'lucide-react';
import {
  buildHotmartCheckoutUrl,
  buildWhatsAppUrl,
  HOTMART_397_URL,
  OFFER_PRICING,
} from '../../constants/brand';
import { trackAttributionEvent } from '../../services/firebase';
import type { AppRoute } from '../../types/yuham';
import { isPopupSuppressed, suppressPopupFor7Days } from '../../utils/cookieConsent';

export type SmartPopupVariant = 'sistema-397' | 'landing-199' | 'diagnostico-47';

interface SmartPopupProps {
  variant: SmartPopupVariant;
  videoEnded?: boolean;
  disabled?: boolean;
  onNavigate?: (route: AppRoute) => void;
  onJumpToForm?: () => void;
}

const CHECKLIST_199_TXT = `CHECKLIST: ¿QUÉ INCLUYE TU PÁGINA DE VENTAS POR $199 USD? (YUHAM.DIGITAL)
========================================================================

1. Diseño adaptado a tu marca y paleta oficial (primero móvil).
2. Textos escritos para responder objeciones reales y guiar al cierre.
3. Botón directo a WhatsApp con mensaje precargado según servicio/producto.
4. Sección clara de servicios/productos + preguntas frecuentes.
5. Estructura rápida (<3s de carga en móvil) lista para recibir anuncios.
6. 1 ronda completa de ajustes incluida antes de publicar.
7. Lista en días hábiles para empezar a captar mensajes calificados.

¿Arrancamos con tu página? Escríbenos por WhatsApp: https://wa.me/573002810671?text=Hola%2C%20descargu%C3%A9%20el%20checklist%20de%20la%20p%C3%A1gina%20de%20%24199%20y%20quiero%20informaci%C3%B3n.
`;

export const SmartPopup: React.FC<SmartPopupProps> = ({
  variant,
  videoEnded = false,
  disabled = false,
  onNavigate,
  onJumpToForm,
}) => {
  const [open, setOpen] = useState(false);
  const [checklistEmail, setChecklistEmail] = useState('');
  const [checklistSent, setChecklistSent] = useState(false);
  const [diagName, setDiagName] = useState('');
  const [diagBiz, setDiagBiz] = useState('');
  const [diagWa, setDiagWa] = useState('');
  const [diagSent, setDiagSent] = useState(false);
  const popupKey = `popup_${variant}`;

  const tryOpen = (triggerReason: string) => {
    if (disabled) return;
    if (isPopupSuppressed(popupKey)) return;
    setOpen((prev) => {
      if (prev) return prev;
      void trackAttributionEvent('cta_click', `popup_open_${variant}_${triggerReason}`, variant);
      return true;
    });
  };

  const handleClose = () => {
    suppressPopupFor7Days(popupKey);
    setOpen(false);
    void trackAttributionEvent('cta_click', `popup_close_${variant}`, variant);
  };

  // Trigger post-video inmediato cuando termina o llega al 85%
  useEffect(() => {
    if (variant === 'sistema-397' && videoEnded && !disabled) {
      tryOpen('post_video');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variant, videoEnded, disabled]);

  // Exit-intent (solo escritorio) + scroll trigger + fallback nunca al llegar en móvil
  useEffect(() => {
    if (disabled || typeof window === 'undefined') return;
    if (isPopupSuppressed(popupKey)) return;

    const isMobile = window.innerWidth < 768;
    let fallbackTimer: number | undefined;
    let maxScrollRatio = 0;

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const ratio = window.scrollY / scrollable;
      if (ratio > maxScrollRatio) maxScrollRatio = ratio;

      if (variant === 'diagnostico-47' && ratio >= 0.55) {
        tryOpen('scroll_55');
      }
      if (variant === 'landing-199' && !isMobile && ratio >= 0.58) {
        tryOpen('scroll_58');
      }
      if (variant === 'landing-199' && isMobile && ratio >= 0.72) {
        tryOpen('mobile_scroll_72');
      }
      if (variant === 'sistema-397' && isMobile && ratio >= 0.75) {
        tryOpen('mobile_scroll_75');
      }
    };

    const onMouseLeave = (e: MouseEvent) => {
      if (isMobile) return;
      if (e.clientY <= 12) {
        tryOpen('exit_intent');
      }
    };

    // Temporizador no intrusivo: nunca al cargar (diagnostico-47 tras 12s navegando)
    if (variant === 'diagnostico-47') {
      fallbackTimer = window.setTimeout(() => {
        tryOpen('browse_12s');
      }, 12000);
    } else if (!isMobile && variant === 'sistema-397') {
      fallbackTimer = window.setTimeout(() => {
        if (maxScrollRatio >= 0.2) {
          tryOpen('engaged_28s');
        }
      }, 28000);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variant, disabled, popupKey]);

  if (!open) return null;

  const hotmart397 = buildHotmartCheckoutUrl(HOTMART_397_URL, {
    utmSource: 'popup_vsl',
    utmCampaign: 'sistema397',
  });

  const triggerChecklistDownload = () => {
    const blob = new Blob([CHECKLIST_199_TXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'checklist-pagina-ventas-199-yuham.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleChecklistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checklistEmail.trim()) return;
    setChecklistSent(true);
    triggerChecklistDownload();
    void trackAttributionEvent('cta_click', 'popup_landing_checklist_199', 'landing');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resumen rápido de oferta"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-md rounded-[22px] bg-[#161616] border border-[#C8A45C]/60 p-5 sm:p-7 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.95)] animate-panel-enter">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Cerrar ventana"
          className="absolute top-3.5 right-3.5 p-2 rounded-lg bg-[#222222] text-[#C4BEB2] hover:text-[#F5F0E8] cursor-pointer transition"
        >
          <X className="w-4 h-4" />
        </button>

        {variant === 'sistema-397' && (
          <div className="space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFBD75] pr-8">
              Resumen en 3 líneas · ${OFFER_PRICING.sistema397Launch} USD
            </p>
            <h3 className="font-display font-extrabold text-xl text-[#F5F0E8] leading-snug pr-6">
              ¿Viendo el video? Te lo resumo en 3 líneas + únete por ${OFFER_PRICING.sistema397Launch}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#C4BEB2]">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
                <span>Estrategia + página de ventas + dominio y hosting 1 año.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
                <span>Pack visual (3 imágenes + 1 video) listo para publicar.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
                <span>Campaña de anuncios de 7 días llevando clientes a tu WhatsApp.</span>
              </li>
            </ul>

            <div className="space-y-2.5 pt-2">
              <a
                href={buildWhatsAppUrl('Quiero el Sistema de $397')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  suppressPopupFor7Days(popupKey);
                  setOpen(false);
                  void trackAttributionEvent('cta_click', 'sistema_397_whatsapp_popup', 'sistema-captacion');
                }}
                className="btn-gold-shimmer w-full min-h-[46px] px-4 py-3 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm inline-flex items-center justify-center gap-2"
              >
                Quiero mi sistema → WhatsApp
                <ArrowRight className="w-4 h-4" />
              </a>
              {hotmart397 && (
                <a
                  href={hotmart397}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    suppressPopupFor7Days(popupKey);
                    setOpen(false);
                    void trackAttributionEvent('cta_click', 'sistema_397_hotmart_popup', 'sistema-captacion');
                  }}
                  className="w-full min-h-[42px] px-4 py-2.5 rounded-xl bg-[#1F1F1F] border border-[#C8A45C]/40 text-[#F5F0E8] font-display font-bold text-xs inline-flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-3.5 h-3.5 text-[#DFBD75]" />
                  Pagar directo en Hotmart
                </a>
              )}
            </div>
          </div>
        )}

        {variant === 'landing-199' && (
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFBD75] pr-8">
              <Sparkles className="w-3.5 h-3.5" />
              Checklist gratis · Página ${OFFER_PRICING.landingLaunch}
            </div>
            {!checklistSent ? (
              <form onSubmit={handleChecklistSubmit} className="space-y-3.5">
                <h3 className="font-display font-extrabold text-xl text-[#F5F0E8] leading-snug pr-6">
                  ¿Qué incluye tu página por ${OFFER_PRICING.landingLaunch}? Descarga el checklist gratis
                </h3>
                <p className="text-xs text-[#B8B2A6]">
                  Deja tu correo y se descarga al instante la lista completa de entregables y verificación previa.
                </p>
                <input
                  type="email"
                  required
                  value={checklistEmail}
                  onChange={(e) => setChecklistEmail(e.target.value)}
                  placeholder="tu@correo.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/35 text-[#F5F0E8] placeholder:text-[#B8B2A6]/60 focus:border-[#C8A45C] focus:outline-none text-sm"
                />
                <button
                  type="submit"
                  className="btn-gold-shimmer w-full min-h-[46px] px-4 py-3 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  Descargar checklist gratis
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="space-y-3.5">
                <h3 className="font-display font-extrabold text-lg text-[#F5F0E8] leading-snug pr-6">
                  Listo, tu checklist ya se descargó
                </h3>
                <p className="text-xs text-[#C4BEB2] leading-relaxed">
                  Si prefieres revisar cómo quedaría aplicada a tu negocio, escríbenos o revisa nuestros casos de uso.
                </p>
                <div className="space-y-2 pt-1">
                  <a
                    href={buildWhatsAppUrl(
                      `Hola, descargué el checklist de la página de $${OFFER_PRICING.landingLaunch} y quiero evaluar mi proyecto.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      suppressPopupFor7Days(popupKey);
                      setOpen(false);
                      void trackAttributionEvent('cta_click', 'popup_landing_whatsapp_199', 'landing');
                    }}
                    className="btn-gold-shimmer w-full min-h-[46px] px-4 py-3 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm inline-flex items-center justify-center gap-2"
                  >
                    Hablar por WhatsApp (${OFFER_PRICING.landingLaunch})
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      suppressPopupFor7Days(popupKey);
                      setOpen(false);
                      onNavigate?.('demo');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full py-2 text-xs font-semibold text-[#C4BEB2] hover:text-[#F5F0E8] cursor-pointer"
                  >
                    Ver casos de uso primero
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {variant === 'diagnostico-47' && (
          <div className="space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFBD75] pr-8">
              Diagnóstico rápido · Sin spam
            </p>
            {!diagSent ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!diagName.trim() || !diagBiz.trim() || !diagWa.trim()) return;
                  setDiagSent(true);
                  void trackAttributionEvent('cta_click', 'popup_diagnostico_lead_form', 'diagnostico');
                }}
                className="space-y-3"
              >
                <h3 className="font-display font-extrabold text-xl text-[#F5F0E8] leading-snug pr-6">
                  ¿Te mostramos en 2 min qué mejorar primero en tu negocio?
                </h3>
                <p className="text-xs text-[#C4BEB2] leading-relaxed">
                  Déjanos solo 3 datos cortos para preparar tu diagnóstico personalizado con pasos claros.
                </p>
                <input
                  type="text"
                  required
                  value={diagName}
                  onChange={(e) => setDiagName(e.target.value)}
                  placeholder="Tu nombre"
                  aria-label="Tu nombre"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/35 text-[#F5F0E8] placeholder:text-[#B8B2A6]/60 focus:border-[#C8A45C] focus:outline-none text-sm"
                />
                <input
                  type="text"
                  required
                  value={diagBiz}
                  onChange={(e) => setDiagBiz(e.target.value)}
                  placeholder="Nombre o rubro de tu negocio"
                  aria-label="Nombre o rubro de tu negocio"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/35 text-[#F5F0E8] placeholder:text-[#B8B2A6]/60 focus:border-[#C8A45C] focus:outline-none text-sm"
                />
                <input
                  type="tel"
                  required
                  value={diagWa}
                  onChange={(e) => setDiagWa(e.target.value)}
                  placeholder="Tu WhatsApp (ej: +57 300 000 0000)"
                  aria-label="Tu WhatsApp"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/35 text-[#F5F0E8] placeholder:text-[#B8B2A6]/60 focus:border-[#C8A45C] focus:outline-none text-sm"
                />
                <button
                  type="submit"
                  className="btn-gold-shimmer w-full min-h-[46px] px-4 py-3 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  Recibir mi diagnóstico gratis
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="space-y-3">
                <h3 className="font-display font-extrabold text-lg text-[#F5F0E8] leading-snug pr-6">
                  Listo, {diagName.trim()}. Paso rápido completado
                </h3>
                <p className="text-xs text-[#C4BEB2] leading-relaxed">
                  Ya puedes responder las 8 preguntas para ver tus 3 hallazgos al instante, o enviarnos este resumen por WhatsApp.
                </p>
                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      suppressPopupFor7Days(popupKey);
                      setOpen(false);
                      onJumpToForm?.();
                    }}
                    className="btn-gold-shimmer w-full min-h-[46px] px-4 py-3 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Empezar cuestionario ahora
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hola, soy ${diagName.trim()} (${diagBiz.trim()}). Quiero mi Diagnóstico Digital rápido. Mi WhatsApp: ${diagWa.trim()}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      suppressPopupFor7Days(popupKey);
                      setOpen(false);
                    }}
                    className="w-full min-h-[42px] px-4 py-2.5 rounded-xl bg-[#1F1F1F] border border-[#C8A45C]/40 text-[#F5F0E8] font-display font-bold text-xs inline-flex items-center justify-center gap-2"
                  >
                    Enviar por WhatsApp directo
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
