import type {
  AppRoute,
  BottleneckAxis,
  BuilderConfig,
  DiagnosisAnswers,
  DiagnosisFinding,
  DiagnosisPainKey,
  DiagnosisPayload,
  DiagnosisQuestion,
  DiagnosisSuggestedRoute,
} from '../types/yuham';
import { OFFER_PRICING } from '../constants/brand';

/**
 * 8-question upgraded Diagnóstico $47 flow (Section B & C).
 * Recommendations are grounded in YUHAM's 8 value pillars — zero generic
 * Google Business Profile / Google Sites advice.
 */
export const DIAGNOSIS_QUESTIONS: DiagnosisQuestion[] = [
  {
    id: 'rubro',
    topic: 'Rubro',
    label: 'Pregunta 1 de 8',
    title: '¿A qué se dedica tu negocio?',
    subtitle: 'Elige la categoría más cercana para adaptar los hallazgos y las 2 redes ideales.',
    type: 'choice',
    options: [
      { value: 'servicios', title: 'Servicios locales', subtitle: 'estética, salud, talleres, asesorías, mantenimiento, reformas' },
      { value: 'producto', title: 'Producto físico / Tienda', subtitle: 'calzado, ropa, repuestos, gastronomía, distribución' },
      { value: 'online', title: 'Negocio digital / Consultoría', subtitle: 'cursos, coaching, servicios remotos, B2B' },
      { value: 'empezando', title: 'Proyecto nuevo', subtitle: 'estoy definiendo la oferta y quiero salir con base firme' },
    ],
  },
  {
    id: 'ciudad',
    topic: 'Ciudad / Mercado',
    label: 'Pregunta 2 de 8',
    title: '¿En qué ciudad o país vendes principalmente?',
    subtitle: 'Nos ayuda a ajustar la estrategia de anuncios locales o nacionales.',
    type: 'text',
    placeholder: 'Ej: Bogotá, Medellín, Ciudad de México, Madrid...',
  },
  {
    id: 'anos',
    topic: 'Trayectoria',
    label: 'Pregunta 3 de 8',
    title: '¿Cuántos años lleva operando tu negocio?',
    subtitle: 'Un negocio validado necesita optimizar conversión; uno nuevo, foco y oferta clara.',
    type: 'choice',
    options: [
      { value: 'menos_1', title: 'Menos de 1 año', subtitle: 'validando oferta y primeros clientes recurrentes' },
      { value: '1_a_3', title: 'De 1 a 3 años', subtitle: 'ya hay ventas reales, pero falta constancia predecible' },
      { value: 'mas_3', title: 'Más de 3 años', subtitle: 'negocio consolidado que quiere captar más por digital' },
    ],
  },
  {
    id: 'redes',
    topic: 'Web y redes',
    label: 'Pregunta 4 de 8',
    title: '¿Tienes página web o redes sociales activas?',
    subtitle: 'Marca o escribe cuáles usas hoy (ej: Instagram, TikTok, Facebook, web propia).',
    type: 'channels',
    placeholder: 'Ej: Instagram @minegocio, Facebook y WhatsApp (sin web)',
  },
  {
    id: 'vendeWhatsApp',
    topic: 'Canal de cierre',
    label: 'Pregunta 5 de 8',
    title: '¿Actualmente cierras ventas por WhatsApp?',
    subtitle: 'El 80% de los cierres en servicios y tiendas pasan por un chat ágil y bien filtrado.',
    type: 'choice',
    options: [
      { value: 'si_principal', title: 'Sí, es mi canal principal', subtitle: 'la mayoría de clientes escriben y compran por WhatsApp' },
      { value: 'si_aveces', title: 'A veces, sin orden', subtitle: 'respondo consultas ahí pero pierdo seguimiento o tardo' },
      { value: 'no', title: 'Todavía no', subtitle: 'vendo solo en tienda física, llamadas o DMs dispersos' },
    ],
  },
  {
    id: 'presupuestoMensual',
    topic: 'Presupuesto',
    label: 'Pregunta 6 de 8',
    title: '¿Cuál es tu presupuesto mensual aproximado para crecer en digital?',
    subtitle: 'Sin compromiso: esto calibra si te conviene empezar en modo DIY o delegar todo.',
    type: 'choice',
    options: [
      { value: 'menos_100', title: 'Menos de $100 USD / mes', subtitle: 'prioridad absoluta a acciones prácticas y de bajo costo' },
      { value: '100_a_300', title: 'Entre $100 y $300 USD / mes', subtitle: 'listo para landing propia y prueba inicial de anuncios' },
      { value: '300_a_600', title: 'Entre $300 y $600 USD / mes', subtitle: 'capacidad para montar sistema completo y pauta activa' },
      { value: 'mas_600', title: 'Más de $600 USD / mes', subtitle: 'enfocado en escalar captación constante y velocidad' },
    ],
  },
  {
    id: 'dolorHoy',
    topic: 'Dolor principal',
    label: 'Pregunta 7 de 8',
    title: '¿Qué es lo que más te duele HOY?',
    subtitle: 'Elige una opción: define el primer cuello de botella que vamos a destrabar.',
    type: 'choice',
    options: [
      { value: 'nadie_encuentra', title: 'Nadie me encuentra', subtitle: 'pocas personas conocen lo que vendo cada semana' },
      { value: 'no_respondo', title: 'Me escriben y no respondo a tiempo', subtitle: 'se acumulan chats, se enfrían cotizaciones y pierdo cierres' },
      { value: 'no_vende', title: 'Tengo página pero no vende', subtitle: 'entran visitas o preguntan precios y se van sin comprar' },
      { value: 'quiero_anuncios', title: 'Quiero anuncios', subtitle: 'quiero empezar o mejorar campañas en Meta o TikTok sin quemar dinero' },
    ],
  },
  {
    id: 'objetivo6Meses',
    topic: 'Objetivo y datos',
    label: 'Pregunta 8 de 8',
    title: '¿Qué quieres lograr en los próximos 6 meses?',
    subtitle: 'Cuéntanos tu meta y tu oferta estrella para armar tu diagnóstico con hallazgos reales.',
    type: 'final',
    placeholder: 'Ej: Duplicar las citas mensuales y dejar de depender solo del boca a boca',
  },
];

export function generateDiagnosisId(): string {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 7);
  return `diag_${ts}_${rand}`;
}

export function mapPainKeyToAxis(painKey?: DiagnosisPainKey, fallback?: BottleneckAxis): BottleneckAxis {
  if (painKey === 'nadie_encuentra') return 'alcance';
  if (painKey === 'no_respondo') return 'orden';
  if (painKey === 'no_vende') return 'conversion';
  if (painKey === 'quiero_anuncios') return 'contenido';
  return fallback || 'conversion';
}

