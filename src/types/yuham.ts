export type AppRoute =
  | 'hub'
  | 'diagnostico'
  | 'landing'
  | 'sistema-captacion'
  | 'contenido'
  | 'anuncios'
  | 'sistemas'
  | 'proyectos'
  | 'demo'
  | 'referidos'
  | 'panel'
  | 'privacidad'
  | 'terminos'
  | 'eliminacion-datos'
  | 'presentacion-diagnostico'
  | 'presentacion-pagina-199'
  | 'presentacion-sistema-397';

export type BottleneckAxis = 'alcance' | 'conversion' | 'contenido' | 'orden';

export type DiagnosisPainKey =
  | 'nadie_encuentra'
  | 'no_respondo'
  | 'no_vende'
  | 'quiero_anuncios';

export type DifficultyLevel = 'principiante' | 'intermedio' | 'avanzado';

export type BuilderStylePreset = 'dark-studio' | 'editorial' | 'direct-conversion' | 'boutique';

export interface QuizOption {
  value: string;
  title: string;
  subtitle: string;
}

export interface DiagnosisQuestion {
  id:
    | 'rubro'
    | 'ciudad'
    | 'anos'
    | 'redes'
    | 'vendeWhatsApp'
    | 'presupuestoMensual'
    | 'dolorHoy'
    | 'objetivo6Meses'
    | 'tipo'
    | 'dolor'
    | 'presencia'
    | 'contenido'
    | 'anuncios'
    | 'estrella'
    | 'whatsapp';
  topic: string;
  label: string;
  title: string;
  subtitle: string;
  type: 'choice' | 'text' | 'whatsapp' | 'channels' | 'final';
  placeholder?: string;
  options?: QuizOption[];
}

export interface DiagnosisAnswers {
  // 8-question upgraded schema
  rubro?: string;
  ciudad?: string;
  anos?: string;
  redes?: string;
  vendeWhatsApp?: string;
  presupuestoMensual?: string;
  dolorHoy?: DiagnosisPainKey;
  objetivo6Meses?: string;
  // Backwards-compatible & shared fields
  tipo?: string;
  dolor?: BottleneckAxis;
  presencia?: string;
  contenido?: string;
  anuncios?: string;
  estrella?: string;
  whatsapp?: string;
  email?: string;
  negocio?: string;
}

export interface DiagnosisFinding {
  id: string;
  pillarNumber: number;
  pillarTitle: string;
  title: string;
  finding: string;
  whyItMatters?: string;
  recommendation: string;
  diySteps: string;
  aiTools: string[];
  yuhamServiceLabel: string;
  yuhamPriceLabel: string;
  yuhamRoute: AppRoute;
}

export interface DiagnosisSuggestedRoute {
  priorityLabel: string;
  title: string;
  reason: string;
  firstStep: string;
  targetRoute: AppRoute;
  ctaLabel: string;
  servicePriceLabel: string;
}

export interface DiagnosisPayload {
  version: '1.0';
  diagnosisId?: string;
  businessName: string;
  industry: string;
  offer: string;
  audience: string;
  city?: string;
  yearsActive?: string;
  channels?: string;
  sellsOnWhatsApp?: string;
  monthlyBudget?: string;
  painKey?: DiagnosisPainKey;
  goalSixMonths?: string;
  contactEmail?: string;
  contactWhatsApp?: string;
  bottleneck: BottleneckAxis;
  recommendedPalette: string;
  plan30Days: string[];
  tools: string[];
  visualRefs: string[];
  findings?: DiagnosisFinding[];
  suggestedRoute?: DiagnosisSuggestedRoute;
  generatedAt: string;
}

export interface LessonQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AcademyLesson {
  id: string;
  courseNumber: 1 | 2 | 3 | 4;
  courseTitle: string;
  difficulty: DifficultyLevel;
  durationMin: number;
  title: string;
  summary: string;
  objective: string;
  sourceRef: string;
  sections: {
    heading: string;
    body: string;
  }[];
  stepByStep: string[];
  checklist: string[];
  templateScript?: {
    label: string;
    content: string;
  };
  weeklyAction: string;
  quiz: LessonQuizQuestion[];
}

export interface LessonProgressRecord {
  lessonId: string;
  difficulty: DifficultyLevel;
  completed: boolean;
  quizScore: number;
  quizTotal: number;
  quizPassed: boolean;
  checkedTasks: number[];
  updatedAt?: string;
}

export interface BuilderConfig {
  id?: string;
  title: string;
  industry: string;
  presetId: string;
  paletteId: string;
  stylePreset?: BuilderStylePreset;
  bgAsset: string;
  headline: string;
  subheadline: string;
  ctaText: string;
  whatsappNumber: string;
  priceLabel: string;
  guaranteeText: string;
  benefits: string[];
}

export interface PortfolioDemo {
  id: string;
  number: number;
  slug: string;
  file: string;
  business: string;
  sector: string;
  category: 'productos' | 'servicios' | 'sistemas';
  product: string;
  styleLabel: string;
  differentiator: string;
  featuredInLanding: boolean;
  previewImage: string;
  accentHex: string;
}

export interface SystemVertical {
  id: string;
  number: string;
  name: string;
  problem: string;
  system: string;
  benefits: string[];
  mockupImage?: string;
}

export type AnalyticsEventType = 'page_view' | 'qr_visit' | 'cta_click' | 'route_nav';

export interface AttributionEventPayload {
  id?: string;
  eventType: AnalyticsEventType;
  source: string;
  medium?: string;
  campaign?: string;
  target: string;
  route: string;
  timestamp?: string;
}
