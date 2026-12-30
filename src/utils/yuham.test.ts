import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  SOCIAL_NETWORKS,
  TEAM_MEMBERS,
  WHATSAPP_AGENT_MESSAGE,
  WHATSAPP_NUMBER,
} from '../constants/brand';
import {
  buildStructuredDiagnosis,
  diagnosisToBuilderConfig,
  formatDiagnosisSummaryText,
  getDetailedPlanSteps,
  parseDiagnosisJson,
  validateDiagnosisPayload,
} from './diagnosisEngine';
import {
  BUILDER_PALETTES,
  BUILDER_STYLE_PRESETS,
  escapeHtml,
  generateLandingHtml,
  sanitizeCtaHref,
} from './builderHtmlGenerator';
import {
  buildFlyerTrackingUrl,
  classifyConversionEvents,
  DEFAULT_GA4_MEASUREMENT_ID,
  DEFAULT_META_PIXEL_ID,
  isValidGa4MeasurementId,
  isValidMetaPixelId,
  isValidTikTokPixelId,
  mapConversionEventToTikTok,
  parseAttributionFromSearch,
  summarizeAttributionEvents,
} from './analyticsTracker';
import { computeAcademyStats, filterLessons, gradeLessonQuiz } from './academyLogic';
import type { AcademyLesson, LessonProgressRecord } from '../types/yuham';


