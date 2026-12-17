import type {
  BottleneckAxis,
  BuilderConfig,
  DiagnosisAnswers,
  DiagnosisPayload,
  DiagnosisQuestion,
} from '../types/yuham';

/**
 * 6-screen streamlined quiz per 03_ESTRUCTURAS_Y_COPIES.md §2
 * (consolidates diagnosis flow + optional soft WhatsApp capture on screen 6)
 */
export const DIAGNOSIS_QUESTIONS: DiagnosisQuestion[] = [
  {
    id: 'tipo',
    topic: 'Tu negocio',
    label: 'Paso 1 de 6',
    title: '¿Qué tipo de negocio tienes?',
    subtitle: 'Así adapto ejemplos, herramientas y recomendaciones a tu realidad.',
    type: 'choice',
    options: [
      { value: 'servicios', title: 'Servicios locales', subtitle: 'reparaciones, belleza, salud, talleres, comida' },
      { value: 'producto', title: 'Producto físico', subtitle: 'tienda, retail, calzado, artesanía, distribución' },
      { value: 'online', title: 'Producto o servicio online', subtitle: 'cursos, asesorías, software, servicios digitales' },
      { value: 'empezando', title: 'Aún no empiezo', subtitle: 'tengo la oferta en mente y quiero arrancar bien' },
    ],
  },
  {
    id: 'dolor',
    topic: 'Freno principal',
    label: 'Paso 2 de 6',
    title: '¿Qué es lo que más te cuesta hoy?',
    subtitle: 'Responde con honestidad: de esto depende tu eje de mejora.',
    type: 'choice',
    options: [
      { value: 'alcance', title: 'Que me encuentren', subtitle: 'poca gente me conoce, llego a muy pocos clientes' },
      { value: 'conversion', title: 'Me ven pero no compran', subtitle: 'preguntan, cotizan… y desaparecen sin cerrar' },
      { value: 'contenido', title: 'Saber qué publicar', subtitle: 'no soy constante, siento que improviso cada semana' },
      { value: 'orden', title: 'Organizar el caos', subtitle: 'todo vive en WhatsApp sin seguimiento ni control' },
    ],
  },
  {
    id: 'presencia',
    topic: 'Presencia digital',
    label: 'Paso 3 de 6',
    title: '¿Dónde vive tu negocio hoy?',
    subtitle: 'Tu punto de partida define por dónde empieza tu plan.',
    type: 'choice',
    options: [
      { value: 'web', title: 'Tengo página web', subtitle: 'propia o de terceros, pero no genera suficientes mensajes' },
      { value: 'redes', title: 'Solo redes y WhatsApp', subtitle: 'Instagram, Facebook o TikTok sin página propia' },
      { value: 'nada', title: 'Casi nada todavía', subtitle: 'perfil personal o presencia mínima en internet' },
    ],
  },
  {
    id: 'contenido',
    topic: 'Constancia',
    label: 'Paso 4 de 6',
    title: '¿Publicas contenido con constancia?',
    subtitle: 'La constancia simple supera a la perfección esporádica.',
    type: 'choice',
    options: [
      { value: 'diario', title: 'Casi diario', subtitle: 'publico con frecuencia pero quiero mejor conversión' },
      { value: 'aveces', title: 'A veces', subtitle: 'publico cuando tengo tiempo o inspiración' },
      { value: 'nunca', title: 'Casi nunca', subtitle: 'llevo semanas o meses sin publicar con ritmo' },
    ],
  },
  {
    id: 'anuncios',
    topic: 'Publicidad',
    label: 'Paso 5 de 6',
    title: '¿Has pagado anuncios (Meta, Google, TikTok)?',
    subtitle: 'La pauta multiplica lo que ya convierte. Esto aclara tu momento.',
    type: 'choice',
    options: [
      { value: 'funciono', title: 'Sí, y me funcionó', subtitle: 'trajeron conversaciones o ventas reales' },
      { value: 'perdi', title: 'Sí, y perdí dinero', subtitle: 'gasté presupuesto sin ver retorno claro' },
      { value: 'nunca', title: 'Nunca', subtitle: 'todo mi alcance hasta hoy ha sido orgánico' },
    ],
  },
  {
    id: 'estrella',
    topic: 'Tu oferta y contacto',
    label: 'Paso 6 de 6',
    title: '¿Cuál es tu producto estrella y dónde te enviamos el resultado?',
    subtitle: 'Tu oferta principal calibra tu plan. El WhatsApp es completamente opcional.',
    type: 'text',
    placeholder: 'Ej: Botas, corte premium o asesoría',
  },
];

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
    name: 'Visibilidad',
    headline: 'Tu problema no es la calidad: es que te ven muy pocos',
    diagnosisSummary:
      'Tu oferta es sólida, pero está atrapada en canales que no comunican rápido qué resuelves ni cómo contactarte.',
    costOfInaction:
      'Cada día con visibilidad baja es una venta que un competidor más visible cierra con tu cliente ideal.',
    topThreeActions: [
      {
        order: 'Semana 1 · Paso 1',
        title: 'Reescribe tu bio y activa Google Business Profile',
        how: 'Usa la fórmula «Ayudo a [quién] a lograr [qué] + WhatsApp directo» y sube 3 fotos reales a Google Maps.',
      },
      {
        order: 'Semana 1 · Paso 2',
        title: 'Concentra energía en UN solo canal principal',
        how: 'Elige la red donde ya te escriben más (Instagram, TikTok o Facebook) y pausa las demás por 30 días.',
      },
      {
        order: 'Semana 2 · Paso 3',
        title: 'Publica 3 piezas por semana con estructura fija',
        how: 'Gancho con el problema real del cliente, solución simple, prueba visual de tu trabajo y CTA directo.',
      },
    ],
    fullPlan30Days: [
      'Días 1-3: Optimizar bio con fórmula de oferta y activar Google Business Profile gratis.',
      'Días 4-7: Elegir 1 canal prioritario y preparar 5 respuestas rápidas en WhatsApp Business.',
      'Días 8-14: Grabar en bloque 3 videos cortos respondiendo dudas reales de clientes.',
      'Días 15-21: Crear página de ventas enfocada en 1 producto estrella y botón WhatsApp.',
      'Días 22-30: Medir conversaciones semanales y validar primer anuncio local de $5/día.',
    ],
  },
  conversion: {
    name: 'Conversión',
    headline: 'Te ven, te preguntan… y no compran. Eso tiene arreglo rápido',
    diagnosisSummary:
      'Cuando hay mensajes o visitas pero pocas ventas, falta claridad en la oferta, prueba visible o una ruta directa al cierre.',
    costOfInaction:
      'Cada persona que pregunta y desaparece representa esfuerzo o pauta invertida en un embudo con fugas.',
    topThreeActions: [
      {
        order: 'Semana 1 · Paso 1',
        title: 'Define una sola oferta estrella con 4 datos claros',
        how: 'Qué incluye, para quién es, precio o rango claro y paso exacto para comprarlo o agendarlo hoy.',
      },
      {
        order: 'Semana 1 · Paso 2',
        title: 'Reemplaza la página adorno por una ruta de 1 clic a WhatsApp',
        how: 'Usa un enlace wa.me con mensaje precargado que identifique exactamente el producto de interés.',
      },
      {
        order: 'Semana 2 · Paso 3',
        title: 'Instala seguimiento de 24 horas en tus cotizaciones',
        how: 'Etiqueta en WhatsApp Business como «Seguimiento» y escribe con un dato útil + fecha concreta.',
      },
    ],
    fullPlan30Days: [
      'Días 1-3: Empaquetar tu producto estrella con precio, entregables y garantía clara.',
      'Días 4-7: Recopilar 3 pruebas reales (fotos de proceso, antes/después o testimonios cortos).',
      'Días 8-14: Montar landing de 5 secciones con Signal Stack y botón único a WhatsApp.',
      'Días 15-21: Implementar guion de seguimiento a 24h y 72h en WhatsApp Business.',
      'Días 22-30: Revisar objeciones repetidas y actualizar las 6 preguntas frecuentes de tu página.',
    ],
  },
  contenido: {
    name: 'Contenido',
    headline: 'No te falta creatividad: te falta un sistema simple de producción',
    diagnosisSummary:
      'Improvisar cada día agota. El contenido que vende sale de las 10 preguntas que tus clientes ya te hacen por WhatsApp.',
    costOfInaction:
      'Publicar sin ritmo hace que cada semana empieces desde cero en la mente de tu audiencia.',
    topThreeActions: [
      {
        order: 'Semana 1 · Paso 1',
        title: 'Arma tu banco de 10 preguntas reales de clientes',
        how: 'Anota las dudas sobre precio, tiempos, entregas y garantía. Cada duda es un guion de 30 segundos.',
      },
      {
        order: 'Semana 1 · Paso 2',
        title: 'Aplica la rotación semanal Duele / Educa / Prueba',
        how: 'Lunes muestras el problema, miércoles enseñas cómo evitarlo y viernes enseñas un caso real.',
      },
      {
        order: 'Semana 2 · Paso 3',
        title: 'Graba en bloque 20 minutos para sacar 6 piezas',
        how: 'Edita silencios y añade subtítulos claros en CapCut con palabra clave destacada.',
      },
    ],
    fullPlan30Days: [
      'Días 1-3: Extraer las 10 preguntas frecuentes reales de tus chats recientes.',
      'Días 4-7: Definir tu plantilla visual (obsidiana/dorado o paleta de marca) y tipografía fija.',
      'Días 8-14: Grabar en bloque 1 sesión de 20 minutos y editar 3 clips verticales con gancho <3s.',
      'Días 15-21: Publicar 1 carrusel educativo y 1 caso antes/después con CTA a diagnóstico o WhatsApp.',
      'Días 22-30: Medir guardados, compartidos y DMs iniciados para duplicar los 2 mejores temas.',
    ],
  },
  orden: {
    name: 'Organización',
    headline: 'El caos operativo te está haciendo perder ventas ya calientes',
    diagnosisSummary:
      'Cuando cotizaciones, citas y seguimientos viven dispersos en chats sueltos, se enfrían los prospectos listos para pagar.',
    costOfInaction:
      'Un prospecto sin respuesta en la primera hora tiene más probabilidad de comprarle al primero que sí conteste.',
    topThreeActions: [
      {
        order: 'Semana 1 · Paso 1',
        title: 'Regla de foco 30 días: 1 oferta, 1 canal, 1 métrica',
        how: 'Pausa servicios secundarios este mes y mide exclusivamente mensajes calificados por semana.',
      },
      {
        order: 'Semana 1 · Paso 2',
        title: 'Activa bandeja ordenada con 3 etiquetas en WhatsApp Business',
        how: 'Usa etiquetas Nuevo, Cotizado y Seguimiento más 5 respuestas rápidas con atajos (/precio, /horario).',
      },
      {
        order: 'Semana 2 · Paso 3',
        title: 'Establece una rutina diaria fija de 30 minutos',
        how: 'Misma hora cada día para responder todo, etiquetar prospectos y enviar seguimientos pendientes.',
      },
    ],
    fullPlan30Days: [
      'Días 1-3: Limpiar bandeja de WhatsApp y crear etiquetas Nuevo / Cotizado / Seguimiento.',
      'Días 4-7: Redactar 4 plantillas reutilizables (bienvenida, cotización, seguimiento 48h, cierre).',
      'Días 8-14: Conectar un formulario o landing que envíe mensajes precargados ya calificados.',
      'Días 15-21: Implementar hoja o tablero simple de control semanal de prospectos y ventas.',
      'Días 22-30: Evaluar cuellos de botella repetidos para sistematizar citas, pedidos o reportes.',
    ],
  },
};