export function recommendedTwoNetworks(rubro: string = 'servicios', sellsOnWhatsApp: string = 'si_principal'): {
  networks: string;
  reason: string;
} {
  if (rubro === 'producto') {
    return {
      networks: 'Instagram + TikTok',
      reason: 'En venta de productos físicos visuales, el formato corto y las demostraciones en video aceleran la confianza antes del chat.',
    };
  }
  if (sellsOnWhatsApp === 'si_principal' || sellsOnWhatsApp === 'si_aveces') {
    return {
      networks: 'WhatsApp Business + Facebook',
      reason: 'Si cierras por conversación, concentrarte en Facebook + WhatsApp Business con el mismo @usuario evita dispersión y acelera cotizaciones.',
    };
  }
  if (rubro === 'online') {
    return {
      networks: 'Instagram + TikTok',
      reason: 'En servicios digitales o consultoría, educar con casos y resolver dudas en video corto construye autoridad rápida.',
    };
  }
  return {
    networks: 'Facebook + Instagram',
    reason: 'Para servicios locales, Facebook e Instagram con perfiles alineados captan tanto recomendación directa como búsqueda por ciudad.',
  };
}

export const SECTION_C_PILLARS = [
  {
    number: 1,
    title: 'Estrategia de marca (canvas de 1 página)',
    summary: 'Define para quién es tu oferta, qué resultado prometes y por qué elegirte frente a otros.',
    diyTool: 'Canva gratis + prompt simple de posicionamiento',
  },
  {
    number: 2,
    title: 'Branding esencial (logo, paleta y fuentes)',
    summary: 'Identidad limpia y consistente para dejar de improvisar colores distintos en cada publicación.',
    diyTool: 'Canva, Looka (prueba) o Hatchful gratis',
  },
  {
    number: 3,
    title: 'Enfoque en 2 redes clave (mismo @usuario)',
    summary: 'B2C visual → Instagram + TikTok · Ventas por chat → WhatsApp Business + Facebook · Servicios locales → Facebook + Instagram.',
    diyTool: 'Auditoria manual de perfiles',
  },
  {
    number: 4,
    title: 'Perfiles configurados para convertir',
    summary: 'Foto clara con logo, bio «qué haces + para quién + CTA», enlace único a landing/Linktree y horarios de respuesta visibles.',
    diyTool: 'Linktree gratis o tu propia landing',
  },
  {
    number: 5,
    title: 'Contenido creativo que convierte (70-20-10)',
    summary: '3 formatos fijos: resultado/antes-después, duda frecuente y oferta con CTA a WhatsApp (70% valor, 20% confianza, 10% venta).',
    diyTool: 'CapCut + banco de dudas de tus chats',
  },
  {
    number: 6,
    title: 'Página de ventas enfocada en cierre',
    summary: 'Estructura móvil rápida que responde objeciones y lleva directo a WhatsApp antes de pagar un solo dólar en pauta.',
    diyTool: `Carrd ($19/año) para empezar simple · YUHAM landing profesional $${OFFER_PRICING.landingLaunch}`,
  },
  {
    number: 7,
    title: 'Meta Business / TikTok Center + Píxel instalado',
    summary: 'Regla de oro: lanzar anuncios SIN página de ventas ni píxel instalado equivale a quemar presupuesto a ciegas.',
    diyTool: 'Administrador de anuncios Meta / TikTok Ads Manager',
  },
  {
    number: 8,
    title: 'Campaña de mensajes a WhatsApp ($3–5/día × 7 días)',
    summary: 'Optimiza siempre por mensajes recibidos (nunca por clics ni botón Promocionar) para validar tu mejor ángulo creativo.',
    diyTool: 'Meta Ads Manager con objetivo Mensajes',
  },
] as const;

export const AXIS_DATA: Record<
  BottleneckAxis,
  {
    name: string;
    headline: string;
    diagnosisSummary: string;
    costOfInaction: string;
    topThreeActions: { title: string; how: string; order: string }[];
    fullPlan30Days: string[];
  }
