import type { AnalyticsEventType, AttributionEventPayload } from '../types/yuham';
import {
  getStoredCookieConsent,
  hasAnalyticsConsent,
  hasMarketingConsent,
  saveCookieConsent,
  type CookieConsentPreferences,
} from './cookieConsent';

const LOCAL_ANALYTICS_KEY = 'yuham_analytics_events_v1';
const ATTRIBUTION_SESSION_KEY = 'yuham_current_attribution_v1';
const MAX_LOCAL_EVENTS = 250;

export interface ParsedAttribution {
  source: string;
  medium: string;
  campaign: string;
  isQrVisit: boolean;
}

export function sanitizeTag(value: string | null | undefined, fallback: string): string {
  const cleaned = (value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_\-.]/g, '')
    .slice(0, 60);
  return cleaned || fallback;
}

export function parseAttributionFromSearch(search: string): ParsedAttribution {
  const params = new URLSearchParams(search || '');
  const srcParam = params.get('src') || params.get('utm_source') || params.get('ref');
  const medParam = params.get('utm_medium') || params.get('medium');
  const campParam = params.get('utm_campaign') || params.get('campaign');

  const source = sanitizeTag(srcParam, 'directo');
  const isQrVisit =
    source === 'flyer' ||
    source === 'qr' ||
    sanitizeTag(medParam, '') === 'qr' ||
    sanitizeTag(medParam, '') === 'print';

  const medium = sanitizeTag(medParam, isQrVisit ? 'qr' : 'organico');
  const campaign = sanitizeTag(campParam, isQrVisit ? 'flyer_qr' : 'general');

  return {
    source,
    medium,
    campaign,
    isQrVisit,
  };
}

export function getActiveAttribution(): ParsedAttribution {
  if (typeof window === 'undefined') {
    return { source: 'directo', medium: 'organico', campaign: 'general', isQrVisit: false };
  }

  const fromUrl = parseAttributionFromSearch(window.location.search);
  if (fromUrl.source !== 'directo' || fromUrl.isQrVisit) {
    try {
      sessionStorage.setItem(ATTRIBUTION_SESSION_KEY, JSON.stringify(fromUrl));
    } catch {
      // ignore storage failure
    }
    return fromUrl;
  }

  try {
    const saved = sessionStorage.getItem(ATTRIBUTION_SESSION_KEY);
    if (saved) {
      return JSON.parse(saved) as ParsedAttribution;
    }
  } catch {
    // ignore storage failure
  }

  return fromUrl;
}

