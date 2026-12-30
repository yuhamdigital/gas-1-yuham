import type { PortfolioDemo } from '../types/yuham';

/**
 * Los 12 ejemplos reales servidos desde /public/demo/<file>
 * Cada previewImage apunta a su captura real en /assets/capturas/
 */
export const PORTFOLIO_DEMOS: PortfolioDemo[] = [
  {
    id: 'demo-1',
    number: 1,
    slug: 'zapateria-paso-firme',
    file: '1-zapateria-paso-firme.html',
    business: 'Zapatería — Paso Firme',
    sector: 'Calzado y Producto Físico',
    category: 'productos',
    product: 'Botas Atelier 03 (cuero curtido vegetal) — $189',
    styleLabel: 'Sneaker Culture + Editorial',
    differentiator: 'Galería 4 ángulos, selector de tallas interactivo y compra por WhatsApp',
    featuredInLanding: true,
    previewImage: '/assets/yuham-v1/demos/demo-01.webp',
    accentHex: '#C8A45C',
  },
  {
    id: 'demo-2',
    number: 2,
    slug: 'cafeteria-tostado-a-mano',
    file: '2-cafeteria-tostado-a-mano.html',
    business: 'Cafetería — Tostado a Mano',
    sector: 'Gastronomía y Local',
    category: 'productos',
    product: 'Cold Brew de 18 horas — $4.50',
    styleLabel: 'Coffee Third Wave',
    differentiator: 'Vapor animado CSS, reloj 18h en loop y textura artesanal',
    featuredInLanding: true,
    previewImage: '/assets/yuham-v1/demos/demo-02.webp',
    accentHex: '#D49A6A',
  },
  {
    id: 'demo-3',
    number: 3,
    slug: 'food-truck-brasa-callejera',
    file: '3-food-truck-brasa-callejera.html',
    business: 'Food Truck — Brasa Callejera',
    sector: 'Comida Urbana y Eventos',
    category: 'productos',
    product: 'Smash Burger Doble 260°C — $8.50',
    styleLabel: 'Food Truck Urban + Bold',
    differentiator: 'Horario semanal inteligente por día y pestañas pedido o evento privado',
    featuredInLanding: true,
    previewImage: '/assets/yuham-v1/demos/demo-03.webp',
    accentHex: '#E85D3A',
  },
  {
    id: 'demo-4',
    number: 4,
    slug: 'pizzeria-forno-vivo',
    file: '4-pizzeria-forno-vivo.html',
    business: 'Pizzería — Forno Vivo',
    sector: 'Restaurantes',
    category: 'productos',
    product: 'Margherita al horno de leña 90s / 450°C — $9',
    styleLabel: 'Pizza Craftsmanship',
    differentiator: 'Temporizador 90s animado, sello artesanal y cálculo dinámico de pedido',
    featuredInLanding: false,
    previewImage: '/assets/yuham-v1/demos/demo-04.webp',
    accentHex: '#E06D3B',
  },
  {
    id: 'demo-5',
    number: 5,
    slug: 'fruteria-raiz-fresca',
    file: '5-fruteria-raiz-fresca.html',
    business: 'Frutería — Raíz Fresca',
    sector: 'Salud y Alimentos',
    category: 'productos',
    product: 'Jugo Verde Detox Cold-Pressed — $5.50',
    styleLabel: 'Eco Natural Organic',
    differentiator: 'Gota animada, selección de ingredientes y resumen instantáneo a WhatsApp',
    featuredInLanding: false,
    previewImage: '/assets/yuham-v1/demos/demo-05.webp',
    accentHex: '#52B788',
  },
  {
    id: 'demo-6',
    number: 6,
    slug: 'abogado-vera-legal',
    file: '6-abogado-vera-legal.html',
    business: 'Abogado — Vera Legal',
    sector: 'Servicios Profesionales',
    category: 'servicios',
    product: 'Defensa Laboral — No pagas si no ganas',
    styleLabel: 'Profesional Legal Dark',
    differentiator: 'Bloques Antes / Sesión / Después y garantía de resultado como hook',
    featuredInLanding: false,
    previewImage: '/assets/yuham-v1/demos/demo-06.webp',
    accentHex: '#C8A45C',
  },
  {
    id: 'demo-7',
    number: 7,
    slug: 'tequenos-la-esquina',
    file: '7-tequenos-la-esquina.html',
    business: 'Tequeños — La Esquina',
    sector: 'Alimentos Empacados',
    category: 'productos',
    product: 'Pack Familiar 50 tequeños — $15 (3 packs = envío gratis)',
    styleLabel: 'Bakery Artisan',
    differentiator: 'Comparativa de 3 combos destacando el pack estrella con cierre directo',
    featuredInLanding: false,
    previewImage: '/assets/yuham-v1/demos/demo-07.webp',
    accentHex: '#E8B84B',
  },
  {
    id: 'demo-8',
    number: 8,
    slug: 'coach-claridad',
    file: '8-coach-claridad.html',
    business: 'Coach — Claridad Estratégica',
    sector: 'Consultoría y B2B',
    category: 'servicios',
    product: 'Sesión de Claridad Estratégica 90 min',
    styleLabel: 'Dark Mode Premium B2B',
    differentiator: 'Posicionamiento premium, contadores animados y garantía directa',
    featuredInLanding: true,
    previewImage: '/assets/yuham-v1/demos/demo-08.webp',
    accentHex: '#C8A45C',
  },
  {
    id: 'demo-9',
    number: 9,
    slug: 'taller-mecanico',
    file: '9-taller-mecanico.html',
    business: 'Taller Mecánico — Motor Fino',
    sector: 'Automotriz',
    category: 'servicios',
    product: 'Diagnóstico + Cambio de Aceite Premium — $49',
    styleLabel: 'Dark Industrial',
    differentiator: 'Regla técnica visual, caja fija de conversión y pilares de garantía',
    featuredInLanding: false,
    previewImage: '/assets/yuham-v1/demos/demo-09.webp',
    accentHex: '#E85D3A',
  },
  {
    id: 'demo-10',
    number: 10,
    slug: 'repuestos-industriales',
    file: '10-repuestos-industriales.html',
    business: 'Repuestos Industriales — Forja',
    sector: 'Industria y B2B',
    category: 'productos',
    product: 'Kit de Mantenimiento Preventivo — $299',
    styleLabel: 'Mono-Accent Corporate',
    differentiator: 'Sello técnico giratorio SVG, retícula blueprint y ficha de planta',
    featuredInLanding: false,
    previewImage: '/assets/yuham-v1/demos/demo-10.webp',
    accentHex: '#C8A45C',
  },
  {
    id: 'demo-11',
    number: 11,
    slug: 'tattoo-studio-black-work',
    file: '11-tattoo-studio-black-work.html',
    business: 'Tattoo Studio — Nocturne',
    sector: 'Estudio Creativo',
    category: 'servicios',
    product: 'Sesión Black Work personalizada',
    styleLabel: 'Dark Mode Editorial',
    differentiator: 'Grilla asimétrica artística, textura dotwork y reserva directa por chat',
    featuredInLanding: false,
    previewImage: '/assets/yuham-v1/demos/demo-11.webp',
    accentHex: '#F5F0E8',
  },
  {
    id: 'demo-12',
    number: 12,
    slug: 'niebla-brasa-cabanas',
    file: '12-niebla-brasa-cabanas.html',
    business: 'Niebla & Brasa — Refugio de Montaña',
    sector: 'Hospitalidad & Turismo',
    category: 'servicios',
    product: 'Cabañas de montaña a 2.840 m.s.n.m. — Reserva directa',
    styleLabel: 'Editorial Wabi-Sabi + Motion',
    differentiator: 'Barra de progreso, timeline interactivo, partículas suaves y selección de cabaña',
    featuredInLanding: true,
    previewImage: '/assets/yuham-v1/demos/demo-12.webp',
    accentHex: '#FF7A3D',
  },
];