> = {
  alcance: {
    name: 'Visibilidad y Posicionamiento',
    headline: 'Tu problema no es la calidad: hoy te ven muy pocas personas indicadas',
    diagnosisSummary:
      'Tu oferta tiene potencial, pero si tu bio no aclara qué resuelves, tu marca no resalta y te dispersas en varias redes, tus clientes no llegan con intención real.',
    costOfInaction:
      'Cada semana sin un mensaje claro y 2 redes consistentes es demanda local que se lleva un competidor más ordenado.',
    topThreeActions: [
      {
        order: 'Prioridad 1 · Estrategia y Branding',
        title: 'Arma tu canvas de 1 página y ordena tu bio',
        how: 'Define «para quién + qué prometo + por qué yo». Usa el mismo @usuario, foto con logo, enlace único y horario de respuesta visible.',
      },
      {
        order: 'Prioridad 2 · 2 Redes Clave',
        title: 'Concentra el 100% en solo 2 redes durante 30 días',
        how: 'Aplica la regla 70-20-10 con 3 formatos fijos: resultado/antes-después, duda frecuente y oferta con CTA directo a WhatsApp.',
      },
      {
        order: 'Prioridad 3 · Página + Anuncios',
        title: 'Conecta tu tráfico a una página de ventas y prueba $3–5/día',
        how: 'Con la landing publicada y el píxel activo, lanza una prueba de 7 días optimizada por mensajes a WhatsApp (nunca por clics).',
      },
    ],
    fullPlan30Days: [
      'Días 1-5: Canvas de posicionamiento de 1 página (para quién, promesa, diferencial) + branding simple (logo, paleta y fuentes).',
      'Días 6-10: Elegir 2 redes con el mismo @usuario y configurar bio clara + enlace único + horarios de respuesta.',
      'Días 11-16: Producir 6 piezas bajo regla 70-20-10 (resultado, duda frecuente y oferta con CTA a WhatsApp).',
      'Días 17-23: Publicar página de ventas enfocada en 1 oferta estrella (Carrd DIY o landing profesional) con píxel instalado.',
      'Días 24-30: Activar campaña inicial de mensajes a WhatsApp ($3–5/día × 7 días) y medir conversaciones calificadas.',
    ],
  },
  conversion: {
    name: 'Conversión y Página de Ventas',
    headline: 'Te ven y preguntan, pero tu ruta actual no cierra ventas',
    diagnosisSummary:
      'Cuando llegan visitas o mensajes sin convertirse en compras, falta claridad en tu página, pruebas visuales reales o un seguimiento disciplinado en WhatsApp.',
    costOfInaction:
      'Cada prospecto que entra y se va sin entender por qué comprarte representa tiempo y dinero perdido en cada publicación.',
    topThreeActions: [
      {
        order: 'Prioridad 1 · Página de Ventas',
        title: 'Convierte tu página en un vendedor directo a WhatsApp',
        how: 'Elimina menús distractores, muestra qué incluye tu oferta, prueba visual real y un botón precargado por producto o servicio.',
      },
      {
        order: 'Prioridad 2 · Posicionamiento',
        title: 'Reescribe tu promesa en 1 página antes de tocar anuncios',
        how: 'Responde en los primeros 5 segundos qué haces, para quién es, qué problema resuelves y el siguiente paso exacto.',
      },
      {
        order: 'Prioridad 3 · Contenido 70-20-10',
        title: 'Publica pruebas de resultado y objeciones resueltas',
        how: 'Usa tus dudas más repetidas de WhatsApp para grabar piezas de confianza que preparen al cliente antes de cotizar.',
      },
    ],
    fullPlan30Days: [
      'Días 1-5: Clarificar oferta estrella en canvas de 1 página (entregables, tiempo, garantía y CTA).',
      'Días 6-12: Montar página de ventas enfocada en conversión con ruta de 1 clic a WhatsApp y píxel de medición.',
      'Días 13-18: Actualizar bio en tus 2 redes principales con link único a tu landing y horarios visibles.',
      'Días 19-24: Grabar 3 formatos fijos (antes/después, duda frecuente y oferta con CTA) bajo regla 70-20-10.',
      'Días 25-30: Optimizar objeciones frecuentes y activar campaña de mensajes ($3–5/día × 7 días) hacia WhatsApp.',
    ],
  },
  contenido: {
    name: 'Anuncios y Creativos que Convierten',
    headline: 'Para anunciar sin quemar dinero, primero prepara página, píxel y creativos',
    diagnosisSummary:
      'Pagar anuncios sin una página de ventas y sin seguimiento instalado encarece cada mensaje. Necesitas la dupla correcta: creativos que detienen el scroll + landing + píxel.',
    costOfInaction:
      'Optimizar campañas por clics o desde el botón Promocionar gasta presupuesto en curiosos que rara vez compran.',
    topThreeActions: [
      {
        order: 'Prioridad 1 · Base Técnica',
        title: 'Configura Meta Business / TikTok Center con píxel en tu landing',
        how: 'Nunca envíes tráfico pagado a un perfil desordenado: instala el píxel en tu página de ventas antes de invertir el primer dólar.',
      },
      {
        order: 'Prioridad 2 · Creativos 70-20-10',
        title: 'Prepara 3 anuncios probados: dolor, resultado y oferta',
        how: 'Combina un video corto de duda frecuente, un caso de antes/después y una oferta clara con llamado directo a WhatsApp.',
      },
      {
        order: 'Prioridad 3 · Prueba Controlada',
        title: 'Lanza mensajes a WhatsApp ($3–5/día × 7 días)',
        how: 'Optimiza por conversaciones iniciadas, no por clics. Revisa el costo por mensaje real después de 7 días completos.',
      },
    ],
    fullPlan30Days: [
      'Días 1-5: Verificar canvas de oferta + identidad visual coherente (logo, paleta y tipografía).',
      'Días 6-12: Publicar página de ventas rápida con botón WhatsApp y píxel de Meta/TikTok funcionando.',
      'Días 13-18: Producir pack de 3 creativos clave (resultado, duda frecuente y oferta directa) en CapCut/Canva.',
      'Días 19-25: Lanzar campaña de mensajes a WhatsApp ($3–5/día × 7 días) optimizada por mensajes recibidos.',
      'Días 26-30: Apagar el anuncio más caro, duplicar el ganador y estructurar seguimiento comercial.',
    ],
  },
  orden: {
    name: 'Atención Ágil y Orden Comercial',
    headline: 'Pierdes ventas calientes por tardar en responder o no filtrar antes',
    diagnosisSummary:
      'Cuando te escriben fuera de horario o todos preguntan lo mismo por chat, los prospectos decididos se enfrían antes de recibir precio y ruta de cierre.',
    costOfInaction:
      'En ventas por chat, quien responde primero con claridad se lleva al cliente que ya estaba listo para pagar.',
    topThreeActions: [
      {
        order: 'Prioridad 1 · Perfil y Filtro',
        title: 'Publica horarios, link único y página que filtra antes del chat',
        how: 'Al mostrar qué haces, para quién es y tu rango claro en una landing, solo te escriben personas más cerca de comprar.',
      },
      {
        order: 'Prioridad 2 · WhatsApp Business',
        title: 'Ordena etiquetas y 5 respuestas rápidas de alto cierre',
        how: 'Crea etiquetas Nuevo, Cotizado y Seguimiento; prepara respuestas claras para precio, entregables, formas de pago y agenda.',
      },
      {
        order: 'Prioridad 3 · Sistema de Captación',
        title: 'Automatiza la primera recepción y agenda sin perder ritmo',
        how: 'Combina tu landing con mensajes precargados por servicio y un flujo de seguimiento a 24 horas.',
      },
    ],
    fullPlan30Days: [
      'Días 1-5: Ordenar WhatsApp Business con catálogo de oferta estrella, horarios reales y 5 respuestas rápidas.',
      'Días 6-10: Configurar bio en tus 2 redes principales con promesa clara y link único hacia tu filtro de ventas.',
      'Días 11-17: Publicar landing de ventas que responde preguntas frecuentes antes de abrir el chat.',
      'Días 18-24: Instalar rutina de seguimiento 24h y 3 formatos semanales (70-20-10) para atraer prospectos listos.',
      'Días 25-30: Evaluar automatización de atención inicial o campaña controlada de mensajes ($3–5/día).',
    ],
  },
};

export function getToolsForBusinessType(tipo: string = 'servicios'): string[] {
  const map: Record<string, string[]> = {
    servicios: [
      'Canva gratis (canvas de marca y plantillas limpias)',
      'WhatsApp Business (respuestas rápidas + etiquetas + horarios)',
      'CapCut (videos cortos con subtítulos claros)',
      'Meta Business Suite + Píxel de medición',
    ],
    producto: [
      'Canva gratis (catálogo visual y portadas de oferta)',
      'CapCut (videos de resultado y demostración en 20s)',
      'WhatsApp Business (mensajes precargados por producto)',
      'Meta / TikTok Ads Manager (campañas de mensajes)',
    ],
    online: [
      'Carrd ($19/año DIY) o landing profesional YUHAM',
      'Looka (prueba) / Hatchful gratis para identidad inicial',
      'CapCut (contenido bajo regla 70-20-10)',
      'Meta Business / TikTok Center con píxel activo',
    ],
    empezando: [
      'Canva gratis + prompts simples de posicionamiento',
      'Hatchful gratis (logo limpio inicial)',
      'WhatsApp Business (validación de primeros clientes)',
      'Carrd ($19/año) para salir rápido mientras validas',
    ],
  };
  return map[tipo] || map.servicios;
}

