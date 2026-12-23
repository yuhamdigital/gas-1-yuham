import React, { useState } from 'react';
import { Cookie, Settings2, X } from 'lucide-react';
import type { AppRoute } from '../../types/yuham';
import { applyCookieConsent } from '../../utils/analyticsTracker';
import {
  getStoredCookieConsent,
  type CookieConsentPreferences,
} from '../../utils/cookieConsent';

interface CookieConsentBannerProps {
  onNavigate: (route: AppRoute) => void;
  forceOpen?: boolean;
  onDismissForce?: () => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  onNavigate,
  forceOpen = false,
  onDismissForce,
}) => {
  const [stored, setStored] = useState<CookieConsentPreferences>(() => getStoredCookieConsent());
  const [showCustomize, setShowCustomize] = useState(false);
  const [analyticsDraft, setAnalyticsDraft] = useState(true);
  const [marketingDraft, setMarketingDraft] = useState(true);

  const visible = forceOpen || stored.status === 'pending';
  if (!visible) return null;

  const commit = (prefs: Omit<CookieConsentPreferences, 'necessary' | 'updatedAt'>) => {
    const next = applyCookieConsent(prefs);
    setStored(next);
    setShowCustomize(false);
    onDismissForce?.();
  };

  return (
    <aside
      role="region"
      aria-label="Preferencias de cookies y privacidad"
      className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-4 pointer-events-none"
    >
      <div className="pointer-events-auto max-w-4xl mx-auto rounded-2xl bg-[#141414]/98 border border-[#C8A45C]/45 p-4 sm:p-5 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.95)] backdrop-blur-md">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <Cookie className="w-5 h-5 text-[#DFBD75] shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm text-[#C4BEB2] leading-relaxed">
              <p className="font-display font-bold text-[#F5F0E8]">
                Tu privacidad y control de cookies (RGPD / España)
              </p>
              <p className="text-xs text-[#C4BEB2]">
                Usamos cookies técnicas necesarias y, solo si aceptas, medición estadística (GA4) y píxeles de anuncios (Meta y TikTok). Consulta nuestra{' '}
                <a
                  href="/privacidad"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('privacidad');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-[#DFBD75] underline hover:opacity-80"
                >
                  Política de Privacidad
                </a>
                .
              </p>
            </div>
          </div>

          {forceOpen && (
            <button
              type="button"
              onClick={() => onDismissForce?.()}
              aria-label="Cerrar preferencias de cookies"
              className="p-1.5 rounded-lg text-[#B8B2A6] hover:text-[#F5F0E8] cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {showCustomize && (
          <div className="mt-4 pt-3 border-t border-white/10 grid sm:grid-cols-3 gap-2.5 text-xs">
            <label className="flex items-start gap-2 rounded-xl bg-[#1D1D1D] p-3 border border-white/10">
              <input type="checkbox" checked disabled className="mt-0.5 accent-[#C8A45C]" />
              <span>
                <strong className="block text-[#F5F0E8]">Necesarias</strong>
                <span className="text-[#B8B2A6]">Siempre activas para el funcionamiento básico.</span>
              </span>
            </label>
            <label className="flex items-start gap-2 rounded-xl bg-[#1D1D1D] p-3 border border-white/10 cursor-pointer">
              <input
                type="checkbox"
                checked={analyticsDraft}
                onChange={(e) => setAnalyticsDraft(e.target.checked)}
                className="mt-0.5 accent-[#C8A45C]"
              />
              <span>
                <strong className="block text-[#F5F0E8]">Analítica (GA4)</strong>
                <span className="text-[#B8B2A6]">Métricas anónimas de visitas y uso del sitio.</span>
              </span>
            </label>
            <label className="flex items-start gap-2 rounded-xl bg-[#1D1D1D] p-3 border border-white/10 cursor-pointer">
              <input
                type="checkbox"
                checked={marketingDraft}
                onChange={(e) => setMarketingDraft(e.target.checked)}
                className="mt-0.5 accent-[#C8A45C]"
              />
              <span>
                <strong className="block text-[#F5F0E8]">Marketing (Meta / TikTok)</strong>
                <span className="text-[#B8B2A6]">Atribución y optimización de campañas.</span>
              </span>
            </label>
          </div>
        )}

        <div className="mt-3.5 flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setShowCustomize((prev) => !prev)}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-transparent border border-white/15 hover:border-white/30 text-xs font-semibold text-[#C4BEB2] hover:text-[#F5F0E8] inline-flex items-center gap-1.5 cursor-pointer transition"
          >
            <Settings2 className="w-3.5 h-3.5" />
            Configurar
          </button>

          <button
            type="button"
            onClick={() => commit({ status: 'rejected', analytics: false, marketing: false })}
            className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/15 text-xs font-display font-bold text-[#F5F0E8] cursor-pointer transition"
          >
            Rechazar no esenciales
          </button>

          {showCustomize ? (
            <button
              type="button"
              onClick={() =>
                commit({
                  status: 'custom',
                  analytics: analyticsDraft,
                  marketing: marketingDraft,
                })
              }
              className="min-h-[38px] px-4 py-1.5 rounded-xl bg-[#C8A45C] text-[#0D0D0D] text-xs font-display font-extrabold cursor-pointer transition"
            >
              Guardar preferencias
            </button>
          ) : (
            <button
              type="button"
              onClick={() => commit({ status: 'accepted', analytics: true, marketing: true })}
              className="btn-gold-shimmer min-h-[38px] px-4 py-1.5 rounded-xl bg-[#C8A45C] text-[#0D0D0D] text-xs font-display font-extrabold cursor-pointer"
            >
              Aceptar todas
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};
