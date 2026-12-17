import React, { useMemo, useState } from 'react';
import {
  Check,
  Download,
  ExternalLink,
  HelpCircle,
  Monitor,
  Save,
  Smartphone,
  Sparkles,
  Tablet,
  X,
} from 'lucide-react';
import type { BuilderConfig, DiagnosisPayload } from '../../types/yuham';
import {
  BRAND_BACKGROUNDS,
  BUILDER_PALETTES,
  BUILDER_PRESETS,
  BUILDER_STYLE_PRESETS,
  generateLandingHtml,
} from '../../utils/builderHtmlGenerator';
import { diagnosisToBuilderConfig } from '../../utils/diagnosisEngine';

interface WebBuilderViewProps {
  config: BuilderConfig;
  activeDiagnosis: DiagnosisPayload | null;
  onChangeConfig: (next: BuilderConfig) => void;
  onSaveProject: (config: BuilderConfig) => Promise<void> | void;
}

export const WebBuilderView: React.FC<WebBuilderViewProps> = ({
  config,
  activeDiagnosis,
  onChangeConfig,
  onSaveProject,
}) => {
  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [savedNotice, setSavedNotice] = useState(false);
  const [showPublishGuide, setShowPublishGuide] = useState(false);

  const generatedHtml = useMemo(() => generateLandingHtml(config), [config]);

  const handleSelectPreset = (presetId: string) => {
    const preset = BUILDER_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    onChangeConfig({ ...preset.config, id: config.id });
  };

  const handleBenefitChange = (index: number, value: string) => {
    const nextBenefits = [...(config.benefits || ['', '', ''])];
    nextBenefits[index] = value;
    onChangeConfig({ ...config, benefits: nextBenefits });
  };

  const handleSave = async () => {
    await onSaveProject(config);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleDownloadHtml = () => {
    const blob = new Blob([generatedHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const slug = (config.title || 'mi-landing')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    a.href = url;
    a.download = `${slug || 'index'}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const previewWidthClass =
    previewMode === 'mobile'
      ? 'w-[375px] max-w-full'
      : previewMode === 'tablet'
      ? 'w-[768px] max-w-full'
      : 'w-full';

  return (
    <div className="space-y-6">
      <div className="grid xl:grid-cols-12 gap-6 items-start">
        {/* Left Controls */}
        <section className="xl:col-span-5 bg-[#161616] border border-[#C8A45C]/30 rounded-[24px] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display font-bold text-lg text-[#F5F0E8]">
              Constructor Web
            </h2>
            {activeDiagnosis && (
              <button
                type="button"
                onClick={() => onChangeConfig({ ...diagnosisToBuilderConfig(activeDiagnosis), id: config.id })}
                className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#0D0D0D] bg-[#C8A45C] px-3 py-1.5 rounded-lg hover:brightness-105 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Pre-llenar con Diagnóstico
              </button>
            )}
          </div>

          {/* Preset */}
          <div>
            <label
              htmlFor="builder-preset"
              className="block text-xs font-semibold uppercase tracking-wider text-[#B8B2A6] mb-1.5"
            >
              Plantilla base por sector
            </label>
            <select
              id="builder-preset"
              value={config.presetId}
              onChange={(e) => handleSelectPreset(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0D0D] border border-[#C8A45C]/30 text-xs sm:text-sm text-[#F5F0E8] focus:border-[#C8A45C] focus:outline-none"
            >
              {BUILDER_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          {/* Palettes */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B8B2A6] mb-2">
              Paleta de color
            </p>
            <div className="grid grid-cols-2 gap-2">
              {BUILDER_PALETTES.map((pal) => {
                const active = config.paletteId === pal.id;
                return (
                  <button
                    key={pal.id}
                    type="button"
                    onClick={() => onChangeConfig({ ...config, paletteId: pal.id })}
                    className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition cursor-pointer ${
                      active
                        ? 'border-[#C8A45C] bg-[#262118]'
                        : 'border-white/10 bg-[#1F1F1F] hover:border-[#C8A45C]/40'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-md border border-white/20 shrink-0"
                      style={{ background: `linear-gradient(135deg, ${pal.bg} 50%, ${pal.accent} 50%)` }}
                    />
                    <span className="text-[11px] font-medium text-[#F5F0E8] leading-tight">
                      {pal.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Architectural Style Presets */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B8B2A6] mb-2">
              Estilo de diseño
            </p>
            <div className="grid grid-cols-2 gap-2">
              {BUILDER_STYLE_PRESETS.map((style) => {
                const active = (config.stylePreset || 'dark-studio') === style.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => onChangeConfig({ ...config, stylePreset: style.id })}
                    className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                      active
                        ? 'border-[#C8A45C] bg-[#262118]'
                        : 'border-white/10 bg-[#1F1F1F] hover:border-[#C8A45C]/40'
                    }`}
                  >
                    <p className="text-[11px] font-display font-bold text-[#F5F0E8] leading-tight mb-0.5">
                      {style.name}
                    </p>
                    <p className="text-[10px] text-[#B8B2A6] leading-snug line-clamp-2">
                      {style.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Brand Background Selector */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B8B2A6] mb-2">
              Fondo visual de marca
            </p>
            <div className="grid grid-cols-4 gap-2">
              {BRAND_BACKGROUNDS.map((bg) => {
                const active = config.bgAsset === bg.path;
                return (
                  <button
                    key={bg.id}
                    type="button"
                    onClick={() => onChangeConfig({ ...config, bgAsset: bg.path })}
                    className={`rounded-xl overflow-hidden border p-1 transition cursor-pointer ${
                      active ? 'border-[#C8A45C]' : 'border-white/10'
                    }`}
                  >
                    <img
                      src={bg.path}
                      alt={bg.label}
                      className="w-full h-10 object-cover rounded-lg mb-1"
                    />
                    <span className="block text-[10px] text-[#B8B2A6] truncate">{bg.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editable Copy Inputs */}
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="builder-title"
                className="block text-[11px] uppercase tracking-wider text-[#B8B2A6] mb-1"
              >
                Nombre de tu negocio
              </label>
              <input
                id="builder-title"
                type="text"
                value={config.title}
                onChange={(e) => onChangeConfig({ ...config, title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#0D0D0D] border border-white/15 text-xs text-[#F5F0E8] focus:border-[#C8A45C] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="builder-industry"
                className="block text-[11px] uppercase tracking-wider text-[#B8B2A6] mb-1"
              >
                Giro / Sector
              </label>
              <input
                id="builder-industry"
                type="text"
                value={config.industry}
                onChange={(e) => onChangeConfig({ ...config, industry: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#0D0D0D] border border-white/15 text-xs text-[#F5F0E8] focus:border-[#C8A45C] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="builder-headline"
              className="block text-[11px] uppercase tracking-wider text-[#B8B2A6] mb-1"
            >
              Titular principal (H1)
            </label>
            <input
              id="builder-headline"
              type="text"
              value={config.headline}
              onChange={(e) => onChangeConfig({ ...config, headline: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-[#0D0D0D] border border-white/15 text-xs text-[#F5F0E8] focus:border-[#C8A45C] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="builder-sub"
              className="block text-[11px] uppercase tracking-wider text-[#B8B2A6] mb-1"
            >
              Subtítulo de propuesta
            </label>
            <textarea
              id="builder-sub"
              rows={2}
              value={config.subheadline}
              onChange={(e) => onChangeConfig({ ...config, subheadline: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-[#0D0D0D] border border-white/15 text-xs text-[#F5F0E8] focus:border-[#C8A45C] focus:outline-none"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="builder-cta"
                className="block text-[11px] uppercase tracking-wider text-[#B8B2A6] mb-1"
              >
                Texto del botón
              </label>
              <input
                id="builder-cta"
                type="text"
                value={config.ctaText}
                onChange={(e) => onChangeConfig({ ...config, ctaText: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#0D0D0D] border border-white/15 text-xs text-[#F5F0E8] focus:border-[#C8A45C] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="builder-wa"
                className="block text-[11px] uppercase tracking-wider text-[#B8B2A6] mb-1"
              >
                WhatsApp (con código país)
              </label>
              <input
                id="builder-wa"
                type="text"
                value={config.whatsappNumber}
                onChange={(e) => onChangeConfig({ ...config, whatsappNumber: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#0D0D0D] border border-white/15 text-xs font-mono-num text-[#F5F0E8] focus:border-[#C8A45C] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="builder-price"
                className="block text-[11px] uppercase tracking-wider text-[#B8B2A6] mb-1"
              >
                Precio o promoción
              </label>
              <input
                id="builder-price"
                type="text"
                value={config.priceLabel}
                onChange={(e) => onChangeConfig({ ...config, priceLabel: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#0D0D0D] border border-white/15 text-xs text-[#F5F0E8] focus:border-[#C8A45C] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="builder-guarantee"
                className="block text-[11px] uppercase tracking-wider text-[#B8B2A6] mb-1"
              >
                Garantía concreta
              </label>
              <input
                id="builder-guarantee"
                type="text"
                value={config.guaranteeText}
                onChange={(e) => onChangeConfig({ ...config, guaranteeText: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#0D0D0D] border border-white/15 text-xs text-[#F5F0E8] focus:border-[#C8A45C] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-wider text-[#B8B2A6]">
              3 beneficios clave
            </p>
            {[0, 1, 2].map((idx) => (
              <input
                key={idx}
                type="text"
                aria-label={`Beneficio ${idx + 1}`}
                value={config.benefits?.[idx] || ''}
                onChange={(e) => handleBenefitChange(idx, e.target.value)}
                placeholder={`Beneficio ${idx + 1}`}
                className="w-full px-3 py-2 rounded-xl bg-[#0D0D0D] border border-white/15 text-xs text-[#F5F0E8] focus:border-[#C8A45C] focus:outline-none"
              />
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleSave}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-[#C8A45C]/45 text-xs font-display font-bold text-[#F5F0E8] cursor-pointer transition"
            >
              {savedNotice ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  Guardado
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 text-[#C8A45C]" />
                  Guardar cambios
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#C8A45C] text-[#0D0D0D] text-xs font-display font-extrabold hover:brightness-105 cursor-pointer transition"
            >
              <Download className="w-4 h-4" />
              Descargar HTML5
            </button>
          </div>

          {/* 3-Step Netlify Drop Publish Guide + Beginner Modal Trigger */}
          <div className="bg-[#1F1F1F] border border-white/10 rounded-2xl p-4 text-xs space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="font-display font-bold text-[#C8A45C]">
                Publicar gratis en 3 pasos (Netlify Drop):
              </p>
              <button
                type="button"
                onClick={() => setShowPublishGuide(true)}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#F5F0E8] hover:text-[#C8A45C] underline cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                Guía visual paso a paso
              </button>
            </div>
            <p className="text-[#B8B2A6]">1. Haz clic en «Descargar HTML5» y guarda el archivo como index.html.</p>
            <p className="text-[#B8B2A6]">2. Arrastra la carpeta o archivo a app.netlify.com/drop.</p>
            <p className="text-[#B8B2A6]">
              3.{' '}
              <a
                href="https://app.netlify.com/drop"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5F0E8] underline inline-flex items-center gap-1"
              >
                Abrir Netlify Drop
                <ExternalLink className="w-3 h-3" />
              </a>{' '}
              y comparte tu enlace HTTPS al instante en WhatsApp y bio.
            </p>
          </div>
        </section>

        {/* Right Live Sandboxed Iframe Preview */}
        <section className="xl:col-span-7 bg-[#161616] border border-[#C8A45C]/30 rounded-[24px] p-4 sm:p-5 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#C8A45C] font-bold">
                Vista previa en tiempo real
              </p>
              <p className="text-xs text-[#B8B2A6]">
                Lo que ves aquí es exactamente el HTML5 exportable
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPreviewMode('desktop')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                  previewMode === 'desktop'
                    ? 'bg-[#C8A45C] text-[#0D0D0D]'
                    : 'bg-[#1F1F1F] text-[#B8B2A6]'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                PC
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('tablet')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                  previewMode === 'tablet'
                    ? 'bg-[#C8A45C] text-[#0D0D0D]'
                    : 'bg-[#1F1F1F] text-[#B8B2A6]'
                }`}
              >
                <Tablet className="w-3.5 h-3.5" />
                Tablet
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('mobile')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                  previewMode === 'mobile'
                    ? 'bg-[#C8A45C] text-[#0D0D0D]'
                    : 'bg-[#1F1F1F] text-[#B8B2A6]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                Móvil
              </button>
            </div>
          </div>

          <div className="bg-[#0D0D0D] rounded-2xl p-3 flex justify-center overflow-x-auto min-h-[680px]">
            <iframe
              title="Vista previa Constructor Web"
              sandbox="allow-popups allow-popups-to-escape-sandbox"
              srcDoc={generatedHtml}
              className={`h-[680px] rounded-xl border border-white/10 bg-[#0D0D0D] transition-all duration-300 ${previewWidthClass}`}
            />
          </div>
        </section>
      </div>

      {/* Beginner Friendly Step-by-Step Publish Modal */}
      {showPublishGuide && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="netlify-guide-title"
        >
          <div className="bg-[#161616] border border-[#C8A45C]/45 rounded-[24px] max-w-lg w-full p-6 sm:p-7 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C8A45C] mb-1">
                  Sin programación ni servidores complejos
                </p>
                <h3 id="netlify-guide-title" className="font-display font-extrabold text-xl text-[#F5F0E8]">
                  Cómo subir tu página a internet gratis en 3 minutos
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowPublishGuide(false)}
                aria-label="Cerrar guía"
                className="p-2 rounded-lg bg-[#1F1F1F] hover:bg-[#2A2A2A] text-[#B8B2A6] hover:text-[#F5F0E8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ol className="space-y-3 text-xs sm:text-sm text-[#B8B2A6]">
              <li className="bg-[#1F1F1F] rounded-xl p-3.5 border border-white/10">
                <strong className="text-[#F5F0E8] block mb-0.5">1. Crea una carpeta nueva en tu escritorio</strong>
                Llámala por ejemplo <code className="text-[#C8A45C]">mi-pagina</code>, haz clic en <strong>Descargar HTML5</strong> arriba y guarda o renombra ese archivo dentro como <code className="text-[#C8A45C]">index.html</code>.
              </li>
              <li className="bg-[#1F1F1F] rounded-xl p-3.5 border border-white/10">
                <strong className="text-[#F5F0E8] block mb-0.5">2. Entra a app.netlify.com/drop</strong>
                Crea tu cuenta gratuita de Netlify (con Google toma 10 segundos) y arrastra tu carpeta <code className="text-[#C8A45C]">mi-pagina</code> dentro del recuadro punteado.
              </li>
              <li className="bg-[#1F1F1F] rounded-xl p-3.5 border border-white/10">
                <strong className="text-[#F5F0E8] block mb-0.5">3. Copia tu enlace con candado HTTPS</strong>
                Netlify te dará una dirección segura al instante (y luego puedes cambiarle el nombre en Site Settings → Change site name o conectar tu dominio propio).
              </li>
            </ol>

            <div className="flex flex-wrap justify-end gap-2 pt-1">
              <a
                href="https://app.netlify.com/drop"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-xs"
              >
                Ir a Netlify Drop
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setShowPublishGuide(false)}
                className="px-4 py-2.5 rounded-xl bg-[#1F1F1F] border border-white/15 text-xs font-bold text-[#F5F0E8] cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