function buildTailoredFindings(answers: DiagnosisAnswers): {
  findings: DiagnosisFinding[];
  suggestedRoute: DiagnosisSuggestedRoute;
} {
  const rubro = answers.rubro || answers.tipo || 'servicios';
  const ciudad = (answers.ciudad || '').trim() || 'tu ciudad';
  const redes = (answers.redes || '').trim().toLowerCase();
  const hasWeb = redes.includes('web') || redes.includes('.com') || redes.includes('.digital') || answers.presencia === 'web';
  const hasNoPresence = !redes || redes.includes('ningun') || redes.includes('nada') || answers.presencia === 'nada';
  const painKey: DiagnosisPainKey =
    answers.dolorHoy ||
    (answers.dolor === 'alcance'
      ? 'nadie_encuentra'
      : answers.dolor === 'orden'
        ? 'no_respondo'
        : answers.dolor === 'contenido'
          ? 'quiero_anuncios'
          : 'no_vende');
  const sellsOnWa = answers.vendeWhatsApp || 'si_principal';
  const budget = answers.presupuestoMensual || '100_a_300';
  const offer = (answers.estrella || '').trim() || 'tu oferta principal';
  const networkRec = recommendedTwoNetworks(rubro, sellsOnWa);

  const findings: DiagnosisFinding[] = [];

  // Hallazgo 1: siempre ligado al dolor principal elegido
  if (painKey === 'nadie_encuentra') {
    findings.push({
      id: 'finding-posicionamiento-redes',
      pillarNumber: hasNoPresence ? 1 : 3,
      pillarTitle: hasNoPresence ? 'Estrategia de marca + Branding' : '2 redes clave + Perfiles optimizados',
      title: `Tu negocio en ${ciudad} necesita visibilidad concentrada, no estar en todas partes`,
      finding: hasNoPresence
        ? `Hoy no tienes una presencia estructurada para «${offer}». Sin un canvas de marca ni perfiles claros, nadie sabe qué haces ni por qué elegirte en ${ciudad}.`
        : `Aunque ya tienes canales (${answers.redes || 'redes'}), hoy te encuentran poco porque el mensaje no está enfocado en 2 redes clave ni en una bio orientada a acción.`,
      recommendation: `Aplica un canvas de posicionamiento de 1 página (para quién, qué prometo, por qué yo) y concentra energía únicamente en ${networkRec.networks} con el mismo @usuario. ${networkRec.reason}`,
      diySteps: 'Define tu frase de 1 línea en la bio («Qué haces + para quién + CTA»), sube foto clara con logo, deja 1 solo enlace y publica tus horarios de respuesta.',
      aiTools: [
        'Canva gratis (logo simple, paleta de 2 colores y portada de perfil)',
        'Looka (prueba) o Hatchful gratis si aún no tienes logo',
        'Asistente de texto simple para redactar 3 opciones de bio clara',
      ],
      yuhamServiceLabel: 'Sistema Completo de Captación (estrategia + página + pack visual + campaña 7 días)',
      yuhamPriceLabel: `$${OFFER_PRICING.sistema397Launch} USD`,
      yuhamRoute: 'sistema-captacion',
    });
  } else if (painKey === 'no_respondo') {
    findings.push({
      id: 'finding-filtro-whatsapp',
      pillarNumber: 4,
      pillarTitle: 'Perfiles configurados + Filtro previo al chat',
      title: `Cada mensaje sin respuesta rápida sobre «${offer}» enfría ventas listas`,
      finding: `Indicas que te escriben y no alcanzas a responder a tiempo en ${ciudad}. Sin un filtro previo en tu enlace y horarios visibles, tu WhatsApp se llena de preguntas repetitivas.`,
      recommendation: 'Antes de pagar más tráfico, instala una ruta que filtre al curioso: bio con horarios reales + enlace único a una landing que explique alcance, valor y lleve al chat con el pedido precargado.',
      diySteps: 'Activa etiquetas en WhatsApp Business (Nuevo / Cotizado / Seguimiento) y guarda 5 respuestas rápidas (/precio, /incluye, /pagos, /horario, /reserva).',
      aiTools: [
        'WhatsApp Business (gratis: mensajes de bienvenida, ausencia y atajos)',
        'Canva gratis (1 lámina visual con precios/planes para enviar en 1 clic)',
        'Prompt simple para pulir tus 5 respuestas rápidas en tono cercano',
      ],
      yuhamServiceLabel: 'Landing de alta conversión con filtro directo a WhatsApp',
      yuhamPriceLabel: `$${OFFER_PRICING.landingLaunch} USD`,
      yuhamRoute: 'landing',
    });
  } else if (painKey === 'no_vende') {
    findings.push({
      id: 'finding-pagina-no-vende',
      pillarNumber: 6,
      pillarTitle: 'Página de ventas enfocada en cierre',
      title: hasWeb
        ? 'Tu página actual informa, pero no guía al visitante a escribir o comprar'
        : `Vender «${offer}» sin una página de ventas propia te hace perder confianza`,
      finding: hasWeb
        ? `Aunque ya cuentas con presencia (${answers.redes || 'web'}), cuando la página no resuelve objeciones en el primer pantallazo ni empuja a 1 solo CTA claro, la visita mira y se va.`
        : `Hoy dependes de explicar todo por mensaje cada vez. Sin una página de ventas enfocada en «${offer}», los clientes comparan solo por precio.`,
      recommendation: `Rediseña la estructura en 5 bloques claros: problema real → qué incluye → prueba visual → preguntas frecuentes → botón único directo a WhatsApp. En modo DIY puedes armar una versión simple en Carrd ($19/año).`,
      diySteps: 'Escribe en un documento tus 5 dudas más frecuentes, usa fotos reales de tu trabajo y elimina cualquier menú secundario que saque a la persona de la oferta.',
      aiTools: [
        'Carrd ($19/año) si quieres armar una primera página simple tú mismo',
        'Canva gratis para componer imágenes limpias del antes/después',
        'Prompt simple para convertir tus beneficios en titulares claros',
      ],
      yuhamServiceLabel: 'Landing profesional hecha a tu marca (entrega en 4 días)',
      yuhamPriceLabel: `$${OFFER_PRICING.landingLaunch} USD`,
      yuhamRoute: 'landing',
    });
  } else {
    findings.push({
      id: 'finding-anuncios-sin-base',
      pillarNumber: 7,
      pillarTitle: 'Meta Business / TikTok Center + Píxel',
      title: `Antes de invertir en anuncios en ${ciudad}, protege cada dólar con página y píxel`,
      finding: `Quieres activar anuncios para «${offer}». La regla clave que evita perder presupuesto es directa: lanzar anuncios SIN página de ventas ni píxel instalado equivale a quemar plata.`,
      recommendation: 'Crea tu cuenta publicitaria en Meta Business o TikTok Center, instala el píxel en tu landing y prepara una campaña de mensajes a WhatsApp de $3–5/día × 7 días (optimizada por mensajes recibidos, nunca por clics).',
      diySteps: 'Evita el botón rápido "Promocionar". Sube 3 piezas (dolor, prueba y oferta) dentro del Administrador de Anuncios con objetivo Mensajes.',
      aiTools: [
        'Meta Business Suite / TikTok Ads Manager (cuentas gratuitas)',
        'CapCut (gratis) para editar 3 videos de 20–30 segundos con subtítulos',
        'Canva gratis para armar 2 imágenes cuadradas comparando beneficio y oferta',
      ],
      yuhamServiceLabel: 'Sistema Completo con campaña de 7 días lista',
      yuhamPriceLabel: `$${OFFER_PRICING.sistema397Launch} USD`,
      yuhamRoute: 'sistema-captacion',
    });
  }

  // Hallazgo 2: Contenido creativo que convierte (Pilar 5) o Branding (Pilar 2)
  if (hasNoPresence || answers.anos === 'menos_1') {
    findings.push({
      id: 'finding-branding-base',
      pillarNumber: 2,
      pillarTitle: 'Branding esencial (logo, paleta y fuentes)',
      title: 'Construye confianza visual consistente desde el primer vistazo',
      finding: `En negocios jóvenes o en ordenamiento, usar un estilo distinto en cada publicación hace que «${offer}» se perciba improvisado frente a competidores de ${ciudad}.`,
      recommendation: 'Define una sola paleta (2 colores + fondo limpio), 1 par de fuentes legibles y un logo sencillo. Úsalos siempre en tus 2 redes y en tu página.',
      diySteps: 'Crea una hoja de marca rápida con tus 2 códigos de color, foto de perfil legible en móvil y 3 plantillas fijas reutilizables.',
      aiTools: [
        'Canva gratis (kit básico de colores y plantillas)',
        'Hatchful (gratis) o Looka (prueba) para generar un logo limpio inicial',
      ],
      yuhamServiceLabel: 'Pack visual + Página dentro del Sistema Completo',
      yuhamPriceLabel: `$${OFFER_PRICING.sistema397Launch} USD`,
      yuhamRoute: 'sistema-captacion',
    });
  } else {
    findings.push({
      id: 'finding-contenido-702010',
      pillarNumber: 5,
      pillarTitle: 'Contenido creativo que convierte (70-20-10)',
      title: 'Pasa de publicar por intuición a 3 formatos que sí traen mensajes',
      finding: `Para sostener ventas de «${offer}» sin depender solo de suerte, necesitas mezclar 70% valor práctico, 20% confianza/prueba y 10% oferta directa.`,
      recommendation: 'Rota únicamente 3 formatos cada semana: (1) resultado o antes/después, (2) duda frecuente de tus chats y (3) oferta puntual con CTA directo a WhatsApp.',
      diySteps: 'Anota las 6 preguntas que más te hicieron esta semana en WhatsApp; cada una es un video vertical de 30 segundos grabado en 1 sola sesión.',
      aiTools: [
        'CapCut (subtítulos automáticos rápidos para ver sin sonido)',
        'Canva gratis para carruseles cortos de 4 láminas',
        'Prompt simple para sacar ganchos de los primeros 3 segundos',
      ],
      yuhamServiceLabel: 'Gestión mensual de anuncios y ángulos creativos (Meta/TikTok)',
      yuhamPriceLabel: `$${OFFER_PRICING.adsMonthlyLaunch} USD/mes`,
      yuhamRoute: 'anuncios',
    });
  }

  // Hallazgo 3: Ruta de pauta controlada (Pilar 8) o Página propia (Pilar 6)
  if (painKey === 'no_vende' || !hasWeb) {
    findings.push({
      id: 'finding-pauta-mensajes',
      pillarNumber: 8,
      pillarTitle: 'Anuncios a WhatsApp ($3–5/día × 7 días)',
      title: 'Valida demanda real con un presupuesto controlado antes de escalar',
      finding:
        budget === 'menos_100'
          ? `Con un presupuesto ajustado (<$100/mes), no te conviene repartir dinero en varias campañas. Necesitas una prueba puntual y medible en ${ciudad}.`
          : `Con tu nivel de inversión (${budget.replace(/_/g, ' ')}), puedes validar mensajes calificados hacia «${offer}» desde la primera semana sin arriesgar capital innecesario.`,
      recommendation: 'Lanza 1 campaña con objetivo Mensajes a WhatsApp ($3–5/día durante 7 días completos). Mide siempre costo por conversación real, nunca likes ni clics.',
      diySteps: 'Define el radio de tu ciudad, excluye curiosos con un copy que diga claramente qué incluyes y usa un mensaje precargado en el botón de WhatsApp.',
      aiTools: [
        'Administrador de Anuncios de Meta (nunca el botón Promocionar)',
        'Hoja simple de control diario: gasto, mensajes recibidos y ventas cerradas',
      ],
      yuhamServiceLabel: 'Sistema Completo ($397) con página + campaña de 7 días',
      yuhamPriceLabel: `$${OFFER_PRICING.sistema397Launch} USD`,
      yuhamRoute: 'sistema-captacion',
    });
  } else {
    findings.push({
      id: 'finding-landing-conversion',
      pillarNumber: 6,
      pillarTitle: 'Página de ventas enfocada en cierre',
      title: 'Una página dedicada multiplica el rendimiento de cada mensaje y anuncio',
      finding: `Cuando tu tráfico en ${networkRec.networks} llega a una página pensada solo para «${offer}», respondes la mitad de dudas antes de abrir el chat.`,
      recommendation: `Implementa una landing limpia con carga rápida móvil, prueba visual y botón único a WhatsApp. Opción DIY: Carrd ($19/año). Opción lista en 4 días: landing profesional YUHAM ($${OFFER_PRICING.landingLaunch}).`,
      diySteps: 'Estructura en orden: titular con beneficio, 3 problemas reales, qué incluye tu oferta, prueba visual, 4 preguntas frecuentes y botón directo a WhatsApp.',
      aiTools: [
        'Carrd ($19/año) para una primera versión autogestionada',
        'Canva gratis para optimizar imágenes ligeras antes de subirlas',
      ],
      yuhamServiceLabel: 'Landing de alta conversión (entrega en 4 días)',
      yuhamPriceLabel: `$${OFFER_PRICING.landingLaunch} USD`,
      yuhamRoute: 'landing',
    });
  }

  // Ruta sugerida: qué va PRIMERO según respuestas exactas
  let suggestedRoute: DiagnosisSuggestedRoute;
  if (budget === '300_a_600' || budget === 'mas_600' || painKey === 'quiero_anuncios') {
    suggestedRoute = {
      priorityLabel: 'PRIMERO ESTO · RUTA RECOMENDADA',
      title: 'Sistema Completo de Captación ($397 USD)',
      reason: `Porque tu meta en ${ciudad} pide resolver estrategia, página de ventas, creativos y campaña de 7 días en una sola secuencia sin perder semanas coordinando proveedores sueltos.`,
      firstStep: 'Escríbenos por WhatsApp con tu ID de diagnóstico o revisa el video corto del Sistema Completo.',
      targetRoute: 'sistema-captacion' as AppRoute,
      ctaLabel: 'Ver Sistema Completo ($397)',
      servicePriceLabel: `$${OFFER_PRICING.sistema397Launch} USD (valor separado $${OFFER_PRICING.sistema397Regular})`,
    };
  } else if (painKey === 'no_vende' || !hasWeb || painKey === 'no_respondo') {
    suggestedRoute = {
      priorityLabel: 'PRIMERO ESTO · RUTA RECOMENDADA',
      title: `Página de ventas profesional ($${OFFER_PRICING.landingLaunch} USD)`,
      reason: `Hoy tu mayor fuga está entre quien descubre «${offer}» y quien te escribe listo para comprar. Montar una landing que filtre y lleve a WhatsApp va antes que pagar anuncios.`,
      firstStep: 'Revisa los ejemplos reales del portafolio o empieza en modo DIY con Carrd ($19/año) usando tus 3 hallazgos.',
      targetRoute: 'landing' as AppRoute,
      ctaLabel: `Ver Páginas de Ventas ($${OFFER_PRICING.landingLaunch})`,
      servicePriceLabel: `$${OFFER_PRICING.landingLaunch} USD · Entrega en 4 días`,
    };
  } else {
    suggestedRoute = {
      priorityLabel: 'PRIMERO ESTO · RUTA RECOMENDADA',
      title: `Ordena tu base en ${networkRec.networks} + landing simple`,
      reason: `Con tu presupuesto actual (<$100/mes) lo más inteligente es asegurar primero posicionamiento, perfiles limpios y 3 formatos 70-20-10 antes de invertir en pauta.`,
      firstStep: 'Ejecuta el Hallazgo 1 esta semana con Canva y WhatsApp Business, y cuando tengas tu oferta validada da el salto a landing propia.',
      targetRoute: 'landing' as AppRoute,
      ctaLabel: 'Conocer cómo montamos tu página',
      servicePriceLabel: `DIY $0–$19/año · Hecho por nosotros desde $${OFFER_PRICING.landingLaunch} USD`,
    };
  }

  return { findings: findings.slice(0, 3), suggestedRoute };
}

