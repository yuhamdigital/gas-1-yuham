export const PANEL_NAME = 'Base de Operaciones';
export const DIAG_NAME = 'Diagnóstico Digital';
export const BRAND_NAME = 'YUHAM.DIGITAL';
export const PRIMARY_SERVICE_NAME = 'Página + Clientes por WhatsApp';

// Canal oficial centralizado: al cambiar este número se actualiza en toda la app.
export const WHATSAPP_NUMBER = '573002810671';
export const WHATSAPP_DISPLAY = '+57 300 281 0671';
export const CONTACT_EMAIL = 'yuham.digital@gmail.com';
export const SUPERADMIN_EMAIL = 'yuham.digital@gmail.com';

// Tiempos y precios centralizados (un solo lugar para ajustar 3 o 4 días y promos)
export const DELIVERY_TIMEFRAME = {
  landingTotalDays: 4,
  landingFirstVersionDays: 3,
} as const;

export const OFFER_PRICING = {
  diagnosticoRegular: 97,
  diagnosticoLaunch: 47,
  landingRegular: 349,
  landingLaunch: 199,
  sistema397Regular: 950,
  sistema397Launch: 397,
  adsMonthlyRegular: 550,
  adsMonthlyLaunch: 299,
} as const;

export const SISTEMA_397_VALUE_STACK = [
  { label: 'Estrategia personalizada', value: 150, detail: 'Definición de oferta, público y ángulo comercial' },
  { label: 'Página de ventas profesional', value: 250, detail: 'Diseño móvil rápido con ruta directa a WhatsApp' },
  { label: 'Dominio + hosting 1 año', value: 120, detail: 'Configuración técnica y SSL incluidos' },
  { label: 'Pack visual (3 imágenes + 1 video de ventas)', value: 250, detail: 'Piezas listas para publicar y pautar' },
  { label: 'Campaña de anuncios 7 días (Meta o TikTok)', value: 180, detail: 'Estructura, segmentación y optimización inicial' },
] as const;

export function buildWhatsAppUrl(
  message: string,
  phoneNumber: string = WHATSAPP_NUMBER,
  utmTag?: string,
): string {
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, '') || WHATSAPP_NUMBER;
  const fullMessage = utmTag ? `${message} [${utmTag}]` : message;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(fullMessage)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const WHATSAPP_AGENT_MESSAGE =
  'Hola, vengo del botón de Agente de WhatsApp de yuham.digital, quiero información.';

export const PUBLIC_TRACKING_IDS = {
  ga4MeasurementId: 'G-MC7MFX593M',
  metaPixelId: '1421140346859967',
} as const;

export interface SocialNetworkLink {
  id: 'tiktok' | 'youtube' | 'substack' | 'facebook' | 'instagram';
  label: string;
  handle: string;
  url: string;
}

function readEnvStr(key: string, fallback: string = ''): string {
  const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> })?.env;
  const val = metaEnv?.[key];
  if (typeof val === 'string' && val.trim().length > 0) {
    if (key.includes('URL') && !val.trim().startsWith('https://') && !val.trim().startsWith('/')) {
      return fallback;
    }
    return val.trim();
  }
  return fallback;
}

// Enlaces oficiales Hotmart
// $47 Diagnóstico Digital (confirmado)
export const HOTMART_47_SALES_URL = 'https://go.hotmart.com/S109139788P';
export const HOTMART_47_URL = readEnvStr(
  'VITE_HOTMART_47_URL',
  'https://pay.hotmart.com/S109139788P',
);

// $397 Sistema Completo — PENDIENTE DE APROBACIÓN: actualizar en 1 línea aquí cuando Hotmart apruebe el producto
export const HOTMART_397_URL = readEnvStr('VITE_HOTMART_397_URL', '');

// API interna de Diagnóstico Digital (Netlify Function /api/diagnostico o variable externa)
export const DIAGNOSTICO_API_URL = readEnvStr('VITE_DIAGNOSTICO_API_URL', '/api/diagnostico');

// Nuevos visuales de marca YUHAM-OBSIDIANA-V1 comprimidos a WebP (< 30 KB cada uno)
export const YUHAM_V1_IMAGES = {
  heroSistemaWa: '/assets/yuham-v1/hero-sistema-wa.webp',
  cardTextureBg: '/assets/yuham-v1/card-texture-bg.webp',
  casosDeUsoBanner: '/assets/yuham-v1/casos-de-uso-banner.webp',
  demoMovilHero: '/assets/yuham-v1/demo-movil-hero.webp',
  presentacionPortada: '/assets/yuham-v1/presentacion-portada.webp',
  producto47Medalla: '/assets/yuham-v1/producto-47-medalla.webp',
  logoWebp: '/assets/yuham-v1/logo-yuham.webp',
} as const;

