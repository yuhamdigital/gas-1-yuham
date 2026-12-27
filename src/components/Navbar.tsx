import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_NAME, PANEL_NAME } from '../constants/brand';
import { trackAttributionEvent } from '../services/firebase';
import type { AppRoute } from '../types/yuham';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const NAV_LINKS: { route: AppRoute; label: string }[] = [
  { route: 'hub', label: 'Inicio' },
  { route: 'sistema-captacion', label: 'Sistema $397' },
  { route: 'diagnostico', label: 'Diagnóstico' },
  { route: 'landing', label: 'Páginas' },
  { route: 'anuncios', label: 'Anuncios' },
  { route: 'sistemas', label: 'Sistemas' },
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
    <header className="sticky top-0 z-40 border-b border-[#C8A45C]/15 bg-[#0D0D0D]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Single crisp transparent brand logo (no duplicate text) */}
        <button
          type="button"
          onClick={() => handleGo('hub')}
          aria-label={BRAND_NAME}
          className="flex items-center text-left group cursor-pointer shrink-0 transition-opacity hover:opacity-90"
        >
          <img
            src="/assets/logos/logo-yuham-t.png"
            alt={BRAND_NAME}
            className="h-6 sm:h-7 w-auto object-contain"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </button>

        {/* Zone 2: Single-line navigation links */}
        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-5 lg:gap-6">
          {NAV_LINKS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleGo(item.route)}
                className={`text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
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

        {/* Zone 3: Primary CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleGo('panel')}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-display font-bold text-[11px] sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
              currentRoute === 'panel'
                ? 'bg-[#F5F0E8] text-[#0D0D0D]'
                : 'bg-[#C8A45C] text-[#0D0D0D] hover:-translate-y-0.5 hover:brightness-105'
            }`}
          >
            {PANEL_NAME}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden p-1.5 rounded-lg text-[#F5F0E8] hover:bg-[#1F1F1F] transition cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#C8A45C]/15 bg-[#121212] px-4 py-4 space-y-1.5">
          {NAV_LINKS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleGo(item.route)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                  active
                    ? 'bg-[#1F1F1F] text-[#C8A45C] font-semibold'
                    : 'text-[#B8B2A6] hover:bg-[#1F1F1F] hover:text-[#F5F0E8]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