export function buildStructuredDiagnosis(answers: DiagnosisAnswers): DiagnosisPayload {
  const bottleneck: BottleneckAxis = mapPainKeyToAxis(answers.dolorHoy, answers.dolor);
  const axis = AXIS_DATA[bottleneck];
  const offer = (answers.estrella || '').trim() || 'Tu producto o servicio estrella';
  const businessName = (answers.negocio || '').trim() || `Negocio de ${offer}`;
  const rubroKey = answers.rubro || answers.tipo || 'servicios';
  const diagnosisId = generateDiagnosisId();

  const industryMap: Record<string, string> = {
    servicios: 'Servicios locales',
    producto: 'Tienda / Producto físico',
    online: 'Negocio digital / Online',
    empezando: 'Proyecto nuevo',
  };

  const paletteMap: Record<BottleneckAxis, string> = {
    alcance: 'Obsidiana & Ámbar Editorial',
    conversion: 'Carbón & Terracota Conversión',
    contenido: 'Bosque Noche & Brasa',
    orden: 'Marino Corporativo B2B',
  };

  const { findings, suggestedRoute } = buildTailoredFindings({
    ...answers,
    rubro: rubroKey,
    estrella: offer,
  });

  const ciudad = (answers.ciudad || '').trim();

  return {
    version: '1.0',
    diagnosisId,
    businessName,
    industry: industryMap[rubroKey] || rubroKey,
    offer,
    audience: ciudad
      ? `Clientes en ${ciudad} que evalúan y cierran por WhatsApp`
      : rubroKey === 'online'
        ? 'Compradores digitales que buscan resultado claro y entrega rápida'
        : 'Clientes locales que cotizan y cierran por WhatsApp',
    city: ciudad || undefined,
    yearsActive: answers.anos || undefined,
    channels: (answers.redes || '').trim() || undefined,
    sellsOnWhatsApp: answers.vendeWhatsApp || undefined,
    monthlyBudget: answers.presupuestoMensual || undefined,
    painKey: answers.dolorHoy || undefined,
    goalSixMonths: (answers.objetivo6Meses || '').trim() || undefined,
    contactEmail: (answers.email || '').trim() || undefined,
    contactWhatsApp: (answers.whatsapp || '').trim() || undefined,
    bottleneck,
    recommendedPalette: paletteMap[bottleneck],
    plan30Days: axis.fullPlan30Days,
    tools: getToolsForBusinessType(rubroKey),
    visualRefs: ['Canvas de posicionamiento (1 pág.)', 'Regla 70-20-10', 'Landing + WhatsApp precargado'],
    findings,
    suggestedRoute,
    generatedAt: new Date().toISOString(),
  };
}

