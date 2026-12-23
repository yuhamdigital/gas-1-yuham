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

const LEAK_DIAGNOSTICS: Record<
  string,
  { label: string; leak: string; fix: string; waText: string }
> = {
  redes: {
    label: 'Instagram o TikTok',
    leak: 'Tu perfil atrae miradas pero sin una página propia la mitad se va sin entender precio ni alcance.',
    fix: 'Una landing directa filtra curiosos y lleva mensajes con intención real a tu WhatsApp.',
    waText: 'Hola, hice la mini-auditoría en yuham.digital. Mi tráfico llega por Instagram/TikTok y quiero mi página de alta conversión ($199).',
  },
  whatsapp: {
    label: 'Referidos y WhatsApp',
    leak: 'Explicar lo mismo por chat a cada persona te consume horas y enfría cierres fuera de horario.',
    fix: 'Con una página de ventas clara envías 1 solo enlace que responde dudas y confirma si califican.',
    waText: 'Hola, hice la mini-auditoría en yuham.digital. Vendo por referidos/WhatsApp y quiero ahorrar tiempo con una página que filtre ($199).',
  },
  anuncios: {
    label: 'Anuncios pagados',
    leak: 'Mandar anuncios a un chat frío o a una web lenta encarece cada mensaje que pagas.',
    fix: 'Una página rápida con píxel instalado reduce tu costo por conversación y mejora el cierre.',
    waText: 'Hola, hice la mini-auditoría en yuham.digital. Invierto en anuncios y quiero una landing optimizada ($199).',
  },
  poco: {
    label: 'Aún me llegan pocas visitas',
    leak: 'Antes de pagar pauta necesitas un punto de llegada claro para no desperdiciar tu primer presupuesto.',
    fix: 'Empieza con oferta + landing simple o revisa tu diagnóstico de 8 preguntas.',
    waText: 'Hola, hice la mini-auditoría en yuham.digital. Quiero ordenar mi presencia con una página de ventas ($199).',
  },
};

export const SmartPopup: React.FC<SmartPopupProps> = ({
  variant,
  videoEnded = false,
  disabled = false,
  onNavigate,
  onJumpToForm,
}) => {
  const [open, setOpen] = useState(false);
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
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

      if (variant === 'diagnostico-47' && ratio >= 0.6) {
        tryOpen('scroll_60');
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
      if (e.clientY <= 12 && (variant === 'sistema-397' || variant === 'landing-199')) {
        tryOpen('exit_intent');
      }
    };

    // Fallback no intrusivo en escritorio para $397 (28s y si ya bajó un poco)
    if (!isMobile && variant === 'sistema-397') {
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

  const activeLeak = selectedSource ? LEAK_DIAGNOSTICS[selectedSource] : null;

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
                href={buildWhatsAppUrl(
                  'Quiero el Sistema de $397',
                  undefined,
                  'utm_source=popup&utm_medium=whatsapp',
                )}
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
              Mini-Auditoría de Fuga (15 seg)
            </div>
            {!activeLeak ? (
              <>
                <h3 className="font-display font-extrabold text-xl text-[#F5F0E8] leading-snug pr-6">
                  Antes de irte: ¿de dónde te llegan más clientes hoy?
                </h3>
                <p className="text-xs text-[#B8B2A6]">
                  Toca una opción y te digo dónde se te están escapando cierres antes del chat.
                </p>
                <div className="grid grid-cols-1 gap-2 pt-1">
                  {Object.entries(LEAK_DIAGNOSTICS).map(([key, item]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setSelectedSource(key);
                        void trackAttributionEvent('cta_click', `popup_landing_leak_${key}`, 'landing');
                      }}
                      className="w-full text-left px-4 py-3 rounded-xl bg-[#1F1F1F] hover:bg-[#292319] border border-[#C8A45C]/25 hover:border-[#C8A45C]/70 text-sm font-display font-bold text-[#F5F0E8] flex items-center justify-between transition cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-4 h-4 text-[#DFBD75]" />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h3 className="font-display font-extrabold text-lg text-[#F5F0E8] leading-snug pr-6">
                  Tu fuga principal en {activeLeak.label}:
                </h3>
                <div className="rounded-xl bg-[#121212] border border-[#FF7D5C]/35 p-3.5 text-xs sm:text-sm text-[#F5F0E8] leading-relaxed">
                  {activeLeak.leak}
                </div>
                <p className="text-xs sm:text-sm text-[#C4BEB2] leading-relaxed">
                  <strong className="text-[#DFBD75]">Solución rápida:</strong> {activeLeak.fix}
                </p>
                <div className="space-y-2 pt-1">
                  <a
                    href={buildWhatsAppUrl(activeLeak.waText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      suppressPopupFor7Days(popupKey);
                      setOpen(false);
                      void trackAttributionEvent('cta_click', 'popup_landing_whatsapp_199', 'landing');
                    }}
                    className="btn-gold-shimmer w-full min-h-[46px] px-4 py-3 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm inline-flex items-center justify-center gap-2"
                  >
                    Quiero cerrar esta fuga (${OFFER_PRICING.landingLaunch})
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
                    className="w-full py-2.5 text-xs font-semibold text-[#C4BEB2] hover:text-[#F5F0E8] cursor-pointer"
                  >
                    Ver ejemplos reales primero
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {variant === 'diagnostico-47' && (
          <div className="space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFBD75] pr-8">
              Diagnóstico personalizado · 2 minutos
            </p>
            <h3 className="font-display font-extrabold text-xl text-[#F5F0E8] leading-snug pr-6">
              ${OFFER_PRICING.diagnosticoLaunch} hoy: qué te falta en lo digital, en 2 minutos
            </h3>
            <p className="text-xs sm:text-sm text-[#C4BEB2] leading-relaxed">
              Responde 8 preguntas concretas y recibe 3 hallazgos adaptados a tu negocio, herramientas simples para hacerlo tú o nuestra ruta lista para delegar.
            </p>
            <button
              type="button"
              onClick={() => {
                suppressPopupFor7Days(popupKey);
                setOpen(false);
                void trackAttributionEvent('cta_click', 'popup_diagnostico_ir_form', 'diagnostico');
                onJumpToForm?.();
              }}
              className="btn-gold-shimmer w-full min-h-[46px] px-4 py-3 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Ir al diagnóstico ahora
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
