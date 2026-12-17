import type { BuilderConfig, BuilderStylePreset } from '../types/yuham';

export interface BuilderPalette {
  id: string;
  name: string;
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  ctaText: string;
}

export const BUILDER_PALETTES: BuilderPalette[] = [
  {
    id: 'gold-obsidian',
    name: 'Obsidiana & Ámbar Editorial',
    bg: '#0D0D0D',
    surface: '#1F1F1F',
    text: '#F5F0E8',
    muted: '#B8B2A6',
    accent: '#C8A45C',
    ctaText: '#0D0D0D',
  },
  {
    id: 'terracota-charcoal',
    name: 'Carbón & Terracota Conversión',
    bg: '#121212',
    surface: '#1C1B1A',
    text: '#F5F0E8',
    muted: '#B8B2A6',
    accent: '#E85D3A',
    ctaText: '#F5F0E8',
  },
  {
    id: 'bosque-brasa',
    name: 'Bosque Noche & Brasa',
    bg: '#0A1410',
    surface: '#122A22',
    text: '#F4ECE0',
    muted: '#C8D3CA',
    accent: '#FF7A3D',
    ctaText: '#0A1410',
  },
  {
    id: 'emerald-slate',
    name: 'Pizarra & Esmeralda',
    bg: '#0B1117',
    surface: '#141D26',
    text: '#F3F6FA',
    muted: '#9FB0C2',
    accent: '#2FBF71',
    ctaText: '#0B1117',
  },
  {
    id: 'navy-corporate',
    name: 'Marino Corporativo B2B',
    bg: '#09111E',
    surface: '#111E33',
    text: '#F3F6FC',
    muted: '#A4B5CC',
    accent: '#60A5FA',
    ctaText: '#09111E',
  },
  {
    id: 'cream-editorial',
    name: 'Marfil Editorial & Tinta',
    bg: '#F5F0E8',
    surface: '#FFFFFF',
    text: '#141414',
    muted: '#57534E',
    accent: '#9A6B2F',
    ctaText: '#F5F0E8',
  },
];

export const BUILDER_STYLE_PRESETS: {
  id: BuilderStylePreset;
  name: string;
  description: string;
  radiusPx: number;
  headingFont: string;
  heroAlign: 'left' | 'center';
}[] = [
  {
    id: 'dark-studio',
    name: 'Dark Studio Premium',
    description: 'Tipografía geométrica audaz y tarjetas con contraste alto',
    radiusPx: 16,
    headingFont: "'Montserrat', sans-serif",
    heroAlign: 'left',
  },
  {
    id: 'editorial',
    name: 'Editorial Corporativa',
    description: 'Titulares serif elegantes para consultoría, turismo o servicios',
    radiusPx: 12,
    headingFont: "'Fraunces', Georgia, serif",
    heroAlign: 'center',
  },
  {
    id: 'direct-conversion',
    name: 'Conversión Directa',
    description: 'Bloques compactos centrados en acción inmediata por WhatsApp',
    radiusPx: 10,
    headingFont: "'Montserrat', sans-serif",
    heroAlign: 'left',
  },
  {
    id: 'boutique',
    name: 'Boutique & Bienestar',
    description: 'Bordes amplios, aire visual y tono cercano de alto valor percibido',
    radiusPx: 24,
    headingFont: "'Fraunces', Georgia, serif",
    heroAlign: 'center',
  },
];

