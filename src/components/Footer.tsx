import React from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import {
  BRAND_NAME,
  buildMailtoUrl,
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  PRIMARY_SERVICE_NAME,
  YUHAM_V1_IMAGES,
} from '../constants/brand';
import { trackAttributionEvent } from '../services/firebase';
import type { AppRoute } from '../types/yuham';
import { SocialFollowStrip } from './shared/SectionEnhancements';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onOpenCookieSettings?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenCookieSettings }) => {
  const go = (route: AppRoute) => {
    void trackAttributionEvent('route_nav', `footer_${route}`, route);
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    e.preventDefault();
    go(route);
  };

  return (
    <footer className="border-t border-[#C8A45C]/15 bg-[#0D0D0D]/95 text-[#B8B2A6] mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-24 md:pb-10 space-y-6">
        <SocialFollowStrip compact />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-2">
          <div>
            <div className="mb-2.5">
              <img
                src={YUHAM_V1_IMAGES.logoWebp}
                alt={BRAND_NAME}
                width={120}
                height={24}
                loading="lazy"
                className="h-6 w-auto object-contain"
                onError={(e) => {
                  if (!e.currentTarget.src.endsWith('/assets/logos/logo-yuham-t.png')) {
                    e.currentTarget.src = '/assets/logos/logo-yuham-t.png';
                  }
                }}
              />
            </div>
            <p className="text-xs text-[#B8B2A6] max-w-sm leading-relaxed">
              Claridad estratégica, páginas que sí cierran clientes y sistemas hechos para crecer sin caos.
            </p>
          </div>

          <nav aria-label="Enlaces legales y de pie de página" className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs">
            <a
              href="/sistema-captacion"
              onClick={(e) => handleLinkClick(e, 'sistema-captacion')}
              className="text-[#DFBD75] font-semibold hover:underline whitespace-nowrap"
            >
              {PRIMARY_SERVICE_NAME}
            </a>
            <a
              href="/contenido"
              onClick={(e) => handleLinkClick(e, 'contenido')}
              className="hover:text-[#F5F0E8] transition whitespace-nowrap"
            >
              Creación de contenido
            </a>
            <a
              href="/proyectos"
              onClick={(e) => handleLinkClick(e, 'proyectos')}
              className="hover:text-[#F5F0E8] transition whitespace-nowrap"
            >
              Proyectos entregados
            </a>
            <a
              href="/referidos"
              onClick={(e) => handleLinkClick(e, 'referidos')}
              className="hover:text-[#F5F0E8] transition whitespace-nowrap"
            >
              Referidos
            </a>
            <a
              href="/demo"
              onClick={(e) => handleLinkClick(e, 'demo')}
              className="hover:text-[#F5F0E8] transition whitespace-nowrap"
            >
              Casos de uso
            </a>
            <a
              href="/anuncios"
              onClick={(e) => handleLinkClick(e, 'anuncios')}
              className="hover:text-[#F5F0E8] transition whitespace-nowrap"
            >
              Anuncios Meta/TikTok
            </a>
            <a
              href="/privacidad"
              onClick={(e) => handleLinkClick(e, 'privacidad')}
              className="hover:text-[#F5F0E8] transition whitespace-nowrap"
            >
              Privacidad
            </a>
            <a
              href="/terminos"
              onClick={(e) => handleLinkClick(e, 'terminos')}
              className="hover:text-[#F5F0E8] transition whitespace-nowrap"
            >
              Términos
            </a>
            <a
              href="/eliminacion-datos"
              onClick={(e) => handleLinkClick(e, 'eliminacion-datos')}
              className="hover:text-[#F5F0E8] transition whitespace-nowrap"
            >
              Eliminación de datos
            </a>
            {onOpenCookieSettings && (
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="hover:text-[#F5F0E8] transition whitespace-nowrap cursor-pointer"
              >
                Cookies
              </button>
            )}
            <a
              href={buildMailtoUrl('Consulta desde yuham.digital', 'Hola, quiero información sobre sus servicios.')}
              onClick={() => void trackAttributionEvent('cta_click', 'footer_email', 'footer')}
              className="inline-flex items-center gap-1 text-[#B8B2A6] hover:text-[#F5F0E8] transition whitespace-nowrap"
              title={CONTACT_EMAIL}
            >
              <Mail className="w-3.5 h-3.5" />
              Correo
            </a>
            <a
              href={buildWhatsAppUrl('Hola, vengo de yuham.digital y quiero hablar sobre mi negocio.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void trackAttributionEvent('cta_click', 'footer_whatsapp', 'footer')}
              className="inline-flex items-center gap-1 text-[#C8A45C] font-semibold hover:underline whitespace-nowrap"
            >
              WhatsApp directo
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};
