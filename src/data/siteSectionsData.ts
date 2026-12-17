import type { AppRoute } from '../types/yuham';

export interface AnonymizedCaseItem {
  id: string;
  number: string;
  sector: string;
  statement: string;
  impactDetail: string;
  image: string;
  imageAlt: string;
  isPending?: boolean;
}

export interface InteractiveCategoryItem {
  id: 'landing' | 'servicios' | 'sistemas';
  title: string;
  eyebrow: string;
  summary: string;
  defaultImage: string;
  hoverImage: string;
  targetRoute: AppRoute;
  options: {
    label: string;
    detail: string;
    route?: AppRoute;
    demoSlug?: string;
    whatsappMessage?: string;
  }[];
}

export interface AdsExperienceNiche {
  id: string;
  niche: string;
  scope: string;
  execution: string;
  outcome: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

/**
 * 3 casos reales anonimizados (cero nombres ni testimonios inventados).
 */
export const REAL_ANONYMIZED_CASES: AnonymizedCaseItem[] = [
  {
    id: 'caso-repuestos-industriales',
    number: 'CASO 01',
    sector: 'Repuestos Industriales',
    statement:
      'A un negocio de repuestos industriales le hicimos una página enfocada en su catálogo técnico que le mejoró resultados y ordenó las solicitudes de cotización.',
    impactDetail:
      'Pasó de recibir consultas sueltas sin referencia a solicitudes filtradas por pieza, aplicación y cantidad directo por WhatsApp.',
    image: '/src/assets/images/case_repuestos_industriales_1796557025140.jpg',
    imageAlt: 'Válvulas y repuestos industriales junto a catálogo técnico digital',
  },
  {
    id: 'caso-asesoria-administrativa',
    number: 'CASO 02',
    sector: 'Asesoría Administrativa',
    statement:
      'A un negocio de asesoría administrativa le hicimos una página que explica claramente sus planes y filtra prospectos, mejorando sus resultados comerciales.',
    impactDetail:
      'Redujo preguntas repetitivas de curiosos sin presupuesto y concentró las conversaciones en empresas listas para contratar acompañamiento mensual.',
    image: '/src/assets/images/case_asesoria_admin_1796557026006.jpg',
    imageAlt: 'Escritorio ejecutivo de asesoría administrativa con análisis de flujo',
  },
  {
    id: 'caso-pendiente',
    number: 'CASO 03',
    sector: 'Pendiente de definir',
    statement:
      'Próximo caso real documentado en preparación [pendiente de definir]. Se publicará únicamente cuando el siguiente proyecto cierre métricas verificadas.',
    impactDetail:
      'No inventamos testimonios ni nombres falsos: si quieres referencias en tu sector antes de decidir, revisa nuestros demos vivos o consúltanos por WhatsApp.',
    image: '/src/assets/images/section_strategy_desk_1796557028206.jpg',
    imageAlt: 'Mesa de estrategia preparando documentación de nuevos casos reales',
    isPending: true,
  },
];

/**
 * Selector interactivo de 3 categorías (reemplaza el listado amontonado de nichos).
 */
export const INTERACTIVE_CATEGORIES: InteractiveCategoryItem[] = [
  {
    id: 'landing',
    title: 'Landing de alta conversión',
    eyebrow: '01 · Páginas que cierran',
    summary: 'Estructura diseñada para transformar visitas en mensajes listos para comprar en WhatsApp.',
    defaultImage: '/src/assets/images/cat_landing_conversion_1796557027637.jpg',
    hoverImage: '/assets/capturas/demo-12.png',
    targetRoute: 'landing',
    options: [
      {
        label: 'Ver páginas para productos físicos',
        detail: 'Catálogo claro, prueba visual y pedido en un clic.',
        route: 'demo',
      },
      {
        label: 'Explorar ejemplo destacado: Niebla & Brasa',
        detail: 'Diseño editorial con selección de reserva en vivo.',
        demoSlug: 'niebla-brasa-cabanas',
      },
      {
        label: 'Conocer alcance, tiempos y tarifa',
        detail: 'Lista en 4 días con garantía y ronda de ajustes.',
        route: 'landing',
      },
    ],
  },
  {
    id: 'servicios',
    title: 'Servicios',
    eyebrow: '02 · Anuncios & Agenda',
    summary: 'Pauta en Meta/TikTok y embudos de agenda para negocios que venden citas, asesorías o atención local.',
    defaultImage: '/src/assets/images/case_asesoria_admin_1796557026006.jpg',
    hoverImage: '/src/assets/images/ads_creative_studio_1796557026691.jpg',
    targetRoute: 'anuncios',
    options: [
      {
        label: 'Gestión de anuncios en Meta & TikTok',
        detail: 'Campañas estructuradas, guiones y optimización semanal.',
        route: 'anuncios',
      },
      {
        label: 'Ver landings de servicios reales',
        detail: 'Clínicas, asesorías, estética, turismo y talleres.',
        route: 'demo',
      },
      {
        label: 'Diagnóstico gratuito en 2 minutos',
        detail: 'Detecta si hoy te falta tráfico, mensaje o cierre.',
        route: 'diagnostico',
      },
    ],
  },
  {
    id: 'sistemas',
    title: 'Sistemas',
    eyebrow: '03 · Control Operativo',
    summary: 'Herramientas a medida para pedidos, inventario, cotizaciones, CRM en WhatsApp y operación diaria.',
    defaultImage: '/src/assets/images/sys_tiendas_retail_1796502194537.jpg',
    hoverImage: '/src/assets/images/sys_profesionales_b2b_1796502196690.jpg',
    targetRoute: 'sistemas',
    options: [
      {
        label: 'Ver demos en video (Procura, CRM y Control Diario)',
        detail: 'Software real operando en pantalla sin adornos.',
        route: 'sistemas',
      },
      {
        label: 'Explorar soluciones por tipo de negocio',
        detail: 'Desde tiendas y pollerías hasta talleres e inmobiliarias.',
        route: 'sistemas',
      },
      {
        label: 'Solicitar auditoría operativa gratis',
        detail: 'Revisamos tu flujo antes de cotizar una sola pantalla.',
        whatsappMessage:
          'Hola, quiero evaluar un sistema a medida para ordenar la operación de mi negocio.',
      },
    ],
  },
];

/**
 * Experiencia real manejando pauta pagada por nicho (Regla 6).
 */
export const ADS_REAL_EXPERIENCE: AdsExperienceNiche[] = [
  {
    id: 'inmobiliarias',
    niche: 'Inmobiliarias (varios tipos de inmuebles)',
    scope: 'Proyectos en planos, apartamentos, casas, locales y terrenos.',
    execution:
      'Segmentación por zona y capacidad de compra + formularios/WhatsApp que filtran si buscan vivir o invertir antes de pasar al asesor.',
    outcome: 'Menos curiosos pidiendo solo precios y más citas reales para visitar propiedades.',
  },
  {
    id: 'polleria',
    niche: 'Pollería y gastronomía local',
    scope: 'Combos familiares, entregas a domicilio y tráfico de fin de semana.',
    execution:
      'Anuncios cortos con foco visual del plato y geolocalización por radio cercano, activos en las horas previas al almuerzo y cena.',
    outcome: 'Pedidos directos al WhatsApp sin depender únicamente de comisiones altas de apps externas.',
  },
  {
    id: 'repuestos-industriales',
    niche: 'Repuestos industriales B2B',
    scope: 'Suministros técnicos, válvulas, componentes y mantenimiento de planta.',
    execution:
      'Campañas con enfoque en disponibilidad, referencia técnica exacta y atención ágil para jefes de mantenimiento y compras.',
    outcome: 'Solicitudes de cotización con especificación clara en lugar de mensajes genéricos.',
  },
  {
    id: 'servicios-comercio',
    niche: 'Asesorías y comercios especializados',
    scope: 'Consultoría administrativa, estética, clínicas y tiendas con ticket medio-alto.',
    execution:
      'Prueba comparativa de 3 ángulos creativos (dolor, autoridad y demostración) conectada a una landing que responde objeciones.',
    outcome: 'Costo por conversación controlada y lectura semanal clara de qué anuncio trae clientes.',
  },
];

export const MOTIVATIONAL_QUOTES: Record<
  'hub' | 'landing' | 'anuncios' | 'sistemas' | 'portfolio',
  { quote: string; kicker: string }
> = {
  hub: {
    kicker: 'Principio de crecimiento',
    quote:
      'Cuando tu oferta está clara y tu proceso responde rápido, vender deja de sentirse como insistir y se vuelve un flujo natural.',
  },
  landing: {
    kicker: 'Mentalidad de conversión',
    quote:
      'Una página bien estructurada trabaja por tu negocio las 24 horas: resuelve dudas antes del chat y filtra a quien sí quiere comprar.',
  },
  anuncios: {
    kicker: 'Disciplina de pauta',
    quote:
      'Invertir en anuncios no es suerte: es medir qué mensaje detiene a tu cliente ideal y darle una puerta clara hacia tu WhatsApp.',
  },
  sistemas: {
    kicker: 'Orden antes de escalar',
    quote:
      'Más ventas sobre el caos solo multiplican el estrés; el sistema correcto convierte el crecimiento diario en tranquilidad operativa.',
  },
  portfolio: {
    kicker: 'Trabajo visible',
    quote:
      'Cada sector tiene su propio lenguaje: adaptamos el diseño, el ritmo y la prueba visual a lo que tu cliente necesita ver para confiar.',
  },
};

export const PAGE_FAQS: Record<'hub' | 'landing' | 'anuncios' | 'sistemas' | 'demo', FaqEntry[]> = {
  hub: [
    {
      question: '¿Por dónde empiezo si todavía no sé si necesito página, anuncios o sistema?',
      answer:
        'Haz primero el Diagnóstico gratuito de 2 minutos. Te muestra en qué punto se frena tu venta hoy y cuál es la primera pieza que más retorno te dará este mes.',
    },
    {
      question: '¿Qué hace el botón "Agente de WhatsApp"?',
      answer:
        'Te conecta directo con nuestro canal de atención en WhatsApp con un mensaje ya listo para orientarte según tu giro, mostrarte referencias reales y responder dudas sin formularios largos.',
    },
    {
      question: '¿Trabajan solo en un país o con distintos mercados?',
      answer:
        'Trabajamos 100% remoto con negocios en Latinoamérica, Estados Unidos y España, adaptando textos, horarios de atención, monedas y flujos comerciales a tu ciudad.',
    },
  ],
  landing: [
    {
      question: '¿Cuánto tarda en quedar lista mi página de alta conversión?',
      answer:
        'Ves una primera versión funcional en 3 días hábiles y publicamos la versión final ajustada en 4 días después de definir tu oferta y material base.',
    },
    {
      question: '¿La página incluye hosting o dominio o qué necesito para publicarla?',
      answer:
        'Te entregamos el paquete listo para publicar (compatible con alojamiento gratuito como Netlify) y te guiamos paso a paso para conectarlo a tu dominio o enlace comercial.',
    },
    {
      question: '¿Por qué solo dejan "Previsualizar" en los ejemplos del portafolio?',
      answer:
        'Para que compares rápido cómo luce cada industria en móvil y escritorio sin salirte del sitio ni esperar pestañas externas lentas.',
    },
  ],
  anuncios: [
    {
      question: '¿El costo de la gestión mensual incluye el presupuesto de Meta o TikTok?',
      answer:
        'No. La inversión publicitaria la pagas directamente desde tu propia cuenta de anuncios para conservar el 100% del control y tus datos. Nuestro honorario cubre estrategia, estructura, guiones y optimización semanal.',
    },
    {
      question: '¿Con cuánto presupuesto diario se recomienda empezar?',
      answer:
        'Según tu ciudad y ticket promedio, solemos iniciar con pruebas controladas que permitan comparar 2 o 3 anuncios reales en los primeros 7 días antes de escalar el ganador.',
    },
    {
      question: '¿Qué diferencia hay frente a darle al botón "Promocionar publicación"?',
      answer:
        'El botón rápido busca interacciones baratas. Desde el Administrador de Anuncios segmentamos por intención, excluimos curiosos, probamos varios ganchos y medimos mensajes reales a WhatsApp o landing.',
    },
  ],
  sistemas: [
    {
      question: '¿Por qué no publican un precio fijo para los sistemas a medida?',
      answer:
        'Porque cada negocio opera distinto: no cuesta lo mismo un catálogo técnico de cotizaciones que un CRM multicanal o un tablero de control operativo. Auditamos tu flujo gratis primero y te entregamos alcance cerrado.',
    },
    {
      question: '¿Los videos que muestran son de clientes reales con sus datos?',
      answer:
        'Los flujos y pantallas corresponden a herramientas reales que hemos construido, pero todos los nombres de empresas, contactos y montos visibles en el sitio están anonimizados por privacidad.',
    },
    {
      question: '¿El sistema funciona desde el celular además de la computadora?',
      answer:
        'Sí. Diseñamos primero pensando en quién opera desde el teléfono en tienda, calle o bodega, y en cómo revisa gerencia desde escritorio.',
    },
  ],
  demo: [
    {
      question: '¿Puedo ver cómo se adapta un diseño antes de mandar a hacer el mío?',
      answer:
        'Sí. Haz clic en "Previsualizar" en cualquier tarjeta del portafolio para probar la vista en escritorio y celular de cada sector en segundos.',
    },
    {
      question: '¿Mi página será igual a uno de estos ejemplos?',
      answer:
        'No copiamos plantillas idénticas. Usamos estas arquitecturas probadas como punto de partida y personalizamos colores, fotografía, oferta y copy para tu negocio.',
    },
    {
      question: '¿Dónde veo los sistemas administrativos en funcionamiento?',
      answer:
        'Selecciona la categoría "Sistemas" arriba o entra a la sección Sistemas para reproducir los videos demo en vivo y revisar los módulos disponibles.',
    },
  ],
};
