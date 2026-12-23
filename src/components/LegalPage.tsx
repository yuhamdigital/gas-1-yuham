import React from 'react';
import { ArrowLeft, Mail, MessageSquare, ShieldCheck, Trash2 } from 'lucide-react';
import {
  BRAND_NAME,
  buildMailtoUrl,
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  DELIVERY_TIMEFRAME,
  OFFER_PRICING,
} from '../constants/brand';
import { trackAttributionEvent } from '../services/firebase';
import type { AppRoute } from '../types/yuham';

type LegalMode = 'privacidad' | 'terminos' | 'eliminacion-datos';

interface LegalPageProps {
  mode: LegalMode;
  onNavigate: (route: AppRoute) => void;
}

const LEGAL_TABS: { id: LegalMode; href: string; label: string }[] = [
  { id: 'privacidad', href: '/privacidad', label: 'Política de Privacidad' },
  { id: 'terminos', href: '/terminos', label: 'Términos de Servicio' },
  { id: 'eliminacion-datos', href: '/eliminacion-datos', label: 'Eliminación de Datos' },
];

export const LegalPage: React.FC<LegalPageProps> = ({ mode, onNavigate }) => {
  const titleMap: Record<LegalMode, string> = {
    privacidad: 'Política de Privacidad',
    terminos: 'Términos y Condiciones de Servicio',
    'eliminacion-datos': 'Solicitud de Eliminación de Datos',
  };

  const handleTabClick = (e: React.MouseEvent<HTMLAnchorElement>, target: LegalMode) => {
    e.preventDefault();
    void trackAttributionEvent('route_nav', `legal_tab_${target}`, target);
    onNavigate(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('hub');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="inline-flex items-center gap-2 text-sm text-[#DFBD75] hover:underline mb-7"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver al inicio
      </a>

      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DFBD75] mb-2">
        Documentación Legal Oficial · {BRAND_NAME}
      </p>
      <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#F5F0E8] mb-5 leading-tight">
        {titleMap[mode]}
      </h1>

      {/* Navegación clara entre los 3 documentos legales */}
      <nav
        aria-label="Documentos legales"
        className="flex flex-wrap gap-2 mb-7 p-1.5 rounded-2xl bg-[#141414] border border-[#C8A45C]/25"
      >
        {LEGAL_TABS.map((tab) => {
          const active = mode === tab.id;
          return (
            <a
              key={tab.id}
              href={tab.href}
              onClick={(e) => handleTabClick(e, tab.id)}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-display font-bold inline-flex items-center transition whitespace-nowrap ${
                active
                  ? 'bg-[#C8A45C] text-[#0D0D0D]'
                  : 'text-[#C4BEB2] hover:text-[#F5F0E8] hover:bg-[#1F1F1F]'
              }`}
            >
              {tab.label}
            </a>
          );
        })}
      </nav>

      <div className="surface-card-luxe border border-[#C8A45C]/30 rounded-[22px] p-6 sm:p-8 space-y-6 text-sm text-[#C4BEB2] leading-relaxed">
        {mode === 'privacidad' && (
          <>
            <section>
              <h2 className="font-display font-bold text-base text-[#F5F0E8] mb-2">
                1. Responsable y datos que recopilamos en el sitio
              </h2>
              <p>
                {BRAND_NAME} (contacto oficial: <strong className="text-[#F5F0E8]">{CONTACT_EMAIL}</strong>) recopila únicamente la información que proporcionas voluntariamente en nuestros formularios de Diagnóstico Digital, solicitud de auditoría de sistemas y contacto directo (nombre comercial, rubro, oferta estrella, correo electrónico o número de WhatsApp). No solicitamos ni almacenamos datos bancarios ni contraseñas privadas en formularios públicos.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-base text-[#F5F0E8] mb-2">
                2. Formularios, atención por WhatsApp y Base de Operaciones
              </h2>
              <p>
                Los formularios públicos preparan el mensaje hacia nuestro canal oficial de WhatsApp o correo para agilizar tu atención comercial. Si utilizas nuestra plataforma privada Base de Operaciones, el acceso se valida con Google Authentication y tus diagnósticos, proyectos y avances académicos se resguardan de forma aislada bajo tu cuenta.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-base text-[#F5F0E8] mb-2">
                3. Cookies, consentimiento RGPD (España / UE) y píxeles de medición
              </h2>
              <p className="mb-2">
                Este sitio utiliza cookies técnicas necesarias para recordar tus preferencias (por ejemplo, tu decisión de cookies o evitar que un aviso se repita durante 7 días). Únicamente si otorgas tu consentimiento expreso mediante el aviso de cookies activamos:
              </p>
              <ul className="list-disc pl-5 space-y-1 mb-2">
                <li>
                  <strong className="text-[#F5F0E8]">Analítica (Google Analytics 4):</strong> medición estadística agregada de visitas y atribución de origen.
                </li>
                <li>
                  <strong className="text-[#F5F0E8]">Marketing (Píxel de Meta y Píxel de TikTok):</strong> atribución de conversiones y optimización de campañas.
                </li>
              </ul>
              <p>
                Puedes aceptar, rechazar las cookies no esenciales o retirar tu consentimiento en cualquier momento desde el enlace <strong className="text-[#F5F0E8]">«Cookies»</strong> ubicado en el pie de página de todo el sitio, sin perder acceso a la información principal.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-base text-[#F5F0E8] mb-2">
                4. Derechos de acceso, rectificación, cancelación (ARCO) y retiro
              </h2>
              <p>
                Puedes solicitar la consulta, corrección, retiro de consentimiento o eliminación definitiva de tus datos personales escribiendo a{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#DFBD75] hover:underline font-semibold">
                  {CONTACT_EMAIL}
                </a>{' '}
                o revisando el procedimiento directo en nuestra página de{' '}
                <a
                  href="/eliminacion-datos"
                  onClick={(e) => handleTabClick(e, 'eliminacion-datos')}
                  className="text-[#DFBD75] hover:underline font-semibold"
                >
                  Eliminación de Datos
                </a>
                .
              </p>
            </section>
          </>
        )}

        {mode === 'terminos' && (
          <>
            <section>
              <h2 className="font-display font-bold text-base text-[#F5F0E8] mb-2">
                1. Alcance de los servicios digitales
              </h2>
              <p>
                {BRAND_NAME} ofrece servicios y productos digitales orientados a conversión comercial: Diagnóstico Digital de 30 días (${OFFER_PRICING.diagnosticoLaunch} USD tarifa de lanzamiento), Páginas de Alta Conversión (desde ${OFFER_PRICING.landingLaunch} USD), Gestión mensual de Anuncios en Meta y TikTok (${OFFER_PRICING.adsMonthlyLaunch} USD/mes sin incluir pauta directa a plataforma), Sistemas a Medida bajo cotización escrita y acceso a Base de Operaciones.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-base text-[#F5F0E8] mb-2">
                2. Pagos, entregas y soporte
              </h2>
              <p>
                En Páginas de Alta Conversión recibes tu primera versión funcional en {DELIVERY_TIMEFRAME.landingFirstVersionDays} días hábiles y la publicación final ajustada en {DELIVERY_TIMEFRAME.landingTotalDays} días hábiles tras recibir tu información base, incluyendo 1 ronda completa de ajustes antes de publicar. En gestión de anuncios el presupuesto publicitario se paga directamente en tu cuenta de Meta o TikTok; no existen permanencias forzosas.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-base text-[#F5F0E8] mb-2">
                3. Garantías y reembolsos
              </h2>
              <p>
                En el Diagnóstico Digital completo, si el informe entregado no te ofrece una ruta clara y ejecutable para tu negocio, devolvemos el 100% de tu pago. En Páginas de Ventas, si la propuesta inicial no encaja tras la revisión, ajustamos el enfoque o no abonas el saldo final. Las compras procesadas a través de plataformas externas como Hotmart se rigen adicionalmente por la ventana de garantía vigente en su checkout.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-base text-[#F5F0E8] mb-2">
                4. Propiedad de los entregables y contacto
              </h2>
              <p>
                Una vez liquidado el servicio acordado, los archivos HTML exportados, textos y activos desarrollados para tu marca pertenecen a tu negocio sin rentas ocultas ni bloqueos técnicos. Para soporte o consultas contractuales escríbenos a{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#DFBD75] hover:underline font-semibold">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </section>
          </>
        )}

        {mode === 'eliminacion-datos' && (
          <>
            <section className="rounded-2xl bg-[#121212] border border-[#C8A45C]/40 p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#DFBD75]">
                <Trash2 className="w-4 h-4 shrink-0" />
                Instrucciones directas · Plazo máximo 72 horas
              </div>
              <p className="text-base text-[#F5F0E8] font-medium">
                Para eliminar tus datos escríbenos a{' '}
                <strong className="text-[#DFBD75]">{CONTACT_EMAIL}</strong> o a nuestro{' '}
                <strong className="text-[#DFBD75]">WhatsApp oficial</strong> con el asunto{' '}
                <strong className="font-mono-num text-[#F5F0E8]">ELIMINAR</strong> y tus registros se borrarán definitivamente en un máximo de{' '}
                <strong className="text-[#DFBD75]">72 horas hábiles</strong>.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-base text-[#F5F0E8] mb-2">
                1. Qué datos se eliminan cuando lo solicitas
              </h2>
              <ul className="space-y-2 list-disc pl-5">
                <li>Perfil de usuario, correo electrónico y registros asociados en Base de Operaciones.</li>
                <li>Diagnósticos guardados, borradores del constructor web y progreso en la academia.</li>
                <li>Datos de contacto comercial enviados mediante formularios del sitio (nombre, rubro o número de WhatsApp).</li>
                <li>Historial de conversación comercial y registros vinculados en nuestras bases operativas.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display font-bold text-base text-[#F5F0E8] mb-2">
                2. Cómo enviar tu solicitud en menos de 1 minuto
              </h2>
              <p className="mb-4">
                Incluye en tu mensaje el correo electrónico o número de WhatsApp con el que interactuaste para ubicar y depurar el registro exacto sin demoras. Recibirás confirmación por el mismo medio una vez completado el borrado.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={buildMailtoUrl(
                    'ELIMINAR',
                    'Hola equipo YUHAM.DIGITAL,\n\nSolicito la eliminación definitiva de mis datos personales.\n\nCorreo o WhatsApp registrado:\nMotivo (opcional):',
                  )}
                  onClick={() =>
                    void trackAttributionEvent('cta_click', 'legal_eliminar_email', 'eliminacion-datos')
                  }
                  className="btn-gold-shimmer flex-1 min-h-[44px] px-4 py-3 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  Enviar correo con asunto ELIMINAR
                </a>

                <a
                  href={buildWhatsAppUrl(
                    'Asunto: ELIMINAR. Hola, solicito la eliminación de mis datos registrados en yuham.digital.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    void trackAttributionEvent('cta_click', 'legal_eliminar_whatsapp', 'eliminacion-datos')
                  }
                  className="flex-1 min-h-[44px] px-4 py-3 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2418] border border-[#C8A45C]/40 text-[#F5F0E8] font-display font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition"
                >
                  <MessageSquare className="w-4 h-4 text-[#DFBD75] shrink-0" />
                  Solicitar por WhatsApp (ELIMINAR)
                </a>
              </div>
            </section>

            <section className="flex items-start gap-2.5 pt-4 border-t border-white/10 text-xs text-[#B8B2A6]">
              <ShieldCheck className="w-4 h-4 text-[#DFBD75] shrink-0 mt-0.5" />
              <span>
                Nota sobre plataformas externas: las métricas agregadas y anónimas gestionadas por Google, Meta o TikTok están sujetas a sus propios paneles de privacidad y preferencias de anuncios.
              </span>
            </section>
          </>
        )}
      </div>
    </main>
  );
};