export function validateDiagnosisPayload(input: unknown): {
  valid: boolean;
  data?: DiagnosisPayload;
  error?: string;
} {
  if (!input || typeof input !== 'object') {
    return { valid: false, error: 'El archivo debe ser un objeto JSON válido.' };
  }
  const obj = input as Record<string, unknown>;
  const businessName = typeof obj.businessName === 'string' ? obj.businessName.trim() : '';
  const industry = typeof obj.industry === 'string' ? obj.industry.trim() : '';
  const offer = typeof obj.offer === 'string' ? obj.offer.trim() : '';
  const bottleneck = obj.bottleneck;

  if (!businessName || !industry || !offer) {
    return {
      valid: false,
      error: 'Faltan campos obligatorios: businessName, industry y offer.',
    };
  }
  if (
    bottleneck !== 'alcance' &&
    bottleneck !== 'conversion' &&
    bottleneck !== 'contenido' &&
    bottleneck !== 'orden'
  ) {
    return {
      valid: false,
      error: 'El campo bottleneck debe ser: alcance, conversion, contenido u orden.',
    };
  }

  const plan30Days = Array.isArray(obj.plan30Days)
    ? obj.plan30Days.filter((item): item is string => typeof item === 'string' && item.trim().length > 0).slice(0, 12)
    : AXIS_DATA[bottleneck].fullPlan30Days;

  const tools = Array.isArray(obj.tools)
    ? obj.tools.filter((item): item is string => typeof item === 'string' && item.trim().length > 0).slice(0, 12)
    : getToolsForBusinessType('servicios');

  const visualRefs = Array.isArray(obj.visualRefs)
    ? obj.visualRefs.filter((item): item is string => typeof item === 'string' && item.trim().length > 0).slice(0, 8)
    : ['Canvas 1 página', 'WhatsApp Directo'];

  return {
    valid: true,
    data: {
      version: '1.0',
      diagnosisId: typeof obj.diagnosisId === 'string' ? obj.diagnosisId : undefined,
      businessName: businessName.slice(0, 120),
      industry: industry.slice(0, 80),
      offer: offer.slice(0, 240),
      audience: typeof obj.audience === 'string' ? obj.audience.trim().slice(0, 240) : 'Clientes calificados por WhatsApp',
      bottleneck,
      recommendedPalette:
        typeof obj.recommendedPalette === 'string' && obj.recommendedPalette.trim()
          ? obj.recommendedPalette.trim().slice(0, 60)
          : 'Obsidiana & Ámbar Editorial',
      plan30Days: plan30Days.length > 0 ? plan30Days : AXIS_DATA[bottleneck].fullPlan30Days,
      tools,
      visualRefs,
      generatedAt:
        typeof obj.generatedAt === 'string' && obj.generatedAt ? obj.generatedAt : new Date().toISOString(),
    },
  };
}

