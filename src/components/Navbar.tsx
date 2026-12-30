import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_NAME, YUHAM_V1_IMAGES } from '../constants/brand';
import { trackAttributionEvent } from '../services/firebase';
import type { AppRoute } from '../types/yuham';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const NAV_LINKS: { route: AppRoute; label: string }[] = [
  { route: 'hub', label: 'Inicio' },
  { route: 'sistema-captacion', label: 'Página + WA' },
  { route: 'contenido', label: 'Contenido' },
  { route: 'landing', label: 'Páginas' },
  { route: 'anuncios', label: 'Anuncios' },
  { route: 'sistemas', label: 'Sistemas' },
  { route: 'proyectos', label: 'Proyectos' },
  { route: 'demo', label: 'Casos de uso' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleGo = (route: AppRoute) => {
    setMobileOpen(false);
    void trackAttributionEvent('route_nav', `nav_${route}`, route);
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#C8A45C]/15 bg-[#0D0D0D]/95 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Zone 1: Compressed WebP brand logo */}
        <button
          type="button"
          onClick={() => handleGo('hub')}
          aria-label={BRAND_NAME}
          className="flex items-center text-left cursor-pointer shrink-0 transition-opacity hover:opacity-90"
        >
          <img
            src={YUHAM_V1_IMAGES.logoWebp}
            alt={BRAND_NAME}
            width={124}
            height={28}
            className="h-6 sm:h-7 w-auto object-contain"
            onError={(e) => {
              if (!e.currentTarget.src.endsWith('/assets/logos/logo-yuham-t.png')) {
                e.currentTarget.src = '/assets/logos/logo-yuham-t.png';
              }
            }}
          />
        </button>

        {/* Zone 2: Single-line navigation links */}
        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-4 xl:gap-5">
          {NAV_LINKS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleGo(item.route)}
                className={`text-xs xl:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'text-[#C8A45C] font-semibold'
                    : 'text-[#B8B2A6] hover:text-[#F5F0E8]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Direct primary sales CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleGo('diagnostico')}
            className={`px-3 sm:px-4 min-h-[38px] rounded-xl font-display font-bold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
              currentRoute === 'diagnostico'
                ? 'bg-[#F5F0E8] text-[#0D0D0D]'
                : 'bg-[#C8A45C] text-[#0D0D0D] hover:-translate-y-0.5 hover:brightness-105'
            }`}
          >
            Diagnóstico gratis
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="lg:hidden min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#F5F0E8] hover:bg-[#1F1F1F] transition cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Menú móvil"
          className="lg:hidden border-t border-[#C8A45C]/15 bg-[#121212] px-4 py-3 space-y-1"
        >
          {NAV_LINKS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleGo(item.route)}
                className={`block w-full text-left px-3.5 py-2.5 min-h-[44px] rounded-lg text-sm font-medium transition cursor-pointer ${
                  active
                    ? 'bg-[#1F1F1F] text-[#C8A45C] font-semibold'
                    : 'text-[#B8B2A6] hover:bg-[#1F1F1F] hover:text-[#F5F0E8]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