export interface CustomSystemCase {
  id: string;
  tag: string;
  title: string;
  sector: string;
  summary: string;
  modules: string[];
  accentColor: string;
  metricsLabel: string;
  videoUrl: string;
  videoDuration: string;
  previewMock: {
    header: string;
    columns: string[];
    rows: string[][];
  };
}

/**
 * Casos reales de sistemas a medida con datos 100% anonimizados (cero nombres reales de terceros)
 */
export const CUSTOM_SYSTEM_SHOWCASES: CustomSystemCase[] = [
  {
    id: 'sys-b2b-procura',
    tag: 'SISTEMA B2B & PROCURA',
    title: 'Catálogo Técnico + Gestión de Cotizaciones Industriales',
    sector: 'Ingeniería, Calderas y Suministros',
    summary:
      'Plataforma privada con ficha técnica por repuesto, solicitud multi-ítem en línea, cálculo automático de disponibilidad y trazabilidad de cotizaciones emitidas.',
    modules: ['Catálogo filtrable por especificación', 'Generador de cotización PDF/WhatsApp', 'Control de clientes B2B'],
    accentColor: '#3B82F6',
    metricsLabel: 'Cotizaciones en < 3 min',
    videoUrl: 'https://assets.yuham.digital/referencias/sistema_b2b_procura/DEMO-SISTEMA_B2B_PROCURA.mp4',
    videoDuration: 'Demo interactiva MP4',
    previewMock: {
      header: 'Procura & Repuestos · Panel Operativo',
      columns: ['Código', 'Solicitud', 'Estado', 'Entrega'],
      rows: [
        ['COT-408', 'Juntas espirometálicas ANSI 150', 'Aprobada', '24h'],
        ['COT-409', 'Kit mantenimiento quemador', 'En revisión', '48h'],
        ['COT-410', 'Válvulas de control vapor', 'Despachada', 'Cerrada'],
      ],
    },
  },
  {
    id: 'sys-crm-omnichannel',
    tag: 'CRM + WHATSAPP CLOUD API',
    title: 'Bandeja Comercial + Embudo Kanban + Mapa de Prospectos',
    sector: 'Equipos de Ventas y Servicios B2B/B2C',
    summary:
      'Sistema centralizado donde cada conversación de WhatsApp entra directo a un tablero Kanban por etapa comercial, con etiquetas, notas de seguimiento y métricas de cierre.',
    modules: ['Tablero Kanban de oportunidades', 'Bandeja unificada con historial', 'Dashboard de tasas de respuesta'],
    accentColor: '#C8A45C',
    metricsLabel: '0 chats sin seguimiento',
    videoUrl: 'https://assets.yuham.digital/referencias/crm_whatsapp_cloud_api/DEMO_CRM_WHATSAPP%2BWHATSAPP%20CLOUD%20API.mp4',
    videoDuration: 'Demo WhatsApp Cloud API',
    previewMock: {
      header: 'Embudo Comercial · Pipeline Activo',
      columns: ['Lead Demo', 'Origen', 'Etapa', 'Seguimiento'],
      rows: [
        ['Comercializadora Norte', 'Meta Ads', 'Propuesta enviada', 'Hoy 15:00'],
        ['Clínica Salud Plena', 'QR Flyer', 'Calificado', 'Mañana 10:00'],
        ['Grupo Constructor Sur', 'Web Landing', 'Cierre ganado', 'Activo'],
      ],
    },
  },
  {
    id: 'sys-ops-checklist',
    tag: 'CONTROL OPERATIVO DIARIO',
    title: 'Portal de Rutinas Diarias, Entregables y Métricas de Equipo',
    sector: 'Operaciones y Agencias de Servicio',
    summary:
      'Aplicación práctica para asignar tareas recurrentes, medir cumplimiento por turno, bloquear olvidos en entregables críticos y reportar avances diarios.',
    modules: ['Checklists diarios por rol', 'Porcentaje de avance en tiempo real', 'Historial semanal exportable'],
    accentColor: '#10B981',
    metricsLabel: '100% visibilidad diaria',
    videoUrl: 'https://assets.yuham.digital/referencias/control_operativo_diario/DEMO_Control_operativo_diario.mp4',
    videoDuration: 'Demo Control Operativo',
    previewMock: {
      header: 'Control de Turno · Cumplimiento Operativo',
      columns: ['Proceso', 'Responsable', 'Avance', 'Estado'],
      rows: [
        ['Seguimiento prospectos 24h', 'Equipo Ventas', '8/8', 'Completado'],
        ['Revisión pedidos pendientes', 'Operaciones', '12/14', 'En curso'],
        ['Cierre de caja diario', 'Administración', '1/1', 'Verificado'],
      ],
    },
  },
];