export function parseDiagnosisJson(rawText: string): {
  valid: boolean;
  data?: DiagnosisPayload;
  error?: string;
} {
  try {
    const parsed = JSON.parse(rawText);
    return validateDiagnosisPayload(parsed);
  } catch {
    return { valid: false, error: 'El texto no tiene formato JSON válido. Revisa llaves y comillas.' };
  }
}

export function diagnosisToBuilderConfig(diag: DiagnosisPayload): BuilderConfig {
  const axis = AXIS_DATA[diag.bottleneck];
  const paletteMap: Record<BottleneckAxis, string> = {
    alcance: 'gold-obsidian',
    conversion: 'terracota-charcoal',
    contenido: 'gold-obsidian',
    orden: 'emerald-slate',
  };

  return {
    title: diag.businessName,
    industry: diag.industry,
    presetId: diag.bottleneck,
    paletteId: paletteMap[diag.bottleneck],
    bgAsset: '/assets/backgrounds/bg-hero-mesh.jpg',
    headline: `${diag.offer} — con resultados claros desde la primera semana`,
    subheadline: `${axis.diagnosisSummary} Diseñado para ${diag.audience.toLowerCase()}.`,
    ctaText: 'Quiero más información por WhatsApp',
    whatsappNumber: '573002810671',
    priceLabel: 'Consulta disponibilidad y opciones hoy',
    guaranteeText: 'Atención directa el mismo día hábil y propuesta clara antes de pagar.',
    benefits: diag.plan30Days.slice(0, 3),
  };
}

export interface DetailedPhaseStep {
  phase: string;
  title: string;
  howToDoIt: string;
  suggestedTool: string;
  checklistItem: string;
}

