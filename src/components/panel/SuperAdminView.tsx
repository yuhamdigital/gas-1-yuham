import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  Check,
  CheckCircle2,
  Copy,
  QrCode,
  RefreshCw,
  Shield,
  UserCheck,
  Users,
  UserX,
} from 'lucide-react';
import {
  listAccountGrants,
  listAnalyticsEventsFromCloud,
  upsertAccountGrant,
  type AccountGrantRecord,
} from '../../services/firebase';
import type { AttributionEventPayload } from '../../types/yuham';
import {
  buildFlyerTrackingUrl,
  readLocalAttributionEvents,
  summarizeAttributionEvents,
} from '../../utils/analyticsTracker';

interface SuperAdminViewProps {
  adminUid: string;
  adminEmail: string;
}

type AdminSubTab = 'grants' | 'analytics';

export const SuperAdminView: React.FC<SuperAdminViewProps> = ({
  adminUid,
  adminEmail,
}) => {
  const [subTab, setSubTab] = useState<AdminSubTab>('grants');
  const [grants, setGrants] = useState<AccountGrantRecord[]>([]);
  const [loadingGrants, setLoadingGrants] = useState(true);
  const [emailInput, setEmailInput] = useState('');
  const [clientNameInput, setClientNameInput] = useState('');
  const [noteInput, setNoteInput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [events, setEvents] = useState<AttributionEventPayload[]>([]);
  const [loadingAnalytics, setLoadingAnalytics] = useState(false);
  const [copiedQrUrl, setCopiedQrUrl] = useState(false);

  const flyerTrackingUrl = useMemo(() => {
    if (typeof window !== 'undefined' && window.location.origin.startsWith('http')) {
      return buildFlyerTrackingUrl(window.location.origin);
    }
    return buildFlyerTrackingUrl('https://yuham.digital');
  }, []);

  const loadGrants = async () => {
    setLoadingGrants(true);
    try {
      const list = await listAccountGrants(adminUid);
      setGrants(list);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingGrants(false);
    }
  };

  const loadAnalytics = async () => {
    setLoadingAnalytics(true);
    try {
      const cloudEvents = await listAnalyticsEventsFromCloud();
      const localEvents = readLocalAttributionEvents();
      const seen = new Set<string>();
      const merged: AttributionEventPayload[] = [];
      for (const ev of [...cloudEvents, ...localEvents]) {
        const key = ev.id || `${ev.eventType}_${ev.source}_${ev.target}_${ev.timestamp}`;
        if (!seen.has(key)) {
          seen.add(key);
          merged.push(ev);
        }
      }
      setEvents(merged);
    } catch (err) {
      console.error(err);
      setEvents(readLocalAttributionEvents());
    } finally {
      setLoadingAnalytics(false);
    }
  };

  useEffect(() => {
    loadGrants();
    loadAnalytics();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adminUid]);

  const analyticsSummary = useMemo(() => summarizeAttributionEvents(events), [events]);

  const handleGrantAccess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      await upsertAccountGrant({
        email: emailInput.trim(),
        status: 'active',
        clientName: clientNameInput,
        note: noteInput || 'Habilitado manualmente tras compra ($47 / Sistema)',
        adminUid,
      });
      setEmailInput('');
      setClientNameInput('');
      setNoteInput('');
      setFeedback('Cuenta habilitada correctamente.');
      await loadGrants();
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'No se pudo habilitar la cuenta.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (grant: AccountGrantRecord) => {
    const nextStatus = grant.status === 'active' ? 'revoked' : 'active';
    await upsertAccountGrant({
      email: grant.email,
      status: nextStatus,
      clientName: grant.clientName,
      note: grant.note,
      adminUid,
    });
    await loadGrants();
  };

  const handleCopyQrUrl = async () => {
    try {
      await navigator.clipboard.writeText(flyerTrackingUrl);
      setCopiedQrUrl(true);
      setTimeout(() => setCopiedQrUrl(false), 1800);
    } catch {
      setCopiedQrUrl(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#161616] border border-[#C8A45C]/40 rounded-[24px] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-[#C8A45C]" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8A45C]">
                Consola SuperAdmin
              </p>
              <h2 className="font-display font-extrabold text-xl text-[#F5F0E8]">
                Control de cuentas y analítica de QR / Clics
              </h2>
            </div>
          </div>
          <span className="text-xs font-mono-num text-[#B8B2A6]">{adminEmail}</span>
        </div>

        {/* Sub-Tab Selector */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            type="button"
            onClick={() => setSubTab('grants')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-display font-bold cursor-pointer transition ${
              subTab === 'grants'
                ? 'bg-[#C8A45C] text-[#0D0D0D]'
                : 'bg-[#1F1F1F] text-[#B8B2A6] hover:text-[#F5F0E8]'
            }`}
          >
            <Users className="w-4 h-4" />
            Altas y accesos ({grants.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setSubTab('analytics');
              loadAnalytics();
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-display font-bold cursor-pointer transition ${
              subTab === 'analytics'
                ? 'bg-[#C8A45C] text-[#0D0D0D]'
                : 'bg-[#1F1F1F] text-[#B8B2A6] hover:text-[#F5F0E8]'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Analítica QR y Clics ({analyticsSummary.totalEvents})
          </button>
        </div>

        {subTab === 'grants' ? (
          <>
            <form onSubmit={handleGrantAccess} className="grid md:grid-cols-12 gap-3 mb-6">
              <div className="md:col-span-4">
                <label
                  htmlFor="admin-client-email"
                  className="block text-[11px] uppercase tracking-wider text-[#B8B2A6] mb-1"
                >
                  Correo Gmail del comprador *
                </label>
                <input
                  id="admin-client-email"
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="cliente@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/30 text-sm text-[#F5F0E8] focus:border-[#C8A45C] focus:outline-none"
                />
              </div>
              <div className="md:col-span-3">
                <label
                  htmlFor="admin-client-name"
                  className="block text-[11px] uppercase tracking-wider text-[#B8B2A6] mb-1"
                >
                  Nombre o negocio
                </label>
                <input
                  id="admin-client-name"
                  type="text"
                  value={clientNameInput}
                  onChange={(e) => setClientNameInput(e.target.value)}
                  placeholder="Ej: Taller Motor Fino"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/30 text-sm text-[#F5F0E8] focus:border-[#C8A45C] focus:outline-none"
                />
              </div>
              <div className="md:col-span-3">
                <label
                  htmlFor="admin-client-note"
                  className="block text-[11px] uppercase tracking-wider text-[#B8B2A6] mb-1"
                >
                  Nota (Hotmart / WhatsApp)
                </label>
                <input
                  id="admin-client-note"
                  type="text"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Ej: Diagnóstico $47 pagado"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/30 text-sm text-[#F5F0E8] focus:border-[#C8A45C] focus:outline-none"
                />
              </div>
              <div className="md:col-span-2 flex items-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-sm hover:brightness-105 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? 'Guardando...' : 'Habilitar'}
                </button>
              </div>
            </form>

            {feedback && (
              <p className="text-xs text-emerald-400 mb-4 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                {feedback}
              </p>
            )}

            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-bold text-sm text-[#F5F0E8]">
                Cuentas autorizadas ({grants.length})
              </h3>
              <button
                type="button"
                onClick={loadGrants}
                className="inline-flex items-center gap-1.5 text-xs text-[#C8A45C] hover:underline cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Actualizar
              </button>
            </div>

            {loadingGrants ? (
              <p className="text-xs text-[#B8B2A6] py-6">Cargando lista de accesos...</p>
            ) : grants.length === 0 ? (
              <p className="text-xs text-[#B8B2A6] py-6">
                Aún no hay cuentas de clientes registradas. Usa el formulario superior para habilitar el primer Gmail.
              </p>
            ) : (
              <div className="space-y-2">
                {grants.map((g) => (
                  <div
                    key={g.id}
                    className="bg-[#1F1F1F] border border-white/10 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-mono-num text-sm font-bold text-[#F5F0E8]">{g.email}</p>
                      <p className="text-xs text-[#B8B2A6]">
                        {g.clientName || 'Sin nombre'} · {g.note || 'Acceso habilitado'}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded ${
                          g.status === 'active'
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : 'bg-[#E85D3A]/15 text-[#E85D3A]'
                        }`}
                      >
                        {g.status === 'active' ? 'Activo' : 'Revocado'}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(g)}
                        className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-[#161616] hover:bg-[#2A2A2A] border border-white/10 text-[#F5F0E8] cursor-pointer"
                      >
                        {g.status === 'active' ? (
                          <>
                            <UserX className="w-3.5 h-3.5 text-[#E85D3A]" />
                            Revocar
                          </>
                        ) : (
                          <>
                            <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                            Reactivar
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="space-y-6">
            {/* QR Trackable Link Generator Box */}
            <div className="bg-[#1F1F1F] border border-[#C8A45C]/35 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#C8A45C] flex items-center gap-1.5">
                  <QrCode className="w-4 h-4" />
                  Enlace trackeable para Flyer e Impresos (?src=flyer)
                </p>
                <p className="font-mono-num text-xs text-[#F5F0E8] break-all">
                  {flyerTrackingUrl}
                </p>
                <p className="text-[11px] text-[#B8B2A6]">
                  Usa exactamente esta URL en tu QR impreso: registra automáticamente escaneos físicos y clics posteriores a WhatsApp.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyQrUrl}
                className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-xs hover:brightness-105 cursor-pointer"
              >
                {copiedQrUrl ? (
                  <>
                    <Check className="w-4 h-4" />
                    Enlace QR copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copiar enlace QR
                  </>
                )}
              </button>
            </div>

            {/* Summary KPIs */}
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-sm text-[#F5F0E8]">
                Resumen de atribución (Nube + Sesión local)
              </h3>
              <button
                type="button"
                onClick={loadAnalytics}
                className="inline-flex items-center gap-1.5 text-xs text-[#C8A45C] hover:underline cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingAnalytics ? 'animate-spin' : ''}`} />
                Refrescar eventos
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-[#1F1F1F] border border-white/10 rounded-xl p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#B8B2A6]">Eventos totales</p>
                <p className="font-mono-num font-extrabold text-2xl text-[#F5F0E8] mt-1">
                  {analyticsSummary.totalEvents}
                </p>
              </div>
              <div className="bg-[#1F1F1F] border border-[#C8A45C]/30 rounded-xl p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#B8B2A6]">Escaneos QR / Flyer</p>
                <p className="font-mono-num font-extrabold text-2xl text-[#C8A45C] mt-1">
                  {analyticsSummary.qrScans}
                </p>
              </div>
              <div className="bg-[#1F1F1F] border border-emerald-500/30 rounded-xl p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#B8B2A6]">Clics en CTA</p>
                <p className="font-mono-num font-extrabold text-2xl text-emerald-400 mt-1">
                  {analyticsSummary.ctaClicks}
                </p>
              </div>
              <div className="bg-[#1F1F1F] border border-white/10 rounded-xl p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#B8B2A6]">Fuentes activas</p>
                <p className="font-mono-num font-extrabold text-2xl text-[#F5F0E8] mt-1">
                  {analyticsSummary.bySource.length}
                </p>
              </div>
            </div>

            {/* Source & Target Breakdown */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-[#1F1F1F] border border-white/10 rounded-2xl p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#C8A45C] mb-3">
                  Por fuente de tráfico (src)
                </p>
                {analyticsSummary.bySource.length === 0 ? (
                  <p className="text-xs text-[#B8B2A6]">Sin eventos registrados aún.</p>
                ) : (
                  <ul className="space-y-2 text-xs">
                    {analyticsSummary.bySource.map((item) => (
                      <li
                        key={item.source}
                        className="flex items-center justify-between bg-[#161616] px-3 py-2 rounded-lg"
                      >
                        <span className="font-mono-num text-[#F5F0E8]">{item.source}</span>
                        <span className="font-mono-num font-bold text-[#C8A45C]">{item.count}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="bg-[#1F1F1F] border border-white/10 rounded-2xl p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#C8A45C] mb-3">
                  Botones más tocados (CTA)
                </p>
                {analyticsSummary.byTarget.length === 0 ? (
                  <p className="text-xs text-[#B8B2A6]">Aún no hay clics en CTAs registrados.</p>
                ) : (
                  <ul className="space-y-2 text-xs">
                    {analyticsSummary.byTarget.slice(0, 8).map((item) => (
                      <li
                        key={item.target}
                        className="flex items-center justify-between bg-[#161616] px-3 py-2 rounded-lg"
                      >
                        <span className="text-[#F5F0E8] truncate pr-3">{item.target}</span>
                        <span className="font-mono-num font-bold text-emerald-400 shrink-0">
                          {item.count}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