// Activos verificados en Cloudflare R2 (con respaldo local WebP ultraligero)
export const R2_MEDIA_URLS = {
  vslSistema397: 'https://assets.yuham.digital/assets/assets-web/sistema-397/vsl-sistema-captacion-397-16x9.mp4',
  vslSistema397LocalFallback: '/assets/videos/vsl-sistema-captacion-397-16x9.mp4',
  vslSistema397Poster: '/assets/yuham-v1/bg/vsl-sistema-397-poster.webp',
  fotoYuham: 'https://assets.yuham.digital/assets/assets-web/Foto%20Perfil%20Yuham.jpeg',
  fotoJuan: 'https://assets.yuham.digital/assets/assets-web/Foto%20Perfil%20Juan.jpg',
  campaignPaginas: '/assets/yuham-v1/campaigns/pub_01.webp',
  campaignSistemas: '/assets/yuham-v1/campaigns/pub_02.webp',
  campaignDiagnostico: '/assets/yuham-v1/campaigns/pub_03.webp',
} as const;

export function buildHotmartCheckoutUrl(
  baseUrl: string,
  options: { checkoutReferer?: string; utmSource?: string; utmCampaign?: string } = {},
): string {
  const clean = (baseUrl || '').trim();
  if (!clean || !clean.startsWith('https://')) return '';
  try {
    const url = new URL(clean);
    if (options.checkoutReferer) {
      url.searchParams.set('checkout_referer', options.checkoutReferer);
    }
    if (options.utmSource) {
      url.searchParams.set('utm_source', options.utmSource);
    }
    if (options.utmCampaign) {
      url.searchParams.set('utm_campaign', options.utmCampaign);
    }
    return url.toString();
  } catch {
    return '';
  }
}

const optionalInstagramUrl = readEnvStr('VITE_INSTAGRAM_URL');

export const SOCIAL_NETWORKS: SocialNetworkLink[] = [
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@yuham.digital',
    url: readEnvStr('VITE_TIKTOK_URL', 'https://www.tiktok.com/@yuham.digital'),
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@yuham.digital',
    url: readEnvStr('VITE_YOUTUBE_URL', 'https://www.youtube.com/@yuham.digital'),
  },
  {
    id: 'substack',
    label: 'Substack',
    handle: '@yuhamdigital',
    url: readEnvStr('VITE_SUBSTACK_URL', 'https://substack.com/@yuhamdigital'),
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: '/yuham.digital',
    url: readEnvStr('VITE_FACEBOOK_URL', 'https://www.facebook.com/yuham.digital'),
  },
  ...(optionalInstagramUrl
    ? [
        {
          id: 'instagram' as const,
          label: 'Instagram',
          handle: '@yuham.digital',
          url: optionalInstagramUrl,
        },
      ]
    : []),
];

export const TEAM_ORIGIN_LINE =
  'Especialistas en crecimiento digital, contenido comercial e ingeniería trabajando contigo de forma directa, sin capas de agencia ni intermediarios, con trayectoria real en múltiples sectores.';

export const TEAM_MEMBERS = [
  {
    id: 'yuham',
    name: 'Yuham',
    role: 'Growth Marketing, Ventas & Contenido con IA',
    avatar: R2_MEDIA_URLS.fotoYuham,
    avatarFallback: '/assets/yuham-v1/avatars/avatar-presenting.webp',
    bio: 'Estrategia de adquisición, embudos directos a WhatsApp y producción ágil de contenido comercial enfocado en mensajes y cierres medibles.',
    highlights: [
      '6+ sectores reales dirigiendo adquisición, contenido y conversión',
      'Campañas en Meta Ads y TikTok Ads optimizadas a conversaciones reales',
      'Sistemas creativos y guiones de alto impacto para detener el scroll',
    ],
  },
  {
    id: 'juan',
    name: 'Juan',
    role: 'Ingeniero en Sistemas · 12+ años de experiencia',
    avatar: R2_MEDIA_URLS.fotoJuan,
    avatarFallback: '/assets/yuham-v1/avatars/avatar-ed-blindaje.webp',
    bio: 'Arquitectura técnica orientada a velocidad móvil, desde páginas de captación hasta plataformas y sistemas completos a medida.',
    highlights: [
      '12+ años construyendo software, integraciones y sistemas para empresas',
      'Despliegues rápidos desde landings de conversión hasta CRMs propios',
      'Construcción activa de una plataforma de red social empresarial propia',
    ],
  },
] as const;

