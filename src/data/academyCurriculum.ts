import type { AcademyLesson } from '../types/yuham';
import { ACADEMY_LESSONS_BEGINNER_INTERMEDIATE } from './academyBeginnerIntermediate';

export const ACADEMY_LESSONS_ADVANCED: AcademyLesson[] = [
  // =========================================================
  // AVANZADO (8 LECCIONES)
  // =========================================================
  {
    id: 'l-a1',
    courseNumber: 2,
    courseTitle: 'Atracción, Contenido y Video',
    difficulty: 'avanzado',
    durationMin: 12,
    title: 'Lectura de 4 Métricas Diarias, Retargeting Semana 2 y Spark Ads',
    summary: 'Escala lo que ya funciona con disciplina numérica: CPC, ratio clic→quiz, retargeting caliente y Spark Ads en TikTok.',
    objective: 'Leer cada noche a las 9 pm las 4 cifras clave de campaña y activar retargeting en Semana 2 solo sobre audiencia tibia.',
    sourceRef: '11 · Reglas de Oro y Escalamiento',
    sections: [
      {
        heading: 'Solo 4 números importan a las 9 pm',
        body: 'No te pierdas en 40 columnas del administrador. Revisa únicamente: 1) CPC (sano < $0.25; si pasa de $0.40 a las 48h, cambia creativo), 2) Ratio clic→inicio de quiz (>30% es sano), 3) Leads reales capturados (meta: 20-60 con $100), y 4) Ventas cerradas tras seguimiento/retargeting.',
      },
      {
        heading: 'Semana 2 y TikTok Spark Ads ($5/día)',
        body: 'Nunca repartas presupuesto parejo para siempre: apaga el anuncio que duplique el CPC promedio y concentra la inversión en el ganador. En Semana 2 lanza retargeting directo a quienes visitaron el diagnóstico. Recién en Semana 3 pasa tu mejor video orgánico a Spark Ads en TikTok con $5/día.',
      },
    ],
    stepByStep: [
      'Crea audiencia personalizada en Meta de visitantes de últimos 14 días a tu página de diagnóstico.',
      'Al cumplir 48 horas, apaga el anuncio cuyo costo por clic doble al ganador.',
      'En Semana 2 lanza conjunto de retargeting mostrando la oferta directa y garantía.',
      'Toma tu pieza orgánica con más comentarios en TikTok y pruébala con Spark Ads desde $5/día.',
    ],
    checklist: [
      'Tablero personal configurado con las 4 columnas exactas',
      'Regla de corte aplicada después de 48h sin piedad emocional',
      'Audiencia de retargeting creada y acumulando datos',
    ],
    templateScript: {
      label: 'Checklist nocturno (9:00 pm)',
      content: 'CPC ganador: $__ | Clic→Quiz %: __% | Leads hoy: __ | Acción mañana: [mantener / rotar gancho / subir +20% al ganador].',
    },
    weeklyAction: 'Configura en tu Ads Manager una vista personalizada llamada "YUHAM 4 Métricas" para no distraerte.',
    quiz: [
      {
        id: 'q-a1-1',
        question: 'Si uno de tus 3 creativos tiene el doble de CPC que el promedio tras 48 horas, ¿qué debes hacer?',
        options: [
          'Apagarlo y concentrar el presupuesto en el anuncio con mejor rendimiento',
          'Dejarlo encendido un mes esperando un milagro',
          'Duplicarle el presupuesto al más caro',
          'Cambiar el color de tu logo por completo',
        ],
        correctIndex: 0,
        explanation: 'Reasignar presupuesto hacia el mensaje que ya demostró resonar multiplica el retorno de cada dólar.',
      },
      {
        id: 'q-a1-2',
        question: '¿Sobre qué contenido se activan los Spark Ads de TikTok en Semana 3+?',
        options: [
          'Sobre el video orgánico que ya demostró buena retención y comentarios reales',
          'Sobre un PDF estático sin audio',
          'Sobre el video con peor retención de la cuenta',
          'Antes de haber validado ningún mensaje en orgánico o Meta',
        ],
        correctIndex: 0,
        explanation: 'Amplificar piezas que ya probaron tracción orgánica reduce drásticamente el costo por clic en TikTok.',
      },
      {
        id: 'q-a1-3',
        question: '¿Qué indica un CPC bajo (< $0.25) combinado con un ratio clic→quiz menor a 10%?',
        options: [
          'El anuncio llama atención, pero la primera pantalla de destino no cumple la expectativa o tarda en cargar',
          'El anuncio no recibe clics',
          'Tu teléfono no tiene batería',
          'Que la campaña ya es perfecta',
        ],
        correctIndex: 0,
        explanation: 'Separar métricas te dice exactamente dónde reparar: anuncio (CPC) vs. velocidad/claridad de llegada (clic→acción).',
      },
    ],
  },
  {
    id: 'l-a2',
    courseNumber: 4,
    courseTitle: 'Flujo de Edición y Operación',
    difficulty: 'avanzado',
    durationMin: 10,
    title: 'Control de Calidad en Loop: el Checklist de 8 Puntos',
    summary: 'Nunca más publiques un video con desfases o silencios incómodos aplicando verificación sistemática antes de aprobar.',
    objective: 'Auditar cualquier pieza propia o editada externamente contra 8 criterios medibles y exigir corrección integral si uno falla.',
    sourceRef: '23 §Paso 6 · Verificación en Loop',
    sections: [
      {
        heading: 'No se acepta "ya está": se entrega con reporte marcado',
        body: 'El estándar profesional exige revisar a media velocidad la sincronía de subtítulos (±80 ms), verificar que ninguna caja tape la cara, comprobar que los cortes eliminaron silencios muertos y confirmar el peso/formato final 9:16 1080×1920.',
      },
      {
        heading: 'Si falla un punto, se corrige y se vuelve a revisar TODO',
        body: 'Corregir un corte tarde muchas veces descorre los subtítulos del último tercio. Por eso el control funciona en loop: cada ajuste dispara una pasada completa rápida del segundo 0 al último frame.',
      },
    ],
    stepByStep: [
      'Reproduce el borrador primero SIN audio para validar gancho visual, encuadre y subtítulos.',
      'Reproduce a velocidad 0.5x el primer tercio para comprobar sincronía exacta de palabra resaltada.',
      'Revisa mezcla sonora en altavoz de celular (no solo audífonos caros de estudio).',
      'Aprueba hacia Drive/TERMINADOS/ únicamente cuando los 8 criterios estén en verde.',
    ],
    checklist: [
      'Sincronía ±80ms verificada en reproducción lenta',
      'Cero frames negros, silencios largos ni muletillas ("ehhh")',
      'Gancho visual detiene en <3 segundos',
    ],
    templateScript: {
      label: 'Tabla de 8 puntos de aprobación',
      content: '1. Sincronía (±80ms) | 2. Subtítulos tercio inf. + dorado | 3. Gancho <3s | 4. Máx 1 B/N + 4 iconos | 5. Audio claro máx 4 SFX | 6. Cortes limpios | 7. 1080x1920 <60s | 8. Reporte completo.',
    },
    weeklyAction: 'Evalúa tus últimos 3 videos publicados usando la lista de 8 puntos e identifica el fallo más recurrente.',
    quiz: [
      {
        id: 'q-a2-1',
        question: '¿Por qué es obligatorio probar la mezcla de sonido también en altavoz de teléfono normal?',
        options: [
          'Porque así escucha el 90% de tus prospectos y revela frecuencias donde la música aplasta la voz',
          'Porque los audífonos dañan el archivo MP4',
          'Porque TikTok convierte todo a audio mono exclusivamente los lunes',
          'Para bajar la resolución de la imagen',
        ],
        correctIndex: 0,
        explanation: 'Un audio que suena equilibrado en monitores caros puede volverse ininteligible en un parlante pequeño de celular.',
      },
      {
        id: 'q-a2-2',
        question: '¿Qué debes hacer si tras corregir un error en el segundo 15 notas que el editor movió una pista?',
        options: [
          'Repetir el checklist rápido de principio a fin porque un corte puede desfasar subtítulos posteriores',
          'Publicarlo así esperando que nadie lo note',
          'Borrar el video completo',
          'Subirlo sin subtítulos',
        ],
        correctIndex: 0,
        explanation: 'Las correcciones tardías en línea de tiempo suelen arrastrar desincronías en el cierre si no se re-verifican.',
      },
      {
        id: 'q-a2-3',
        question: '¿Qué prueba rápida detecta al instante si tu video sirve para el 80% que scrollea en silencio?',
        options: [
          'Ver el video entero en MUTE desde un móvil y comprobar si se entiende toda la historia y el CTA',
          'Escucharlo con pantalla apagada',
          'Revisar únicamente el tamaño en megabytes',
          'Leer solo el nombre del archivo',
        ],
        correctIndex: 0,
        explanation: 'Si en silencio absoluto entiendes el gancho, el mensaje y la oferta, la pieza retiene a ambos tipos de público.',
      },
    ],
  },
  {
    id: 'l-a3',
    courseNumber: 4,
    courseTitle: 'Flujo de Edición y Operación',
    difficulty: 'avanzado',
    durationMin: 13,
    title: 'Anatomía de un Video Viral de 49s: Receta Motion Studio',
    summary: 'Destripe cuadro a cuadro de la estructura que convierte conceptos complejos en 49 segundos adictivos y editables.',
    objective: 'Replicar el guion de 5 actos (Filtro numérico → Tarjetas 3D → Mockups en vivo → Giro "Editable" → Cierre emocional + DM).',
    sourceRef: '27 · Video Motion Studio Receta YUHAM',
    sections: [
      {
        heading: 'Filtro inmediato + promesa cuantificada (0-8s)',
        body: 'Los mejores videos técnicos abren con contraste numérico: "23 funciones existen, pero tu negocio solo necesita 4". Eso elimina la sensación de complejidad en el segundo 2 y muestra 4 tarjetas limpias numeradas.',
      },
      {
        heading: 'El giro del segundo 33: tarjetas apagadas → encendidas con glow',
        body: 'El clímax de retención ocurre antes del final: muestras el antes en gris desaturado ("marketing a ciegas") y enciendes las 4 capacidades con brillo dorado y badge verde "Listo" cuando dices "y todo queda en TU mano". Cierra con pausa emotiva y palabra clave para DM.',
      },
    ],
    stepByStep: [
      'Aplica contraste numérico en los primeros 3 segundos ("11 plantillas, empieza por 1").',
      'Muestra un mockup con cursor escribiendo o código/tabla real animada en cada bloque de 6 segundos.',
      'Diseña una escena visual de antes/después en el segundo 33 con cambio de saturación a brillo.',
      'Deja al personaje mirando de frente en el cierre con un único comando de comentario.',
    ],
    checklist: [
      'Hook abre con promesa numérica filtrada sin preámbulos',
      'Incluye al menos 1 mockup vivo con cambio visible en pantalla',
      'Usa verde únicamente como confirmación de estado ("Listo", "Activo")',
    ],
    templateScript: {
      label: 'Guion modelo YUHAM 49s',
      content: '0-3s: "Tu panel tiene 4 módulos, pero esto es lo que cambia tus ventas hoy". 8-32s: [Diagnóstico → Constructor → Academia → WhatsApp]. 33-41s: "De improvisar (gris) a sistema encendido (dorado)". 42-49s: "Comenta BASE y te muestro cómo".',
    },
    weeklyAction: 'Boceta los 5 actos de un video de 45-50 segundos aplicando la transición gris → encendido para tu oferta.',
    quiz: [
      {
        id: 'q-a3-1',
        question: 'En la receta visual YUHAM de Motion Studio, ¿para qué único rol se reserva el color verde neón?',
        options: [
          'Exclusivamente como confirmación de estado o logro ("Activo", "Guardado", "Aprobado")',
          'Para pintar todo el fondo del video',
          'Para todos los párrafos del subtítulo',
          'Para mostrar precios con descuento',
        ],
        correctIndex: 0,
        explanation: 'Reservar un color para un único significado entrena al cerebro del espectador a leer estados de éxito al instante.',
      },
      {
        id: 'q-a3-2',
        question: '¿Qué función cumple mostrar un cursor escribiendo o un mockup interactivo real en los bloques centrales?',
        options: [
          'Aporta concreción ("verlo funcionando") y evita que el video parezca teoría vacía',
          'Alenta la computadora a propósito',
          'Esconde el producto hasta el final',
          'Reemplaza completamente la voz del video',
        ],
        correctIndex: 0,
        explanation: 'La demostración visual instantánea genera credibilidad inmediata frente a charlas abstractas.',
      },
      {
        id: 'q-a3-3',
        question: '¿Qué busca el contraste visual del segundo 33 ("tarjetas apagadas vs. encendidas")?',
        options: [
          'Materializar el cambio emocional de confusión a control justo antes del CTA final',
          'Apagar la pantalla para terminar el video',
          'Mostrar un error de conexión',
          'Hacer una transición de 10 segundos en negro',
        ],
        correctIndex: 0,
        explanation: 'El giro visual marca el pico emocional del arco antes de pedir acción en comentarios.',
      },
    ],
  },
  {
    id: 'l-a4',
    courseNumber: 4,
    courseTitle: 'Flujo de Edición y Operación',
    difficulty: 'avanzado',
    durationMin: 12,
    title: 'Arsenal Open-Source Verificado: FFmpeg Skill, Whisper y Clipsmith',
    summary: 'Escala tu volumen de edición sin GPU costosa usando herramientas abiertas auditadas por licencia y seguridad.',
    objective: 'Elegir la herramienta exacta según volumen (negocio local, creador en crecimiento u operador avanzado) verificando licencias antes de clonar.',
    sourceRef: '25 · Repositorios Abiertos Verificados',
    sections: [
      {
        heading: 'Las 5 reglas de seguridad antes de clonar cualquier repositorio',
        body: 'Nunca instales scripts al azar de redes sociales. Verifica: 1) Repositorio oficial del autor, 2) Licencia comercial clara (MIT o Apache-2.0 permiten uso comercial; evita "Non-Comm" en productos de pago y cuida GPL), 3) Último commit reciente, 4) Que no pida claves de terceros sin razón, 5) Todo resultado pasa el checklist de 8 puntos.',
      },
      {
        heading: 'Qué usar según tu etapa (sin comprar GPU)',
        body: 'Negocio local: ElevenLabs + Drive + CapCut bastan. Creador con +3 videos/semana: kajisho5/ffmpeg-skill (42 herramientas para cortar silencios, reencuadrar 9:16, nivelar LUFS y generar subtítulos karaoke en CPU local) + Clipsmith para sacar shorts offline de charlas largas.',
      },
    ],
    stepByStep: [
      'Audita la licencia del proyecto (MIT / Apache-2.0) en el archivo LICENSE de GitHub.',
      'Para podcasts o webinars largos, usa recorte por hablante (ClipsAI o Clipsmith en CPU/Colab).',
      'Usa Whisper local para transcribir y corregir silencios sin pagar minutos de nube.',
      'Mantén separado el entorno de edición local de credenciales productivas.',
    ],
    checklist: [
      'Verifiqué que la licencia sea MIT, Apache-2.0 o CC0 antes de uso comercial',
      'No instalé wrappers desconocidos con permisos globales innecesarios',
      'Elegí el stack acorde a mi volumen actual sin sobre-ingeniería',
    ],
    templateScript: {
      label: 'Matriz rápida de elección',
      content: 'Volumen básico (<3 videos/sem) → Flujo Drive + CapCut.\nVolumen medio (3-10/sem) → FFmpeg Skill + Whisper (CPU).\nVolumen estudio → OpenMontage / ComfyUI en Colab T4.',
    },
    weeklyAction: 'Si grabas sesiones largas o entrevistas, prueba extraer 3 clips verticales aplicando corte de silencios + subtítulos verificados.',
    quiz: [
      {
        id: 'q-a4-1',
        question: '¿Qué licencias open-source permiten uso comercial directo con menos restricciones legales para agencias o negocios?',
        options: ['MIT y Apache-2.0', 'Licencias marcadas como Non-Commercial (Non-Comm)', 'Repositorios sin archivo de licencia', 'Material pirata redistribuido'],
        correctIndex: 0,
        explanation: 'MIT y Apache-2.0 autorizan uso comercial claro; las etiquetas Non-Comm prohíben explotar comercialmente los resultados.',
      },
      {
        id: 'q-a4-2',
        question: '¿Cuál herramienta de la matriz permite automatizar corte de silencios, 9:16, nivelación LUFS y subtítulos sin GPU dedicada?',
        options: ['kajisho5/ffmpeg-skill (CPU local)', 'Entrenamiento desde cero de modelos de video 14GB+', 'Renderizado 3D pesado sin tarjeta gráfica', 'Ninguna funciona en CPU'],
        correctIndex: 0,
        explanation: 'FFmpeg corre nativamente en CPU normal y cubre exactamente el checklist operativo técnico.',
      },
      {
        id: 'q-a4-3',
        question: '¿Cuándo recomienda la arquitectura YUHAM adoptar herramientas complejas como ComfyUI?',
        options: [
          'Únicamente en operaciones avanzadas o campañas visuales pesadas (usando Colab T4 si no hay GPU), nunca como requisito para un negocio local inicial',
          'Antes de definir la primera oferta estrella',
          'Como paso obligatorio el día 1 para una cafetería de barrio',
          'Para redactar respuestas rápidas de WhatsApp',
        ],
        correctIndex: 0,
        explanation: 'La complejidad técnica solo se agrega cuando el mensaje y las ventas ya validaron la necesidad de volumen.',
      },
    ],
  },
  {
    id: 'l-a5',
    courseNumber: 4,
    courseTitle: 'Flujo de Edición y Operación',
    difficulty: 'avanzado',
    durationMin: 11,
    title: 'Producción Programática: HyperFrames, GSAP Skills y Motion Editable',
    summary: 'Cómo convertir código HTML/CSS/JS y curvas de animación en piezas de video reutilizables que puedes cambiar en minutos.',
    objective: 'Comprender el flujo de motion graphics por código donde cambiar una cifra o titular toma segundos sin rehacer toda la línea de tiempo.',
    sourceRef: '26 §5b & 27 · HyperFrames + GSAP + ShotCraft',
    sections: [
      {
        heading: 'El salto de video desechable a plantilla programática editable',
        body: 'En edición tradicional por capas manuales, cambiar los colores de marca o actualizar un precio obliga a mover veinte fotogramas clave. Herramientas como HyperFrames combinadas con GSAP Skills describen animaciones en código web limpio y exportan video MP4 real.',
      },
      {
        heading: 'Los 4 pilares del estudio motion',
        body: 'HyperFrames (HTML/CSS a video real), GSAP Skills (curvas de easing e impulso orgánico para que los elementos respiren juntos en lugar de deslizarse rígidos), Blender MCP (objetos 3D por escena) y Video ShotCraft (workflow completo donde cada toma es modificable de forma aislada).',
      },
    ],
    stepByStep: [
      'Define tus variables de diseño arriba del todo (colores obsidiana/dorado, tipografías y titular).',
      'Usa curvas de aceleración suaves (power3.out / back.out sutil) en GSAP en lugar de lineal mecánico.',
      'Estructura el video por "shots" independientes de 4 a 6 segundos.',
      'Reutiliza la misma plantilla cambiando solo texto, cifras y capturas para cada nuevo cliente o campaña.',
    ],
    checklist: [
      'Tokens de color y tipografía centralizados al inicio del archivo',
      'Animaciones con easing real respetando ritmo de 2-4s',
      'Tomas independientes para reemplazar un dato sin romper la pieza',
    ],
    templateScript: {
      label: 'Receta de curvas y tiempos',
      content: 'Entrada de tarjeta: scale 0.92 → 1 + fade (180ms, power3.out) | Salida: translateY(-10px) + fade (120ms, power2.in) | Respetar prefers-reduced-motion en web.',
    },
    weeklyAction: 'Identifica un formato de video repetitivo en tu marca (ej: comparativa de 3 precios) y conviértelo en plantilla fija.',
    quiz: [
      {
        id: 'q-a5-1',
        question: '¿Qué problema resuelve la edición programática (como HyperFrames + GSAP) frente a editar manualmente desde cero?',
        options: [
          'Deja un proyecto editable por variables donde actualizar datos o generar variaciones toma segundos',
          'Elimina la necesidad de tener buen guion o gancho',
          'Funciona únicamente en televisores antiguos',
          'Reemplaza al micrófono durante el rodaje',
        ],
        correctIndex: 0,
        explanation: 'Separar diseño/movimiento de los datos de texto permite escalar variaciones consistentes sin retrabajo.',
      },
      {
        id: 'q-a5-2',
        question: '¿Qué aporta GSAP frente a animaciones lineales básicas?',
        options: [
          'Secuencias coreografiadas y curvas de aceleración naturales donde todo entra con intención',
          'Compresión de audio a 8 kbps',
          'Traducción simultánea al latín',
          'Alojamiento gratuito ilimitado en CDN',
        ],
        correctIndex: 0,
        explanation: 'El timing y el easing definen la diferencia entre un motion amateur y una pieza de estudio.',
      },
      {
        id: 'q-a5-3',
        question: '¿Qué principio de Video ShotCraft protege tu tiempo cuando pides un cambio en el segundo 22?',
        options: [
          'Planear por shots independientes para editar una sola toma sin rehacer el video entero',
          'Renderizar en 8K antes de aprobar el guion',
          'Guardar todo en una sola imagen plana',
          'Quitar los subtítulos por completo',
        ],
        correctIndex: 0,
        explanation: 'La modularidad por escenas aísla correcciones y abarata cada ronda de ajustes.',
      },
    ],
  },
  {
    id: 'l-a6',
    courseNumber: 3,
    courseTitle: 'Landing, Sistemas y WhatsApp',
    difficulty: 'avanzado',
    durationMin: 11,
    title: 'Arquitecturas Gratis de Alto Volumen y Guardarraíles de Seguridad',
    summary: 'Cómo orquestar múltiples capas gratuitas sin exponer claves ni permitir ejecuciones peligrosas en tu operación.',
    objective: 'Evaluar herramientas como FreeLLMAPI, web-mcp-bridge y principios oficiales de Skills evitando riesgos reales de inyección o fugas.',
    sourceRef: '26 · Base de Conocimiento IA Gratis 2026',
    sections: [
      {
        heading: 'Orquestación inteligente sin pagar licencias múltiples desde el día 0',
        body: 'Proyectos como FreeLLMAPI unen las cuotas gratuitas legítimas de decenas de proveedores detrás de una sola interfaz con rotación automática cuando uno llega al límite diario. Importante: tú registras tus cuentas gratuitas y controlas las llaves en servidor, nunca en el navegador.',
      },
      {
        heading: 'Guardarraíles reales al conectar agentes locales (MCP)',
        body: 'Si conectas herramientas locales a un asistente (como FFmpeg o lectura de archivos mediante puentes tipo web-mcp-bridge), exige aprobación humana por acción ("Ask every time"), restringe carpetas permitidas y nunca entregues acceso de escritura fuera del proyecto activo.',
      },
    ],
    stepByStep: [
      'Aprende primero con la colección oficial anthropics/skills cómo redactar instrucciones limpias con validación.',
      'Mantén las API keys en variables de entorno del servidor o trabajador privado, jamás en código frontend.',
      'Activa aprobación explícita antes de cualquier script que borre o sobrescriba archivos locales.',
      'Audita periódicamente qué repositorios siguen mantenidos antes de depender de ellos en producción.',
    ],
    checklist: [
      'Cero llaves privadas pegadas en HTML, JS del cliente o carpetas compartidas',
      'Carpeta de trabajo aislada al conectar herramientas automáticas',
      'Plan B documentado si un servicio gratuito cambia sus límites',
    ],
    templateScript: {
      label: 'Checklist de auditoría antes de adoptar un puente o skill',
      content: '¿Licencia clara? Sí · ¿Commits recientes? Sí · ¿Aprobación humana por defecto? Sí · ¿Cero telemetría oculta? Sí · ¿Rutas restringidas? Sí.',
    },
    weeklyAction: 'Revisa tus archivos actuales y confirma que ninguna clave API o credencial privada viva dentro de tu repositorio público o HTML.',
    quiz: [
      {
        id: 'q-a6-1',
        question: '¿Qué es lo más importante que debes recordar sobre herramientas orquestadoras como FreeLLMAPI?',
        options: [
          'Que orquestan tus propias cuentas gratuitas con failover, no regalan llaves mágicas de terceros, y las credenciales van en servidor',
          'Que debes pegar tus llaves privadas dentro del HTML público',
          'Que saltan la seguridad de cuentas bancarias',
          'Que reemplazan el hosting de imágenes',
        ],
        correctIndex: 0,
        explanation: 'Cada proveedor exige registro propio y mantener llaves en entorno protegido evita robos de cuota o bloqueos.',
      },
      {
        id: 'q-a6-2',
        question: '¿Cuál es el mayor riesgo de seguridad al conectar servidores MCP de archivos a un modelo web?',
        options: [
          'Que lea o modifique archivos fuera de la carpeta autorizada si no hay aislamiento ni aprobación humana',
          'Que cambie la tipografía del navegador a serif',
          'Que mejore la velocidad de lectura',
          'Que cierre el Wi-Fi de la ciudad',
        ],
        correctIndex: 0,
        explanation: 'Restringir el directorio accesible y mantener "Ask every time" bloquea daños por errores o prompt injection.',
      },
      {
        id: 'q-a6-3',
        question: '¿Por qué usar la colección oficial anthropics/skills como referencia aunque operes con otro flujo?',
        options: [
          'Porque muestra la estructura canónica de instrucciones claras, límites y verificación para agentes',
          'Porque es un curso solo de fotografía analógica',
          'Porque cobra $500 mensuales obligatorios',
          'Porque funciona únicamente sin internet',
        ],
        correctIndex: 0,
        explanation: 'Sus patrones sirven para diseñar prompts y procedimientos consistentes con cualquier herramienta.',
      },
    ],
  },
  {
    id: 'l-a7',
    courseNumber: 3,
    courseTitle: 'Landing, Sistemas y WhatsApp',
    difficulty: 'avanzado',
    durationMin: 11,
    title: 'Afiliados Locales en Hotmart + Alta Ordenada en Base de Operaciones',
    summary: 'Cómo convertir tu Diagnóstico Digital de $47 en un producto escalable mediante vendedores locales y entrega en 1 minuto.',
    objective: 'Operar el ciclo completo: venta por Hotmart o manual → habilitación segura en SuperAdmin → auto-configuración del cliente con su JSON.',
    sourceRef: '03 §5 & 04 · Flujo $47 → Panel',
    sections: [
      {
        heading: 'Por qué Hotmart + habilitación verificada funciona desde la venta #1',
        body: 'Validar con 10 ventas reales activando manualmente el Gmail del cliente en 1 minuto dentro de la Consola SuperAdmin de Base de Operaciones evita pagar infraestructura de webhooks compleja antes de comprobar uso real del panel. Al llegar al volumen estable, conectas el webhook (v1.1) sobre una arquitectura ya probada.',
      },
      {
        heading: 'El canal multiplicador: afiliados locales con comisión clara',
        body: 'Un producto digital claro de $47 con entrega inmediata (Diagnóstico + acceso a Base de Operaciones + Constructores) permite reclutar freelancers, diseñadores o vendedores locales en Hotmart que ya tienen cartera de negocios pequeños y ganan comisión directa por cada cierre sin que tú operes la venta en frío.',
      },
    ],
    stepByStep: [
      'Publica el Diagnóstico Digital ($47, ancla $97, garantía clara) en Hotmart con checkout limpio.',
      'Prepara el kit de afiliado: los 3 ángulos que ya probaron clic + acceso al diagnóstico gratuito como carnada.',
      'Al entrar cada compra, habilita el Gmail exacto del cliente en la Consola SuperAdmin.',
      'Envía por WhatsApp el enlace directo + archivo JSON del diagnóstico para que su panel se configure al instante.',
    ],
    checklist: [
      'Flujo de entrega en 1 mensaje listo en respuestas rápidas',
      'Email exacto de Google del comprador verificado antes de habilitar acceso',
      'Material de prueba y guiones listos para primeros afiliados',
    ],
    templateScript: {
      label: 'Mensaje de bienvenida tras compra ($47)',
      content: '¡Listo [Nombre]! Tu Diagnóstico Digital y tu acceso en Base de Operaciones ya están activos para tu correo [email]. Entra con Google aquí, carga tu diagnóstico y en 30 segundos tienes todo preconfigurado.',
    },
    weeklyAction: 'Realiza un simulacro completo de punta a punta: quiz gratuito → JSON generado → habilitar cuenta prueba → cargar JSON en Constructor.',
    quiz: [
      {
        id: 'q-a7-1',
        question: '¿Qué ventaja estratégica ofrece vender el Diagnóstico Digital mediante Hotmart desde el día 1?',
        options: [
          'Procesamiento de pagos en moneda local y la posibilidad de activar fuerza comercial mediante afiliados con enlace único',
          'Eliminar el soporte por WhatsApp',
          'Ocultar el precio hasta después del cobro',
          'Regalar dominios .com perpetuos',
        ],
        correctIndex: 0,
        explanation: 'Hotmart resuelve métodos de pago locales en LATAM y abre la puerta a vendedores externos por comisión.',
      },
      {
        id: 'q-a7-2',
        question: '¿Por qué es sano empezar con validación manual en SuperAdmin en las primeras 10 ventas antes del webhook automático?',
        options: [
          'Te permite confirmar que los compradores realmente usan el panel y detectar fricciones reales en minutos',
          'Porque Firestore no soporta cuentas de Google',
          'Porque los webhooks son ilegales en servicios digitales',
          'Para hacer esperar 15 días al cliente',
        ],
        correctIndex: 0,
        explanation: 'Validar primero el comportamiento real del cliente evita sobre-ingeniería antes de probar la demanda.',
      },
      {
        id: 'q-a7-3',
        question: '¿Cómo protege Base de Operaciones los datos de cada comprador dentro del panel?',
        options: [
          'Autenticación con Google + reglas de Firestore que aíslan lecturas y escrituras estrictamente por cuenta',
          'Guardando todas las contraseñas en un archivo TXT público',
          'Compartiendo una sola cuenta de administrador para todos los clientes',
          'Sin ningún tipo de autenticación ni reglas',
        ],
        correctIndex: 0,
        explanation: 'Cada usuario solo accede a sus propios diagnósticos, progreso y proyectos web; nadie ve datos ajenos.',
      },
    ],
  },
  {
    id: 'l-a8',
    courseNumber: 1,
    courseTitle: 'Fundamentos de Conversión',
    difficulty: 'avanzado',
    durationMin: 9,
    title: 'Fórmula de Copy con Sustancia: Revelación + Número + Comentario',
    summary: 'Domina el patrón de copys que generan alcance masivo y mensajes calificados sin caer en sensacionalismo vacío.',
    objective: 'Escribir publicaciones de autoridad para Facebook, LinkedIn y reels usando la estructura exacta de 5 pasos probada en el archivo YUHAM.',
    sourceRef: '26 §10 · Patrón de Copys de Alto Alcance',
    sections: [
      {
        heading: 'Asombro genuino respaldado por números verificables',
        body: 'Los titulares que explotan en feeds de emprendedores combinan tres elementos: 1) Un gancho de revelación honesto ("Alguien ordenó esto en 4 pasos..."), 2) Números concretos comprobables dentro del gancho (2 minutos, 4 días, 11 industrias), y 3) Cierre enfocado en qué significa específicamente PARA TU NEGOCIO.',
      },
      {
        heading: 'Estructura fija de escaneo rápido (sin ruido visual)',
        body: 'Evita muros grises imposibles de leer en móvil. Usa: Revelación → "Qué significa esto" → 3 o 4 viñetas de capacidad real → Impacto directo en ventas → CTA de comentario único con palabra clave.',
      },
    ],
    stepByStep: [
      'Extrae 1 número real y sorprendente de tu proceso o caso (tiempo, pasos, ahorro, resultado).',
      'Redacta la línea 1 como revelación directa en máximo 12 palabras.',
      'Desglosa 3 o 4 bullets concretos que cualquiera pueda visualizar sin jerga.',
      'Cierra pidiendo una palabra clave exacta por comentario para entregar el recurso o diagnóstico.',
    ],
    checklist: [
      'Titular inicial contiene al menos 1 número concreto y real',
      'Traducción explícita de "qué significa esto para tu caja/tiempo"',
      'Un solo CTA de comentario claro al cierre',
    ],
    templateScript: {
      label: 'Plantilla YUHAM de Copy Escaneable',
      content: 'Alguien redujo [proceso de X horas] a [Y minutos] sin contratar agencia.\n\nQué hace exactamente:\n→ [Capacidad 1]\n→ [Capacidad 2]\n→ [Capacidad 3]\n\nPor qué importa para tu negocio: [beneficio tangible en ventas o tiempo].\nComenta [CLAVE] y te paso el enlace.',
    },
    weeklyAction: 'Publica un post escrito en Facebook o comunidad usando exactamente la plantilla de Revelación + 3 bullets + Palabra clave.',
    quiz: [
      {
        id: 'q-a8-1',
        question: '¿Qué elemento vuelve irresistible y creíble un gancho escrito desde la primera línea?',
        options: [
          'Un número concreto verificable combinado con una revelación práctica para el negocio',
          'Diez emojis de fuego al inicio sin explicar nada',
          'Tecnicismos en inglés incomprensibles',
          'Prometer riqueza instantánea sin trabajo',
        ],
        correctIndex: 0,
        explanation: 'Los números concretos detienen el escaneo rápido y establecen expectativa medible sin parecer humo.',
      },
      {
        id: 'q-a8-2',
        question: '¿Qué parte de la estructura convierte un dato interesante en interés comercial real para el dueño de negocio?',
        options: [
          'La sección "Qué significa esto para tu negocio" traduciéndolo a tiempo, orden o ventas',
          'Omitir la explicación y poner solo hashtags',
          'Escribir toda la publicación en mayúsculas',
          'Mandar tres enlaces diferentes al final',
        ],
        correctIndex: 0,
        explanation: 'La gente no compra características técnicas; compra lo que esas características liberan o venden en su operación.',
      },
      {
        id: 'q-a8-3',
        question: '¿Por qué usamos insignias limpias y listas cortas en lugar de emojis exagerados?',
        options: [
          'Mantiene la velocidad de lectura móvil con estética seria y premium de marca',
          'Porque las listas no cargan en Safari',
          'Para hacer el texto mucho más largo',
          'Para reducir los comentarios a cero',
        ],
        correctIndex: 0,
        explanation: 'Conservas la estructura escaneable sin sacrificar autoridad frente a clientes serios.',
      },
    ],
  },
  {
    id: 'l-a9',
    courseNumber: 3,
    courseTitle: 'Landing, Sistemas y WhatsApp',
    difficulty: 'avanzado',
    durationMin: 10,
    title: 'Flyers con QR + UTM (?src=flyer): Mide Ventas Físicas en Tiempo Real',
    summary: 'Convierte folletos impresos, tarjetas y mostradores en canales digitales medibles conectando códigos QR rastreables con WhatsApp.',
    objective: 'Generar enlaces limpios con ?src=flyer, distinguir visitas físicas de orgánicas y conectar el seguimiento en CRM o SuperAdmin.',
    sourceRef: 'Analítica QR y Atribución YUHAM',
    sections: [
      {
        heading: 'El problema del flyer tradicional: repartir a ciegas',
        body: 'Imprimir 1,000 volantes con tu enlace raíz sin parámetros te impide saber si funcionaron o fueron dinero tirado. Al añadir parámetros limpios como ?src=flyer&utm_medium=qr&utm_campaign=impreso, tu aplicación detecta automáticamente cuántos escaneos reales entraron y cuántos terminaron tocando el botón de WhatsApp.',
      },
      {
        heading: 'Diseño del flyer que realmente se escanea',
        body: 'El QR nunca debe ser el adorno chiquito en la esquina de una lista de 20 servicios. Un flyer de conversión tiene: 1) Un titular de dolor directo en letra grande, 2) Promesa de diagnóstico o beneficio gratis en 2 minutos, 3) QR contrastado de mínimo 3x3 cm con flecha e instrucción clara («Escanea ahora»), y 4) Nombre corto de dominio debajo.',
      },
    ],
    stepByStep: [
      'Copia tu enlace trackeable exacto: https://tu-dominio/?src=flyer&utm_medium=qr&utm_campaign=impreso.',
      'Genera un código QR en vector/SVG o PNG de alta resolución (sin comprimir ni deformar bordes).',
      'Prueba el QR impreso en hoja normal con dos teléfonos diferentes antes de mandar a litografía.',
      'Revisa semanalmente el panel de Analítica QR y compara escaneos contra conversaciones iniciadas en WhatsApp.',
    ],
    checklist: [
      'Mi enlace QR lleva los parámetros ?src=flyer&utm_medium=qr&utm_campaign=impreso',
      'El código QR mide al menos 3x3 cm con alto contraste oscuro sobre claro o claro sobre oscuro',
      'Comprobé que el botón WhatsApp mantiene el origen al navegar dentro de la web',
    ],
    templateScript: {
      label: 'Enlace estándar para cualquier QR impreso',
      content: 'https://yuham.digital/?src=flyer&utm_medium=qr&utm_campaign=impreso\n\nVariación para local/mostrador:\nhttps://yuham.digital/?src=qr&utm_medium=mostrador&utm_campaign=local_01',
    },
    weeklyAction: 'Imprime 10 pruebas en papel o tarjeta de presentación usando el enlace ?src=flyer y verifica que el escaneo quede registrado en tiempo real.',
    quiz: [
      {
        id: 'q-a9-1',
        question: '¿Para qué sirve añadir ?src=flyer&utm_medium=qr al enlace codificado dentro de un QR impreso?',
        options: [
          'Permite distinguir exactamente cuántas visitas y clics a WhatsApp provinieron del material físico frente a redes sociales',
          'Acelera el tiempo de secado de la tinta en imprenta',
          'Evita tener que pagar internet móvil',
          'Cambia el color del teléfono del cliente',
        ],
        correctIndex: 0,
        explanation: 'Sin parámetros de atribución es imposible saber qué campaña impresa generó retorno real.',
      },
      {
        id: 'q-a9-2',
        question: '¿Qué detalle físico suele arruinar la tasa de escaneo en volantes o carteles reales?',
        options: [
          'Imprimir el QR demasiado pequeño (<2 cm), con bajo contraste o sin llamada clara a qué gana la persona al escanear',
          'Poner un beneficio gratuito claro al lado del código',
          'Incluir el dominio escrito debajo por si falla la cámara',
          'Usar papel mate en lugar de charol brillante bajo foco',
        ],
        correctIndex: 0,
        explanation: 'El usuario necesita ver valor concreto («Diagnóstico gratis en 2 min») y poder enfocar la cámara al instante.',
      },
      {
        id: 'q-a9-3',
        question: '¿Qué debe conservar la aplicación web cuando un visitante llega desde ?src=flyer y luego navega a /diagnostico antes de tocar WhatsApp?',
        options: [
          'La atribución de sesión para registrar el clic final como proveniente del flyer físico',
          'Borrar cualquier parámetro tras el primer clic',
          'Bloquear el acceso a otras pestañas',
          'Abrir cinco ventanas emergentes',
        ],
        correctIndex: 0,
        explanation: 'Guardar la fuente en sessionStorage evita perder la atribución cuando el visitante explora varias rutas internas.',
      },
    ],
  },
];

export const ACADEMY_LESSONS: AcademyLesson[] = [
  ...ACADEMY_LESSONS_BEGINNER_INTERMEDIATE,
  ...ACADEMY_LESSONS_ADVANCED,
];