test('buildWhatsAppUrl encodes text cleanly with official number', () => {
  const url = buildWhatsAppUrl('Hola, quiero mi diagnóstico');
  assert.ok(url.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`));
  assert.ok(url.includes('Hola%2C%20quiero%20mi%20diagn%C3%B3stico'));
});

test('diagnosisEngine builds, validates, parses JSON, generates phase steps, and maps to builder config', () => {
  const payload = buildStructuredDiagnosis({
    tipo: 'servicios',
    dolor: 'conversion',
    presencia: 'redes',
    contenido: 'aveces',
    anuncios: 'nunca',
    estrella: 'Limpieza facial profunda',
    negocio: 'Estética Aura',
  });

  assert.equal(payload.businessName, 'Estética Aura');
  assert.equal(payload.bottleneck, 'conversion');
  assert.ok(payload.plan30Days.length >= 4);
  assert.ok(!payload.recommendedPalette.toLowerCase().includes('yuham'));

  const parsed = parseDiagnosisJson(JSON.stringify(payload));
  assert.equal(parsed.valid, true);
  assert.equal(parsed.data?.offer, 'Limpieza facial profunda');

  const invalid = validateDiagnosisPayload({ businessName: 'Solo nombre' });
  assert.equal(invalid.valid, false);

  const builderCfg = diagnosisToBuilderConfig(payload);
  assert.equal(builderCfg.title, 'Estética Aura');
  assert.ok(builderCfg.headline.includes('Limpieza facial profunda'));
  assert.equal(builderCfg.benefits.length, 3);

  const steps = getDetailedPlanSteps('conversion', 'Limpieza facial profunda');
  assert.equal(steps.length, 5);
  assert.ok(steps[0].howToDoIt.includes('Limpieza facial profunda'));

  const plainTxt = formatDiagnosisSummaryText(payload);
  assert.ok(plainTxt.includes('ESTÉTICA AURA'));
  assert.ok(plainTxt.includes('HOJA DE RUTA DE 30 DÍAS'));
});

test('builderHtmlGenerator escapes XSS payloads, supports 6 palettes & 4 style presets, and hides agency branding', () => {
  assert.equal(BUILDER_PALETTES.length, 6);
  assert.equal(BUILDER_STYLE_PRESETS.length, 4);
  for (const p of BUILDER_PALETTES) {
    assert.ok(!p.name.toLowerCase().includes('yuham'), `Palette ${p.id} must be white-label`);
  }

  const escaped = escapeHtml('<script>alert("xss")</script>');
  assert.ok(!escaped.includes('<script>'));
  assert.ok(escaped.includes('&lt;script&gt;'));

  const href = sanitizeCtaHref('+57 (300) 281-0671', 'Botas & Cuero');
  assert.ok(href.startsWith('https://wa.me/573002810671?text='));

  const html = generateLandingHtml({
    title: '<img src=x onerror=alert(1)>Zapatería',
    industry: 'Calzado',
    presetId: 'producto',
    paletteId: 'bosque-brasa',
    stylePreset: 'editorial',
    bgAsset: '/assets/backgrounds/bg-hero.jpg',
    headline: 'Botas artesanales',
    subheadline: 'Envío en 24h',
    ctaText: 'Pedir ya',
    whatsappNumber: '573002810671',
    priceLabel: '$189',
    guaranteeText: '7 días de garantía',
    benefits: ['Cuero real', 'Pago contra entrega'],
  });

  assert.ok(!html.includes('<img src=x onerror=alert(1)>'));
  assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt;Zapatería'));
  assert.ok(html.includes('Fraunces'));
  assert.ok(html.includes('rel="noopener noreferrer"'));
});

test('analyticsTracker parses ?src=flyer QR attribution and aggregates summary metrics accurately', () => {
  const qrParsed = parseAttributionFromSearch('?src=flyer&utm_medium=qr&utm_campaign=impreso');
  assert.equal(qrParsed.source, 'flyer');
  assert.equal(qrParsed.medium, 'qr');
  assert.equal(qrParsed.campaign, 'impreso');
  assert.equal(qrParsed.isQrVisit, true);

  const organicParsed = parseAttributionFromSearch('');
  assert.equal(organicParsed.source, 'directo');
  assert.equal(organicParsed.isQrVisit, false);

  const flyerUrl = buildFlyerTrackingUrl('https://yuham.digital/');
  assert.equal(flyerUrl, 'https://yuham.digital/?src=flyer&utm_medium=qr&utm_campaign=impreso');

  const summary = summarizeAttributionEvents([
    { eventType: 'qr_visit', source: 'flyer', medium: 'qr', target: 'landing_entry', route: 'hub' },
    { eventType: 'cta_click', source: 'flyer', medium: 'qr', target: 'wa_hero_btn', route: 'hub' },
    { eventType: 'page_view', source: 'instagram', medium: 'social', target: 'route_landing', route: 'landing' },
  ]);

  assert.equal(summary.totalEvents, 3);
  assert.equal(summary.qrScans, 1);
  assert.equal(summary.ctaClicks, 1);
  assert.equal(summary.bySource[0].source, 'flyer');
  assert.equal(summary.bySource[0].count, 2);
  assert.equal(summary.byTarget[0].target, 'wa_hero_btn');
});

test('academyLogic grades quizzes accurately and computes stats by difficulty', () => {
  const questions = [
    { id: 'q1', question: 'P1', options: ['A', 'B', 'C'], correctIndex: 1, explanation: 'B es correcta' },
    { id: 'q2', question: 'P2', options: ['A', 'B', 'C'], correctIndex: 0, explanation: 'A es correcta' },
    { id: 'q3', question: 'P3', options: ['A', 'B', 'C'], correctIndex: 2, explanation: 'C es correcta' },
  ];

  const passRes = gradeLessonQuiz(questions, { q1: 1, q2: 0, q3: 0 });
  assert.equal(passRes.score, 2);
  assert.equal(passRes.total, 3);
  assert.equal(passRes.percentage, 67);
  assert.equal(passRes.passed, true);

  const failRes = gradeLessonQuiz(questions, { q1: 0, q2: 0, q3: 0 });
  assert.equal(failRes.score, 1);
  assert.equal(failRes.passed, false);

  const mockLessons = [
    { id: 'l1', difficulty: 'principiante', title: 'Meta Ads', summary: 'Base', courseTitle: 'C1' },
    { id: 'l2', difficulty: 'intermedio', title: 'TikTok Hook', summary: 'Video', courseTitle: 'C2' },
    { id: 'l3', difficulty: 'avanzado', title: 'FFmpeg Agent', summary: 'Auto', courseTitle: 'C3' },
  ] as AcademyLesson[];

  assert.equal(filterLessons(mockLessons, 'intermedio', '').length, 1);
  assert.equal(filterLessons(mockLessons, 'todos', 'ffmpeg').length, 1);

  const progressMap: Record<string, LessonProgressRecord> = {
    l1: {
      lessonId: 'l1',
      difficulty: 'principiante',
      completed: true,
      quizScore: 3,
      quizTotal: 3,
      quizPassed: true,
      checkedTasks: [0, 1],
    },
  };

  const stats = computeAcademyStats(mockLessons, progressMap);
  assert.equal(stats.totalLessons, 3);
  assert.equal(stats.completedLessons, 1);
  assert.equal(stats.quizzesPassed, 1);
  assert.equal(stats.overallPercent, 33);
  assert.equal(stats.byDifficulty.principiante.completed, 1);
  assert.equal(stats.byDifficulty.avanzado.completed, 0);
});

import { ACADEMY_LESSONS } from '../data/academyCurriculum';
import { CUSTOM_SYSTEM_SHOWCASES, PORTFOLIO_DEMOS } from '../data/portfolioData';
import { SYSTEM_VERTICALS } from '../data/systemsData';

test('academyCurriculum contains 27 lessons balanced 9/9/9 across 3 difficulty levels with interactive quizzes', () => {
  assert.equal(ACADEMY_LESSONS.length, 27);
  const stats = computeAcademyStats(ACADEMY_LESSONS, {});
  assert.equal(stats.byDifficulty.principiante.total, 9);
  assert.equal(stats.byDifficulty.intermedio.total, 9);
  assert.equal(stats.byDifficulty.avanzado.total, 9);

  for (const lesson of ACADEMY_LESSONS) {
    assert.ok(lesson.quiz.length >= 3, `Lesson ${lesson.id} needs >=3 quiz questions`);
    for (const q of lesson.quiz) {
      assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
      assert.ok(q.explanation.trim().length > 10);
    }
  }
});

test('portfolioData includes all 12 updated portfolio demos with 5 featured and 3 anonymized system showcases', () => {
  assert.equal(PORTFOLIO_DEMOS.length, 12);
  assert.equal(PORTFOLIO_DEMOS.filter((d) => d.featuredInLanding).length, 5);
  assert.equal(CUSTOM_SYSTEM_SHOWCASES.length, 3);

  const serialized = JSON.stringify({ PORTFOLIO_DEMOS, CUSTOM_SYSTEM_SHOWCASES, TEAM_MEMBERS });
  assert.ok(!/\b(suyana|valmor|walco)\b/i.test(serialized), 'Forbidden client/brand names must never appear');
});

test('systemsData contains 10 verticals with mockupImage, without prices or AI/IA terminology', () => {
  assert.equal(SYSTEM_VERTICALS.length, 10);
  const serialized = JSON.stringify(SYSTEM_VERTICALS);
  assert.ok(!/\$\d+/.test(serialized), 'Sistemas verticals must never expose prices');
  assert.ok(!/\b(IA|AI|inteligencia artificial)\b/i.test(serialized), 'Sistemas must never mention AI/IA');
  for (const vertical of SYSTEM_VERTICALS) {
    assert.ok(
      typeof vertical.mockupImage === 'string' &&
        (vertical.mockupImage.startsWith('/assets/yuham-v1/') ||
          vertical.mockupImage.startsWith('/src/assets/images/') ||
          vertical.mockupImage.startsWith('/assets/mockups/')),
      `Vertical ${vertical.id} must have a mockupImage asset`,
    );
  }
});

test('custom system showcases expose all 3 verified Cloudflare R2 MP4 video demos', () => {
  assert.equal(CUSTOM_SYSTEM_SHOWCASES.length, 3);
  for (const item of CUSTOM_SYSTEM_SHOWCASES) {
    assert.ok(
      typeof item.videoUrl === 'string' &&
        item.videoUrl.startsWith('https://assets.yuham.digital/referencias/') &&
        item.videoUrl.endsWith('.mp4'),
      `Showcase ${item.id} must expose verified Cloudflare R2 MP4 videoUrl`,
    );
    assert.ok(item.previewMock.rows.length >= 3, `Showcase ${item.id} must retain fallback sample rows`);
  }
});

test('isValidGa4MeasurementId validates strict G-XXXXXXXXXX measurement IDs', () => {
  assert.equal(isValidGa4MeasurementId('G-123ABC456'), true);
  assert.equal(isValidGa4MeasurementId('G-9X8Y7Z6W5Q'), true);
  assert.equal(isValidGa4MeasurementId('[PIXEL_ID]'), false);
  assert.equal(isValidGa4MeasurementId(''), false);
  assert.equal(isValidGa4MeasurementId('UA-12345-1'), false);
  assert.equal(isValidGa4MeasurementId('G-12'), false);
});

import {
  ADS_REAL_EXPERIENCE,
  INTERACTIVE_CATEGORIES,
  MOTIVATIONAL_QUOTES,
  PAGE_FAQS,
  REAL_ANONYMIZED_CASES,
} from '../data/siteSectionsData';

test('siteSectionsData enforces anonymized real cases, 3 interactive categories, ads niches, quotes, and page FAQs', () => {
  assert.equal(REAL_ANONYMIZED_CASES.length, 3);
  assert.equal(REAL_ANONYMIZED_CASES[0].sector, 'Repuestos Industriales');
  assert.equal(REAL_ANONYMIZED_CASES[1].sector, 'Asesoría Administrativa');
  assert.equal(REAL_ANONYMIZED_CASES[2].isPending, true);

  assert.equal(INTERACTIVE_CATEGORIES.length, 3);
  assert.deepEqual(
    INTERACTIVE_CATEGORIES.map((c) => c.title),
    ['Landing de alta conversión', 'Servicios', 'Sistemas'],
  );

  const adsSerialized = JSON.stringify(ADS_REAL_EXPERIENCE);
  assert.ok(adsSerialized.includes('Inmobiliarias'));
  assert.ok(adsSerialized.includes('Pollería'));
  assert.ok(adsSerialized.includes('Repuestos industriales'));
  assert.ok(!/\b(suyana|valmor|walco|ravelo)\b/i.test(adsSerialized));

  assert.ok(PAGE_FAQS.hub.length >= 3);
  assert.ok(PAGE_FAQS.landing.length >= 3);
  assert.ok(PAGE_FAQS.anuncios.length >= 3);
  assert.ok(PAGE_FAQS.sistemas.length >= 3);
  assert.ok(PAGE_FAQS.demo.length >= 3);

  assert.ok(MOTIVATIONAL_QUOTES.hub.quote.length > 20);
  assert.equal(
    WHATSAPP_AGENT_MESSAGE,
    'Hola, vengo del botón de Agente de WhatsApp de yuham.digital, quiero información.',
  );
  assert.equal(SOCIAL_NETWORKS.length, 4);
  assert.deepEqual(
    SOCIAL_NETWORKS.map((n) => n.id),
    ['tiktok', 'youtube', 'substack', 'facebook'],
  );
  assert.equal(SOCIAL_NETWORKS[0].url, 'https://www.tiktok.com/@yuham.digital');
  assert.equal(SOCIAL_NETWORKS[1].url, 'https://www.youtube.com/@yuham.digital');
  assert.equal(SOCIAL_NETWORKS[2].url, 'https://substack.com/@yuhamdigital');
  assert.equal(SOCIAL_NETWORKS[3].url, 'https://www.facebook.com/yuham.digital');
});

test('GA4, Meta Pixel, and TikTok Pixel IDs and conversion event classifiers work cleanly', () => {
  assert.equal(DEFAULT_GA4_MEASUREMENT_ID, 'G-MC7MFX593M');
  assert.equal(isValidGa4MeasurementId(DEFAULT_GA4_MEASUREMENT_ID), true);

  assert.equal(DEFAULT_META_PIXEL_ID, '1421140346859967');
  assert.equal(isValidMetaPixelId(DEFAULT_META_PIXEL_ID), true);
  assert.equal(isValidMetaPixelId('abc'), false);

  assert.equal(isValidTikTokPixelId('C9ABCDEF123456'), true);
  assert.equal(isValidTikTokPixelId('[PIXEL_ID]'), false);
  assert.equal(isValidTikTokPixelId(''), false);

  const navLanding = classifyConversionEvents('route_nav', 'nav_landing', 'landing');
  assert.deepEqual(navLanding.events, ['PageView', 'ViewContent']);

  const waLead = classifyConversionEvents('cta_click', 'hub_agente_whatsapp', 'hub');
  assert.deepEqual(waLead.events, ['Lead']);

  const checkout = classifyConversionEvents('cta_click', 'landing_quiero_mi_pagina', 'landing');
  assert.deepEqual(checkout.events, ['Lead', 'InitiateCheckout']);
  assert.equal(checkout.detail.value, 199);
  assert.equal(checkout.detail.currency, 'USD');

  const checkout397 = classifyConversionEvents('cta_click', 'sistema_397_hotmart_checkout', 'sistema-captacion');
  assert.deepEqual(checkout397.events, ['Lead', 'InitiateCheckout']);
  assert.equal(checkout397.detail.value, 397);

  assert.equal(mapConversionEventToTikTok('PageView'), 'page');
  assert.equal(mapConversionEventToTikTok('ViewContent'), 'ViewContent');
  assert.equal(mapConversionEventToTikTok('Lead', false), 'Contact');
  assert.equal(mapConversionEventToTikTok('Lead', true), 'SubmitForm');
  assert.equal(mapConversionEventToTikTok('InitiateCheckout'), 'InitiateCheckout');
});

import fs from 'node:fs';
import {
  buildHotmartCheckoutUrl,
  OFFER_PRICING,
  SISTEMA_397_VALUE_STACK,
} from '../constants/brand';
import { DIAGNOSIS_QUESTIONS, recommendedTwoNetworks } from './diagnosisEngine';
import {
  hasAnalyticsConsent,
  hasMarketingConsent,
  isPopupSuppressed,
  parseConsentString,
} from './cookieConsent';

test('8-question diagnosis engine returns 3 tailored findings, ID, suggestedRoute, and zero Google Business Profile advice', () => {
  assert.equal(DIAGNOSIS_QUESTIONS.length, 8);
  const payload = buildStructuredDiagnosis({
    rubro: 'producto',
    ciudad: 'Bogotá',
    anos: '1_a_3',
    redes: 'Instagram y WhatsApp',
    vendeWhatsApp: 'si_principal',
    presupuestoMensual: '300_a_600',
    dolorHoy: 'quiero_anuncios',
    objetivo6Meses: 'Vender 20 pedidos diarios',
    estrella: 'Botas de cuero',
    negocio: 'Calzado Andino',
  });

  assert.ok(payload.diagnosisId && payload.diagnosisId.startsWith('diag_'));
  assert.equal(payload.findings?.length, 3);
  assert.ok(payload.suggestedRoute && payload.suggestedRoute.targetRoute === 'sistema-captacion');

  const serialized = JSON.stringify(payload);
  assert.ok(!/google business profile|google maps|google sites/i.test(serialized));
  assert.equal(recommendedTwoNetworks('producto', 'si_principal').networks, 'Instagram + TikTok');
});

test('Sistema $397 value stack sums to $950, Hotmart checkout_referer builder works, and Sistema397Page has zero Google mentions', () => {
  const stackSum = SISTEMA_397_VALUE_STACK.reduce((acc, item) => acc + item.value, 0);
  assert.equal(stackSum, 950);
  assert.equal(OFFER_PRICING.sistema397Regular, 950);
  assert.equal(OFFER_PRICING.sistema397Launch, 397);

  const built = buildHotmartCheckoutUrl('https://pay.hotmart.com/EXAMPLE123', {
    checkoutReferer: 'diag_abc_123',
    utmSource: 'diagnostico_form',
  });
  assert.ok(built.includes('checkout_referer=diag_abc_123'));
  assert.ok(built.includes('utm_source=diagnostico_form'));
  assert.equal(buildHotmartCheckoutUrl(''), '');

  const sistemaSource = fs.readFileSync('src/components/Sistema397Page.tsx', 'utf8');
  assert.ok(!/\bgoogle\b/i.test(sistemaSource), 'Sistema397Page must never mention Google');
});

test('cookieConsent parses GDPR preferences and evaluates 7-day popup suppression correctly', () => {
  const accepted = parseConsentString(
    JSON.stringify({ status: 'accepted', analytics: true, marketing: true }),
  );
  assert.ok(accepted);
  assert.equal(hasAnalyticsConsent(accepted!), true);
  assert.equal(hasMarketingConsent(accepted!), true);

  const rejected = parseConsentString(
    JSON.stringify({ status: 'rejected', analytics: false, marketing: false }),
  );
  assert.ok(rejected);
  assert.equal(hasAnalyticsConsent(rejected!), false);
  assert.equal(hasMarketingConsent(rejected!), false);

  const future = Date.now() + 86400_000;
  const past = Date.now() - 1000;
  assert.equal(isPopupSuppressed('sistema-397', Date.now(), `yuham_popup_hide_sistema-397=${future}`), true);
  assert.equal(isPopupSuppressed('sistema-397', Date.now(), `yuham_popup_hide_sistema-397=${past}`), false);
});

import {
  DELIVERED_PROJECTS,
  EXPERIENCE_SECTORS_6,
  HOTMART_47_SALES_URL,
  HOTMART_47_URL,
  PRIMARY_SERVICE_NAME,
  R2_MEDIA_URLS,
  TEAM_ORIGIN_LINE,
  YUHAM_V1_IMAGES,
  ZOA_PLANS,
  ZOA_VIDEOS,
} from '../constants/brand';
import { getPresentationContent } from './presentationPdf';

test('Matriz GAS 1 checklist: real Hotmart $47, hidden presentations, clean WhatsApp, 20-30% commissions, Team, 6 sectors & ZOA', () => {
  // Real Hotmart $47 URLs
  assert.equal(HOTMART_47_SALES_URL, 'https://go.hotmart.com/S109139788P');
  assert.equal(HOTMART_47_URL, 'https://pay.hotmart.com/S109139788P');

  // R2 media URLs present
  assert.ok(R2_MEDIA_URLS.vslSistema397.startsWith('https://assets.yuham.digital/'));
  assert.ok(R2_MEDIA_URLS.fotoYuham.startsWith('https://assets.yuham.digital/'));
  assert.ok(R2_MEDIA_URLS.fotoJuan.startsWith('https://assets.yuham.digital/'));

  // Hidden presentations excluded from Navbar and sitemap.xml
  const navbarSrc = fs.readFileSync('src/components/Navbar.tsx', 'utf8');
  const sitemapSrc = fs.readFileSync('public/sitemap.xml', 'utf8');
  for (const slug of ['presentacion-diagnostico', 'presentacion-pagina-199', 'presentacion-sistema-397']) {
    assert.ok(!navbarSrc.includes(slug), `Navbar must NOT include ${slug}`);
    assert.ok(!sitemapSrc.includes(slug), `sitemap.xml must NOT include ${slug}`);
  }
  assert.ok(navbarSrc.includes('Casos de uso'));

  // Presentation contents + QR links
  for (const mode of ['diagnostico', 'pagina-199', 'sistema-397'] as const) {
    const content = getPresentationContent(mode);
    assert.ok(content.fileName.endsWith('.pdf'));
    assert.ok(content.qrUrl.startsWith('https://'));
  }
  assert.equal(getPresentationContent('diagnostico').qrUrl, 'https://pay.hotmart.com/S109139788P');

  // Sistema397Page has clean wa.me without visible [utm_source=...] tag and ZERO infinite pulse
  const sistemaSrc = fs.readFileSync('src/components/Sistema397Page.tsx', 'utf8');
  assert.ok(!sistemaSrc.includes('utm_source=vsl'));
  assert.ok(sistemaSrc.includes('quedan 3 cupos'));
  assert.ok(!sistemaSrc.includes('animate-pulse-gold'), 'Infinite pulse animation must be removed');
  assert.ok(sistemaSrc.includes('gold-static-highlight'));
  assert.equal(PRIMARY_SERVICE_NAME, 'Página + Clientes por WhatsApp');

  // Navbar excludes Base de Operaciones button and links to /contenido & /proyectos
  assert.ok(!navbarSrc.includes('Base de Operaciones'));
  assert.ok(sitemapSrc.includes('/contenido'));
  assert.ok(sitemapSrc.includes('/proyectos'));

  // Zero infinite pulse animation in PresentationPage or index.css
  const presSrc = fs.readFileSync('src/components/PresentationPage.tsx', 'utf8');
  assert.ok(!presSrc.includes('animate-pulse-gold'));

  // DiagnosticoPage has no Copy-ID button and uses exact copy
  const diagSrc = fs.readFileSync('src/components/DiagnosticoPage.tsx', 'utf8');
  assert.ok(!diagSrc.includes('handleCopyId'));
  assert.ok(diagSrc.includes('8 preguntas, 2 minutos, 3 hallazgos adaptados + PDF'));
  assert.ok(diagSrc.includes('Listo. Tu diagnóstico se está preparando'));
  assert.ok(!diagSrc.includes('aún no has gastado'));

  // Referidos commissions updated to 20–30%
  const referidosSrc = fs.readFileSync('src/components/ReferidosPage.tsx', 'utf8');
  assert.ok(!referidosSrc.includes('Por definir'));
  assert.ok(referidosSrc.includes('20–30%'));

  // Team copy rewritten in growth marketing style with ZERO country mentions
  assert.ok(!/venezuela|colombia/i.test(TEAM_ORIGIN_LINE), 'TEAM_ORIGIN_LINE must not mention countries');
  assert.ok(/crecimiento digital/i.test(TEAM_ORIGIN_LINE));
  assert.equal(EXPERIENCE_SECTORS_6.length, 6);
  assert.equal(DELIVERED_PROJECTS.length, 3);
  assert.equal(ZOA_VIDEOS.length, 6);
  assert.equal(ZOA_PLANS.length, 4);
  for (const v of ZOA_VIDEOS) {
    assert.ok(v.url.startsWith('https://pub-8ae8f370bfbc42e4bdfd5528ded0bfcf.r2.dev/'));
    assert.ok(v.url.endsWith('.mp4'));
  }

  // All 6 new YUHAM-OBSIDIANA-V1 WebP assets + logo exist under 100 KB
  for (const [key, webPath] of Object.entries(YUHAM_V1_IMAGES)) {
    const diskPath = `public${webPath}`;
    assert.ok(fs.existsSync(diskPath), `Missing WebP asset ${key}: ${diskPath}`);
    const stat = fs.statSync(diskPath);
    assert.ok(stat.size < 100 * 1024, `WebP asset ${key} exceeds 100 KB (${stat.size} bytes)`);
  }
});

