export const PANEL_NAME = 'Base de Operaciones';
export const DIAG_NAME = 'Diagnóstico Digital';
export const BRAND_NAME = 'YUHAM.DIGITAL';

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

// Enlaces de checkout Hotmart — se activan al configurar las variables VITE_HOTMART_* en Netlify
export const HOTMART_397_URL = readEnvStr('VITE_HOTMART_397_URL', '');
export const HOTMART_47_URL = readEnvStr('VITE_HOTMART_47_URL', '');
export const DIAGNOSTICO_API_URL = readEnvStr('VITE_DIAGNOSTICO_API_URL', '');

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

export const TEAM_MEMBERS = [
  {
    id: 'yuham',
    name: 'Yuham',
    role: 'Growth Marketing, Media Buying & Conversión',
    avatar: '/assets/avatars/avatar-presenting.png',
    bio: 'Especialista en estrategia digital, estructura de ofertas, guiones de contenido, embudos de conversión y campañas pagadas en Meta y TikTok pensadas para generar mensajes y ventas medibles.',
    highlights: [
      'Arquitectura de páginas y embudos enfocados en cierre',
      'Gestión de pauta en Meta Ads & TikTok Ads orientada a retorno',
      'Sistemas de contenido diario y seguimiento comercial por WhatsApp',
    ],
  },
  {
    id: 'juan',
    name: 'Juan',
    role: 'Ingeniero en Sistemas & Arquitectura de Software',
    avatar: '/assets/avatars/avatar-ed-blindaje.png',
    bio: 'Ingeniero en sistemas con más de 10 años construyendo software administrativo, integraciones en la nube y plataformas operativas para empresas reales en más de 10 países.',
    highlights: [
      '+10 años de experiencia en ingeniería de software y bases de datos',
      'Despliegues reales operando en más de 10 países',
      'Integraciones API, seguridad por roles y sistemas a medida sin fricción',
    ],
  },
] as const;
