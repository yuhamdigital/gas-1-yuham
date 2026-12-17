import type { SystemVertical } from '../types/yuham';

/**
 * Los 10 giros exactos de 03_ESTRUCTURAS_Y_COPIES.md §4 + Card 11
 * REGLA DURA: cero mención de precios y cero mención de IA/AI en /sistemas.
 */
export const SYSTEM_VERTICALS: SystemVertical[] = [
  {
    id: 'restaurantes',
    number: '01',
    name: 'Restaurantes y comida',
    problem: 'Pedidos por DM que se pierden entre mensajes, clientes que compran una vez y no vuelven.',
    system: 'Menú digital con pedidos directos a cocina o WhatsApp + historial automático de clientes frecuentes.',
    benefits: [
      'Cero pedidos perdidos en horas pico',
      'Promociones directas a quien ya te compró antes',
      'Cuentas claras al cierre del día sin cuaderno',
    ],
    mockupImage: '/assets/mockups/mockup-restaurante.png',
  },
  {
    id: 'tiendas',
    number: '02',
    name: 'Tiendas y retail',
    problem: 'No sabes exactamente qué tienes en bodega ni qué rota más; el inventario es un misterio.',
    system: 'Catálogo organizado + control de inventario simple + alertas tempranas de reposición.',
    benefits: [
      'Nunca más perder una venta por no saber si hay talla o stock',
      'Pedidos de mercancía a tiempo',
      'Promociones enfocadas en los productos que sí dejan margen',
    ],
    mockupImage: '/src/assets/images/sys_tiendas_retail_1796502194537.jpg',
  },
  {
    id: 'barberias',
    number: '03',
    name: 'Barberías y salones',
    problem: 'Agenda por WhatsApp en caos, sillas vacías a mitad de tarde y citas que el cliente olvida.',
    system: 'Agenda de citas por especialista con confirmación y recordatorio automático antes de la hora.',
    benefits: [
      'Menos huecos muertos entre turnos',
      'Cupos llenos sin contestar mensajes todo el día',
      'Cero «se me olvidó la cita»',
    ],
    mockupImage: '/assets/mockups/mockup-barberia.png',
  },
  {
    id: 'clinicas',
    number: '04',
    name: 'Clínicas y consultorios',
    problem: 'Seguimiento de pacientes en papel o chats sueltos; el control de retornos y controles no existe.',
    system: 'Agenda clínica + expediente ordenado de cada paciente + recordatorios de control.',
    benefits: [
      'Pacientes que regresan a tiempo a sus controles',
      'Historial completo accesible en un clic',
      'Recepción tranquila sin filas ni carpetas extraviadas',
    ],
    mockupImage: '/assets/mockups/mockup-clinica.png',
  },
  {
    id: 'gimnasios',
    number: '05',
    name: 'Gimnasios y entrenadores',
    problem: 'Membresías vencidas que nadie cobra a tiempo y rutinas en PDF perdidas en el teléfono.',
    system: 'Control de miembros y pagos + entrega de rutinas por alumno + avisos de renovación.',
    benefits: [
      'Renovaciones que llegan antes de que venza el mes',
      'Alumnos con seguimiento claro y menos abandono',
      'Control real de ingresos recurrentes',
    ],
    mockupImage: '/src/assets/images/sys_gimnasios_fit_1796502193973.jpg',
  },
  {
    id: 'inmobiliarias',
    number: '06',
    name: 'Inmobiliarias y agentes',
    problem: 'Propiedades regadas por chats y hojas de cálculo; los interesados preguntan y se enfrían.',
    system: 'Vitrina privada de propiedades + captura de interesados con presupuesto y zona preferida.',
    benefits: [
      'Cada prospecto llega filtrado con lo que realmente busca',
      'Ningún interesado queda sin seguimiento',
      'Tu cartera se muestra ordenada y profesional',
    ],
    mockupImage: '/assets/mockups/mockup-inmobiliaria.png',
  },
  {
    id: 'talleres',
    number: '07',
    name: 'Talleres automotrices',
    problem: 'Órdenes de trabajo de palabra; nadie recuerda qué vehículo trajo qué falla o repuesto.',
    system: 'Órdenes digitales de ingreso + historial técnico por placa + cotizaciones con aprobación rápida.',
    benefits: [
      'Cero malentendidos de «eso no fue lo que acordamos»',
      'Clientes que vuelven porque confían en su historial',
      'Control exacto de trabajos en curso y terminados',
    ],
    mockupImage: '/src/assets/images/sys_talleres_auto_1796502195604.jpg',
  },
  {
    id: 'colegios',
    number: '08',
    name: 'Colegios y academias',
    problem: 'Comunicación con padres en grupos desordenados y procesos de matrícula llenos de papeles.',
    system: 'Portal de inscripciones + comunicados segmentados por grupo o curso + control de mensualidades.',
    benefits: [
      'Inscripciones ordenadas sin filas eternas',
      'Avisos importantes que sí leen los representantes',
      'Imagen institucional que respalda el valor de tu academia',
    ],
    mockupImage: '/src/assets/images/sys_colegios_edu_1796502194220.jpg',
  },
  {
    id: 'delivery',
    number: '09',
    name: 'Delivery y logística local',
    problem: 'Pedidos por llamada, rutas improvisadas y clientes escribiendo cada 10 minutos «¿dónde va mi pedido?».',
    system: 'Registro central de despachos + asignación de rutas + estado visible en tiempo real para el cliente.',
    benefits: [
      'Menos llamadas preguntando por la entrega',
      'Rutas organizadas que ahorran tiempo y combustible',
      'Cliente informado que vuelve a pedir sin dudar',
    ],
    mockupImage: '/src/assets/images/sys_delivery_logistica_1796502195556.jpg',
  },
  {
    id: 'profesionales',
    number: '10',
    name: 'Profesionales independientes',
    problem: 'Abogados, contadores y consultores con expedientes divididos entre correo, WhatsApp y carpetas.',
    system: 'Portal privado de clientes + expedientes centralizados + seguimiento de hitos de cada caso.',
    benefits: [
      'Cada caso o declaración accesible en segundos',
      'Imagen de firma sólida desde el primer contacto',
      'Cero documentos extraviados ni fechas vencidas',
    ],
    mockupImage: '/src/assets/images/sys_profesionales_b2b_1796502196690.jpg',
  },
];

export const CUSTOM_OTHER_VERTICAL = {
  id: 'otro',
  number: '11',
  name: 'Mi negocio no está aquí',
  tagline: 'Si existe un proceso repetido en tu operación, se puede ordenar y sistematizar a tu medida.',
};
