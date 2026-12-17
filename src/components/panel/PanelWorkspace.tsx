import React, { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowRight,
  BookOpen,
  Compass,
  FileJson,
  Flame,
  LayoutTemplate,
  LogIn,
  LogOut,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, PANEL_NAME } from '../../constants/brand';
import { ACADEMY_LESSONS } from '../../data/academyCurriculum';
import {
  fetchAcademyProgressFromCloud,
  fetchBuilderProjectsFromCloud,
  fetchLatestDiagnosisFromCloud,
  isSuperAdminUser,
  saveAcademyProgressToCloud,
  saveBuilderProjectToCloud,
  saveDiagnosisToCloud,
  signInWithGoogle,
  signOutUser,
  subscribeToAuth,
  syncUserProfileAndAccess,
  testFirestoreConnection,
} from '../../services/firebase';
import type {
  BuilderConfig,
  DiagnosisPayload,
  LessonProgressRecord,
} from '../../types/yuham';
import { BUILDER_PRESETS } from '../../utils/builderHtmlGenerator';
import { diagnosisToBuilderConfig } from '../../utils/diagnosisEngine';
import { AcademyView } from './AcademyView';
import { DailyRoutineView } from './DailyRoutineView';
import { DiagnosisUploadView } from './DiagnosisUploadView';
import { SuperAdminView } from './SuperAdminView';
import { WebBuilderView } from './WebBuilderView';

type PanelTab = 'diagnostico' | 'constructor' | 'academia' | 'rutina' | 'superadmin';

interface PanelWorkspaceProps {
  initialDiagnosis?: DiagnosisPayload | null;
}

const LOCAL_DIAG_KEY = 'yuham_local_diagnosis_v1';
const LOCAL_BUILDER_KEY = 'yuham_local_builder_v1';
const LOCAL_ACADEMY_KEY = 'yuham_local_academy_v1';
const LOCAL_TOUR_DISMISSED_KEY = 'yuham_panel_tour_dismissed_v1';

const TOUR_STEPS: { title: string; subtitle: string; body: string; targetTab: PanelTab }[] = [
  {
    title: '1. Tu Diagnóstico y Hoja de Ruta (30 días)',
    subtitle: 'Paso inicial recomendado',
    body: 'Aquí cargas tu archivo del diagnóstico o pruebas con el ejemplo listo. Puedes desplegar cada fase de 30 días para saber qué hacer exactamente y copiar o descargar tu resumen en texto simple.',
    targetTab: 'diagnostico',
  },
  {
    title: '2. Constructor Web con Estética Editorial',
    subtitle: 'De borrador a página publicada en minutos',
    body: 'Edita titulares, elige entre 6 paletas y 4 estilos de diseño, cambia tu número de WhatsApp y descarga un archivo HTML5 listo para subir gratis a internet con nuestra guía paso a paso.',
    targetTab: 'constructor',
  },
  {
    title: '3. Academia Práctica + Rutina Diaria',
    subtitle: `${ACADEMY_LESSONS.length} temas por niveles y checklist comercial`,
    body: 'Aprende exactamente qué funciona en WhatsApp, Reels y anuncios sin tecnicismos vacíos, comprueba lo aprendido con cuestionarios interactivos y sigue tu checklist de 65 minutos en Rutina diaria.',
    targetTab: 'academia',
  },
];

