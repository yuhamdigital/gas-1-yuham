import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  updateDoc,
  collection,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  type Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { SUPERADMIN_EMAIL } from '../constants/brand';
import type {
  AnalyticsEventType,
  AttributionEventPayload,
  BuilderConfig,
  DiagnosisPayload,
  LessonProgressRecord,
} from '../types/yuham';
import {
  buildAttributionEventRecord,
  forwardGa4Event,
  saveLocalAttributionEvent,
} from '../utils/analyticsTracker';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData.map((provider) => ({
          providerId: provider.providerId,
          displayName: provider.displayName,
          email: provider.email,
          photoUrl: provider.photoURL,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testFirestoreConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Verifica tu configuración de Firebase: cliente sin conexión.');
    }
    return false;
  }
}

export function makeGrantIdFromEmail(email: string): string {
  const slug = email.trim().toLowerCase().replace(/[^a-z0-9]/g, '_');
  return `grant_${slug}`.slice(0, 120);
}

export interface AccountGrantRecord {
  id: string;
  email: string;
  status: 'active' | 'revoked';
  clientName?: string;
  note?: string;
  grantedBy: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface UserProfileRecord {
  uid: string;
  email: string;
  displayName: string;
  role: 'client' | 'admin';
  accessStatus: 'pending' | 'active' | 'revoked';
}

export function subscribeToAuth(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

export function isSuperAdminUser(user: User | null): boolean {
  return Boolean(user?.email && user.email.toLowerCase() === SUPERADMIN_EMAIL.toLowerCase());
}

export async function syncUserProfileAndAccess(user: User): Promise<{
  profile: UserProfileRecord;
  hasActiveGrant: boolean;
}> {
  const userEmail = (user.email || '').trim().toLowerCase();
  const isSuper = userEmail === SUPERADMIN_EMAIL.toLowerCase();
  const userDocRef = doc(db, 'users', user.uid);

  let hasActiveGrant = isSuper;

  if (!isSuper && userEmail) {
    try {
      const grantsQ = query(
        collection(db, 'accountGrants'),
        where('email', '==', userEmail),
      );
      const snap = await getDocs(grantsQ);
      hasActiveGrant = snap.docs.some((d) => d.data().status === 'active');
    } catch {
      // Fallback check via deterministic doc id
      try {
        const directSnap = await getDoc(doc(db, 'accountGrants', makeGrantIdFromEmail(userEmail)));
        hasActiveGrant = directSnap.exists() && directSnap.data().status === 'active';
      } catch {
        hasActiveGrant = false;
      }
    }
  }

  let profile: UserProfileRecord = {
    uid: user.uid,
    email: userEmail,
    displayName: (user.displayName || userEmail.split('@')[0] || 'Cliente YUHAM').slice(0, 120),
    role: isSuper ? 'admin' : 'client',
    accessStatus: isSuper || hasActiveGrant ? 'active' : 'pending',
  };

  try {
    const existingSnap = await getDoc(userDocRef);
    if (!existingSnap.exists()) {
      await setDoc(userDocRef, {
        uid: user.uid,
        email: userEmail,
        displayName: profile.displayName,
        role: isSuper ? 'admin' : 'client',
        accessStatus: isSuper ? 'active' : 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const data = existingSnap.data();
      profile = {
        uid: user.uid,
        email: String(data.email || userEmail),
        displayName: String(data.displayName || profile.displayName),
        role: data.role === 'admin' || isSuper ? 'admin' : 'client',
        accessStatus:
          isSuper || hasActiveGrant
            ? 'active'
            : (data.accessStatus as 'pending' | 'active' | 'revoked') || 'pending',
      };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}`);
  }

  return { profile, hasActiveGrant: hasActiveGrant || profile.accessStatus === 'active' };
}

export async function saveDiagnosisToCloud(
  userId: string,
  payload: DiagnosisPayload,
): Promise<string> {
  const diagnosisId = `diag_${Date.now()}`;
  const path = `users/${userId}/diagnoses/${diagnosisId}`;
  try {
    await setDoc(doc(db, 'users', userId, 'diagnoses', diagnosisId), {
      ownerId: userId,
      businessName: payload.businessName.slice(0, 120),
      industry: payload.industry.slice(0, 80),
      offer: payload.offer.slice(0, 240),
      audience: payload.audience.slice(0, 240),
      bottleneck: payload.bottleneck,
      recommendedPalette: payload.recommendedPalette.slice(0, 60),
      plan30Days: payload.plan30Days.slice(0, 15),
      tools: payload.tools.slice(0, 15),
      visualRefs: payload.visualRefs.slice(0, 10),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return diagnosisId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchLatestDiagnosisFromCloud(
  userId: string,
): Promise<DiagnosisPayload | null> {
  const path = `users/${userId}/diagnoses`;
  try {
    const q = query(
      collection(db, 'users', userId, 'diagnoses'),
      where('ownerId', '==', userId),
      orderBy('updatedAt', 'desc'),
    );
    const snap = await getDocs(q);
    if (snap.empty) return null;
    const d = snap.docs[0].data();
    return {
      version: '1.0',
      businessName: String(d.businessName || ''),
      industry: String(d.industry || ''),
      offer: String(d.offer || ''),
      audience: String(d.audience || 'Clientes por WhatsApp'),
      bottleneck: d.bottleneck,
      recommendedPalette: String(d.recommendedPalette || 'Obsidiana & Ámbar Editorial'),
      plan30Days: Array.isArray(d.plan30Days) ? d.plan30Days : [],
      tools: Array.isArray(d.tools) ? d.tools : [],
      visualRefs: Array.isArray(d.visualRefs) ? d.visualRefs : [],
      generatedAt: new Date().toISOString(),
    };
  } catch (error) {
    console.warn('No se pudo cargar diagnóstico desde Firestore:', error);
    return null;
  }
}

export async function saveAcademyProgressToCloud(
  userId: string,
  record: LessonProgressRecord,
): Promise<void> {
  const path = `users/${userId}/academyProgress/${record.lessonId}`;
  try {
    await setDoc(doc(db, 'users', userId, 'academyProgress', record.lessonId), {
      ownerId: userId,
      lessonId: record.lessonId,
      difficulty: record.difficulty,
      completed: Boolean(record.completed),
      quizScore: Math.max(0, Math.min(50, Math.round(record.quizScore))),
      quizTotal: Math.max(0, Math.min(50, Math.round(record.quizTotal))),
      quizPassed: Boolean(record.quizPassed),
      checkedTasks: (record.checkedTasks || []).slice(0, 20),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchAcademyProgressFromCloud(
  userId: string,
): Promise<Record<string, LessonProgressRecord>> {
  const path = `users/${userId}/academyProgress`;
  try {
    const q = query(
      collection(db, 'users', userId, 'academyProgress'),
      where('ownerId', '==', userId),
    );
    const snap = await getDocs(q);
    const map: Record<string, LessonProgressRecord> = {};
    for (const docSnap of snap.docs) {
      const d = docSnap.data();
      map[docSnap.id] = {
        lessonId: String(d.lessonId || docSnap.id),
        difficulty: d.difficulty,
        completed: Boolean(d.completed),
        quizScore: Number(d.quizScore || 0),
        quizTotal: Number(d.quizTotal || 0),
        quizPassed: Boolean(d.quizPassed),
        checkedTasks: Array.isArray(d.checkedTasks) ? d.checkedTasks : [],
      };
    }
    return map;
  } catch (error) {
    console.warn('Error cargando progreso de academia:', error);
    return {};
  }
}

export async function saveBuilderProjectToCloud(
  userId: string,
  config: BuilderConfig,
): Promise<string> {
  const projectId = config.id || `proj_${Date.now()}`;
  const path = `users/${userId}/builderProjects/${projectId}`;
  const ref = doc(db, 'users', userId, 'builderProjects', projectId);

  try {
    const existingSnap = await getDoc(ref);
    const payload = {
      ownerId: userId,
      title: config.title.slice(0, 120) || 'Mi Página',
      industry: config.industry.slice(0, 80) || 'Negocio local',
      presetId: config.presetId.slice(0, 60) || 'servicios-locales',
      paletteId: config.paletteId.slice(0, 60) || 'gold-obsidian',
      bgAsset: (config.bgAsset || '/assets/backgrounds/bg-hero.jpg').slice(0, 200),
      headline: config.headline.slice(0, 180) || 'Oferta principal',
      subheadline: (config.subheadline || '').slice(0, 400),
      ctaText: config.ctaText.slice(0, 60) || 'Escribir por WhatsApp',
      whatsappNumber: (config.whatsappNumber || '573002810671').slice(0, 30),
      priceLabel: (config.priceLabel || '').slice(0, 80),
      guaranteeText: (config.guaranteeText || '').slice(0, 240),
      benefits: (config.benefits || []).slice(0, 10),
      updatedAt: serverTimestamp(),
    };

    if (!existingSnap.exists()) {
      await setDoc(ref, {
        ...payload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, payload);
    }
    return projectId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchBuilderProjectsFromCloud(
  userId: string,
): Promise<BuilderConfig[]> {
  try {
    const q = query(
      collection(db, 'users', userId, 'builderProjects'),
      where('ownerId', '==', userId),
      orderBy('updatedAt', 'desc'),
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const d = docSnap.data();
      return {
        id: docSnap.id,
        title: String(d.title || ''),
        industry: String(d.industry || ''),
        presetId: String(d.presetId || 'servicios-locales'),
        paletteId: String(d.paletteId || 'gold-obsidian'),
        bgAsset: String(d.bgAsset || '/assets/backgrounds/bg-hero.jpg'),
        headline: String(d.headline || ''),
        subheadline: String(d.subheadline || ''),
        ctaText: String(d.ctaText || ''),
        whatsappNumber: String(d.whatsappNumber || '573002810671'),
        priceLabel: String(d.priceLabel || ''),
        guaranteeText: String(d.guaranteeText || ''),
        benefits: Array.isArray(d.benefits) ? d.benefits : [],
      };
    });
  } catch (error) {
    console.warn('Error cargando proyectos del constructor:', error);
    return [];
  }
}

// === SUPERADMIN OPERATIONS ===

export async function listAccountGrants(adminUid: string): Promise<AccountGrantRecord[]> {
  const path = 'accountGrants';
  try {
    const q = query(collection(db, 'accountGrants'), orderBy('updatedAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const d = docSnap.data();
      return {
        id: docSnap.id,
        email: String(d.email || ''),
        status: d.status === 'revoked' ? 'revoked' : 'active',
        clientName: d.clientName ? String(d.clientName) : undefined,
        note: d.note ? String(d.note) : undefined,
        grantedBy: String(d.grantedBy || adminUid),
        createdAt: d.createdAt,
        updatedAt: d.updatedAt,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function upsertAccountGrant(params: {
  email: string;
  status: 'active' | 'revoked';
  clientName?: string;
  note?: string;
  adminUid: string;
}): Promise<AccountGrantRecord> {
  const cleanEmail = params.email.trim().toLowerCase();
  const grantId = makeGrantIdFromEmail(cleanEmail);
  const path = `accountGrants/${grantId}`;
  const ref = doc(db, 'accountGrants', grantId);

  try {
    const existing = await getDoc(ref);
    if (!existing.exists()) {
      await setDoc(ref, {
        email: cleanEmail,
        status: params.status,
        clientName: (params.clientName || '').trim().slice(0, 120),
        note: (params.note || '').trim().slice(0, 500),
        grantedBy: params.adminUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        email: cleanEmail,
        status: params.status,
        clientName: (params.clientName || existing.data().clientName || '').trim().slice(0, 120),
        note: (params.note || existing.data().note || '').trim().slice(0, 500),
        grantedBy: params.adminUid,
        updatedAt: serverTimestamp(),
      });
    }

    return {
      id: grantId,
      email: cleanEmail,
      status: params.status,
      clientName: params.clientName,
      note: params.note,
      grantedBy: params.adminUid,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// === QR & CONVERSION ATTRIBUTION TELEMETRY (NON-PII) ===

export async function trackAttributionEvent(
  eventType: AnalyticsEventType,
  target: string,
  route: string,
  options?: { skipPageViewPixel?: boolean },
): Promise<void> {
  const payload = buildAttributionEventRecord(eventType, target, route);
  saveLocalAttributionEvent(payload);
  forwardGa4Event(payload, options);

  const eventId = payload.id || `evt_${Date.now()}`;
  try {
    await setDoc(doc(db, 'analyticsEvents', eventId), {
      eventType: payload.eventType,
      source: payload.source.slice(0, 60),
      medium: (payload.medium || 'organico').slice(0, 60),
      campaign: (payload.campaign || 'general').slice(0, 60),
      target: payload.target.slice(0, 80),
      route: payload.route.slice(0, 40),
      createdAt: serverTimestamp(),
    });
  } catch {
    // Telemetry is best-effort and must never interrupt user actions
  }
}

export async function submitPublicDiagnosis(
  payload: DiagnosisPayload,
): Promise<{ id: string; cloudSaved: boolean; apiSaved: boolean }> {
  const safeId = (payload.diagnosisId || `diag_${Date.now().toString(36)}`)
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, 80);

  let apiSaved = false;
  let cloudSaved = false;

  const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> })?.env;
  const apiUrl = (metaEnv?.VITE_DIAGNOSTICO_API_URL || '/api/diagnostico').trim();

  if (apiUrl) {
    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, diagnosisId: safeId }),
      });
      apiSaved = res.ok;
    } catch {
      apiSaved = false;
    }
  }

  try {
    const docData: Record<string, unknown> = {
      diagnosisId: safeId,
      businessName: payload.businessName.slice(0, 120),
      industry: payload.industry.slice(0, 80),
      bottleneck: payload.bottleneck,
      createdAt: serverTimestamp(),
    };
    if (payload.city) docData.city = payload.city.slice(0, 100);
    if (payload.yearsActive) docData.yearsActive = payload.yearsActive.slice(0, 40);
    if (payload.channels) docData.channels = payload.channels.slice(0, 200);
    if (payload.sellsOnWhatsApp) docData.sellsOnWhatsApp = payload.sellsOnWhatsApp.slice(0, 40);
    if (payload.monthlyBudget) docData.monthlyBudget = payload.monthlyBudget.slice(0, 40);
    if (payload.painKey) docData.painKey = payload.painKey.slice(0, 40);
    if (payload.goalSixMonths) docData.goalSixMonths = payload.goalSixMonths.slice(0, 400);
    if (payload.offer) docData.offer = payload.offer.slice(0, 240);
    if (payload.contactEmail) docData.contactEmail = payload.contactEmail.slice(0, 254);
    if (payload.contactWhatsApp) docData.contactWhatsApp = payload.contactWhatsApp.slice(0, 40);

    await setDoc(doc(db, 'publicDiagnoses', safeId), docData);
    cloudSaved = true;
  } catch {
    cloudSaved = false;
  }

  return { id: safeId, cloudSaved, apiSaved };
}

export async function listAnalyticsEventsFromCloud(): Promise<AttributionEventPayload[]> {
  try {
    const q = query(
      collection(db, 'analyticsEvents'),
      orderBy('createdAt', 'desc'),
      limit(200),
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const d = docSnap.data();
      return {
        id: docSnap.id,
        eventType: d.eventType as AnalyticsEventType,
        source: String(d.source || 'directo'),
        medium: String(d.medium || 'organico'),
        campaign: String(d.campaign || 'general'),
        target: String(d.target || ''),
        route: String(d.route || 'hub'),
        timestamp: d.createdAt?.toDate ? d.createdAt.toDate().toISOString() : undefined,
      };
    });
  } catch (error) {
    console.warn('No se pudieron cargar eventos de analítica en la nube:', error);
    return [];
  }
}