export function readLocalAttributionEvents(): AttributionEventPayload[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LOCAL_ANALYTICS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AttributionEventPayload[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalAttributionEvent(evt: AttributionEventPayload): AttributionEventPayload[] {
  if (typeof window === 'undefined') return [];
  const next = [evt, ...readLocalAttributionEvents()].slice(0, MAX_LOCAL_EVENTS);
  try {
    localStorage.setItem(LOCAL_ANALYTICS_KEY, JSON.stringify(next));
  } catch {
    // ignore quota error
  }
  return next;
}

export interface AttributionSummary {
  totalEvents: number;
  qrScans: number;
  ctaClicks: number;
  bySource: { source: string; count: number }[];
  byTarget: { target: string; count: number }[];
  byRoute: { route: string; count: number }[];
}

export function summarizeAttributionEvents(
  events: AttributionEventPayload[],
): AttributionSummary {
  const sourceCounts = new Map<string, number>();
  const targetCounts = new Map<string, number>();
  const routeCounts = new Map<string, number>();
  let qrScans = 0;
  let ctaClicks = 0;

  for (const ev of events) {
    const src = sanitizeTag(ev.source, 'directo');
    sourceCounts.set(src, (sourceCounts.get(src) || 0) + 1);

    if (
      ev.eventType === 'qr_visit' ||
      src === 'flyer' ||
      src === 'qr' ||
      ev.medium === 'qr' ||
      ev.medium === 'print'
    ) {
      if (ev.eventType === 'qr_visit' || ev.eventType === 'page_view') {
        qrScans += 1;
      }
    }

    if (ev.eventType === 'cta_click') {
      ctaClicks += 1;
      const tgt = (ev.target || 'desconocido').slice(0, 60);
      targetCounts.set(tgt, (targetCounts.get(tgt) || 0) + 1);
    }

    const rt = (ev.route || 'hub').slice(0, 40);
    routeCounts.set(rt, (routeCounts.get(rt) || 0) + 1);
  }

  const sortDesc = <T extends { count: number }>(arr: T[]) =>
    arr.sort((a, b) => b.count - a.count);

  return {
    totalEvents: events.length,
    qrScans,
    ctaClicks,
    bySource: sortDesc(Array.from(sourceCounts.entries()).map(([source, count]) => ({ source, count }))),
    byTarget: sortDesc(Array.from(targetCounts.entries()).map(([target, count]) => ({ target, count }))),
    byRoute: sortDesc(Array.from(routeCounts.entries()).map(([route, count]) => ({ route, count }))),
  };
}

export function buildFlyerTrackingUrl(baseOrigin: string = 'https://yuham.digital'): string {
  const cleanOrigin = baseOrigin.replace(/\/+$/, '');
  return `${cleanOrigin}/?src=flyer&utm_medium=qr&utm_campaign=impreso`;
}

export function buildAttributionEventRecord(
  eventType: AnalyticsEventType,
  target: string,
  route: string,
): AttributionEventPayload {
  const attr = getActiveAttribution();
  return {
    id: `evt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    eventType,
    source: attr.source,
    medium: attr.medium,
    campaign: attr.campaign,
    target: target.slice(0, 80),
    route: route.slice(0, 40),
    timestamp: new Date().toISOString(),
  };
}

export const DEFAULT_GA4_MEASUREMENT_ID = 'G-MC7MFX593M';
export const DEFAULT_META_PIXEL_ID = '1421140346859967';

export function isValidGa4MeasurementId(id: string | undefined | null): boolean {
  if (!id || typeof id !== 'string') return false;
  const trimmed = id.trim();
  return /^G-[A-Z0-9]{6,14}$/i.test(trimmed);
}

export function isValidMetaPixelId(id: string | undefined | null): boolean {
  if (!id || typeof id !== 'string') return false;
  return /^\d{10,20}$/.test(id.trim());
}

export function isValidTikTokPixelId(id: string | undefined | null): boolean {
  if (!id || typeof id !== 'string') return false;
  const trimmed = id.trim();
  if (/^\[.*\]$/.test(trimmed)) return false;
  return /^[A-Z0-9]{8,32}$/i.test(trimmed);
}

export type ConversionPixelEvent = 'PageView' | 'ViewContent' | 'Lead' | 'InitiateCheckout';

export interface PixelEventDetail {
  contentName?: string;
  contentCategory?: string;
  route?: string;
  value?: number;
  currency?: string;
  isFormSubmit?: boolean;
}

interface FbqFunction {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  push?: (...args: unknown[]) => void;
  loaded?: boolean;
  version?: string;
}

interface TtqQueue {
  methods?: string[];
  _i?: Record<string, unknown[]>;
  _t?: Record<string, number>;
  _o?: Record<string, unknown>;
  page?: (...args: unknown[]) => void;
  track?: (event: string, params?: Record<string, unknown>) => void;
  load?: (pixelId: string, opts?: Record<string, unknown>) => void;
  setAndDefer?: (target: Record<string, unknown>, method: string) => void;
  push?: (args: unknown[]) => void;
  [key: string]: unknown;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: FbqFunction;
    _fbq?: FbqFunction;
    ttq?: TtqQueue;
    TiktokAnalyticsObject?: string;
  }
}

function readViteEnv(key: string): string | undefined {
  try {
    const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
    return env?.[key];
  } catch {
    return undefined;
  }
}

export function getConfiguredGa4Id(): string {
  const raw = readViteEnv('VITE_GA4_MEASUREMENT_ID');
  return isValidGa4MeasurementId(raw) ? raw!.trim() : DEFAULT_GA4_MEASUREMENT_ID;
}

export function getConfiguredMetaPixelId(): string {
  const raw = readViteEnv('VITE_META_PIXEL_ID');
  return isValidMetaPixelId(raw) ? raw!.trim() : DEFAULT_META_PIXEL_ID;
}

export function getConfiguredTikTokPixelId(): string | null {
  const raw = readViteEnv('VITE_TIKTOK_PIXEL_ID');
  return isValidTikTokPixelId(raw) ? raw!.trim() : null;
}

export function initGa4IfConfigured(explicitId?: string): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  const id = explicitId && isValidGa4MeasurementId(explicitId) ? explicitId.trim() : getConfiguredGa4Id();
  if (!id) return false;
  if (document.querySelector(`script[data-yuham-ga4="${id}"]`)) return true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', id, { send_page_view: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  script.setAttribute('data-yuham-ga4', id);
  document.head.appendChild(script);
  return true;
}

export function initMetaPixelIfConfigured(explicitId?: string): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  const id =
    explicitId && isValidMetaPixelId(explicitId) ? explicitId.trim() : getConfiguredMetaPixelId();
  if (!id) return false;
  if (document.querySelector(`script[data-yuham-meta-pixel="${id}"]`)) return true;

  if (!window.fbq) {
    const fbqStub: FbqFunction = function (...args: unknown[]) {
      if (fbqStub.callMethod) {
        fbqStub.callMethod(...args);
      } else {
        fbqStub.queue?.push(args);
      }
    };
    fbqStub.push = fbqStub;
    fbqStub.loaded = true;
    fbqStub.version = '2.0';
    fbqStub.queue = [];
    window.fbq = fbqStub;
    if (!window._fbq) window._fbq = fbqStub;
  }

  window.fbq('init', id);
  window.fbq('track', 'PageView');

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  script.setAttribute('data-yuham-meta-pixel', id);
  document.head.appendChild(script);
  return true;
}

export function initTikTokPixelIfConfigured(explicitId?: string): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  const id =
    explicitId && isValidTikTokPixelId(explicitId)
      ? explicitId.trim()
      : getConfiguredTikTokPixelId();
  if (!id) return false;
  if (document.querySelector(`script[data-yuham-ttq="${id}"]`)) return true;

  window.TiktokAnalyticsObject = 'ttq';
  const ttq: TtqQueue = window.ttq || {};
  const methods = [
    'page',
    'track',
    'identify',
    'instances',
    'debug',
    'on',
    'off',
    'once',
    'ready',
    'alias',
    'group',
    'enableCookie',
    'disableCookie',
  ];
  const queueArr: unknown[][] = [];
  ttq.methods = methods;
  ttq.setAndDefer = (target: Record<string, unknown>, method: string) => {
    target[method] = (...args: unknown[]) => {
      queueArr.push([method, ...args]);
    };
  };
  for (const method of methods) {
    ttq.setAndDefer(ttq, method);
  }
  ttq.load = (pixelId: string, opts?: Record<string, unknown>) => {
    ttq._i = ttq._i || {};
    ttq._i[pixelId] = [];
    ttq._t = ttq._t || {};
    ttq._t[pixelId] = Date.now();
    ttq._o = ttq._o || {};
    ttq._o[pixelId] = opts || {};
  };
  window.ttq = ttq;

  ttq.load(id);
  ttq.page?.();

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=${encodeURIComponent(id)}&lib=ttq`;
  script.setAttribute('data-yuham-ttq', id);
  document.head.appendChild(script);
  return true;
}

export function initAllTrackingPixels(explicitConsent?: CookieConsentPreferences): {
  ga4Id: string;
  metaPixelId: string;
  tikTokPixelId: string | null;
  analyticsEnabled: boolean;
  marketingEnabled: boolean;
} {
  const consent = explicitConsent || getStoredCookieConsent();
  const analyticsEnabled = hasAnalyticsConsent(consent);
  const marketingEnabled = hasMarketingConsent(consent);

  if (analyticsEnabled) {
    initGa4IfConfigured();
  }
  if (marketingEnabled) {
    initMetaPixelIfConfigured();
    initTikTokPixelIfConfigured();
  }

  return {
    ga4Id: getConfiguredGa4Id(),
    metaPixelId: getConfiguredMetaPixelId(),
    tikTokPixelId: getConfiguredTikTokPixelId(),
    analyticsEnabled,
    marketingEnabled,
  };
}

export function applyCookieConsent(
  prefs: Omit<CookieConsentPreferences, 'necessary' | 'updatedAt'>,
): CookieConsentPreferences {
  const saved = saveCookieConsent(prefs);
  initAllTrackingPixels(saved);
  return saved;
}

export function mapConversionEventToTikTok(
  event: ConversionPixelEvent,
  isFormSubmit?: boolean,
): 'page' | 'ViewContent' | 'Contact' | 'SubmitForm' | 'InitiateCheckout' {
  if (event === 'PageView') return 'page';
  if (event === 'ViewContent') return 'ViewContent';
  if (event === 'InitiateCheckout') return 'InitiateCheckout';
  return isFormSubmit ? 'SubmitForm' : 'Contact';
}

export function emitPixelConversionEvent(
  event: ConversionPixelEvent,
  detail: PixelEventDetail = {},
): void {
  if (typeof window === 'undefined') return;
  const consent = getStoredCookieConsent();
  const analyticsOk = hasAnalyticsConsent(consent);
  const marketingOk = hasMarketingConsent(consent);

  const params: Record<string, unknown> = {
    content_name: detail.contentName || detail.route || 'yuham_digital',
    content_category: detail.contentCategory || detail.route || 'general',
  };
  if (typeof detail.value === 'number' && detail.value > 0) {
    params.value = detail.value;
    params.currency = detail.currency || 'USD';
  }

  if (marketingOk) {
    try {
      if (typeof window.fbq === 'function') {
        if (event === 'PageView') {
          window.fbq('track', 'PageView');
        } else {
          window.fbq('track', event, params);
        }
      }
    } catch {
      // ignore Meta pixel error
    }

    try {
      if (window.ttq) {
        const ttEvent = mapConversionEventToTikTok(event, detail.isFormSubmit);
        if (ttEvent === 'page') {
          window.ttq.page?.();
        } else {
          window.ttq.track?.(ttEvent, params);
        }
      }
    } catch {
      // ignore TikTok pixel error
    }
  }

  if (analyticsOk) {
    try {
      if (typeof window.gtag === 'function') {
        if (event === 'PageView') {
          window.gtag('event', 'page_view', {
            page_path: window.location.pathname,
            page_title: detail.contentName || document.title,
          });
        } else if (event === 'ViewContent') {
          window.gtag('event', 'view_item', {
            item_name: params.content_name,
            item_category: params.content_category,
          });
        } else if (event === 'Lead') {
          window.gtag('event', 'generate_lead', {
            event_label: params.content_name,
            value: detail.value || 0,
            currency: detail.currency || 'USD',
          });
        } else if (event === 'InitiateCheckout') {
          window.gtag('event', 'begin_checkout', {
            item_name: params.content_name,
            value: detail.value || 0,
            currency: detail.currency || 'USD',
          });
        }
      }
    } catch {
      // ignore GA4 error
    }
  }
}

export function classifyConversionEvents(
  eventType: AnalyticsEventType,
  target: string,
  route: string,
): { events: ConversionPixelEvent[]; detail: PixelEventDetail } {
  const lowerTarget = (target || '').toLowerCase();
  const isCheckout =
    lowerTarget.includes('comprar') ||
    lowerTarget.includes('quiero_mi_pagina') ||
    lowerTarget.includes('sistema_397_hotmart') ||
    lowerTarget.includes('sistema_397_whatsapp') ||
    lowerTarget.includes('anuncios_whatsapp_cta') ||
    lowerTarget.includes('checkout');

  const isLead =
    isCheckout ||
    lowerTarget.includes('whatsapp') ||
    lowerTarget.includes('auditoria') ||
    lowerTarget.includes('completado') ||
    lowerTarget.includes('email') ||
    lowerTarget.includes('collab_');

  const isViewContent =
    lowerTarget.includes('preview') ||
    lowerTarget.includes('modal') ||
    lowerTarget.includes('cat_') ||
    ((eventType === 'page_view' || eventType === 'route_nav' || eventType === 'qr_visit') &&
      ['landing', 'sistema-captacion', 'anuncios', 'sistemas', 'demo', 'diagnostico', 'referidos'].includes(route));

  const value = lowerTarget.includes('sistema_397')
    ? 397
    : lowerTarget.includes('diagnostico_comprar_47') || lowerTarget.includes('diagnostico_hotmart_47')
      ? 47
      : lowerTarget.includes('landing_quiero_mi_pagina')
        ? 199
        : lowerTarget.includes('anuncios_whatsapp_cta')
          ? 299
          : undefined;

  const events: ConversionPixelEvent[] = [];
  if (eventType === 'page_view' || eventType === 'route_nav' || eventType === 'qr_visit') {
    events.push('PageView');
  }
  if (isViewContent) {
    events.push('ViewContent');
  }
  if (isLead) {
    events.push('Lead');
  }
  if (isCheckout) {
    events.push('InitiateCheckout');
  }

  return {
    events,
    detail: {
      contentName: target || route,
      contentCategory: route,
      route,
      value,
      currency: value ? 'USD' : undefined,
      isFormSubmit:
        lowerTarget.includes('completado') || lowerTarget.includes('sistemas_auditoria'),
    },
  };
}

export function forwardGa4Event(
  payload: AttributionEventPayload,
  options?: { skipPageViewPixel?: boolean },
): void {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    try {
      window.gtag('event', payload.eventType, {
        event_category: payload.route,
        event_label: payload.target,
        traffic_source: payload.source,
        traffic_medium: payload.medium,
        campaign_name: payload.campaign,
      });
    } catch {
      // ignore analytics errors
    }
  }

  const classified = classifyConversionEvents(payload.eventType, payload.target, payload.route);
  for (const pixelEvt of classified.events) {
    if (options?.skipPageViewPixel && pixelEvt === 'PageView') continue;
    emitPixelConversionEvent(pixelEvt, classified.detail);
  }
}
