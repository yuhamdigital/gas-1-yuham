export interface CookieConsentPreferences {
  status: 'pending' | 'accepted' | 'rejected' | 'custom';
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

export const CONSENT_COOKIE_NAME = 'yuham_cookie_consent_v1';
export const CONSENT_STORAGE_KEY = 'yuham_cookie_consent_v1';
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 días
export const POPUP_SUPPRESSION_MS = 1000 * 60 * 60 * 24 * 7; // 7 días
export const POPUP_SUPPRESSION_SECONDS = 60 * 60 * 24 * 7;

export function parseConsentString(raw: string | null | undefined): CookieConsentPreferences | null {
  if (!raw) return null;
  try {
    const decoded = raw.includes('%7B') ? decodeURIComponent(raw) : raw;
    const obj = JSON.parse(decoded) as Partial<CookieConsentPreferences>;
    if (!obj || typeof obj !== 'object') return null;
    if (
      obj.status !== 'accepted' &&
      obj.status !== 'rejected' &&
      obj.status !== 'custom' &&
      obj.status !== 'pending'
    ) {
      return null;
    }
    return {
      status: obj.status,
      necessary: true,
      analytics: Boolean(obj.analytics),
      marketing: Boolean(obj.marketing),
      updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function readCookieValue(name: string, cookieHeader?: string): string | null {
  const source =
    typeof cookieHeader === 'string'
      ? cookieHeader
      : typeof document !== 'undefined'
        ? document.cookie
        : '';
  if (!source) return null;
  const parts = source.split(';');
  for (const part of parts) {
    const trimmed = part.trim();
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex);
    if (key === name) {
      return trimmed.slice(eqIndex + 1);
    }
  }
  return null;
}

export function getStoredCookieConsent(): CookieConsentPreferences {
  if (typeof window === 'undefined') {
    return {
      status: 'pending',
      necessary: true,
      analytics: false,
      marketing: false,
      updatedAt: '',
    };
  }

  try {
    const fromStorage = localStorage.getItem(CONSENT_STORAGE_KEY);
    const parsedStorage = parseConsentString(fromStorage);
    if (parsedStorage && parsedStorage.status !== 'pending') {
      return parsedStorage;
    }
  } catch {
    // ignore storage errors
  }

  const fromCookie = readCookieValue(CONSENT_COOKIE_NAME);
  const parsedCookie = parseConsentString(fromCookie);
  if (parsedCookie && parsedCookie.status !== 'pending') {
    return parsedCookie;
  }

  return {
    status: 'pending',
    necessary: true,
    analytics: false,
    marketing: false,
    updatedAt: '',
  };
}

export function saveCookieConsent(
  prefs: Omit<CookieConsentPreferences, 'necessary' | 'updatedAt'>,
): CookieConsentPreferences {
  const record: CookieConsentPreferences = {
    status: prefs.status,
    necessary: true,
    analytics: prefs.status === 'accepted' ? true : prefs.status === 'rejected' ? false : Boolean(prefs.analytics),
    marketing: prefs.status === 'accepted' ? true : prefs.status === 'rejected' ? false : Boolean(prefs.marketing),
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    const serialized = JSON.stringify(record);
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, serialized);
    } catch {
      // ignore storage failure
    }
    try {
      if (typeof document !== 'undefined') {
        document.cookie = `${CONSENT_COOKIE_NAME}=${encodeURIComponent(serialized)}; path=/; max-age=${CONSENT_MAX_AGE_SECONDS}; SameSite=Lax`;
      }
    } catch {
      // ignore cookie failure
    }
  }

  return record;
}

export function hasAnalyticsConsent(prefs?: CookieConsentPreferences): boolean {
  const current = prefs || getStoredCookieConsent();
  return current.status === 'accepted' || (current.status === 'custom' && current.analytics);
}

export function hasMarketingConsent(prefs?: CookieConsentPreferences): boolean {
  const current = prefs || getStoredCookieConsent();
  return current.status === 'accepted' || (current.status === 'custom' && current.marketing);
}

export function isPopupSuppressed(
  popupKey: string,
  nowMs: number = Date.now(),
  cookieHeader?: string,
): boolean {
  const safeKey = `yuham_popup_hide_${popupKey.replace(/[^a-z0-9_-]/gi, '')}`;
  const cookieRaw = readCookieValue(safeKey, cookieHeader);
  if (cookieRaw) {
    const expiresAt = Number(cookieRaw);
    if (Number.isFinite(expiresAt) && expiresAt > nowMs) {
      return true;
    }
  }
  if (typeof window !== 'undefined' && typeof cookieHeader !== 'string') {
    try {
      const storageRaw = localStorage.getItem(safeKey);
      if (storageRaw) {
        const expiresAt = Number(storageRaw);
        if (Number.isFinite(expiresAt) && expiresAt > nowMs) {
          return true;
        }
      }
    } catch {
      // ignore
    }
  }
  return false;
}

export function suppressPopupFor7Days(popupKey: string, nowMs: number = Date.now()): number {
  const safeKey = `yuham_popup_hide_${popupKey.replace(/[^a-z0-9_-]/gi, '')}`;
  const expiresAt = nowMs + POPUP_SUPPRESSION_MS;
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(safeKey, String(expiresAt));
    } catch {
      // ignore
    }
    try {
      if (typeof document !== 'undefined') {
        document.cookie = `${safeKey}=${expiresAt}; path=/; max-age=${POPUP_SUPPRESSION_SECONDS}; SameSite=Lax`;
      }
    } catch {
      // ignore
    }
  }
  return expiresAt;
}