export const PanelWorkspace: React.FC<PanelWorkspaceProps> = ({
  initialDiagnosis,
}) => {
  const [activeTab, setActiveTab] = useState<PanelTab>('diagnostico');
  const [user, setUser] = useState<User | null>(null);
  const [hasAccess, setHasAccess] = useState(false);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [tourOpen, setTourOpen] = useState<boolean>(() => {
    try {
      return localStorage.getItem(LOCAL_TOUR_DISMISSED_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [tourStepIndex, setTourStepIndex] = useState(0);

  const [activeDiagnosis, setActiveDiagnosis] = useState<DiagnosisPayload | null>(() => {
    if (initialDiagnosis) return initialDiagnosis;
    try {
      const saved = localStorage.getItem(LOCAL_DIAG_KEY);
      return saved ? (JSON.parse(saved) as DiagnosisPayload) : null;
    } catch {
      return null;
    }
  });

  const [builderConfig, setBuilderConfig] = useState<BuilderConfig>(() => {
    if (initialDiagnosis) return diagnosisToBuilderConfig(initialDiagnosis);
    try {
      const saved = localStorage.getItem(LOCAL_BUILDER_KEY);
      return saved ? (JSON.parse(saved) as BuilderConfig) : BUILDER_PRESETS[0].config;
    } catch {
      return BUILDER_PRESETS[0].config;
    }
  });

  const [progressMap, setProgressMap] = useState<Record<string, LessonProgressRecord>>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_ACADEMY_KEY);
      return saved ? (JSON.parse(saved) as Record<string, LessonProgressRecord>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    if (initialDiagnosis) {
      setActiveDiagnosis(initialDiagnosis);
      setBuilderConfig(diagnosisToBuilderConfig(initialDiagnosis));
      try {
        localStorage.setItem(LOCAL_DIAG_KEY, JSON.stringify(initialDiagnosis));
      } catch {
        // ignore storage quota errors
      }
    }
  }, [initialDiagnosis]);

  useEffect(() => {
    testFirestoreConnection();
    const unsubscribe = subscribeToAuth(async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthError(null);

      if (!firebaseUser) {
        setHasAccess(false);
        setIsSuperAdmin(false);
        setAuthLoading(false);
        return;
      }

      try {
        const superFlag = isSuperAdminUser(firebaseUser);
        setIsSuperAdmin(superFlag);
        const { hasActiveGrant } = await syncUserProfileAndAccess(firebaseUser);
        setHasAccess(superFlag || hasActiveGrant);

        if (superFlag || hasActiveGrant) {
          const [cloudDiag, cloudProjects, cloudProgress] = await Promise.all([
            fetchLatestDiagnosisFromCloud(firebaseUser.uid),
            fetchBuilderProjectsFromCloud(firebaseUser.uid),
            fetchAcademyProgressFromCloud(firebaseUser.uid),
          ]);
          if (cloudDiag && !initialDiagnosis) {
            setActiveDiagnosis(cloudDiag);
          }
          if (cloudProjects.length > 0 && !initialDiagnosis) {
            setBuilderConfig(cloudProjects[0]);
          }
          if (Object.keys(cloudProgress).length > 0) {
            setProgressMap(cloudProgress);
          }
        }
      } catch (err) {
        console.error('Auth sync error:', err);
        setAuthError('No se pudo verificar el estado de tu cuenta en la nube.');
      } finally {
        setAuthLoading(false);
      }
    });

    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : 'No se pudo completar el inicio de sesión con Google.',
      );
    }
  };

  const handleSaveDiagnosis = async (payload: DiagnosisPayload) => {
    setActiveDiagnosis(payload);
    try {
      localStorage.setItem(LOCAL_DIAG_KEY, JSON.stringify(payload));
    } catch {
      // ignore
    }
    if (user && hasAccess) {
      await saveDiagnosisToCloud(user.uid, payload);
    }
  };

  const handleApplyDiagnosisToBuilder = (payload: DiagnosisPayload) => {
    const nextConfig = {
      ...diagnosisToBuilderConfig(payload),
      id: builderConfig.id,
    };
    setBuilderConfig(nextConfig);
    try {
      localStorage.setItem(LOCAL_BUILDER_KEY, JSON.stringify(nextConfig));
    } catch {
      // ignore
    }
    setActiveTab('constructor');
  };

  const handleSaveBuilderProject = async (cfg: BuilderConfig) => {
    setBuilderConfig(cfg);
    try {
      localStorage.setItem(LOCAL_BUILDER_KEY, JSON.stringify(cfg));
    } catch {
      // ignore
    }
    if (user && hasAccess) {
      const savedId = await saveBuilderProjectToCloud(user.uid, cfg);
      setBuilderConfig((prev) => ({ ...prev, id: savedId }));
    }
  };

  const handleSaveAcademyProgress = async (record: LessonProgressRecord) => {
    const nextMap = { ...progressMap, [record.lessonId]: record };
    setProgressMap(nextMap);
    try {
      localStorage.setItem(LOCAL_ACADEMY_KEY, JSON.stringify(nextMap));
    } catch {
      // ignore
    }
    if (user && hasAccess) {
      await saveAcademyProgressToCloud(user.uid, record);
    }
  };

  const isCloudSynced = Boolean(user && hasAccess);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Workspace Header & Google Account Bar */}
      <section className="bg-[#161616] border border-[#C8A45C]/35 rounded-[24px] p-5 sm:p-7 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8A45C] mb-1">
              {PANEL_NAME} · Espacio Operativo
            </p>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F0E8]">
              Tu centro de diagnóstico, página web y academia
            </h1>
            <p className="text-xs sm:text-sm text-[#B8B2A6] mt-1">
              {isCloudSynced
                ? `Cuenta sincronizada en la nube (${user?.email}).`
                : 'Modo Demostración Interactiva activo: prueba cada herramienta ahora o inicia sesión con Google para sincronizar en tu cuenta.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setTourStepIndex(0);
                setTourOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-[#C8A45C]/35 text-xs font-display font-bold text-[#F5F0E8] cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-[#C8A45C]" />
              Tour guiado
            </button>

            {authLoading ? (
              <span className="text-xs text-[#B8B2A6]">Verificando sesión…</span>
            ) : user ? (
              <div className="flex flex-wrap items-center gap-3">
                <div className="text-right">
                  <p className="text-xs font-bold text-[#F5F0E8]">{user.email}</p>
                  <p className="text-[11px] text-[#C8A45C]">
                    {isSuperAdmin
                      ? 'SuperAdmin'
                      : hasAccess
                      ? 'Cuenta activa'
                      : 'Pendiente de activación'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => signOutUser()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/15 text-xs font-display font-bold text-[#F5F0E8] cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Salir
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-xs sm:text-sm hover:brightness-105 transition cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                Entrar con Google
              </button>
            )}
          </div>
        </div>

        {/* Pending approval banner if signed in without active grant */}
        {user && !hasAccess && (
          <div className="mt-5 pt-4 border-t border-[#C8A45C]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-[#E85D3A]">
              Tu cuenta <strong>{user.email}</strong> aún no tiene activación en nube (puedes seguir explorando en modo demostración local mientras activamos tu acceso).
            </p>
            <a
              href={buildWhatsAppUrl(
                `Hola, inicié sesión en ${PANEL_NAME} con ${user.email}. Quiero activar mi cuenta tras adquirir el Diagnóstico Digital.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C8A45C] text-[#0D0D0D] font-display font-bold text-xs"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Activar cuenta por WhatsApp
            </a>
          </div>
        )}

        {authError && (
          <p className="mt-3 text-xs text-[#E85D3A]">{authError}</p>
        )}
      </section>

      {/* Workspace Tabs */}
      <nav aria-label="Secciones del panel" className="flex flex-wrap items-center gap-2 mb-6">
        <button
          type="button"
          onClick={() => setActiveTab('diagnostico')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-display font-bold text-xs sm:text-sm transition cursor-pointer ${
            activeTab === 'diagnostico'
              ? 'bg-[#C8A45C] text-[#0D0D0D]'
              : 'bg-[#1F1F1F] text-[#B8B2A6] hover:text-[#F5F0E8]'
          }`}
        >
          <FileJson className="w-4 h-4" />
          Diagnóstico
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('constructor')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-display font-bold text-xs sm:text-sm transition cursor-pointer ${
            activeTab === 'constructor'
              ? 'bg-[#C8A45C] text-[#0D0D0D]'
              : 'bg-[#1F1F1F] text-[#B8B2A6] hover:text-[#F5F0E8]'
          }`}
        >
          <LayoutTemplate className="w-4 h-4" />
          Constructor Web
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('academia')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-display font-bold text-xs sm:text-sm transition cursor-pointer ${
            activeTab === 'academia'
              ? 'bg-[#C8A45C] text-[#0D0D0D]'
              : 'bg-[#1F1F1F] text-[#B8B2A6] hover:text-[#F5F0E8]'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Academia ({ACADEMY_LESSONS.length} temas)
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('rutina')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-display font-bold text-xs sm:text-sm transition cursor-pointer ${
            activeTab === 'rutina'
              ? 'bg-[#C8A45C] text-[#0D0D0D]'
              : 'bg-[#1F1F1F] text-[#B8B2A6] hover:text-[#F5F0E8]'
          }`}
        >
          <Flame className="w-4 h-4" />
          Rutina diaria
        </button>

        {isSuperAdmin && user && (
          <button
            type="button"
            onClick={() => setActiveTab('superadmin')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-display font-bold text-xs sm:text-sm transition cursor-pointer ${
              activeTab === 'superadmin'
                ? 'bg-[#C8A45C] text-[#0D0D0D]'
                : 'bg-[#1F1F1F] text-[#C8A45C] border border-[#C8A45C]/40 hover:bg-[#262118]'
            }`}
          >
            <Shield className="w-4 h-4" />
            SuperAdmin
          </button>
        )}
      </nav>

      {/* Tab Content */}
      {activeTab === 'diagnostico' && (
        <DiagnosisUploadView
          activeDiagnosis={activeDiagnosis}
          onSaveDiagnosis={handleSaveDiagnosis}
          onApplyToBuilder={handleApplyDiagnosisToBuilder}
        />
      )}

      {activeTab === 'constructor' && (
        <WebBuilderView
          config={builderConfig}
          activeDiagnosis={activeDiagnosis}
          onChangeConfig={setBuilderConfig}
          onSaveProject={handleSaveBuilderProject}
        />
      )}

      {activeTab === 'academia' && (
        <AcademyView
          progressMap={progressMap}
          onSaveProgress={handleSaveAcademyProgress}
        />
      )}

      {activeTab === 'rutina' && <DailyRoutineView />}

      {activeTab === 'superadmin' && isSuperAdmin && user && (
        <SuperAdminView adminUid={user.uid} adminEmail={user.email || ''} />
      )}

      {/* First-Time Guided Tour Modal */}
      {tourOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="panel-tour-title"
        >
          <div className="bg-[#161616] border border-[#C8A45C]/50 rounded-[24px] max-w-md w-full p-6 sm:p-7 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C8A45C] mb-1">
                  Tour rápido · {tourStepIndex + 1} de {TOUR_STEPS.length}
                </p>
                <h2 id="panel-tour-title" className="font-display font-extrabold text-xl text-[#F5F0E8]">
                  {TOUR_STEPS[tourStepIndex].title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setTourOpen(false)}
                aria-label="Cerrar recorrido"
                className="p-2 rounded-lg bg-[#1F1F1F] hover:bg-[#2A2A2A] text-[#B8B2A6] hover:text-[#F5F0E8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#1F1F1F] border border-white/10 rounded-2xl p-4 space-y-1.5">
              <p className="text-xs font-bold text-[#C8A45C]">
                {TOUR_STEPS[tourStepIndex].subtitle}
              </p>
              <p className="text-xs sm:text-sm text-[#F5F0E8] leading-relaxed">
                {TOUR_STEPS[tourStepIndex].body}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              {TOUR_STEPS.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 flex-1 rounded-full transition ${
                    idx === tourStepIndex ? 'bg-[#C8A45C]' : 'bg-[#2A2A2A]'
                  }`}
                />
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setTourOpen(false)}
                  className="text-xs text-[#B8B2A6] hover:text-[#F5F0E8] cursor-pointer"
                >
                  Recordarme más tarde
                </button>
                <button
                  type="button"
                  onClick={() => {
                    try {
                      localStorage.setItem(LOCAL_TOUR_DISMISSED_KEY, '1');
                    } catch {
                      // ignore
                    }
                    setTourOpen(false);
                  }}
                  className="text-xs text-[#B8B2A6]/80 hover:text-[#F5F0E8] underline cursor-pointer"
                >
                  No volver a mostrar
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  const target = TOUR_STEPS[tourStepIndex].targetTab;
                  setActiveTab(target);
                  if (tourStepIndex < TOUR_STEPS.length - 1) {
                    setTourStepIndex((prev) => prev + 1);
                  } else {
                    try {
                      localStorage.setItem(LOCAL_TOUR_DISMISSED_KEY, '1');
                    } catch {
                      // ignore
                    }
                    setTourOpen(false);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C8A45C] text-[#0D0D0D] font-display font-extrabold text-xs hover:brightness-105 cursor-pointer"
              >
                {tourStepIndex < TOUR_STEPS.length - 1 ? 'Siguiente' : 'Empezar ahora'}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