export function getDetailedPlanSteps(
  bottleneck: BottleneckAxis,
  offer: string = 'tu oferta principal',
): DetailedPhaseStep[] {
  const sharedSteps: Record<BottleneckAxis, DetailedPhaseStep[]> = {
    alcance: [
      {
        phase: 'Fase 1 · Días 1-5',
        title: 'Canvas de marca de 1 página y branding esencial',
        howToDoIt: `Define para quién es ${offer}, qué prometes y por qué elegirte. Ordena logo simple, 2 colores y fuentes fijas.`,
        suggestedTool: 'Canva gratis / Hatchful gratis',
        checklistItem: 'Canvas de 1 página y paleta definida',
      },
      {
        phase: 'Fase 2 · Días 6-10',
        title: 'Elegir 2 redes clave y configurar perfiles',
        howToDoIt: 'Usa el mismo @usuario en tus 2 redes principales, foto con logo, bio «qué haces + para quién + CTA», link único y horarios visibles.',
        suggestedTool: 'Instagram / TikTok / Facebook + WhatsApp Business',
        checklistItem: '2 perfiles actualizados y horarios visibles',
      },
      {
        phase: 'Fase 3 · Días 11-16',
        title: 'Contenido 70-20-10 (3 formatos fijos)',
        howToDoIt: 'Produce 3 piezas: resultado/antes-después, duda frecuente y oferta con CTA a WhatsApp.',
        suggestedTool: 'CapCut + Canva gratis',
        checklistItem: '6 piezas cortas listas para publicar',
      },
      {
        phase: 'Fase 4 · Días 17-23',
        title: 'Página de ventas enfocada en 1 oferta estrella',
        howToDoIt: `Publica tu página centrada en ${offer} con botón directo a WhatsApp y píxel instalado (Carrd $19/año DIY o landing profesional YUHAM $${OFFER_PRICING.landingLaunch}).`,
        suggestedTool: 'Carrd / Constructor Web YUHAM',
        checklistItem: 'Landing publicada y probada en móvil',
      },
      {
        phase: 'Fase 5 · Días 24-30',
        title: 'Campaña inicial de mensajes ($3–5/día × 7 días)',
        howToDoIt: 'Lanza en Meta Business o TikTok Center optimizando por mensajes recibidos (nunca por clics).',
        suggestedTool: 'Meta Ads Manager',
        checklistItem: 'Ciclo de 7 días medido por mensajes reales',
      },
    ],
    conversion: [
      {
        phase: 'Fase 1 · Días 1-5',
        title: 'Empaquetar la oferta estrella sin ambigüedad',
        howToDoIt: `Define exactamente qué incluye ${offer}, plazo de entrega, rango de inversión y garantía clara en un canvas de 1 página.`,
        suggestedTool: 'Canva gratis / Ficha de oferta',
        checklistItem: 'Oferta con entregables, plazo y precio claros',
      },
      {
        phase: 'Fase 2 · Días 6-12',
        title: 'Publicar página de ventas con ruta directa a WhatsApp',
        howToDoIt: 'Monta problema → solución → prueba visual → FAQ → botón único a WhatsApp con mensaje precargado.',
        suggestedTool: 'Carrd ($19/año) o Landing YUHAM',
        checklistItem: 'Landing publicada con píxel activo',
      },
      {
        phase: 'Fase 3 · Días 13-18',
        title: 'Reunir 3 pruebas visuales y ordenar perfiles',
        howToDoIt: 'Añade capturas reales, procesos o casos antes/después y alinea tu bio de redes hacia el nuevo enlace único.',
        suggestedTool: 'Canva gratis',
        checklistItem: '3 evidencias integradas en la página',
      },
      {
        phase: 'Fase 4 · Días 19-24',
        title: 'Seguimiento comercial 24h en WhatsApp Business',
        howToDoIt: 'Etiqueta «Cotizado» y da seguimiento útil a las 24h y 72h con respuestas rápidas (/precio, /garantia, /reserva).',
        suggestedTool: 'WhatsApp Business',
        checklistItem: 'Guion de seguimiento activo',
      },
      {
        phase: 'Fase 5 · Días 25-30',
        title: 'Anuncios de mensajes optimizados por conversación',
        howToDoIt: 'Envía $3–5/día durante 7 días a tu landing o WhatsApp con el mejor ángulo creativo probado.',
        suggestedTool: 'Meta Business / TikTok Center',
        checklistItem: 'Top 4 objeciones resueltas y pauta medida',
      },
    ],
    contenido: [
      {
        phase: 'Fase 1 · Días 1-5',
        title: 'Branding consistente y banco de dudas reales',
        howToDoIt: `Anota las 10 preguntas más frecuentes sobre ${offer} y fija tus 2 colores y fuentes para grabar sin improvisar.`,
        suggestedTool: 'Canva gratis + Notas',
        checklistItem: '10 temas reales y paleta definida',
      },
      {
        phase: 'Fase 2 · Días 6-12',
        title: 'Verificar landing + píxel antes de pautar',
        howToDoIt: 'Asegura tu página de ventas con píxel instalado para que la inversión en anuncios sea medible desde el día 1.',
        suggestedTool: 'Meta Business / TikTok Center',
        checklistItem: 'Píxel activo verificando visitas',
      },
      {
        phase: 'Fase 3 · Días 13-18',
        title: 'Grabar 3 formatos ganadores (70-20-10)',
        howToDoIt: 'Resultado/antes-después, duda frecuente y oferta directa con CTA a WhatsApp, con subtítulos claros.',
        suggestedTool: 'CapCut',
        checklistItem: '3 creativos listos para anuncios',
      },
      {
        phase: 'Fase 4 · Días 19-25',
        title: 'Campaña de mensajes ($3–5/día × 7 días)',
        howToDoIt: 'Optimiza por mensajes recibidos en WhatsApp, nunca por clics ni botón Promocionar.',
        suggestedTool: 'Meta Ads Manager',
        checklistItem: 'Semana 1 completada sin tocar antes del día 7',
      },
      {
        phase: 'Fase 5 · Días 26-30',
        title: 'Escalar el ganador y cortar el caro',
        howToDoIt: 'Pausa el creativo con mayor costo por mensaje y graba 2 variaciones del ganador.',
        suggestedTool: 'Métricas nativas de anuncios',
        checklistItem: '2 ángulos ganadores duplicados',
      },
    ],
    orden: [
      {
        phase: 'Fase 1 · Días 1-5',
        title: 'Etiquetas y 5 respuestas rápidas en WhatsApp Business',
        howToDoIt: `Crea estados Nuevo, Cotizado y Seguimiento; prepara atajos para precio de ${offer}, horarios, formas de pago y agenda.`,
        suggestedTool: 'WhatsApp Business',
        checklistItem: 'Bandeja ordenada y 5 atajos guardados',
      },
      {
        phase: 'Fase 2 · Días 6-10',
        title: 'Perfiles con horarios y enlace único filtro',
        howToDoIt: 'Actualiza tus 2 redes principales con bio directa, enlace único y horario visible de atención.',
        suggestedTool: 'Linktree / Landing YUHAM',
        checklistItem: 'Horarios y bio alineados en 2 redes',
      },
      {
        phase: 'Fase 3 · Días 11-17',
        title: 'Landing filtro para calificar antes del chat',
        howToDoIt: 'Publica una página clara que explique alcance y condiciones antes de que escriban por WhatsApp.',
        suggestedTool: 'Carrd ($19/año) o Landing YUHAM',
        checklistItem: 'Enlace wa.me precargado operando',
      },
      {
        phase: 'Fase 4 · Días 18-24',
        title: 'Rutina diaria de 30 min + contenido 70-20-10',
        howToDoIt: 'Bloque diario fijo para responder y mover seguimientos + 3 piezas semanales que atraen clientes informados.',
        suggestedTool: 'CapCut + Tablero simple',
        checklistItem: 'Rutina cumplida 5 días seguidos',
      },
      {
        phase: 'Fase 5 · Días 25-30',
        title: 'Evaluar automatización y campaña inicial',
        howToDoIt: 'Con el chat ordenado, prueba una campaña de mensajes ($3–5/día × 7 días) o automatiza el filtro inicial.',
        suggestedTool: 'Meta Ads Manager',
        checklistItem: 'Siguiente paso operativo definido',
      },
    ],
  };

  return sharedSteps[bottleneck] || sharedSteps.conversion;
}

export function formatDiagnosisSummaryText(diag: DiagnosisPayload): string {
  const axis = AXIS_DATA[diag.bottleneck];
  const steps = getDetailedPlanSteps(diag.bottleneck, diag.offer);
  const lines = [
    `DIAGNÓSTICO DIGITAL YUHAM.DIGITAL · ${diag.businessName.toUpperCase()}`,
    diag.diagnosisId ? `ID de Diagnóstico: ${diag.diagnosisId}` : '',
    `Sector: ${diag.industry}${diag.city ? ` · Ciudad: ${diag.city}` : ''}`,
    `Oferta estrella: ${diag.offer}`,
    `Freno principal detectado: ${axis.name} — ${axis.headline}`,
    '',
    ...(diag.findings && diag.findings.length > 0
      ? [
          '3 HALLAZGOS CONCRETOS Y RECOMENDACIONES:',
          ...diag.findings.flatMap((f, i) => [
            `${i + 1}. [Pilar ${f.pillarNumber}: ${f.pillarTitle}] ${f.title}`,
            `   Hallazgo: ${f.finding}`,
            `   Recomendación: ${f.recommendation}`,
            `   DIY (hazlo tú): ${f.diySteps}`,
            `   Herramientas simples: ${f.aiTools.join(' · ')}`,
            `   Hecho por YUHAM: ${f.yuhamServiceLabel} (${f.yuhamPriceLabel})`,
            '',
          ]),
        ]
      : []),
    ...(diag.suggestedRoute
      ? [
          'RUTA SUGERIDA (QUÉ VA PRIMERO):',
          `${diag.suggestedRoute.title} — ${diag.suggestedRoute.reason}`,
          `Primer paso: ${diag.suggestedRoute.firstStep}`,
          '',
        ]
      : []),
    'HOJA DE RUTA DE 30 DÍAS:',
    ...steps.flatMap((s, i) => [
      `${i + 1}. [${s.phase}] ${s.title}`,
      `   Cómo hacerlo: ${s.howToDoIt}`,
      `   Herramienta sugerida: ${s.suggestedTool}`,
    ]),
    '',
    'Cierre: Esto lo puedes hacer tú — o nosotros lo montamos por ti.',
    `Contacto: WhatsApp +57 300 281 0671 · https://yuham.digital`,
  ].filter((line) => line !== undefined);
  return lines.join('\n');
}
