import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import {
  BRAND_NAME,
  buildWhatsAppUrl,
  HOTMART_397_URL,
  HOTMART_47_URL,
  OFFER_PRICING,
  PRIMARY_SERVICE_NAME,
  SISTEMA_397_VALUE_STACK,
  WHATSAPP_DISPLAY,
} from '../constants/brand';

export type PresentationMode = 'diagnostico' | 'pagina-199' | 'sistema-397';

export interface PresentationContent {
  mode: PresentationMode;
  fileName: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  priceLine: string;
  qrUrl: string;
  qrLabel: string;
  ctaText: string;
  ctaUrl: string;
  sections: {
    heading: string;
    body?: string;
    bullets?: string[];
  }[];
}

export function getPresentationContent(mode: PresentationMode): PresentationContent {
  if (mode === 'diagnostico') {
    const waUrl = buildWhatsAppUrl('Hola, revisé la presentación del Diagnóstico Digital ($47) y quiero arrancar.');
    return {
      mode,
      fileName: 'presentacion-diagnostico-digital-yuham.pdf',
      eyebrow: 'Presentación · Diagnóstico Digital',
      title: 'Diagnóstico Digital — sabe EXACTAMENTE qué le falta a tu negocio (y qué NO gastar)',
      subtitle: '8 preguntas en 2 minutos → 3 hallazgos adaptados a TU negocio + Plan de Acción en PDF.',
      priceLine: `$${OFFER_PRICING.diagnosticoLaunch} USD · sin tarjeta recurrente · resultado en horas`,
      qrUrl: HOTMART_47_URL,
      qrLabel: 'Escanea para pagar $47 directo en Hotmart',
      ctaText: '¿Arrancamos con tu negocio? Responde aquí 👇',
      ctaUrl: waUrl,
      sections: [
        {
          heading: '1. Qué es',
          body: 'Una evaluación práctica de 8 preguntas en 2 minutos que aterriza exactamente qué frena las ventas de tu negocio hoy, sin consejos genéricos ni tecnicismos.',
        },
        {
          heading: '2. Los 3 hallazgos explicados',
          bullets: [
            'Visibilidad y mensaje: QUÉ es (tu propuesta en 2 redes clave), POR QUÉ importa (si no te entienden en 5 segundos, se van), CÓMO se arregla (canvas de 1 página + bio directa o lo hacemos por ti).',
            'Página y conversión: QUÉ es (tu punto de caída a WhatsApp), POR QUÉ importa (responder lo mismo 20 veces enfría ventas), CÓMO se arregla (estructura en 5 bloques con herramienta simple o entrega lista).',
            'Anuncios sin quemar dinero: QUÉ es (píxel + campaña de mensajes), POR QUÉ importa (el botón Promocionar gasta en curiosos), CÓMO se arregla (prueba controlada $3–5/día × 7 días).',
          ],
        },
        {
          heading: '3. El Plan de Acción incluye',
          bullets: [
            'Ruta ordenada en secuencia: qué hacer primero y qué dejar para después.',
            'Qué NO necesitas pagar todavía para proteger tu flujo de caja.',
            'Herramientas concretas para arrancar HOY (modo hazlo tú o delegable).',
            'Acceso a tu Base de Operaciones con 30 días guiados.',
          ],
        },
        {
          heading: '4. Cómo funciona (3 pasos)',
          bullets: [
            'Paso 1: Respondes las 8 preguntas en 2 minutos.',
            'Paso 2: Confirmas tu pago único de $47 USD.',
            'Paso 3: Recibes tu Plan de Acción en PDF + acceso a Base de Operaciones + 30 días guiado.',
          ],
        },
      ],
    };
  }

  if (mode === 'pagina-199') {
    const waUrl = buildWhatsAppUrl('Hola, revisé la presentación de la Página de Ventas ($199) y quiero arrancar.');
    return {
      mode,
      fileName: 'presentacion-pagina-ventas-199-yuham.pdf',
      eyebrow: 'Presentación · Página de Ventas',
      title: 'Página de Ventas — la pieza que convierte visitas en mensajes',
      subtitle: 'UN objetivo: que te escriban listos para comprar por WhatsApp.',
      priceLine: `$${OFFER_PRICING.landingLaunch} USD una vez`,
      qrUrl: waUrl,
      qrLabel: 'Escanea para iniciar tu página por WhatsApp',
      ctaText: '¿Arrancamos con tu negocio? Responde 👇',
      ctaUrl: waUrl,
      sections: [
        {
          heading: '1. El problema',
          body: 'Tienes redes y WhatsApp, pero el cliente no encuentra DÓNDE caer. Tu competencia sí.',
        },
        {
          heading: '2. Qué es',
          body: 'Una página enfocada en UN solo objetivo: convertir cada visita desde redes, anuncios o referidos en un mensaje claro hacia tu WhatsApp.',
        },
        {
          heading: '3. Qué incluye',
          bullets: [
            'Diseño adaptado a tu marca y paleta oficial.',
            'Textos pensados para responder objeciones y vender.',
            'Botón directo a WhatsApp con mensaje precargado.',
            'Optimizada primero para celular y carga rápida.',
            'Lista clara de servicios o productos + preguntas frecuentes.',
          ],
        },
        {
          heading: '4. Casos de uso ilustrativos',
          bullets: [
            'Barbería (ilustrativo): servicios, precios y reserva en 1 clic.',
            'Estética (ilustrativo): tratamientos, dudas frecuentes y cita por WhatsApp.',
            'Tienda (ilustrativo): producto estrella, beneficios y pedido directo.',
            'Servicio local (ilustrativo): cobertura por ciudad y solicitud inmediata.',
          ],
        },
        {
          heading: '5. Cómo funciona',
          body: 'Nos pasas la información básica de tu oferta, fotos y WhatsApp — en días tu página queda publicada y lista para recibir mensajes.',
        },
      ],
    };
  }

  const waUrl = buildWhatsAppUrl('Quiero el Sistema de $397');
  const qrTarget = HOTMART_397_URL && HOTMART_397_URL.startsWith('https://') ? HOTMART_397_URL : waUrl;
  return {
    mode: 'sistema-397',
    fileName: 'presentacion-sistema-captacion-397-yuham.pdf',
    eyebrow: `Presentación · ${PRIMARY_SERVICE_NAME}`,
    title: `${PRIMARY_SERVICE_NAME} — el negocio que consigue clientes por sí solo`,
    subtitle: 'No es falta de clientes — es falta de sistema.',
    priceLine: `$${OFFER_PRICING.sistema397Launch} USD (valor por separado $${OFFER_PRICING.sistema397Regular} USD) · quedan 3 cupos`,
    qrUrl: qrTarget,
    qrLabel:
      HOTMART_397_URL && HOTMART_397_URL.startsWith('https://')
        ? 'Escanea para pagar en Hotmart'
        : 'Escanea para apartar tu cupo por WhatsApp',
    ctaText: '¿Arrancamos con tu negocio? Responde aquí 👇',
    ctaUrl: waUrl,
    sections: [
      {
        heading: '1. Las 5 piezas del sistema',
        bullets: SISTEMA_397_VALUE_STACK.map(
          (item) => `${item.label} ($${item.value}) — ${item.detail}.`,
        ),
      },
      {
        heading: '2. Por qué todo junto',
        body: 'Cada pieza alimenta la siguiente: la estrategia define el mensaje, la página convierte visitas, el pack visual detiene el scroll y la campaña de 7 días trae prospectos reales al chat.',
      },
      {
        heading: '3. Cómo funciona (3 pasos)',
        bullets: [
          'Paso 1: Me escribes por WhatsApp.',
          'Paso 2: Hacemos una llamada corta para definir tu oferta y materiales.',
          'Paso 3: En días tienes tu sistema listo captando clientes.',
        ],
      },
      {
        heading: '4. Disponibilidad',
        body: 'Trabajamos pocos negocios en simultáneo para entregar en días: solo 3 cupos disponibles en este ciclo.',
      },
    ],
  };
}

