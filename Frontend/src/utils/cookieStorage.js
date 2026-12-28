import {
  COOKIE_CONSENT_NAME,
  COOKIE_CONSENT_VERSION,
  COOKIE_MAX_AGE_SECONDS,
} from '../data/cookieConsent';

const IPV4_REGEX = /^(\d{1,3}\.){3}\d{1,3}$/;

function getSecurityAttribute() {
  if (typeof window === 'undefined') return '';
  return window.location.protocol === 'https:' ? '; Secure' : '';
}

function getRawCookieValue(name) {
  if (typeof document === 'undefined') return null;

  const prefix = `${name}=`;
  const cookies = document.cookie.split(';');

  for (const cookie of cookies) {
    const trimmedCookie = cookie.trim();
    if (trimmedCookie.startsWith(prefix)) {
      return trimmedCookie.substring(prefix.length);
    }
  }

  return null;
}

export function getStoredConsent() {
  const rawValue = getRawCookieValue(COOKIE_CONSENT_NAME);
  if (!rawValue) return null;

  try {
    const parsed = JSON.parse(decodeURIComponent(rawValue));

    if (!parsed || typeof parsed !== 'object') {
      return null;
    }

    if (parsed.version !== COOKIE_CONSENT_VERSION) {
      return null;
    }

    return {
      version: parsed.version,
      timestamp: parsed.timestamp || null,
      necessary: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
    };
  } catch {
    return null;
  }
}

export function saveConsent(preferences) {
  const payload = {
    version: COOKIE_CONSENT_VERSION,
    timestamp: new Date().toISOString(),
    necessary: true,
    analytics: Boolean(preferences?.analytics),
    marketing: Boolean(preferences?.marketing),
  };

  if (typeof document !== 'undefined') {
    try {
      const encodedPayload = encodeURIComponent(JSON.stringify(payload));
      document.cookie = `${COOKIE_CONSENT_NAME}=${encodedPayload}; path=/; max-age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax${getSecurityAttribute()}`;
    } catch {
      // Ignore storage write errors in restricted browsing contexts.
    }
  }

  return payload;
}

export function clearConsent() {
  if (typeof document === 'undefined') return;
  document.cookie = `${COOKIE_CONSENT_NAME}=; path=/; max-age=0; SameSite=Lax${getSecurityAttribute()}`;
}

export function removeCookiesByPrefix(prefixes) {
  if (typeof document === 'undefined' || !Array.isArray(prefixes)) return;

  const hostname = window.location.hostname;
  const hostParts = hostname.split('.');
  const rootDomain =
    hostParts.length >= 2 && !IPV4_REGEX.test(hostname)
      ? `.${hostParts.slice(-2).join('.')}`
      : null;

  const cookies = document.cookie.split(';');

  for (const cookie of cookies) {
    const equalsIndex = cookie.indexOf('=');
    const cookieName = (
      equalsIndex === -1 ? cookie : cookie.substring(0, equalsIndex)
    ).trim();

    if (!prefixes.some((prefix) => cookieName.startsWith(prefix))) {
      continue;
    }

    document.cookie = `${cookieName}=; path=/; max-age=0`;
    document.cookie = `${cookieName}=; path=/; domain=${hostname}; max-age=0`;

    if (rootDomain) {
      document.cookie = `${cookieName}=; path=/; domain=${rootDomain}; max-age=0`;
    }
  }
}