export const BUILDER_PRESETS: { id: string; label: string; config: BuilderConfig }[] = [
  {
    id: 'servicios-locales',
    label: 'Servicios locales (Barbería / Clínica / Taller)',
    config: {
      title: 'Estudio & Servicio Local',
      industry: 'Servicios locales',
      presetId: 'servicios-locales',
      paletteId: 'gold-obsidian',
      stylePreset: 'dark-studio',
      bgAsset: '/assets/backgrounds/bg-hero.jpg',
      headline: 'Reserva tu cita en 30 segundos y evita esperas innecesarias',
      subheadline: 'Atención puntual, diagnóstico claro desde el inicio y seguimiento directo por WhatsApp.',
      ctaText: 'Agendar mi cita ahora',
      whatsappNumber: '573002810671',
      priceLabel: 'Primera valoración incluida',
      guaranteeText: 'Si no quedas satisfecho con el resultado, ajustamos el servicio sin costo adicional.',
      benefits: [
        'Confirmación inmediata y recordatorio automático por WhatsApp',
        'Precios claros antes de empezar el servicio',
        'Garantía escrita de satisfacción en cada trabajo',
      ],
    },
  },
  {
    id: 'producto-fisico',
    label: 'Producto físico (Tienda / Calzado / Alimentos)',
    config: {
      title: 'Colección Artesanal',
      industry: 'Producto físico',
      presetId: 'producto-fisico',
      paletteId: 'terracota-charcoal',
      stylePreset: 'direct-conversion',
      bgAsset: '/assets/backgrounds/bg-pricing-gold.jpg',
      headline: 'Calidad que se nota al tacto, directo a tu puerta en 24 horas',
      subheadline: 'Pide tu referencia favorita por WhatsApp con asesoría de talla o sabor y paga al recibir.',
      ctaText: 'Pedir por WhatsApp',
      whatsappNumber: '573002810671',
      priceLabel: 'Envío gratis llevando 2 unidades',
      guaranteeText: 'Cambio sin costo en 7 días si la talla o presentación no es lo que esperabas.',
      benefits: [
        'Pago contra entrega disponible en zona metropolitana',
        'Fotos reales sin filtros antes de despachar tu pedido',
        'Asesoría directa por WhatsApp para elegir la mejor opción',
      ],
    },
  },
  {
    id: 'profesional-b2b',
    label: 'Profesional / Consultoría / Hospitalidad',
    config: {
      title: 'Firma Especializada',
      industry: 'Servicios profesionales',
      presetId: 'profesional-b2b',
      paletteId: 'bosque-brasa',
      stylePreset: 'editorial',
      bgAsset: '/assets/backgrounds/bg-hero-mesh.jpg',
      headline: 'Resuelve tu caso con estrategia clara y acompañamiento real',
      subheadline: 'Diagnóstico inicial concreto, ruta paso a paso y comunicación directa sin intermediarios.',
      ctaText: 'Solicitar evaluación inicial',
      whatsappNumber: '573002810671',
      priceLabel: 'Evaluación inicial bajo agenda',
      guaranteeText: 'Alcance y honorarios definidos por escrito antes de iniciar cualquier gestión.',
      benefits: [
        'Revisión estructurada de tu situación actual en menos de 48 horas',
        'Plan ejecutable con responsables, fechas y entregables claros',
        'Canal directo con el especialista a cargo de tu cuenta',
      ],
    },
  },
];

export const BRAND_BACKGROUNDS = [
  { id: 'bg-hero-mesh', label: 'Malla Dorada', path: '/assets/backgrounds/bg-hero-mesh.jpg' },
  { id: 'bg-hero', label: 'Hero Obsidiana', path: '/assets/backgrounds/bg-hero.jpg' },
  { id: 'bg-pricing-gold', label: 'Oro Cálido', path: '/assets/backgrounds/bg-pricing-gold.jpg' },
  { id: 'bg-tension', label: 'Tensión Brasa', path: '/assets/backgrounds/bg-tension.jpg' },
];

export function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeWhatsAppNumber(phone: string): string {
  const digits = phone.replace(/[^0-9]/g, '');
  return digits.length >= 7 ? digits : '573002810671';
}

export function sanitizeCtaHref(phone: string, title: string): string {
  const cleanPhone = sanitizeWhatsAppNumber(phone);
  const msg = `Hola, quiero información sobre ${title}`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
}