export const EXPERIENCE_SECTORS_6 = [
  'E-commerce & IA',
  'Marketing en sector funerario (dirección nacional, web WordPress, Meta Ads)',
  'Servicios B2B térmico industrial',
  'Community Management en construcción de vivienda',
  'Marketing Digital en redes de mercadeo (email, webinars, métricas)',
  'Ventas en agencia de marketing (SMS/WhatsApp masivos, CRM)',
] as const;

export const DELIVERED_PROJECTS = [
  {
    id: 'delivered-repuestos',
    sector: 'Repuestos Industriales',
    deliverable: 'Landing enfocada en catálogo técnico y cotización directa',
    result: 'Ordenó solicitudes por pieza, aplicación y cantidad directo hacia WhatsApp.',
    image: '/assets/yuham-v1/cases/case-repuestos.webp',
    tag: 'Proyecto entregado',
  },
  {
    id: 'delivered-saas-inventarios',
    sector: 'Inventarios y Ventas SaaS',
    deliverable: 'Sistema de inventarios, caja y control de ventas en la nube',
    result: 'Centralizó stock diario, cierres y trazabilidad comercial en un solo tablero.',
    image: '/assets/yuham-v1/cases/sys-tiendas.webp',
    tag: 'Proyecto entregado',
  },
  {
    id: 'delivered-crms',
    sector: 'Inmobiliaria, Repuestos e Inventarios',
    deliverable: 'CRMs a medida adaptados al embudo de cada industria',
    result: 'Unificó seguimiento de prospectos, cotizaciones y estado operativo por equipo.',
    image: '/assets/yuham-v1/cases/sys-b2b.webp',
    tag: 'Proyecto entregado',
  },
] as const;

export const ZOA_VIDEOS = [
  {
    id: 'zoa-impact-1',
    title: 'Perfume "Esencia"',
    category: 'Impact Ads',
    url: 'https://pub-8ae8f370bfbc42e4bdfd5528ded0bfcf.r2.dev/1.%20impact_ads_1.mp4',
    accent: 'Spot vertical de producto premium',
  },
  {
    id: 'zoa-impact-2',
    title: 'Chaqueta "Gecko Rave"',
    category: 'Impact Ads',
    url: 'https://pub-8ae8f370bfbc42e4bdfd5528ded0bfcf.r2.dev/2.%20impact_ads_2.mp4',
    accent: 'Ritmo rápido para moda y e-commerce',
  },
  {
    id: 'zoa-impact-3',
    title: 'Servicios SR — Calefones',
    category: 'Impact Ads',
    url: 'https://pub-8ae8f370bfbc42e4bdfd5528ded0bfcf.r2.dev/3.%20impact_ads_3.mp4',
    accent: 'Anuncio directo para servicio técnico local',
  },
  {
    id: 'zoa-cinemapro',
    title: 'Apex-G — Cinema Pro',
    category: 'Cinema Pro',
    url: 'https://pub-8ae8f370bfbc42e4bdfd5528ded0bfcf.r2.dev/4.%20cinemapro_zoa.mp4',
    accent: 'Dirección cinematográfica y alto contraste',
  },
  {
    id: 'zoa-ugc',
    title: 'Zoa Skin — UGC',
    category: 'UGC',
    url: 'https://pub-8ae8f370bfbc42e4bdfd5528ded0bfcf.r2.dev/5.%20zoa_ugc.mp4',
    accent: 'Formato cercano tipo creador para redes',
  },
  {
    id: 'zoa-visualizers',
    title: 'Neon Singularity — Visualizers',
    category: 'Visualizers',
    url: 'https://pub-8ae8f370bfbc42e4bdfd5528ded0bfcf.r2.dev/6.%20visualizers_teaser.mp4',
    accent: 'Pieza audiovisual de alto impacto visual',
  },
] as const;

export const ZOA_PLANS = [
  { id: 'impact', name: 'IMPACT ADS', price: 'desde $29.99', detail: 'Anuncios cortos listos para Meta y TikTok' },
  { id: 'ugc', name: 'UGC', price: '$49.99', detail: 'Pieza cercana estilo creador enfocada en venta' },
  { id: 'cinema', name: 'CINEMA PRO', price: '$79.99', detail: 'Acabado cinematográfico de marca y producto' },
  { id: 'visualizers', name: 'VISUALIZERS', price: '$69.99', detail: 'Teasers y visuales rítmicos de alto impacto' },
] as const;
