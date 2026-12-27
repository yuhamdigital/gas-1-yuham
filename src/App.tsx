import { useEffect, useState } from 'react';
import { AnunciosPage } from './components/AnunciosPage';
import { DemoPortfolioPage, DemoPreviewModal } from './components/DemoPortfolioPage';
import { DiagnosticoPage } from './components/DiagnosticoPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { HubPage } from './components/HubPage';
import { LandingSalesPage } from './components/LandingSalesPage';
import { LegalPage } from './components/LegalPage';
import { Navbar } from './components/Navbar';
import { PanelWorkspace } from './components/panel/PanelWorkspace';
import { PresentationPage } from './components/PresentationPage';
import { ReferidosPage } from './components/ReferidosPage';
import { CookieConsentBanner } from './components/shared/CookieConsentBanner';
import { Sistema397Page } from './components/Sistema397Page';
import { SistemasPage } from './components/SistemasPage';
import { PORTFOLIO_DEMOS } from './data/portfolioData';
import { trackAttributionEvent } from './services/firebase';
import type { AppRoute, DiagnosisPayload, PortfolioDemo } from './types/yuham';
import {
  emitPixelConversionEvent,
  getActiveAttribution,
  initAllTrackingPixels,
} from './utils/analyticsTracker';

const VALID_ROUTES: AppRoute[] = [
  'hub',
  'diagnostico',
  'landing',
  'sistema-captacion',
  'anuncios',
  'sistemas',
  'demo',
  'referidos',
  'panel',
  'privacidad',
  'terminos',
  'eliminacion-datos',
  'presentacion-diagnostico',
  'presentacion-pagina-199',
  'presentacion-sistema-397',
];

const STANDALONE_ROUTES: AppRoute[] = [
  'presentacion-diagnostico',
  'presentacion-pagina-199',
  'presentacion-sistema-397',
];

function getInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return 'hub';
  const params = new URLSearchParams(window.location.search);
  const qRoute = params.get('route') as AppRoute | null;
  if (qRoute && VALID_ROUTES.includes(qRoute)) return qRoute;

  const path = window.location.pathname.replace(/^\/+|\/+$/g, '') as AppRoute;
  if (VALID_ROUTES.includes(path)) return path;

  return 'hub';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(getInitialRoute);
  const [modalDemo, setModalDemo] = useState<PortfolioDemo | null>(null);
  const [panelDiagnosis, setPanelDiagnosis] = useState<DiagnosisPayload | null>(null);
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);

  useEffect(() => {
    initAllTrackingPixels();
    const attr = getActiveAttribution();
    const initialRoute = getInitialRoute();
    void trackAttributionEvent(
      attr.isQrVisit ? 'qr_visit' : 'page_view',
      attr.isQrVisit ? `qr_${attr.source}` : `landing_${initialRoute}`,
      initialRoute,
      { skipPageViewPixel: true },
    );

    const onPopState = () => {
      const nextRoute = getInitialRoute();
      setRoute(nextRoute);
      emitPixelConversionEvent('PageView', { contentName: nextRoute, route: nextRoute });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (nextRoute: AppRoute) => {
    setRoute(nextRoute);
    if (typeof window !== 'undefined') {
      const nextUrl = nextRoute === 'hub' ? '/' : `/${nextRoute}`;
      window.history.pushState({}, '', nextUrl);
    }
  };

  const handleOpenDemoModal = (demoSlug: string) => {
    const found = PORTFOLIO_DEMOS.find((d) => d.slug === demoSlug) || null;
    if (found) {
      emitPixelConversionEvent('ViewContent', {
        contentName: found.business,
        contentCategory: found.category,
        route: 'demo',
      });
    }
    setModalDemo(found);
  };

  const handleOpenPanelWithDiagnosis = (payload: DiagnosisPayload) => {
    setPanelDiagnosis(payload);
    handleNavigate('panel');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isStandalonePresentation = STANDALONE_ROUTES.includes(route);

  if (isStandalonePresentation) {
    const mode =
      route === 'presentacion-diagnostico'
        ? 'diagnostico'
        : route === 'presentacion-pagina-199'
          ? 'pagina-199'
          : 'sistema-397';
    return (
      <ErrorBoundary>
        <div className="relative min-h-screen bg-[#0D0D0D] text-[#F5F0E8] overflow-x-clip">
          <div
            aria-hidden="true"
            className="noise-layer pointer-events-none fixed inset-0 opacity-[0.045] z-0"
          />
          <PresentationPage
            mode={mode}
            onNavigate={handleNavigate}
            onOpenCookieSettings={() => setCookieSettingsOpen(true)}
          />
          <CookieConsentBanner
            onNavigate={handleNavigate}
            forceOpen={cookieSettingsOpen}
            onDismissForce={() => setCookieSettingsOpen(false)}
          />
        </div>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className="relative min-h-screen bg-[#0D0D0D] text-[#F5F0E8] flex flex-col overflow-x-clip">
        <div
          aria-hidden="true"
          className="aurora-layer pointer-events-none fixed inset-0 z-0"
        />
        <div
          aria-hidden="true"
          className="noise-layer pointer-events-none fixed inset-0 opacity-[0.05] z-0"
        />

        <div className="relative z-10 flex-1 flex flex-col">
          <Navbar currentRoute={route} onNavigate={handleNavigate} />

          <div className="flex-1">
            {route === 'hub' && (
              <HubPage onNavigate={handleNavigate} onOpenDemoModal={handleOpenDemoModal} />
            )}
            {route === 'diagnostico' && (
              <DiagnosticoPage
                onOpenPanelWithDiagnosis={handleOpenPanelWithDiagnosis}
                onNavigate={handleNavigate}
              />
            )}
            {route === 'landing' && (
              <LandingSalesPage
                onNavigate={handleNavigate}
                onOpenDemoModal={handleOpenDemoModal}
              />
            )}
            {route === 'sistema-captacion' && (
              <Sistema397Page onNavigate={handleNavigate} />
            )}
            {route === 'anuncios' && <AnunciosPage onNavigate={handleNavigate} />}
            {route === 'sistemas' && <SistemasPage />}
            {route === 'demo' && (
              <DemoPortfolioPage
                onNavigate={handleNavigate}
                onOpenDemoModal={handleOpenDemoModal}
              />
            )}
            {route === 'referidos' && <ReferidosPage onNavigate={handleNavigate} />}
            {route === 'panel' && <PanelWorkspace initialDiagnosis={panelDiagnosis} />}
            {route === 'privacidad' && (
              <LegalPage mode="privacidad" onNavigate={handleNavigate} />
            )}
            {route === 'terminos' && (
              <LegalPage mode="terminos" onNavigate={handleNavigate} />
            )}
            {route === 'eliminacion-datos' && (
              <LegalPage mode="eliminacion-datos" onNavigate={handleNavigate} />
            )}
          </div>

          <Footer
            onNavigate={handleNavigate}
            onOpenCookieSettings={() => setCookieSettingsOpen(true)}
          />
        </div>

        <DemoPreviewModal demo={modalDemo} onClose={() => setModalDemo(null)} />
        <CookieConsentBanner
          onNavigate={handleNavigate}
          forceOpen={cookieSettingsOpen}
          onDismissForce={() => setCookieSettingsOpen(false)}
        />
      </div>
    </ErrorBoundary>
  );
}