export function getToolsForBusinessType(tipo: string = 'servicios'): string[] {
  const map: Record<string, string[]> = {
    servicios: [
      'Google Business Profile (Maps gratis)',
      'WhatsApp Business (respuestas rápidas + etiquetas)',
      'CapCut (subtítulos y edición vertical)',
      'Canva (plantillas de oferta)',
    ],
    producto: [
      'WhatsApp Business (catálogo de producto estrella)',
      'Canva + fotos con luz natural de ventana',
      'CapCut (demostraciones de uso en 20s)',
      'Google Business Profile para entregas locales',
    ],
    online: [
      'Netlify Drop (publicación web estática gratuita con HTTPS)',
      'CapCut + ElevenLabs (guiones y voz clara)',
      'Meta Business Suite + Pixel básico',
      'Base de Operaciones (Constructor Web + Academia)',
    ],
    empezando: [
      'WhatsApp Business (validación con 3 primeros clientes)',
      'Google Business Profile',
      'Canva gratis para ficha de oferta',
      'Guía de 30 días en Base de Operaciones',
    ],
  };
  return map[tipo] || map.servicios;
}

export function buildStructuredDiagnosis(answers: DiagnosisAnswers): DiagnosisPayload {
  const bottleneck: BottleneckAxis = answers.dolor || 'conversion';
  const axis = AXIS_DATA[bottleneck];
  const offer = (answers.estrella || '').trim() || 'Tu producto o servicio estrella';
  const businessName = (answers.negocio || '').trim() || `Negocio de ${offer}`;

  const industryMap: Record<string, string> = {
    servicios: 'Servicios locales',
    producto: 'Tienda / Producto físico',
    online: 'Negocio digital / Online',
    empezando: 'Emprendimiento inicial',
  };

  const paletteMap: Record<BottleneckAxis, string> = {
    alcance: 'Obsidiana & Ámbar Editorial',
    conversion: 'Carbón & Terracota Conversión',
    contenido: 'Bosque Noche & Brasa',
    orden: 'Marino Corporativo B2B',
  };

  return {
    version: '1.0',
    businessName,
    industry: industryMap[answers.tipo || 'servicios'] || 'Servicios locales',
    offer,
    audience:
      answers.tipo === 'online'
        ? 'Compradores digitales que buscan resultado claro y entrega rápida'
        : 'Clientes locales que cotizan y cierran por WhatsApp',
    bottleneck,
    recommendedPalette: paletteMap[bottleneck],
    plan30Days: axis.fullPlan30Days,
    tools: getToolsForBusinessType(answers.tipo),
    visualRefs: ['Signal Stack (5 secciones)', 'Botón único WhatsApp precargado', 'Garantía específica'],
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
    : ['Signal Stack', 'WhatsApp Directo'];

  return {
    valid: true,
    data: {
      version: '1.0',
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
        phase: 'Fase 1 · Días 1-3',
        title: 'Bio magnética y ficha de Google Maps',
        howToDoIt: `Reescribe la primera línea de Instagram/Facebook con la fórmula «Ayudo a clientes a resolver ${offer} + botón directo a WhatsApp». Activa Google Business Profile gratis y sube 4 fotos reales con buena luz.`,
        suggestedTool: 'Google Business Profile + Canva',
        checklistItem: 'Bio actualizada y 4 fotos subidas a Maps',
      },
      {
        phase: 'Fase 2 · Días 4-7',
        title: 'Canal único + 5 respuestas rápidas en WhatsApp',
        howToDoIt: 'Elige una sola red principal donde ya recibas mensajes y configura 5 atajos en WhatsApp Business (/precio, /horarios, /ubicacion, /garantia, /reserva) para contestar en menos de 2 minutos.',
        suggestedTool: 'WhatsApp Business',
        checklistItem: '1 canal prioritario elegido + 5 atajos guardados',
      },
      {
        phase: 'Fase 3 · Días 8-14',
        title: 'Bloque de 3 videos resolviendo dudas reales',
        howToDoIt: 'Graba frente a una ventana 3 clips de 30-45 segundos respondiendo las 3 preguntas que más te repiten antes de comprar. Añade subtítulos claros en el tercio inferior.',
        suggestedTool: 'CapCut + Luz natural frontal',
        checklistItem: '3 videos editados con subtítulos y gancho en 3s',
      },
      {
        phase: 'Fase 4 · Días 15-21',
        title: 'Página enfocada en 1 producto estrella',
        howToDoIt: `Genera tu landing directa desde la pestaña Constructor Web centrada únicamente en ${offer}, con 3 beneficios reales y botón directo a WhatsApp sin menús distractores.`,
        suggestedTool: 'Constructor Web + Netlify Drop',
        checklistItem: 'Página publicada en enlace HTTPS funcionando en móvil',
      },
      {
        phase: 'Fase 5 · Días 22-30',
        title: 'Validación con primer anuncio local controlado',
        howToDoIt: 'Lanza en Meta Ads Manager (no desde el botón Promocionar) 2 de tus videos + 1 imagen con $5/día hacia WhatsApp o tu diagnóstico durante 7 días completos antes de optimizar.',
        suggestedTool: 'Meta Ads Manager',
        checklistItem: 'Primer ciclo de medición semanal completado',
      },
    ],
    conversion: [
      {
        phase: 'Fase 1 · Días 1-3',
        title: 'Empaquetar la oferta estrella sin ambigüedad',
        howToDoIt: `Define exactamente qué incluye ${offer}, en cuánto tiempo se entrega, precio o rango transparente y qué garantía o respaldo reduce el miedo del comprador.`,
        suggestedTool: 'Ficha de oferta en 1 página',
        checklistItem: 'Oferta con entregables, plazo y precio claros',
      },
      {
        phase: 'Fase 2 · Días 4-7',
        title: 'Reunir 3 pruebas visuales verificables',
        howToDoIt: 'Captura 3 fotos del trabajo terminado, comparativas antes/después o pantallazos reales de clientes satisfechos (tapando datos privados) para respaldar cada promesa.',
        suggestedTool: 'Carpeta de pruebas + Canva',
        checklistItem: '3 evidencias reales listas para insertar en web',
      },
      {
        phase: 'Fase 3 · Días 8-14',
        title: 'Publicar landing con Signal Stack y botón único',
        howToDoIt: 'Usa el Constructor Web para montar portada clara, 3 dolores reales del comprador, beneficios, garantía y botón único hacia WhatsApp con mensaje precargado.',
        suggestedTool: 'Constructor Web + Netlify Drop',
        checklistItem: 'Landing publicada y probada desde celular',
      },
      {
        phase: 'Fase 4 · Días 15-21',
        title: 'Seguimiento comercial a 24h y 72h',
        howToDoIt: 'Crea la etiqueta «Cotizado» en WhatsApp Business. Toda persona que pidió precio y no respondió recibe un mensaje amable a las 24h aportando un dato útil o disponibilidad.',
        suggestedTool: 'WhatsApp Business (Etiquetas)',
        checklistItem: 'Guion de seguimiento 24h guardado y en uso',
      },
      {
        phase: 'Fase 5 · Días 22-30',
        title: 'Cerrar objeciones repetidas en FAQ visible',
        howToDoIt: 'Anota las 6 dudas que frenan pagos durante el mes (formas de pago, tiempos, cambios, garantías) y colócalas antes del botón final de tu página.',
        suggestedTool: 'Registro de objeciones',
        checklistItem: 'Top 6 preguntas respondidas en tu web y chats',
      },
    ],
    contenido: [
      {
        phase: 'Fase 1 · Días 1-3',
        title: 'Banco de 10 preguntas reales de clientes',
        howToDoIt: 'Revisa los últimos 20 chats de WhatsApp o DMs y anota las 10 preguntas exactas sobre precios, usos y cuidados. Cada pregunta será un guion corto de 40 segundos.',
        suggestedTool: 'WhatsApp + Notas',
        checklistItem: '10 temas concretos extraídos de clientes reales',
      },
      {
        phase: 'Fase 2 · Días 4-7',
        title: 'Sistema visual y carpeta de recursos en Drive',
        howToDoIt: 'Define 2 colores fijos, 1 tipografía legible y crea las 6 subcarpetas estándar en Drive (BASES, VOZ, ICONOS, SFX, MUSICA, TERMINADOS) para dejar de buscar archivos.',
        suggestedTool: 'Google Drive + Canva',
        checklistItem: 'Identidad visual definida y Drive ordenado',
      },
      {
        phase: 'Fase 3 · Días 8-14',
        title: 'Sesión por bloque de 20 minutos (3 formatos)',
        howToDoIt: 'Graba en un solo tirón 3 piezas: 1) hablando a cámara, 2) demostración o faceless con subtítulos y 3) consejo rápido práctico para tu cliente.',
        suggestedTool: 'CapCut + ElevenLabs (opcional)',
        checklistItem: '3 piezas grabadas y subidas a TERMINADOS',
      },
      {
        phase: 'Fase 4 · Días 15-21',
        title: 'Publicación con CTA de palabra clave',
        howToDoIt: 'En cada cierre evita el genérico «sígueme»; invita a comentar una palabra clave o tocar el enlace del diagnóstico para medir qué tema trae conversaciones reales.',
        suggestedTool: 'Instagram / TikTok / Facebook',
        checklistItem: 'Rotación semanal Duele / Educa / Prueba activa',
      },
      {
        phase: 'Fase 5 · Días 22-30',
        title: 'Reutilizar ganadores y conectar pauta leve',
        howToDoIt: 'Detecta los 2 videos con más mensajes o guardados y vuelve a grabarlos con otro gancho inicial en los primeros 3 segundos.',
        suggestedTool: 'Estadísticas nativas + Meta Ads',
        checklistItem: '2 ángulos ganadores duplicados',
      },
    ],
    orden: [
      {
        phase: 'Fase 1 · Días 1-3',
        title: 'Limpiar bandeja y crear 3 etiquetas operativas',
        howToDoIt: 'Clasifica todos los chats abiertos hoy en 3 estados estrictos en WhatsApp Business: Nuevo, Cotizado y Seguimiento. Vacía chats viejos sin oportunidad real.',
        suggestedTool: 'WhatsApp Business',
        checklistItem: 'Bandeja ordenada con 3 etiquetas claras',
      },
      {
        phase: 'Fase 2 · Días 4-7',
        title: '4 plantillas de atención listas para copiar',
        howToDoIt: 'Redacta mensajes breves y humanos de bienvenida, envío de precio de ' + offer + ', seguimiento 48h y confirmación de pedido/cita para responder en 1 toque.',
        suggestedTool: 'Atajos WhatsApp Business',
        checklistItem: '4 mensajes rápidos configurados',
      },
      {
        phase: 'Fase 3 · Días 8-14',
        title: 'Landing filtro para calificar antes del chat',
        howToDoIt: 'Enlaza tus redes hacia una página clara desde el Constructor Web para que el prospecto lea precio, ubicación y condiciones antes de escribirte.',
        suggestedTool: 'Constructor Web',
        checklistItem: 'Botón wa.me con mensaje precargado en vivo',
      },
      {
        phase: 'Fase 4 · Días 15-21',
        title: 'Tablero simple de seguimiento diario (30 min/día)',
        howToDoIt: 'Dedica un bloque fijo diario (ver pestaña Rutina diaria) para contestar leads nuevos, mover estados y registrar qué fuente trajo cada cierre.',
        suggestedTool: 'Hoja de control o CRM ligero',
        checklistItem: 'Rutina diaria ejecutada 5 días seguidos',
      },
      {
        phase: 'Fase 5 · Días 22-30',
        title: 'Detectar el cuello operativo para automatizar',
        howToDoIt: 'Mide cuántas horas sigues perdiendo en reservas, estado de órdenes o inventario manual para evaluar un sistema propio o automatización de WhatsApp.',
        suggestedTool: 'Evaluación operativa mensual',
        checklistItem: 'Reporte de cuellos repetitivos documentado',
      },
    ],
  };

  return sharedSteps[bottleneck] || sharedSteps.conversion;
}

export function formatDiagnosisSummaryText(diag: DiagnosisPayload): string {
  const axis = AXIS_DATA[diag.bottleneck];
  const steps = getDetailedPlanSteps(diag.bottleneck, diag.offer);
  const lines = [
    `DIAGNÓSTICO DIGITAL · ${diag.businessName.toUpperCase()}`,
    `Sector: ${diag.industry}`,
    `Oferta estrella: ${diag.offer}`,
    `Freno principal detectado: ${axis.name} — ${axis.headline}`,
    '',
    'HOJA DE RUTA DE 30 DÍAS:',
    ...steps.flatMap((s, i) => [
      `${i + 1}. [${s.phase}] ${s.title}`,
      `   Cómo hacerlo: ${s.howToDoIt}`,
      `   Herramienta sugerida: ${s.suggestedTool}`,
    ]),
    '',
    'HERRAMIENTAS ASIGNADAS:',
    ...diag.tools.map((t) => `- ${t}`),
    '',
    `Paleta sugerida: ${diag.recommendedPalette}`,
  ];
  return lines.join('\n');
}