export async function generateQrDataUrl(targetUrl: string): Promise<string> {
  return QRCode.toDataURL(targetUrl, {
    width: 240,
    margin: 2,
    color: {
      dark: '#0D0D0D',
      light: '#F5F0E8',
    },
  });
}

export async function downloadPresentationPdf(mode: PresentationMode): Promise<void> {
  const content = getPresentationContent(mode);
  const qrDataUrl = await generateQrDataUrl(content.qrUrl);

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const maxWidth = pageWidth - margin * 2;

  const paintPageBg = () => {
    doc.setFillColor(13, 13, 13);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');
    // Subtle gold top rule
    doc.setFillColor(200, 164, 92);
    doc.rect(0, 0, pageWidth, 2.5, 'F');
  };

  paintPageBg();

  let y = 18;
  // Brand header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(200, 164, 92);
  doc.text(`${BRAND_NAME}  ·  ${content.eyebrow.toUpperCase()}`, margin, y);
  y += 10;

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(245, 240, 232);
  const titleLines = doc.splitTextToSize(content.title.replace(/→/g, '->'), maxWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 8.2 + 3;

  // Subtitle
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(196, 190, 178);
  const subLines = doc.splitTextToSize(content.subtitle.replace(/→/g, '->'), maxWidth);
  doc.text(subLines, margin, y);
  y += subLines.length * 5.6 + 6;

  // Gold divider
  doc.setDrawColor(200, 164, 92);
  doc.setLineWidth(0.4);
  doc.line(margin, y, pageWidth - margin, y);
  y += 9;

  // Sections
  for (const sec of content.sections) {
    if (y > pageHeight - 52) {
      doc.addPage();
      paintPageBg();
      y = 20;
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(223, 189, 117);
    doc.text(sec.heading, margin, y);
    y += 6.5;

    if (sec.body) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(232, 226, 214);
      const bodyLines = doc.splitTextToSize(sec.body.replace(/—/g, '-').replace(/→/g, '->'), maxWidth);
      doc.text(bodyLines, margin, y);
      y += bodyLines.length * 5 + 4;
    }

    if (sec.bullets) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(220, 214, 202);
      for (const bullet of sec.bullets) {
        const cleaned = `• ${bullet.replace(/—/g, '-').replace(/→/g, '->')}`;
        const lines = doc.splitTextToSize(cleaned, maxWidth - 2);
        if (y + lines.length * 4.8 > pageHeight - 40) {
          doc.addPage();
          paintPageBg();
          y = 20;
        }
        doc.text(lines, margin + 2, y);
        y += lines.length * 4.6 + 2.2;
      }
      y += 2;
    }

    y += 3.5;
  }

  // Price & QR Footer Card
  if (y > pageHeight - 62) {
    doc.addPage();
    paintPageBg();
    y = 24;
  }

  doc.setFillColor(24, 22, 18);
  doc.setDrawColor(200, 164, 92);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, y, maxWidth, 46, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(223, 189, 117);
  doc.text('INVERSIÓN Y SIGUIENTE PASO', margin + 6, y + 9);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12.5);
  doc.setTextColor(245, 240, 232);
  const priceLines = doc.splitTextToSize(content.priceLine, maxWidth - 50);
  doc.text(priceLines, margin + 6, y + 17);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(196, 190, 178);
  doc.text(content.qrLabel, margin + 6, y + 29);
  doc.text(`WhatsApp: ${WHATSAPP_DISPLAY}  ·  yuham.digital`, margin + 6, y + 36);
  const linkHint = doc.splitTextToSize(content.qrUrl, maxWidth - 50);
  doc.setFontSize(7.5);
  doc.setTextColor(200, 164, 92);
  doc.text(linkHint.slice(0, 2), margin + 6, y + 41.5);

  // Embedded QR Code
  doc.addImage(qrDataUrl, 'PNG', pageWidth - margin - 38, y + 5, 33, 33);

  doc.save(content.fileName);
}