export function generateLandingHtml(config: BuilderConfig): string {
  const palette = BUILDER_PALETTES.find((p) => p.id === config.paletteId) || BUILDER_PALETTES[0];
  const stylePreset =
    BUILDER_STYLE_PRESETS.find((s) => s.id === (config.stylePreset || 'dark-studio')) ||
    BUILDER_STYLE_PRESETS[0];

  const safeTitle = escapeHtml(config.title || 'Mi Negocio');
  const safeIndustry = escapeHtml(config.industry || 'Negocio Local');
  const safeHeadline = escapeHtml(config.headline || 'Tu solución clara aquí');
  const safeSub = escapeHtml(config.subheadline || '');
  const safeCta = escapeHtml(config.ctaText || 'Escríbenos por WhatsApp');
  const safePrice = escapeHtml(config.priceLabel || '');
  const safeGuarantee = escapeHtml(config.guaranteeText || '');
  const waHref = sanitizeCtaHref(config.whatsappNumber, config.title || 'tu oferta');
  const safeBenefits = (config.benefits || [])
    .filter((b) => b.trim().length > 0)
    .slice(0, 6)
    .map((b) => `<li>${escapeHtml(b)}</li>`)
    .join('\n          ');

  const bgMoodMap: Record<string, string> = {
    '/assets/backgrounds/bg-hero-mesh.jpg': 'radial-gradient(ellipse at top right, rgba(200,164,92,0.18), transparent 60%)',
    '/assets/backgrounds/bg-hero.jpg': 'radial-gradient(ellipse at top, rgba(200,164,92,0.14), transparent 65%)',
    '/assets/backgrounds/bg-pricing-gold.jpg': 'radial-gradient(circle at 50% 25%, rgba(212,154,69,0.22), transparent 60%)',
    '/assets/backgrounds/bg-tension.jpg': 'radial-gradient(ellipse at top, rgba(232,93,58,0.18), transparent 62%)',
  };
  const heroBgAura = bgMoodMap[config.bgAsset] || bgMoodMap['/assets/backgrounds/bg-hero.jpg'];
  const isCentered = stylePreset.heroAlign === 'center';

  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle} — Página de Ventas</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:ital,opsz,wght@0,9..144,600;1,9..144,600&family=Montserrat:wght@700;800&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'DM Sans', system-ui, sans-serif;
      background: ${heroBgAura}, ${palette.bg};
      color: ${palette.text};
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    .wrap { max-width: 920px; margin: 0 auto; padding: 0 24px; }
    header {
      padding: 20px 0;
      border-bottom: 1px solid rgba(255,255,255,0.08);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .brand { font-family: ${stylePreset.headingFont}; font-weight: 800; font-size: 1.05rem; letter-spacing: -0.02em; }
    .eyebrow { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.16em; color: ${palette.accent}; font-weight: 700; margin-bottom: 14px; }
    .hero { padding: 72px 0 56px; border-bottom: 1px solid rgba(255,255,255,0.08); text-align: ${isCentered ? 'center' : 'left'}; }
    h1 { font-family: ${stylePreset.headingFont}; font-weight: 800; font-size: clamp(2rem, 5vw, 3.25rem); line-height: 1.1; max-width: ${isCentered ? '16ch' : '18ch'}; margin: ${isCentered ? '0 auto 20px' : '0 0 20px'}; }
    .sub { font-size: 1.1rem; color: ${palette.muted}; max-width: 58ch; margin: ${isCentered ? '0 auto 32px' : '0 0 32px'}; }
    .btn {
      display: inline-block;
      background: ${palette.accent};
      color: ${palette.ctaText};
      font-family: 'Montserrat', sans-serif;
      font-weight: 700;
      padding: 15px 28px;
      border-radius: ${Math.max(8, Math.round(stylePreset.radiusPx * 0.65))}px;
      text-decoration: none;
      transition: transform 0.18s ease, opacity 0.18s ease;
    }
    .btn:hover { transform: translateY(-2px); opacity: 0.92; }
    .section { padding: 56px 0; border-bottom: 1px solid rgba(255,255,255,0.08); }
    .card {
      background: ${palette.surface};
      border: 1px solid rgba(200,164,92,0.22);
      border-radius: ${stylePreset.radiusPx}px;
      padding: 28px;
    }
    h2 { font-family: ${stylePreset.headingFont}; font-weight: 700; font-size: 1.5rem; margin-bottom: 16px; }
    ul { list-style: none; display: grid; gap: 14px; }
    li { padding-left: 20px; position: relative; color: ${palette.text}; }
    li::before { content: "→"; position: absolute; left: 0; color: ${palette.accent}; font-weight: 700; }
    .price-box { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px; }
    .price-tag { font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.4rem; color: ${palette.accent}; }
    .guarantee { margin-top: 14px; font-size: 0.92rem; color: ${palette.muted}; }
    footer { padding: 32px 0; text-align: center; font-size: 0.85rem; color: ${palette.muted}; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <span class="brand">${safeTitle}</span>
      <span style="font-size:0.82rem;color:${palette.muted}">${safeIndustry}</span>
    </header>

    <section class="hero">
      <div class="eyebrow">${safeIndustry}</div>
      <h1>${safeHeadline}</h1>
      <p class="sub">${safeSub}</p>
      <a class="btn" href="${waHref}" target="_blank" rel="noopener noreferrer">${safeCta} →</a>
    </section>

    <section class="section">
      <div class="card">
        <div class="eyebrow">Qué incluye tu solución</div>
        <h2>Diseñado para responder dudas y cerrar por WhatsApp</h2>
        <ul>
          ${safeBenefits || '<li>Atención directa sin intermediarios</li>'}
        </ul>
      </div>
    </section>

    <section class="section">
      <div class="card price-box">
        <div>
          <div class="eyebrow">Siguiente paso</div>
          <div class="price-tag">${safePrice || 'Cotización directa hoy'}</div>
          ${safeGuarantee ? `<p class="guarantee">${safeGuarantee}</p>` : ''}
        </div>
        <a class="btn" href="${waHref}" target="_blank" rel="noopener noreferrer">${safeCta} →</a>
      </div>
    </section>

    <footer>
      ${safeTitle} · Página de Ventas
    </footer>
  </div>
</body>
</html>`;
}
