import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  FileJson,
  LayoutTemplate,
  Sparkles,
  Upload,
} from 'lucide-react';
import { DIAG_NAME } from '../../constants/brand';
import type { DiagnosisPayload } from '../../types/yuham';
import {
  AXIS_DATA,
  buildStructuredDiagnosis,
  formatDiagnosisSummaryText,
  getDetailedPlanSteps,
  parseDiagnosisJson,
} from '../../utils/diagnosisEngine';

interface DiagnosisUploadViewProps {
  activeDiagnosis: DiagnosisPayload | null;
  onSaveDiagnosis: (payload: DiagnosisPayload) => Promise<void> | void;
  onApplyToBuilder: (payload: DiagnosisPayload) => void;
}

export const DiagnosisUploadView: React.FC<DiagnosisUploadViewProps> = ({
  activeDiagnosis,
  onSaveDiagnosis,
  onApplyToBuilder,
}) => {
  const [rawJson, setRawJson] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [expandedIndex, setExpandedIndex] = useState<number>(0);
  const [copiedTxt, setCopiedTxt] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || '');
      setRawJson(content);
      handleValidateAndLoad(content);
    };
    reader.readAsText(file);
  };

  const handleValidateAndLoad = async (sourceText: string) => {
    setErrorMsg(null);
    setSuccessMsg(null);
    const parsed = parseDiagnosisJson(sourceText);
    if (!parsed.valid || !parsed.data) {
      setErrorMsg(parsed.error || 'No se pudo leer el archivo JSON.');
      return;
    }
    await onSaveDiagnosis(parsed.data);
    setExpandedIndex(0);
    setSuccessMsg('Diagnóstico validado y aplicado a tu espacio.');
  };

  const handleLoadSample = async () => {
    const sample = buildStructuredDiagnosis({
      negocio: 'Taller Mecánico Motor Fino',
      tipo: 'servicios',
      dolor: 'conversion',
      presencia: 'redes',
      contenido: 'aveces',
      anuncios: 'nunca',
      estrella: 'Revisión Preventiva + Cambio de Aceite Premium',
    });
    setRawJson(JSON.stringify(sample, null, 2));
    await onSaveDiagnosis(sample);
    setExpandedIndex(0);
    setErrorMsg(null);
    setSuccessMsg('Diagnóstico de ejemplo cargado.');
  };

  const axisInfo = activeDiagnosis ? AXIS_DATA[activeDiagnosis.bottleneck] : null;
  const detailedSteps = useMemo(() => {
    if (!activeDiagnosis) return [];
    return getDetailedPlanSteps(activeDiagnosis.bottleneck, activeDiagnosis.offer);
  }, [activeDiagnosis]);

  const handleCopyPlainText = async () => {
    if (!activeDiagnosis) return;
    try {
      await navigator.clipboard.writeText(formatDiagnosisSummaryText(activeDiagnosis));
      setCopiedTxt(true);
      setTimeout(() => setCopiedTxt(false), 1800);
    } catch {
      setCopiedTxt(false);
    }
  };

  const handleDownloadPlainText = () => {
    if (!activeDiagnosis) return;
    const content = formatDiagnosisSummaryText(activeDiagnosis);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const slug = (activeDiagnosis.businessName || 'mi-plan')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    a.href = url;
    a.download = `plan-30-dias-${slug || 'negocio'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Upload / Paste Card */}
        <section className="lg:col-span-5 bg-[#161616] border border-[#C8A45C]/30 rounded-[24px] p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <FileJson className="w-5 h-5 text-[#C8A45C]" />
            <h2 className="font-display font-bold text-lg text-[#F5F0E8]">
              Adjunta tu {DIAG_NAME}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#B8B2A6] leading-relaxed">
            Sube el archivo JSON generado en tu evaluación o recibido por WhatsApp. Tu panel interpreta el esquema y pre-configura tu hoja de ruta ejecutable y tu Constructor Web.
          </p>

          <label className="block border border-dashed border-[#C8A45C]/50 hover:border-[#C8A45C] rounded-2xl p-5 text-center cursor-pointer transition bg-[#1F1F1F]/60">
            <Upload className="w-6 h-6 text-[#C8A45C] mx-auto mb-2" />
            <span className="block text-xs font-display font-bold text-[#F5F0E8] mb-1">
              Subir archivo .json
            </span>
            <span className="block text-[11px] text-[#B8B2A6]">
              Lectura local instantánea en tu navegador
            </span>
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          <div>
            <label
              htmlFor="diag-json-input"
              className="block text-xs font-semibold uppercase tracking-wider text-[#B8B2A6] mb-2"
            >
              O pega el contenido JSON aquí
            </label>
            <textarea
              id="diag-json-input"
              rows={5}
              value={rawJson}
              onChange={(e) => setRawJson(e.target.value)}
              placeholder='{"version": "1.0", "businessName": "Mi Negocio", ...}'
              className="w-full p-3.5 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/25 text-xs font-mono-num text-[#F5F0E8] focus:border-[#C8A45C] focus:outline-none"
            />
          </div>

          {errorMsg && (
            <div className="flex items-start gap-2 text-xs text-[#E85D3A] bg-[#E85D3A]/10 border border-[#E85D3A]/30 rounded-xl p-3">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="flex items-start gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleValidateAndLoad(rawJson)}
              disabled={!rawJson.trim()}
              className="flex-1 py-3 px-4 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-bold text-xs hover:brightness-105 disabled:opacity-40 cursor-pointer transition"
            >
              Aplicar JSON
            </button>
            <button
              type="button"
              onClick={handleLoadSample}
              className="py-3 px-4 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-[#C8A45C]/30 text-[#F5F0E8] font-display font-bold text-xs cursor-pointer transition"
            >
              Cargar ejemplo
            </button>
          </div>
        </section>

        {/* Active Configured Plan Display */}
        <section className="lg:col-span-7 bg-[#161616] border border-[#C8A45C]/30 rounded-[24px] p-6 sm:p-8">
          {!activeDiagnosis || !axisInfo ? (
            <div className="py-16 text-center max-w-md mx-auto">
              <Sparkles className="w-8 h-8 text-[#C8A45C] mx-auto mb-3" />
              <h3 className="font-display font-bold text-xl text-[#F5F0E8] mb-2">
                Todavía no hay un diagnóstico activo en tu cuenta
              </h3>
              <p className="text-sm text-[#B8B2A6] mb-6">
                Completa el quiz gratuito o carga un ejemplo JSON a la izquierda para auto-configurar tu plan de 30 días y tu Constructor Web.
              </p>
              <button
                type="button"
                onClick={handleLoadSample}
                className="px-5 py-3 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-bold text-xs cursor-pointer"
              >
                Probar con diagnóstico de ejemplo
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-white/10">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8A45C] mb-1">
                    {activeDiagnosis.industry} · Eje {axisInfo.name}
                  </p>
                  <h3 className="font-display font-extrabold text-2xl text-[#F5F0E8]">
                    {activeDiagnosis.businessName}
                  </h3>
                  <p className="text-sm text-[#B8B2A6] mt-1">
                    Oferta estrella: <strong className="text-[#F5F0E8]">{activeDiagnosis.offer}</strong>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onApplyToBuilder(activeDiagnosis)}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-xs hover:brightness-105 transition cursor-pointer"
                  >
                    <LayoutTemplate className="w-4 h-4" />
                    Auto-configurar Constructor Web
                  </button>
                </div>
              </div>

              {/* Plain text export actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#1F1F1F] border border-white/10 rounded-xl px-4 py-3">
                <span className="text-xs text-[#B8B2A6]">
                  ¿Prefieres leer o imprimir tu plan sin código técnico?
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyPlainText}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D0D0D] hover:bg-[#262118] border border-[#C8A45C]/30 text-xs font-semibold text-[#F5F0E8] cursor-pointer transition"
                  >
                    {copiedTxt ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Resumen copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#C8A45C]" />
                        Copiar resumen
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadPlainText}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D0D0D] hover:bg-[#262118] border border-[#C8A45C]/30 text-xs font-semibold text-[#F5F0E8] cursor-pointer transition"
                  >
                    <Download className="w-3.5 h-3.5 text-[#C8A45C]" />
                    Descargar plan (.txt)
                  </button>
                </div>
              </div>

              {/* Expandable 5-Phase How-To Roadmap */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-display font-bold text-sm text-[#F5F0E8]">
                    Hoja de ruta de 30 días (haz clic en cada fase para ver cómo ejecutarla)
                  </h4>
                </div>
                <div className="space-y-2.5">
                  {detailedSteps.map((step, idx) => {
                    const isOpen = expandedIndex === idx;
                    return (
                      <div
                        key={step.phase}
                        className={`rounded-2xl border transition overflow-hidden ${
                          isOpen
                            ? 'bg-[#1D1B14] border-[#C8A45C]/55'
                            : 'bg-[#1F1F1F] border-white/10 hover:border-[#C8A45C]/35'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setExpandedIndex(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span className="font-mono-num text-xs font-bold text-[#C8A45C] pt-0.5 shrink-0">
                              0{idx + 1}
                            </span>
                            <div className="min-w-0">
                              <p className="text-[11px] font-mono-num uppercase tracking-wider text-[#C8A45C]">
                                {step.phase}
                              </p>
                              <p className="font-display font-bold text-sm text-[#F5F0E8]">
                                {step.title}
                              </p>
                            </div>
                          </div>
                          <ChevronDown
                            className={`w-4 h-4 text-[#C8A45C] shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="px-4 pb-4 pt-1 border-t border-white/10 space-y-2.5 text-xs sm:text-sm">
                            <p className="text-[#F5F0E8] leading-relaxed">{step.howToDoIt}</p>
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
                              <span className="text-[#B8B2A6]">
                                <strong className="text-[#C8A45C]">Herramienta:</strong>{' '}
                                {step.suggestedTool}
                              </span>
                              <span className="text-emerald-400 font-semibold">
                                Meta: {step.checklistItem}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#1F1F1F] rounded-2xl p-4 border border-white/5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C8A45C] mb-2">
                    Herramientas asignadas
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#B8B2A6]">
                    {activeDiagnosis.tools.map((t, i) => (
                      <li key={i}>• {t}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#1F1F1F] rounded-2xl p-4 border border-white/5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C8A45C] mb-2">
                    Dirección visual sugerida
                  </p>
                  <p className="text-xs text-[#F5F0E8] mb-2">{activeDiagnosis.recommendedPalette}</p>
                  <ul className="space-y-1 text-xs text-[#B8B2A6]">
                    {activeDiagnosis.visualRefs.map((ref, i) => (
                      <li key={i}>• {ref}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

